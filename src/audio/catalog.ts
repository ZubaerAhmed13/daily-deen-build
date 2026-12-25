import { SURAH_COUNTS } from "../library/counts.ts";
import { parseReference } from "../library/corpus.ts";
import { DUAS } from "../library/duas.ts";
export const ADHAN_RECORDING_URL =
  "https://cdn.aladhan.com/audio/adhans/a1.mp3";

export const RECITERS = {
  alafasy: {
    name: "Mishary Rashid Alafasy",
    edition: "ar.alafasy",
    bitrate: 128,
    backup: "Alafasy_128kbps",
  },
  husary: {
    name: "Mahmoud Khalil Al-Husary",
    edition: "ar.husary",
    bitrate: 64,
    backup: "Husary_64kbps",
  },
  minshawi: {
    name: "Mohamed Siddiq Al-Minshawi · Mujawwad",
    edition: "ar.minshawimujawwad",
    bitrate: 64,
    backup: "Minshawy_Mujawwad_64kbps",
  },
  sudais: {
    name: "Abdul Rahman Al-Sudais",
    edition: "ar.abdurrahmaansudais",
    bitrate: 192,
    backup: "Abdurrahmaan_As-Sudais_192kbps",
  },
  abdulbasit: {
    name: "Abdul Basit Abdus-Samad · Murattal",
    edition: "ar.abdulbasitmurattal",
    bitrate: 192,
    backup: "Abdul_Basit_Murattal_192kbps",
  },
} as const;
export type ReciterId = keyof typeof RECITERS;
export type RepeatCount = 1 | 3 | 5 | "loop";
export interface AudioPreferences {
  version: 1;
  reciter: ReciterId;
  repeat: RepeatCount;
}
export const AUDIO_KEY = "islamic-companion.recitation.v1";
export function validateReciter(value: string): ReciterId {
  if (!Object.hasOwn(RECITERS, value))
    throw Error("Choose an available reciter.");
  return value as ReciterId;
}
export function validateRepeat(value: unknown): RepeatCount {
  if (![1, 3, 5, "loop"].includes(value as RepeatCount))
    throw Error("Choose one, three, five, or continuous repetitions.");
  return value as RepeatCount;
}
export function globalAyahNumber(ref: string): number {
  const r = parseReference(ref);
  if (!r) throw Error("Choose an existing Qur’an ayah.");
  return (
    SURAH_COUNTS.slice(0, r.surah - 1).reduce<number>(
      (sum, count) => sum + count,
      0,
    ) + r.ayah
  );
}
export function audioUrl(ref: string, reciter: ReciterId): string {
  const r = RECITERS[validateReciter(reciter)];
  return `https://cdn.islamic.network/quran/audio/${r.bitrate}/${r.edition}/${globalAyahNumber(ref)}.mp3`;
}
/** The same recording from EveryAyah.com, for when the first source is down. */
export function backupAudioUrl(ref: string, reciter: ReciterId): string {
  const verse = parseReference(ref);
  if (!verse) throw Error("Choose an existing Qur’an ayah.");
  const three = (n: number) => String(n).padStart(3, "0");
  return `https://everyayah.com/data/${RECITERS[validateReciter(reciter)].backup}/${three(verse.surah)}${three(verse.ayah)}.mp3`;
}
export function validateQueue(refs: readonly string[]): string[] {
  if (!Array.isArray(refs) || !refs.length || refs.length > 286)
    throw Error("Choose a passage of 1–286 ayat.");
  return refs.map((ref) => {
    const r = typeof ref === "string" ? parseReference(ref) : null;
    if (!r) throw Error("Choose an existing Qur’an ayah.");
    return `${r.surah}:${r.ayah}`;
  });
}
export function queueForSurah(ref: string): string[] {
  const r = parseReference(ref);
  if (!r) throw Error("Choose an existing Qur’an ayah.");
  return Array.from(
    { length: SURAH_COUNTS[r.surah - 1] - r.ayah + 1 },
    (_, i) => `${r.surah}:${r.ayah + i}`,
  );
}
export function queueForDua(id: string): string[] {
  const dua = DUAS.find((d) => d.id === id);
  if (!dua) throw Error("Choose an available Qur’anic dua passage.");
  return validateQueue(dua.refs);
}
function preferences(input: unknown): AudioPreferences {
  const p = input as AudioPreferences;
  if (!p || p.version !== 1)
    throw Error("Saved recitation preferences could not be read.");
  return {
    version: 1,
    reciter: validateReciter(p.reciter),
    repeat: validateRepeat(p.repeat),
  };
}
export function readAudioPreferences(storage: Pick<Storage, "getItem">): {
  preferences: AudioPreferences;
  warning: string | null;
} {
  const fallback: AudioPreferences = {
    version: 1,
    reciter: "alafasy",
    repeat: 1,
  };
  try {
    const raw = storage.getItem(AUDIO_KEY);
    return {
      preferences: raw ? preferences(JSON.parse(raw)) : fallback,
      warning: null,
    };
  } catch {
    return {
      preferences: fallback,
      warning:
        "Saved recitation preferences could not be read. Alafasy and one repetition are selected.",
    };
  }
}
export function saveAudioPreferences(
  storage: Pick<Storage, "setItem">,
  input: AudioPreferences,
): string | null {
  const p = preferences(input);
  try {
    storage.setItem(AUDIO_KEY, JSON.stringify(p));
    return null;
  } catch {
    return "Your reciter and repetition choices work for this session, but this browser could not save them.";
  }
}
