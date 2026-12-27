import type { Product } from "./assess.ts";

/** The products looked up last, kept on this device only. */
export const RECENT_KEY = "islamic-companion.halal-recent.v1";
const MOST = 30;
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export const whole = (item: Product) =>
  [
    item?.code,
    item?.name,
    item?.brand,
    item?.picture,
    item?.ingredients,
    item?.language,
  ].every((value) => typeof value === "string") &&
  /^\d{8,13}$/.test(item.code) &&
  /^(?:https:\/\/images\.openfoodfacts\.org\/|$)/.test(item.picture) &&
  [item.tags, item.additives, item.labels, item.categories].every(
    (list) =>
      Array.isArray(list) && list.every((value) => typeof value === "string"),
  ) &&
  (item.alcohol === null || typeof item.alcohol === "number");

export function readRecent(store: Store): Product[] {
  try {
    const saved: unknown = JSON.parse(store.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(whole).slice(0, MOST) : [];
  } catch {
    return [];
  }
}
/** The newest comes first and appears once. */
export function keepRecent(store: Store, product: Product): void {
  try {
    store.setItem(
      RECENT_KEY,
      JSON.stringify(
        [
          product,
          ...readRecent(store).filter(({ code }) => code !== product.code),
        ].slice(0, MOST),
      ),
    );
  } catch {
    /* The check works without a history. */
  }
}
export function clearRecent(store: Store): void {
  try {
    store.removeItem(RECENT_KEY);
  } catch {
    /* Nothing was kept. */
  }
}
