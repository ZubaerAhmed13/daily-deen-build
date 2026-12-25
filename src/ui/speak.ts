import { L } from "../core/language.ts";
import { arabicVoice } from "../audio/voice.ts";
import { esc, icon } from "./shared.ts";

/**
 * Hearing a text in the app's player: the recording where there is one,
 * otherwise the device's own Arabic voice, if it has one that works.
 */
export function speakButton(text: string, recorded = "", title = ""): string {
  const named = title ? ` data-title="${esc(title)}"` : "";
  const source = recorded
    ? `data-clip="${esc(recorded)}"`
    : `data-speak="${esc(text)}"`;
  return `<button type="button" class="button secondary ${recorded ? "clip-button" : "speak-button"}" ${source}${named}>${icon("play")}<span>${L("Listen", "শুনুন")}</span></button>`;
}
const BROKEN = "arabic-voice-broken";
/** A voice that stayed silent once is not offered on this device again. */
export function voiceFailed(): void {
  try {
    localStorage.setItem(BROKEN, "1");
  } catch {
    /* The message is enough. */
  }
  document.documentElement.classList.remove("has-arabic-voice");
}
/** The voice button shows only where the device has an Arabic voice. */
export function mountSpeak(): void {
  if (!("speechSynthesis" in window)) return;
  const refresh = () => {
    let broken = false;
    try {
      broken = localStorage.getItem(BROKEN) === "1";
    } catch {
      /* Offer it. */
    }
    document.documentElement.classList.toggle(
      "has-arabic-voice",
      !broken && Boolean(arabicVoice()),
    );
  };
  refresh();
  speechSynthesis.addEventListener?.("voiceschanged", refresh);
}
