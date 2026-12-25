/**
 * Chooses the picture of every hadith from its English title, text and topics,
 * and writes src/pictures/hadith-pictures.ts. Run it after the hadith texts
 * change: node --experimental-strip-types scripts/match-pictures.mjs
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { MORE_HADITHS } from "../src/hadith/more-data.ts";
import { SCENES } from "../src/pictures/scenes.ts";
import { FIXED, RULES, TOPIC_PICTURES } from "./picture-rules.mjs";

const base = new URL("../public/content/hadith/", import.meta.url);
const list = readdirSync(base).find((name) => name.startsWith("en-list."));
const rows = JSON.parse(readFileSync(new URL(list, base), "utf8")).map(
  ([id, title, text, , , , topics]) => ({ id, title, text, topics }),
);
const { topics: tree } = JSON.parse(
  readFileSync(new URL("topics.json", base), "utf8"),
);
const parent = new Map(tree.map(([id, up]) => [id, up]));
for (const { id, title, text, topics } of MORE_HADITHS)
  rows.push({ id, title: title[0], text: text[0], topics });

const rules = Object.entries(RULES).flatMap(([scene, words]) =>
  words.map(([pattern, weight = 1]) => ({
    scene,
    weight,
    test: new RegExp(
      `(?<![\\p{L}\\p{M}'‘])(?:${pattern})(?![\\p{L}\\p{M}])`,
      "giu",
    ),
  })),
);
export function choose({ id, title, text, topics }) {
  if (FIXED[id]) return FIXED[id];
  const score = new Map();
  const add = (scene, by) => score.set(scene, (score.get(scene) ?? 0) + by);
  // The names of people and books say nothing about the subject.
  const clean = (value) =>
    value
      .replace(/\([^)]*(?:pleased|peace|blessings|ﷺ)[^)]*\)/gi, " ")
      .replace(/[’‘]/g, "'");
  const [head, body] = [clean(title), clean(text)];
  for (const { scene, weight, test } of rules) {
    if (head.match(test)) add(scene, weight * 3);
    const found = body.match(test)?.length ?? 0;
    if (found) add(scene, weight * Math.min(1.6, 0.8 + 0.2 * found));
  }
  for (let topic of topics)
    for (let by = 1.9; topic; topic = parent.get(topic) ?? 0, by *= 0.35)
      if (TOPIC_PICTURES[topic]) add(TOPIC_PICTURES[topic], by);
  if (process.argv[2] === "close") {
    const best = [...score].sort((a, b) => b[1] - a[1]);
    if ((best[0]?.[1] ?? 0) - (best[1]?.[1] ?? 0) < Number(process.argv[3]))
      console.log(
        id,
        clean(title.length > 60 ? title : text)
          .replace(/\s+/g, " ")
          .slice(0, 110),
        "=",
        best
          .slice(0, 3)
          .map(([scene]) => scene)
          .join(","),
      );
  }
  return (
    [...score].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    )[0]?.[0] ?? "light"
  );
}
const by = new Map();
for (const row of rows) {
  const scene = choose(row);
  if (!SCENES[scene]) throw Error(`No picture "${scene}" (${row.id})`);
  by.set(scene, [...(by.get(scene) ?? []), row.id]);
}
const packed = [...by]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([scene, ids]) => {
    let before = 0;
    const steps = ids
      .sort((a, b) => a - b)
      .map((id) => {
        const step = (id - before).toString(36);
        before = id;
        return step;
      });
    return `  ${scene}: "${steps.join(" ")}",`;
  });
writeFileSync(
  new URL("../src/pictures/hadith-pictures.ts", import.meta.url),
  `/** Made by scripts/match-pictures.mjs: hadith ids by picture, as steps in base 36. */
export const HADITH_PICTURES: Record<string, string> = {
${packed.join("\n")}
};
`,
);
console.log(rows.length, "hadiths,", by.size, "pictures");
if (process.argv[2] === "list")
  for (const [scene, ids] of [...by].sort((a, b) => b[1].length - a[1].length))
    console.log(
      `\n## ${scene} ${ids.length}\n` +
        ids
          .map((id) => {
            const { title } = rows.find((row) => row.id === id);
            return `${id} ${title.slice(0, 70)}`;
          })
          .join("\n"),
    );
