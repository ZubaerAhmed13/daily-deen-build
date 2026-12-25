import { SURAH_COUNTS } from "../library/counts.ts";
import { validateReciter } from "./catalog.ts";
import type { ReciterId } from "./catalog.ts";
export const FULL_RECORDINGS = {
  alafasy: { read: 123, folder: "mishary-alafasy/r1" },
  husary: { read: 118, folder: "mahmoud-husary/r1" },
  minshawi: { read: 113, folder: "muhammad-minshawi/r2" },
  sudais: { read: 54, folder: "abdulrahman-sudais/r1" },
  abdulbasit: { read: 53, folder: "abdulbasit-abdulsamad/r3" },
} as const;
export interface AyahTiming {
  ayah: number;
  start: number;
  end: number;
}
export function fullSurahUrl(chapter: number, reciter: ReciterId): string {
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 114)
    throw Error("Choose an existing surah.");
  return `https://cdn.mp3quran.net/audio/${FULL_RECORDINGS[validateReciter(reciter)].folder}/${String(chapter).padStart(3, "0")}.mp3`;
}
export function parseTimings(input: unknown, chapter: number): AyahTiming[] {
  if (!Array.isArray(input) || input.length !== SURAH_COUNTS[chapter - 1])
    throw Error("Verse timings unavailable for this recording.");
  let end = 0;
  return input.map((x, i) => {
    if (
      !Array.isArray(x) ||
      x.length !== 3 ||
      x[0] !== i + 1 ||
      !Number.isFinite(x[1]) ||
      !Number.isFinite(x[2]) ||
      x[1] < end ||
      x[2] <= x[1] ||
      x[2] > 18000
    )
      throw Error("Verse timings unavailable for this recording.");
    end = x[2];
    return { ayah: x[0], start: x[1], end: x[2] };
  });
}
let catalog: Promise<Record<string, Record<string, unknown>>> | null = null;
export async function loadSurahTimings(
  chapter: number,
  reciter: ReciterId,
): Promise<AyahTiming[]> {
  const request = (catalog ??= fetch(
    `${import.meta.env.BASE_URL}content/audio-timings.json`,
  )
    .then(async (r) => {
      if (!r.ok) throw Error("Verse timings unavailable.");
      return (await r.json()).timings;
    })
    .catch((e) => {
      catalog = null;
      throw e;
    }));
  return parseTimings((await request)[reciter]?.[chapter], chapter);
}
