import { L } from "../core/language.ts";
import { formatTime } from "../core/dates.ts";
import { nextPrayer } from "../core/prayers.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { PRAYER_IDS } from "../reminders/schedule.ts";
import { esc, icon } from "../ui/shared.ts";
import { ask, hear, native } from "./bridge.ts";
import { LEADS, readChoices, saveChoices, VOICES } from "./choices.ts";
import type { Choices } from "./choices.ts";
import { buildPlan, planTag, prayerNames } from "./plan.ts";
import "./native.css";

interface Phone {
  notifications: boolean;
  exact: boolean;
  battery: boolean;
  adhan: boolean;
  widgets: boolean;
  tag: string;
}
interface Place {
  settings: Settings;
  table: Timetable | null;
  confirmed: boolean;
}
let place: Place | null = null;
let round = 0;
let building = "";
let fetching = "";
let sound: "quiet" | "playing" = "quiet";
let status = "";
let repaint = () => {};

const phone = (choices: Choices): Phone =>
  JSON.parse(native!.info(VOICES[choices.voice].url));

/** Keeps the phone's plan and adhan in step with what the app shows. */
export function keepPhone(next: Place): void {
  place = next;
  if (!next.confirmed) return;
  const choices = readChoices(localStorage);
  const now = new Date();
  const state = phone(choices);
  if (choices.on && !state.adhan && navigator.onLine) {
    const { url } = VOICES[choices.voice];
    if (fetching !== url) ask("adhan", { voice: url });
    fetching = url;
  }
  const tag = planTag(next.settings, next.table, choices, now);
  if (state.tag === tag || building === tag) return;
  building = tag;
  const own = ++round;
  void buildPlan(next.settings, next.table, choices, now, () => own === round)
    .then((plan) => {
      if (plan && own === round) ask("plan", plan);
    })
    .catch(() => {})
    .finally(() => {
      if (own === round) building = "";
    });
}

function change(edit: Partial<Choices>) {
  saveChoices(localStorage, { ...readChoices(localStorage), ...edit });
  if (place) keepPhone(place);
  repaint();
}
/** One tap: the adhan is on, and the phone asks what it has to. */
function turnOn() {
  change({ on: true, asked: true });
  ask("notifications");
}

/** The answer given while the app introduces itself. */
export const answerAdhan = (yes: boolean) =>
  yes ? turnOn() : change({ asked: true });

hear("notifications", () => repaint());
hear("shown", () => repaint());
hear("adhan-ready", () => {
  fetching = "";
  repaint();
});
hear("adhan-missing", () => {
  fetching = "";
  repaint();
});
hear("adhan", (state) => {
  sound = state === "playing" ? "playing" : "quiet";
  status = "";
  repaint();
});

/** The line under “Adhan & reminders” in the settings. */
export function paintSummary(): void {
  const line = document.querySelector("#reminder-settings-summary");
  if (!line || !place?.confirmed) return;
  const { on } = readChoices(localStorage);
  const next = nextPrayer(new Date(), place.settings, place.table);
  const at = next
    ? ` · ${prayerNames()[PRAYER_IDS.indexOf(next.id as "fajr")]} ${formatTime(next.at, place.settings.location.timeZone)}`
    : "";
  line.textContent = on ? L("On", "চালু") + at : L("Off", "বন্ধ");
}

/** An invitation on the home page, until it is answered once. */
export function inviteAdhan(root: HTMLElement): void {
  if (!place?.confirmed) return;
  const { on, asked } = readChoices(localStorage);
  const before = root.querySelector(".today-essentials");
  if (on || asked || !before || root.querySelector(".adhan-invite")) return;
  const card = document.createElement("section");
  card.className = "card adhan-invite";
  card.innerHTML = `${icon("bell")}<h2>${L("Hear the adhan at prayer time", "সালাতের সময় আযান শুনুন")}</h2><div class="adhan-actions"><button type="button" class="button primary" data-yes>${L("Turn on", "চালু করুন")}</button><button type="button" class="button secondary" data-no>${L("Not now", "এখন নয়")}</button></div>`;
  card.querySelector("[data-yes]")!.addEventListener("click", () => {
    turnOn();
    location.hash = "settings/reminders";
  });
  card.querySelector("[data-no]")!.addEventListener("click", () => {
    change({ asked: true });
    card.remove();
  });
  before.before(card);
}

const option = (value: number, text: string, chosen: number) =>
  `<option value="${value}"${value === chosen ? " selected" : ""}>${esc(text)}</option>`;

