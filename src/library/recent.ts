import { parseReference } from "./corpus.ts";

/** Where the reader last was in each surah, newest first. */
export const RECENT_KEY = "islamic-companion.quran-recent.v1";
const LIMIT = 6;
export function validateRecent(value: unknown): string[] {
  if (
    !Array.isArray(value) ||
    value.length > LIMIT ||
    value.some(
      (ref) => typeof ref !== "string" || parseReference(ref)?.ref !== ref,
    )
  )
    throw Error("Invalid recent reading.");
  return value;
}
export function readRecent(storage: Pick<Storage, "getItem">): string[] {
  try {
    return validateRecent(JSON.parse(storage.getItem(RECENT_KEY) ?? "[]"));
  } catch {
    return [];
  }
}
export function rememberRecent(
  storage: Pick<Storage, "getItem" | "setItem">,
  ref: string,
): void {
  const surah = ref.split(":")[0] + ":";
  const next = [
    ref,
    ...readRecent(storage).filter((other) => !other.startsWith(surah)),
  ].slice(0, LIMIT);
  try {
    storage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* Reading goes on without it. */
  }
}
