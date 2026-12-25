export const PRAYER_PRACTICE_KEY = "islamic-companion.prayer-practice.v1";
export type PracticeMode = "wudu" | "salah";
export type Rakats = 2 | 3 | 4;
export interface FocusPosition {
  mode: PracticeMode;
  rakats: Rakats;
  index: number;
}
export interface PracticeState {
  version: 1;
  completed: string[];
  focus: FocusPosition;
}
export interface PracticeCard {
  key: string;
  unit: number;
}
export type PracticeCommand =
  | { type: "mark"; key: string; checked: boolean }
  | { type: "focus"; focus: FocusPosition }
  | { type: "clear" };

const knownKeys = new Set([
  ...Array.from({ length: 9 }, (_, i) => `wudu-${i}`),
  ...Array.from({ length: 17 }, (_, i) => `salah-${i}`),
]);
export const defaultPractice = (): PracticeState => ({
  version: 1,
  completed: [],
  focus: { mode: "wudu", rakats: 2, index: 0 },
});

export function practiceSequence(
  mode: PracticeMode,
  rakats: Rakats,
): PracticeCard[] {
  if (mode === "wudu")
    return Array.from({ length: 9 }, (_, i) => ({ key: `wudu-${i}`, unit: 0 }));
  if (![2, 3, 4].includes(rakats)) throw Error("Invalid rak'ah selection");
  const steps: PracticeCard[] = [0, 1, 2, 3].map((i) => ({
    key: `salah-${i}`,
    unit: 0,
  }));
  for (let unit = 1; unit <= rakats; unit++) {
    const unitSteps = unit <= 2 ? [4, 5, 6, 7, 8, 9, 10] : [4, 6, 7, 8, 9, 10];
    steps.push(...unitSteps.map((i) => ({ key: `salah-${i}`, unit })));
    if (unit === 1) steps.push({ key: "salah-11", unit: 0 });
    if (unit === 2 && rakats > 2)
      steps.push({ key: "salah-12", unit: 0 }, { key: "salah-13", unit: 0 });
  }
  steps.push(
    { key: "salah-14", unit: 0 },
    { key: "salah-15", unit: 0 },
    { key: "salah-16", unit: 0 },
  );
  return steps;
}

function valid(input: unknown): PracticeState {
  const state = input as PracticeState;
  if (
    !state ||
    state.version !== 1 ||
    !Array.isArray(state.completed) ||
    state.completed.length > knownKeys.size ||
    !state.completed.every((k) => typeof k === "string" && knownKeys.has(k)) ||
    new Set(state.completed).size !== state.completed.length ||
    !state.focus ||
    !["wudu", "salah"].includes(state.focus.mode) ||
    ![2, 3, 4].includes(state.focus.rakats) ||
    !Number.isInteger(state.focus.index) ||
    state.focus.index < 0 ||
    state.focus.index >=
      practiceSequence(state.focus.mode, state.focus.rakats).length
  )
    throw Error("Invalid saved prayer practice");
  return {
    version: 1,
    completed: [...state.completed],
    focus: { ...state.focus },
  };
}
export function readPractice(storage: Pick<Storage, "getItem">): {
  state: PracticeState;
  warning: string | null;
  unreadable: boolean;
} {
  try {
    const raw = storage.getItem(PRAYER_PRACTICE_KEY);
    if (raw === null)
      return { state: defaultPractice(), warning: null, unreadable: false };
    if (raw.length > 4096) throw Error("Oversized practice state");
    return { state: valid(JSON.parse(raw)), warning: null, unreadable: false };
  } catch {
    return {
      state: defaultPractice(),
      warning:
        "Saved prayer lessons cannot be read. The original data is protected; use Settings to export a backup before recovery.",
      unreadable: true,
    };
  }
}
export function updatePractice(
  state: PracticeState,
  command: PracticeCommand,
): PracticeState {
  const s = valid(state);
  if (command.type === "clear") return defaultPractice();
  if (command.type === "focus") {
    s.focus = { ...command.focus };
    return valid(s);
  }
  if (!knownKeys.has(command.key) || typeof command.checked !== "boolean")
    throw Error("Unknown prayer lesson");
  s.completed = s.completed.filter((k) => k !== command.key);
  if (command.checked) s.completed.push(command.key);
  return valid(s);
}
export function savePractice(
  storage: Pick<Storage, "getItem" | "setItem">,
  state: PracticeState,
): string | null {
  if (readPractice(storage).unreadable)
    return "The saved lessons are unreadable. Nothing was overwritten.";
  try {
    storage.setItem(PRAYER_PRACTICE_KEY, JSON.stringify(valid(state)));
    return null;
  } catch {
    return "Practice was not saved. Check browser storage and export a backup.";
  }
}
