import type { Settings, Timetable } from "../core/types.ts";
import { dateKey, addDays } from "../core/dates.ts";
import { getSchedule } from "../core/prayers.ts";
import { dayReminders, PRAYER_IDS, validateChoices } from "./schedule.ts";
import type { ReminderChoices } from "./schedule.ts";

export const REMINDER_API =
  "https://hqfvevcnnemochtpsamu.supabase.co/functions/v1/prayer-reminders";
export const REMINDER_DB = "ic-prayer-reminders";
const PLAN_DAYS = 5 * 366;
const REBUILD_AFTER = 180 * 864e5;

/**
 * Five years of reminder times, kept on this device. The reminder server only
 * ever holds the next 30 days; each reminder that arrives lets the service
 * worker send the following days from this plan, so the app need not be opened.
 */
export interface ReminderPlan {
  version: 1;
  consent: string;
  token: string;
  language: string;
  timeZone: string;
  fingerprint: string;
  builtAt: number;
  /** Prayer number, prayer time and reminder time. */
  events: [number, number, number][];
}
export interface WorkerState {
  enabled: boolean;
  revision: string;
  expiresAt: number;
  consent?: string;
  renewedAt?: number;
}

/** One change of the server schedule at a time, across tabs and the worker. */
export const exclusively = <T>(work: () => Promise<T>): Promise<T> =>
  navigator.locks
    ? (navigator.locks.request(
        REMINDER_DB,
        // A page frozen in the background must not hold everyone up.
        { signal: AbortSignal.timeout(45_000) },
        work,
      ) as Promise<T>)
    : work();

async function values<T>(
  mode: IDBTransactionMode,
  use: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open(REMINDER_DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore("values");
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction("values", mode);
      const request = use(tx.objectStore("values"));
      tx.oncomplete = () => resolve(request.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
export const workerRecord = () =>
  values<WorkerState | undefined>("readonly", (store) => store.get("state"));

export async function planEvents(
  settings: Settings,
  table: Timetable | null,
  choices: ReminderChoices,
  now: Date,
  days = PLAN_DAYS,
  /** Lets the page breathe between months of calculation; false stops. */
  pause: () => Promise<boolean> = async () => true,
): Promise<ReminderPlan["events"] | null> {
  const chosen = validateChoices(choices);
  const zone =
    settings.mode === "published" && table
      ? table.location.timeZone
      : settings.location.timeZone;
  const today = dateKey(now, zone);
  const events: ReminderPlan["events"] = [];
  for (let i = 0; i < days; i++) {
    if (i % 30 === 29 && !(await pause())) return null;
    const day = getSchedule(addDays(today, i), settings, table);
    if (day)
      for (const { prayer, at, notifyAt } of dayReminders(day, chosen))
        events.push([PRAYER_IDS.indexOf(prayer), at, notifyAt]);
  }
  return events;
}

/** Keeps the plan on this device in step with the saved reminders. */
export async function keepPlan(
  saved: {
    consent: string;
    token: string;
    fingerprint: string;
    choices: ReminderChoices;
  },
  language: string,
  settings: Settings,
  table: Timetable | null,
  current: () => boolean,
): Promise<void> {
  const old = await values<ReminderPlan | undefined>("readonly", (store) =>
    store.get("plan"),
  );
  if (
    old?.consent === saved.consent &&
    old.token === saved.token &&
    old.fingerprint === saved.fingerprint &&
    old.language === language &&
    Math.abs(Date.now() - old.builtAt) < REBUILD_AFTER
  )
    return;
  const events = await planEvents(
    settings,
    table,
    saved.choices,
    new Date(),
    PLAN_DAYS,
    () => new Promise((resolve) => setTimeout(() => resolve(current()), 30)),
  );
  if (!events || !current()) return;
  const plan: ReminderPlan = {
    version: 1,
    consent: saved.consent,
    token: saved.token,
    fingerprint: saved.fingerprint,
    language,
    timeZone:
      settings.mode === "published" && table
        ? table.location.timeZone
        : settings.location.timeZone,
    builtAt: Date.now(),
    events,
  };
  await values("readwrite", (store) => store.put(plan, "plan"));
  // Where the browser offers it, a daily check covers days without reminders.
  const worker = (await navigator.serviceWorker.getRegistration()) as
    | (ServiceWorkerRegistration & {
        periodicSync?: {
          register(tag: string, options: object): Promise<void>;
        };
      })
    | undefined;
  await worker?.periodicSync
    ?.register("prayer-reminders", { minInterval: 864e5 })
    .catch(() => {});
}
