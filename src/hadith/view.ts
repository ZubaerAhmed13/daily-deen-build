import "./hadith.css";
import { L, getLanguage, locale } from "../core/language.ts";
import { appLink, shareText } from "../ui/share.ts";
import { esc, icon } from "../ui/shared.ts";
import {
  hadithLibraryView,
  mountHadithLibrary,
} from "../learning/hadith-library.ts";
import {
  BOOKS,
  detail,
  hadiths,
  inBook,
  manifest,
  offlineState,
  repeatsText,
  saveOffline,
  searchHadith,
  sounds,
  topicFamily,
  topics,
  type Hadith,
  type Language,
  type Topic,
} from "./data.ts";
import { banner, hadithScene, thumb } from "../pictures/index.ts";
import { isReturning } from "../ui/places.ts";
import { readSounds, say } from "../ui/say.ts";
import { COLLECTIONS } from "./collections.ts";
import { readSaved, toggleSaved } from "./saved.ts";

const PAGE = 20;
/** Everyday doors into the source's own topic tree: id, picture, plain name. */
const COMMON: [number, string, string, string][] = [
  [134, "prayer", "Prayer", "সালাত"],
  [133, "wudu", "Wudu & cleanliness", "ওজু ও পবিত্রতা"],
  [268, "dhikr", "Dua & remembrance", "দোয়া ও যিকির"],
  [266, "heart", "Good character", "উত্তম চরিত্র"],
  [267, "greeting", "Everyday manners", "প্রতিদিনের আদব"],
  [137, "ramadan", "Fasting", "রোজা"],
  [136, "charity", "Zakat & charity", "যাকাত ও দান"],
  [138, "kaaba", "Hajj & Umrah", "হজ ও উমরা"],
  [124, "home", "Marriage & family", "বিয়ে ও পরিবার"],
  [122, "market", "Buying & money", "কেনাবেচা ও লেনদেন"],
  [321, "forgiveness", "Repentance", "তাওবা"],
  [324, "paradise", "Paradise & Hell", "জান্নাত ও জাহান্নাম"],
];
const MAIN: [number, string, string][] = [
  [3, "What Muslims believe", "মুসলিমদের বিশ্বাস"],
  [4, "Worship and daily rulings", "ইবাদত ও দৈনন্দিন বিধান"],
  [5, "Virtues, character and manners", "ফযীলত, চরিত্র ও আদব"],
  [7, "Life of the Prophet ﷺ", "নবী ﷺ-এর জীবন"],
  [1, "The Qur’an", "কুরআন"],
  [6, "Inviting others to good", "মানুষকে কল্যাণের পথে ডাকা"],
  [2, "How hadith were preserved", "হাদিস সংরক্ষণ ও এর শাস্ত্র"],
];
/** Plain words for the source's technical headings inside the tree. */
const PLAIN: [number, string, string][] = [
  [121, "Acts of worship", "ইবাদত"],
  [59, "Belief in Allah", "আল্লাহর উপর ঈমান"],
  [63, "The Last Day", "শেষ দিবস"],
  [265, "Virtues", "ফযীলত"],
  [269, "Softening the heart", "হৃদয় কোমলকারী কথা"],
];
/** Where the reader came from, so Back and Next continue the same list. */
interface Trail {
  path: string;
  label: string;
  ids: number[];
  shown: number;
  query: string;
}
let trail: Trail | null = null;
/** The page outside the library that a hadith was opened from. */
let origin: { id: number; path: string } | null = null;

const number = (value: number) => value.toLocaleString(locale());
const howMany = (value: number) =>
  L(
    `${number(value)} ${value === 1 ? "hadith" : "hadiths"}`,
    `${number(value)}টি হাদিস`,
  );
