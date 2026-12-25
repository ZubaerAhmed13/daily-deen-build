import { addDays } from "../core/dates.ts";
import { PRAYERS } from "../planner/records.ts";
import type { RecordState } from "../planner/records.ts";

/** Reading plan, and prayers still to be made up. Kept on this device. */
export const GOALS_KEY = "islamic-companion.goals.v1";
export const TOTAL = 6236;
export const OWED = [...PRAYERS, "witr", "fast"] as const;
export type Owed = (typeof OWED)[number];
export interface Plan {
  start: string;
  days: number;
  /** Verses read so far, counted from 1:1. */
  read: number;
  /** Today's share is fixed when the day begins, so it never moves. */
  today: { date: string; from: number; to: number };
}
export interface Goals {
  plan: Plan | null;
  finished: number;
  owed: Record<Owed, number>;
  madeUp: number;
}
export const emptyGoals = (): Goals => ({
  plan: null,
  finished: 0,
  owed: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0, fast: 0 },
  madeUp: 0,
});
const whole = (value: unknown, max: number): number =>
  Number.isSafeInteger(value) && (value as number) >= 0
    ? Math.min(value as number, max)
    : 0;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
export function parseGoals(raw: string | null): Goals {
  const goals = emptyGoals();
  if (!raw) return goals;
  const value = JSON.parse(raw);
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw Error("Invalid goals");
  for (const id of OWED) goals.owed[id] = whole(value.owed?.[id], 99999);
  goals.madeUp = whole(value.madeUp, 9999999);
  goals.finished = whole(value.finished, 9999);
  const plan = value.plan;
  if (
    plan &&
    DATE.test(plan.start) &&
    DATE.test(plan.today?.date) &&
    whole(plan.days, 3650) >= 1
  )
    goals.plan = {
      start: plan.start,
      days: whole(plan.days, 3650),
      read: whole(plan.read, TOTAL),
      today: {
        date: plan.today.date,
        from: whole(plan.today.from, TOTAL),
        to: whole(plan.today.to, TOTAL),
      },
    };
  return goals;
}
export function readGoals(storage: Pick<Storage, "getItem">): {
  goals: Goals;
  unreadable: boolean;
} {
  try {
    return { goals: parseGoals(storage.getItem(GOALS_KEY)), unreadable: false };
  } catch {
    return { goals: emptyGoals(), unreadable: true };
  }
}

const between = (from: string, to: string) =>
  Math.round(
    (Date.parse(to + "T12:00Z") - Date.parse(from + "T12:00Z")) / 864e5,
  );
export const daysLeft = (plan: Plan, today: string) =>
  Math.max(1, plan.days - between(plan.start, today));

/**
 * A fair share of what is left. Verses differ greatly in length, so shares
 * are measured in letters; `weight[i]` is the total up to and including verse
 * i. A late or early day simply spreads over the days that remain.
 */
export function share(
  weight: number[],
  read: number,
  left: number,
): { from: number; to: number } {
  const before = read ? weight[read - 1] : 0;
  const target = before + (weight[TOTAL - 1] - before) / Math.max(1, left);
  let to = read;
  while (to < TOTAL && weight[to] <= target) to++;
  // Always at least one verse, and stop at whichever end is nearer.
  if (to < TOTAL) {
    const below = to > read ? target - weight[to - 1] : Infinity;
    if (weight[to] - target < below) to++;
  }
  return { from: read, to: Math.max(Math.min(read + 1, TOTAL), to) };
}
export function forToday(plan: Plan, weight: number[], today: string): Plan {
  return plan.today.date === today
    ? plan
    : {
        ...plan,
        today: {
          date: today,
          ...share(weight, plan.read, daysLeft(plan, today)),
        },
      };
}
export function startPlan(
  weight: number[],
  today: string,
  days: number,
  read = 0,
): Plan {
  return {
    start: today,
    days,
    read,
    today: { date: today, ...share(weight, read, days) },
  };
}

/** What was recorded over a period, without guessing at what was not. */
export function prayerProgress(state: RecordState, end: string, days: number) {
  const result = PRAYERS.map((prayer) => ({
    prayer,
    onTime: 0,
    prayed: 0,
    madeUp: 0,
    excused: 0,
    empty: 0,
  }));
  for (let i = 0; i < days; i++) {
    const day = state.days[addDays(end, -i)];
    for (const row of result) {
      const entry = day?.[row.prayer];
      if (!entry) row.empty++;
      else if (entry.kind === "on-time") row.onTime++;
      else if (entry.kind === "made-up") row.madeUp++;
      else if (entry.kind === "excused") row.excused++;
      else row.prayed++;
    }
  }
  return result;
}
