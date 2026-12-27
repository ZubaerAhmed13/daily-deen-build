import "./ask.css";
import { DUA_RECORDINGS } from "../audio/recordings.ts";
import { L, getLanguage } from "../core/language.ts";
import { place } from "../core/place.ts";
import { categoryGrid, searchCategories } from "../library/categories.ts";
import { banner, thumb } from "../pictures/index.ts";
import { say, sayArabic } from "../ui/say.ts";
import { esc, icon } from "../ui/shared.ts";
import { speakButton } from "../ui/speak.ts";
import { GUIDES } from "./guides.ts";
import { findGuides, guideById } from "./match.ts";
import { GROUPS } from "./types.ts";
import type { Group, Guide, Two } from "./types.ts";

const PHONE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>';
/** The last question, so that going back finds the page as it was left. */
let asked = "";

const EXAMPLES = ["visit-grave", "long-trip", "someone-ill", "very-sad"];
const LINKS: Record<string, [string, Two]> = {
  guide: ["book-heart", ["Learn to pray", "সালাত শিখুন"]],
  "guide/janazah": ["hand-heart", ["The funeral prayer", "জানাজার সালাত"]],
  "guide/ill": ["house", ["Praying when ill", "অসুস্থ হলে সালাত"]],
  "guide/tayammum": ["droplets", ["Tayammum", "তায়াম্মুম"]],
  "guide/wudu": ["droplets", ["Wudu, step by step", "ওজু, ধাপে ধাপে"]],
  "guide/words": ["book-open", ["The words of the prayer", "সালাতের পড়া"]],
  "guide/mistakes": ["check", ["Mistakes in prayer", "সালাতে ভুল"]],
  "guide/breaks": ["droplets", ["What breaks wudu", "ওজু ভাঙার কারণ"]],
  "guide/missed": ["clock", ["Missed prayers", "কাজা সালাত"]],
  "guide/ghusl": ["droplets", ["Ghusl, step by step", "গোসল, ধাপে ধাপে"]],
  "guide/jamaah": ["users-round", ["Praying together", "জামাতে সালাত"]],
  "guide/friday": ["calendar-days", ["Friday prayer", "জুমার সালাত"]],
  "guide/extra": ["star", ["Voluntary prayers", "নফল সালাত"]],
  "guide/eid": ["star", ["The Eid prayer", "ঈদের সালাত"]],
  "guide/travel": ["map-pin", ["Prayer on a journey", "সফরে সালাত"]],
  goals: ["target", ["My goals", "আমার লক্ষ্য"]],
  adhkar: ["sun", ["Daily adhkar", "প্রতিদিনের যিকির"]],
  "adhkar/morning": ["sun", ["Morning adhkar", "সকালের যিকির"]],
  "adhkar/sleep": ["moon-star", ["Adhkar before sleep", "ঘুমের যিকির"]],
  "settings/reminders": ["bell", ["Reminders", "স্মরণিকা"]],
  "settings/location": ["map-pin", ["My location", "আমার অবস্থান"]],
  timetable: ["clock", ["Prayer times", "সালাতের সময়"]],
  qibla: ["compass", ["Qibla", "কিবলা"]],
  quran: ["book-open", ["Qur’an", "কুরআন"]],
  "quran/18": ["book-open", ["Surah Al-Kahf", "সূরা কাহফ"]],
  alifba: ["languages", ["Arabic letters", "আরবি বর্ণ"]],
  ramadan: ["moon-star", ["Ramadan calendar", "রমজানের ক্যালেন্ডার"]],
  zakat: ["wallet", ["Zakat calculator", "যাকাত ক্যালকুলেটর"]],
  days: ["calendar-days", ["Special days", "বিশেষ দিন"]],
  "days/friday": ["calendar-days", ["About Friday", "জুমার দিন"]],
  "days/fitr": ["calendar-days", ["Eid al-Fitr", "ঈদুল ফিতর"]],
  "days/adha": ["calendar-days", ["Eid al-Adha", "ঈদুল আযহা"]],
  "days/arafah": ["calendar-days", ["Day of Arafah", "আরাফার দিন"]],
  "days/tennights": ["calendar-days", ["Last ten nights", "শেষ দশ রাত"]],
  names: ["star", ["Names of Allah", "আল্লাহর নাম"]],
  halal: ["scan-barcode", ["Halal check", "হালাল যাচাই"]],
  imam: ["users-round", ["Imam guidance", "দ্বীনি নির্দেশনা"]],
};

