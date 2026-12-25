import { readLibrarySession } from "../library/session.ts";
import { LIBRARY_KEY } from "../library/state.ts";
import type { LibraryState } from "../library/state.ts";
import { LISTENING_KEY, readListeningPosition } from "../audio/listening.ts";
import type { ListeningPosition } from "../audio/listening.ts";
import { RECITERS } from "../audio/catalog.ts";
import { surahName } from "../library/surah-names.ts";
import { L } from "../core/language.ts";
import { esc, icon } from "./shared.ts";
const clock = (n: number) =>
  `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
export function continuationMarkup(
  reading: LibraryState,
  listening: ListeningPosition | null,
  warning: string | null = null,
): string {
  if (!reading.readingPlace && !listening && !warning) return "";
  const chapter = Number(reading.readingPlace?.split(":")[0]);
  return `<section class="card continuation-card" aria-label="${L("Continue your journey", "আবার শুরু করুন")}"><div class="section-head"><h2>${L("Pick up where you left off", "যেখান থেকে শেষ করেছেন")}</h2>${icon("book")}</div><div class="continuation-actions">${reading.readingPlace ? `<a class="continuation-item" data-continuation-action="reading" aria-label="${L(`Continue reading · ${reading.readingPlace}`, `আবার পড়ুন · ${reading.readingPlace}`)}" href="#quran/${reading.readingPlace.replace(":", "/")}"><span class="eyebrow">${L("Continue reading", "আবার পড়ুন")}</span><strong data-no-translate>${esc(surahName(chapter))} · ${reading.readingPlace}</strong></a>` : ""}${listening ? `<button type="button" class="continuation-item" data-continuation-action="listening" data-resume-listening data-surah-title="${esc(surahName(listening.chapter))}"><span class="eyebrow">${L("Continue listening", "আবার শুনুন")}</span><strong data-no-translate>${esc(surahName(listening.chapter))} · ${clock(listening.position)}</strong><span class="small" data-no-translate>${esc(RECITERS[listening.reciter].name)}</span></button>` : ""}</div>${warning ? `<p class="small continuation-warning" role="status">${esc(warning)} <a href="#settings/data">${L("Review saved data", "সংরক্ষিত তথ্য দেখুন")}</a></p>` : ""}</section>`;
}
export function paintContinuations(
  root: ParentNode,
  storage: Pick<Storage, "getItem">,
): void {
  const reading = readLibrarySession(storage),
    listening = readListeningPosition(storage);
  const html = continuationMarkup(
    reading.state,
    listening.position,
    [reading.warning, listening.warning].filter(Boolean).join(" ") || null,
  );
  for (const host of root.querySelectorAll<HTMLElement>(
    "[data-continuation]",
  )) {
    // Update focused actions in place: their displayed chapter must match what a tap opens.
    if (host.contains(document.activeElement)) {
      const template = document.createElement("template");
      template.innerHTML = html;
      for (const kind of ["reading", "listening"]) {
        const selector = `[data-continuation-action="${kind}"]`;
        const current = host.querySelector<HTMLElement>(selector),
          next = template.content.querySelector<HTMLElement>(selector);
        if (current && next) {
          if (current.innerHTML !== next.innerHTML)
            current.innerHTML = next.innerHTML;
          for (const attr of [...current.attributes])
            if (!next.hasAttribute(attr.name))
              current.removeAttribute(attr.name);
          for (const attr of next.attributes)
            current.setAttribute(attr.name, attr.value);
        } else if (next)
          host.querySelector(".continuation-actions")?.append(next);
        else if (current) {
          if (current.contains(document.activeElement)) {
            current.removeAttribute("href");
            current.removeAttribute("data-resume-listening");
            current.setAttribute("aria-disabled", "true");
            current.textContent = L(
              "Saved position is no longer available.",
              "সংরক্ষিত অবস্থান আর পাওয়া যাচ্ছে না।",
            );
          } else current.remove();
        }
      }
      const warning = host.querySelector(".continuation-warning"),
        nextWarning = template.content.querySelector(".continuation-warning");
      if (warning && !warning.contains(document.activeElement))
        warning.replaceWith(...(nextWarning ? [nextWarning] : []));
      else if (!warning && nextWarning)
        host.querySelector(".continuation-card")?.append(nextWarning);
      // A blur performs the complete refresh, including removal of unavailable actions.
      continue;
    }
    if (host.dataset.markup !== html) {
      host.innerHTML = html;
      host.dataset.markup = html;
    }
  }
}
export function mountContinuations(
  root: HTMLElement,
  storage: Pick<Storage, "getItem">,
): () => void {
  const paint = () => paintContinuations(root, storage);
  const sync = (e: StorageEvent) => {
    if (e.key === null || e.key === LIBRARY_KEY || e.key === LISTENING_KEY)
      paint();
  };
  const blur = (e: FocusEvent) => {
    if ((e.target as Element).closest("[data-continuation]"))
      queueMicrotask(paint);
  };
  document.addEventListener("listening-position-changed", paint);
  document.addEventListener("reading-position-changed", paint);
  window.addEventListener("storage", sync);
  root.addEventListener("focusout", blur);
  return () => {
    document.removeEventListener("listening-position-changed", paint);
    document.removeEventListener("reading-position-changed", paint);
    window.removeEventListener("storage", sync);
    root.removeEventListener("focusout", blur);
  };
}
