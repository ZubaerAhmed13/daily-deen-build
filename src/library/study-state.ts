import { parseReference } from "./corpus.ts";

export const STUDY_KEY = "islamic-companion.quran-study.v1";
export interface StudyState {
  version: 1;
  reviewed: string[];
}
export const emptyStudy = (): StudyState => ({ version: 1, reviewed: [] });
export function validateStudy(input: unknown): StudyState {
  const state = input as StudyState;
  if (
    !state ||
    state.version !== 1 ||
    !Array.isArray(state.reviewed) ||
    state.reviewed.length > 6236 ||
    new Set(state.reviewed).size !== state.reviewed.length ||
    !state.reviewed.every(
      (ref) => typeof ref === "string" && parseReference(ref)?.ref === ref,
    )
  )
    throw Error("Invalid Qur’an practice progress.");
  return { version: 1, reviewed: [...state.reviewed] };
}
type ReadStore = Pick<Storage, "getItem">;
export function readStudy(storage: ReadStore): {
  state: StudyState;
  warning: string | null;
  unreadable: boolean;
} {
  try {
    const raw = storage.getItem(STUDY_KEY);
    return {
      state: raw === null ? emptyStudy() : validateStudy(JSON.parse(raw)),
      warning: null,
      unreadable: false,
    };
  } catch {
    return {
      state: emptyStudy(),
      unreadable: true,
      warning:
        "Your saved Qur’an practice could not be read. The original data was not overwritten; export a backup in Settings before recovering it.",
    };
  }
}
export function changeStudy(
  state: StudyState,
  ref: string,
  reviewed: boolean,
): StudyState {
  const copy = validateStudy(state);
  const parsed = parseReference(ref);
  if (!parsed || parsed.ref !== ref || typeof reviewed !== "boolean")
    throw Error("Choose an existing ayah.");
  copy.reviewed = copy.reviewed.filter((r) => r !== ref);
  if (reviewed) copy.reviewed.push(ref);
  return validateStudy(copy);
}
export function saveStudy(
  storage: Pick<Storage, "getItem" | "setItem">,
  state: StudyState,
): string | null {
  const old = readStudy(storage);
  if (old.unreadable) return old.warning;
  try {
    storage.setItem(STUDY_KEY, JSON.stringify(validateStudy(state)));
    return null;
  } catch {
    return "Practice progress could not be saved on this device. The current lesson remains available.";
  }
}
