import { pronounce } from "../core/pronounce.ts";
import { letters } from "../ui/say.ts";
import { continuationMarkup } from "../ui/continuation.ts";
import { libraryHubCategories } from "./categories.ts";
import { L, getLanguage } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import { paintReaderOptions } from "./reader-options.ts";
import type { LibraryState } from "./state.ts";
import type { Verse } from "./corpus.ts";
export function libraryView(): string {
  return '<div id="library-app"></div>';
}
export function readingPlace(state: LibraryState): string {
  return state.readingPlace
    ? `<a class="button primary" href="#quran/${state.readingPlace.replace(":", "/")}">Continue reading · ${state.readingPlace}</a>`
    : "";
}
export function hub(state: LibraryState, warning: string | null): string {
  return `<div class="library-hub">
    
    <div class="library-resume" data-continuation>${continuationMarkup(state, null)}</div>
    <section class="tool-search library-search">
      <label id="library-search-label" class="sr-only" for="tool-search">${L("Find a tool", "ইবাদতের উপকরণ খুঁজুন")}</label>
      <div class="library-search-field">
        <span class="library-search-symbol" aria-hidden="true">${icon("search")}</span>
        <input id="tool-search" type="search" maxlength="120" placeholder="${L("Find anything", "যা খুশি খুঁজুন")}" aria-controls="tool-results" autocomplete="off">
        <button id="tool-search-clear" type="button" class="text-button" aria-label="${L("Clear search", "অনুসন্ধান মুছুন")}" hidden>${L("Clear", "মুছুন")}</button>
      </div>
      <p id="tool-search-status" class="small" role="status" aria-live="polite"></p>
    </section>
    <div id="tool-results" class="library-tool-results">${libraryHubCategories()}</div>
    <p id="library-status" role="status" class="small">${esc(warning ?? "")}</p>
  </div>`;
}

function plainNotes(value: string): string {
  if (typeof document === "undefined")
    return value.replace(/<\/?[a-z][^>]*>/gi, "");
  const template = document.createElement("template");
  template.innerHTML = value.replace(/<br\s*\/?>/gi, "\n");
  return template.content.textContent ?? "";
}
/** The translator's note numbers, small and raised instead of in the way. */
const marked = (text: string) =>
  esc(text).replace(/\s?\[(\d+)\]/g, '<sup class="note-mark">$1</sup>');
/** The meaning of one ayah with the translator's own notes. */
export function meaningMarkup(verse: Verse): string {
  return `<div class="verse-meaning"><p lang="${getLanguage()}">${esc(getLanguage() === "bn" ? (verse.bengali ?? "বাংলা অনুবাদ পাওয়া যায়নি।") : "")}${getLanguage() === "bn" ? "" : marked(verse.englishMarked ?? verse.english)}</p>${getLanguage() === "bn" && verse.bengaliFootnotes ? `<details class="translation-notes" lang="bn"><summary>অনুবাদের টীকা</summary><div>${esc(plainNotes(verse.bengaliFootnotes))}</div></details>` : getLanguage() === "en" && verse.englishNotes?.trim() ? `<details class="translation-notes" lang="en"><summary>Translator’s notes</summary><div>${esc(verse.englishNotes)}</div></details>` : ""}</div>`;
}
export const verseAction = (
  name: string,
  data: string,
  glyph: string,
  label: string,
) =>
  `<button type="button" class="${name}" ${data}>${icon(glyph)}<span>${label}</span></button>`;
