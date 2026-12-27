import type { Product } from "./assess.ts";
import { whole } from "./recent.ts";

/**
 * Ingredients this person photographed for a barcode that the open database
 * does not know, or knows without a list. Kept on this device only.
 */
export const OWN_KEY = "islamic-companion.halal-own.v1";
const MOST = 400;
type Store = Pick<Storage, "getItem" | "setItem">;

export function readOwn(store: Store): Product[] {
  try {
    const saved: unknown = JSON.parse(store.getItem(OWN_KEY) ?? "[]");
    return Array.isArray(saved)
      ? saved
          .filter(whole)
          .slice(0, MOST)
          .map((one) => ({ ...one, own: true }))
      : [];
  } catch {
    return [];
  }
}
export const ownProduct = (store: Store, code: string): Product | null =>
  readOwn(store).find((one) => one.code === code) ?? null;

/** What is known of the product, with the list from the photo. */
export function keepOwn(
  store: Store,
  code: string,
  ingredients: string,
  known: Product | null,
): Product {
  const before = ownProduct(store, code);
  const product: Product = {
    code,
    name: known?.name ?? before?.name ?? "",
    brand: known?.brand ?? "",
    picture: known?.picture ?? "",
    ingredients: ingredients.slice(0, 6000),
    language: "",
    tags: [],
    additives: known?.additives ?? [],
    labels: known?.labels ?? [],
    categories: known?.categories ?? [],
    alcohol: known?.alcohol ?? null,
    own: true,
  };
  save(store, product);
  return product;
}
export function nameOwn(store: Store, code: string, name: string): void {
  const product = ownProduct(store, code);
  if (product) save(store, { ...product, name: name.trim().slice(0, 80) });
}
function save(store: Store, product: Product) {
  try {
    store.setItem(
      OWN_KEY,
      JSON.stringify(
        [
          product,
          ...readOwn(store).filter(({ code }) => code !== product.code),
        ].slice(0, MOST),
      ),
    );
  } catch {
    /* A full phone: the answer is still shown, only not remembered. */
  }
}
