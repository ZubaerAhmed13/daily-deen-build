import { L, getLanguage } from "../core/language.ts";
import { appLink, shareText } from "../ui/share.ts";
import type { Verse } from "./corpus.ts";

/** Hands an ayah on with its meaning, its place and who translated it. */
export function shareVerse(verse: Verse): Promise<string> {
  const bangla = getLanguage() === "bn";
  return shareText(
    `${verse.arabic}\n\n${bangla ? (verse.bengali ?? "") : verse.english}\n\n${L("Qur’an", "কুরআন")} ${verse.ref} · ${bangla ? "আবু বকর যাকারিয়া, QuranEnc.com" : verse.englishMarked === undefined ? "Pickthall" : "Rowwad Translation Center, QuranEnc.com"}\n${appLink(`quran/${verse.surah}/${verse.ayah}`)}`,
  );
}
/** Says on the button itself what happened, then puts its own word back. */
export function answerOn(button: HTMLElement, message: string): void {
  const text = button.querySelector("span") ?? button;
  if (text.textContent === message) return;
  const before = text.textContent;
  text.textContent = message;
  setTimeout(() => (text.textContent = before), 2500);
}
