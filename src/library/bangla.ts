import type { Corpus } from "./corpus.ts";
const HASH = "2e0d81cb18704f67af875131a67e7526067102c0e5d71d4a46c42792a934e056";
export interface BanglaData {
  key: string;
  version: string;
  surahNames: string[];
  rows: [number, number, string, string][];
}
export function attachBangla(corpus: Corpus, input: unknown) {
  const data = input as BanglaData;
  if (
    !data ||
    data.key !== "bengali_zakaria" ||
    data.version !== "1.1.1" ||
    !Array.isArray(data.rows) ||
    data.rows.length !== 6236
  )
    throw Error("বাংলা অনুবাদের তথ্য অসম্পূর্ণ। আবার সংযোগ দিয়ে চেষ্টা করুন।");
  const seen = new Set<string>();
  for (const row of data.rows) {
    if (!Array.isArray(row) || row.length !== 4)
      throw Error("বাংলা অনুবাদের তথ্য ক্ষতিগ্রস্ত।");
    const [s, a, text, footnotes] = row,
      ref = `${s}:${a}`;
    if (
      !corpus.byRef.has(ref) ||
      seen.has(ref) ||
      typeof text !== "string" ||
      !text.trim() ||
      typeof footnotes !== "string"
    )
      throw Error("বাংলা অনুবাদের তথ্য ক্ষতিগ্রস্ত।");
    seen.add(ref);
  }
  if (
    !Array.isArray(data.surahNames) ||
    data.surahNames.length !== 114 ||
    data.surahNames.some((x) => typeof x !== "string" || !x)
  )
    throw Error("বাংলা সূরার নামের তালিকা অসম্পূর্ণ।");
  corpus.surahs.forEach((surah, i) => (surah.bengaliName = data.surahNames[i]));
  for (const [s, a, text, footnotes] of data.rows) {
    const verse = corpus.byRef.get(`${s}:${a}`)!;
    verse.bengali = text;
    verse.bengaliFootnotes = footnotes;
  }
}
export async function loadBangla(corpus: Corpus, signal: AbortSignal) {
  if (corpus.verses[0].bengali) return;
  const response = await fetch(
    new URL("content/bn-quran.bin", document.baseURI),
    { signal, cache: "no-cache" },
  );
  if (
    !response.ok ||
    !crypto.subtle ||
    typeof DecompressionStream === "undefined"
  )
    throw Error(
      "বাংলা অনুবাদ খুলতে একটি হালনাগাদ ব্রাউজার ও প্রথমবার ইন্টারনেট প্রয়োজন।",
    );
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > 4000000)
    throw Error("বাংলা অনুবাদের ফাইলটি সঠিক নয়।");
  const hash = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
  if (hash !== HASH)
    throw Error("বাংলা অনুবাদের তথ্য ক্ষতিগ্রস্ত। আবার চেষ্টা করুন।");
  const raw = await new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
  ).text();
  signal.throwIfAborted();
  attachBangla(corpus, JSON.parse(raw));
}
