import { addDays } from "../core/dates.ts";
import type { HijriCalendar } from "../core/hijri.ts";
import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";

/** Days worth preparing for, by the Islamic calendar the user follows. */
export interface Source {
  source: string;
  hadith?: number;
  url?: string;
}
export interface SpecialDay extends Source {
  id: string;
  date: string;
  /** More than one day, such as the last ten nights. */
  end?: string;
  title: [string, string];
  /** For narrow places such as the top bar. */
  short?: [string, string];
  about: [string, string];
  also?: Source[];
}
type Kind = Omit<SpecialDay, "date" | "end">;
const muslim = (number: string) => ({
  source: `Sahih Muslim ${number}`,
  hadith: HADITH_IDS[`muslim:${number}` as HadithRef],
});
const KINDS: Record<string, Kind> = {
  friday: {
    id: "friday",
    title: ["Jumu‘ah (Friday)", "জুমার দিন"],
    short: ["Jumu‘ah", "জুমা"],
    about: [
      "The best day the sun rises upon. Bathe and go early to the Friday prayer.",
      "সূর্য ওঠা দিনগুলোর মধ্যে সেরা দিন। গোসল করে আগে আগে জুমায় যান।",
    ],
    source: "Sahih Muslim",
    hadith: 3711,
    also: [{ source: "Sahih al-Bukhari and Sahih Muslim", hadith: 5394 }],
  },
  white: {
    id: "white",
    title: ["White days", "আইয়ামে বীয"],
    about: [
      "The 13th, 14th and 15th of the lunar month: recommended days to fast.",
      "চান্দ্র মাসের ১৩, ১৪ ও ১৫ তারিখ: রোজার জন্য উত্তম দিন।",
    ],
    source: "at-Tirmidhi, an-Nasa’i and Ahmad",
    hadith: 10108,
  },
  year: {
    id: "year",
    title: ["Islamic new year", "হিজরি নববর্ষ"],
    about: [
      "The first of Muharram, a sacred month; the best fasting after Ramadan is in it.",
      "মুহাররমের প্রথম দিন। এটি সম্মানিত মাস; রমজানের পর সেরা রোজা এই মাসে।",
    ],
    source: "Sahih Muslim",
    hadith: 11261,
  },
  ashura: {
    id: "ashura",
    title: ["Ashura", "আশুরা"],
    about: [
      "The 10th of Muharram. The Prophet ﷺ fasted it, and intended to fast the 9th as well.",
      "১০ মুহাররম। নবী ﷺ এ দিন রোজা রেখেছেন এবং ৯ তারিখেও রাখার ইচ্ছা করেছিলেন।",
    ],
    ...muslim("1134a"),
  },
  mawlid: {
    id: "mawlid",
    title: ["The Prophet’s birth ﷺ", "ঈদে মিলাদুন্নবী ﷺ"],
    about: [
      "The best-known date for the birth of the Prophet Muhammad ﷺ.",
      "নবী মুহাম্মদ ﷺ-এর জন্মের সবচেয়ে পরিচিত তারিখ।",
    ],
    ...muslim("1162e"),
  },
  miraj: {
    id: "miraj",
    title: ["Isra and Mi‘raj", "শবে মেরাজ"],
    about: [
      "The night journey to Jerusalem and up through the heavens.",
      "জেরুজালেম ও আসমানসমূহে রাতের সফর।",
    ],
    source: "Qur’an 17:1",
    url: "#quran/17/1",
  },
  barat: {
    id: "barat",
    title: ["Middle of Sha‘ban", "শবে বরাত"],
    about: [
      "The night before the 15th of Sha‘ban, a time to ask forgiveness.",
      "১৫ শাবানের আগের রাত, ক্ষমা চাওয়ার সময়।",
    ],
    source: "an-Nasa’i 2357",
    hadith: HADITH_IDS["nasai:2357"],
  },
  tashreeq: {
    id: "tashreeq",
    title: ["Days of Tashreeq", "আইয়ামে তাশরিক"],
    about: [
      "The 11th to 13th of Dhul-Hijjah: days of eating, drinking and takbir.",
      "১১ থেকে ১৩ যিলহজ: পানাহার ও তাকবিরের দিন।",
    ],
    ...muslim("1141a"),
  },
  ramadan: {
    id: "ramadan",
    title: ["Ramadan begins", "রমজান শুরু"],
    about: [
      "The month of fasting. Check the first day with your mosque.",
      "রোজার মাস। প্রথম দিনটি আপনার মসজিদ থেকে নিশ্চিত হোন।",
    ],
    source: "Qur’an 2:185",
    url: "#quran/2/185",
  },
  tennights: {
    id: "tennights",
    title: ["Last ten nights of Ramadan", "রমজানের শেষ দশ রাত"],
    short: ["Last ten nights", "শেষ দশ রাত"],
    about: [
      "Look for Laylatul Qadr in the odd nights. Each night begins at sunset the evening before.",
      "বেজোড় রাতগুলোতে লাইলাতুল কদর খুঁজুন। প্রতিটি রাত আগের দিনের সূর্যাস্ত থেকে শুরু।",
    ],
    source: "Sahih al-Bukhari and Sahih Muslim",
    hadith: 4540,
  },
  fitr: {
    id: "fitr",
    title: ["Eid al-Fitr", "ঈদুল ফিতর"],
    about: [
      "Give Zakat al-Fitr before the prayer and eat something first. Fasting this day is not allowed.",
      "নামাজের আগে ফিতরা দিন ও কিছু খেয়ে বের হোন। এ দিন রোজা রাখা নিষেধ।",
    ],
    source: "Sahih al-Bukhari and Sahih Muslim",
    hadith: 4527,
    also: [
      {
        source: "Sahih al-Bukhari 1503",
        hadith: HADITH_IDS["bukhari:1503"],
      },
      { source: "Sahih al-Bukhari 953", hadith: HADITH_IDS["bukhari:953"] },
    ],
  },
  shawwal: {
    id: "shawwal",
    title: ["Six days of Shawwal", "শাওয়ালের ছয় রোজা"],
    about: [
      "Six more fasts after Ramadan, on any days of this month after Eid.",
      "রমজানের পর এ মাসে ঈদের পরের যেকোনো ছয় দিন রোজা।",
    ],
    ...muslim("1164a"),
  },
  tendays: {
    id: "tendays",
    title: ["First ten days of Dhul-Hijjah", "যিলহজের প্রথম দশ দিন"],
    short: ["Ten great days", "সেরা দশ দিন"],
    about: [
      "Good deeds in these days are more beloved to Allah than in any others.",
      "এই দিনগুলোর নেক আমল আল্লাহর কাছে অন্য সব দিনের চেয়ে প্রিয়।",
    ],
    source: "Sahih al-Bukhari",
    hadith: 6255,
  },
  arafah: {
    id: "arafah",
    title: ["Day of Arafah", "আরাফার দিন"],
    about: [
      "The 9th of Dhul-Hijjah: fasting is recommended for those not on Hajj.",
      "৯ যিলহজ: যারা হজে নেই তাদের জন্য রোজা রাখা উত্তম।",
    ],
    ...muslim("1162b"),
  },
  adha: {
    id: "adha",
    title: ["Eid al-Adha", "ঈদুল আযহা"],
    about: [
      "The day of sacrifice, after the Eid prayer. Fasting this day is not allowed.",
      "কুরবানির দিন, ঈদের নামাজের পর। এ দিন রোজা রাখা নিষেধ।",
    ],
    source: "Sahih al-Bukhari and Sahih Muslim",
    hadith: 4527,
  },
};
/** Month and day, and how long; 0 lasts to the end of the month. */
const FIXED: Record<string, [string, number]> = {
  "1-1": ["year", 1],
  "1-10": ["ashura", 1],
  "12-1": ["tendays", 10],
  "12-9": ["arafah", 1],
  "12-10": ["adha", 1],
  "12-11": ["tashreeq", 3],
  "3-12": ["mawlid", 1],
  "7-27": ["miraj", 1],
  "8-15": ["barat", 1],
  "9-1": ["ramadan", 1],
  "9-21": ["tennights", 0],
  "10-1": ["fitr", 1],
  "10-2": ["shawwal", 0],
};

