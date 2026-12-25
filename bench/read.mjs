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
for (const code of codes) {
  const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,lang,ingredients_text,image_ingredients_url`, { headers: UA });
  const p = (await r.json().catch(() => ({}))).product;
  await new Promise((s) => setTimeout(s, 1500));
  if (!p?.image_ingredients_url || !p.ingredients_text) { out.push({ code, skip: p ? "no photo" : r.status }); continue; }
  const full = p.image_ingredients_url.replace(/\.400\.jpg$/, ".full.jpg");
  const i = await fetch(full, { headers: UA });
  if (!i.ok) { out.push({ code, skip: i.status }); continue; }
  const bytes = Buffer.from(await i.arrayBuffer());
  const meta = await sharp(bytes).metadata();
  const want = norm(p.ingredients_text), flags = (t) => [...new Set(readIngredients(t).findings.filter((f) => f.level !== "note").map((f) => f.reason))].sort().join();
  const row = { code, name: p.product_name, lang: p.lang, size: `${meta.width}x${meta.height}`, truth: flags(p.ingredients_text) };
  for (const [name, make] of Object.entries({
    plain: () => sharp(bytes).rotate().resize({ width: 1600 }).png().toBuffer(),
    grey: () => sharp(bytes).rotate().resize({ width: 2000 }).greyscale().normalise().png().toBuffer(),
    clahe: () => sharp(bytes).rotate().resize({ width: 2000 }).greyscale().clahe({ width: 120, height: 120, maxSlope: 3 }).png().toBuffer(),
  })) {
    const t = Date.now();
    const { data } = await worker.recognize(await make());
    const got = norm(data.text);
    const hit = [...want].filter((w) => got.has(w)).length;
    row[name] = `${Math.round((100 * hit) / want.size)}% conf${Math.round(data.confidence)} ${Date.now() - t}ms [${flags(data.text)}]`;
    if (name === "clahe") writeFileSync(`result/${code}.txt`, p.ingredients_text + "\n=====\n" + data.text);
  }
  out.push(row);
}
await worker.terminate();
writeFileSync("result/bench.json", JSON.stringify(out, null, 1));
console.log(out);
