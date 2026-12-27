import type { Product } from "./assess.ts";

/**
 * Two government lists that fill gaps of the open database: branded foods of
 * the United States (USDA FoodData Central, public domain) and barcodes of
 * South Korea (Ministry of Food and Drug Safety). Both want a key, which stays
 * on the server; without one they simply know nothing.
 */
type Fetch = (url: string) => Promise<Response>;
type Row = Record<string, unknown>;
const word = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";
const product = (
  code: string,
  name: string,
  brand: string,
  ingredients: string,
  language: string,
  list: "us" | "kr",
): Product => ({
  code,
  name: name.slice(0, 160),
  brand: brand.slice(0, 80),
  picture: "",
  ingredients: ingredients.slice(0, 6000),
  language,
  tags: [],
  additives: [],
  labels: [],
  categories: [],
  alcohol: null,
  list,
});
const same = (a: string, b: string) =>
  a.replace(/^0+/, "") === b.replace(/^0+/, "");

export async function fromUs(
  code: string,
  key: string,
  ask: Fetch,
): Promise<Product | null> {
  let food: Row | undefined;
  // Makers hand it in as printed, with twelve digits, or filled up to fourteen.
  for (const query of [
    code.replace(/^0(?=\d{12}$)/, ""),
    code.padStart(14, "0"),
  ]) {
    const response = await ask(
      `https://api.nal.usda.gov/fdc/v1/foods/search?${new URLSearchParams({ query, dataType: "Branded", pageSize: "10", api_key: key })}`,
    );
    if (!response.ok) throw Error(`FoodData Central ${response.status}`);
    const { foods } = (await response.json()) as { foods?: Row[] };
    food = (foods ?? []).find(
      (one) => same(word(one.gtinUpc), code) && word(one.ingredients),
    );
    if (food) break;
  }
  return food
    ? product(
        code,
        word(food.description),
        word(food.brandName) || word(food.brandOwner),
        word(food.ingredients),
        "en",
        "us",
      )
    : null;
}

export async function fromKorea(
  code: string,
  key: string,
  ask: Fetch,
): Promise<Product | null> {
  const rows = async (service: string, filter: string): Promise<Row[]> => {
    const response = await ask(
      `http://openapi.foodsafetykorea.go.kr/api/${encodeURIComponent(key)}/${service}/json/1/20/${filter}`,
    );
    if (!response.ok) throw Error(`${service} ${response.status}`);
    const answer = (await response.json()) as Record<string, { row?: Row[] }>;
    return answer[service]?.row ?? [];
  };
  const listed = await rows("C005", `BAR_CD=${code}`);
  // The one still made comes first.
  const item =
    listed.find((row) => !word(row.END_DT) && word(row.PRDLST_REPORT_NO)) ??
    listed.find((row) => word(row.PRDLST_REPORT_NO));
  if (!item) return null;
  const report = `PRDLST_REPORT_NO=${encodeURIComponent(word(item.PRDLST_REPORT_NO))}`;
  let ingredients = "";
  for (const service of ["C002", "C006"]) {
    for (const row of await rows(service, report))
      ingredients ||= word(row.RAWMTRL_NM);
    if (ingredients) break;
  }
  return product(
    code,
    word(item.PRDLST_NM),
    word(item.BSSH_NM),
    ingredients,
    "ko",
    "kr",
  );
}

/** The answer to the app; remembered for a while, so few are asked twice. */
export async function answer(
  request: Request,
  key: string | undefined,
  from: typeof fromUs,
): Promise<Response> {
  const code = new URL(request.url).searchParams.get("code") ?? "";
  const say = (body: Product | null, keep: number, status = 200) =>
    new Response(JSON.stringify({ product: body }), {
      status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": `public, max-age=0, s-maxage=${keep}`,
      },
    });
  if (!/^\d{8}(?:\d{5})?$/.test(code)) return say(null, 86400, 400);
  if (!key) return say(null, 60);
  try {
    const found = await from(code, key, (url) =>
      fetch(url, { signal: AbortSignal.timeout(9000) }),
    );
    return say(found, found ? 604800 : 86400);
  } catch {
    // Never what went wrong: the address holds the key.
    return say(null, 0, 502);
  }
}
