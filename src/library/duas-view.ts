import { say } from "../ui/say.ts";
import { speakButton } from "../ui/speak.ts";
import { DUA_RECORDINGS } from "../audio/recordings.ts";
import { banner, thumb } from "../pictures/index.ts";
import {
  QURAN_DUA_PICTURES,
  SUNNAH_PICTURES,
} from "../pictures/dua-pictures.ts";
import { DUAS, DUA_CATEGORIES } from "./duas.ts";
import { SUNNAH_DUAS } from "./sunnah-duas.ts";
import { verseMarkup } from "./view.ts";
import { esc, icon } from "../ui/shared.ts";
import { L, getLanguage } from "../core/language.ts";
import { findVerse } from "./corpus.ts";
import type { Corpus } from "./corpus.ts";
import type { LibraryState } from "./state.ts";
import type { Dua, DuaCategory } from "./duas.ts";
import type { SunnahDua } from "./sunnah-duas.ts";

export const DUA_PAGE_SIZE = 12;
export type DuaMatch =
  | { type: "quran"; entry: Dua }
  | { type: "sunnah"; entry: SunnahDua };

const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();

export function filterDuas(
  query: string,
  category: string,
  source: string,
  saved: boolean,
  quranSaved: readonly string[],
  sunnahSaved: readonly string[],
): DuaMatch[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const labelFor = (id: DuaCategory) =>
    DUA_CATEGORIES.find((item) => item.id === id);
  const quran: DuaMatch[] =
    source === "sunnah"
      ? []
      : DUAS.filter((d) => !category || d.category === category)
          .filter(
            (d) => !saved || d.refs.some((ref) => quranSaved.includes(ref)),
          )
          .filter((d) => {
            const c = labelFor(d.category);
            const text = normalize(
              [
                d.title,
                d.titleBn,
                c?.en,
                c?.bn,
                d.refs.join(" "),
                "quran qur'an",
              ].join(" "),
            );
            return terms.every((term) => text.includes(term));
          })
          .map((entry) => ({ type: "quran" as const, entry }));
  const sunnah: DuaMatch[] =
    source === "quran"
      ? []
      : SUNNAH_DUAS.filter((d) => !category || d.category === category)
          .filter((d) => !saved || sunnahSaved.includes(d.id))
          .filter((d) => {
            const c = labelFor(d.category);
            const text = normalize(
              [
                d.title,
                d.titleBn,
                d.meaning,
                d.meaningBn,
                d.transliteration,
                c?.en,
                c?.bn,
                d.source,
                "sunnah hadith",
              ].join(" "),
            );
            return terms.every((term) => text.includes(term));
          })
          .map((entry) => ({ type: "sunnah" as const, entry }));
  return [...quran, ...sunnah];
}

function topicName(category: DuaCategory) {
  const label = DUA_CATEGORIES.find((item) => item.id === category);
  return label ? L(label.en, label.bn) : category;
}

function quranCard(dua: Dua, corpus: Corpus): string {
  const text = dua.refs
    .map((ref) => {
      const verse = findVerse(corpus, ref);
      return verse
        ? verseMarkup(verse, { context: true })
        : '<p role="status">' +
            esc(L("Source verse unavailable.", "আয়াতটি পাওয়া যাচ্ছে না।")) +
            "</p>";
    })
    .join("");
  // The Listen button sits beside the card header, not inside it: a button
  // inside a <summary> is unreachable for many screen readers.
  return [
    '<div class="dua-entry-shell">',
    '<details class="dua-entry dua-entry-quran" data-dua="',
    esc(dua.id),
    '" data-dua-source="quran">',
    "<summary>",
    thumb(QURAN_DUA_PICTURES[dua.id] ?? "dua"),
    '<span class="dua-entry-heading">',
    '<span class="dua-entry-topic">',
    esc(topicName(dua.category)),
    "</span>",
    "<strong>",
    esc(L(dua.title, dua.titleBn)),
    "</strong>",
    '</span><span class="dua-entry-toggle" aria-hidden="true"></span></summary>',
    '<div class="dua-entry-body">',
    banner(QURAN_DUA_PICTURES[dua.id] ?? "dua"),
    text,
    "</div></details>",
    '<button type="button" class="dua-quick-play" data-listen-dua="',
    esc(dua.id),
    '" aria-label="',
    esc(L("Listen to ", "শুনুন: ") + L(dua.title, dua.titleBn)),
    '">',
    icon("play"),
    "</button></div>",
  ].join("");
}