/** Weekly and monthly days step back when a greater day falls on them. */
const rank = (id: string) => (id === "friday" ? 2 : id === "white" ? 1 : 0);
export const kindOf = (id: string): Kind | undefined => KINDS[id];
/** The day to name beside the date, or nothing on an ordinary one. */
export function dayFor(
  date: string,
  calendar: HijriCalendar,
): SpecialDay | null {
  const now = specialDays(date, calendar, 0).filter(
    ({ id }) => id !== "shawwal",
  );
  return (
    now.sort(
      (a, b) => rank(a.id) - rank(b.id) || Number(!!a.end) - Number(!!b.end),
    )[0] ?? null
  );
}

export function specialDays(
  today: string,
  calendar: HijriCalendar,
  span = 380,
): SpecialDay[] {
  const days: SpecialDay[] = [];
  const add = (kind: string, date: string, length = 1) => {
    const end = length > 1 ? addDays(date, length - 1) : undefined;
    if ((end ?? date) >= today && date <= addDays(today, span))
      days.push({ ...KINDS[kind], date, ...(end ? { end } : {}) });
  };
  const weekday = new Date(today + "T12:00Z").getUTCDay();
  add("friday", addDays(today, (5 - weekday + 7) % 7));
  let white = 0;
  // One month back keeps a period that has already begun.
  const first = calendar.parts(today).index - 1;
  for (let index = first; ; index++) {
    const start = calendar.start(index);
    if (start > addDays(today, span)) break;
    const month = (index % 12) + 1;
    for (const [key, [kind, length]] of Object.entries(FIXED)) {
      const [m, d] = key.split("-").map(Number);
      if (m !== month) continue;
      const date = addDays(start, d - 1);
      let days = length;
      if (!length)
        for (let end = calendar.start(index + 1); addDays(date, days) < end; )
          days++;
      add(kind, date, days);
    }
    // Ramadan is fasted anyway, and 13 Dhul-Hijjah is a day of Eid.
    if (month !== 9 && month !== 12 && white < 1) {
      const before = days.length;
      add("white", addDays(start, 12), 3);
      white += days.length - before;
    }
  }
  return days.sort(
    (a, b) => a.date.localeCompare(b.date) || rank(a.id) - rank(b.id),
  );
}

