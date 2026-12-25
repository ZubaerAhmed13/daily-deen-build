import { getLanguage } from "../core/language.ts";
import type { Surah, Verse } from "./corpus.ts";

export const surahTitle = (surah: Surah) =>
  getLanguage() === "bn" ? (surah.bengaliName ?? surah.name) : surah.name;

/**
 * Tanzil keeps the opening words of a surah inside its first ayah. They are
 * shown on their own line, as in a mushaf, without changing a letter.
 */
export function splitBasmala(verse: Verse): [string, string] {
  if (verse.ayah !== 1 || verse.surah === 1 || verse.surah === 9)
    return ["", verse.arabic];
  const words = verse.arabic.split(" ");
  return [words.slice(0, 4).join(" "), words.slice(4).join(" ")];
}
