import { addDays } from "../core/dates.ts";
import type { HijriCalendar } from "../core/hijri.ts";
import { hijriParts } from "../core/ramadan.ts";
const years = new Map<number, Map<string, string>>();
function validYear(year: number) {
  if (!Number.isInteger(year) || year < 1400 || year > 1500)
    throw Error("Choose a Hijri year from 1400 to 1500.");
}
export function toHijri(
  date: string,
  calendar?: HijriCalendar,
): {
  year: number;
  month: number;
  day: number;
} {
  // The bounds first: a local month cannot be worked out far outside them.
  validYear(hijriParts(date).year);
  const result = calendar?.parts(date) ?? hijriParts(date);
  validYear(result.year);
  return result;
}
export function toGregorian(
  year: number,
  month: number,
  day: number,
  calendar?: HijriCalendar,
): string {
  validYear(year);
  if (
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12 ||
    !Number.isInteger(day) ||
    day < 1 ||
    day > 30
  )
    throw Error("Choose a valid Hijri month and day.");
  if (calendar) {
    const index = year * 12 + month - 1;
    const date = addDays(calendar.start(index), day - 1);
    if (date < calendar.start(index + 1)) return date;
    throw Error("That month has 29 days. Choose another day.");
  }
  let dates = years.get(year);
  if (!dates) {
    dates = new Map();
    const approx = Math.floor(622 + ((year - 1) * 354.367) / 365.2425);
    for (
      let date = `${approx}-01-01`, i = 0;
      i < 1100;
      i++, date = addDays(date, 1)
    ) {
      const h = hijriParts(date);
      if (h.year === year) dates.set(`${h.month}-${h.day}`, date);
      else if (dates.size && h.year > year) break;
    }
    if (dates.size < 354 || dates.size > 355)
      throw Error("This browser could not calculate the selected Hijri year.");
    years.set(year, dates);
  }
  const date = dates.get(`${month}-${day}`);
  if (!date)
    throw Error(
      "That day does not exist in this Umm al-Qura month. Choose another day.",
    );
  return date;
}
