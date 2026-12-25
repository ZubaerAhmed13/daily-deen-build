import { L, getLanguage, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import { splitBasmala, surahTitle } from "./names.ts";
import { star } from "./scene.ts";
import {
  partAt,
  PARTS,
  partName,
  partRange,
  partTotal,
  positionOf,
  revealed,
} from "./parts.ts";
import type { PartKind } from "./parts.ts";
import { searchCorpus } from "./search.ts";
import type { Corpus } from "./corpus.ts";
import type { LibraryState } from "./state.ts";
const href = (ref: string) => "#quran/" + ref.replace(":", "/");
export function savedMarkup(state: LibraryState): string {
  return `${state.bookmarks.length ? `<h3>Saved verses</h3><div class="saved-links">${state.bookmarks.map((ref) => `<a href="${href(ref)}">${ref}</a>`).join("")}</div>` : `<div class="empty-state">${icon("bookmark")}<p>${L("No saved verses yet.", "এখনও কোনো আয়াত সংরক্ষণ করা হয়নি।")}</p></div>`}`;
}
/** Where the reader was: the marked place first, then the newest surahs. */
export function lastRead(
  corpus: Corpus,
  state: LibraryState,
  recent: string[],
): string {
  const place = state.readingPlace;
  const cards = [...new Set([...(place ? [place] : []), ...recent])].map(
    (ref) => {
      const verse = corpus.byRef.get(ref)!;
      const surah = corpus.surahs[verse.surah - 1];
      const juz = partAt("juz", positionOf(verse.surah, verse.ayah));
      const mine = ref === place;
      return `<a class="last-card" href="${href(ref)}" aria-label="${mine ? L(`Continue reading · ${ref}`, `পড়া চালিয়ে যান · ${ref}`) : L(`Read on from ${surah.name} ${ref}`, `${esc(surahTitle(surah))} ${ref} থেকে পড়ুন`)}"><strong>${esc(surahTitle(surah))}</strong><span lang="ar" dir="rtl">${esc(surah.arabic)}</span><small>${mine ? `${icon("flag")} ${L("My place", "আমার স্থান")} · ` : ""}${L("Ayah", "আয়াত")} ${number(verse.ayah)} · ${partName("juz")} ${number(juz)}</small></a>`;
    },
  );
  return cards.length
    ? `<section class="last-read"><h2>${L("Last read", "সর্বশেষ পড়া")}</h2><div class="last-cards">${cards.join("")}</div></section>`
    : "";
}
const number = (value: number) =>
  value.toLocaleString(locale(), { useGrouping: false });
const TABS: (PartKind | "surah")[] = ["surah", ...PARTS];
export function quranHome(corpus: Corpus, state: LibraryState): string {
  return `<section class="quran-find"><label class="sr-only" for="quran-search">Search the Qur’an</label><div class="find-field">${icon("search")}<input id="quran-search" type="search" maxlength="200" placeholder="A word, surah name or 2:255" autocomplete="off"></div><p id="search-status" role="status" class="small"></p><div id="search-results"></div></section><div id="home-reading-place"></div><section class="card spaced" id="saved-verses"${state.bookmarks.length ? "" : " hidden"}>${savedMarkup(state)}</section><section class="surah-list"><h2 tabindex="-1" class="sr-only">All surahs</h2><div class="quran-tabs" role="tablist" aria-label="${L("Browse the Qur’an by", "কুরআন দেখুন")}">${TABS.map((kind, i) => `<button type="button" role="tab" id="tab-${kind}" aria-controls="quran-list" data-quran-tab="${kind}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${partName(kind)}</button>`).join("")}</div><div class="surah-grid" id="quran-list" role="tabpanel" aria-labelledby="tab-surah">${surahRows(corpus)}</div></section>`;
}
const row = (
  link: string,
  data: string,
  label: number,
  title: string,
  detail: string,
  arabic: string,
) =>
  `<a ${data} href="${link}" class="surah-link">${star(number(label))}<span><strong>${title}</strong><small>${detail}</small></span><span lang="ar" dir="rtl">${esc(arabic)}</span></a>`;
const surahRows = (corpus: Corpus) =>
  corpus.surahs
    .map((s) =>
      row(
        `#quran/${s.id}/1`,
        `data-surah="${s.id}"`,
        s.id,
        esc(surahTitle(s)),
        `${L(`${s.count} verses`, `${number(s.count)} আয়াত`)} · ${revealed(s.id)}`,
        s.arabic,
      ),
    )
    .join("");
function partRows(corpus: Corpus, kind: PartKind): string {
  return Array.from({ length: partTotal(kind) }, (_, i) => {
    const verse = corpus.verses[partRange(kind, i + 1)!.start];
    const words = splitBasmala(verse)[1].split(" ").slice(0, 3).join(" ");
    return row(
      `#quran/${kind}/${i + 1}`,
      `data-part="${kind}-${i + 1}"`,
      i + 1,
      `${partName(kind)} ${number(i + 1)}`,
      `${esc(surahTitle(corpus.surahs[verse.surah - 1]))} ${verse.ref}`,
      words,
    );
  }).join("");
}
const TAB_KEY = "quran-tab";
/** Surah, page, juz, hizb and ruku share one list; it stays as it was left. */
export function mountTabs(
  host: HTMLElement,
  corpus: Corpus,
  signal: AbortSignal,
) {
  const tabs = [
    ...host.querySelectorAll<HTMLButtonElement>("[data-quran-tab]"),
  ];
  const list = host.querySelector<HTMLElement>("#quran-list")!;
  const choose = (tab: HTMLButtonElement) => {
    if (tab.getAttribute("aria-selected") === "true") return;
    const kind = tab.dataset.quranTab as PartKind | "surah";
    for (const other of tabs) {
      other.setAttribute("aria-selected", String(other === tab));
      other.tabIndex = other === tab ? 0 : -1;
    }
    list.setAttribute("aria-labelledby", tab.id);
    list.innerHTML =
      kind === "surah" ? surahRows(corpus) : partRows(corpus, kind);
    try {
      sessionStorage.setItem(TAB_KEY, kind);
    } catch {
      /* The list opens at the surahs next time. */
    }
  };
  for (const [i, tab] of tabs.entries()) {
    tab.addEventListener("click", () => choose(tab), { signal });
    tab.addEventListener(
      "keydown",
      (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.focus();
        choose(next);
      },
      { signal },
    );
  }
  try {
    const last = tabs.find(
      (tab) => tab.dataset.quranTab === sessionStorage.getItem(TAB_KEY),
    );
    if (last) choose(last);
  } catch {
    /* Start with the surahs. */
  }
}
export function mountSearch(host: HTMLElement, corpus: Corpus): () => void {
  const input = host.querySelector<HTMLInputElement>("#quran-search")!,
    results = host.querySelector<HTMLElement>("#search-results")!,
    status = host.querySelector<HTMLElement>("#search-status")!;
  let timer: ReturnType<typeof setTimeout> | undefined,
    query = "",
    shown = 50;
  function paint() {
    const result = searchCorpus(corpus, query);
    const verses =
      shown === 50
        ? result.verses
        : Array.from(
            { length: Math.ceil(shown / 50) },
            (_, i) => searchCorpus(corpus, query, i * 50).verses,
          ).flat();
    status.textContent = query.trim()
      ? L(
          `${result.total} verse results${result.surahs.length ? ` · ${result.surahs.length} surah matches` : ""}. ${Math.min(verses.length, result.total)} shown.`,
          `${result.total}টি আয়াত পাওয়া গেছে${result.surahs.length ? ` · ${result.surahs.length}টি সূরা মিলে গেছে` : ""}। ${Math.min(verses.length, result.total)}টি দেখানো হচ্ছে।`,
        )
      : "";
    results.innerHTML = `${result.surahs.length ? `<div class="search-surahs">${result.surahs.map((s) => `<a href="#quran/${s.id}/1">${s.id}. ${esc(getLanguage() === "bn" ? (s.bengaliName ?? s.name) : s.name)}</a>`).join("")}</div>` : ""}${verses.map((v) => `<a class="search-result" data-search-result="${v.ref}" href="${href(v.ref)}" aria-label="Read ${v.ref}"><strong>${v.ref} · ${esc(getLanguage() === "bn" ? (corpus.surahs[v.surah - 1].bengaliName ?? corpus.surahs[v.surah - 1].name) : corpus.surahs[v.surah - 1].name)}</strong><p lang="ar" dir="rtl">${esc(v.arabic)}</p><p lang="${getLanguage()}">${esc(getLanguage() === "bn" ? (v.bengali ?? "") : v.english)}</p></a>`).join("")}${verses.length < result.total ? '<button class="button secondary spaced" id="more-search">Show more results</button>' : ""}`;
    results.querySelector("#more-search")?.addEventListener("click", () => {
      shown += 50;
      paint();
      results
        .querySelector<HTMLElement>(
          `[data-search-result="${verses.at(-1)?.ref}"]`,
        )
        ?.focus();
    });
  }
  const changed = () => {
    clearTimeout(timer);
    query = input.value;
    shown = 50;
    timer = setTimeout(paint, 100);
  };
  input.addEventListener("input", changed);
  return () => {
    clearTimeout(timer);
    input.removeEventListener("input", changed);
  };
}