const row = (guide: Guide) =>
  `<a class="ask-row" href="#ask/${guide.id}">${thumb(guide.picture)}<span>${esc(L(...guide.title))}</span>${icon("chevron-right")}</a>`;
const field = (value = "") =>
  `<form class="ask-field" role="search"><label class="sr-only" for="ask-input">${L("What do you need help with?", "কোন বিষয়ে সাহায্য দরকার?")}</label>${icon("search")}<input id="ask-input" type="search" enterkeyhint="search" maxlength="160" autocomplete="off" value="${esc(value)}" placeholder="${L("What do you need help with?", "কোন বিষয়ে সাহায্য দরকার?")}"><button type="button" class="text-button" data-clear${value ? "" : " hidden"}>${L("Clear", "মুছুন")}</button></form>`;

function start(): string {
  const tile = (id: Group) =>
    `<a class="ask-tile" href="#ask/about-${id}">${thumb(GROUPS[id].picture)}<span>${esc(L(...GROUPS[id].title))}</span></a>`;
  return `<div class="ask-examples" aria-label="${L("Examples", "উদাহরণ")}" role="group">${EXAMPLES.map(
    (id) =>
      `<a class="button secondary compact" href="#ask/${id}">${esc(L(...guideById(id)!.title))}</a>`,
  ).join("")}</div>
  <h2>${L("Or choose a subject", "অথবা বিষয় বেছে নিন")}</h2>
  <div class="ask-tiles">${(Object.keys(GROUPS) as Group[]).map(tile).join("")}</div>`;
}
/** Answers and tools for a question; also used by the search on More. */
export function answers(question: string): { html: string; found: number } {
  const { sure, matches } = findGuides(question);
  return {
    found: matches.length,
    html: matches.length
      ? `<h2>${sure ? L("This can help", "এটি সাহায্য করতে পারে") : L("Do you mean one of these?", "এর কোনোটি কি বলতে চান?")}</h2><div class="ask-list card">${matches.map(({ guide }) => row(guide)).join("")}</div>`
      : "",
  };
}
function results(question: string): string {
  const { html } = answers(question);
  const tools = searchCategories(question).length ? categoryGrid(question) : "";
  return (
    html +
    (tools ? `<h2>${L("In the app", "অ্যাপে")}</h2>${tools}` : "") +
    (html || tools
      ? ""
      : `<section class="card ask-none"><h2>${L("I have no checked answer for this yet", "এর যাচাই করা উত্তর এখনো নেই")}</h2><p>${L("Try other words, or ask an imam.", "অন্য শব্দে লিখুন, অথবা ইমামকে জিজ্ঞাসা করুন।")}</p><a class="button secondary" href="#ask/imam-question">${L("How to ask an imam", "ইমামকে যেভাবে জিজ্ঞাসা করবেন")}</a></section>${start()}`)
  );
}

function home(host: HTMLElement, signal: AbortSignal): void {
  host.innerHTML = `${field(asked)}<div id="ask-results">${asked ? results(asked) : start()}</div><p class="sr-only" role="status" id="ask-status"></p>`;
  const input = host.querySelector<HTMLInputElement>("#ask-input")!;
  const clear = host.querySelector<HTMLButtonElement>("[data-clear]")!;
  const list = host.querySelector<HTMLElement>("#ask-results")!;
  const show = () => {
    asked = input.value.trim();
    clear.hidden = !input.value;
    list.innerHTML = asked ? results(asked) : start();
    host.querySelector("#ask-status")!.textContent = asked
      ? L(
          `${list.querySelectorAll(".ask-row").length} answers`,
          `${list.querySelectorAll(".ask-row").length}টি উত্তর`,
        )
      : "";
  };
  input.addEventListener("input", show, { signal });
  clear.addEventListener(
    "click",
    () => {
      input.value = "";
      show();
      input.focus();
    },
    { signal },
  );
  host.querySelector("form")!.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      // One clear answer opens at once; otherwise the list is there to read.
      const { sure, matches } = findGuides(input.value);
      const [first, second] = matches;
      if (sure && (!second || first.score > second.score * 1.35))
        location.hash = "ask/" + first.guide.id;
      else input.blur();
    },
    { signal },
  );
}

