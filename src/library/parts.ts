import { L } from "../core/language.ts";
import { MECCAN, PART_COUNTS } from "./parts-data.ts";
import { SURAH_COUNTS } from "./counts.ts";

/** The other ways people find their place: by page, juz, hizb and ruku. */
export type PartKind = keyof typeof PART_COUNTS;
export const PARTS = Object.keys(PART_COUNTS) as PartKind[];
const starts = Object.fromEntries(
  PARTS.map((kind) => {
    let at = 0;
    const list = PART_COUNTS[kind].split(" ").map((count) => {
      const start = at;
      at += Number(count);
      return start;
    });
    return [kind, [...list, at]];
  }),
) as Record<PartKind, number[]>;

export const partTotal = (kind: PartKind) => starts[kind].length - 1;
/** Positions in the list of all ayat; the end is not included. */
export function partRange(
  kind: PartKind,
  number: number,
): { start: number; end: number } | null {
  return Number.isInteger(number) && number >= 1 && number <= partTotal(kind)
    ? { start: starts[kind][number - 1], end: starts[kind][number] }
    : null;
}
export const partAt = (kind: PartKind, position: number): number =>
  starts[kind].findLastIndex((start) => start <= position) + 1;
/** The position of an ayah among all 6,236. */
export function positionOf(surah: number, ayah: number): number {
  let at = ayah - 1;
  for (let i = 0; i < surah - 1; i++) at += SURAH_COUNTS[i];
  return at;
}
export const isMeccan = (surah: number) => MECCAN[surah - 1] === "1";
export const partName = (kind: PartKind | "surah"): string =>
  ({
    surah: L("Surah", "সূরা"),
    page: L("Page", "পাতা"),
    juz: L("Juz", "পারা"),
    hizb: L("Hizb", "হিযব"),
    ruku: L("Ruku", "রুকু"),
  })[kind];
export const revealed = (surah: number): string =>
  isMeccan(surah) ? L("Meccan", "মাক্কি") : L("Medinan", "মাদানি");
