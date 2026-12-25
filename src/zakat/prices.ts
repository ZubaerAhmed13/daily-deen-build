/**
 * Today's gold and silver price, only when the person asks for it.
 * gold-api.com gives the ounce in US dollars, open.er-api.com the exchange
 * rate. Neither is told anything about the person or their wealth.
 */
const OUNCE = 31.1034768;
const METALS = "https://api.gold-api.com/price/";
const RATES = "https://open.er-api.com/v6/latest/USD";
export type MetalPrices = { gold: string; silver: string; day: string };

const read = async (url: string, signal: AbortSignal) => {
  const response = await fetch(url, {
    signal,
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok) throw Error("Price unavailable");
  return (await response.json()) as Record<string, unknown>;
};
const positive = (value: unknown): number => {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    throw Error("Price unavailable");
  return value;
};
export function pricesFrom(
  gold: Record<string, unknown>,
  silver: Record<string, unknown>,
  rate: number,
): MetalPrices {
  if (gold.currency !== "USD" || silver.currency !== "USD")
    throw Error("Price unavailable");
  const ounce = [positive(gold.price), positive(silver.price)];
  // Gold has never been cheaper than silver; swapped data must not pass.
  if (ounce[0] < ounce[1] * 5) throw Error("Price unavailable");
  const day = String(gold.updatedAt).slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw Error("Price unavailable");
  const gram = (price: number, digits: number) =>
    ((price * positive(rate)) / OUNCE).toFixed(digits);
  return { gold: gram(ounce[0], 2), silver: gram(ounce[1], 4), day };
}
export async function fetchPrices(
  currency: string,
  signal: AbortSignal,
): Promise<MetalPrices> {
  const limit = AbortSignal.any([signal, AbortSignal.timeout(12_000)]);
  const [gold, silver, rates] = await Promise.all([
    read(METALS + "XAU", limit),
    read(METALS + "XAG", limit),
    currency === "USD" ? null : read(RATES, limit),
  ]);
  const rate = rates
    ? positive((rates.rates as Record<string, unknown>)?.[currency])
    : 1;
  return pricesFrom(gold, silver, rate);
}
