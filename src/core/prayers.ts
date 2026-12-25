import { methodParameters } from "./methods.ts";
import { Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from "adhan";
import { EVENT_IDS, METHODS } from "./types.ts";
import type { Settings, Schedule, Timetable, PrayerEvent } from "./types.ts";
import { addDays, dateKey, validDate } from "./dates.ts";
import { validateSettings } from "./settings.ts";
import { publishedDay } from "./timetable.ts";
export function calculateDay(date: string, input: Settings): Schedule {
  validDate(date);
  const s = validateSettings(input);
  const params = methodParameters(s.method, date);
  params.madhab = s.asr === "hanafi" ? Madhab.Hanafi : Madhab.Shafi;
  params.highLatitudeRule = {
    seventh: HighLatitudeRule.SeventhOfTheNight,
    middle: HighLatitudeRule.MiddleOfTheNight,
    angle: HighLatitudeRule.TwilightAngle,
  }[s.highLatitude];
  params.adjustments = { ...params.adjustments, ...s.adjustments };
  const coordinates = new Coordinates(
    s.location.latitude,
    s.location.longitude,
  );
  function forSolarDate(solarDate: string) {
    const [year, month, day] = solarDate.split("-").map(Number);
    return new PrayerTimes(
      coordinates,
      new Date(year, month - 1, day, 12),
      params,
    );
  }
  // A political timezone can lie across the date line from its longitude (e.g. Apia).
  // Anchor the solar cycle to the requested LOCAL transit date, not the UTC date label.
  let solarDate = date,
    times = forSolarDate(solarDate);
  for (let attempt = 0; attempt < 3; attempt++) {
    const transitDate = dateKey(times.dhuhr, s.location.timeZone);
    if (transitDate === date) break;
    solarDate = addDays(solarDate, transitDate > date ? -1 : 1);
    times = forSolarDate(solarDate);
  }
  if (dateKey(times.dhuhr, s.location.timeZone) !== date)
    throw Error(
      "The solar day could not be aligned with this location’s timezone. Check the selected timezone.",
    );
  const events = EVENT_IDS.map((id) => ({
    id,
    isPrayer: id !== "sunrise",
    at: Number.isFinite(times[id].getTime()) ? times[id] : null,
  }));
  let previous = -Infinity;
  for (const event of events) {
    if (event.at) {
      if (event.at.getTime() <= previous)
        throw Error(
          "These adjustments put the prayer times out of order. Review your calculation settings.",
        );
      previous = event.at.getTime();
    }
  }
  return { date, events, source: `Calculated · ${METHODS[s.method]}` };
}
export function getSchedule(
  date: string,
  s: Settings,
  table?: Timetable | null,
): Schedule | null {
  return s.mode === "published"
    ? table
      ? publishedDay(date, table)
      : null
    : calculateDay(date, s);
}
export function nextPrayer(
  now: Date,
  s: Settings,
  table?: Timetable | null,
): (PrayerEvent & { date: string }) | null {
  const zone =
      s.mode === "published" && table
        ? table.location.timeZone
        : s.location.timeZone,
    today = dateKey(now, zone);
  if (!getSchedule(today, s, table)) return null;
  if (s.mode === "calculated") {
    const candidates = [addDays(today, -1), today, addDays(today, 1)].flatMap(
      (date) =>
        getSchedule(date, s)!
          .events.filter(
            (event) => event.isPrayer && event.at && event.at > now,
          )
          .map((event) => ({ ...event, date })),
    );
    return (
      candidates.sort((a, b) => a.at!.getTime() - b.at!.getTime())[0] ?? null
    );
  }
  for (const date of [today, addDays(today, 1)]) {
    const day = getSchedule(date, s, table);
    if (!day) return null;
    for (const event of day.events)
      if (event.isPrayer && event.at && event.at > now)
        return { ...event, date };
  }
  return null;
}

/** The most recent prayer start, used only to show progress towards the next. */
export function previousPrayer(
  now: Date,
  s: Settings,
  table?: Timetable | null,
): Date | null {
  const zone =
    s.mode === "published" && table
      ? table.location.timeZone
      : s.location.timeZone;
  const today = dateKey(now, zone);
  return [addDays(today, -1), today]
    .flatMap((date) => getSchedule(date, s, table)?.events ?? [])
    .reduce<Date | null>(
      (last, { isPrayer, at }) =>
        isPrayer && at && at <= now && (!last || at > last) ? at : last,
      null,
    );
}

/** Which light the sky is in; decoration for Today, never a ruling. */
export function skyPhase(
  now: Date,
  events: PrayerEvent[],
): "night" | "dawn" | "day" | "dusk" {
  const passed = (id: PrayerEvent["id"]) => {
    const at = events.find((event) => event.id === id)?.at;
    return !!at && at <= now;
  };
  if (passed("isha")) return "night";
  if (passed("maghrib")) return "dusk";
  if (passed("sunrise")) return "day";
  return passed("fajr") ? "dawn" : "night";
}