function sunnahCard(dua: SunnahDua, saved: boolean, locked: boolean): string {
  return [
    '<details class="dua-entry dua-entry-sunnah" data-sunnah-dua="',
    esc(dua.id),
    '" data-dua-source="sunnah">',
    "<summary>",
    thumb(SUNNAH_PICTURES[dua.id] ?? "dua"),
    '<span class="dua-entry-heading">',
    '<span class="dua-entry-topic">',
    esc(topicName(dua.category)),
    "</span>",
    "<strong>",
    esc(L(dua.title, dua.titleBn)),
    "</strong>",
    '</span><span class="dua-entry-toggle" aria-hidden="true"></span></summary>',
    '<div class="dua-entry-body">',
    banner(SUNNAH_PICTURES[dua.id] ?? "dua"),
    `<div class="ayah-bar"><div class="ayah-tools">${speakButton(dua.arabic, DUA_RECORDINGS[dua.id], L(dua.title, dua.titleBn))}<button type="button" data-sunnah-save="${esc(dua.id)}" aria-pressed="${saved}"${locked ? " disabled" : ""}>${icon("bookmark")}<span class="sr-only">${saved ? L("Saved", "সংরক্ষিত") : L("Save dua", "দোয়া সংরক্ষণ")}</span></button><button type="button" data-share-dua="${esc(dua.id)}">${icon("share-2")}<span class="sr-only">${L("Share", "শেয়ার")}</span></button></div></div>`,
    '<p class="dua-sunnah-arabic" lang="ar" dir="rtl">',
    esc(dua.arabic),
    "</p>",
    say(dua.transliteration),
    '<div class="dua-sunnah-translation">',
    '<p lang="',
    getLanguage(),
    '">',
    esc(L(dua.meaning, dua.meaningBn)),
    "</p></div>",
    dua.note
      ? '<p class="dua-source-note">' +
        esc(L(dua.note, dua.noteBn ?? dua.note)) +
        "</p>"
      : "",
    `<a class="button secondary compact dua-hadith-link" href="#hadith/${dua.hadith}">${icon("scroll-text")}${L("Read the hadith", "হাদিসটি পড়ুন")}</a>`,
    "</div></details>",
  ].join("");
}

