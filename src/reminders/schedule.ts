import { getSchedule } from "../core/prayers.ts";
import { dateKey, addDays } from "../core/dates.ts";
import { validateSettings } from "../core/settings.ts";
import type { Schedule, Settings, Timetable } from "../core/types.ts";
export const PRAYER_IDS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export type ReminderPrayer = (typeof PRAYER_IDS)[number];
export interface ReminderChoices {
  prayers: readonly ReminderPrayer[];
  minutes: number;
  /** Optional per-prayer lead-time overrides; older saved choices need no migration. */
  minuteOverrides?: Partial<Record<ReminderPrayer, number>>;
}
export interface ReminderEvent {
  prayer: ReminderPrayer;
  at: number;
  notifyAt: number;
}
export const REMINDER_LEADS = [0, 5, 10, 15, 30] as const;
export function validateChoices(c: ReminderChoices): ReminderChoices {
  if (
    !c ||
    !Array.isArray(c.prayers) ||
    !c.prayers.length ||
    c.prayers.length > 5 ||
    new Set(c.prayers).size !== c.prayers.length ||
    c.prayers.some((x) => !PRAYER_IDS.includes(x)) ||
    !REMINDER_LEADS.includes(c.minutes as (typeof REMINDER_LEADS)[number]) ||
    (c.minuteOverrides !== undefined &&
      (!c.minuteOverrides ||
        typeof c.minuteOverrides !== "object" ||
        Array.isArray(c.minuteOverrides) ||
        Object.entries(c.minuteOverrides).some(
          ([id, n]) =>
            !PRAYER_IDS.includes(id as ReminderPrayer) ||
            !REMINDER_LEADS.includes(n as (typeof REMINDER_LEADS)[number]),
        )))
  )
    throw Error("Choose prayers and a supported reminder time.");
  return {
    prayers: [...c.prayers],
    minutes: c.minutes,
    ...(c.minuteOverrides && Object.keys(c.minuteOverrides).length
      ? {
          minuteOverrides: Object.fromEntries(
            PRAYER_IDS.filter(
              (id) => c.minuteOverrides?.[id] !== undefined,
            ).map((id) => [id, c.minuteOverrides![id]]),
          ),
        }
      : {}),
  };
}
export function reminderFingerprint(
  s: Settings,
  table: Timetable | null,
  c: ReminderChoices,
): string {
  return JSON.stringify([
    validateSettings(s),
    s.mode === "published" ? table : null,
    validateChoices(c),
  ]);
}
/** The chosen prayers of one day with the moment to be reminded of each. */
export function dayReminders(
  day: Schedule,
  choices: ReminderChoices,
): ReminderEvent[] {
  return day.events.flatMap(({ id, isPrayer, at }) => {
    const prayer = id as ReminderPrayer;
    if (!isPrayer || !at || !choices.prayers.includes(prayer)) return [];
    const lead = choices.minuteOverrides?.[prayer] ?? choices.minutes;
    return [
      { prayer, at: at.getTime(), notifyAt: at.getTime() - lead * 60000 },
    ];
  });
}
export function buildReminderSchedule(
  input: Settings,
  table: Timetable | null,
  choices: ReminderChoices,
  now: Date,
): {
  events: ReminderEvent[];
  expiresAt: number;
  timeZone: string;
  missingDays: number;
} {
  const s = validateSettings(input),
    c = validateChoices(choices),
    timeZone =
      s.mode === "published" && table
        ? table.location.timeZone
        : s.location.timeZone;
  if (!Number.isFinite(now.getTime()))
    throw Error("The device date is unavailable.");
  const today = dateKey(now, timeZone),
    limit = now.getTime() + 30 * 86400000,
    events: ReminderEvent[] = [];
  let missingDays = 0;
  for (let i = -1; i <= 30; i++) {
    const day = getSchedule(addDays(today, i), s, table);
    if (!day) {
      if (i >= 0) missingDays++;
      continue;
    }
    if (i >= 0)
      missingDays += day.events.filter(
        ({ id, isPrayer, at }) =>
          isPrayer && !at && c.prayers.includes(id as ReminderPrayer),
      ).length;
    events.push(
      ...dayReminders(day, c).filter(
        ({ notifyAt }) => notifyAt > now.getTime() && notifyAt <= limit,
      ),
    );
  }
  events.sort((a, b) => a.notifyAt - b.notifyAt);
  if (!events.length)
    throw Error(
      "No future prayer times are available. Check your location or mosque timetable.",
    );
  return {
    events,
    expiresAt: Math.min(limit, events.at(-1)!.notifyAt + 120000),
    timeZone,
    missingDays,
  };
}
