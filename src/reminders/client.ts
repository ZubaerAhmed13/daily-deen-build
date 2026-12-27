import {
  currentConsent,
  currentTimingSource,
  REMINDERS_KEY,
} from "./consent.ts";
import { L, getLanguage, locale } from "../core/language.ts";
import { formatTime } from "../core/dates.ts";
import { reminderOverview } from "./overview.ts";
import type { ReminderOverview } from "./overview.ts";
import { LABELS, METHODS } from "../core/types.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { esc } from "../ui/shared.ts";
import {
  PRAYER_IDS,
  REMINDER_LEADS,
  buildReminderSchedule,
  reminderFingerprint,
  validateChoices,
} from "./schedule.ts";
import type { ReminderChoices, ReminderPrayer } from "./schedule.ts";
import { exclusively, keepPlan, REMINDER_API, workerRecord } from "./plan.ts";
type ReminderStorage = Pick<Storage, "getItem" | "setItem">;
export { REMINDERS_KEY } from "./consent.ts";
interface Saved {
  version: 1;
  token: string;
  consent: string;
  enabled: boolean;
  deliveryPaused?: boolean;
  revision: string;
  choices: ReminderChoices;
  expiresAt: number;
  syncedAt: number;
  fingerprint: string;
  language: string;
}
let current: {
  settings: Settings;
  table: Timetable | null;
  storage: ReminderStorage;
  confirmed: boolean;
} | null = null;
let generation = 0,
  busy = false,
  /** The server still has to hear that reminders were turned off. */
  offUnfinished = false,
  message = "",
  /**
   * What the message is: work in progress, a problem or fact worth a line on
   * every page, or an answer to a button on the reminder page.
   */
  kind: "busy" | "trouble" | "fact" | "answer" = "answer",
  queue: Promise<unknown> = Promise.resolve(),
  readWarning = "",
  contextSignature = "";