const line = (value: string) =>
  value.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
/** RFC 5545 allows 75 bytes a line; longer ones continue after a space. */
function fold(text: string): string {
  const encoder = new TextEncoder();
  let result = "";
  let size = 0;
  for (const letter of text) {
    const bytes = encoder.encode(letter).length;
    if (size + bytes > 74) {
      result += "\r\n ";
      size = 1;
    }
    result += letter;
    size += bytes;
  }
  return result + "\r\n";
}
export function daysCalendar(
  days: SpecialDay[],
  bangla: boolean,
  now: Date,
): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, "");
  const compact = (date: string) => date.replaceAll("-", "");
  const at = bangla ? 1 : 0;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Daily Deen//Special days//EN",
    "CALSCALE:GREGORIAN",
    ...days.flatMap((day) => [
      "BEGIN:VEVENT",
      `UID:${day.id}-${day.date}@islamic-companion`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(day.date)}`,
      `DTEND;VALUE=DATE:${compact(addDays(day.end ?? day.date, 1))}`,
      `SUMMARY:${line(day.title[at])}`,
      `DESCRIPTION:${line(`${day.about[at]}\n${bangla ? "গণনাকৃত তারিখ; স্থানীয় ঘোষণায় এক দিন এদিক-ওদিক হতে পারে।" : "Calculated date; local sighting can differ by a day."}`)}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${line(day.title[at])}`,
      // 18:00 the evening before, since the Islamic day begins at sunset.
      "TRIGGER:-PT6H",
      "END:VALARM",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("");
}
