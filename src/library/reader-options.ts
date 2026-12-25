import { L, locale } from "../core/language.ts";
import { readSounds } from "../ui/say.ts";
import { ARABIC_SIZES, MEANING_SIZES } from "./state.ts";
import type { LibraryCommand, LibraryState, Shown } from "./state.ts";

/**
 * What is shown under every ayah, and how large. The same controls appear in
 * the reader's Quick tools and in Settings.
 */
export const showsArabic = (state: LibraryState) =>
  state.showArabic !== false || !(state.showTranslation || showsSound(state));
export const showsSound = (state: LibraryState) =>
  state.showSound ?? readSounds() !== "off";
const shown = (state: LibraryState, part: Shown): boolean =>
  part === "showArabic"
    ? showsArabic(state)
    : part === "showSound"
      ? showsSound(state)
      : part === "warmPage"
        ? state.warmPage === true
        : Boolean(state[part]);
const SWITCHES: [Shown, string, string, string][] = [
  ["showArabic", "Arabic", "আরবি", "show-arabic"],
  ["showTranslation", "Translation", "অনুবাদ", "show-translation"],
  ["showSound", "Pronunciation", "উচ্চারণ", "show-sound"],
  ["showExplanation", "Explanation", "ব্যাখ্যা", "show-explanation"],
];
const toggle = ([part, en, bn, id]: [Shown, string, string, string]) =>
  `<label class="qt-switch" for="${id}"><span>${L(en, bn)}</span><input id="${id}" type="checkbox" role="switch" data-reader-show="${part}"></label>`;
const slider = (
  id: string,
  name: string,
  label: string,
  [low, high]: readonly [number, number],
) =>
  `<div class="qt-slider"><label for="${id}">${label}</label><div><input id="${id}" type="range" min="${low}" max="${high}" step="1" data-reader-size="${name}"><output for="${id}"></output></div></div>`;

export function readerOptions(): string {
  return `<fieldset class="qt-group"><legend>${L("Under every ayah", "প্রতিটি আয়াতের নিচে")}</legend>${SWITCHES.map(toggle).join("")}</fieldset>
  <fieldset class="qt-group"><legend>${L("Text size", "লেখার আকার")}</legend>${slider("arabic-size", "size", L("Arabic", "আরবি"), ARABIC_SIZES)}${slider("meaning-size", "meaning-size", L("Translation & explanation", "অনুবাদ ও ব্যাখ্যা"), MEANING_SIZES)}${toggle(["warmPage", "Warm paper colours", "উষ্ণ কাগজের রং", "warm-page"])}</fieldset>`;
}
export function paintReaderOptions(host: HTMLElement, state: LibraryState) {
  const reading = host.querySelector(".reader-verses") !== null;
  host.classList.toggle("hide-arabic", reading && !showsArabic(state));
  host.classList.toggle("hide-sound", reading && !showsSound(state));
  for (const input of host.querySelectorAll<HTMLInputElement>(
    "[data-reader-show]",
  ))
    input.checked = shown(state, input.dataset.readerShow as Shown);
  for (const input of host.querySelectorAll<HTMLInputElement>(
    "[data-reader-size]",
  )) {
    const value =
      input.dataset.readerSize === "size"
        ? state.arabicSize
        : (state.meaningSize ?? 16);
    input.value = String(value);
    input.style.setProperty(
      "--at",
      ((value - Number(input.min)) / (Number(input.max) - Number(input.min))) *
        100 +
        "%",
    );
    input.parentElement!.querySelector("output")!.textContent =
      value.toLocaleString(locale());
  }
}
export function bindReaderOptions(
  host: HTMLElement,
  command: (command: LibraryCommand) => void,
  signal: AbortSignal,
) {
  host.addEventListener(
    "change",
    (event) => {
      const input = event.target as HTMLInputElement;
      if (input.dataset?.readerShow)
        command({
          type: "show",
          part: input.dataset.readerShow as Shown,
          visible: input.checked,
        });
    },
    { signal },
  );
  host.addEventListener(
    "input",
    (event) => {
      const input = event.target as HTMLInputElement;
      if (input.dataset?.readerSize)
        command({
          type: input.dataset.readerSize as "size" | "meaning-size",
          size: Number(input.value),
        });
    },
    { signal },
  );
}
