import { addDays } from "./dates.ts";

/** Counts per day, and the place in the set said after each prayer. */
export const DHIKR_DAY_KEY = "islamic-companion.dhikr-days.v1";
/** 33 · 33 · 34, as taught in Sahih Muslim 596. */
export const AFTER_PRAYER = [
  ["subhanallah", 33],
  ["alhamdulillah", 33],
  ["allahuakbar", 34],
] as const;
export interface DhikrDays {
  version: 1;
  mode: "one" | "prayer";
  /** How many of the hundred are done. */
  set: number;
  days: Record<string, number>;
}
const empty = (): DhikrDays => ({ version: 1, mode: "one", set: 0, days: {} });
export function validateDhikrDays(input: unknown): DhikrDays {
  const value = input as DhikrDays;
  if (
    value?.version !== 1 ||
    !["one", "prayer"].includes(value.mode) ||
    !Number.isInteger(value.set) ||
    value.set < 0 ||
    value.set > 100 ||
    typeof value.days !== "object" ||
    value.days === null ||
    Object.entries(value.days).some(
      ([day, count]) =>
        !/^\d{4}-\d\d-\d\d$/.test(day) ||
        !Number.isInteger(count) ||
        count < 0 ||
        count > 1_000_000,
    )
  )
    throw Error("Invalid daily dhikr.");
  return value;
}
export function readDhikrDays(storage: Pick<Storage, "getItem">): DhikrDays {
  try {
    const raw = storage.getItem(DHIKR_DAY_KEY);
    return raw ? validateDhikrDays(JSON.parse(raw)) : empty();
  } catch {
    return empty();
  }
}
/** Adds to today's count and keeps the last sixty days. */
export function countDay(
  value: DhikrDays,
  today: string,
  change: 1 | -1,
): DhikrDays {
  const oldest = addDays(today, -60);
  const days = Object.fromEntries(
    Object.entries(value.days).filter(([day]) => day >= oldest),
  );
  days[today] = Math.max(0, (days[today] ?? 0) + change);
  return { ...value, days };
}
/** Which phrase of the set comes now, and how far it is. */
export function setStep(done: number) {
  let before = 0;
  for (const [index, [phrase, target]] of AFTER_PRAYER.entries()) {
    if (done < before + target || index === AFTER_PRAYER.length - 1)
      return { index, phrase, target, count: done - before };
    before += target;
  }
  throw Error("unreachable");
}
export const week = (value: DhikrDays, today: string) =>
  Array.from({ length: 7 }, (_, index) => {
    const day = addDays(today, index - 6);
    return { day, count: value.days[day] ?? 0 };
  });