function setContext(
  settings: Settings,
  table: Timetable | null,
  storage: ReminderStorage,
  confirmed = true,
) {
  const key = JSON.stringify([settings, table, confirmed]);
  if (contextSignature && contextSignature !== key) ++generation;
  contextSignature = key;
  current = { settings, table, storage, confirmed };
}
/** One refresh at a time, and patience between tries: phones wake up offline. */
let attempt: {
  key: string;
  token: number;
  tries: number;
  running: boolean;
  endedAt: number;
} | null = null;
let retryTimer = 0;
const RETRY_AFTER = [4e3, 15e3, 60e3, 300e3];
const defaults: ReminderChoices = { prayers: [...PRAYER_IDS], minutes: 0 };
function read(): Saved | null {
  try {
    const raw = current!.storage.getItem(REMINDERS_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    if (
      s.version !== 1 ||
      typeof s.consent !== "string" ||
      !/^[a-f0-9]{64}$/.test(s.token) ||
      typeof s.enabled !== "boolean" ||
      typeof s.fingerprint !== "string" ||
      !Number.isFinite(s.expiresAt) ||
      !Number.isFinite(s.syncedAt)
    )
      throw Error("Invalid saved reminders");
    validateChoices(s.choices);
    return s;
  } catch {
    readWarning = L(
      "Saved reminder settings could not be read. Turn off reminders before setting them up again.",
      "সংরক্ষিত স্মরণিকা পড়া যায়নি। আবার চালু করার আগে স্মরণিকা বন্ধ করুন।",
    );
    return null;
  }
}
async function request(action: string, token?: string, data?: unknown) {
  const r = await fetch(`${REMINDER_API}/${action}`, {
    method: data === undefined && action === "config" ? "GET" : "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: data === undefined ? undefined : JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
  const body = await r.json();
  if (!r.ok)
    throw Error(
      L(
        body.error ?? "Reminder service unavailable.",
        "স্মরণিকা সেবা অনুরোধটি সম্পন্ন করতে পারেনি। আবার চেষ্টা করুন।",
      ),
    );
  return body;
}
async function worker() {
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg?.active)
    throw Error(
      L(
        "The app is still preparing. Wait a moment or update the app, then try again.",
        "অ্যাপ প্রস্তুত হচ্ছে। একটু অপেক্ষা করুন বা আপডেট করে আবার চেষ্টা করুন।",
      ),
    );
  return reg;
}
async function workerState(state: {
  enabled: boolean;
  deliveryPaused?: boolean;
  revision: string;
  expiresAt: number;
  consent?: string;
  revoke?: boolean;
}) {
  const reg = await worker();
  await new Promise<void>((resolve, reject) => {
    const channel = new MessageChannel(),
      timer = setTimeout(() => {
        channel.port1.close();
        reject(
          Error(
            L(
              "Update the app before enabling reminders.",
              "স্মরণিকা চালুর আগে অ্যাপ আপডেট করুন।",
            ),
          ),
        );
      }, 10000);
    channel.port1.onmessage = (event) => {
      clearTimeout(timer);
      channel.port1.close();
      if (event.data?.ok) resolve();
      else reject(Error("Reminder storage unavailable."));
    };
    reg.active!.postMessage({ type: "REMINDER_STATE", state }, [channel.port2]);
  });
}
function supported(): string {
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (
    ios &&
    !matchMedia("(display-mode: standalone)").matches &&
    !(navigator as Navigator & { standalone?: boolean }).standalone
  )
    return L(
      "On iPhone or iPad, add this app to your Home Screen, open it there, then enable reminders.",
      "আইফোন বা আইপ্যাডে অ্যাপটি হোম স্ক্রিনে যোগ করে সেখান থেকে খুলে স্মরণিকা চালু করুন।",
    );
  if (
    !window.isSecureContext ||
    !("serviceWorker" in navigator) ||
    !("PushManager" in window) ||
    !("Notification" in window)
  )
    return L(
      "This browser does not support prayer push notifications. Calendar reminders are available below.",
      "এই ব্রাউজারে পুশ বিজ্ঞপ্তি চলে না। নিচে ক্যালেন্ডারের স্মরণিকা ব্যবহার করতে পারবেন।",
    );
  if (Notification.permission === "denied")
    return L(
      "Notifications are blocked. Allow them in this site’s browser settings, then try again.",
      "বিজ্ঞপ্তি বন্ধ আছে। ব্রাউজারে এই সাইটের সেটিংসে অনুমতি দিয়ে আবার চেষ্টা করুন।",
    );
  return "";
}
let overviewCache: {
  key: string;
  until: number;
  value: ReminderOverview;
} | null = null;
function paintOverview(saved: Saved | null) {
  if (!current) return;
  const { settings, table, storage } = current,
    now = Date.now();
  const key = JSON.stringify([settings, table, saved]);
  if (
    !overviewCache ||
    overviewCache.key !== key ||
    overviewCache.until <= now
  ) {
    const value = reminderOverview(settings, table, saved, new Date(now));
    overviewCache = {
      key,
      value,
      until: Math.min(
        now + 60000,
        value.next?.notifyAt ?? Infinity,
        saved?.enabled && saved.expiresAt > now ? saved.expiresAt : Infinity,
      ),
    };
  }
  let overview = overviewCache.value;
  const blocked = supported();
  if (
    readWarning ||
    (saved?.enabled &&
      (!current.confirmed ||
        blocked ||
        !currentTimingSource(storage, settings, table)))
  )
    overview = { ...overview, state: "attention", next: null };
  const state =
    overview.state === "on"
      ? L("On", "চালু")
      : overview.state === "attention"
        ? L("Needs attention", "যাচাই দরকার")
        : L("Off", "বন্ধ");
  const displayZone = current.confirmed ? overview.timeZone : "UTC";
  const date = (at: number) =>
    `${new Intl.DateTimeFormat(locale(), {
      timeZone: displayZone,
      dateStyle: "medium",
    }).format(at)}, ${formatTime(new Date(at), displayZone)}`;
  const prayer = (id: ReminderPrayer) =>
    L(
      LABELS[id],
      {
        fajr: "ফজর",
        dhuhr: "যোহর",
        asr: "আসর",
        maghrib: "মাগরিব",
        isha: "ইশা",
      }[id],
    );
  const nextText = overview.next
    ? `${prayer(overview.next.prayer)} · ${date(overview.next.notifyAt)}`
    : "";
  const index = document.querySelector("#reminder-settings-summary");
  if (index)
    index.textContent =
      state + (nextText ? " · " + nextText + " · " + overview.timeZone : "");
  const host = document.querySelector("#reminders-overview");
  if (!host) return;
  const reasons = {
    off: "",
    paused: L(
      "Your schedule is paused. Connect and save reminders again.",
      "সময়সূচি থামানো আছে। ইন্টারনেট চালু করে স্মরণিকা আবার সংরক্ষণ করুন।",
    ),
    expired: L(
      "Your saved schedule has expired. Connect and save reminders again.",
      "সংরক্ষিত সময়সূচির মেয়াদ শেষ। ইন্টারনেট চালু করে স্মরণিকা আবার সংরক্ষণ করুন।",
    ),
    source: L(
      "Prayer preferences changed. Save reminders to use the current times.",
      "সালাতের পছন্দ বদলেছে। নতুন সময়ের জন্য স্মরণিকা সংরক্ষণ করুন।",
    ),
    unavailable: L(
      "No future alerts are available in the saved schedule. Check your prayer source and save reminders.",
      "সংরক্ষিত সময়সূচিতে ভবিষ্যতের বিজ্ঞপ্তি নেই। সালাতের উৎস যাচাই করে স্মরণিকা সংরক্ষণ করুন।",
    ),
    ready: L(
      "The saved schedule matches your prayer preferences. Delivery depends on notification permission, internet and device settings.",
      "সংরক্ষিত সময়সূচি সালাতের পছন্দের সঙ্গে মেলে। বিজ্ঞপ্তি পেতে অনুমতি, ইন্টারনেট ও ডিভাইসের সেটিংসের ওপর নির্ভর করতে হয়।",
    ),
  };
  const reason =
    (!current.confirmed && saved?.enabled
      ? L(
          "Confirm your location before enabling reminders. Existing reminders can still be turned off below.",
          "স্মরণিকা চালুর আগে অবস্থান নিশ্চিত করুন। নিচে আগের স্মরণিকা বন্ধ করতে পারবেন।",
        )
      : "") ||
    readWarning ||
    (saved?.enabled && blocked) ||
    (saved?.enabled && !currentTimingSource(storage, settings, table)
      ? reasons.source
      : reasons[overview.reason]);
  const source =
    settings.mode === "published"
      ? (table?.source.name ??
        L("Mosque timetable unavailable", "মসজিদের সময়সূচি নেই"))
      : METHODS[settings.method];
  host.innerHTML = `<div class="reminder-overview" data-state="${overview.state}"><span class="pill">${esc(state)}</span>${reason ? `<p>${esc(reason)}</p>` : ""}${overview.next ? `<h3>${L("Next intended alert", "পরবর্তী নির্ধারিত বিজ্ঞপ্তি")}</h3><p class="reminder-next">${esc(nextText)}</p>` : ""}<dl><div><dt>${L("Location & timezone", "অবস্থান ও সময় অঞ্চল")}</dt><dd data-no-translate>${current.confirmed ? esc(settings.location.name) + " · " + esc(overview.timeZone) : L("Location not confirmed", "অবস্থান নিশ্চিত হয়নি")}</dd></div><div><dt>${L("Prayer source", "সালাতের উৎস")}</dt><dd ${settings.mode === "published" ? "data-no-translate" : ""}>${current.confirmed ? esc(source) : L("Prayer source not confirmed", "সালাতের উৎস নিশ্চিত হয়নি")}</dd></div>${saved ? `<div><dt>${L("Saved choices", "সংরক্ষিত পছন্দ")}</dt><dd>${esc(saved.choices.prayers.map(prayer).join(" · "))} · ${Object.keys(saved.choices.minuteOverrides ?? {}).length ? L("Individual times", "সালাতভেদে আলাদা সময়") : saved.choices.minutes ? L(`${saved.choices.minutes} minutes before`, `${saved.choices.minutes} মিনিট আগে`) : L("At prayer start", "সালাতের শুরুতে")}</dd></div>${saved.enabled ? `<div><dt>${L("Planned until", "যে পর্যন্ত ঠিক করা")}</dt><dd>${esc(date(saved.expiresAt))} · ${esc(displayZone)}</dd></div>` : ""}` : ""}</dl>${overview.missingDays && overview.state === "on" ? `<p class="small">${L("Some dates or prayer times are missing. Alerts use only available times from your source.", "কিছু তারিখ বা সালাতের সময় নেই। উৎসে থাকা সময়েই বিজ্ঞপ্তি দেওয়া হবে।")}</p>` : ""}</div>`;
}
export function showReminderStatus(
  settings: Settings,
  table: Timetable | null,
  storage: ReminderStorage,
  confirmed: boolean,
) {
  setContext(settings, table, storage, confirmed);
  status();
}
function status() {
  if (!current) return;
  const s = read();
  paintOverview(s);
  const node = document.querySelector("#reminders-status");
  if (node)
    node.textContent =
      readWarning ||
      supported() ||
      message ||
      (!current.confirmed && s?.enabled
        ? L(
            "Confirm your location before enabling reminders. You can turn off existing reminders below.",
            "স্মরণিকা চালুর আগে অবস্থান নিশ্চিত করুন। নিচে আগের স্মরণিকা বন্ধ করতে পারবেন।",
          )
        : s?.enabled &&
            !currentTimingSource(
              current.storage,
              current.settings,
              current.table,
            )
          ? L(
              "Prayer settings changed. Reload before refreshing reminders.",
              "সালাতের পছন্দ বদলেছে। স্মরণিকা নবায়নের আগে পৃষ্ঠাটি আবার খুলুন।",
            )
          : "") ||
      (s?.enabled && s.deliveryPaused
        ? L(
            "Reminders need refreshing. Connect and save reminders again.",
            "স্মরণিকা নবায়ন দরকার। ইন্টারনেট চালু করে স্মরণিকা আবার সংরক্ষণ করুন।",
          )
        : s?.enabled && s.expiresAt > Date.now()
          ? L(
              `On. Planned until ${new Date(s.expiresAt).toLocaleDateString(locale(), { timeZone: current.settings.location.timeZone, dateStyle: "long" })}, then renewed by itself.`,
              `চালু আছে। ${new Date(s.expiresAt).toLocaleDateString(locale(), { timeZone: current.settings.location.timeZone, dateStyle: "long" })} পর্যন্ত ঠিক করা, এরপর নিজে থেকেই নবায়ন হবে।`,
            )
          : "");
  for (const id of ["reminders-disable", "reminders-test"]) {
    const button = document.getElementById(id);
    if (button) button.hidden = !s?.enabled && !readWarning && !offUnfinished;
  }
  document
    .querySelectorAll<HTMLButtonElement>(
      "#reminders-enable,#reminders-disable,#reminders-test",
    )
    .forEach((b) => {
      b.disabled =
        busy ||
        (b.id === "reminders-enable" &&
          (!current?.confirmed || !!supported())) ||
        (b.id === "reminders-test" &&
          (!current?.confirmed ||
            !s?.enabled ||
            s.deliveryPaused ||
            s.expiresAt <= Date.now() ||
            !!supported()));
    });
  const global = document.querySelector<HTMLElement>("#reminder-status-global");
  if (global) {
    global.hidden =
      !["trouble", "fact"].includes(kind) || !message || !s?.enabled;
    global.textContent = message;
  }
}
/** The browser drops a push subscription now and then; the consent still stands. */
async function subscribed(reg: ServiceWorkerRegistration) {
  const existing = await reg.pushManager.getSubscription();
  if (existing) return existing;
  const { publicKey } = await request("config");
  return subscribe(reg, publicKey);
}
const subscribe = (reg: ServiceWorkerRegistration, publicKey: string) =>
  reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: Uint8Array.from(
      atob(publicKey.replaceAll("-", "+").replaceAll("_", "/")),
      (c) => c.charCodeAt(0),
    ),
  });