export function mountAdhanPanel(host: HTMLElement): void {
  const problem = (page: string, text: string, action: string) =>
    `<div class="adhan-problem">${icon("bell")}<p>${text}</p><button type="button" class="button secondary compact" data-settings="${page}">${action}</button></div>`;

  function paint() {
    if (!host.isConnected) return;
    const choices = readChoices(localStorage);
    const state = phone(choices);
    const active = document.activeElement?.id;
    const allow = L("Allow", "অনুমতি দিন");
    host.innerHTML = `<section class="card adhan-panel"><div class="adhan-title"><h2>${L("Adhan at prayer time", "সালাতের সময় আযান")}</h2><button type="button" class="adhan-switch" id="adhan-on" role="switch" aria-checked="${choices.on}" aria-label="${L("Adhan at prayer time", "সালাতের সময় আযান")}"${place?.confirmed ? "" : " disabled"}><span></span></button></div>${
      choices.on
        ? `${state.notifications ? "" : problem("notifications", L("Notifications are blocked", "বিজ্ঞপ্তি বন্ধ আছে"), allow)}${state.exact ? "" : problem("exact", L("Alarms are not allowed", "অ্যালার্মের অনুমতি নেই"), allow)}<div class="adhan-prayers">${prayerNames()
            .map(
              (name, i) =>
                `<label for="adhan-${i}"><span>${name}</span><select id="adhan-${i}" data-prayer="${i}">${[L("Adhan", "আযান"), L("Notification", "বিজ্ঞপ্তি"), L("Off", "বন্ধ")].map((text, mode) => option(mode, text, choices.modes[i])).join("")}</select></label>`,
            )
            .join(
              "",
            )}<label for="adhan-before"><span>${L("Early reminder", "আগাম স্মরণিকা")}</span><select id="adhan-before">${LEADS.map((n) => option(n, n ? L(`${n} minutes before`, `${n.toLocaleString("bn-BD")} মিনিট আগে`) : L("Off", "বন্ধ"), choices.before)).join("")}</select></label><label for="adhan-voice"><span>${L("Voice", "কণ্ঠ")}</span><select id="adhan-voice">${VOICES.map(({ name }, i) => option(i, name, choices.voice)).join("")}</select></label></div><label class="check-label"><input type="checkbox" id="adhan-silent"${choices.evenSilent ? " checked" : ""}>${L("Also when the phone is on silent", "ফোন সাইলেন্ট থাকলেও")}</label><div class="adhan-actions"><button type="button" class="button secondary" id="adhan-play">${icon(sound === "playing" ? "x" : "play")}<span>${sound === "playing" ? L("Stop", "থামান") : L("Listen", "শুনুন")}</span></button><button type="button" class="button secondary" id="adhan-test">${icon("bell")}<span>${L("Test in 10 s", "১০ সেকেন্ডে পরীক্ষা")}</span></button></div>`
        : ""
    }<p id="adhan-status" class="small" role="status">${esc(
      status ||
        (choices.on && !state.adhan
          ? navigator.onLine
            ? L("Saving the adhan on this phone…", "আযান ফোনে সংরক্ষণ হচ্ছে…")
            : L(
                "Connect once to save the adhan on this phone.",
                "আযান ফোনে রাখতে একবার ইন্টারনেট চালু করুন।",
              )
          : ""),
    )}</p></section>${
      choices.on && !state.battery
        ? `<section class="card adhan-panel"><h2>${L("If the adhan ever stays silent", "আযান না বাজলে")}</h2><p>${L("Set Battery to “Unrestricted” for Daily Deen.", "ডেইলি দ্বীনের জন্য ব্যাটারি “Unrestricted” করুন।")}</p><button type="button" class="button secondary" data-settings="app">${icon("settings")}<span>${L("Phone settings", "ফোনের সেটিংস")}</span></button></section>`
        : ""
    }${
      state.widgets
        ? `<section class="card adhan-panel"><h2>${L("On your Home Screen", "হোম স্ক্রিনে")}</h2><div class="adhan-actions"><button type="button" class="button secondary" data-widget="next">${icon("plus")}<span>${L("Next prayer", "পরবর্তী সালাত")}</span></button><button type="button" class="button secondary" data-widget="today">${icon("plus")}<span>${L("Today’s prayers", "আজকের সালাত")}</span></button></div></section>`
        : ""
    }`;
    if (active) host.querySelector<HTMLElement>("#" + active)?.focus();
  }
  repaint = () => {
    paint();
    paintSummary();
  };
  host.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLElement>("button");
    if (!button) return;
    const { settings, widget } = button.dataset;
    status = "";
    if (settings) ask("settings", { page: settings });
    else if (widget) ask("widget", { kind: widget });
    else if (button.id === "adhan-on") {
      if (readChoices(localStorage).on) change({ on: false });
      else turnOn();
    } else if (button.id === "adhan-play")
      ask(sound === "playing" ? "stop" : "play", {
        title: L("Adhan", "আযান"),
      });
    else if (button.id === "adhan-test") {
      ask("test");
      status = L(
        "Lock your phone now and wait.",
        "এখন ফোন লক করে অপেক্ষা করুন।",
      );
      repaint();
    }
  });
  host.addEventListener("change", (event) => {
    const field = event.target as HTMLSelectElement & HTMLInputElement;
    const value = Number(field.value);
    status = "";
    if (field.dataset.prayer) {
      const modes = [...readChoices(localStorage).modes];
      modes[Number(field.dataset.prayer)] = value;
      change({ modes });
    } else if (field.id === "adhan-before") change({ before: value });
    else if (field.id === "adhan-voice") {
      ask("stop");
      change({ voice: value });
    } else if (field.id === "adhan-silent")
      change({ evenSilent: field.checked });
  });
  repaint();
}
