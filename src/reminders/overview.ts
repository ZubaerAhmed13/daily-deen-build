import type { Settings, Timetable } from "../core/types.ts";
import { buildReminderSchedule, reminderFingerprint } from "./schedule.ts";
import type { ReminderChoices, ReminderEvent } from "./schedule.ts";
export interface ReminderSnapshot {
  enabled: boolean;
  deliveryPaused?: boolean;
  choices: ReminderChoices;
  expiresAt: number;
  fingerprint: string;
}
export interface ReminderOverview {
  state: "off" | "on" | "attention";
  reason: "off" | "paused" | "expired" | "source" | "unavailable" | "ready";
  next: ReminderEvent | null;
  timeZone: string;
  missingDays: number;
}
export function reminderOverview(
  settings: Settings,
  table: Timetable | null,
  saved: ReminderSnapshot | null,
  now: Date,
): ReminderOverview {
  const result: ReminderOverview = {
    state: "off",
    reason: "off",
    next: null,
    timeZone:
      settings.mode === "published" && table
        ? table.location.timeZone
        : settings.location.timeZone,
    missingDays: 0,
  };
  if (!saved?.enabled) return result;
  result.state = "attention";
  if (saved.deliveryPaused) return { ...result, reason: "paused" };
  if (!Number.isFinite(saved.expiresAt) || saved.expiresAt <= now.getTime())
    return { ...result, reason: "expired" };
  try {
    if (
      saved.fingerprint !== reminderFingerprint(settings, table, saved.choices)
    )
      return { ...result, reason: "source" };
    const schedule = buildReminderSchedule(settings, table, saved.choices, now);
    const next =
      schedule.events.find((e) => e.notifyAt < saved.expiresAt) ?? null;
    return {
      ...result,
      state: next ? "on" : "attention",
      reason: next ? "ready" : "unavailable",
      next,
      missingDays: schedule.missingDays,
    };
  } catch {
    return { ...result, reason: "unavailable" };
  }
}
