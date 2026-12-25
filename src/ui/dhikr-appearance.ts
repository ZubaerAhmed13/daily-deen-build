export const DHIKR_APPEARANCE_KEY = "islamic-companion.dhikr.appearance.v1";

export const BEAD_THEMES = [
  "obsidian",
  "pearl",
  "emerald",
  "amber",
  "sandstone",
  "wood",
] as const;

export type BeadTheme = (typeof BEAD_THEMES)[number];

export interface DhikrAppearance {
  theme: BeadTheme;
  sound: boolean;
}

export const DEFAULT_DHIKR_APPEARANCE: DhikrAppearance = {
  theme: "emerald",
  sound: false,
};

/** The persisted total never resets when a personal target is reached. */
export function dhikrLoopProgress(total: number, target: number) {
  if (
    !Number.isSafeInteger(total) ||
    total < 0 ||
    !Number.isSafeInteger(target) ||
    target < 1
  )
    throw Error("Invalid counter progress.");
  const loop = total === 0 ? 1 : Math.ceil(total / target);
  const inLoop = total === 0 ? 0 : ((total - 1) % target) + 1;
  return { loop, inLoop, percent: (inLoop / target) * 100, total };
}

export function readDhikrAppearance(
  storage: Pick<Storage, "getItem">,
): DhikrAppearance {
  try {
    const raw = storage.getItem(DHIKR_APPEARANCE_KEY);
    if (raw === null) return { ...DEFAULT_DHIKR_APPEARANCE };
    const value: unknown = JSON.parse(raw);
    if (
      typeof value !== "object" ||
      value === null ||
      !("theme" in value) ||
      !("sound" in value) ||
      !BEAD_THEMES.includes(value.theme as BeadTheme) ||
      typeof value.sound !== "boolean"
    )
      return { ...DEFAULT_DHIKR_APPEARANCE };
    return { theme: value.theme as BeadTheme, sound: value.sound };
  } catch {
    return { ...DEFAULT_DHIKR_APPEARANCE };
  }
}

export function saveDhikrAppearance(
  storage: Pick<Storage, "setItem">,
  preference: DhikrAppearance,
): boolean {
  try {
    storage.setItem(DHIKR_APPEARANCE_KEY, JSON.stringify(preference));
    return true;
  } catch {
    return false;
  }
}
