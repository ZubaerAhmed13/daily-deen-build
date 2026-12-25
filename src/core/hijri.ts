import { addDays, dateKey } from "./dates.ts";
import { crescent } from "./moon.ts";
import { place } from "./place.ts";
import type { Spot } from "./moon.ts";
import { hijriParts, readRamadanPolicies } from "./ramadan.ts";

/**
 * The Islamic calendar the user follows. Months begin after the evening on
 * which the new crescent can first be seen where the user is, or on the dates
 * announced in Saudi Arabia, or those published by Diyanet in Türkiye.
 */
export type Follow = "moon" | "saudi" | "diyanet";
export interface MoonChoice {
  follow: Follow;
  /** "My mosque began this month a day earlier or later." */
  shift: { month: number; days: -1 | 1 } | null;
}
export interface HijriDate {
  year: number;
  month: number;
  day: number;
  /** Months counted from the first year, so neighbours are one apart. */
  index: number;
  start: string;
  length: number;
}
export const MOON_KEY = "islamic-companion.moon.v1";
export const ANNOUNCED_KEY = "islamic-companion.moon-announced.v1";

export const MONTHS: [string, string, string][] = [
  ["Muharram", "মুহাররম", "مُحَرَّم"],
  ["Safar", "সফর", "صَفَر"],
  ["Rabi al-Awwal", "রবিউল আউয়াল", "رَبِيع الأَوَّل"],
  ["Rabi al-Thani", "রবিউস সানি", "رَبِيع الثَّانِي"],
  ["Jumada al-Ula", "জমাদিউল আউয়াল", "جُمَادَى الأُولَى"],
  ["Jumada al-Akhirah", "জমাদিউস সানি", "جُمَادَى الآخِرَة"],
  ["Rajab", "রজব", "رَجَب"],
  ["Shaban", "শাবান", "شَعْبَان"],
  ["Ramadan", "রমজান", "رَمَضَان"],
  ["Shawwal", "শাওয়াল", "شَوَّال"],
  ["Dhul-Qadah", "জিলকদ", "ذُو القَعْدَة"],
  ["Dhul-Hijjah", "জিলহজ", "ذُو الحِجَّة"],
];
export const monthIndex = (year: number, month: number) =>
  year * 12 + month - 1;

/**
 * Every month as Diyanet publishes it, from vakithesaplama.diyanet.gov.tr
 * (yearly lists, read on 2026-12-23). Their lists end in 2035; later months
 * use the Umm al-Qura calculation.
 */
const DIYANET_FIRST = monthIndex(1447, 8);
const DIYANET = Object.entries({
  2026: "01-20 02-19 03-20 04-18 05-18 06-16 07-15 08-14 09-12 10-12 11-10 12-10",
  2027: "01-09 02-08 03-09 04-08 05-07 06-06 07-05 08-03 09-02 10-01 10-31 11-29 12-29",
  2028: "01-28 02-26 03-27 04-26 05-25 06-24 07-23 08-21 09-20 10-19 11-18 12-17",
  2029: "01-16 02-14 03-16 04-15 05-14 06-13 07-13 08-11 09-09 10-09 11-07 12-07",
  2030: "01-05 02-04 03-05 04-04 05-03 06-02 07-02 08-01 08-30 09-28 10-28 11-26 12-26",
  2031: "01-24 02-22 03-24 04-23 05-22 06-21 07-21 08-19 09-18 10-17 11-16 12-15",
  2032: "01-14 02-12 03-13 04-11 05-11 06-09 07-09 08-07 09-06 10-06 11-04 12-04",
  2033: "01-02 02-01 03-02 04-01 04-30 05-30 06-28 07-27 08-26 09-25 10-24 11-23 12-23",
  2034: "01-21 02-20 03-21 04-20 05-19 06-17 07-17 08-15 09-14 10-13 11-12 12-12",
  2035: "01-11 02-09 03-11 04-09 05-09 06-07 07-06 08-05 09-03 10-03 11-01 12-01 12-31",
}).flatMap(([year, days]) => days.split(" ").map((day) => `${year}-${day}`));
/** Muharram 1446: earlier months keep the Umm al-Qura dates. */
const ANCHOR = monthIndex(1446, 1);
const LAST = monthIndex(1500, 12);

