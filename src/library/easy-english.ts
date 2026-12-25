import type { Corpus } from "./corpus.ts";

/**
 * English editions for reading. The clear modern translation is QuranEnc's
 * (Rowwad Translation Center); Pickthall stays bundled with the corpus, so
 * there is always an English meaning even before this file has arrived.
 */
export const ENGLISH_KEY = "islamic-companion.english.v1";
export type EnglishEdition = "easy" | "pickthall";
export const ROWWAD_VERSION = "1.0.21";
const FILE_SHA256 =
  "7be706daa4acb69e77c29edadc9f641f373728eaba0c5e5a19fe952941691881";

export function readEnglish(storage: Pick<Storage, "getItem">): EnglishEdition {
  try {
    return storage.getItem(ENGLISH_KEY) === "pickthall" ? "pickthall" : "easy";
  } catch {
    return "easy";
  }
}
/** Note numbers belong beside the notes; short previews read without them. */
export const withoutNumbers = (text: string) => text.replace(/\[\d+\]/g, "");

const original = new WeakMap<Corpus, string[]>();
let easy: Promise<[string, string][]> | null = null;
async function load(): Promise<[string, string][]> {
  const response = await fetch(
    new URL("content/en-rowwad.json", document.baseURI),
    { cache: "no-cache" },
  );
  if (!response.ok) throw Error("Translation unavailable");
  const body = await response.arrayBuffer();
  const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", body))]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  if (hash !== FILE_SHA256) throw Error("Translation did not match its source");
  return JSON.parse(new TextDecoder().decode(body)).verses;
}
export async function applyEnglish(
  corpus: Corpus,
  wanted: EnglishEdition,
): Promise<void> {
  if (!original.has(corpus))
    original.set(
      corpus,
      corpus.verses.map((verse) => verse.english),
    );
  if ((corpus.edition ?? "pickthall") === wanted) return;
  if (wanted === "easy") {
    let rows: [string, string][];
    try {
      // Shared by every screen, so leaving one never cancels it for the next.
      easy ??= load();
      rows = await easy;
    } catch {
      // Pickthall stays in place, and each verse is labelled as Pickthall.
      easy = null;
      return;
    }
    corpus.verses.forEach((verse, index) => {
      const [text, notes] = rows[index];
      verse.english = withoutNumbers(text);
      verse.englishMarked = text;
      verse.englishNotes = notes;
    });
  } else
    corpus.verses.forEach((verse, index) => {
      verse.english = original.get(corpus)![index];
      delete verse.englishMarked;
      delete verse.englishNotes;
    });
  corpus.edition = wanted;
}
