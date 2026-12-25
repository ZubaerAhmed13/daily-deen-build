import { L } from "../core/language.ts";
import { icon } from "../ui/shared.ts";
export const CATEGORIES = [
  ["quran", "Qur’an", "কুরআন", "book-open"],
  ["guide", "Prayer guide", "সালাত শেখার গাইড", "book-heart"],
  ["ramadan", "Ramadan", "রমজান", "moon"],
  ["zakat", "Zakat calculator", "যাকাত ক্যালকুলেটর", "wallet"],
  ["qibla", "Qibla guidance", "কিবলা", "compass"],
  ["alifba", "AlifBa", "আলিফবা", "languages"],
  ["calendar", "Prayer calendar", "সালাতের ক্যালেন্ডার", "calendar-days"],
  ["tracker", "Prayer history", "সালাতের হিসাব", "history"],
  ["dhikr", "Dhikr counter", "যিকির কাউন্টার", "orbit"],
  ["names", "Beautiful names", "আসমাউল হুসনা", "star"],
  ["dates", "Date converter", "তারিখ রূপান্তর", "calendar-days"],
  ["verses", "Saved verses", "সংরক্ষিত আয়াত", "bookmark"],
  ["hadith", "Hadith", "হাদিস", "scroll-text"],
  ["timetable", "Prayer timetable", "সালাতের সময়সূচি", "clock"],
  ["duas", "Duas & supplications", "দোয়া ও মুনাজাত", "hand-heart"],
  ["imam", "Imam guidance", "দ্বীনি নির্দেশনা", "users-round"],
  ["adhkar", "Daily adhkar", "প্রতিদিনের যিকির", "sun"],
  ["goals", "My goals", "আমার লক্ষ্য", "target"],
  ["days", "Special days", "বিশেষ দিন", "calendar-heart"],
  ["halal", "Halal check", "হালাল যাচাই", "scan-barcode"],
  ["settings/reminders", "Salah reminders", "সালাতের স্মরণিকা", "bell"],
];
let halalHere = false;
/** The halal check is offered only outside Muslim countries. */
export const offerHalal = (yes: boolean) => (halalHere = yes);
const ALIASES: Record<string, string> = {
  quran: "quran koran قرآن কোরআন কুরআন",
  guide:
    "how to pray salah namaz prayer guide tahiyyat tashahhud durud darood আত্তাহিয়্যাতু দরুদ সালাত শেখা নামাজ শেখা",
  ramadan: "ramazan fasting sehri iftar রমজান রোজা সেহরি ইফতার",
  zakat:
    "zakat zakah zakaat calculator nisab hawl charity sadaqah gold silver fitr ফিতরা যাকাত হিসাব নিসাব সোনা রুপা",
  qibla: "compass direction কিবলা কম্পাস",
  alifba: "alphabet arabic letters আরবি অক্ষর বর্ণমালা",
  calendar: "calendar export ics ক্যালেন্ডার",
  "settings/reminders":
    "notification notifications reminder reminders alert adhan azan sound স্মরণিকা নোটিফিকেশন আজান",
  tracker: "prayer history record salat সালাতের হিসাব নামাজের হিসাব",
  dhikr: "dhikr zikr zikir tasbih counter জিকির যিকির তাসবিহ",
  names: "asma ul husna names আসমাউল হুসনা নাম",
  dates: "hijri gregorian date converter হিজরি ইংরেজি তারিখ রূপান্তর",
  verses: "saved bookmarks verses সংরক্ষিত আয়াত বুকমার্ক",
  hadith: "hadith hadis bukhari muslim হাদিস বুখারি মুসলিম",
  timetable:
    "salah times timetable sunrise sunset সালাতের সময় নামাজের সময় সূর্যোদয় সূর্যাস্ত",
  duas: "dua duas supplication quran sunnah hadith prayers morning evening morning dua evening dua sleep guidance forgiveness protection দোয়া মুনাজাত কুরআন সুন্নাহ",
  adhkar:
    "morning evening adhkar azkar remembrance after prayer before sleep সকাল সন্ধ্যা যিকির আযকার",
  goals:
    "khatm khatam finish quran plan missed prayers qada qaza kaza make up progress খতম কাযা কাজা পরিকল্পনা",
  days: "friday jumuah eid ashura arafah laylatul qadr ayyam islamic holidays জুমা ঈদ আশুরা আরাফা শবে কদর",
  halal: "haram scan barcode food e-number হারাম খাবার বারকোড",
  imam: "imam guidance questions ইমাম নির্দেশনা",
};
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
export function searchCategories(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return CATEGORIES.filter(
    ([route, en, bn]) =>
      (halalHere || route !== "halal") &&
      terms.every((term) =>
        normalize(`${en} ${bn} ${ALIASES[route] ?? ""}`).includes(term),
      ),
  );
}
const DETAIL: Record<string, [string, string]> = {
  quran: ["Read and listen", "পড়ুন ও শুনুন"],
  guide: ["Learn step by step", "ধাপে ধাপে শিখুন"],
  qibla: ["Find your direction", "কিবলার দিক দেখুন"],
  dhikr: ["Remember with ease", "সহজে যিকির করুন"],
  zakat: ["Calculate Zakat & Fitr", "যাকাত ও ফিতরার হিসাব"],
  duas: ["Qur’an & Sunnah", "কুরআন ও সুন্নাহ"],
  alifba: ["Explore Arabic letters", "আরবি বর্ণ চিনুন"],
  verses: ["Return to your bookmarks", "সংরক্ষিত আয়াত পড়ুন"],
  hadith: ["Browse by topic", "বিষয় ধরে পড়ুন"],
  names: ["Read names and meanings", "নাম ও অর্থ পড়ুন"],
  adhkar: ["Morning, evening and more", "সকাল, সন্ধ্যা ও আরও"],
  goals: ["Qur’an plan & made-up prayers", "কুরআন খতম ও কাযা"],
  days: ["Fridays, fasts and Eids", "জুমা, রোজা ও ঈদ"],
  halal: ["Scan food", "খাবার স্ক্যান"],
  imam: ["Explore common questions", "সাধারণ প্রশ্ন জানুন"],
  ramadan: ["Sehri and iftar times", "সেহরি ও ইফতারের সময়"],
  calendar: ["Set alerts and Adhan", "স্মরণিকা ও আজান চালু করুন"],
  tracker: ["View your prayer record", "সালাতের হিসাব দেখুন"],
  dates: ["Convert Hijri and Gregorian", "হিজরি ও ইংরেজি তারিখ বদলান"],
  timetable: ["See your monthly times", "মাসের সময়সূচি দেখুন"],
};

