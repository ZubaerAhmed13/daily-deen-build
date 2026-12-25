import { parseReference, findVerse, westernDigits } from "./corpus.ts";
import type { Corpus, Verse, Surah } from "./corpus.ts";
export interface SearchResult {
  total: number;
  verses: Verse[];
  surahs: Surah[];
}
export function normalizeSearch(text: string): string {
  return westernDigits(text)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[ٱإأآ]/g, "ا")
    .replace(/ـ/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}:]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}
const indexes = new WeakMap<Corpus, { edition: string; values: string[] }>();
export function searchCorpus(
  corpus: Corpus,
  query: string,
  offset = 0,
  limit = 50,
): SearchResult {
  if (
    !Number.isInteger(offset) ||
    offset < 0 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 50 ||
    query.length > 200
  )
    throw Error("Choose a valid search of up to 200 characters.");
  const q = normalizeSearch(query);
  if (!q) return { total: 0, verses: [], surahs: [] };
  const reference = parseReference(query);
  if (reference) {
    const verse = findVerse(corpus, reference.ref)!;
    return { total: 1, verses: offset === 0 ? [verse] : [], surahs: [] };
  }
  if (q.includes(":")) return { total: 0, verses: [], surahs: [] };
  const edition = `${Boolean(corpus.verses[0].bengali)}-${corpus.edition ?? ""}`;
  let cached = indexes.get(corpus);
  if (!cached || cached.edition !== edition) {
    const values = corpus.verses.map((v) =>
      normalizeSearch(v.arabic + " " + v.english + " " + (v.bengali ?? "")),
    );
    cached = { edition, values };
    indexes.set(corpus, cached);
  }
  const index = cached.values;
  const tokens = q.split(" "),
    matches: Verse[] = [];
  let total = 0;
  for (let i = 0; i < index.length; i++)
    if (tokens.every((token) => index![i].includes(token))) {
      if (total >= offset && matches.length < limit)
        matches.push(corpus.verses[i]);
      total++;
    }
  const nameKey = (s: string) => normalizeSearch(s).replace(/aa/g, "a");
  const surahs = corpus.surahs.filter((s) =>
    nameKey(
      `${s.id} ${s.name} ${s.meaning} ${s.arabic} ${s.bengaliName ?? ""}`,
    ).includes(nameKey(q)),
  );
  return { total, verses: matches, surahs };
}