async function sync(saved: Saved, token: number) {
  if (
    !current ||
    token !== generation ||
    !currentConsent(current.storage, saved.token, saved.consent)
  )
    return;
  const { settings, table, storage } = current;
  if (!currentTimingSource(storage, settings, table)) {
    kind = "fact";
    message = L(
      "Prayer settings changed in another tab. Reload this page before changing reminders.",
      "অন্য ট্যাবে সালাতের পছন্দ বদলেছে। স্মরণিকা বদলানোর আগে এই পৃষ্ঠা আবার খুলুন।",
    );
    status();
    return;
  }
  const fingerprint = reminderFingerprint(settings, table, saved.choices);
  if (
    saved.fingerprint !== fingerprint ||
    saved.expiresAt <= Date.now() ||
    saved.deliveryPaused
  ) {
    storage.setItem(
      REMINDERS_KEY,
      JSON.stringify({ ...saved, deliveryPaused: true }),
    );
    await workerState({ enabled: false, revision: "", expiresAt: 0 });
  }
  const snapshot = buildReminderSchedule(
    settings,
    table,
    saved.choices,
    new Date(),
  );
  const revision = crypto.randomUUID(),
    reg = await worker(),
    subscription = await subscribed(reg);
  if (!currentTimingSource(storage, settings, table)) return;
  const result = await request("sync", saved.token, {
    clientIssuedAt: Date.now(),
    revision,
    language: getLanguage(),
    subscription: subscription.toJSON(),
    events: snapshot.events,
    expiresAt: snapshot.expiresAt,
    timeZone: snapshot.timeZone,
  });
  if (
    token !== generation ||
    !currentConsent(storage, saved.token, saved.consent) ||
    !currentTimingSource(storage, settings, table)
  )
    return;
  const next: Saved = {
    ...saved,
    enabled: true,
    revision,
    expiresAt: result.expiresAt,
    syncedAt: Date.now(),
    deliveryPaused: false,
    fingerprint: reminderFingerprint(settings, table, saved.choices),
    language: getLanguage(),
  };
  try {
    await workerState({
      enabled: true,
      revision,
      expiresAt: next.expiresAt,
      consent: saved.consent,
    });
    if (
      token !== generation ||
      !currentConsent(storage, saved.token, saved.consent)
    )
      return;
    storage.setItem(REMINDERS_KEY, JSON.stringify(next));
    plan(next);
  } catch (error) {
    await request("disable", saved.token).catch(() => {});
    if (currentConsent(storage, saved.token, saved.consent)) {
      await workerState({
        enabled: false,
        revision: "",
        expiresAt: 0,
        consent: saved.consent,
        revoke: true,
      }).catch(() => {});
      if (currentConsent(storage, saved.token, saved.consent))
        storage.setItem(
          REMINDERS_KEY,
          JSON.stringify({ ...saved, enabled: false }),
        );
    }
    throw error;
  }
  kind = "fact";
  message = snapshot.missingDays
    ? L(
        "Reminders refreshed. Some dates or prayer times are unavailable; check your timetable.",
        "স্মরণিকা নবায়ন হয়েছে। কিছু তারিখ বা সালাতের সময় নেই; সময়সূচি দেখুন।",
      )
    : "";
}
/** Writes the years ahead for the service worker, without holding the page up. */
function plan(saved: Saved) {
  const { settings, table, storage } = current!;
  void keepPlan(
    saved,
    getLanguage(),
    settings,
    table,
    () =>
      currentConsent(storage, saved.token, saved.consent) &&
      currentTimingSource(storage, settings, table),
  ).catch(() => {});
}
/** Takes over the days the service worker renewed while the app was closed. */
async function adoptRenewal(storage: ReminderStorage) {
  const saved = read(),
    state = await workerRecord().catch(() => undefined);
  if (
    !saved?.enabled ||
    saved.deliveryPaused ||
    !state?.enabled ||
    state.consent !== saved.consent ||
    state.expiresAt <= Math.max(saved.expiresAt, Date.now())
  )
    return;
  storage.setItem(
    REMINDERS_KEY,
    JSON.stringify({
      ...saved,
      revision: state.revision,
      expiresAt: state.expiresAt,
    }),
  );
}
export function refreshReminders(
  settings: Settings,
  table: Timetable | null,
  storage: ReminderStorage,
  /** The phone is back online or the app is back in front: try again soon. */
  awake = false,
) {
  setContext(settings, table, storage);
  const saved = read();
  if (!saved?.enabled || supported()) {
    status();
    return;
  }
  if (!currentTimingSource(storage, settings, table)) {
    kind = "fact";
    message = L(
      "Prayer settings changed in another tab. Reload this page before changing reminders.",
      "অন্য ট্যাবে সালাতের পছন্দ বদলেছে। স্মরণিকা বদলানোর আগে এই পৃষ্ঠা আবার খুলুন।",
    );
    status();
    return;
  }
  const fingerprint = reminderFingerprint(settings, table, saved.choices);
  const language = getLanguage();
  if (
    fingerprint === saved.fingerprint &&
    saved.language === language &&
    !saved.deliveryPaused &&
    Date.now() - saved.syncedAt < 86400000
  ) {
    plan(saved);
    settled();
    status();
    return;
  }
  const key = JSON.stringify([saved.consent, fingerprint, language]);
  if (attempt?.key === key) {
    // The same refresh is under way: starting over would only waste it.
    if (attempt.running && attempt.token === generation) {
      status();
      return;
    }
    const wait = awake
      ? RETRY_AFTER[0]
      : RETRY_AFTER[Math.min(attempt.tries, RETRY_AFTER.length) - 1];
    if (!attempt.running && Date.now() - attempt.endedAt < wait) {
      status();
      return;
    }
  } else attempt = { key, token: 0, tries: 0, running: false, endedAt: 0 };
  clearTimeout(retryTimer);
  const own = attempt;
  const token = (own.token = ++generation);
  own.running = true;
  if (kind !== "trouble") {
    kind = "busy";
    message = L("Updating your reminders…", "স্মরণিকা হালনাগাদ হচ্ছে…");
  }
  status();
  queue = queue
    .catch(() => {})
    .then(async () => {
      await adoptRenewal(storage);
      await exclusively(() => sync(read() ?? saved, token));
      if (token === generation) settled();
    })
    .catch(() => {
      own.running = false;
      own.endedAt = Date.now();
      own.tries++;
      if (token !== generation) return;
      const now = read();
      // The server still holds up to 30 days, so most failures cost nothing.
      const covered =
        now?.enabled &&
        !now.deliveryPaused &&
        now.expiresAt - Date.now() > 5 * 864e5;
      kind = !covered && own.tries >= 3 ? "trouble" : "busy";
      message = covered
        ? ""
        : kind === "trouble"
          ? L(
              "Your reminders are not up to date yet. The app keeps trying by itself.",
              "আপনার স্মরণিকা এখনো হালনাগাদ হয়নি। অ্যাপ নিজে থেকেই চেষ্টা করছে।",
            )
          : L("Updating your reminders…", "স্মরণিকা হালনাগাদ হচ্ছে…");
      retryTimer = window.setTimeout(
        () => {
          // A sleeping phone tries again when it wakes up instead.
          if (current?.confirmed && !document.hidden)
            refreshReminders(
              current.settings,
              current.table,
              current.storage,
              true,
            );
        },
        RETRY_AFTER[Math.min(own.tries, RETRY_AFTER.length) - 1] + 100,
      );
    })
    .finally(status);
}
/** Everything is in order: forget earlier tries and take the notice away. */
function settled() {
  clearTimeout(retryTimer);
  if (kind === "busy" || kind === "trouble") message = "";
  attempt = null;
}
/**
 * Turns reminders on for all prayers with one tap elsewhere: the same form,
 * never shown, does the work, so there is one way of doing it.
 */
