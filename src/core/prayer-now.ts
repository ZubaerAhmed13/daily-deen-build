import { addDays, dateKey } from "./dates.ts";
import { getSchedule } from "./prayers.ts";
import { solarDay } from "./solar.ts";
import type { EventId, Schedule, Settings, Timetable } from "./types.ts";

/**
 * What the clock means for prayer at this moment: a prayer's own time, one of
 * the three short times when prayer is not offered (Sahih Muslim 831), or the
 * open morning between sunrise and noon.
 */
export type Rest = "sunrise" | "zenith" | "sunset";
export type PrayerId = Exclude<EventId, "sunrise">;
export interface Span {
  kind: "prayer" | "rest" | "open";
  id: PrayerId | Rest | "duha";
  from: Date;
  to: Date;
  /** The civil date this span belongs to. */
  date: string;
}
/**
 * Minutes. Scholars estimate about 15 after sunrise, 5 to 10 before noon and 15
 * to 20 before sunset; the length changes with place and season.
 */
export const REST = { sunrise: 15, zenith: 10, sunset: 15 };
const minute = 60_000;

function zone(settings: Settings, table?: Timetable | null): string {
  return settings.mode === "published" && table
    ? table.location.timeZone
    : settings.location.timeZone;
}
function safe(
  date: string,
  settings: Settings,
  table?: Timetable | null,
): Schedule | null {
  try {
    return getSchedule(date, settings, table);
  } catch {
    return null;
  }
}
/** The day's prayer and rest times in order; missing events leave gaps. */
export function daySpans(
  date: string,
  settings: Settings,
  table?: Timetable | null,
): Span[] {
  const day = safe(date, settings, table);
  if (!day) return [];
  const at = (id: EventId) =>
    day.events.find((event) => event.id === id)?.at ?? null;
  const next = safe(addDays(date, 1), settings, table);
  const dawn = next?.events.find(({ id }) => id === "fajr")?.at ?? null;
  const [fajr, sunrise, dhuhr, asr, maghrib, isha] = (
    ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"] as const
  ).map(at);
  const spans: Span[] = [];
  const add = (
    kind: Span["kind"],
    id: Span["id"],
    from: Date | null,
    to: Date | null,
  ) => {
    if (from && to && to > from) spans.push({ kind, id, from, to, date });
  };
  add("prayer", "fajr", fajr, sunrise);
  const risen = sunrise && new Date(sunrise.getTime() + REST.sunrise * minute);
  // Without a rising and setting sun there is no highest point to wait for.
  const high =
    dhuhr && sunrise && maghrib
      ? new Date(dhuhr.getTime() - REST.zenith * minute)
      : null;
  add("rest", "sunrise", sunrise, risen);
  add("open", "duha", risen, high);
  add("rest", "zenith", high && risen && high < risen ? risen : high, dhuhr);
  add("prayer", "dhuhr", dhuhr, asr);
  // Maghrib in a timetable can start a little after the sun has set.
  let sunset = maghrib;
  try {
    const real = solarDay(date, settings.location).sunset;
    if (real && maghrib && Math.abs(+real - +maghrib) < 20 * minute)
      sunset = real < maghrib ? real : maghrib;
  } catch {
    /* Without a solar sunset, the timetable's Maghrib is used. */
  }
  const low = sunset && new Date(sunset.getTime() - REST.sunset * minute);
  add("prayer", "asr", asr, low ?? maghrib);
  add("rest", "sunset", low && asr && low < asr ? asr : low, maghrib);
  add("prayer", "maghrib", maghrib, isha);
  add("prayer", "isha", isha, dawn);
  return spans;
}
export function spanNow(
  now: Date,
  settings: Settings,
  table?: Timetable | null,
): Span | null {
  const today = dateKey(now, zone(settings, table));
  // After midnight, Isha still belongs to yesterday.
  for (const date of [today, addDays(today, -1)])
    for (const span of daySpans(date, settings, table))
      if (span.from <= now && now < span.to) return span;
  return null;
}
/**
 * The night runs from Maghrib to the next Fajr. Isha is best before its middle
 * (Sahih Muslim 612); its last third is the best time for tahajjud (758).
 */
export function nightTimes(
  date: string,
  settings: Settings,
  table?: Timetable | null,
): { middle: Date; lastThird: Date; end: Date } | null {
  const start = safe(date, settings, table)?.events.find(
    ({ id }) => id === "maghrib",
  )?.at;
  const end = safe(addDays(date, 1), settings, table)?.events.find(
    ({ id }) => id === "fajr",
  )?.at;
  if (!start || !end || end <= start) return null;
  const length = +end - +start;
  return {
    middle: new Date(+start + length / 2),
    lastThird: new Date(+start + (length * 2) / 3),
    end,
  };
}
