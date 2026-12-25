import { L, getLanguage, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import { say, sayArabic } from "../ui/say.ts";
import { speakButton } from "../ui/speak.ts";
import { DUA_RECORDINGS } from "../audio/recordings.ts";
import { thumb } from "../pictures/index.ts";
import { ADHKAR_PICTURES } from "../pictures/dua-pictures.ts";
import { ADHKAR } from "./adhkar-data.ts";
import type { AdhkarSet, Dhikr } from "./adhkar-data.ts";
import { countOf, doneIn, readAdhkar, setCount } from "./adhkar-state.ts";
import type { Corpus } from "../library/corpus.ts";

const SETS: [AdhkarSet, string, string][] = [
  ["morning", "Morning", "সকাল"],
  ["evening", "Evening", "সন্ধ্যা"],
  ["prayer", "After prayer", "সালাতের পর"],
  ["sleep", "Before sleep", "ঘুমের আগে"],
];
const number = (value: number) => value.toLocaleString(locale());
/** The set that fits the hour, by the clock alone. */
export function setForHour(hour: number): AdhkarSet {
  return hour >= 3 && hour < 13
    ? "morning"
    : hour >= 13 && hour < 21
      ? "evening"
      : "sleep";
}

function verseText(item: Dhikr, corpus: Corpus | null): string {
  const bangla = getLanguage() === "bn";
  return item
    .verses!.map((ref) => {
      const verse = corpus?.byRef.get(ref);
      return verse
        ? `<p class="ad-arabic" lang="ar" dir="rtl">${esc(verse.arabic)}</p>${sayArabic(verse.arabic)}<p class="ad-meaning" lang="${bangla ? "bn" : "en"}">${esc(bangla ? (verse.bengali ?? "") : verse.english)}</p>`
        : `<p><a href="#quran/${ref.replace(":", "/")}">${L("Read in the Qur’an", "কুরআনে পড়ুন")} ${ref}</a></p>`;
    })
    .join("");
}
function card(item: Dhikr, count: number, corpus: Corpus | null): string {
  const done = count >= item.count;
  const first = item.verses?.[0].split(":") ?? [];
  const listen = !item.verses
    ? speakButton(item.arabic!, DUA_RECORDINGS[item.id])
    : first[0] === "2"
      ? `<button type="button" class="button secondary" data-listen="${item.verses[0]}">${icon("play")}<span>${L("Listen", "শুনুন")}</span></button>`
      : `<button type="button" class="button secondary" data-listen-surah="${first[0]}" data-surah-title="${esc(item.title[0])}">${icon("play")}<span>${L("Listen", "শুনুন")}</span></button>`;
  return `<article class="card ad-card" data-dhikr="${item.id}" data-done="${done}">
    <header class="ad-head">${thumb(ADHKAR_PICTURES[item.id] ?? "dhikr")}<h2>${esc(L(...item.title))}</h2></header>
    ${item.verses ? verseText(item, corpus) : `<p class="ad-arabic" lang="ar" dir="rtl">${esc(item.arabic)}</p>${say(item.transliteration!)}<p class="ad-meaning">${esc(L(...item.meaning!))}</p>`}
    ${item.note ? `<p class="ad-note">${esc(L(...item.note))}</p>` : ""}
    <div class="ad-actions">
      <button type="button" class="button ${done ? "secondary" : "primary"} ad-count" data-count>${tally(item, count)}</button>
      ${listen}
      <button type="button" class="text-button" data-undo${count ? "" : " hidden"}>${L("Undo", "ফেরান")}</button>
    </div>
  </article>`;
}
const tally = (item: Dhikr, count: number) =>
  count >= item.count
    ? `${icon("check")} ${L("Done", "হয়েছে")}`
    : item.count === 1
      ? L("Mark as said", "পড়েছি")
      : `${number(count)} / ${number(item.count)}`;

export function mountAdhkar(
  host: HTMLElement,
  section: string | undefined,
  today: string,
  signal: AbortSignal,
): void {
  const set =
    SETS.find(([id]) => id === section)?.[0] ??
    setForHour(new Date().getHours());
  const items = ADHKAR[set];
  let corpus: Corpus | null = null;
  const state = () => readAdhkar(localStorage, today);
  host.innerHTML = `<nav class="ad-tabs" aria-label="${L("Adhkar sets", "যিকিরের তালিকা")}">${SETS.map(([id, en, bn]) => `<a href="#adhkar/${id}"${id === set ? ' aria-current="page"' : ""}>${L(en, bn)}</a>`).join("")}</nav>
  <div class="ad-progress"><progress max="${items.length}" value="0" aria-label="${L("Progress", "অগ্রগতি")}"></progress><p role="status" aria-live="polite"></p></div>
  <div class="ad-list"></div>`;
  const list = host.querySelector<HTMLElement>(".ad-list")!;
  const status = host.querySelector<HTMLElement>(".ad-progress p")!;
  const summary = () => {
    const done = doneIn(state(), set);
    host.querySelector("progress")!.value = done;
    status.textContent =
      done === items.length
        ? L(
            "All done. May Allah accept it.",
            "সব শেষ হয়েছে। আল্লাহ কবুল করুন।",
          )
        : L(
            `${number(done)} of ${number(items.length)} done`,
            `${number(items.length)}টির মধ্যে ${number(done)}টি হয়েছে`,
          );
  };
  const paint = () => {
    const now = state();
    list.innerHTML = items
      .map((item) => card(item, countOf(now, set, item.id), corpus))
      .join("");
    summary();
  };
  list.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "[data-count], [data-undo]",
      );
      if (!button) return;
      const article = button.closest<HTMLElement>("[data-dhikr]")!;
      const item = items.find(({ id }) => id === article.dataset.dhikr)!;
      const before = countOf(state(), set, item.id);
      const step = button.hasAttribute("data-undo") ? -1 : 1;
      if (step > 0 && before >= item.count) return;
      const count = Math.max(0, before + step);
      if (!setCount(localStorage, today, set, item.id, count))
        status.textContent = L(
          "Your count could not be saved on this device.",
          "আপনার গণনা এই ডিভাইসে সংরক্ষণ করা যায়নি।",
        );
      else summary();
      const done = count >= item.count;
      article.dataset.done = String(done);
      const main = article.querySelector<HTMLButtonElement>("[data-count]")!;
      main.innerHTML = tally(item, count);
      main.classList.toggle("primary", !done);
      main.classList.toggle("secondary", done);
      article.querySelector<HTMLElement>("[data-undo]")!.hidden = !count;
      if (step > 0 && done) {
        navigator.vibrate?.(20);
        const next = [
          ...list.querySelectorAll<HTMLElement>("[data-dhikr]"),
        ].find(
          (other) =>
            other.dataset.done === "false" &&
            article.compareDocumentPosition(other) &
              Node.DOCUMENT_POSITION_FOLLOWING,
        );
        next?.querySelector<HTMLElement>("[data-count]")?.focus({
          preventScroll: true,
        });
        next?.scrollIntoView({
          block: "start",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }
    },
    { signal },
  );
  paint();
  void import("../library/loader.ts")
    .then(({ loadCorpus }) => loadCorpus(signal))
    .then((loaded) => {
      if (signal.aborted) return;
      corpus = loaded;
      for (const article of list.querySelectorAll<HTMLElement>(
        "[data-dhikr]",
      )) {
        const item = items.find(({ id }) => id === article.dataset.dhikr)!;
        if (!item.verses) continue;
        const fresh = document.createElement("template");
        fresh.innerHTML = card(item, countOf(state(), set, item.id), corpus);
        article.replaceWith(fresh.content);
      }
    })
    .catch(() => {
      /* The link to each passage stays in its place. */
    });
}
