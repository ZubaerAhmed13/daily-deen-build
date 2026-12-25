export type Language = "en" | "bn";
export const LANGUAGE_KEY = "islamic-companion.language.v1";
let language: Language = "en";
try {
  if (
    typeof localStorage !== "undefined" &&
    localStorage.getItem(LANGUAGE_KEY) === "bn"
  )
    language = "bn";
} catch {
  /* English works when storage is blocked. */
}
export const getLanguage = () => language;
export const locale = () => (language === "bn" ? "bn-BD" : "en-GB");
export const L = (en: string, bn: string) => (language === "bn" ? bn : en);
export function setLanguage(value: string): string | null {
  if (value !== "en" && value !== "bn")
    throw Error("Choose English or Bangla.");
  language = value;
  try {
    localStorage.setItem(LANGUAGE_KEY, value);
    return null;
  } catch {
    return L(
      "Language changed for this session; your browser could not save it.",
      "এই সেশনের জন্য ভাষা বদলেছে; ব্রাউজার এটি সংরক্ষণ করতে পারেনি।",
    );
  }
}
