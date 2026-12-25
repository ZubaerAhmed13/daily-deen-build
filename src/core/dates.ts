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
export const CLOCK_KEY = "islamic-companion.clock.v1";
export type Clock = "auto" | "12" | "24";
let choice: Clock = "auto";
let twelve = false;
/** The phone's own setting; a browser only tells what its language uses. */
function phoneClock12(): boolean {
  if (typeof document === "undefined") return false;
  const phone = (globalThis as { DeenNative?: { info(voice: string): string } })
    .DeenNative;
  const { clock24 } = phone ? JSON.parse(phone.info("")) : {};
  return typeof clock24 === "boolean"
    ? !clock24
    : /1[12]/.test(
        new Intl.DateTimeFormat(undefined, {
          hour: "numeric",
        }).resolvedOptions().hourCycle ?? "",
      );
}
/** Looks at the phone again; true when the times read differently now. */
export function readClock(): boolean {
  const before = twelve;
  try {
    twelve = choice === "auto" ? phoneClock12() : choice === "12";
  } catch {
    /* The clock stays as it was. */
  }
  return twelve !== before;
}
export function setClock(value: string): void {
  choice = value === "12" || value === "24" ? value : "auto";
  readClock();
  try {
    if (choice === "auto") localStorage.removeItem(CLOCK_KEY);
    else localStorage.setItem(CLOCK_KEY, choice);
  } catch {
    /* It still changes until the app is closed. */
  }
}
export const clock12 = () => twelve;
export const clockChoice = () => choice;
try {
  const saved = localStorage.getItem(CLOCK_KEY);
  if (saved === "12" || saved === "24") choice = saved;
} catch {
  /* The phone's clock works when storage is blocked. */
}
readClock();
/** The owner's clock: 14:05, or 2:05 PM with a space that never breaks. */
export function formatTime(
  at: Date | null,
  timeZone: string,
  short = twelve,
): string {
  if (!at || !Number.isFinite(at.getTime())) return "Unavailable";
  const text = new Intl.DateTimeFormat(locale(), {
    timeZone,
    hour: short ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: short ? "h12" : "h23",
  }).format(at);
  return short ? text.toUpperCase().replace(/\s/, "\u00a0") : text;
}
/** Without AM or PM, where the prayer beside it already tells. */
export const bareTime = (at: Date | null, timeZone: string) =>
  formatTime(at, timeZone).split("\u00a0")[0];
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
