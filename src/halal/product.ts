import type { Product } from "./assess.ts";
import { whole } from "./recent.ts";

/** Eight, twelve or thirteen digits whose last one proves the others. */
export function barcode(text: string): string | null {
  const digits = text.replace(/[\s-]/g, "");
  if (!/^\d+$/.test(digits) || ![8, 12, 13].includes(digits.length))
    return null;
  const sum = [...digits]
    .reverse()
    .slice(1)
    .reduce((total, digit, i) => total + Number(digit) * (i % 2 ? 1 : 3), 0);
  if ((10 - (sum % 10)) % 10 !== Number(digits.at(-1))) return null;
  return digits.length === 12 ? "0" + digits : digits;
}

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
const word = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

/** The small front picture; the page allows no other host for it. */
const picture = (raw: Record<string, unknown>) =>
  [raw.image_front_small_url, raw.image_small_url]
    .map(word)
    .find((url) => url.startsWith("https://images.openfoodfacts.org/")) ?? "";

/** Only what the check needs, from whatever the open database holds. */
export function readProduct(code: string, answer: unknown): Product | null {
  const raw = (answer as { product?: Record<string, unknown> } | null)?.product;
  if (!raw || typeof raw !== "object") return null;
  const lang = word(raw.lang) || word(raw.lc) || "en";
  // A list in German or English is read best, if the packet has one.
  const language =
    [lang, "de", "en", "fr"].find((id) =>
      word(raw[`ingredients_text_${id}`]),
    ) ?? lang;
  const nutrients = raw.nutriments as Record<string, unknown> | undefined;
  const alcohol = Number(nutrients?.alcohol_100g ?? nutrients?.alcohol ?? NaN);
  return {
    code,
    name:
      word(raw.product_name) ||
      word(raw.product_name_de) ||
      word(raw.product_name_en) ||
      code,
    picture: picture(raw),
    brand: word(raw.brands).split(",")[0].trim(),
    ingredients:
      word(raw[`ingredients_text_${language}`]) || word(raw.ingredients_text),
    language,
    tags: strings(raw.ingredients_tags),
    additives: strings(raw.additives_tags),
    labels: strings(raw.labels_tags),
    categories: strings(raw.categories_tags),
    alcohol: Number.isFinite(alcohol) ? alcohol : null,
  };
}

const FIELDS =
  "code,image_front_small_url,image_small_url,lang,lc,product_name,product_name_de,product_name_en,brands,ingredients_text,ingredients_text_de,ingredients_text_en,ingredients_text_fr,ingredients_tags,additives_tags,labels_tags,categories_tags,nutriments";
export const productPage = (code: string) =>
  `https://world.openfoodfacts.org/product/${code}`;
const kept = new Map<string, Product | null>();

/** Null when nobody has entered the product yet. */
export async function fetchProduct(
  code: string,
  signal: AbortSignal,
): Promise<Product | null> {
  if (kept.has(code)) return kept.get(code)!;
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${FIELDS}&app_name=DailyDeen&app_version=1`,
    { signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]) },
  );
  if (!response.ok && response.status !== 404)
    throw Error(`Open Food Facts ${response.status}`);
  let product = readProduct(code, await response.json());
  if (!product?.ingredients && !product?.tags.length)
    product = join(product, await listed(code, signal));
  signal.throwIfAborted();
  kept.set(code, product);
  return product;
}
/** Korean barcodes begin with 880; the American list has the rest it knows. */
async function listed(
  code: string,
  signal: AbortSignal,
): Promise<Product | null> {
  try {
    const response = await fetch(
      `./api/${/^880/.test(code) ? "kr" : "us"}?code=${code}`,
      { signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]) },
    );
    if (!response.ok) return null;
    const { product } = (await response.json()) as { product: Product };
    return whole(product) ? product : null;
  } catch {
    return null;
  }
}
/** The list of one, with the picture and marks of the other. */
export const join = (
  open: Product | null,
  list: Product | null,
): Product | null =>
  open && list
    ? {
        ...open,
        ingredients: list.ingredients,
        language: list.language,
        list: list.list,
      }
    : (open ?? list);
