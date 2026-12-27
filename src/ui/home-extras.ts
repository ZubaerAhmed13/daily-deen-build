import { createLibrarySession } from "../library/session.ts";
import { LIBRARY_KEY } from "../library/state.ts";
import { L, locale } from "../core/language.ts";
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
import { sceneSlot } from "./today-moment.ts";
import { whenNear } from "./when-near.ts";
import { esc } from "./shared.ts";

const dayNumber = (date: string) =>
  Math.floor(new Date(date + "T12:00Z").getTime() / 86400000);

/** The readings of the day: all in sight, the small ones side by side. */
export function homeExtras(date: string): string {
  const day = dayNumber(date);
  const hadith = HADITH[day % HADITH.length];
  const name = NAMES[day % NAMES.length];
  const reading = (id: "verse" | "dua", title: string, picture = "") =>
    `<section class="card day-reading" data-home-widget="${id}">${picture}<header><h3>${title}</h3><span data-no-translate></span></header><div id="daily-${id}" class="study-verse"><p class="small is-loading">${L("Your daily reading will appear here.", "আপনার প্রতিদিনের পাঠ এখানে দেখা যাবে।")}</p></div></section>`;
  return `<section class="for-today" data-local-date="${date}" aria-labelledby="for-today">
    <h2 id="for-today">${L("For today", "আজকের জন্য")}</h2>
    ${reading("verse", L("Ayah of the day", "আজকের আয়াত"))}
    <div class="day-pair">
      <a class="card day-tile" data-home-widget="hadith" href="#hadith/${hadith.hadith}">${sceneSlot("hadith")}<span class="day-kind">${L("Hadith", "হাদিস")}</span><strong>${L(hadith.en, hadith.bn)}</strong><small>${L(hadith.meaning, hadith.meaningBn)}</small></a>
      <a class="card day-tile" data-home-widget="name" href="#names"><span class="day-picture day-name" lang="ar" dir="rtl">${esc(name.name)}</span><span class="day-kind">${L("Name of Allah", "আল্লাহর নাম")}</span><strong data-no-translate>${esc(name.transliteration)}</strong><small>${esc(name.en.meaning)}</small></a>
    </div>
    ${reading("dua", L("Dua of the day", "আজকের দোয়া"), sceneSlot("dua"))}
    <p id="daily-reading-status" role="status" class="small"></p>
  </section>`;
}

export function mountHomeExtras(
  host: HTMLElement,
  date: string,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const page = host.closest("main") ?? host;
  const reading = createLibrarySession(storage);
  const controller = new AbortController();
  const { signal } = controller;
  const day = dayNumber(date);
  let stopTafsir = () => {};
  let verses = new Map<string, Verse>();
  const paintReading = () => paintReadingState(host, reading.read().state);
  const say = (text: string) => {
    host.querySelector("#daily-reading-status")!.textContent = text;
  };

  bindAyahMore(host, signal);
  host.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "[data-share-verse],button[data-bookmark],button[data-place]",
      );
      if (!button) return;
      const shared = verses.get(button.dataset.shareVerse ?? "");
      if (shared) {
        void import("../library/share-verse.ts").then(
          async ({ shareVerse, answerOn }) => {
            const message = await shareVerse(shared);
            if (message) answerOn(button, message);
          },
        );
        return;
      }
      const { bookmark, place } = button.dataset;
      if (!bookmark && !place) return;
      try {
        const { warning } = reading.change(
          bookmark
            ? { type: "bookmark", ref: bookmark }
            : { type: "place", ref: place! },
        );
        paintReading();
        document.dispatchEvent(new CustomEvent("reading-position-changed"));
        say(
          warning ??
            L("Reading preference saved.", "পড়ার পছন্দ সংরক্ষিত হয়েছে।"),
        );
      } catch (error) {
        say((error as Error).message);
      }
    },
    { signal },
  );
  window.addEventListener(
    "storage",
    (event) => {
      if (event.key === LIBRARY_KEY || event.key === null) paintReading();
    },
    { signal },
  );

  // The pictures are drawn once the page itself is up.
  void Promise.all([
    import("../pictures/index.ts"),
    import("../pictures/dua-pictures.ts"),
    import("../library/duas.ts"),
  ]).then(([{ hadithScene, pictureOf }, { QURAN_DUA_PICTURES }, { DUAS }]) => {
    if (signal.aborted) return;
    const dua = DUAS_DAILY[day % DUAS_DAILY.length];
    const named: Record<string, string> = {
      hadith: hadithScene(HADITH[day % HADITH.length].hadith),
      dua:
        QURAN_DUA_PICTURES[
          DUAS.find(({ refs }) => refs[0] === dua)?.id ?? ""
        ] ?? "dua",
    };
    for (const slot of page.querySelectorAll<HTMLElement>("[data-scene]")) {
      const scene = slot.dataset.scene!;
      slot.innerHTML = pictureOf(named[scene] ?? scene);
    }
  });

  const tile = page.querySelector<HTMLElement>("[data-moment]");
  const moment = tile?.dataset.moment;
  if (tile && moment && moment !== "kahf")
    void Promise.all([
      import("../companion/adhkar-state.ts"),
      import("../companion/adhkar-data.ts"),
    ]).then(([{ doneIn, readAdhkar }, { ADHKAR }]) => {
      if (signal.aborted) return;
      const set = moment as keyof typeof ADHKAR;
      const [done, all] = [
        doneIn(readAdhkar(storage, date), set),
        ADHKAR[set].length,
      ];
      const n = (value: number) => value.toLocaleString(locale());
      tile.querySelector("small")!.textContent =
        done === all
          ? L("All done", "সব শেষ")
          : done
            ? L(
                `${n(done)} of ${n(all)} done`,
                `${n(all)}টির মধ্যে ${n(done)}টি হয়েছে`,
              )
            : L(`${n(all)} short duas`, `${n(all)}টি ছোট দোয়া`);
      if (done && done < all)
        tile.querySelector(".button")!.textContent = L(
          "Continue",
          "চালিয়ে যান",
        );
    });

  const slot = (id: string) => host.querySelector<HTMLElement>("#daily-" + id)!;
  whenNear([slot("verse"), slot("dua")], signal, () => {
    void Promise.all([loadCorpus(signal), import("../library/tafsir.ts")])
      .then(([corpus, { mountTafsir, tafsirMarkup }]) => {
        if (signal.aborted) return;
        for (const [id, refs] of [
          ["verse", VERSES],
          ["dua", DUAS_DAILY],
        ] as const) {
          const ref = refs[day % refs.length];
          const verse = corpus.byRef.get(ref)!;
          slot(id).innerHTML =
            verseMarkup(verse, {
              explain: true,
              context: true,
            }).replace(/ id="verse-\d+-\d+"/g, "") + tafsirMarkup(ref);
          slot(id).previousElementSibling!.lastElementChild!.textContent =
            surahName(verse.surah);
        }
        verses = corpus.byRef;
        paintReading();
        stopTafsir = mountTafsir(host).stop;
      })
      .catch(() => {
        if (signal.aborted) return;
        for (const id of ["verse", "dua"])
          slot(id).innerHTML =
            `<p><a class="button secondary compact" href="#${id === "verse" ? "quran" : "duas"}">${L("Open", "খুলুন")}</a></p>`;
      });
  });
  return () => {
    controller.abort();
    stopTafsir();
  };
}