const between = (a: string, b: string) =>
  Math.round((Date.parse(b + "T12:00Z") - Date.parse(a + "T12:00Z")) / 864e5);

const official = new Map<number, string>();
/** The first day of a month in the calculated Umm al-Qura calendar. */
export function ummAlQura(index: number): string {
  let start = official.get(index);
  if (start) return start;
  let date = addDays(
    "2024-07-07",
    Math.round((index - ANCHOR) * 29.530589) + 10,
  );
  // Land inside the month, then walk back to its first day.
  for (let i = 0; i < 4; i++) {
    const { year, month, day } = hijriParts(date);
    const found = monthIndex(year, month);
    if (found === index) {
      start = addDays(date, 1 - day);
      official.set(index, start);
      return start;
    }
    date = addDays(date, found < index ? 12 : -12);
  }
  throw Error("This Hijri month is outside the calendar.");
}

const seen = new Map<string, string[]>();
/** Months by the first evening the crescent can be seen at this place. */
function byMoon(index: number, spot: Spot): string {
  if (index < ANCHOR) return ummAlQura(index);
  const key = `${spot.latitude.toFixed(1)},${spot.longitude.toFixed(1)}`;
  let starts = seen.get(key);
  if (!starts) {
    let evening = addDays(ummAlQura(ANCHOR), -2);
    for (let i = 0; i < 4 && !crescent(evening, spot)?.visible; i++)
      evening = addDays(evening, 1);
    starts = [addDays(evening, 1)];
    if (seen.size > 8) seen.clear();
    seen.set(key, starts);
  }
  // On the 29th evening one looks for the moon; unseen, the month has 30 days.
  while (starts.length <= index - ANCHOR) {
    const last = starts.at(-1)!;
    starts.push(
      addDays(last, crescent(addDays(last, 28), spot)?.visible ? 29 : 30),
    );
  }
  return starts[index - ANCHOR];
}

export interface HijriCalendar {
  follow: Follow;
  start(index: number): string;
  parts(date: string): HijriDate;
}
export function hijriCalendar(
  choice: MoonChoice,
  spot: Spot,
  /** Starts known from an announcement; these come before any calculation. */
  known: Record<number, string> = {},
): HijriCalendar {
  const base = (index: number): string => {
    if (known[index]) return known[index];
    if (choice.follow === "moon") return byMoon(index, spot);
    if (choice.follow === "diyanet")
      return DIYANET[index - DIYANET_FIRST] ?? ummAlQura(index);
    return ummAlQura(index);
  };
  const { shift } = choice;
  const start = (index: number): string => {
    if (!shift || index < shift.month || index > shift.month + 1)
      return base(index);
    const moved = addDays(base(shift.month), shift.days);
    if (index === shift.month) return moved;
    // The month after keeps its own date, as long as 29 or 30 days remain.
    const own = base(index);
    const length = between(moved, own);
    return length < 29
      ? addDays(moved, 29)
      : length > 30
        ? addDays(moved, 30)
        : own;
  };
  return {
    follow: choice.follow,
    start,
    parts(date) {
      const near = hijriParts(date);
      let index = monthIndex(near.year, near.month);
      while (index < LAST && start(index + 1) <= date) index++;
      while (start(index) > date) index--;
      const from = start(index);
      return {
        year: Math.floor(index / 12),
        month: (index % 12) + 1,
        day: between(from, date) + 1,
        index,
        start: from,
        length: between(from, start(index + 1)),
      };
    },
  };
}
/** The Islamic day begins at sunset, so an evening belongs to the next date. */
export function hijriNow(
  calendar: HijriCalendar,
  now: Date,
  timeZone: string,
  maghrib: Date | null,
): HijriDate & { evening: boolean; date: string } {
  const today = dateKey(now, timeZone);
  const evening = !!maghrib && now >= maghrib;
  const date = evening ? addDays(today, 1) : today;
  return { ...calendar.parts(date), evening, date };
}