export async function enableReminders(
  settings: Settings,
  table: Timetable | null,
  storage: ReminderStorage,
): Promise<void> {
  const host = document.createElement("div");
  host.hidden = true;
  document.body.append(host);
  mountReminders(host, settings, table, storage);
  host.querySelector<HTMLButtonElement>("#reminders-enable")!.click();
  // The question itself has been answered by then; the rest goes on alone.
  while (busy && Notification.permission === "default")
    await new Promise((resolve) => setTimeout(resolve, 150));
  const wait = setInterval(() => {
    if (busy) return;
    clearInterval(wait);
    host.remove();
  }, 1000);
}
export function mountReminders(
  host: HTMLElement,
  settings: Settings,
  table: Timetable | null,
  storage: ReminderStorage,
  confirmed = true,
) {
  setContext(settings, table, storage, confirmed);
  const saved = read(),
    choices = saved?.choices ?? defaults;
  host.innerHTML = `<section class="card spaced"><div class="section-head"><div><h2>${L("Notification schedule", "বিজ্ঞপ্তির সময়সূচি")}</h2></div></div><div id="reminders-overview"></div><form id="reminders-form"><fieldset class="reminder-prayers" ${confirmed ? "" : "disabled"}><legend>${L("Remind me for", "যে সালাতের জন্য স্মরণিকা চাই")}</legend>${PRAYER_IDS.map((id) => `<label class="check-label"><input type="checkbox" name="reminder-prayer" value="${id}" ${choices.prayers.includes(id) ? "checked" : ""}>${L(LABELS[id], { fajr: "ফজর", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "ইশা" }[id])}</label>`).join("")}</fieldset><label for="reminders-minutes">${L("When", "কখন")}</label><select id="reminders-minutes" ${confirmed ? "" : "disabled"}>${[0, 5, 10, 15, 30].map((n) => `<option value="${n}" ${choices.minutes === n ? "selected" : ""}>${n ? L(`${n} minutes before`, `${n} মিনিট আগে`) : L("At prayer start", "সালাতের শুরুতে")}</option>`).join("")}</select><details class="reminder-custom-leads"><summary>${L("Different time for each prayer", "প্রতিটি সালাতের সময় আলাদা করুন")}</summary><div class="reminder-lead-grid">${PRAYER_IDS.map((id) => `<label for="reminder-lead-${id}">${L(LABELS[id], { fajr: "ফজর", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "ইশা" }[id])}<select id="reminder-lead-${id}" data-reminder-lead="${id}" ${confirmed ? "" : "disabled"}><option value="">${L("Use default", "সাধারণ সময়")}</option>${REMINDER_LEADS.map((n) => `<option value="${n}" ${choices.minuteOverrides?.[id] === n ? "selected" : ""}>${n ? L(`${n} minutes before`, `${n} মিনিট আগে`) : L("At prayer start", "সালাতের শুরুতে")}</option>`).join("")}</select></label>`).join("")}</div></details><p class="small">${L("Enabling shares this device’s notification subscription and selected prayer times with our reminder service, which this device renews by itself. Your GPS coordinates stay on this device. Turn off to delete the server schedule.", "চালু করলে এই ডিভাইসের বিজ্ঞপ্তির সাবস্ক্রিপশন ও বাছাই করা সালাতের সময় আমাদের স্মরণিকা সেবায় যাবে; ডিভাইসটি নিজে থেকেই তা নবায়ন করবে। জিপিএস স্থানাঙ্ক এই ডিভাইসেই থাকবে। বন্ধ করলে সার্ভারের সময়সূচি মুছে যাবে।")}</p><div class="form-actions"><button type="button" class="button primary" id="reminders-enable">${saved?.enabled ? L("Save reminders", "স্মরণিকা সংরক্ষণ করুন") : L("Enable reminders", "স্মরণিকা চালু করুন")}</button><button type="button" class="button secondary" id="reminders-test">${L("Send test notification", "পরীক্ষামূলক বিজ্ঞপ্তি পাঠান")}</button><button type="button" class="button secondary" id="reminders-disable">${L("Turn off reminders", "স্মরণিকা বন্ধ করুন")}</button></div><p id="reminders-status" class="small" role="status" aria-live="polite"></p></form><a class="button secondary" href="#calendar">${L("Use calendar reminders", "ক্যালেন্ডারের স্মরণিকা ব্যবহার করুন")}</a></section>`;
  const button = host.querySelector<HTMLButtonElement>("#reminders-enable")!;
  button.addEventListener("click", async () => {
    if (busy || !confirmed || supported()) return;
    busy = true;
    kind = "answer";
    message = "";
    status();
    const token = ++generation;
    try {
      if (!currentTimingSource(storage, settings, table))
        throw Error(
          L(
            "Reload this page to use the latest saved prayer settings.",
            "সালাতের সর্বশেষ পছন্দ ব্যবহার করতে পৃষ্ঠাটি আবার খুলুন।",
          ),
        );
      const c = validateChoices({
        prayers: [
          ...host.querySelectorAll<HTMLInputElement>(
            '[name="reminder-prayer"]:checked',
          ),
        ].map((x) => x.value as ReminderPrayer),
        minutes: Number(
          host.querySelector<HTMLSelectElement>("#reminders-minutes")!.value,
        ),
        minuteOverrides: Object.fromEntries(
          [...host.querySelectorAll<HTMLSelectElement>("[data-reminder-lead]")]
            .filter((node) => node.value !== "")
            .map((node) => [node.dataset.reminderLead!, Number(node.value)]),
        ),
      });
      buildReminderSchedule(settings, table, c, new Date());
      let next = read();
      if (readWarning) throw Error(readWarning);
      if (!next) {
        const bytes = crypto.getRandomValues(new Uint8Array(32));
        next = {
          version: 1,
          consent: crypto.randomUUID(),
          token: Array.from(bytes, (x) => x.toString(16).padStart(2, "0")).join(
            "",
          ),
          enabled: false,
          revision: "",
          choices: c,
          expiresAt: 0,
          syncedAt: 0,
          fingerprint: "",
          language: getLanguage(),
        };
      }
      next = { ...next, choices: c };
      storage.setItem(REMINDERS_KEY, JSON.stringify(next));
      // Keep this permission request in the explicit click interaction, before network awaits.
      const permission = await Notification.requestPermission();
      if (permission !== "granted")
        throw Error(
          L(
            "Notification permission was not granted. You can try again in browser settings.",
            "বিজ্ঞপ্তির অনুমতি দেওয়া হয়নি। ব্রাউজারের সেটিংসে আবার চেষ্টা করতে পারবেন।",
          ),
        );
      if (!next.enabled) {
        await queue.catch(() => {});
        await request("disable", next.token);
        next = {
          ...next,
          token: Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) =>
            x.toString(16).padStart(2, "0"),
          ).join(""),
          consent: crypto.randomUUID(),
          expiresAt: 0,
          syncedAt: 0,
          fingerprint: "",
        };
        storage.setItem(REMINDERS_KEY, JSON.stringify(next));
      }
      const config = await request("config"),
        reg = await worker();
      let subscription = await reg.pushManager.getSubscription();
      if (!subscription) {
        next = { ...next, deliveryPaused: true };
        storage.setItem(REMINDERS_KEY, JSON.stringify(next));
        await workerState({ enabled: false, revision: "", expiresAt: 0 });
        subscription = await subscribe(reg, config.publicKey);
      }
      if (token !== generation) return;
      next = { ...next, enabled: true };
      storage.setItem(REMINDERS_KEY, JSON.stringify(next));
      queue = queue
        .catch(() => {})
        .then(() => exclusively(() => sync(next!, token)));
      await queue;
      button.textContent = L("Save reminders", "স্মরণিকা সংরক্ষণ করুন");
      host.querySelector("#reminders-form")?.removeAttribute("data-unsaved");
    } catch (e) {
      message =
        L(
          "Reminders were not enabled or refreshed. ",
          "স্মরণিকা চালু বা নবায়ন হয়নি। ",
        ) + (e as Error).message;
    } finally {
      busy = false;
      status();
    }
  });
  host.querySelector("#reminders-test")!.addEventListener("click", async () => {
    const saved = read();
    if (!saved?.enabled || busy || supported() || saved.expiresAt <= Date.now())
      return;
    busy = true;
    kind = "answer";
    status();
    try {
      await request("test", saved.token);
      message = L(
        "Test sent. Check your device’s notifications.",
        "পরীক্ষামূলক বিজ্ঞপ্তি পাঠানো হয়েছে। ডিভাইসের বিজ্ঞপ্তি দেখুন।",
      );
    } catch (e) {
      message = (e as Error).message;
    } finally {
      busy = false;
      status();
    }
  });
  host
    .querySelector("#reminders-disable")!
    .addEventListener("click", async () => {
      if (busy) return;
      busy = true;
      kind = "answer";
      ++generation;
      const saved = read();
      try {
        if (saved)
          storage.setItem(
            REMINDERS_KEY,
            JSON.stringify({ ...saved, enabled: false }),
          );
        await workerState({
          enabled: false,
          revision: "",
          expiresAt: 0,
          consent: saved?.consent,
          revoke: true,
        });
        await queue.catch(() => {});
        if (saved)
          storage.setItem(
            REMINDERS_KEY,
            JSON.stringify({ ...saved, enabled: false }),
          );
        else storage.setItem(REMINDERS_KEY, "");
        readWarning = "";
        const reg = await worker(),
          sub = await reg.pushManager.getSubscription();
        await sub?.unsubscribe();
        if (saved) await request("disable", saved.token);
        offUnfinished = false;
        message = L(
          "Reminders are off on this device.",
          "এই ডিভাইসে স্মরণিকা বন্ধ আছে।",
        );
        button.textContent = L("Enable reminders", "স্মরণিকা চালু করুন");
      } catch {
        offUnfinished = true;
        message = L(
          "Local alerts are paused. Connect and turn off again to finish deleting the server schedule.",
          "ডিভাইসের বিজ্ঞপ্তি থামানো আছে। সার্ভারের সময়সূচি মুছতে ইন্টারনেট চালু করে আবার বন্ধ করুন।",
        );
      } finally {
        busy = false;
        status();
      }
    });
  status();
}

if (typeof window !== "undefined")
  window.addEventListener("storage", (event) => {
    if (
      [
        REMINDERS_KEY,
        "islamic-companion.settings.v1",
        "islamic-companion.timetable.v1",
      ].includes(event.key ?? "")
    ) {
      ++generation;
      message = "";
      status();
    }
  });

// Refresh only visible summaries; the expensive schedule is cached until its next boundary.
if (typeof window !== "undefined")
  window.setInterval(() => {
    if (
      !document.hidden &&
      document.querySelector("#reminders-overview,#reminder-settings-summary")
    )
      status();
  }, 30000);
