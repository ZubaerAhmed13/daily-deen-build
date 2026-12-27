import { addDays } from "../core/dates.ts";
import type { HijriCalendar } from "../core/hijri.ts";
import { L, locale } from "../core/language.ts";
import { specialDays } from "./days-data.ts";
import type { SpecialDay } from "./days-data.ts";

/** Weekly and monthly days, and the days after Eid, are named a day ahead. */
const SMALL = ["friday", "white", "tashreeq"];
/** The great days are named this many days ahead. */
export const AHEAD = 15;
const gap = (from: string, to: string) =>
  Math.round(
    (Date.parse(to + "T12:00Z") - Date.parse(from + "T12:00Z")) / 864e5,
  );

export interface Highlight {
  day: SpecialDay;
  when: string;
}
/**
 * The special days to name on Today and in the phone's widget: at most two,
 * the more important first, so that days falling together share the place.
 * `date` is the civil day; after Maghrib the next Islamic day has begun.
 */
export function highlights(
  date: string,
  evening: boolean,
  calendar: HijriCalendar,
): Highlight[] {
  const now = evening ? addDays(date, 1) : date;
  return (
    specialDays(now, calendar, AHEAD)
      .flatMap((day) => {
        const small = SMALL.includes(day.id);
        const away = gap(now, day.date);
        // The six days of Shawwal last a month and are found under Special days.
        if (day.id === "shawwal" || gap(date, day.date) > (small ? 1 : AHEAD))
          return [];
        const order = small
          ? away <= 0
            ? 2
            : 2.5
          : away > 1
            ? 3
            : away === 1
              ? 1
              : day.end
                ? 1.5
                : 0;
        return [{ day, order }];
      })
      .sort((a, b) => a.order - b.order || a.day.date.localeCompare(b.day.date))
      // On Eid itself the ten days that end with it need no place of their own.
      .filter(
        ({ day, order }, _, all) =>
          !(order === 1.5 && day.end === now && all[0].order === 0),
      )
      .slice(0, 2)
      .map(({ day }) => ({ day, when: whenText(day, date, evening) }))
  );
}
/** "Today", "Tomorrow", "In 12 days"; a night belongs to the day after it. */
export function whenText(
  day: SpecialDay,
  today: string,
  evening = false,
): string {
  const days = gap(today, day.date);
  const n = days.toLocaleString(locale(), { useGrouping: false });
  if (evening && days === 1 && day.id !== "friday")
    return L("Tonight", "আজ রাত");
  return days <= 0
    ? day.end
      ? L("Now", "চলছে")
      : L("Today", "আজ")
    : days === 1
      ? L("Tomorrow", "আগামীকাল")
      : L(`In ${n} days`, `${n} দিন পর`);
}
export const shortTitle = (day: SpecialDay) => L(...(day.short ?? day.title));
/** One line for the widget, such as "Jumu‘ah · Today". */
export const highlightLines = (
  date: string,
  evening: boolean,
  calendar: HijriCalendar,
) =>
  highlights(date, evening, calendar).map(
    ({ day, when }) => `${shortTitle(day)} · ${when}`,
  );