function subject(host: HTMLElement, group: Group): void {
  heading(L(...GROUPS[group].title));
  host.innerHTML = `<div class="ask-list card">${GUIDES.filter(
    (guide) => guide.group === group,
  )
    .map(row)
    .join("")}</nav>`;
}
const heading = (text: string) => {
  const title = document.querySelector("#main h1");
  if (title) title.textContent = text;
};

/** People to call, where they are known; elsewhere the way to find them. */
function helplines(kind: "crisis" | "violence"): string {
  const zone =
    place.location?.timeZone ??
    Intl.DateTimeFormat().resolvedOptions().timeZone;
  const lines: Record<string, Record<typeof kind, [string, string][]>> = {
    "Europe/Berlin": {
      crisis: [
        ["TelefonSeelsorge", "0800 1110111"],
        [
          L("Muslim helpline (MuTeS)", "মুসলিম হেল্পলাইন (MuTeS)"),
          "030 443509821",
        ],
        [L("Emergency", "জরুরি"), "112"],
      ],
      violence: [
        [L("Violence against women", "নারী নির্যাতন"), "116 016"],
        [L("Violence against men", "পুরুষ নির্যাতন"), "0800 1239900"],
        [L("Police", "পুলিশ"), "110"],
      ],
    },
    "Asia/Dhaka": {
      crisis: [
        [
          L("Kaan Pete Roi, 3 pm – 3 am", "কান পেতে রই, বিকাল ৩টা – রাত ৩টা"),
          "09612 119911",
        ],
        [L("Emergency", "জরুরি"), "999"],
      ],
      violence: [
        [L("Violence against women", "নারী ও শিশু নির্যাতন"), "109"],
        [L("Emergency", "জরুরি"), "999"],
      ],
    },
  };
  const known = lines[zone]?.[kind];
  return `<section class="card ask-help" aria-label="${L("Help now", "এখনই সাহায্য")}"><h2>${L("Talk to someone now", "এখনই কথা বলুন")}</h2>${
    known
      ? known
          .map(
            ([name, number]) =>
              `<a class="button primary" href="tel:${number.replace(/ /g, "")}">${PHONE}<span>${esc(name)}</span><strong data-no-translate>${number}</strong></a>`,
          )
          .join("")
      : `<p>${L("In danger, call your local emergency number.", "বিপদে স্থানীয় জরুরি নম্বরে ফোন করুন।")}</p><a class="button primary" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">${PHONE}<span>${L("Find a helpline in my country", "আমার দেশের হেল্পলাইন খুঁজুন")}</span></a>`
  }</section>`;
}
const NOTES: Record<string, Two> = {
  imam: [
    "The details matter here. Ask an imam or scholar you trust.",
    "এখানে খুঁটিনাটি গুরুত্বপূর্ণ। বিশ্বস্ত ইমাম বা আলেমকে জিজ্ঞাসা করুন।",
  ],
  doctor: ["This does not replace a doctor.", "এটি ডাক্তারের বিকল্প নয়।"],
  law: [
    "Rules differ by country. Ask a notary or lawyer.",
    "নিয়ম দেশভেদে ভিন্ন। নোটারি বা আইনজীবীকে জিজ্ঞাসা করুন।",
  ],
};

function answer(host: HTMLElement, guide: Guide, signal: AbortSignal): void {
  heading(L(...guide.title));
  const lines = (items: Two[] | undefined, glyph: string) =>
    (items ?? [])
      .map((item) => `<li>${icon(glyph)}<span>${esc(L(...item))}</span></li>`)
      .join("");
  const card = (title: string, body: string, more = "") =>
    body
      ? `<section class="card ask-card${more}"><h2>${title}</h2>${body}</section>`
      : "";
  const list = (body: string) => (body ? `<ul>${body}</ul>` : "");
  const danger = guide.help === "crisis" || guide.help === "violence";
  const note = NOTES[guide.help ?? ""];
  host.innerHTML = `${danger ? "" : banner(guide.picture)}
  <div class="ask-first">${(guide.first ?? []).map((item) => `<p>${esc(L(...item))}</p>`).join("")}</div>
  ${danger ? helplines(guide.help as "crisis") : ""}
  ${guide.say ? `<section class="ask-say"><h2>${L("What to say", "যা পড়বেন")}</h2><div id="ask-duas" class="is-loading"><p role="status">${L("Opening…", "খোলা হচ্ছে…")}</p></div></section>` : ""}
  ${card(L("What to do", "যা করবেন"), list(lines(guide.do, "check") + lines(guide.avoid, "x")))}
  ${card(L("Afterwards", "পরে"), list(lines(guide.after, "arrow-right")))}
  ${guide.note || note ? card(L("Good to know", "জেনে রাখুন"), [...(guide.note ?? []), ...(note ? [note] : [])].map((item) => `<p>${esc(L(...item))}</p>`).join(""), " ask-note") : ""}
  ${guide.read?.length ? `<details class="card ask-read"><summary>${icon("scroll-text")}<span>${L("Qur’an and hadith on this", "এ বিষয়ে কুরআন ও হাদিস")}</span></summary><div></div></details>` : ""}
  <section class="ask-next"><h2>${L("Continue", "আরও দেখুন")}</h2><div>${(
    guide.next ?? []
  )
    .map(guideById)
    .filter((item) => item !== undefined)
    .map(
      (item) =>
        `<a class="button secondary" href="#ask/${item.id}">${esc(L(...item.title))}</a>`,
    )
    .join("")}${(guide.links ?? [])
    .filter((route) => LINKS[route])
    .filter(
      (route) => route !== "halal" || searchCategories("halal").length > 0,
    )
    .map((route) => {
      const [glyph, title] = LINKS[route];
      return `<a class="button secondary" href="#${route}">${icon(glyph)}${esc(L(...title))}</a>`;
    })
    .join(
      "",
    )}<a class="button primary" href="#ask" data-again>${icon("search")}${L("Ask something else", "অন্য কিছু জিজ্ঞাসা করুন")}</a></div></section>`;
  host
    .querySelector("[data-again]")!
    .addEventListener("click", () => (asked = ""), { signal });
  if (guide.say) void duas(host.querySelector("#ask-duas")!, guide.say, signal);
  const read = host.querySelector<HTMLDetailsElement>(".ask-read");
  read?.addEventListener(
    "toggle",
    () => {
      if (read.open && !read.querySelector("a"))
        void sources(read.querySelector("div")!, guide.read!, signal);
    },
    { signal },
  );
}

/** The first dua is open, the others one tap away. */
async function duas(
  host: HTMLElement,
  ids: string[],
  signal: AbortSignal,
): Promise<void> {
  const [{ SUNNAH_DUAS }, { DUAS }, pictures] = await Promise.all([
    import("../library/sunnah-duas.ts"),
    import("../library/duas.ts"),
    import("../pictures/dua-pictures.ts"),
  ]);
  const verses = new Map<string, { arabic: string; meaning: string }>();
  if (ids.some((id) => id.startsWith("q:"))) {
    try {
      const [{ loadCorpus }, { findVerse }] = await Promise.all([
        import("../library/loader.ts"),
        import("../library/corpus.ts"),
      ]);
      const corpus = await loadCorpus(signal);
      for (const { refs } of DUAS)
        for (const ref of refs) {
          const verse = findVerse(corpus, ref);
          if (verse)
            verses.set(ref, {
              arabic: verse.arabic,
              // Without the marks of the translator's footnotes.
              meaning: (
                (getLanguage() === "bn" ? verse.bengali : verse.english) ??
                verse.english
              ).replace(/\s?\[[\d০-৯]+\]/g, ""),
            });
        }
    } catch {
      /* The duas of the Prophet ﷺ are still there. */
    }
  }
  if (signal.aborted) return;
  const entry = (
    id: string,
    title: string,
    picture: string,
    body: string,
    open: boolean,
  ) =>
    `<details class="ask-dua card" data-ask-dua="${id}"${open ? " open" : ""}><summary>${thumb(picture)}<strong>${esc(title)}</strong></summary><div>${body}</div></details>`;
  host.classList.remove("is-loading");
  host.innerHTML = ids
    .map((id, index) => {
      if (id.startsWith("q:")) {
        const dua = DUAS.find((item) => item.id === id.slice(2))!;
        const parts = dua.refs
          .map((ref) => verses.get(ref))
          .filter((verse) => verse !== undefined);
        if (!parts.length) return "";
        const [surah, ayah] = dua.refs[0].split(":");
        return entry(
          id,
          L(dua.title, dua.titleBn),
          pictures.QURAN_DUA_PICTURES[dua.id] ?? "dua",
          `${parts.map(({ arabic }) => `<p class="ask-arabic quran-arabic" lang="ar" dir="rtl">${esc(arabic)}</p>${sayArabic(arabic)}`).join("")}<p class="ask-meaning">${esc(parts.map(({ meaning }) => meaning).join(" "))}</p><div class="ask-tools"><button type="button" class="button secondary" data-listen="${dua.refs[0]}">${icon("play")}<span>${L("Listen", "শুনুন")}</span></button><a class="button secondary" href="#quran/${surah}/${ayah}">${icon("book-open")}${L("In the Qur’an", "কুরআনে")}</a></div>`,
          index === 0,
        );
      }
      const dua = SUNNAH_DUAS.find((item) => item.id === id)!;
      const title = L(dua.title, dua.titleBn);
      return entry(
        id,
        title,
        pictures.SUNNAH_PICTURES[id] ?? "dua",
        `<p class="ask-arabic" lang="ar" dir="rtl">${esc(dua.arabic)}</p>${say(dua.transliteration)}<p class="ask-meaning">${esc(L(dua.meaning, dua.meaningBn))}</p>${dua.note ? `<p class="small">${esc(L(dua.note, dua.noteBn ?? dua.note))}</p>` : ""}<div class="ask-tools">${speakButton(dua.arabic, DUA_RECORDINGS[id], title)}</div>`,
        index === 0,
      );
    })
    .join("");
}

/** The titles come from the hadith library once somebody wants to read on. */
async function sources(
  host: HTMLElement,
  read: (number | string)[],
  signal: AbortSignal,
): Promise<void> {
  const link = (href: string, text: string) =>
    `<a class="ask-row" href="${href}"><span>${esc(text)}</span>${icon("chevron-right")}</a>`;
  let titles = new Map<number, string>();
  try {
    const { hadiths } = await import("../hadith/data.ts");
    titles = new Map(
      (await hadiths(getLanguage())).map(({ id, title }) => [id, title]),
    );
  } catch {
    /* The links work without their titles. */
  }
  if (signal.aborted) return;
  host.innerHTML = read
    .map((item) =>
      typeof item === "number"
        ? link(
            `#hadith/${item}`,
            titles.get(item) ?? `${L("Hadith", "হাদিস")} ${item}`,
          )
        : link(
            `#quran/${item.replace(":", "/")}`,
            `${L("Qur’an", "কুরআন")} ${item}`,
          ),
    )
    .join("");
}

export function mountAsk(
  host: HTMLElement,
  section: string | undefined,
  signal: AbortSignal,
): void {
  const guide = section && guideById(section);
  const group = section?.replace(/^about-/, "") as Group | undefined;
  if (guide) answer(host, guide, signal);
  else if (section?.startsWith("about-") && GROUPS[group!])
    subject(host, group!);
  else home(host, signal);
}
