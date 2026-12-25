/**
 * Builds public/content/hadith from HadeethEnc.com's official exports.
 *
 *   node --experimental-strip-types scripts/build-hadith.ts <dir>
 *
 * <dir> holds ar/en/bn JSON conversions of the official Excel files
 * ({ version, updated, info, fields, rows, categories, extra, parents }).
 * Only the container changes: every published cell is copied exactly, as
 * HadeethEnc's terms require. See public/content/NOTICES.txt.
 */
import { createHash } from "node:crypto";
import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const input = process.argv[2];
if (!input) throw Error("Pass the folder with the ar, en and bn exports.");
const out = new URL("../public/content/hadith/", import.meta.url).pathname;
const PART = 100;

interface Export {
  version: string;
  updated: string;
  info: string;
  fields: string[];
  rows: string[][];
  categories: [string, string, number][];
  extra?: Record<string, [string, string, string[]]>;
  parents?: Record<string, string | null>;
}
function load(language: string): Export {
  const name = readdirSync(input).find((file) =>
    file.startsWith(language + "-"),
  );
  if (!name) throw Error("Missing export: " + language);
  return JSON.parse(gunzipSync(readFileSync(join(input, name))).toString());
}
const arabic = load("ar");
const parents = arabic.parents!;
const ancestors = (ids: string[]) => {
  const all = new Set<string>();
  for (let id of ids)
    for (let at: string | null | undefined = id; at; at = parents[at])
      all.add(at);
  return all;
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
function emit(name: string, value: unknown) {
  const body = JSON.stringify(value);
  const sha256 = createHash("sha256").update(body).digest("hex");
  const file = `${name}.${sha256.slice(0, 10)}.json`;
  writeFileSync(out + file, body);
  return { file, sha256, bytes: Buffer.byteLength(body) };
}

const SIMPLE = /^(صحيح|حسن|صحيحة|صحيحان)$/;
/** s = sahih, h = hasan, n = the grading needs reading in full. */
function level(grade: string): "s" | "h" | "n" {
  // Mixed reports, and notes about narrators or other scholars' views.
  if (/ضعيف|رجال|نقل/.test(grade) && !/^صحيح/.test(grade.trim())) return "n";
  if (/صحيح/.test(grade)) return "s";
  return /حسن/.test(grade) ? "h" : "n";
}

const newestGrade = new Map(
  arabic.rows.map((row) => [
    String(row[arabic.fields.indexOf("id")]),
    row[arabic.fields.indexOf("grade")] ?? "",
  ]),
);

const counts: Record<string, Map<string, number>> = {};
const titles: Record<string, Map<string, string>> = {};
const languages: Record<string, unknown> = {};
for (const language of ["en", "bn"]) {
  const source = load(language);
  const at = (row: string[], field: string) => {
    const index = source.fields.indexOf(field);
    if (index < 0) throw Error("Missing field: " + field);
    return row[index] ?? "";
  };
  titles[language] = new Map(
    source.categories.map(([id, title]) => [id, title]),
  );
  const count = (counts[language] = new Map<string, number>());
  // Reports graded weak are left out. The Arabic edition is updated first, so
  // its grade decides: a translation can still carry a grade since revised.
  const kept = source.rows.filter(
    (row) => !/^ضعيف/.test(newestGrade.get(String(at(row, "id")))!.trim()),
  );
  // Entries the source has finished, with their lessons, open each list.
  const finished = (row: string[]) => /[^.\s…]/.test(at(row, "benefits"));
  const rows = [
    ...kept.filter(finished),
    ...kept.filter((row) => !finished(row)),
  ];
  const list = rows.map((row) => {
    const id = String(at(row, "id"));
    const own = arabic.extra![id]?.[2] ?? [];
    if (!own.length) throw Error("No topic for hadith " + id);
    for (const topic of ancestors(own))
      count.set(topic, (count.get(topic) ?? 0) + 1);
    return [
      Number(id),
      at(row, "title"),
      at(row, "hadith_text"),
      at(row, "takhrij"),
      level(at(row, "grade_ar")),
      at(row, "grade"),
      own.map(Number),
    ];
  });
  const parts = [];
  for (let start = 0; start < rows.length; start += PART)
    parts.push(
      emit(
        `${language}-${String(start / PART).padStart(2, "0")}`,
        rows.slice(start, start + PART).map((row) => [
          Number(at(row, "id")),
          at(row, "hadith_text_ar"),
          at(row, "explanation"),
          at(row, "benefits"),
          // The Arabic grade carries conditions the translation can omit.
          SIMPLE.test(at(row, "grade_ar").trim()) ? "" : at(row, "grade_ar"),
        ]),
      ),
    );
  languages[language] = {
    version: source.version,
    updated: source.updated,
    info: source.info,
    count: list.length,
    list: emit(`${language}-list`, list),
    parts,
  };
}
const topics = Object.keys(parents)
  .filter((id) => counts.en.get(id))
  .map((id) => [
    Number(id),
    parents[id] ? Number(parents[id]) : 0,
    titles.en.get(id) ?? "",
    // A few topics have no Bangla title in the source; the app shows English.
    titles.bn.get(id) ?? "",
    counts.en.get(id) ?? 0,
    counts.bn.get(id) ?? 0,
  ]);
writeFileSync(
  out + "topics.json",
  JSON.stringify({ source: "HadeethEnc.com", part: PART, languages, topics }),
);
console.log(
  JSON.stringify(
    Object.fromEntries(
      Object.entries(languages).map(([k, v]) => [
        k,
        (v as { count: number }).count,
      ]),
    ),
  ),
  topics.length,
  "topics",
);
