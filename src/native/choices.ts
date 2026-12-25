import { ADHAN_RECORDING_URL } from "../audio/catalog.ts";

/** What the Android app does at each prayer. Kept on this phone only. */
export const CHOICES_KEY = "islamic-companion.app-adhan.v1";
export const MODES = ["adhan", "note", "off"] as const;
export const LEADS = [0, 5, 10, 15, 20, 30] as const;
export const VOICES = [
  { name: "Ahmad al-Nafees", url: ADHAN_RECORDING_URL },
  {
    name: "Mishary Rashid Alafasy",
    url: "https://cdn.aladhan.com/audio/adhans/a4.mp3",
  },
  {
    name: "Hafiz Mustafa Özcan",
    url: "https://cdn.aladhan.com/audio/adhans/a2.mp3",
  },
];
export interface Choices {
  on: boolean;
  /** One of MODES for each of the five prayers. */
  modes: number[];
  /** Minutes of an early reminder; 0 for none. */
  before: number;
  evenSilent: boolean;
  voice: number;
  /** The invitation on the home page was answered. */
  asked: boolean;
}
export const defaults = (): Choices => ({
  on: false,
  modes: [0, 0, 0, 0, 0],
  before: 0,
  evenSilent: false,
  voice: 0,
  asked: false,
});
type Store = Pick<Storage, "getItem" | "setItem">;

export function readChoices(storage: Store): Choices {
  const plain = defaults();
  try {
    const saved = JSON.parse(storage.getItem(CHOICES_KEY) ?? "{}");
    const modes = saved.modes;
    return {
      on: saved.on === true,
      modes:
        Array.isArray(modes) &&
        modes.length === 5 &&
        modes.every((mode) => MODES[mode] !== undefined)
          ? modes
          : plain.modes,
      before: LEADS.includes(saved.before) ? saved.before : plain.before,
      evenSilent: saved.evenSilent === true,
      voice: VOICES[saved.voice] ? saved.voice : plain.voice,
      asked: saved.asked === true,
    };
  } catch {
    return plain;
  }
}
export const saveChoices = (storage: Store, choices: Choices) =>
  storage.setItem(CHOICES_KEY, JSON.stringify(choices));
