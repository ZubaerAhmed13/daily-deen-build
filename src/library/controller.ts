import { isReturning, note, noted } from "../ui/places.ts";
import { paintContinuations } from "../ui/continuation.ts";
import { mountToolSearch } from "./tool-search.ts";
import { loadCorpus } from "./loader.ts";
import { createLibrarySession } from "./session.ts";
import { LIBRARY_KEY } from "./state.ts";
import type { LibraryCommand } from "./state.ts";
import { bindAyahMore, hub, paintReadingState, verseMarkup } from "./view.ts";
import {
  lastRead,
  mountSearch,
  mountTabs,
  quranHome,
  savedMarkup,
} from "./home.ts";
import { bindReaderOptions } from "./reader-options.ts";
import { readRecent, rememberRecent } from "./recent.ts";
import { partAt, PARTS, partRange, positionOf } from "./parts.ts";
import type { PartKind } from "./parts.ts";
import { setWarmPage } from "../ui/appearance.ts";
import "./quran.css";

// Loaded only on #duas, keeping the app's first download lean.
type DuaUiModule = typeof import("./duas-view.ts");
type SunnahModule = typeof import("./sunnah-duas.ts");
import { L, getLanguage } from "../core/language.ts";
import { esc } from "../ui/shared.ts";
import type { Corpus } from "./corpus.ts";
export function mountLibrary(
  host: HTMLElement,
  path: string,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const session = createLibrarySession(storage);
  let duaUi: DuaUiModule | null = null;
  let sunnahModule: SunnahModule | null = null;
  let sunnahDraft: { ids: string[]; warning: string | null; locked: boolean } =
    {
      ids: [],
      warning: null,
      locked: false,
    };
  let snapshot = session.read(),
    disposed = false,
    generation = 0,
    controller: AbortController | undefined,
    corpus: Corpus | null = null,
    stopSearch: (() => void) | undefined,
    stopStudy: (() => void) | undefined,
    stopOffline: (() => void) | undefined,
    stopTafsir: (() => void) | undefined,
    explain: ((open: boolean) => void) | undefined;
  const route = path.split("/")[0];
  let followRecitation = true;
  // Its own page inside the app: listeners end with it, or with the next text.
  let reading = new AbortController();
  function syncCurrentRecitation(scroll = false) {
    if (disposed || route !== "quran" || path === "quran") return;
    const ref = document.body.dataset.recitationActiveRef ?? "";
    const verses = host.querySelectorAll<HTMLElement>("[data-verse]");
    let current: HTMLElement | null = null;
    for (const verse of verses) {
      const active = verse.dataset.verse === ref;
      verse.classList.toggle("is-current-recitation", active);
      if (active) {
        verse.setAttribute("aria-current", "true");
        current = verse;
      } else verse.removeAttribute("aria-current");
    }
    if (!scroll || !followRecitation || !ref) return;
    const [surah, ayah] = ref.split(":").map(Number);
    const [, first, second] = path.split("/");
    if (!current && !document.body.classList.contains("recitation-expanded")) {
      const kind = PARTS.find((part) => part === first) as PartKind | undefined;
      const next = kind && partAt(kind, positionOf(surah, ayah));
      // Carry on to the next page of the same reading, never to another one.
      if (first === String(surah)) location.hash = `quran/${surah}/${ayah}`;
      else if (next === Number(second) || next === Number(second) + 1)
        location.hash = `quran/${kind}/${next}/${positionOf(surah, ayah) - partRange(kind!, next)!.start + 1}`;
      return;
    }
    if (current && !document.body.classList.contains("recitation-expanded"))
      current.scrollIntoView({
        block: "center",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  const onRecitation = () => syncCurrentRecitation(true);
  document.addEventListener("recitation-verse-change", onRecitation);
  const status = () => host.querySelector<HTMLElement>("#library-status");
  function announce(message: string) {
    const el = status();
    if (el) el.textContent = snapshot.warning ?? message;
  }
  function paint() {
    if (disposed) return;
    if (route === "library") {
      if (!host.querySelector("#tool-search")) {
        host.innerHTML = hub(snapshot.state, snapshot.warning);
        stopSearch = mountToolSearch(host);
      }
      paintContinuations(host, storage);
      const message = status();
      if (message) message.textContent = snapshot.warning ?? "";
      return;
    }
    if (!corpus) return;
    paintReadingState(host, snapshot.state);
    const saved = host.querySelector("#saved-verses");
    if (saved) saved.innerHTML = savedMarkup(snapshot.state);
    const resume = host.querySelector("#home-reading-place");
    if (resume)
      resume.innerHTML = lastRead(corpus, snapshot.state, readRecent(storage));
    if (route === "quran") setWarmPage(snapshot.state.warmPage === true);
  }
  function command(command: LibraryCommand) {
    try {
      snapshot = session.change(command);
      if (
        route === "duas" &&
        corpus &&
        command.type === "bookmark" &&
        host.querySelector<HTMLInputElement>("#dua-saved")?.checked
      ) {
        duaUi?.paintDuas(
          host,
          corpus,
          snapshot.state,
          sunnahDraft.ids,
          sunnahDraft.locked,
        );
        host.querySelector<HTMLInputElement>("#dua-saved")!.focus();
      }
      paint();
      if (command.type === "show" && command.part === "showExplanation")
        explain?.(command.visible);
      announce(
        command.type === "place"
          ? `Reading place saved at ${command.ref}.`
          : command.type === "bookmark"
            ? "Saved verses updated."
            : "Reading preference updated.",
      );
    } catch (error) {
      announce((error as Error).message);
    }
  }
  async function shareEntry(button: HTMLElement) {
    const [{ shareText, appLink }, { shareVerse, answerOn }] =
      await Promise.all([import("../ui/share.ts"), import("./share-verse.ts")]);
    const verse = corpus?.byRef.get(button.dataset.shareVerse ?? "");
    const dua = sunnahModule?.SUNNAH_DUAS.find(
      ({ id }) => id === button.dataset.shareDua,
    );
    const message = verse
      ? await shareVerse(verse)
      : dua
        ? await shareText(
            `${dua.arabic}\n\n${dua.transliteration}\n\n${L(dua.meaning, dua.meaningBn)}\n\n${dua.source}\n${appLink(`hadith/${dua.hadith}`)}`,
          )
        : "";
    if (disposed || !message) return;
    announce(message);
    answerOn(button, message);
  }
  const clicked = (event: Event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      "button[data-bookmark],button[data-place]",
    );
    const share = (event.target as Element).closest<HTMLElement>(
      "[data-share-verse], [data-share-dua]",
    );
    if (share && host.contains(share)) void shareEntry(share);
    if (!button || !host.contains(button)) return;
    if (button.dataset.bookmark)
      command({ type: "bookmark", ref: button.dataset.bookmark });
    else if (button.dataset.place)
      command({ type: "place", ref: button.dataset.place });
  };
  host.addEventListener("click", clicked);
  const updateDuaList = (resetPage = false) => {
    if (route !== "duas" || !corpus) return;
    if (resetPage) host.dataset.duaLimit = String(duaUi?.DUA_PAGE_SIZE ?? 12);
    note(
      "duas",
      JSON.stringify([
        host.dataset.duaLimit,
        ...duaFields().map((field) =>
          field instanceof HTMLInputElement && field.type === "checkbox"
            ? field.checked
            : field.value,
        ),
      ]),
    );
    duaUi?.paintDuas(
      host,
      corpus,
      snapshot.state,
      sunnahDraft.ids,
      sunnahDraft.locked,
    );
    paintReadingState(host, snapshot.state);
  };
  const duaFields = () =>
    ["search", "theme", "source", "saved"].map(
      (name) =>
        host.querySelector<HTMLInputElement | HTMLSelectElement>(
          "#dua-" + name,
        )!,
    );
  /** Coming back from a dua's hadith: the same search, the same length. */
  function recallDuas() {
    const saved = noted("duas");
    if (!saved) return updateDuaList(true);
    const [limit, ...values] = JSON.parse(saved) as (string | boolean)[];
    host.dataset.duaLimit = String(limit);
    duaFields().forEach((field, index) => {
      const value = values[index];
      if (typeof value === "boolean")
        (field as HTMLInputElement).checked = value;
      else field.value = value;
    });
    updateDuaList();
  }
  const duaInput = (event: Event) => {
    if (
      event.target instanceof HTMLInputElement &&
      event.target.id === "dua-search"
    )
      updateDuaList(true);
  };
  const duaChange = (event: Event) => {
    const element = event.target;
    if (
      !(
        element instanceof HTMLSelectElement ||
        element instanceof HTMLInputElement
      )
    )
      return;
    if (["dua-theme", "dua-source", "dua-saved"].includes(element.id))
      updateDuaList(true);
  };
  const duaClick = (event: MouseEvent) => {
    if (route !== "duas" || !corpus || !(event.target instanceof Element))
      return;
    const button = event.target.closest<HTMLButtonElement>(
      "button[data-sunnah-save], button[data-dua-quick], #dua-more, #dua-clear",
    );
    if (!button || !host.contains(button)) return;
    if (button.dataset.sunnahSave) {
      const id = button.dataset.sunnahSave;
      const expanded =
        host.querySelector<HTMLDetailsElement>(
          'details[data-sunnah-dua="' + id + '"]',
        )?.open ?? false;
      if (!sunnahModule) return;
      sunnahDraft = sunnahModule.toggleSunnahSaved(storage, id);
      const notice = host.querySelector<HTMLElement>("#dua-storage-status");
      if (notice) notice.textContent = sunnahDraft.warning ?? "";
      updateDuaList();
      const entry = host.querySelector<HTMLDetailsElement>(
        'details[data-sunnah-dua="' + id + '"]',
      );
      if (entry) {
        entry.open = expanded;
        entry
          .querySelector<HTMLButtonElement>("[data-sunnah-save]")
          ?.focus({ preventScroll: true });
      } else
        host
          .querySelector<HTMLInputElement>("#dua-saved")
          ?.focus({ preventScroll: true });
      return;
    }
    if ("duaQuick" in button.dataset) {
      const topic = host.querySelector<HTMLSelectElement>("#dua-theme");
      if (topic) topic.value = button.dataset.duaQuick ?? "";
      updateDuaList(true);
    } else if (button.id === "dua-clear") {
      const search = host.querySelector<HTMLInputElement>("#dua-search");
      if (search) {
        search.value = "";
        updateDuaList(true);
        search.focus();
      }
    } else if (button.id === "dua-more") {
      const shown = host.querySelectorAll("#dua-list .dua-entry").length;
      host.dataset.duaLimit = String(
        Math.max(shown, duaUi?.DUA_PAGE_SIZE ?? 12) +
          (duaUi?.DUA_PAGE_SIZE ?? 12),
      );
      updateDuaList();
      host
        .querySelectorAll<HTMLElement>("#dua-list .dua-entry > summary")
        [shown]?.focus({ preventScroll: true });
    }
  };
  host.addEventListener("input", duaInput);
  host.addEventListener("change", duaChange);
  host.addEventListener("click", duaClick);
  const sync = (event: StorageEvent) => {
    if (
      event.key === "islamic-companion.sunnah-duas-saved.v1" ||
      event.key === null
    ) {
      if (sunnahModule) sunnahDraft = sunnahModule.readSunnahSaved(storage);
      updateDuaList();
      const notice = host.querySelector<HTMLElement>("#dua-storage-status");
      if (notice) notice.textContent = sunnahDraft.warning ?? "";
    }
    if (event.key === LIBRARY_KEY || event.key === null) {
      snapshot = session.read();
      paint();
      if (route === "duas" && corpus) {
        duaUi?.paintDuas(
          host,
          corpus,
          snapshot.state,
          sunnahDraft.ids,
          sunnahDraft.locked,
        );
        paintReadingState(host, snapshot.state);
      }
      announce("Reading preferences updated from another tab.");
    }
  };
  window.addEventListener("storage", sync);
  /** Remembers the ayah at reading height for the "Last read" cards. */
  function watchPlace() {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const watcher = new IntersectionObserver(
      (entries) => {
        const seen = entries.findLast((entry) => entry.isIntersecting);
        if (!seen) return;
        clearTimeout(timer);
        timer = setTimeout(
          () =>
            rememberRecent(
              storage,
              (seen.target as HTMLElement).dataset.verse!,
            ),
          600,
        );
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const verse of host.querySelectorAll("[data-verse]"))
      watcher.observe(verse);
    reading.signal.addEventListener("abort", () => {
      clearTimeout(timer);
      watcher.disconnect();
    });
  }
  async function load() {
    const token = ++generation;
    let target: string | null = null;
    controller?.abort();
    controller = new AbortController();
    reading.abort();
    reading = new AbortController();
    host.innerHTML =
      '<section class="card is-loading"><p role="status">Loading your reading library…</p></section>';
    try {
      const loaded = await loadCorpus(controller.signal);
      if (disposed || token !== generation) return;
      corpus = loaded;
      const statusMarkup =
        '<p id="library-status" role="status" class="small library-status"></p>';
      if (route === "duas") {
        const [ui, sunnah] = await Promise.all([
          import("./duas-view.ts"),
          import("./sunnah-duas.ts"),
        ]);
        if (disposed || token !== generation) return;
        duaUi = ui;
        sunnahModule = sunnah;
        host.innerHTML = statusMarkup + ui.duasView();
        sunnahDraft = sunnah.readSunnahSaved(storage);
        const notice = host.querySelector<HTMLElement>("#dua-storage-status");
        if (notice) notice.textContent = sunnahDraft.warning ?? "";
        recallDuas();
        bindAyahMore(host, reading.signal);
      } else if (route === "verses") {
        bindAyahMore(host, reading.signal);
        host.innerHTML =
          statusMarkup +
          `<section class="card"><div id="saved-verses">${savedMarkup(snapshot.state)}</div><a class="button secondary" href="#quran">Explore the Qur’an</a></section>` +
          snapshot.state.bookmarks
            .map((ref) =>
              verseMarkup(corpus!.byRef.get(ref)!, { context: true }),
            )
            .join("");
      } else if (path === "quran") {
        host.innerHTML = statusMarkup + quranHome(corpus, snapshot.state);
        stopSearch = mountSearch(host, corpus);
        mountTabs(host, corpus, reading.signal);
      } else {
        const [{ readerMarkup, bindReader }, { mountAutoScroll }] =
          await Promise.all([
            import("./reader.ts"),
            import("./auto-scroll.ts"),
          ]);
        if (disposed || token !== generation) return;
        const reader = readerMarkup(corpus, path);
        // Explanations switched on or off in between win over the ones that
        // were open when the page was left.
        const shown = String(Boolean(snapshot.state.showExplanation));
        if ((noted("explanations") ?? shown) !== shown)
          host.dataset.freshCards = "";
        note("explanations", shown);
        host.innerHTML = statusMarkup + reader.html;
        bindReader(host, reader.title, reading.signal);
        mountAutoScroll(host, reading.signal);
        bindReaderOptions(host, command, reading.signal);
        watchPlace();
        const follow = host.querySelector<HTMLInputElement>(
          "#recitation-follow-ayah",
        );
        if (follow) {
          follow.checked = followRecitation;
          follow.addEventListener("change", () => {
            followRecitation = follow.checked;
            if (followRecitation) syncCurrentRecitation(true);
          });
        }
        syncCurrentRecitation();
        const [{ mountStudy }, { mountOfflineAudio }, { mountTafsir }] =
          await Promise.all([
            import("./study.ts"),
            import("../audio/offline-controls.ts"),
            import("./tafsir.ts"),
          ]);
        if (disposed || token !== generation) return;
        stopStudy = mountStudy(host, storage);
        stopOffline = mountOfflineAudio(host);
        stopTafsir?.();
        const tafsir = mountTafsir(host);
        stopTafsir = tafsir.stop;
        explain = tafsir.showAll;
        if (snapshot.state.showExplanation) explain(true);
        host
          .querySelector<HTMLSelectElement>("#english-edition")
          ?.addEventListener("change", (event) => {
            try {
              storage.setItem(
                "islamic-companion.english.v1",
                (event.target as HTMLSelectElement).value,
              );
              void load();
            } catch {
              announce("This choice could not be saved on this device.");
            }
          });
        target = reader.target;
        if (target && !isReturning())
          requestAnimationFrame(() => {
            if (disposed || token !== generation) return;
            const verse = host.querySelector<HTMLElement>("#" + target);
            verse?.scrollIntoView({ block: "start" });
            verse?.focus({ preventScroll: true });
          });
      }
      paint();
      syncCurrentRecitation();
      announce("");
      if (route === "duas" || (route === "quran" && !target))
        requestAnimationFrame(() => {
          if (disposed || token !== generation) return;
          const heading = host.querySelector<HTMLHeadingElement>("h2");
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
          }
        });
    } catch (error) {
      if (disposed || token !== generation) return;
      host.innerHTML = `<section class="card empty"><h2>Your reading library is unavailable</h2><p role="status">${esc((error as Error).message)}</p><button class="button primary" id="retry-library">Retry library</button><p><a href="#library">Back to Library</a></p></section>`;
      host
        .querySelector("#retry-library")!
        .addEventListener("click", () => void load());
    }
  }
  if (route === "quran") setWarmPage(snapshot.state.warmPage === true);
  if (route === "library") paint();
  else void load();
  return () => {
    reading.abort();
    setWarmPage(false);
    disposed = true;
    generation++;
    controller?.abort();
    stopSearch?.();
    stopStudy?.();
    stopOffline?.();
    stopTafsir?.();
    host.removeEventListener("click", clicked);
    host.removeEventListener("input", duaInput);
    host.removeEventListener("change", duaChange);
    host.removeEventListener("click", duaClick);
    window.removeEventListener("storage", sync);
    document.removeEventListener("recitation-verse-change", onRecitation);
  };
}
