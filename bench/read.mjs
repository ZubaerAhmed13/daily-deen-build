// Reads real ingredient photos from Open Food Facts and compares with the typed text.
import { createWorker } from "tesseract.js";
import sharp from "sharp";
import { writeFileSync, mkdirSync } from "node:fs";
import { readIngredients } from "../src/halal/assess.ts";
const UA = { "User-Agent": "DailyDeen/1.2 (test of label reading)" };
const codes = ["4001686301265","3017620422003","4000417025005","8000500310427","4008400402222","4001724819806","4000521006112","4316268596299","4311501043271","5000159461122","7622210449283","5053990156009","4008400202037","4001686315163","4104420033931","4337185375347","8076809513753","4056489117414","20724696","4061458045247"];
mkdirSync("result", { recursive: true });
const worker = await createWorker(["deu", "eng"], 1, { langPath: "bench/lang", gzip: true });
const out = [];
const norm = (t) => new Set(t.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/\p{L}{5,}/gu) ?? []);
const { mend, assessText } = await import("../src/halal/assess.ts");
const list = [];
const notes = [];
for (const [country, page] of [["germany", 1], ["germany", 2], ["austria", 1], ["united-kingdom", 1], ["ireland", 1]]) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/search?countries_tags_en=${country}&sort_by=unique_scans_n&page_size=50&page=${page}&fields=code,product_name,lang,ingredients_text,image_ingredients_url`, { headers: UA }).catch((e) => ({ status: String(e), json: async () => ({}) }));
    const got = (await r.json().catch(() => ({}))).products ?? [];
    notes.push([country, r.status, got.length]);
    list.push(...got);
    await new Promise((s) => setTimeout(s, 7000));
    if (got.length) break;
  }
}
const seen = new Set();
const skipped = {};
const skip = (why) => { skipped[why] = (skipped[why] ?? 0) + 1; };
for (const { code } of list) {
  if (seen.has(code) || out.length >= 60) continue;
  const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=code,product_name,lang,ingredients_text,image_ingredients_url`, { headers: UA }).catch(() => null);
  await new Promise((s) => setTimeout(s, 900));
  const p = r?.ok ? (await r.json().catch(() => ({}))).product : null;
  if (!p) { skip("no answer " + r?.status); continue; }
  if (!p.image_ingredients_url) { skip("no photo"); continue; }
  if (!p.ingredients_text) { skip("no text"); continue; }
  if (!["de", "en"].includes(p.lang)) { skip("language"); continue; }
  seen.add(p.code);
  const i = await fetch(p.image_ingredients_url.replace(/\.400\.jpg$/, ".full.jpg"), { headers: UA });
  if (!i.ok) continue;
  const bytes = Buffer.from(await i.arrayBuffer());
  const want = norm(p.ingredients_text);
  const serious = (t) => [...new Set(assessText(t).findings.filter((f) => f.level !== "note").map((f) => f.reason))].sort();
  const read = async (img) => { const { data } = await worker.recognize(await img.png().toBuffer()); return { text: mend(data.text), sure: data.confidence }; };
  let best = await read(sharp(bytes).rotate().resize({ width: 1600 }));
  if (best.sure < 88) { const b = await read(sharp(bytes).rotate().resize({ width: 1600 }).greyscale().normalise({ lower: 2, upper: 98 })); if (b.sure > best.sure) best = b; }
  const got = norm(best.text), truth = serious(p.ingredients_text), found = serious(best.text);
  const words = best.text.match(/\p{L}{4,}/gu)?.length ?? 0;
  const shown = words >= 3 && best.sure >= (found.length ? 60 : 85);
  out.push({ code: p.code, name: p.product_name, lang: p.lang, read: Math.round((100 * [...want].filter((w) => got.has(w)).length) / want.size), sure: best.sure, shown, truth: truth.join(), found: found.join(), falseCalm: shown && !found.length && truth.length > 0 });
  writeFileSync(`result/${p.code}.txt`, p.ingredients_text + "\n=====\n" + best.text);
  await new Promise((s) => setTimeout(s, 700));
}
const sum = { notes, skipped, photos: out.length, shown: out.filter((o) => o.shown).length, falseCalm: out.filter((o) => o.falseCalm).length, clearShown: out.filter((o) => o.shown && !o.found).length, missedOne: out.filter((o) => o.shown && o.found && o.truth.split(",").some((t) => t && !o.found.split(",").includes(t))).length };
console.log(sum);
out.unshift(sum);
await worker.terminate();
writeFileSync("result/bench2.json", JSON.stringify(out, null, 1));
console.log(out);
