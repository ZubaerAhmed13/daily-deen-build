import { createLibrarySession } from "../library/session.ts";
import { LIBRARY_KEY } from "../library/state.ts";
import { L } from "../core/language.ts";
import { HADITH, VERSES, DUAS_DAILY } from "../learning/content.ts";
import { NAMES } from "../learning/names-data.ts";
import { loadCorpus } from "../library/loader.ts";
import {
  bindAyahMore,
  paintReadingState,
  verseMarkup,
} from "../library/view.ts";
import { surahName } from "../library/surah-names.ts";
import type { Verse } from "../library/corpus.ts";
import { whenNear } from "./when-near.ts";
import { esc, icon } from "./shared.ts";
const WIDGET_KEY = "islamic-companion.widgets.v1";
const widgets = [
  ["verse", "Ayah of the day", "আজকের আয়াত"],
  ["hadith", "Hadith of the day", "আজকের হাদিস"],
  ["dua", "Dua of the day", "আজকের দোয়া"],
  ["name", "A beautiful name", "একটি সুন্দর নাম"],
  ["adhan", "Listen to the adhan", "আযান শুনুন"],
];
export function homeExtras(date: string): string {
  const card = ([id, en, bn]: string[]) =>
    `<section class="card daily-card" data-home-widget="${id}"><div class="section-head"><h3>${L(en, bn)}</h3><a class="button secondary compact" href="#${id === "verse" ? "quran" : id === "hadith" ? "hadith" : id === "dua" ? "duas" : id === "name" ? "names" : "calendar"}">${L("Open", "খুলুন")}</a></div><div id="daily-${id}"></div></section>`;
  return `<section class="home-widgets"><div class="daily-cards daily-featured" data-local-date="${date}">${card(widgets[0])}</div><details class="daily-more" id="daily-more"><summary><span>${L("More for today", "আজকের আরও কিছু")}</span><span class="daily-more-cue">${L("Dua · Hadith · Names · Adhan", "দোয়া · হাদিস · নাম · আযান")}</span></summary><div class="daily-cards daily-secondary">${widgets.slice(1).map(card).join("")}</div></details><button type="button" id="customize-home" class="text-button">${L("Choose cards", "কার্ড বেছে নিন")}</button><form id="widget-options" class="card" hidden><h3>${L("Choose your home cards", "হোমপেজের কার্ড বেছে নিন")}</h3>${widgets.map(([id, en, bn]) => `<label class="check-label"><input type="checkbox" data-widget-toggle="${id}" checked>${L(en, bn)}</label>`).join("")}<p id="widget-status" role="status" class="small"></p></form></section>`;
}
export function mountHomeExtras(
  host: HTMLElement,
  date: string,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const reading = createLibrarySession(storage);
  const controller = new AbortController();
  let stopTafsir = () => {},
    verses = new Map<string, Verse>();
  let disposed = false,
    visible: Record<string, boolean> = {};
  let refreshCards = () => {};
  try {
    const raw = localStorage.getItem(WIDGET_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object")
        for (const [id] of widgets)
          if (typeof saved[id] === "boolean") visible[id] = saved[id];
    }
  } catch {
    /* Defaults remain useful. */
  }
  function paint() {
    for (const [id] of widgets) {
      const show = visible[id] !== false;
      host.querySelector<HTMLElement>(`[data-home-widget=${id}]`)!.hidden =
        !show;
      host.querySelector<HTMLInputElement>(
        `[data-widget-toggle=${id}]`,
      )!.checked = show;
    }
    const more = host.querySelector<HTMLDetailsElement>("#daily-more");
    if (more)
      more.hidden = widgets.slice(1).every(([id]) => visible[id] === false);
    refreshCards();
  }
  host.querySelector("#customize-home")!.addEventListener(
    "click",
    () => {
      const form = host.querySelector<HTMLElement>("#widget-options")!;
      form.hidden = !form.hidden;
    },
    { signal: controller.signal },
  );
  host.querySelector("#widget-options")!.addEventListener(
    "change",
    (e) => {
      const input = e.target as HTMLInputElement;
      if (!input.dataset.widgetToggle) return;
      visible[input.dataset.widgetToggle] = input.checked;
      paint();
      try {
        localStorage.setItem(WIDGET_KEY, JSON.stringify(visible));
      } catch {
        host.querySelector("#widget-status")!.textContent = L(
          "Your choices work for this session but could not be saved.",
          "আপনার পছন্দ এই সেশনে কার্যকর থাকবে, তবে সংরক্ষণ করা যায়নি।",
        );
      }
    },
    { signal: controller.signal },
  );
  paint();
  const day = Math.floor(new Date(date + "T12:00Z").getTime() / 86400000),
    h = HADITH[day % HADITH.length],
    name = NAMES[day % NAMES.length];
  host.querySelector("#daily-hadith")!.innerHTML =
    `<span class="eyebrow">${esc(h.ref)}</span><h4>${L(h.en, h.bn)}</h4><p>${L(h.meaning, h.meaningBn)}</p><a class="button secondary compact" href="#hadith/${h.hadith}">${L("Read the full hadith", "পুরো হাদিস পড়ুন")}</a>`;
  host.querySelector("#daily-name")!.innerHTML =
    `<p class="daily-name-arabic" lang="ar" dir="rtl">${esc(name.name)}</p><strong data-no-translate>${esc(name.transliteration)}</strong><p>${esc(name.en.meaning)}</p>`;
  host.querySelector("#daily-adhan")!.innerHTML =
    `<button type="button" class="button secondary" data-play-adhan>${icon("play")}<span>${L("Play adhan", "আযান চালু করুন")}</span></button>`;
  bindAyahMore(host, controller.signal);
  host.addEventListener(
    "click",
    (event) => {
      const share = (event.target as Element).closest<HTMLElement>(
        "[data-share-verse]",
      );
      const verse = verses.get(share?.dataset.shareVerse ?? "");
      if (!share || !verse) return;
      void import("../library/share-verse.ts").then(
        async ({ shareVerse, answerOn }) => {
          const message = await shareVerse(verse);
          if (message) answerOn(share, message);
        },
      );
    },
    { signal: controller.signal },
  );
  // The pictures are drawn once the page itself is up.
  void Promise.all([
    import("../pictures/index.ts"),
    import("../pictures/dua-pictures.ts"),
    import("../library/duas.ts"),
  ]).then(([{ banner, hadithScene }, { QURAN_DUA_PICTURES }, { DUAS }]) => {
    if (disposed) return;
    const dua = DUAS_DAILY[day % DUAS_DAILY.length];
    for (const [id, scene] of [
      ["hadith", hadithScene(h.hadith)],
      [
        "dua",
        QURAN_DUA_PICTURES[
          DUAS.find(({ refs }) => refs[0] === dua)?.id ?? ""
        ] ?? "dua",
      ],
    ] as const)
      host
        .querySelector("#daily-" + id)!
        .insertAdjacentHTML("beforebegin", banner(scene));
  });
  const paintReading = () => paintReadingState(host, reading.read().state);
  host.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "button[data-bookmark],button[data-place]",
      );
      if (!button || !host.contains(button)) return;
      const ref = button.dataset.bookmark ?? button.dataset.place!;
      try {
        const snapshot = reading.change(
          button.dataset.bookmark
            ? { type: "bookmark", ref }
            : { type: "place", ref },
        );
        paintReading();
        document.dispatchEvent(new CustomEvent("reading-position-changed"));
        const status = host.querySelector("#daily-reading-status");
        if (status)
          status.textContent =
            snapshot.warning ??
            L("Reading preference saved.", "পড়ার পছন্দ সংরক্ষিত হয়েছে।");
      } catch (error) {
        const status = host.querySelector("#daily-reading-status");
        if (status) status.textContent = (error as Error).message;
      }
    },
    { signal: controller.signal },
  );
  const sync = (event: StorageEvent) => {
    if (event.key === LIBRARY_KEY || event.key === null) paintReading();
  };
  window.addEventListener("storage", sync, { signal: controller.signal });
  for (const id of ["verse", "dua"])
    host.querySelector("#daily-" + id)!.innerHTML =
      `<p class="small daily-loading is-loading">${L("Your daily reading will appear here.", "আপনার প্রতিদিনের পাঠ এখানে দেখা যাবে।")}</p>`;
  refreshCards = whenNear(
    ["verse", "dua"].map(
      (id) => host.querySelector<HTMLElement>(`[data-home-widget=${id}]`)!,
    ),
    controller.signal,
    () => {
      void Promise.all([
        loadCorpus(controller.signal),
        import("../library/tafsir.ts"),
      ])
        .then(([corpus, { mountTafsir, tafsirMarkup }]) => {
          if (disposed) return;
          for (const [id, refs] of [
            ["verse", VERSES],
            ["dua", DUAS_DAILY],
          ] as const) {
            const ref = refs[day % refs.length];
            const verse = corpus.byRef.get(ref)!;
            const slot = host.querySelector<HTMLElement>("#daily-" + id)!;
            slot.classList.add("study-verse");
            slot.innerHTML =
              verseMarkup(verse, {
                label: `${surahName(verse.surah)} ${ref}`,
                explain: true,
                context: true,
              }).replace(/ id="verse-\d+-\d+"/g, "") + tafsirMarkup(ref);
          }
          host.insertAdjacentHTML(
            "beforeend",
            '<p id="daily-reading-status" role="status" class="small"></p>',
          );
          paintReading();
          stopTafsir = mountTafsir(host).stop;
          verses = corpus.byRef;
        })
        .catch(() => {
          if (disposed) return;
          for (const id of ["verse", "dua"])
            host.querySelector("#daily-" + id)!.innerHTML =
              `<a href="#${id === "verse" ? "quran" : "duas"}">${L("Open the reading library", "পাঠের লাইব্রেরি খুলুন")} ↗</a>`;
        });
    },
  );
  return () => {
    disposed = true;
    controller.abort();
    stopTafsir();
  };
}
