/**
 * Writes the pronunciation of every hadith in English letters.
 *
 *   python3 scripts/restore-hadith-vowels.py <collections> /tmp/vowels.json
 *   node --experimental-strip-types scripts/build-hadith-sounds.ts /tmp/vowels.json
 *
 * Each text is cut into short lines at its own punctuation. A line is stored as
 * its length in the published Arabic and its pronunciation, so the app can show
 * the untouched Arabic with the reading underneath.
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { pronounce } from "../src/core/pronounce.ts";
import { lines } from "../src/hadith/lines.ts";

const dir = new URL("../public/content/hadith/", import.meta.url).pathname;
type Row = [number, number, string | null];
const vowels: Record<string, Row[]> = JSON.parse(
  readFileSync(process.argv[2], "utf8"),
);
const manifest = JSON.parse(readFileSync(dir + "topics.json", "utf8"));
const arabic = new Map<number, string>();
const differs: number[] = [];
for (const { parts } of Object.values(manifest.languages) as {
  parts: { file: string }[];
}[])
  for (const { file } of parts)
    for (const row of JSON.parse(readFileSync(dir + file, "utf8"))) {
      const known = arabic.get(row[0]);
      if (known === undefined) arabic.set(row[0], row[1]);
      // A few differ by a space or a mark; the app then shows no reading for
      // the edition whose length does not match.
      else if (known !== row[1]) {
        differs.push(row[0]);
        if (known.length === row[1].length) arabic.delete(row[0]);
      }
    }

const sounds: [number, (number | string)[]][] = [];
let skipped = 0;
for (const [id, text] of [...arabic].sort((a, b) => a[0] - b[0])) {
  const words = vowels[id];
  const open = words.filter(([, , word]) => word === null).length;
  // A reading with many gaps would mislead more than it helps.
  if (open > 3 && open / words.length > 0.04) {
    skipped++;
    continue;
  }
  const row: (number | string)[] = [];
  let at = 0;
  for (const line of lines(text)) {
    const end = at + line.length;
    let spelled = "";
    let from = at;
    for (const [start, stop, word] of words) {
      if (start < at || start >= end) continue;
      spelled += text.slice(from, start) + (word ?? "\u2026");
      from = stop;
    }
    spelled += text.slice(from, end);
    row.push(line.length, pronounce(spelled));
    at = end;
  }
  sounds.push([id, row]);
}
for (const file of readdirSync(dir))
  if (file.startsWith("say-")) rmSync(dir + file);
const SIZE = 100;
manifest.sounds = [];
for (let i = 0; i < sounds.length; i += SIZE) {
  const rows = sounds.slice(i, i + SIZE);
  const body = JSON.stringify(rows);
  const sha256 = createHash("sha256").update(body).digest("hex");
  const file = `say-${String(i / SIZE).padStart(2, "0")}.${sha256.slice(0, 10)}.json`;
  writeFileSync(dir + file, body);
  manifest.sounds.push({
    file,
    sha256,
    bytes: Buffer.byteLength(body),
    first: rows[0][0],
  });
}
writeFileSync(dir + "topics.json", JSON.stringify(manifest));
console.log(
  sounds.length,
  "with pronunciation,",
  skipped,
  "without;",
  differs.length,
  "differ between editions",
);
