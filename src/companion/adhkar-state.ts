import { ADHKAR } from "./adhkar-data.ts";
import type { AdhkarSet } from "./adhkar-data.ts";

/** Today's counts only: a new day starts a new page. */
export const ADHKAR_KEY = "islamic-companion.adhkar.v1";
export interface AdhkarDay {
  date: string;
  counts: Record<string, number>;
}
type Reader = Pick<Storage, "getItem">;
export function readAdhkar(storage: Reader, today: string): AdhkarDay {
  try {
    const value = JSON.parse(storage.getItem(ADHKAR_KEY) ?? "null");
    if (
      value?.date === today &&
      value.counts &&
      typeof value.counts === "object"
    )
      return {
        date: today,
        counts: Object.fromEntries(
          Object.entries(value.counts).filter(
            (entry): entry is [string, number] =>
              Number.isSafeInteger(entry[1]) && (entry[1] as number) > 0,
          ),
        ),
      };
  } catch {
    /* A damaged page is simply a new page. */
  }
  return { date: today, counts: {} };
}
export const countOf = (day: AdhkarDay, set: AdhkarSet, id: string) =>
  day.counts[`${set}/${id}`] ?? 0;
export const doneIn = (day: AdhkarDay, set: AdhkarSet) =>
  ADHKAR[set].filter((item) => countOf(day, set, item.id) >= item.count).length;
export function setCount(
  storage: Pick<Storage, "getItem" | "setItem">,
  today: string,
  set: AdhkarSet,
  id: string,
  count: number,
): boolean {
  const day = readAdhkar(storage, today);
  if (count > 0) day.counts[`${set}/${id}`] = count;
  else delete day.counts[`${set}/${id}`];
  try {
    storage.setItem(ADHKAR_KEY, JSON.stringify(day));
    return true;
  } catch {
    return false;
  }
}
