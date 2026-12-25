/**
 * Writes where each page, juz, hizb and ruku of the Madinah mushaf begins.
 *
 *   npm pack quran-meta@7.1.0 && tar xzf quran-meta-7.1.0.tgz -C /tmp/quran-meta
 *   node scripts/build-quran-parts.mjs /tmp/quran-meta/package
 *
 * Source: quran-meta (MIT, Quran-Center), cross-checked in tests with Tanzil's
 * published counts.
 */
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const meta = await import(
  pathToFileURL(process.argv[2] + "/dist/hafs.js").href
);
/** The lists are 1-based and end with one past the last ayah. */
const counts = (starts) =>
  starts.slice(0, -1).map((start, i) => starts[i + 1] - start);
const clean = (list) => {
  const starts = list.filter((id) => id > 0);
  if (starts.at(-1) !== 6237) starts.push(6237);
  return [...new Set(starts)];
};
const quarters = clean(meta.HizbQuarterList);
const parts = {
  page: counts(clean(meta.PageList)),
  juz: counts(clean(meta.JuzList)),
  hizb: counts([...quarters.filter((_, i) => i % 4 === 0 && i < 240), 6237]),
  ruku: counts(clean(meta.RukuList)),
};
const meccan = Array.from({ length: 114 }, (_, i) =>
  meta.getSurahMeta(i + 1).isMeccan ? "1" : "0",
).join("");
writeFileSync(
  new URL("../src/library/parts-data.ts", import.meta.url),
  `/** How many ayat each part holds. Written by scripts/build-quran-parts.mjs. */
export const PART_COUNTS = {
${Object.entries(parts)
  .map(([key, list]) => `  ${key}: "${list.join(" ")}",`)
  .join("\n")}
};
/** One digit for each surah: 1 for Meccan, 0 for Medinan. */
export const MECCAN =
  "${meccan}";
`,
);
console.log(
  Object.entries(parts).map(([key, list]) => [
    key,
    list.length,
    list.reduce((sum, n) => sum + n, 0),
  ]),
  [...meccan].filter((c) => c === "1").length,
);
