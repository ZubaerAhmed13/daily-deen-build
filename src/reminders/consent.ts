import { readSettings, TABLE_KEY } from "../core/settings.ts";
import { parseTimetable } from "../core/timetable.ts";
import type { Settings, Timetable } from "../core/types.ts";
export const REMINDERS_KEY = "islamic-companion.reminders.v1";
export function currentConsent(
  storage: Pick<Storage, "getItem">,
  token: string,
  consent: string,
): boolean {
  try {
    const s = JSON.parse(storage.getItem(REMINDERS_KEY) ?? "null");
    return s?.enabled === true && s.token === token && s.consent === consent;
  } catch {
    return false;
  }
}

export function currentTimingSource(
  storage: Pick<Storage, "getItem">,
  settings: Settings,
  table: Timetable | null,
): boolean {
  try {
    const loaded = readSettings(storage);
    if (!loaded.confirmed) return false;
    let saved = loaded.settings;
    const raw = saved.mode === "published" ? storage.getItem(TABLE_KEY) : null;
    const savedTable = raw ? parseTimetable(raw) : null;
    if (saved.mode === "published" && savedTable)
      saved = { ...saved, location: savedTable.location };
    return (
      JSON.stringify([
        settings,
        settings.mode === "published" ? table : null,
      ]) === JSON.stringify([saved, savedTable])
    );
  } catch {
    return false;
  }
}
