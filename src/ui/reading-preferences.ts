import { easyLetters } from "../core/pronounce.ts";
import { readSounds, SOUNDS_KEY } from "./say.ts";
import { L } from "../core/language.ts";
import {
  AUDIO_KEY,
  RECITERS,
  readAudioPreferences,
  saveAudioPreferences,
  validateReciter,
  validateRepeat,
} from "../audio/catalog.ts";
import { settingsFormSnapshot } from "./settings-navigation.ts";
import { esc, icon } from "./shared.ts";
import {
  bindReaderOptions,
  paintReaderOptions,
  readerOptions,
} from "../library/reader-options.ts";
import { createLibrarySession } from "../library/session.ts";
import "../library/quran.css";

/** A standalone Settings editor. Nothing in this module starts audio playback. */
const SAMPLE = "Al-ḥamdu lillāhi rabbil-ʿālamīn";
export function mountReadingPreferences(
  host: HTMLElement,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const initial = readAudioPreferences(storage);
  const warning = initial.warning;
  let originalRaw: string | null = null;
  try {
    originalRaw = storage.getItem(AUDIO_KEY);
  } catch {
    // The existing browser-storage warning is handled by readAudioPreferences.
  }
  host.innerHTML = `<form id="preferences" data-section="reading" class="card spaced settings-reading-form">
    <div class="settings-reading-intro">
      <h3>${L("Listening preferences", "তিলাওয়াতের পছন্দ")}</h3>
      
    </div>
    ${warning ? `<p class="notice" role="alert">${esc(warning)} ${L("Download a backup before repairing stored preferences.", "সংরক্ষিত পছন্দ ঠিক করার আগে ব্যাকআপ নিন।")} <a href="#settings/data">${L("Backup & recovery", "ব্যাকআপ ও পুনরুদ্ধার")}</a></p>` : ""}
    <fieldset ${warning ? "disabled" : ""}>
      <label for="settings-reciter">${L("Reciter", "কারি")}</label>
      <select id="settings-reciter" name="reciter">${Object.entries(RECITERS)
        .map(
          ([key, info]) =>
            `<option value="${key}"${initial.preferences.reciter === key ? " selected" : ""}>${esc(info.name)}</option>`,
        )
        .join("")}</select>
      <label for="settings-repeat">${L("Repeat each ayah", "প্রতিটি আয়াত পুনরাবৃত্তি")}</label>
      <select id="settings-repeat" name="repeat">
        <option value="1"${initial.preferences.repeat === 1 ? " selected" : ""}>${L("Once", "একবার")}</option>
        <option value="3"${initial.preferences.repeat === 3 ? " selected" : ""}>${L("3 times", "৩ বার")}</option>
        <option value="5"${initial.preferences.repeat === 5 ? " selected" : ""}>${L("5 times", "৫ বার")}</option>
        <option value="loop"${initial.preferences.repeat === "loop" ? " selected" : ""}>${L("Continuously", "ক্রমাগত")}</option>
      </select>
      
    </fieldset>
    <div class="form-actions settings-save-bar" role="group" aria-label="${L("Save settings", "সেটিংস সংরক্ষণ")}">
      <button type="submit" class="button primary"${warning ? " disabled" : ""}>${icon("check")} ${L("Save preferences", "পছন্দ সংরক্ষণ করুন")}</button>
      <a href="#settings" class="button secondary" data-discard-settings>${L("Cancel", "বাতিল")}</a>
    </div>
    <p class="small" id="reading-preferences-status" role="status" aria-live="polite"></p>
  </form>
  <section class="card spaced reading-options" id="quran-options"><h3>${L("Qur’an page", "কুরআনের পাতা")}</h3>${readerOptions()}<p class="small" id="quran-options-status" role="status"></p></section>
  <section class="card spaced"><h3 id="sounds-title">${L("Pronunciation under Arabic", "আরবির নিচে উচ্চারণ")}</h3><div class="choice-list" role="radiogroup" aria-labelledby="sounds-title">${(
    [
      ["easy", L("Easy letters", "সহজ অক্ষর"), easyLetters(SAMPLE)],
      ["detailed", L("Exact letters", "সূক্ষ্ম অক্ষর"), SAMPLE],
      ["off", L("Hide", "লুকান"), ""],
    ] as const
  )
    .map(
      ([id, label, sample]) =>
        `<label class="choice"><input type="radio" name="sounds" value="${id}"${readSounds() === id ? " checked" : ""}><span>${label}${sample ? ` <small data-no-translate>${sample}</small>` : ""}</span></label>`,
    )
    .join("")}</div></section>`;
  host
    .querySelectorAll<HTMLInputElement>("input[name=sounds]")
    .forEach((input) =>
      input.addEventListener("change", () => {
        try {
          storage.setItem(SOUNDS_KEY, input.value);
        } catch {
          /* The choice cannot be kept in this browser. */
        }
      }),
    );

  const options = host.querySelector<HTMLElement>("#quran-options")!;
  const library = createLibrarySession(storage);
  const listening = new AbortController();
  paintReaderOptions(options, library.read().state);
  bindReaderOptions(
    options,
    (command) => {
      const status = options.querySelector("#quran-options-status")!;
      try {
        const next = library.change(command);
        paintReaderOptions(options, next.state);
        status.textContent = next.warning ?? "";
      } catch (error) {
        paintReaderOptions(options, library.read().state);
        status.textContent = (error as Error).message;
      }
    },
    listening.signal,
  );

  const form = host.querySelector<HTMLFormElement>("#preferences")!;
  const feedback = host.querySelector<HTMLElement>(
    "#reading-preferences-status",
  )!;
  form.dataset.initialSnapshot = settingsFormSnapshot(form);
  const updateDraft = () =>
    form.toggleAttribute(
      "data-unsaved",
      settingsFormSnapshot(form) !== form.dataset.initialSnapshot,
    );
  form.addEventListener("input", updateDraft);
  form.addEventListener("change", updateDraft);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (warning) return;
    try {
      const latestRaw = storage.getItem(AUDIO_KEY);
      if (latestRaw !== originalRaw) {
        feedback.textContent = L(
          "Listening preferences changed elsewhere. Reopen this page to review the latest choices before saving.",
          "অন্য জায়গায় তিলাওয়াতের পছন্দ বদলেছে। নতুন পছন্দ দেখে সংরক্ষণ করতে পৃষ্ঠাটি আবার খুলুন।",
        );
        return;
      }
      const next = {
        version: 1 as const,
        reciter: validateReciter(
          form.querySelector<HTMLSelectElement>("#settings-reciter")!.value,
        ),
        repeat: validateRepeat(
          form.querySelector<HTMLSelectElement>("#settings-repeat")!.value ===
            "loop"
            ? "loop"
            : Number(
                form.querySelector<HTMLSelectElement>("#settings-repeat")!
                  .value,
              ),
        ),
      };
      const saveWarning = saveAudioPreferences(storage, next);
      const savedRaw = saveWarning ? null : storage.getItem(AUDIO_KEY);
      const persisted = !saveWarning && savedRaw === JSON.stringify(next);
      if (persisted) originalRaw = savedRaw;
      const playerReciter = document.querySelector<HTMLSelectElement>(
        "#recitation-reciter",
      );
      const playerRepeat =
        document.querySelector<HTMLSelectElement>("#recitation-repeat");
      if (playerReciter && playerReciter.value !== next.reciter) {
        playerReciter.value = next.reciter;
        playerReciter.dispatchEvent(new Event("change"));
      }
      if (playerRepeat && playerRepeat.value !== String(next.repeat)) {
        playerRepeat.value = String(next.repeat);
        playerRepeat.dispatchEvent(new Event("change"));
      }
      if (persisted) {
        form.dataset.initialSnapshot = settingsFormSnapshot(form);
        form.removeAttribute("data-unsaved");
      } else form.setAttribute("data-unsaved", "");
      feedback.textContent = persisted
        ? L(
            "Listening preferences saved on this device.",
            "তিলাওয়াতের পছন্দ এই ডিভাইসে সংরক্ষিত হয়েছে।",
          )
        : (saveWarning ??
          L(
            "Changes work for this session, but could not be verified as saved on this device.",
            "পরিবর্তন এই সেশনে কাজ করবে, কিন্তু ডিভাইসে সংরক্ষিত হয়েছে কি না নিশ্চিত করা যায়নি।",
          ));
    } catch {
      feedback.textContent = L(
        "Could not safely save listening preferences. Check storage access, then try again.",
        "তিলাওয়াতের পছন্দ নিরাপদে সংরক্ষণ করা যায়নি। স্টোরেজের অনুমতি যাচাই করে আবার চেষ্টা করুন।",
      );
    }
  });
  return () => listening.abort();
}