const path = () => location.hash.replace(/^#/, "") || "hadith";
/** The source separates several collectors with " - ". */
const sourceLine = (hadith: Hadith) => hadith.reportedBy.replace(/ - /g, " · ");
/** Lists name the collections alone; the reader shows the source's wording. */
const collections = (hadith: Hadith) =>
  sourceLine(hadith)
    .replace(/Agreed upon/g, "Bukhari & Muslim")
    .replace(/মুত্তাফাকুন ‘আলাইহি \(বুখারী ও মুসলিম\)।?/g, "বুখারী ও মুসলিম")
    .replace(/Narrated by:? /g, "")
    // One entry spells out both imams' full names; a list needs only these.
    .replace(/^It was narrated by the two Im.*$/, "Bukhari & Muslim");
const gradeName = (hadith: Hadith) =>
  hadith.level === "s"
    ? L("Authentic", "সহিহ")
    : hadith.level === "h"
      ? L("Good", "হাসান")
      : L("See grading note", "মান দেখুন");

function setBack(href: string, label: string) {
  const crumb = document.querySelector<HTMLAnchorElement>(
    ".library-breadcrumb",
  );
  if (crumb) {
    crumb.href = href;
    crumb.innerHTML = `${icon("chevron-left")}<span>${esc(label)}</span>`;
    crumb.setAttribute(
      "aria-label",
      L(`Back to ${label}`, `${label}: ফিরে যান`),
    );
  }
  const bar = document.querySelector<HTMLAnchorElement>(".bar-title a");
  if (bar) {
    bar.href = href;
    bar.setAttribute("aria-label", L("Back to ", "ফিরুন: ") + label);
  }
}
function setTitle(title: string) {
  const heading = document.querySelector<HTMLElement>("#main h1");
  if (heading) heading.textContent = title;
}

function row(hadith: Hadith, own: Language): string {
  const language = hadith.only ?? own;
  return `<li><a class="hl-row" href="#hadith/${hadith.id}" data-hadith-id="${hadith.id}">
    ${thumb(hadithScene(hadith.id))}
    <span class="hl-row-text" lang="${language}">${esc(hadith.title)}</span>
    <span class="hl-row-meta"><span class="hl-grade" data-level="${hadith.level}">${gradeName(hadith)}</span><span lang="${language}">${esc(collections(hadith))}</span></span>
  </a></li>`;
}

/** A list that grows on request and remembers where the reader left it. */
function mountList(
  host: HTMLElement,
  found: Hadith[],
  label: string,
  signal: AbortSignal,
  query = "",
  empty = L(
    "No hadith found. Try another word, or one word less.",
    "কোনো হাদিস পাওয়া যায়নি। অন্য শব্দ বা কম শব্দ দিয়ে খুঁজুন।",
  ),
) {
  const language = getLanguage();
  const here = path();
  const returning =
    isReturning() &&
    trail?.path === here &&
    trail.query === query &&
    trail.shown > 0
      ? trail
      : null;
  let shown = returning?.shown ?? PAGE;
  host.innerHTML = found.length
    ? `<ul class="hl-list"></ul><button type="button" class="button secondary hl-more" hidden></button>`
    : `<p class="hl-empty">${empty}</p>`;
  if (!found.length) return;
  const list = host.querySelector("ul")!;
  const more = host.querySelector("button")!;
  const paint = (from: number) => {
    list.insertAdjacentHTML(
      "beforeend",
      found
        .slice(from, shown)
        .map((hadith) => row(hadith, language))
        .join(""),
    );
    const left = found.length - shown;
    more.hidden = left <= 0;
    more.textContent = L(
      `Show ${number(Math.min(PAGE, left))} more`,
      `আরও ${number(Math.min(PAGE, left))}টি দেখুন`,
    );
  };
  paint(0);
  more.addEventListener(
    "click",
    () => {
      const from = shown;
      shown += PAGE;
      paint(from);
      list.children[from]?.querySelector("a")?.focus({ preventScroll: true });
    },
    { signal },
  );
  list.addEventListener(
    "click",
    (event) => {
      if (!(event.target as Element).closest("a")) return;
      trail = {
        path: here,
        label,
        ids: found.map(({ id }) => id),
        shown,
        query,
      };
    },
    { signal },
  );
  if (returning) {
    trail = { ...returning, shown: 0 };
  }
}

function searchBox(label: string, value = ""): string {
  return `<div class="hl-search" role="search">
    <label class="sr-only" for="hadith-search">${label}</label>
    ${icon("search")}
    <input type="search" id="hadith-search" maxlength="120" autocomplete="off" enterkeyhint="search" placeholder="${label}" value="${esc(value)}">
  </div><p class="hl-count" id="hadith-count" role="status" aria-live="polite"></p>`;
}
/** Results replace the page's own content while there is something typed. */
function mountSearch(
  host: HTMLElement,
  signal: AbortSignal,
  options: {
    list: () => Promise<Hadith[]>;
    label: string;
    idle: (host: HTMLElement) => void;
  },
) {
  const input = host.querySelector<HTMLInputElement>("#hadith-search")!;
  const count = host.querySelector<HTMLElement>("#hadith-count")!;
  const results = host.querySelector<HTMLElement>("#hadith-results")!;
  const idle = host.querySelector<HTMLElement>("#hadith-idle");
  let turn = 0;
  const run = async () => {
    const mine = ++turn;
    const query = input.value.trim();
    if (idle) idle.hidden = Boolean(query);
    if (!query) {
      count.textContent = "";
      results.innerHTML = "";
      options.idle(results);
      return;
    }
    if (!results.childElementCount)
      results.innerHTML = `<p class="is-loading" role="status">${L("Searching…", "খোঁজা হচ্ছে…")}</p>`;
    try {
      const list = await options.list();
      if (mine !== turn || signal.aborted) return;
      const { exact, close } = searchHadith(list, query);
      count.textContent = !exact.length
        ? close.length
          ? L(
              "No exact match. These are the closest:",
              "হুবহু মেলেনি। সবচেয়ে কাছাকাছি হাদিস:",
            )
          : ""
        : close.length
          ? L(
              `${howMany(exact.length)} found, then the closest others`,
              `${howMany(exact.length)} পাওয়া গেছে, তারপর কাছাকাছি হাদিস`,
            )
          : L(
              `${howMany(exact.length)} found`,
              `${howMany(exact.length)} পাওয়া গেছে`,
            );
      mountList(results, [...exact, ...close], options.label, signal, query);
    } catch {
      if (mine === turn && !signal.aborted) unavailable(results, run, signal);
    }
  };
  let timer = 0;
  input.addEventListener(
    "input",
    () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => void run(), input.value ? 180 : 0);
    },
    { signal },
  );
  if (isReturning() && trail?.path === path() && trail.query && trail.shown)
    input.value = trail.query;
  void run();
}

