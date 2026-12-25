import { getLanguage } from "../core/language.ts";
import { once, verifiedStore } from "../core/verified-store.ts";
import type { FileRef } from "../core/verified-store.ts";
import { pronounce } from "../core/pronounce.ts";
import { westernDigits } from "../library/corpus.ts";
import { lines as shortLines } from "./lines.ts";

/**
 * HadeethEnc.com's authentic hadiths, stored exactly as published. Topics and
 * the searchable list load first; Arabic text, explanations and lessons load
 * in parts when a hadith is opened, and stay on the device afterwards.
 */
export type Level = "s" | "h" | "n";
export interface Hadith {
  id: number;
  title: string;
  text: string;
  reportedBy: string;
  level: Level;
  grade: string;
  topics: number[];
  index: number;
  /** Set when a Bangla list holds a hadith that is only in English so far. */
  only?: "en";
  /** One of the texts this app adds itself, in its own translation. */
  own?: true;
}
export interface HadithDetail {
  arabic: string;
  explanation: string;
  lessons: string[];
  gradeNote: string;
}
export interface Topic {
  id: number;
  parent: number;
  title: string;
  count: number;
}
interface Edition {
  version: string;
  updated: string;
  info: string;
  count: number;
  list: FileRef;
  parts: FileRef[];
}
interface Manifest {
  source: string;
  part: number;
  languages: Record<"en" | "bn", Edition>;
  topics: [number, number, string, string, number, number][];
  /** How the Arabic sounds, 100 hadiths a file, sorted by number. */
  sounds: (FileRef & { first: number })[];
}
export type Language = "en" | "bn";

const BASE = "content/hadith/";
export const HADITH_CACHE = "islamic-companion:hadith-library";
const store = verifiedStore(BASE, HADITH_CACHE);

export function manifest(): Promise<Manifest> {
  return once("hadith-manifest", async () => {
    const response = await fetch(
      new URL(BASE + "topics.json", document.baseURI),
    );
    if (!response.ok) throw Error("Hadith topics unavailable");
    return (await response.json()) as Manifest;
  });
}
/** Texts the app cites that the source does not publish yet. */
const more = () =>
  once(
    "hadith-more",
    async () => (await import("./more-data.ts")).MORE_HADITHS,
  );
export async function topics(
  language: Language = getLanguage(),
): Promise<Topic[]> {
  const [{ topics: rows }, added] = await Promise.all([manifest(), more()]);
  const parents = new Map(rows.map(([id, parent]) => [id, parent]));
  const extra = new Map<number, number>();
  for (const { topics: own } of added) {
    const above = new Set<number>();
    for (let id of own)
      for (; id && !above.has(id); id = parents.get(id) ?? 0) above.add(id);
    for (const id of above) extra.set(id, (extra.get(id) ?? 0) + 1);
  }
  return rows.map(([id, parent, en, bn, inEn, inBn]) => ({
    id,
    parent,
    title: language === "bn" ? bn || en : en,
    count: (language === "bn" ? inBn : inEn) + (extra.get(id) ?? 0),
  }));
}
export async function hadiths(
  language: Language = getLanguage(),
): Promise<Hadith[]> {
  return once("hadith-list-" + language, async () => {
    const rows = (await store.read(
      (await manifest()).languages[language].list,
    )) as [number, string, string, string, Level, string, number[]][];
    const published = rows.map(
      ([id, title, text, reportedBy, level, grade, own], index): Hadith => ({
        id,
        title,
        text,
        reportedBy: plain(reportedBy),
        level,
        grade: plain(grade),
        topics: own,
        index,
      }),
    );
    const words = language === "bn" ? 1 : 0;
    return [
      ...published,
      ...(await more()).map(
        ({ id, title, text, by, level, grade, topics: own }): Hadith => ({
          id,
          title: title[words],
          text: text[words],
          reportedBy: by[words],
          level,
          grade: grade[words],
          topics: own,
          index: -1,
          own: true,
        }),
      ),
    ];
  });
}
export async function detail(
  hadith: Hadith,
  language: Language,
): Promise<HadithDetail> {
  if (hadith.own) {
    const { arabic, note } = (await more()).find(({ id }) => id === hadith.id)!;
    return {
      arabic,
      explanation: note?.[language === "bn" ? 1 : 0] ?? "",
      lessons: [],
      gradeNote: "",
    };
  }
  const { part, languages } = await manifest();
  const number = Math.floor(hadith.index / part);
  const rows = await once(`hadith-part-${language}-${number}`, () =>
    store.read(languages[language].parts[number]),
  );
  const row = (rows as [number, string, string, string, string][]).find(
    ([id]) => id === hadith.id,
  );
  if (!row) throw Error("Hadith text unavailable");
  return {
    arabic: row[1],
    explanation: row[2],
    lessons: lessons(row[3]),
    gradeNote: row[4],
  };
}

