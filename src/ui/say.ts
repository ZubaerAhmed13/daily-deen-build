import { easyLetters, pronounce } from "../core/pronounce.ts";
import { esc } from "./shared.ts";

/** How the Arabic sounds, in Latin letters, under every Arabic text. */
export type Sounds = "easy" | "detailed" | "off";
export const SOUNDS_KEY = "islamic-companion.pronunciation.v1";
export function readSounds(): Sounds {
  try {
    const value = localStorage.getItem(SOUNDS_KEY);
    return value === "detailed" || value === "off" ? value : "easy";
  } catch {
    return "easy";
  }
}
/** A written pronunciation in the letters the user has chosen. */
export function letters(latin: string): string {
  return readSounds() === "detailed" ? latin : easyLetters(latin);
}
export function say(latin: string): string {
  return latin && readSounds() !== "off"
    ? `<p class="say" lang="ar-Latn" data-no-translate>${esc(letters(latin))}</p>`
    : "";
}
/** Worked out from the vowel marks of the Arabic itself. */
export const sayArabic = (arabic: string): string =>
  readSounds() === "off" ? "" : say(pronounce(arabic));