function unavailable(
  host: HTMLElement,
  retry: () => unknown,
  signal: AbortSignal,
) {
  host.innerHTML = `<section class="card"><p role="alert">${L("This text isn’t on your device yet, and it couldn’t be downloaded. Check your connection and try again.", "এই লেখা এখনো আপনার ডিভাইসে নেই এবং ডাউনলোড করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।")}</p><button type="button" class="button secondary" data-hadith-retry>${L("Try again", "আবার চেষ্টা করুন")}</button></section>`;
  host
    .querySelector("[data-hadith-retry]")!
    .addEventListener("click", () => void retry(), { signal });
}

async function home(host: HTMLElement, signal: AbortSignal) {
  const language = getLanguage();
  const [all, { languages }] = await Promise.all([topics(), manifest()]);
  if (signal.aborted) return;
  const edition = languages[language];
  const count = (id: number) => all.find((topic) => topic.id === id)?.count;
  const saved = readSaved(localStorage);
  host.innerHTML = `
  ${searchBox(L("Search all hadiths", "সব হাদিসে খুঁজুন"))}
  <div id="hadith-results"></div>
  <div id="hadith-idle">
    <div class="hl-shortcuts">
      ${(
        [
          [
            "essentials",
            "book-open",
            L("Start here", "এখান থেকে শুরু করুন"),
            howMany(20),
          ],
          [
            "forty",
            "star",
            L("Forty of an-Nawawi", "নববীর চল্লিশ হাদিস"),
            howMany(42),
          ],
          [
            "qudsi",
            "sparkles",
            L("Hadith Qudsi", "হাদিসে কুদসি"),
            howMany(COLLECTIONS.qudsi.ids.length),
          ],
          ["saved", "bookmark", L("Saved", "সংরক্ষিত"), howMany(saved.length)],
        ] as const
      )
        .map(
          ([route, glyph, title, size]) =>
            `<a class="hl-shortcut" href="#hadith/${route}">${icon(glyph)}<span><strong>${title}</strong><small>${size}</small></span></a>`,
        )
        .join("")}
    </div>
    <h2 class="hl-heading">${L("Everyday topics", "প্রতিদিনের বিষয়")}</h2>
    <ul class="hl-tiles">${COMMON.filter(([id]) => count(id))
      .map(
        ([id, glyph, en, bn]) =>
          `<li><a href="#hadith/topic/${id}" class="hl-tile">${thumb(glyph)}<strong>${L(en, bn)}</strong><small>${howMany(count(id)!)}</small></a></li>`,
      )
      .join("")}</ul>
    <h2 class="hl-heading">${L("Browse everything", "সব বিষয়")}</h2>
    <ul class="hl-list hl-topics">${MAIN.filter(([id]) => count(id))
      .map(
        ([id, en, bn]) =>
          `<li><a class="hl-row hl-topic" href="#hadith/topic/${id}"><span class="hl-row-text">${L(en, bn)}</span><span class="hl-row-meta">${howMany(count(id)!)}</span></a></li>`,
      )
      .join(
        "",
      )}${language === "bn" ? `<li><a class="hl-row hl-topic" href="#hadith/english"><span class="hl-row-text">এখনো শুধু ইংরেজিতে</span><span class="hl-row-meta">${howMany(languages.en.count - edition.count)}</span></a></li>` : ""}</ul>
    <h2 class="hl-heading">${L("By book", "গ্রন্থ অনুযায়ী")}</h2>
    <ul class="hl-list hl-topics">${BOOKS.map(([id, en, bn]) => `<li><a class="hl-row hl-topic" href="#hadith/book/${id}"><span class="hl-row-text">${L(en, bn)}</span><span class="hl-row-meta"></span></a></li>`).join("")}</ul>
    <div class="card hl-offline" id="hadith-offline"></div>
  </div>`;
  mountSearch(host, signal, {
    list: () => hadiths(),
    label: L("Search", "অনুসন্ধান"),
    idle: () => {},
  });
  void mountOffline(
    host.querySelector<HTMLElement>("#hadith-offline")!,
    language,
    signal,
  );
}

