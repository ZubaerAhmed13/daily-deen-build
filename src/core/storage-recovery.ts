import { validateRecent } from "../library/recent.ts";
import { CLOCK_KEY } from "./dates.ts";
import { validateDhikrDays } from "./dhikr-day.ts";
import { HADITH_SAVED_KEY } from "../hadith/saved.ts";
import { validateSettings, SETTINGS_KEY, TABLE_KEY } from "./settings.ts";
import { parseTimetable } from "./timetable.ts";
import { RECORD_KEY, readRecords } from "../planner/records.ts";
import { LIBRARY_KEY, readLibraryState } from "../library/state.ts";
import { DHIKR_KEY, LEGACY_DHIKR_KEY, readDhikr } from "./dhikr.ts";
import { RAMADAN_KEY, readRamadanPolicies } from "./ramadan.ts";
import { AUDIO_KEY, readAudioPreferences } from "../audio/catalog.ts";
import { LANGUAGE_KEY } from "./language.ts";
import { LISTENING_KEY, readListeningPosition } from "../audio/listening.ts";
import { TRAVEL_KEY } from "./travel.ts";
import { STUDY_KEY, readStudy } from "../library/study-state.ts";
import {
  PRAYER_PRACTICE_KEY,
  readPractice,
} from "../learning/practice-state.ts";

export const BACKUP_KEYS = [
  SETTINGS_KEY,
  TABLE_KEY,
  RECORD_KEY,
  LIBRARY_KEY,
  DHIKR_KEY,
  LEGACY_DHIKR_KEY,
  RAMADAN_KEY,
  AUDIO_KEY,
  LISTENING_KEY,
  LANGUAGE_KEY,
  TRAVEL_KEY,
  PRAYER_PRACTICE_KEY,
  STUDY_KEY,
  "islamic-companion.widgets.v1",
  HADITH_SAVED_KEY,
  "islamic-companion.goals.v1",
  "islamic-companion.english.v1",
  "islamic-companion.moon.v1",
  "islamic-companion.pronunciation.v1",
  "islamic-companion.quran-recent.v1",
  "islamic-companion.dhikr-days.v1",
  "islamic-companion.school.v1",
  CLOCK_KEY,
] as const;
export type BackupKey = (typeof BACKUP_KEYS)[number];
export interface PersonalBackup {
  format: "islamic-companion-backup";
  version: 1;
  createdAt: string;
  items: Partial<Record<BackupKey, string>>;
}
const knownKeys = new Set<string>(BACKUP_KEYS);
const maxBytes = 4_500_000;
const testStore = (key: string, value: string) => ({
  getItem: (name: string) => (name === key ? value : null),
});

export function checkStoredValue(key: string, raw: string) {
  if (!knownKeys.has(key) || typeof raw !== "string")
    throw Error("Unknown backup entry.");
  const store = testStore(key, raw);
  if (key === SETTINGS_KEY) validateSettings(JSON.parse(raw));
  else if (key === TABLE_KEY) parseTimetable(raw);
  else if (key === RECORD_KEY) {
    if (readRecords(store).warning) throw Error("Invalid prayer records.");
  } else if (key === LIBRARY_KEY) {
    if (readLibraryState(store).warning)
      throw Error("Invalid reading records.");
  } else if (key === DHIKR_KEY || key === LEGACY_DHIKR_KEY) {
    if (readDhikr(store).warning) throw Error("Invalid dhikr counts.");
  } else if (key === RAMADAN_KEY) {
    if (readRamadanPolicies(store).warning)
      throw Error("Invalid Ramadan dates.");
  } else if (key === AUDIO_KEY) {
    if (readAudioPreferences(store).warning) throw Error("Invalid audio.");
  } else if (key === LISTENING_KEY) {
    if (readListeningPosition(store).warning)
      throw Error("Invalid listening position.");
  } else if (key === PRAYER_PRACTICE_KEY) {
    if (readPractice(store).warning) throw Error("Invalid prayer practice.");
  } else if (key === STUDY_KEY) {
    if (readStudy(store).warning) throw Error("Invalid Qur’an practice.");
  } else if (key === LANGUAGE_KEY) {
    if (raw !== "en" && raw !== "bn") throw Error("Invalid language.");
  } else if (key === HADITH_SAVED_KEY) {
    if (!Array.isArray(JSON.parse(raw))) throw Error("Invalid saved hadiths.");
  } else if (key === "islamic-companion.goals.v1") {
    const goals = JSON.parse(raw);
    if (!goals?.owed || typeof goals.owed !== "object")
      throw Error("Invalid goals.");
  } else if (key === "islamic-companion.english.v1") {
    if (raw !== "easy" && raw !== "pickthall")
      throw Error("Invalid translation choice.");
  } else if (key === "islamic-companion.moon.v1") {
    if (!["moon", "saudi", "diyanet"].includes(JSON.parse(raw)?.follow))
      throw Error("Invalid calendar choice.");
  } else if (key === "islamic-companion.dhikr-days.v1") {
    validateDhikrDays(JSON.parse(raw));
  } else if (key === "islamic-companion.pronunciation.v1") {
    if (!["easy", "detailed", "off"].includes(raw))
      throw Error("Invalid pronunciation choice.");
  } else if (key === "islamic-companion.quran-recent.v1") {
    validateRecent(JSON.parse(raw));
  } else if (key === "islamic-companion.school.v1") {
    if (!["hanafi", "shafii", "maliki", "hanbali"].includes(raw))
      throw Error("Invalid prayer school.");
  } else if (key === CLOCK_KEY) {
    if (raw !== "12" && raw !== "24") throw Error("Invalid clock.");
  } else if (key === TRAVEL_KEY) {
    if (raw !== "true" && raw !== "false")
      throw Error("Invalid location preference.");
  } else {
    const widgets = JSON.parse(raw);
    if (
      !widgets ||
      typeof widgets !== "object" ||
      Array.isArray(widgets) ||
      Object.entries(widgets).some(
        ([key, val]) =>
          !["verse", "hadith", "dua", "name", "adhan"].includes(key) ||
          typeof val !== "boolean",
      )
    )
      throw Error("Invalid home widgets.");
  }
}

