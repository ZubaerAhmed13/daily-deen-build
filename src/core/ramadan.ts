import { addDays, dateKey, formatTime, validDate } from "./dates.ts";
import { getSchedule } from "./prayers.ts";
import type { HijriCalendar } from "./hijri.ts";
import type { Location, Settings, Timetable, Schedule } from "./types.ts";
export const RAMADAN_KEY = "islamic-companion.ramadan.v1";
export interface RamadanOverride {
  year: number;
  start: string;
  length: number;
  authority: string;
}
export interface RamadanRange {
  year: number;
  dates: string[];
  authority: string;
  status: "Calculated / provisional" | "User-selected community dates";
}
const AUTHORITY = {
  moon: "New moon at your location",
  saudi: "Saudi Arabia",
  diyanet: "Diyanet",
};
export interface RamadanRow {
  date: string;
  day: number;
  sehri: Date | null;
  iftar: Date | null;
  durationMinutes: number | null;
  source: string;
  timeZone: string;
  issue: string | null;
}
const islamic = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});
export function hijriParts(date: string): {
  year: number;
  month: number;
  day: number;
} {
  if (islamic.resolvedOptions().calendar !== "islamic-umalqura")
    throw Error("This browser does not support the selected Hijri calendar.");
  const parts = islamic.formatToParts(new Date(`${validDate(date)}T12:00Z`));
  const get = (k: string) => Number(parts.find((p) => p.type === k)!.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}
const predicted = new Map<number, string[]>();
export function ramadanRange(
  year: number,
  override?: RamadanOverride,
  calendar?: HijriCalendar,
): RamadanRange {
  if (!Number.isInteger(year) || year < 1400 || year > 1500)
    throw Error("Choose a Hijri year from 1400 to 1500.");
  let dates = calendar ? [] : predicted.get(year);
  if (calendar) {
    const end = calendar.start(year * 12 + 9);
    for (
      let date = calendar.start(year * 12 + 8);
      date < end;
      date = addDays(date, 1)
    )
      dates!.push(date);
  }
  if (!dates) {
    const approx = Math.floor(622 + ((year - 1) * 354.367) / 365.2425);
    dates = [];
    for (
      let date = `${approx}-01-01`, i = 0;
      i < 1100;
      i++, date = addDays(date, 1)
    ) {
      const h = hijriParts(date);
      if (h.year === year && h.month === 9) dates.push(date);
      if (dates.length && h.month !== 9) break;
    }
    if (dates.length !== 29 && dates.length !== 30)
      throw Error("Ramadan dates could not be calculated in this browser.");
    predicted.set(year, dates);
  }
  if (override) {
    if (
      override.year !== year ||
      ![29, 30].includes(override.length) ||
      typeof override.authority !== "string" ||
      !override.authority.trim() ||
      override.authority.length > 120
    )
      throw Error("Enter a community name and a 29- or 30-day month.");
    validDate(override.start);
    const distance =
      Math.abs(
        new Date(override.start + "T12:00Z").getTime() -
          new Date(dates![0] + "T12:00Z").getTime(),
      ) / 86400000;
    if (distance > 7)
      throw Error(
        "Check the first fasting date: it is more than seven days from the calculated start.",
      );
    return {
      year,
      dates: Array.from({ length: override.length }, (_, i) =>
        addDays(override.start, i),
      ),
      authority: override.authority.trim(),
      status: "User-selected community dates",
    };
  }
  return {
    year,
    dates: [...dates!],
    authority: calendar
      ? AUTHORITY[calendar.follow]
      : "Umm al-Qura (browser calendar)",
    status: "Calculated / provisional",
  };
}
/** A seasonal entry follows the same saved authority as the Ramadan calendar. */
export function seasonalRamadan(
  date: string,
  policies: Record<string, RamadanOverride>,
  calendar?: HijriCalendar,
): RamadanRange | null {
  const year = (calendar?.parts(date) ?? hijriParts(date)).year;
  if (year < 1400 || year > 1500) return null;
  const range = ramadanRange(year, policies[String(year)], calendar);
  return range.dates.includes(date) ? range : null;
}
export function upcomingRamadan(
  now: Date,
  timeZone: string,
  calendar?: HijriCalendar,
): number {
  const today = dateKey(now, timeZone);
  const h = calendar?.parts(today) ?? hijriParts(today);
  return h.month <= 9 ? h.year : h.year + 1;
}
export function readRamadanPolicies(storage: Pick<Storage, "getItem">): {
  policies: Record<string, RamadanOverride>;
  warning: string | null;
  unreadable?: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(RAMADAN_KEY);
  } catch {
    return { policies: {}, warning: "Ramadan storage is inaccessible." };
  }
  try {
    if (raw === null) return { policies: {}, warning: null };
    const data = JSON.parse(raw);
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      Object.keys(data).length > 101
    )
      throw Error("Invalid policies");
    const policies: Record<string, RamadanOverride> = {};
    for (const [year, policy] of Object.entries(data)) {
      if (
        !policy ||
        typeof policy !== "object" ||
        Array.isArray(policy) ||
        String(Number(year)) !== year
      )
        throw Error("Invalid policy");
      ramadanRange(Number(year), policy as RamadanOverride);
      policies[year] = policy as RamadanOverride;
    }
    return { policies, warning: null };
  } catch {
    return {
      policies: {},
      unreadable: true,
      warning:
        "Saved Ramadan dates are unreadable and protected. Download a backup and recover them in Settings.",
    };
  }
}
export function ramadanRows(
  settings: Settings,
  table: Timetable | null,
  range: RamadanRange,
): RamadanRow[] {
  const zone =
    settings.mode === "published" && table
      ? table.location.timeZone
      : settings.location.timeZone;
  return range.dates.map((date, i) => {
    let day: Schedule | null = null,
      issue: string | null = null;
    try {
      day = getSchedule(date, settings, table);
    } catch (error) {
      issue =
        error instanceof Error
          ? error.message
          : "Prayer calculation unavailable. Review your preferences.";
    }
    const sehri = day?.events.find((e) => e.id === "fajr")?.at ?? null,
      iftar = day?.events.find((e) => e.id === "maghrib")?.at ?? null;
    return {
      date,
      day: i + 1,
      sehri,
      iftar,
      durationMinutes:
        sehri && iftar && iftar > sehri
          ? Math.round((iftar.getTime() - sehri.getTime()) / 60000)
          : null,
      source:
        day?.source ??
        (settings.mode === "published"
          ? "User timetable · Date not covered"
          : "Calculated · Unavailable"),
      timeZone: zone,
      issue,
    };
  });
}
export function nextFastEvent(
  now: Date,
  rows: RamadanRow[],
): { kind: "sehri" | "iftar"; at: Date; date: string } | null {
  if (!rows.length) return null;
  const today = dateKey(now, rows[0].timeZone);
  let next: { kind: "sehri" | "iftar"; at: Date; date: string } | null = null;
  for (const row of rows) {
    if (!row.sehri || !row.iftar) {
      if (row.date >= today) break;
      continue;
    }
    for (const [kind, at] of [
      ["sehri", row.sehri],
      ["iftar", row.iftar],
    ] as const)
      if (at > now && (!next || at < next.at))
        next = { kind, at, date: row.date };
  }
  return next;
}
export function ramadanCsv(
  rows: RamadanRow[],
  range: RamadanRange,
  location: Location,
): string {
  const cell = (v: unknown) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const records = [
    [
      "Day",
      "Date",
      "Sehri end (Fajr)",
      "Iftar (Maghrib)",
      "Sehri local date",
      "Iftar local date",
      "Timezone",
      "Location",
      "Timing source",
      "Timing issue",
      "Calendar authority",
      "Calendar status",
    ],
    ...rows.map((r) => [
      r.day,
      r.date,
      formatTime(r.sehri, r.timeZone, false),
      formatTime(r.iftar, r.timeZone, false),
      r.sehri ? dateKey(r.sehri, r.timeZone) : "",
      r.iftar ? dateKey(r.iftar, r.timeZone) : "",
      r.timeZone,
      location.name,
      r.source,
      r.issue ?? "",
      range.authority,
      range.status,
    ]),
  ];
  return "\uFEFF" + records.map((row) => row.map(cell).join(",")).join("\r\n");
}