async function mountOffline(
  host: HTMLElement,
  language: Language,
  signal: AbortSignal,
) {
  const { saved, total, bytes } = await offlineState(language);
  if (signal.aborted) return;
  const size = number(Math.round(bytes / 1_000_000));
  if (saved === total) {
    host.innerHTML = `<p class="hl-ready">${icon("check")} ${L("Saved for reading without internet", "ইন্টারনেট ছাড়া পড়ার জন্য সংরক্ষিত")}</p>`;
    return;
  }
  host.innerHTML = `<div><strong>${L("Read without internet", "ইন্টারনেট ছাড়া পড়ুন")}</strong><p class="small">${L(`${size} MB`, `${size} এমবি`)}</p></div>
    <button type="button" class="button secondary" id="save-hadith">${icon("download")} ${L("Save all", "সব সংরক্ষণ")}</button>
    <p class="small" role="status" id="save-hadith-status" hidden></p>`;
  const button = host.querySelector<HTMLButtonElement>("#save-hadith")!;
  const status = host.querySelector<HTMLElement>("#save-hadith-status")!;
  button.addEventListener(
    "click",
    async () => {
      button.disabled = true;
      status.hidden = false;
      status.textContent = L("Saving…", "সংরক্ষণ হচ্ছে…");
      try {
        await saveOffline(
          language,
          (done, all) => {
            const percent = number(Math.round((done / all) * 100));
            button.textContent = percent + "%";
          },
          signal,
        );
        if (!signal.aborted) void mountOffline(host, language, signal);
      } catch {
        if (signal.aborted) return;
        button.disabled = false;
        button.textContent = L("Try again", "আবার চেষ্টা করুন");
        status.textContent = L(
          "Not everything could be saved. Check your connection and free space, then try again.",
          "সব সংরক্ষণ করা যায়নি। ইন্টারনেট ও খালি জায়গা দেখে আবার চেষ্টা করুন।",
        );
      }
    },
    { signal },
  );
}