/**
 * The Arabic in short lines, each with its pronunciation. Null where the
 * vowels could not be settled or this edition's Arabic is worded differently.
 */
export async function sounds(
  id: number,
  arabic: string,
): Promise<[string, string][] | null> {
  if ((await more()).some((hadith) => hadith.id === id))
    return shortLines(arabic).map((line) => [line, pronounce(line)]);
  const { sounds: files } = await manifest();
  const file = files.findLast(({ first }) => first <= id);
  if (!file) return null;
  const rows = (await once("hadith-sounds-" + file.first, () =>
    store.read(file),
  )) as [number, (number | string)[]][];
  const own = rows.find(([number]) => number === id)?.[1];
  if (!own) return null;
  const lines: [string, string][] = [];
  let at = 0;
  for (let i = 0; i < own.length; i += 2) {
    const end = at + Number(own[i]);
    lines.push([arabic.slice(at, end), String(own[i + 1])]);
    at = end;
  }
  return at === arabic.length ? lines : null;
}

/** The source wraps some labels in brackets; its own site shows them without. */
export function plain(label: string): string {
  return label.trim().replace(/^\[([\s\S]*)\]$/, "$1");
}
/** Many titles only repeat the hadith's opening words, quoted differently. */
export function repeatsText(title: string, text: string): boolean {
  const words = (value: string) =>
    fold(value)
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
      .trim();
  return words(text).includes(words(title));
}
/** One lesson per line. "..." marks lessons not yet translated. */
export function lessons(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /[^.\s…]/.test(line));
}

/** A topic together with everything beneath it. */
export function topicFamily(all: Topic[], id: number): Set<number> {
  const family = new Set([id]);
  for (let size = 0; size !== family.size; ) {
    size = family.size;
    for (const topic of all) if (family.has(topic.parent)) family.add(topic.id);
  }
  return family;
}

const fold = (text: string) =>
  westernDigits(text)
    .normalize("NFKD")
    // Latin accents only: Bangla and Arabic vowel signs carry meaning.
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019\u02bb\u02bc\u02be\u02bf'`´]/g, "")
    .toLocaleLowerCase();
