import { SURAH_COUNTS } from "./counts.ts";
export interface Surah {
  id: number;
  count: number;
  arabic: string;
  name: string;
  meaning: string;
  bengaliName?: string;
}
export interface VerseReference {
  surah: number;
  ayah: number;
  ref: string;
}
export interface Verse extends VerseReference {
  arabic: string;
  english: string;
  /** The modern translation as published, with its note numbers and notes. */
  englishMarked?: string;
  englishNotes?: string;
  bengali?: string;
  bengaliFootnotes?: string;
}
export interface Corpus {
  surahs: Surah[];
  verses: Verse[];
  byRef: Map<string, Verse>;
  edition?: "easy" | "pickthall";
}
export function westernDigits(value: string): string {
  return value
    .replace(/[০-৯]/g, (c) => String(c.charCodeAt(0) - 0x09e6))
    .replace(/[٠-٩۰-۹]/g, (c) =>
      String(c.charCodeAt(0) - (c >= "۰" ? 0x6f0 : 0x660)),
    );
}
export function parseReference(
  input: string,
  _corpus?: Corpus,
): VerseReference | null {
  const match = /^(\d{1,3}):(\d{1,3})$/.exec(
    westernDigits(input.trim()).replace(/\s*:\s*/g, ":"),
  );
  if (!match) return null;
  const surah = Number(match[1]),
    ayah = Number(match[2]);
  if (surah < 1 || surah > 114 || ayah < 1 || ayah > SURAH_COUNTS[surah - 1])
    return null;
  return { surah, ayah, ref: `${surah}:${ayah}` };
}
export function findVerse(corpus: Corpus, reference: string): Verse | null {
  const ref = parseReference(reference);
  return ref ? (corpus.byRef.get(ref.ref) ?? null) : null;
}
export function parseCorpus(input: unknown): Corpus {
  const d = input as {
    version: number;
    copyright: string;
    translationTerms: string;
    surahs: Surah[];
    verses: unknown[][];
  };
  const text = (v: unknown, max = 30000): v is string =>
    typeof v === "string" &&
    v.trim().length > 0 &&
    v.length <= max &&
    !v.includes("\ufffd");
  const fail = () => {
    throw Error(
      "The reading library is incomplete or damaged. Reconnect and retry.",
    );
  };
  if (
    !d ||
    d.version !== 1 ||
    !text(d.copyright) ||
    !text(d.translationTerms) ||
    !Array.isArray(d.surahs) ||
    d.surahs.length !== 114 ||
    !Array.isArray(d.verses) ||
    d.verses.length !== 6236
  )
    fail();
  const surahs = d.surahs.map((s, i) => {
    if (
      !s ||
      s.id !== i + 1 ||
      s.count !== SURAH_COUNTS[i] ||
      !text(s.arabic, 100) ||
      !text(s.name, 100) ||
      !text(s.meaning, 150)
    )
      fail();
    return {
      id: s.id,
      count: s.count,
      arabic: s.arabic,
      name: s.name,
      meaning: s.meaning,
    };
  });
  const verses: Verse[] = [],
    byRef = new Map<string, Verse>();
  let at = 0;
  for (const s of surahs)
    for (let ayah = 1; ayah <= s.count; ayah++) {
      const v = d.verses[at++];
      if (
        !Array.isArray(v) ||
        v.length !== 4 ||
        v[0] !== s.id ||
        v[1] !== ayah ||
        !text(v[2]) ||
        !text(v[3])
      )
        fail();
      const verse = {
        surah: s.id,
        ayah,
        ref: `${s.id}:${ayah}`,
        arabic: v[2] as string,
        english: v[3] as string,
      };
      verses.push(verse);
      byRef.set(verse.ref, verse);
    }
  return { surahs, verses, byRef };
}