function plainName(topic: Topic): string {
  const named =
    COMMON.find(([id]) => id === topic.id)?.slice(2) ??
    [...MAIN, ...PLAIN].find(([id]) => id === topic.id)?.slice(1);
  return named ? L(named[0] as string, named[1] as string) : topic.title;
}
async function topicPage(host: HTMLElement, id: number, signal: AbortSignal) {
  const [all, list] = await Promise.all([topics(), hadiths()]);
  if (signal.aborted) return;
  const topic = all.find((item) => item.id === id);
  if (!topic) return missing(host);
  const parent = all.find((item) => item.id === topic.parent);
  const name = plainName(topic);
  setTitle(name);
  const everyday = COMMON.some(([common]) => common === id);
  setBack(
    parent && !everyday ? "#hadith/topic/" + parent.id : "#hadith",
    parent && !everyday ? plainName(parent) : L("Hadith", "হাদিস"),
  );
  const family = topicFamily(all, id);
  const mine = list.filter((hadith) =>
    hadith.topics.some((own) => family.has(own)),
  );
  const parts = all
    .filter((item) => item.parent === id && item.count)
    .sort((a, b) => b.count - a.count);
  const first = parts.length > 7 ? 5 : parts.length;
  host.innerHTML = `${
    parts.length
      ? `<nav class="hl-chips" aria-label="${L("Narrow this topic", "বিষয় আরও নির্দিষ্ট করুন")}">${parts
          .map(
            (item, index) =>
              `<a href="#hadith/topic/${item.id}"${index >= first ? " hidden" : ""}>${esc(plainName(item))} <small>${number(item.count)}</small></a>`,
          )
          .join(
            "",
          )}${parts.length > first ? `<button type="button" data-more-topics>${L(`${number(parts.length - first)} more`, `আরও ${number(parts.length - first)}টি`)}</button>` : ""}</nav>`
      : ""
  }
  ${searchBox(L("Search in this topic", "এই বিষয়ে খুঁজুন"))}
  <div id="hadith-results"></div>`;
  host.querySelector("[data-more-topics]")?.addEventListener(
    "click",
    (event) => {
      (event.currentTarget as Element).remove();
      const hidden = host.querySelectorAll<HTMLElement>(".hl-chips a[hidden]");
      hidden.forEach((link) => (link.hidden = false));
      hidden[0]?.focus();
    },
    { signal },
  );
  mountSearch(host, signal, {
    list: async () => mine,
    label: name,
    idle: (results) => {
      host.querySelector("#hadith-count")!.textContent = howMany(mine.length);
      mountList(results, mine, name, signal);
    },
  });
}

/** A Bangla reader also sees what is so far only in English. */
async function everyHadith(): Promise<Hadith[]> {
  const list = await hadiths();
  if (getLanguage() === "en") return list;
  const here = new Set(list.map(({ id }) => id));
  const rest = (await hadiths("en")).filter(({ id }) => !here.has(id));
  return [
    ...list,
    ...rest.map((hadith) => ({ ...hadith, only: "en" as const })),
  ];
}
async function collectionPage(
  host: HTMLElement,
  key: string,
  signal: AbortSignal,
) {
  const all = await everyHadith();
  if (signal.aborted) return;
  const set = COLLECTIONS[key];
  const title = set
    ? L(...set.title)
    : L("Only in English so far", "এখনো শুধু ইংরেজিতে");
  setTitle(title);
  const found = set
    ? set.ids.flatMap((id) => all.find((hadith) => hadith.id === id) ?? [])
    : all.filter(({ only }) => only);
  mountList(host, found, title, signal);
}

async function bookPage(host: HTMLElement, id: string, signal: AbortSignal) {
  const book = BOOKS.find(([key]) => key === id);
  if (!book) return missing(host);
  const name = L(book[1], book[2]);
  setTitle(name);
  setBack("#hadith", L("Hadith", "হাদিস"));
  const list = inBook(await everyHadith(), id);
  if (signal.aborted) return;
  host.innerHTML = `${searchBox(L("Search in this book", "এই গ্রন্থে খুঁজুন"))}
  <div id="hadith-results"></div>`;
  mountSearch(host, signal, {
    list: async () => list,
    label: name,
    idle: (results) => {
      host.querySelector("#hadith-count")!.textContent = howMany(list.length);
      mountList(results, list, name, signal);
    },
  });
}
async function savedPage(host: HTMLElement, signal: AbortSignal) {
  setTitle(L("Saved hadiths", "সংরক্ষিত হাদিস"));
  const list = await everyHadith();
  if (signal.aborted) return;
  const saved = readSaved(localStorage);
  const found = saved
    .map((id) => list.find((hadith) => hadith.id === id))
    .filter((hadith) => hadith !== undefined);
  mountList(
    host,
    found,
    L("Saved", "সংরক্ষিত"),
    signal,
    "",
    L("Nothing saved yet.", "এখনো কিছু সংরক্ষণ করা হয়নি।"),
  );
}
function missing(host: HTMLElement) {
  host.innerHTML = `<section class="card"><p>${L("This page isn’t in the Hadith library.", "এই পাতা হাদিস লাইব্রেরিতে নেই।")}</p><a class="button secondary" href="#hadith">${L("Open Hadith", "হাদিস খুলুন")}</a></section>`;
}

