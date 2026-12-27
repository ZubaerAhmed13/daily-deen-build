import { highlightLines } from "../companion/highlight.ts";
import { addDays, bareTime, clock12, dateKey } from "../core/dates.ts";
import { ANNOUNCED_KEY, MONTHS, MOON_KEY, myCalendar } from "../core/hijri.ts";
import { getLanguage, L, locale } from "../core/language.ts";
import { getSchedule } from "../core/prayers.ts";
import { RAMADAN_KEY } from "../core/ramadan.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { PRAYER_IDS } from "../reminders/schedule.ts";
import { MODES, VOICES } from "./choices.ts";
import type { Choices } from "./choices.ts";

/** Long enough that the adhan goes on though the app is rarely opened. */
const DAYS = 370;

export const prayerNames = () => [
  L("Fajr", "ফজর"),
  L("Dhuhr", "যোহর"),
  L("Asr", "আসর"),
  L("Maghrib", "মাগরিব"),
  L("Isha", "ইশা"),
];

export interface PlanDay {
  /** The Islamic date of the daytime. */
  h: string;
  /** The five prayers, 0 where the source has no time. */
  at: number[];
  t: string[];
  /** Special days to name, by day and from Maghrib. */
  d?: string[];
  e?: string[];
}
export function planDay(
  date: string,
  settings: Settings,
  table: Timetable | null,
  calendar: ReturnType<typeof myCalendar>,
  zone: string,
): PlanDay {
  const day = getSchedule(date, settings, table);
  const times = PRAYER_IDS.map(
    (id) => day?.events.find((event) => event.id === id)?.at ?? null,
  );
  let h = "";
  let d: string[] = [];
  let e: string[] = [];
  try {
    const hijri = calendar.parts(date);
    const n = (value: number) =>
      value.toLocaleString(locale(), { useGrouping: false });
    const [en, bn] = MONTHS[hijri.month - 1];
    h = `${n(hijri.day)} ${L(en, bn)} ${n(hijri.year)}`;
    d = highlightLines(date, false, calendar);
    e = highlightLines(date, true, calendar);
  } catch {
    /* The times matter more than the date above them. */
  }
  return {
    h,
    at: times.map((at) => at?.getTime() ?? 0),
    t: times.map((at) => (at ? bareTime(at, zone) : "–")),
    ...(d.length ? { d } : {}),
    ...(e.length ? { e } : {}),
  };
}

/** The theme's own colours, so the widget belongs to the app beside it. */
function colors() {
  const style = getComputedStyle(document.documentElement);
  const role = (name: string) => style.getPropertyValue(name).trim();
  const hex = (value: string) =>
    value.length === 4 ? value.replace(/\w/g, "$&$&") : value;
  return {
    back: hex(role("--look-hero")),
    text: "#ffffff",
    soft: "#d5dfe3",
    chip: hex(role("--look-highlight")),
    chipText: hex(role("--look-hero")),
  };
}

const daysTag = (settings: Settings, table: Timetable | null, now: Date) =>
  JSON.stringify([
    2,
    settings,
    settings.mode === "published" ? table : null,
    dateKey(now, settings.location.timeZone),
    getLanguage(),
    clock12(),
    [MOON_KEY, ANNOUNCED_KEY, RAMADAN_KEY].map((key) =>
      localStorage.getItem(key),
    ),
  ]);

/** What a plan was made from; it is made again when any of this changes. */
export function planTag(
  settings: Settings,
  table: Timetable | null,
  choices: Choices,
  now: Date,
): string {
  const text =
    daysTag(settings, table, now) +
    JSON.stringify([choices, document.documentElement.dataset.companionTheme]);
  let hash = 5381;
  for (let i = 0; i < text.length; i++)
    hash = (Math.imul(hash, 33) ^ text.charCodeAt(i)) >>> 0;
  return hash.toString(36) + text.length.toString(36);
}

let made: { tag: string; days: PlanDay[] } | null = null;

export async function buildPlan(
  settings: Settings,
  table: Timetable | null,
  choices: Choices,
  now: Date,
  /** False once a newer plan is wanted instead. */
  current: () => boolean,
): Promise<object | null> {
  const zone =
    settings.mode === "published" && table
      ? table.location.timeZone
      : settings.location.timeZone;
  const calendar = myCalendar(localStorage, settings.location);
  const today = dateKey(now, zone);
  const tag = daysTag(settings, table, now);
  const days: PlanDay[] = made?.tag === tag ? made.days : [];
  // From yesterday: in a northern summer its Isha can still be to come.
  for (let i = days.length - 1; i < DAYS; i++) {
    if (i % 10 === 9) {
      await new Promise((resolve) => setTimeout(resolve));
      if (!current()) return null;
    }
    days.push(planDay(addDays(today, i), settings, table, calendar, zone));
  }
  made = { tag, days };
  return {
    v: 1,
    tag: planTag(settings, table, choices, now),
    on: choices.on,
    names: prayerNames(),
    modes: choices.modes.map((mode) => MODES[mode]),
    before: choices.before,
    evenSilent: choices.evenSilent,
    voice: VOICES[choices.voice].url,
    text: {
      now: L("Time for %s", "%s-এর সময় হয়েছে"),
      soon: L("%1$s in %2$s minutes", "%2$s মিনিট পর %1$s"),
      test: L("The adhan works", "আযান ঠিকমতো কাজ করছে"),
      stop: L("Stop", "থামান"),
      next: L("Next prayer", "পরবর্তী সালাত"),
      left: L("in %s", "আর %s"),
      renew: L(
        "Open Daily Deen to keep the adhan going",
        "আযান চালু রাখতে ডেইলি দ্বীন খুলুন",
      ),
    },
    colors: colors(),
    days,
  };
}