/** Under the prayers of the day, where food has to be checked. */
export const halalHome = () =>
  halalHere
    ? `<section class="card halal-home"><a href="#halal"><span class="tile-icon">${icon("scan-barcode")}</span><span><strong>${L("Halal check", "হালাল যাচাই")}</strong><small>${L(...DETAIL.halal)}</small></span></a><a class="button primary" href="#halal/scan" aria-label="${L("Scan a barcode", "বারকোড স্ক্যান করুন")}">${L("Scan", "স্ক্যান")}</a></section>`
    : "";

/** Search results: one row for each tool that fits the words. */
export function categoryGrid(query: string): string {
  return `<nav class="rows" aria-label="${L("Worship categories", "ইবাদতের বিভাগ")}">${searchCategories(
    query,
  )
    .map(([route, en, bn, glyph]) => {
      const detail = DETAIL[route];
      return `<a href="#${route}" aria-label="${L(en, bn)}" data-library-tool="${route}">${icon(glyph)}<span>${L(en, bn)}${detail ? `<small>${L(...detail)}</small>` : ""}</span>${icon("chevron-right")}</a>`;
    })
    .join("")}</nav>`;
}

/** The five tabs hold the daily things; everything else is one tap away here. */
const LIBRARY_SECTIONS = [
  {
    id: "learn",
    en: "Learn",
    bn: "শিখুন",
    routes: ["guide", "hadith", "duas", "adhkar", "names", "alifba"],
  },
  {
    id: "practice",
    en: "Plan",
    bn: "পরিকল্পনা",
    routes: ["days", "ramadan", "timetable", "tracker", "goals", "zakat"],
  },
] as const;
/** Two words fit under an icon; the full names stay in search. */
const SHORT: Record<string, [string, string]> = {
  duas: ["Duas", "দোয়া"],
  names: ["99 names", "৯৯ নাম"],
  timetable: ["Timetable", "সময়সূচি"],
  tracker: ["Salah history", "সালাতের হিসাব"],
  zakat: ["Zakat", "যাকাত"],
  goals: ["Goals", "লক্ষ্য"],
  guide: ["Learn to pray", "সালাত শিখুন"],
  adhkar: ["Adhkar", "যিকির"],
};

export function libraryHubCategories(): string {
  const sections = LIBRARY_SECTIONS.map(({ id, en, bn, routes }) => {
    const tiles = routes.map((route) => {
      const [, name, bangla, glyph] = CATEGORIES.find(
        ([key]) => key === route,
      )!;
      return `<a class="tile" href="#${route}" aria-label="${L(name, bangla)}" data-library-tool="${route}">${icon(glyph)}<span>${L(...(SHORT[route] ?? [name, bangla]))}</span></a>`;
    });
    return `<section data-library-section="${id}" aria-labelledby="library-group-${id}"><h2 id="library-group-${id}">${L(en, bn)}</h2><div class="tiles">${tiles.join("")}</div></section>`;
  });
  const rows = [
    ["settings/reminders", "bell", L("Reminders", "স্মরণিকা")],
    ["settings/location", "pin", L("Location", "অবস্থান")],
    ["settings", "settings", L("All settings", "সব সেটিংস")],
  ];
  const halal = halalHere
    ? `<div class="rows"><a href="#halal" data-library-tool="halal">${icon("scan-barcode")}<span>${L("Halal check", "হালাল যাচাই")}<small>${L(...DETAIL.halal)}</small></span>${icon("chevron-right")}</a></div>`
    : "";
  return `<nav aria-label="${L("Worship categories", "ইবাদতের বিভাগ")}">${halal}${sections.join("")}<section aria-labelledby="library-group-settings"><h2 id="library-group-settings">${L("Settings", "সেটিংস")}</h2><div class="rows">${rows.map(([route, glyph, name]) => `<a href="#${route}">${icon(glyph)}<span>${name}</span>${icon("chevron-right")}</a>`).join("")}</div></section></nav>`;
}