type Reader = Pick<Storage, "getItem">;
export const defaultMoon = (): MoonChoice => ({ follow: "moon", shift: null });
export function readMoon(storage: Reader): MoonChoice {
  try {
    const value = JSON.parse(storage.getItem(MOON_KEY) ?? "null");
    if (!value || !["moon", "saudi", "diyanet"].includes(value.follow))
      return defaultMoon();
    const { shift } = value;
    return {
      follow: value.follow,
      shift:
        shift && Number.isInteger(shift.month) && Math.abs(shift.days) === 1
          ? { month: shift.month, days: shift.days }
          : null,
    };
  } catch {
    return defaultMoon();
  }
}
interface Announced {
  checked: number;
  starts: Record<number, string>;
}
export function readAnnounced(storage: Reader): Announced {
  try {
    const value = JSON.parse(storage.getItem(ANNOUNCED_KEY) ?? "null");
    const starts: Record<number, string> = {};
    for (const [index, date] of Object.entries(value.starts))
      if (plausible(Number(index), date as string))
        starts[Number(index)] = date as string;
    return { checked: Number(value.checked) || 0, starts };
  } catch {
    return { checked: 0, starts: {} };
  }
}
/** An announcement can differ from the calculation by a day or two at most. */
const plausible = (index: number, date: string) =>
  /^\d{4}-\d\d-\d\d$/.test(date) &&
  Math.abs(between(ummAlQura(index), date)) <= 2;

/**
 * Looks up the months whose start Saudi Arabia announces after the moon is
 * sighted. Asked at most twice a day, and only when the user follows them.
 */
export async function refreshAnnounced(
  storage: Storage,
  now: Date,
  signal?: AbortSignal,
): Promise<boolean> {
  const known = readAnnounced(storage);
  if (now.getTime() - known.checked < 11 * 36e5) return false;
  const { year, month } = hijriParts(now.toISOString().slice(0, 10));
  const here = monthIndex(year, month);
  const wanted: number[] = [];
  for (let index = here - 1; wanted.length < 4; index++)
    if ([1, 9, 10, 12].includes((index % 12) + 1)) wanted.push(index);
  const starts = { ...known.starts };
  await Promise.all(
    wanted.map(async (index) => {
      const mm = String((index % 12) + 1).padStart(2, "0");
      const response = await fetch(
        `https://api.aladhan.com/v1/hToG/01-${mm}-${Math.floor(index / 12)}?calendarMethod=HJCoSA`,
        { signal, credentials: "omit", referrerPolicy: "no-referrer" },
      );
      if (!response.ok) throw Error("Moon dates unavailable");
      const text: string = (await response.json()).data.gregorian.date;
      const date = text.split("-").reverse().join("-");
      if (plausible(index, date)) starts[index] = date;
    }),
  );
  storage.setItem(
    ANNOUNCED_KEY,
    JSON.stringify({ checked: now.getTime(), starts }),
  );
  return JSON.stringify(starts) !== JSON.stringify(known.starts);
}
/** The chosen calendar before any dates the user's community has set. */
export function followed(storage: Reader, spot = here()): HijriCalendar {
  const choice = readMoon(storage);
  return hijriCalendar(
    choice,
    spot,
    choice.follow === "saudi" ? readAnnounced(storage).starts : {},
  );
}
const here = (): Spot => place.location ?? { latitude: 21.4, longitude: 39.8 };
/**
 * The calendar chosen on this device, for the saved prayer location. Ramadan
 * dates entered from the user's own community come before everything else.
 */
export function myCalendar(storage: Reader, spot = here()): HijriCalendar {
  const choice = readMoon(storage);
  const known: Record<number, string> =
    choice.follow === "saudi" ? readAnnounced(storage).starts : {};
  for (const { year, start, length } of Object.values(
    readRamadanPolicies(storage).policies,
  )) {
    known[monthIndex(year, 9)] = start;
    known[monthIndex(year, 10)] = addDays(start, length);
  }
  return hijriCalendar(choice, spot, known);
}
