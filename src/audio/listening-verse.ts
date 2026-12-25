import { getLanguage, L } from "../core/language.ts";
import { pronounce } from "../core/pronounce.ts";
import { letters, readSounds } from "../ui/say.ts";
import { loadCorpus } from "../library/loader.ts";
import type { Corpus } from "../library/corpus.ts";
import type { AudioSnapshot } from "./session.ts";

/** The reading overlay is optional; opening it never changes an audio stream. */
export function mountListeningVerse(host: HTMLElement) {
  const abort = new AbortController();
  const panel = host.querySelector<HTMLElement>("#recitation-verse")!;
  const label = host.querySelector<HTMLElement>("#recitation-verse-label")!;
  const arabic = host.querySelector<HTMLElement>("#recitation-verse-arabic")!;
  const meaning = host.querySelector<HTMLElement>("#recitation-verse-meaning")!;
  const roman = host.querySelector<HTMLElement>("#recitation-verse-roman")!;
  const source = host.querySelector<HTMLElement>("#recitation-verse-source")!;
  const title = host.querySelector<HTMLElement>("#recitation-verse-surah")!;
  const fallback = host.querySelector<HTMLElement>("#recitation-unsynced")!;
  const readAlong = host.querySelector<HTMLAnchorElement>(
    "#recitation-read-along",
  )!;
  let corpus: Promise<Corpus> | null = null;
  let current = "";
  let revision = 0;

  function update(state: AudioSnapshot, expanded: boolean) {
    if (!expanded || !state.ref || abort.signal.aborted) return;
    const reliable = state.mode === "ayah" || state.timingsReady;
    const key = `${state.ref}:${reliable}:${getLanguage()}`;
    if (key === current) return;
    current = key;
    const token = ++revision;
    const [surah] = state.ref.split(":").map(Number);
    panel.dataset.verseSync = reliable ? "ready" : "unavailable";
    panel.setAttribute(
      "aria-label",
      reliable
        ? L("Currently playing ayah", "এখন চলমান আয়াত")
        : L(
            "Whole-surah audio, without verse timing",
            "আয়াতের সময় ছাড়া পুরো সূরার তিলাওয়াত",
          ),
    );
    label.hidden = !reliable;
    title.hidden = !reliable;
    fallback.hidden = reliable;
    readAlong.href = `#quran/${surah}/1`;
    label.textContent = L(`Ayah ${state.ref}`, `আয়াত ${state.ref}`);
    title.textContent = L(`Surah ${surah}`, `সূরা ${surah}`);
    roman.hidden = true;
    roman.textContent = "";
    arabic.textContent = "";
    meaning.textContent = "";
    source.textContent = L("Loading verse…", "আয়াত লোড হচ্ছে…");

    if (!reliable) {
      source.textContent = "";
      return;
    }
    corpus ??= loadCorpus(abort.signal).catch((error: unknown) => {
      corpus = null;
      throw error;
    });
    void corpus
      .then((data) => {
        if (abort.signal.aborted || token !== revision) return;
        const verse = data.byRef.get(state.ref!);
        if (!verse) {
          source.textContent = L("Verse unavailable.", "আয়াত পাওয়া যায়নি।");
          return;
        }
        title.textContent =
          getLanguage() === "bn"
            ? (data.surahs[surah - 1]?.bengaliName ??
              data.surahs[surah - 1]?.name ??
              `Surah ${surah}`)
            : (data.surahs[surah - 1]?.name ?? `Surah ${surah}`);
        arabic.textContent = verse.arabic;
        meaning.textContent =
          getLanguage() === "bn"
            ? (verse.bengali ??
              L("Translation unavailable.", "বাংলা অর্থ পাওয়া যায়নি।"))
            : verse.english;
        source.textContent =
          getLanguage() === "bn"
            ? "QuranEnc · Bengali meaning"
            : verse.englishMarked === undefined
              ? "Pickthall · English meaning"
              : "Rowwad · QuranEnc · English meaning";
        if (readSounds() === "off") return;
        roman.textContent = letters(pronounce(verse.arabic));
        roman.hidden = false;
      })
      .catch(() => {
        if (abort.signal.aborted || token !== revision) return;
        source.textContent = L(
          "Verse text unavailable. Audio playback is unaffected.",
          "আয়াতের লেখা পাওয়া যায়নি। অডিও আগের মতোই চলবে।",
        );
      });
  }
  return { update, dispose: () => abort.abort() };
}