export function unreadableKeys(storage: Pick<Storage, "getItem">): BackupKey[] {
  return BACKUP_KEYS.filter((key) => {
    const value = storage.getItem(key);
    if (value === null) return false;
    try {
      checkStoredValue(key, value);
      return false;
    } catch {
      return true;
    }
  });
}

export function exportBackup(
  storage: Pick<Storage, "getItem">,
  now: Date = new Date(),
): string {
  const items: PersonalBackup["items"] = {};
  for (const key of BACKUP_KEYS) {
    const value = storage.getItem(key);
    if (value !== null) items[key] = value;
  }
  const text = JSON.stringify({
    format: "islamic-companion-backup",
    version: 1,
    createdAt: now.toISOString(),
    items,
  } satisfies PersonalBackup);
  if (new TextEncoder().encode(text).byteLength > maxBytes)
    throw Error("Backup exceeds 4.5 MB.");
  return text;
}

export function parseBackup(text: string): PersonalBackup {
  if (
    typeof text !== "string" ||
    new TextEncoder().encode(text).byteLength > maxBytes
  )
    throw Error("Choose a backup smaller than 4.5 MB.");
  const value = JSON.parse(text) as PersonalBackup;
  if (
    !value ||
    value.format !== "islamic-companion-backup" ||
    value.version !== 1 ||
    typeof value.createdAt !== "string" ||
    !Number.isFinite(Date.parse(value.createdAt)) ||
    !value.items ||
    typeof value.items !== "object" ||
    Array.isArray(value.items)
  )
    throw Error("Not a Daily Deen backup.");
  for (const [key, raw] of Object.entries(value.items)) {
    try {
      checkStoredValue(key, raw);
    } catch {
      throw Error(
        "The entry " +
          key +
          " cannot be safely restored. The downloaded backup retains its original bytes.",
      );
    }
  }
  return value;
}

export function restoreBackup(storage: Storage, backup: PersonalBackup) {
  const checked = parseBackup(JSON.stringify(backup));
  const previous = new Map<string, string | null>();
  for (const key of Object.keys(checked.items))
    previous.set(key, storage.getItem(key));
  const written: string[] = [];
  try {
    for (const [key, value] of Object.entries(checked.items)) {
      storage.setItem(key, value);
      written.push(key);
    }
  } catch {
    for (const key of written.reverse()) {
      try {
        const old = previous.get(key);
        if (old === null) storage.removeItem(key);
        else if (old !== undefined) storage.setItem(key, old);
      } catch {
        /* A previous downloaded backup is required if rollback is blocked. */
      }
    }
    throw Error(
      "Restore interrupted. Preserve your downloaded backup and check storage availability.",
    );
  }
}
