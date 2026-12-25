/**
 * Builds the easier English translation and the short tafsir.
 *
 *   node --experimental-strip-types scripts/build-quran-extras.ts \
 *     <rowwad folder> <en-mukhtasar.json> <bengali-mokhtasar folder>
 *
 * Inputs: QuranEnc.com's own english_rwwad archive (001.json … 114.json), the
 * Tafsir Center's English Al-Mukhtasar (CC BY 4.0), and QuranEnc.com's
 * bengali_mokhtasar. Wording is copied exactly; only the container changes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SURAH_COUNTS } from "../src/library/counts.ts";

const [rowwad, english, bangla] = process.argv.slice(2);
if (!bangla) throw Error("Pass the three source paths.");
const content = new URL("../public/content/", import.meta.url).pathname;
const number = (surah: number) => String(surah).padStart(3, "0");
const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const sha = (body: string) => createHash("sha256").update(body).digest("hex");

const verses: [string, string][] = [];
SURAH_COUNTS.forEach((count, index) => {
  const rows = read(join(rowwad, number(index + 1) + ".json")).result;
  if (rows.length !== count) throw Error("Incomplete surah " + (index + 1));
  rows.forEach(
    (
      row: {
        sura: string;
        aya: string;
        translation: string;
        footnotes: string;
      },
      at: number,
    ) => {
      if (+row.sura !== index + 1 || +row.aya !== at + 1 || !row.translation)
        throw Error(`Unexpected verse ${row.sura}:${row.aya}`);
      verses.push([row.translation, row.footnotes ?? ""]);
    },
  );
});
const easy = JSON.stringify({
  source: "https://quranenc.com/en/browse/english_rwwad",
  title: "English Translation - Rowwad Translation Center",
  version: "1.0.21",
  verses,
});
writeFileSync(content + "en-rowwad.json", easy);
console.log("en-rowwad.json", verses.length, easy.length, sha(easy));

const out = content + "tafsir/";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const items = new Map<string, string>(
  read(english).items.map(
    (i: { surah: number; ayah: number; text: string }) => [
      `${i.surah}:${i.ayah}`,
      i.text,
    ],
  ),
);
const editions: Record<string, (surah: number, ayah: number) => string> = {
  en: (surah, ayah) => items.get(`${surah}:${ayah}`)!,
  bn: (surah, ayah) => pages[surah - 1][ayah],
};
const pages = SURAH_COUNTS.map(
  (_, index) => read(join(bangla, number(index + 1) + ".json")).ayahs,
);
const index: Record<string, unknown> = {};
for (const [language, text] of Object.entries(editions))
  index[language] = SURAH_COUNTS.map((count, at) => {
    const rows = Array.from({ length: count }, (_, i) => text(at + 1, i + 1));
    if (rows.some((row) => !row?.trim()))
      throw Error(`Missing ${language} explanation in surah ${at + 1}`);
    const body = JSON.stringify(rows);
    const sha256 = sha(body);
    const file = `${language}-${number(at + 1)}.${sha256.slice(0, 10)}.json`;
    writeFileSync(out + file, body);
    return { file, sha256, bytes: Buffer.byteLength(body) };
  });
writeFileSync(out + "index.json", JSON.stringify(index));
