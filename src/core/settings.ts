import { validateLocation } from "./location.ts";
import { EVENT_IDS, METHODS } from "./types.ts";
import type { Settings } from "./types.ts";
export const SETTINGS_KEY = "islamic-companion.settings.v1";
export const TABLE_KEY = "islamic-companion.timetable.v1";
export const defaults: Settings = {
  location: {
    name: "Worms, Germany",
    latitude: 49.632,
    longitude: 8.359,
    timeZone: "Europe/Berlin",
  },
  method: "MWL",
  asr: "standard",
  highLatitude: "seventh",
  mode: "calculated",
  adjustments: { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
};
export function validateSettings(input: unknown): Settings {
  if (!input || typeof input !== "object") throw Error("Settings are missing.");
  const s = input as Settings;
  if (
    !Object.hasOwn(METHODS, s.method) ||
    !["standard", "hanafi"].includes(s.asr) ||
    !["seventh", "middle", "angle"].includes(s.highLatitude) ||
    !["calculated", "published"].includes(s.mode)
  )
    throw Error("Invalid calculation settings.");
  const adjustments = { ...defaults.adjustments };
  for (const id of EVENT_IDS) {
    const n = s.adjustments?.[id];
    if (!Number.isInteger(n) || Math.abs(n) > 60)
      throw Error("Adjustments must be whole minutes from −60 to 60.");
    adjustments[id] = n;
  }
  return {
    location: validateLocation(s.location),
    method: s.method,
    asr: s.asr,
    highLatitude: s.highLatitude,
    mode: s.mode,
    adjustments,
  };
}
export function readSettings(storage: Pick<Storage, "getItem">): {
  settings: Settings;
  warning: string | null;
  unreadable?: boolean;
  confirmed: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(SETTINGS_KEY);
  } catch {
    return {
      settings: structuredClone(defaults),
      confirmed: false,
      warning: "Saved settings could not be accessed in this browser.",
    };
  }
  try {
    return {
      settings:
        raw !== null
          ? validateSettings(JSON.parse(raw))
          : structuredClone(defaults),
      confirmed: raw !== null,
      warning: null,
    };
  } catch {
    return {
      settings: structuredClone(defaults),
      confirmed: false,
      unreadable: true,
      warning:
        "Saved settings are unreadable. Defaults are shown without replacing the original. Export a backup and recover the settings in Settings.",
    };
  }
}
export function saveSettings(
  storage: Pick<Storage, "setItem"> & Partial<Pick<Storage, "getItem">>,
  settings: Settings,
): string | null {
  if (storage.getItem && readSettings(storage as Storage).unreadable)
    return "Settings were NOT saved because the previous value is unreadable. Export a backup in Settings before recovering it.";
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(validateSettings(settings)));
    return null;
  } catch {
    return "Your changes work for this session, but this browser could not save them.";
  }
}

export function applySettingsEdit(
  current: Settings,
  section: "location" | "prayer",
  data: FormData,
  table: import("./types.ts").Timetable | null,
): Settings {
  const next = structuredClone(current);
  const required = (key: string): string => {
    const value = data.get(key);
    if (typeof value !== "string" || !value.trim())
      throw Error(
        "A required setting is missing. Review this page before saving.",
      );
    return value;
  };
  if (section === "location") {
    if (current.mode === "published")
      throw Error(
        "Your mosque timetable owns this location. Change the timing source in Prayer calculation first.",
      );
    next.location = validateLocation({
      name: required("location-name"),
      latitude: Number(required("latitude")),
      longitude: Number(required("longitude")),
      timeZone: required("timezone"),
    });
  } else {
    const mode = required("mode");
    if (mode !== "published" && mode !== "calculated")
      throw Error("Choose a timing source.");
    next.mode = mode;
    if (mode === "published") {
      if (!table) throw Error("Enter a mosque timetable before using it.");
      next.location = table.location;
    } else {
      next.method = required("method") as Settings["method"];
      next.asr = required("asr") as Settings["asr"];
      next.highLatitude = required("highLatitude") as Settings["highLatitude"];
      for (const id of EVENT_IDS)
        next.adjustments[id] = Number(required("offset-" + id));
    }
  }
  return validateSettings(next);
}
