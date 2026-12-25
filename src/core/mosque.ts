import { parseTimetable } from "./timetable.ts";
import type { Location, TimetableRow } from "./types.ts";
export function mosqueTimetable(
  name: string,
  url: string,
  location: Location,
  days: TimetableRow[],
) {
  return parseTimetable(
    JSON.stringify({
      version: 1,
      source: { name: name.trim(), url: url.trim(), kind: "manual" },
      location,
      days,
    }),
  );
}
