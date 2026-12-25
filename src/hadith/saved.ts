/** Hadiths the reader has saved, newest first. */
export const HADITH_SAVED_KEY = "islamic-companion.hadith-saved.v1";
export function readSaved(storage: Pick<Storage, "getItem">): number[] {
  try {
    const value: unknown = JSON.parse(
      storage.getItem(HADITH_SAVED_KEY) ?? "[]",
    );
    return Array.isArray(value)
      ? value
          .filter((id): id is number => Number.isSafeInteger(id) && id > 0)
          .slice(0, 5000)
      : [];
  } catch {
    return [];
  }
}
export function toggleSaved(
  storage: Pick<Storage, "getItem" | "setItem">,
  id: number,
): boolean {
  const saved = readSaved(storage);
  const adding = !saved.includes(id);
  storage.setItem(
    HADITH_SAVED_KEY,
    JSON.stringify(adding ? [id, ...saved] : saved.filter((x) => x !== id)),
  );
  return adding;
}