/** Everyday words for the terms the translation uses. */
const ALIKE = [
  ["prayer", "pray", "salah", "salat", "namaz"],
  ["ablution", "wudu", "wudoo", "ozu"],
  ["fast", "fasting", "sawm", "siyam", "roza"],
  ["ramadan", "ramadhan", "ramzan"],
  ["zakah", "zakat"],
  ["charity", "sadaqah", "sadaqa", "alms"],
  ["pilgrimage", "hajj", "haj"],
  ["supplication", "supplicate", "dua", "invocation"],
  ["parents", "parent", "mother", "father"],
  ["kindness", "kind", "dutiful", "gentle", "gentleness", "compassion"],
  ["patience", "patient", "sabr"],
  ["anger", "angry"],
  ["neighbor", "neighbour"],
  ["paradise", "heaven", "jannah"],
  ["hell", "hellfire", "jahannam"],
  ["quran", "koran"],
  ["repentance", "repent", "tawbah", "tawba", "forgiveness", "forgive"],
  ["truthfulness", "truthful", "truth", "honesty", "honest"],
  ["lying", "liar", "falsehood"],
  ["backbiting", "gossip", "talebearing"],
  ["knowledge", "learning"],
  ["friday", "jumuah", "jumah"],
  ["illness", "ill", "sick", "sickness"],
  ["death", "die", "dying"],
  ["child", "children"],
  ["marriage", "marry", "married", "nikah"],
  ["wife", "wives", "husband"],
  ["mosque", "masjid"],
  ["sleep", "sleeping", "bed"],
  ["orphan", "orphans"],
  ["action", "deed", "act"],
  ["নামাজ", "নামায", "সালাত", "সলাত"],
  ["রোজা", "রোযা", "সিয়াম", "সাওম", "সওম"],
  ["ওজু", "ওযু", "অযু", "অজু", "উযু"],
  ["দোয়া", "দুআ", "দো‘আ"],
  ["যাকাত", "জাকাত"],
  ["সদকা", "সাদাকা", "সদাকা", "দান"],
  ["হজ", "হজ্জ", "হাজ্জ"],
  ["মা", "মাতা", "মায়ের", "পিতামাতা"],
  ["বাবা", "পিতা", "বাবার", "মাতাপিতা"],
  ["কুরআন", "কোরআন"],
  ["ধৈর্য", "সবর"],
  ["রাগ", "ক্রোধ"],
  ["গীবত", "গিবত", "পরনিন্দা"],
  ["জান্নাত", "বেহেশত"],
  ["জাহান্নাম", "দোযখ", "দোজখ"],
  ["তাওবা", "তওবা", "ক্ষমা"],
  ["ফযীলত", "ফজিলত", "ফযিলত", "মর্যাদা"],
  ["জুমা", "জুমআ", "জুমু‘আ", "শুক্রবার"],
  ["বিয়ে", "বিবাহ", "নিকাহ"],
  ["প্রতিবেশী", "প্রতিবেশি"],
].map((group) => group.map((word) => fold(word)));
/** Endings change (রোজা, রোজার; neighbour, neighbours); the word does not. */
function alike(term: string): string[] {
  const exact = ALIKE.find((group) => group.includes(term));
  if (exact) return exact;
  const latin = /^[a-z]{4,}s$/.test(term);
  const base = latin ? term.slice(0, -1) : term;
  const near = ALIKE.find((group) =>
    group.some((word) =>
      latin
        ? word === base
        : /^[\u0980-\u09ff]{3,}$/.test(word) && term.startsWith(word),
    ),
  );
  return near ?? [base];
}
/** Joining words say nothing about the subject. */
const PASSING = new Set(
  "a an the of to in on at and or for from with about how what when is are do does be my i hadith hadiths ও এর কি কী কে সম্পর্কে নিয়ে জন্য হাদিস হাদীস"
    .split(" ")
    .map((word) => fold(word)),
);
const folded = new WeakMap<Hadith[], string[]>();
export interface Found {
  /** Hadiths containing every word, closest first. */
  exact: Hadith[];
  /** When few do, hadiths containing the most telling of the words. */
  close: Hadith[];
}
export function searchHadith(list: Hadith[], query: string): Found {
  const typed = fold(query)
    .split(/[\s,.;:!?]+/)
    .filter(Boolean)
    .slice(0, 10);
  const telling = typed.filter((term) => !PASSING.has(term));
  const terms = telling.length ? telling : typed;
  if (!terms.length) return { exact: list, close: [] };
  let texts = folded.get(list);
  if (!texts)
    folded.set(
      list,
      (texts = list.map((h) =>
        fold(" " + [h.title, h.text, h.reportedBy, h.id].join(" ")),
      )),
    );
  const groups = terms.map((term) => alike(term).map(startsWith));
  const places = groups.map((group) =>
    texts!.map((text) => {
      let first = -1;
      for (const word of group) {
        const at = text.search(word);
        if (at >= 0 && (first < 0 || at < first)) first = at;
      }
      return first;
    }),
  );
  // A rare word tells more about what was meant than a common one.
  const weight = places.map((row) =>
    Math.log(1 + list.length / (1 + row.filter((at) => at >= 0).length)),
  );
  const all = weight.reduce((sum, value) => sum + value, 0);
  const exact: { hadith: Hadith; score: number }[] = [];
  const close: { hadith: Hadith; score: number }[] = [];
  list.forEach((hadith, index) => {
    let have = 0;
    let depth = 0;
    let hits = 0;
    places.forEach((row, term) => {
      if (row[index] < 0) return;
      hits++;
      have += weight[term];
      // The title leads the text, so earlier matches are the closer ones.
      depth += row[index];
    });
    if (hits === groups.length) exact.push({ hadith, score: -depth });
    else if (hits && have >= all * 0.4)
      close.push({ hadith, score: have * 1e6 - depth });
  });
  const ranked = (rows: { hadith: Hadith; score: number }[]) =>
    rows.sort((a, b) => b.score - a.score).map(({ hadith }) => hadith);
  return {
    exact: ranked(exact),
    close: exact.length < 5 ? ranked(close).slice(0, 40) : [],
  };
}
const LETTER = "[\\p{L}\\p{M}\\p{N}]";
/** Longer words may take endings; short ones only the common Bangla cases. */
const startsWith = (word: string) =>
  new RegExp(
    `(?<!${LETTER})${escape(word)}` +
      (word.length > 3 ? "" : `(?:${CASES})?(?!${LETTER})`),
    "u",
  );