/** One ayah with its small tools in a bar above the text, the same everywhere. */
export function verseMarkup(
  verse: Verse,
  options: {
    label?: string;
    arabic?: string;
    explain?: boolean;
    context?: boolean;
  } = {},
): string {
  const { ref } = verse;
  const { label = ref, arabic = verse.arabic, explain, context } = options;
  const tool = (
    name: string,
    data: string,
    glyph: string,
    description: string,
    text: string,
  ) =>
    `<button type="button" class="${name}" ${data} aria-label="${description}">${icon(glyph)}<span class="sr-only">${text}</span></button>`;
  return `<article class="verse-card" data-verse="${ref}" id="verse-${verse.surah}-${verse.ayah}" tabindex="-1"><div class="ayah-bar"><span class="verse-number" aria-label="${L("Ayah", "আয়াত")} ${ref}">${esc(label)}</span><span class="reading-marker" hidden>${L("My place", "আমার স্থান")}</span><div class="ayah-tools" role="group" aria-label="${L("Tools for ayah", "আয়াতের উপকরণ")} ${ref}">${tool("verse-listen", `data-listen="${ref}"`, "play", `Listen to ayah ${ref}`, L("Listen", "শুনুন"))}${explain ? tool("verse-explain", `data-explain="${ref}" aria-expanded="false"`, "book-open", `${L("Explanation of ayah", "আয়াতের ব্যাখ্যা")} ${ref}`, L("Explain", "ব্যাখ্যা")) : ""}${tool("verse-bookmark", `data-bookmark="${ref}" aria-pressed="false"`, "bookmark", `Save verse ${ref}`, L("Save", "সংরক্ষণ"))}${tool("verse-more", `data-ayah-more="${ref}" aria-expanded="false"`, "ellipsis", `${L("More for ayah", "আয়াতের আরও কিছু")} ${ref}`, L("More", "আরও"))}</div></div><div class="verse-actions ayah-more" hidden>${verseAction("verse-place", `data-place="${ref}" aria-pressed="false" aria-label="${L("Read to here", "এ পর্যন্ত পড়েছি")} ${ref}"`, "flag", L("My place", "আমার স্থান"))}${context ? `<a class="verse-context" href="#quran/${verse.surah}/${verse.ayah}">${icon("scroll-text")}<span>${L("In the Qur’an", "কুরআনে")}</span></a>` : verseAction("verse-from", `data-listen-from="${ref}" aria-label="${L("Listen from ayah", "এই আয়াত থেকে শুনুন")} ${ref}"`, "play", L("Listen from here", "এখান থেকে শুনুন"))}${verseAction("verse-share", `data-share-verse="${ref}" aria-label="${L("Share verse", "আয়াত শেয়ার করুন")} ${ref}"`, "share-2", L("Share", "শেয়ার"))}</div><p class="quran-arabic" lang="ar" dir="rtl">${esc(arabic)}</p><p class="say" lang="ar-Latn" data-no-translate>${esc(letters(pronounce(arabic)))}</p>${meaningMarkup(verse)}</article>`;
}
/** The three dots open and close the row under the bar. */
export function bindAyahMore(host: HTMLElement, signal: AbortSignal): void {
  host.addEventListener(
    "click",
    (event) => {
      const more = (event.target as Element).closest<HTMLElement>(
        "[data-ayah-more]",
      );
      if (!more) return;
      const menu = more
        .closest(".verse-card")!
        .querySelector<HTMLElement>(".ayah-more")!;
      menu.hidden = !menu.hidden;
      more.setAttribute("aria-expanded", String(!menu.hidden));
    },
    { signal },
  );
}
export function paintReadingState(host: HTMLElement, state: LibraryState) {
  host.style.setProperty("--arabic-size", state.arabicSize + "px");
  host.style.setProperty("--meaning-size", (state.meaningSize ?? 16) + "px");
  host.classList.toggle("hide-translation", !state.showTranslation);
  paintReaderOptions(host, state);
  for (const article of host.querySelectorAll<HTMLElement>("[data-verse]")) {
    const ref = article.dataset.verse!,
      saved = state.bookmarks.includes(ref),
      place = state.readingPlace === ref;
    const button = article.querySelector<HTMLButtonElement>("[data-bookmark]");
    if (button) {
      button.querySelector("span")!.textContent = saved
        ? L("Saved", "সংরক্ষিত")
        : L("Save", "সংরক্ষণ");
      button.setAttribute(
        "aria-label",
        `${saved ? "Unsave" : "Save"} verse ${ref}`,
      );
      button.setAttribute("aria-pressed", String(saved));
    }
    article
      .querySelector("[data-place]")
      ?.setAttribute("aria-pressed", String(place));
    const marker = article.querySelector<HTMLElement>(".reading-marker");
    if (marker) marker.hidden = !place;
  }
  const place = host.querySelector("#reader-place");
  if (place)
    place.textContent = state.readingPlace
      ? `Your reading place: ${state.readingPlace}`
      : "";
}