const paragraphs = (text: string, language: Language) =>
  text
    .split(/\r?\n+/)
    .filter((line) => line.trim())
    .map((line) => `<p lang="${language}">${esc(line)}</p>`)
    .join("");

async function reader(host: HTMLElement, id: number, signal: AbortSignal) {
  let language: Language = getLanguage();
  let list = await hadiths(language);
  let hadith = list.find((item) => item.id === id);
  if (!hadith && language === "bn") {
    // Bangla is still being translated; English is better than a dead end.
    list = await hadiths((language = "en"));
    hadith = list.find((item) => item.id === id);
  }
  if (signal.aborted) return;
  if (!hadith) return missing(host);
  const [text, all, { languages }] = await Promise.all([
    detail(hadith, language),
    topics(),
    manifest(),
  ]);
  if (signal.aborted) return;
  const spoken =
    readSounds() === "off"
      ? null
      : await sounds(id, text.arabic).catch(() => null);
  if (signal.aborted) return;
  const inTrail = trail?.ids.includes(id) ? trail : null;
  const own = all.find((topic) => topic.id === hadith.topics[0]);
  if (inTrail) setBack("#" + inTrail.path, inTrail.label);
  else if (origin?.id === id) setBack("#" + origin.path, L("Back", "ফিরে যান"));
  else if (own) setBack("#hadith/topic/" + own.id, plainName(own));
  const ids =
    inTrail?.ids ??
    list
      .filter((item) => own && item.topics.includes(own.id))
      .map((item) => item.id);
  const at = ids.indexOf(id);
  const version = languages[language].version;
  const link = hadith.own
    ? appLink("hadith/" + id)
    : `https://hadeethenc.com/${language}/browse/hadith/${id}`;
  const ownTitle = !repeatsText(hadith.title, hadith.text);
  const saved = readSaved(localStorage).includes(id);
  setTitle(L("Hadith", "হাদিস"));
  host.innerHTML = `<article class="hl-reader">
    <div class="card hl-text">
      ${banner(hadithScene(id))}
      <div class="ayah-bar"><span class="hl-grade" data-level="${hadith.level}">${gradeName(hadith)}</span><div class="ayah-tools"><button type="button" data-hadith-save aria-pressed="${saved}">${icon("bookmark")}<span class="sr-only">${saved ? L("Saved", "সংরক্ষিত") : L("Save", "সংরক্ষণ")}</span></button><button type="button" data-hadith-share>${icon("share-2")}<span class="sr-only">${L("Share", "শেয়ার")}</span></button></div></div>
      <p class="hl-row-meta"><span lang="${language}">${esc(sourceLine(hadith))}</span>${hadith.own ? `<span class="hl-own">${L("Our translation", "আমাদের অনুবাদ")}</span>` : ""}</p>
      ${language !== getLanguage() ? `<p class="guide-note">${L("Shown in English.", "এই হাদিসের বাংলা অনুবাদ এখনো প্রকাশিত হয়নি, তাই ইংরেজিতে দেখানো হচ্ছে।")}</p>` : ""}
      <h2 class="${ownTitle ? "" : "sr-only"}" lang="${language}">${esc(hadith.title)}</h2>
      <div class="hl-translation">${paragraphs(hadith.text, language)}</div>
      ${spoken ? spoken.map(([arabic, latin]) => `<div class="hl-line"><p class="hl-arabic" lang="ar" dir="rtl">${esc(arabic.trim())}</p>${say(latin)}</div>`).join("") : `<p class="hl-arabic" lang="ar" dir="rtl">${esc(text.arabic)}</p>`}
      <p class="small" role="status" id="hadith-action-status"></p>
    </div>
    ${text.explanation ? `<section class="card hl-explain"><h3>${hadith.own ? L("Good to know", "জেনে রাখুন") : L("What it means", "এর অর্থ কী")}</h3>${paragraphs(text.explanation, language)}</section>` : ""}
    ${text.lessons.length ? `<section class="card hl-explain"><h3>${L("What we learn", "আমরা যা শিখি")}</h3><ul lang="${language}">${text.lessons.map((lesson) => `<li>${esc(lesson)}</li>`).join("")}</ul></section>` : ""}
    <nav class="hl-chips" aria-label="${L("Topics", "বিষয়")}">${hadith.topics
      .map((topic) => all.find((item) => item.id === topic))
      .filter((topic) => topic?.count)
      .map(
        (topic) =>
          `<a href="#hadith/topic/${topic!.id}">${esc(plainName(topic!))}</a>`,
      )
      .join("")}</nav>
    <nav class="hl-turn" aria-label="${L("More from this list", "এই তালিকার আরও হাদিস")}">
      ${at > 0 ? `<a class="button secondary" data-turn href="#hadith/${ids[at - 1]}">${icon("chevron-left")}${L("Previous", "আগেরটি")}</a>` : "<span></span>"}
      <span class="small">${L(`${number(at + 1)} of ${number(ids.length)}`, `${number(ids.length)}টির ${number(at + 1)} নম্বর`)}</span>
      ${at < ids.length - 1 ? `<a class="button secondary" data-turn href="#hadith/${ids[at + 1]}">${L("Next", "পরেরটি")}${icon("chevron-right")}</a>` : "<span></span>"}
    </nav>
  </article>`;
  const status = host.querySelector<HTMLElement>("#hadith-action-status")!;
  const button = host.querySelector<HTMLElement>("[data-hadith-save]")!;
  button.addEventListener(
    "click",
    () => {
      try {
        const now = toggleSaved(localStorage, id);
        button.setAttribute("aria-pressed", String(now));
        button.querySelector("span")!.textContent = now
          ? L("Saved", "সংরক্ষিত")
          : L("Save", "সংরক্ষণ");
        status.textContent = "";
      } catch {
        status.textContent = L(
          "Could not save on this device.",
          "এই ডিভাইসে সংরক্ষণ করা যায়নি।",
        );
      }
    },
    { signal },
  );
  host.querySelector("[data-hadith-share]")!.addEventListener(
    "click",
    async () => {
      const shared = `${hadith.text}\n\n${sourceLine(hadith)} · ${hadith.grade}\n${hadith.own ? "" : `HadeethEnc.com v${version}\n`}${link}`;
      status.textContent = await shareText(shared);
    },
    { signal },
  );
  // Turning a page replaces it, so Back returns to the list in one step.
  host.querySelectorAll<HTMLAnchorElement>("[data-turn]").forEach((turn) =>
    turn.addEventListener(
      "click",
      (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        location.replace(turn.href);
      },
      { signal },
    ),
  );
}

export function mountHadith(
  host: HTMLElement,
  signal: AbortSignal,
  from = "",
): void {
  const [, section, item] = path().split("/");
  if (from === "hadith/essentials" || !/^(hadith|$)/.test(from))
    origin = { id: Number(section), path: from };
  const open = async () => {
    try {
      if (!section) await home(host, signal);
      else if (section === "essentials") {
        setTitle(L("Essential Hadith", "প্রয়োজনীয় হাদিস"));
        host.innerHTML = hadithLibraryView();
        const unmount = mountHadithLibrary(host);
        signal.addEventListener("abort", unmount, { once: true });
      } else if (section === "saved") await savedPage(host, signal);
      else if (COLLECTIONS[section] || section === "english")
        await collectionPage(host, section, signal);
      else if (section === "topic") await topicPage(host, Number(item), signal);
      else if (section === "book") await bookPage(host, item, signal);
      else if (/^\d+$/.test(section))
        await reader(host, Number(section), signal);
      else missing(host);
    } catch {
      if (!signal.aborted) unavailable(host, open, signal);
    }
  };
  void open();
}
