import { locale } from "./language.ts";
import { Temporal } from "@js-temporal/polyfill";
export function validDate(date: string): string {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number(date.slice(0, 4)) < 1900 ||
    Number(date.slice(0, 4)) > 2100
  )
    throw Error("Choose a valid date between 1900 and 2100.");
  Temporal.PlainDate.from(date, { overflow: "reject" });
  return date;
}
export function dateKey(now: Date, timeZone: string): string {
  return Temporal.Instant.fromEpochMilliseconds(now.getTime())
    .toZonedDateTimeISO(timeZone)
    .toPlainDate()
    .toString();
}
export function addDays(date: string, days: number): string {
  return Temporal.PlainDate.from(validDate(date)).add({ days }).toString();
}
export function monthDates(date: string): string[] {
  const start = Temporal.PlainDate.from(validDate(date)).with({ day: 1 });
  return Array.from({ length: start.daysInMonth }, (_, i) =>
    start.add({ days: i }).toString(),
  );
}
export function formatTime(at: Date | null, timeZone: string): string {
  if (!at || !Number.isFinite(at.getTime())) return "Unavailable";
  return new Intl.DateTimeFormat(locale(), {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(at);
}
export function localInstant(
  date: string,
  time: string,
  timeZone: string,
): Date {
  validDate(date);
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
    throw Error("Times must use 24-hour HH:MM format.");
  return new Date(
    Temporal.ZonedDateTime.from(`${date}T${time}[${timeZone}]`, {
      disambiguation: "reject",
    }).epochMilliseconds,
  );
}
export function friendlyDate(
  date: string,
  length: "long" | "short" = "long",
): string {
  return new Intl.DateTimeFormat(locale(), {
    timeZone: "UTC",
    weekday: length,
    day: "numeric",
    month: "long",
    year: length === "long" ? "numeric" : undefined,
  }).format(new Date(`${validDate(date)}T12:00Z`));
}