const CASES = ["ের", "র", "ে", "কে", "য়ের"].map((end) => fold(end)).join("|");
const escape = (word: string) => word.replace(/[\\^$.*+?()[\]{}|/-]/g, "\\$&");

export async function offlineState(language: Language) {
  const edition = (await manifest()).languages[language];
  return store.state([
    edition.list,
    ...edition.parts,
    ...(await manifest()).sounds,
  ]);
}
export async function saveOffline(
  language: Language,
  progress: (done: number, total: number) => void,
  signal: AbortSignal,
): Promise<void> {
  const { languages, sounds } = await manifest();
  const files = ({ list, parts }: Edition) => [list, ...parts];
  await store.saveAll(
    [...files(languages[language]), ...sounds],
    [...Object.values(languages).flatMap(files), ...sounds],
    progress,
    signal,
  );
}

/** The great collections, found in the source's own "narrated by" line. */
export const BOOKS: [string, string, string, RegExp][] = [
  [
    "bukhari",
    "Sahih al-Bukhari",
    "সহিহ বুখারি",
    /bukhari|agreed upon|বুখার|মুত্তাফাকুন/,
  ],
  [
    "muslim",
    "Sahih Muslim",
    "সহিহ মুসলিম",
    /muslim|agreed upon|মুসলিম|মুত্তাফাকুন/,
  ],
  [
    "abudawud",
    "Sunan Abi Dawud",
    "সুনানে আবু দাউদ",
    /abu da(?:ou|wu)d|আব[ুূ] ?দা[উঊ]দ/,
  ],
  [
    "tirmidhi",
    "Jami‘ at-Tirmidhi",
    "জামে তিরমিযি",
    /t[ei]r(?:mi|me)dh|তির[িম]/,
  ],
  ["nasai", "Sunan an-Nasa’i", "সুনানে নাসাঈ", /nasa|নাসা/],
  ["ibnmajah", "Sunan Ibn Majah", "সুনানে ইবনে মাজাহ", /ibn maja|মাজাহ/],
  ["ahmad", "Musnad Ahmad", "মুসনাদে আহমাদ", /ahmad|আহমা?দ/],
  ["malik", "Muwatta Malik", "মুয়াত্তা মালিক", /\bmalik\b|মালিক/],
];
export const inBook = (list: Hadith[], book: string): Hadith[] => {
  const pattern = BOOKS.find(([id]) => id === book)?.[3];
  return pattern
    ? list.filter(({ reportedBy }) => pattern.test(fold(reportedBy)))
    : [];
};