export function duasView(): string {
  const topics = DUA_CATEGORIES.map(
    (c) =>
      '<option value="' + esc(c.id) + '">' + esc(L(c.en, c.bn)) + "</option>",
  ).join("");
  const quick: [string, string, string][] = [
    ["", "All", "সব"],
    ["Daily", "Daily life", "দৈনন্দিন"],
    ["Family", "Family", "পরিবার"],
    ["Forgiveness", "Forgiveness", "ক্ষমা"],
    ["Protection", "Protection", "সুরক্ষা"],
    ["Patience", "Hard times", "কঠিন সময়"],
  ];
  return [
    '<section class="dua-hub" aria-labelledby="duas-title">',
    '<h2 id="duas-title" class="sr-only">',
    esc(L("Duas", "দোয়া")),
    "</h2>",
    '<div class="dua-search-wrap">',
    '<label class="sr-only" for="dua-search">',
    esc(L("Search duas", "দোয়া খুঁজুন")),
    "</label>",
    '<div class="dua-search-field">',
    icon("search"),
    '<input id="dua-search" type="search" maxlength="90" autocomplete="off" aria-controls="dua-list" placeholder="',
    esc(L("Patience, parents, sleep…", "ধৈর্য, বাবা-মা, ঘুম…")),
    '">',
    '<button type="button" id="dua-clear" class="text-button" hidden>',
    esc(L("Clear", "মুছুন")),
    "</button>",
    "</div>",
    "</div>",
    '<nav class="dua-quick-topics" aria-label="',
    esc(L("Popular dua topics", "জনপ্রিয় দোয়ার বিষয়")),
    '">',
    quick
      .map(
        ([id, en, bn]) =>
          '<button type="button" data-dua-quick="' +
          esc(id) +
          '" aria-pressed="' +
          (id === "") +
          '">' +
          esc(L(en, bn)) +
          "</button>",
      )
      .join(""),
    "</nav>",
    '<div class="dua-filters">',
    '<label for="dua-theme">',
    esc(L("Topic", "বিষয়")),
    '<select id="dua-theme"><option value="">',
    esc(L("All topics", "সব বিষয়")),
    "</option>",
    topics,
    "</select></label>",
    '<label for="dua-source">',
    esc(L("Source", "উৎস")),
    '<select id="dua-source"><option value="">',
    esc(L("All sources", "সব উৎস")),
    '</option><option value="quran">',
    esc(L("Qur’an only", "শুধু কুরআন")),
    '</option><option value="sunnah">',
    esc(L("Sunnah only", "শুধু সুন্নাহ")),
    "</option></select></label>",
    '<label class="check-label" for="dua-saved"><input id="dua-saved" type="checkbox"> ',
    esc(L("Saved only", "শুধু সংরক্ষিত")),
    "</label>",
    "</div>",
    '<p id="dua-storage-status" class="dua-storage-status" role="status"></p>',
    '<p id="dua-count" role="status" class="dua-count"></p>',
    '<div id="dua-list" class="dua-list"></div>',
    '<button type="button" class="button secondary dua-more" id="dua-more" hidden>',
    esc(L("Show more duas", "আরও দোয়া দেখুন")),
    "</button>",
    "</section>",
  ].join("");
}

export function paintDuas(
  host: HTMLElement,
  corpus: Corpus,
  state: LibraryState,
  sunnahSaved: readonly string[] = [],
  locked = false,
): void {
  const topic =
    host.querySelector<HTMLSelectElement>("#dua-theme")?.value ?? "";
  const source =
    host.querySelector<HTMLSelectElement>("#dua-source")?.value ?? "";
  const query =
    host.querySelector<HTMLInputElement>("#dua-search")?.value ?? "";
  const onlySaved =
    host.querySelector<HTMLInputElement>("#dua-saved")?.checked ?? false;
  const matches = filterDuas(
    query,
    topic,
    source,
    onlySaved,
    state.bookmarks,
    sunnahSaved,
  );
  const limit = Math.max(
    DUA_PAGE_SIZE,
    Number(host.dataset.duaLimit) || DUA_PAGE_SIZE,
  );
  const visible = matches.slice(0, limit);
  const count = host.querySelector<HTMLElement>("#dua-count");
  if (count)
    count.textContent = L(
      "Showing " + visible.length + " of " + matches.length + " duas",
      matches.length + "টির মধ্যে " + visible.length + "টি দোয়া",
    );
  const more = host.querySelector<HTMLButtonElement>("#dua-more");
  if (more) more.hidden = matches.length <= visible.length;
  const clear = host.querySelector<HTMLButtonElement>("#dua-clear");
  if (clear) clear.hidden = !query;
  for (const button of host.querySelectorAll<HTMLButtonElement>(
    "[data-dua-quick]",
  ))
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.duaQuick === topic),
    );
  const list = host.querySelector<HTMLElement>("#dua-list");
  if (!list) return;
  list.innerHTML = visible.length
    ? visible
        .map((match) =>
          match.type === "quran"
            ? quranCard(match.entry, corpus)
            : sunnahCard(
                match.entry,
                sunnahSaved.includes(match.entry.id),
                locked,
              ),
        )
        .join("")
    : '<section class="dua-empty"><h3>' +
      esc(L("No matching duas", "কোনো দোয়া পাওয়া যায়নি")) +
      "</h3><p>" +
      esc(
        L(
          "Try another topic, remove the search, or turn off Saved only.",
          "অন্য বিষয় বেছে নিন, অনুসন্ধান মুছুন বা শুধু সংরক্ষিত বন্ধ করুন।",
        ),
      ) +
      "</p></section>";
}
