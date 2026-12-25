import { EVENT_IDS } from "./types.ts";
import type { Timetable, Schedule } from "./types.ts";
import { validateLocation } from "./location.ts";
import { localInstant, validDate } from "./dates.ts";
export function parseTimetable(text: string): Timetable {
  if (new TextEncoder().encode(text).byteLength > 1_000_000)
    throw Error("Timetables must be smaller than 1 MB.");
  let t: Timetable;
  try {
    t = JSON.parse(text);
  } catch {
    throw Error("Choose a valid JSON timetable.");
  }
  if (
    !t ||
    t.version !== 1 ||
    typeof t.source?.name !== "string" ||
    !t.source.name.trim() ||
    t.source.name.length > 120
  )
    throw Error("Timetable version 1 and a source name are required.");
  let url: URL | undefined;
  try {
    if (t.source.url === "" && t.source.kind === "manual") {
      /* Manual entry has no website requirement. */
    } else url = new URL(t.source.url);
  } catch {
    throw Error("Include the original timetable’s HTTPS source URL.");
  }
  if (url && (url.protocol !== "https:" || url.username || url.password))
    throw Error("The source URL must use HTTPS without credentials.");
  const location = validateLocation(t.location);
  if (!Array.isArray(t.days) || !t.days.length || t.days.length > 400)
    throw Error("Include between 1 and 400 timetable dates.");
  const seen = new Set<string>();
  const days = t.days
    .map((row) => {
      if (!row || typeof row.date !== "string")
        throw Error("Each row needs a date.");
      validDate(row.date);
      if (seen.has(row.date)) throw Error(`Duplicate date: ${row.date}`);
      seen.add(row.date);
      const clean = { date: row.date } as Timetable["days"][number];
      let previous = -Infinity;
      for (const id of EVENT_IDS) {
        if (typeof row[id] !== "string")
          throw Error(`${row.date}: ${id} is missing.`);
        let at: Date;
        try {
          at = localInstant(row.date, row[id], location.timeZone);
        } catch {
          throw Error(
            `${row.date}: ${id} has an invalid, ambiguous or nonexistent local time.`,
          );
        }
        if (at.getTime() <= previous)
          throw Error(
            `${row.date}: times must run from Fajr to Isha in chronological order on the same local date.`,
          );
        previous = at.getTime();
        clean[id] = row[id];
      }
      return clean;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
  return {
    version: 1,
    source: {
      name: t.source.name.trim(),
      url: url?.href ?? "",
      ...(t.source.kind === "manual" ? { kind: "manual" as const } : {}),
    },
    location,
    days,
  };
}
export function publishedDay(date: string, table: Timetable): Schedule | null {
  validDate(date);
  const row = table.days.find((day) => day.date === date);
  if (!row) return null;
  return {
    date,
    source: `User timetable · ${table.source.name}`,
    events: EVENT_IDS.map((id) => ({
      id,
      isPrayer: id !== "sunrise",
      at: localInstant(date, row[id], table.location.timeZone),
    })),
  };
}
