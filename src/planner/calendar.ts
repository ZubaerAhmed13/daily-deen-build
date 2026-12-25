import { addDays, validDate } from "../core/dates.ts";
import { getSchedule } from "../core/prayers.ts";
import { validateSettings } from "../core/settings.ts";
import { LABELS, METHODS, EVENT_IDS } from "../core/types.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { PRAYERS } from "./records.ts";
import type { PrayerId } from "./records.ts";
export interface CalendarOptions {
  start: string;
  end: string;
  alarm: number | null;
}
export interface CalendarSnapshot {
  markers: { date: string; prayer: PrayerId; at: string }[];
  text: string;
  eventCount: number;
  start: string;
  end: string;
  timeZone: string;
  source: string;
  alarm: number | null;
  generatedAt: string;
}
const encoder = new TextEncoder();
function text(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    .replaceAll("\\", "\\\\")
    .replaceAll("\n", "\\n")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,");
}
function fold(line: string): string {
  let result = "",
    length = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (length + size > 75) {
      result += "\r\n ";
      length = 1;
    }
    result += char;
    length += size;
  }
  return result + "\r\n";
}
const stamp = (at: Date) =>
  at.toISOString().slice(0, 19).replace(/[-:]/g, "") + "Z";
export async function buildPrayerCalendar(
  input: Settings,
  table: Timetable | null,
  options: CalendarOptions,
  now: Date,
): Promise<CalendarSnapshot> {
  const s = validateSettings(input);
  validDate(options.start);
  validDate(options.end);
  if (
    ![null, 0, 5, 10, 15, 30].includes(options.alarm) ||
    !Number.isFinite(now.getTime())
  )
    throw Error("Choose a supported calendar reminder.");
  const dates: string[] = [];
  for (
    let date = options.start;
    date <= options.end && dates.length < 32;
    date = addDays(date, 1)
  )
    dates.push(date);
  if (!dates.length || dates.length > 31 || dates.at(-1) !== options.end)
    throw Error(
      "Choose a date range of 1–31 days, with the end on or after the start.",
    );
  const location =
    s.mode === "published" && table ? table.location : s.location;
  const blocked: string[] = [];
  const days = dates.map((date) => {
    try {
      const schedule = getSchedule(date, s, table);
      const events = PRAYERS.map((id) =>
        schedule?.events.find((e) => e.id === id),
      );
      let previous = -Infinity;
      for (const event of events) {
        const ms = event?.at?.getTime();
        if (ms === undefined || !Number.isFinite(ms) || ms <= previous)
          throw Error("Unavailable or unordered prayer time.");
        previous = ms;
      }
      return { date, events };
    } catch {
      blocked.push(date);
      return null;
    }
  });
  if (blocked.length)
    throw Error(
      `Calendar unavailable for ${blocked.join(", ")}. Every date needs all five prayer times from the selected source; no file was created.`,
    );
  const identity = JSON.stringify([
    location.latitude,
    location.longitude,
    location.timeZone,
  ]);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    encoder.encode(identity),
  );
  const hash = Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
  const source =
    s.mode === "published" && table
      ? `User timetable · ${table.source.name}\nSource URL: ${table.source.url}`
      : `Calculated · ${METHODS[s.method]}\nAsr: ${s.asr}; high-latitude: ${s.highLatitude}\nManual offsets (minutes): ${EVENT_IDS.map((id) => `${LABELS[id]} ${s.adjustments[id]}`).join(", ")}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Daily Deen//Prayer Calendar 0.4//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${text(`Prayer times · ${location.name}`)}`,
  ];
  for (const day of days)
    for (const event of day!.events) {
      const at = event!.at!;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${day!.date}-${event!.id}-${hash}@islamic-companion.invalid`,
        `DTSTAMP:${stamp(now)}`,
        `DTSTART:${stamp(at)}`,
        `DTEND:${stamp(new Date(at.getTime() + 60_000))}`,
        `SUMMARY:${text(`${LABELS[event!.id]} · ${location.name}`)}`,
        `LOCATION:${text(location.name)}`,
        "TRANSP:TRANSPARENT",
        `DESCRIPTION:${text(`Prayer day: ${day!.date}\n${location.name} (${location.latitude}, ${location.longitude})\nTimezone: ${location.timeZone}\n${source}\nGenerated: ${now.toISOString()}\nOne-minute start marker; this is not the end of the prayer window.\nSnapshot only. Calendar settings determine reminder delivery.`)}`,
      );
      if (options.alarm !== null)
        lines.push(
          "BEGIN:VALARM",
          `TRIGGER:${options.alarm === 0 ? "PT0S" : `-PT${options.alarm}M`}`,
          "ACTION:DISPLAY",
          `DESCRIPTION:${text(`${LABELS[event!.id]} · ${location.name}`)}`,
          "END:VALARM",
        );
      lines.push("END:VEVENT");
    }
  lines.push("END:VCALENDAR");
  return {
    markers: days.flatMap((day) =>
      day!.events.map((event) => ({
        date: day!.date,
        prayer: event!.id as PrayerId,
        at: event!.at!.toISOString(),
      })),
    ),
    text: lines.map(fold).join(""),
    eventCount: dates.length * 5,
    start: options.start,
    end: options.end,
    timeZone: location.timeZone,
    source,
    alarm: options.alarm,
    generatedAt: now.toISOString(),
  };
}
