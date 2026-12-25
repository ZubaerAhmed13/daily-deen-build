import { parseReference } from "./corpus.ts";
export const LIBRARY_KEY = "islamic-companion.library.v1";
export interface LibraryState {
  version: 1;
  bookmarks: string[];
  readingPlace: string | null;
  /** Pixels. */
  arabicSize: number;
  showTranslation: boolean;
  /** Added later, so older saved preferences go without them. */
  meaningSize?: number;
  showArabic?: boolean;
  showSound?: boolean;
  showExplanation?: boolean;
  /** Warm paper colours on the Qur'an pages. */
  warmPage?: boolean;
}
export type Shown =
  | "showArabic"
  | "showSound"
  | "showTranslation"
  | "showExplanation"
  | "warmPage";
export const ARABIC_SIZES = [24, 52] as const;
export const MEANING_SIZES = [13, 25] as const;
const within = (value: unknown, [low, high]: readonly [number, number]) =>
  Number.isInteger(value) && Number(value) >= low && Number(value) <= high;
export type LibraryCommand =
  | { type: "bookmark" | "place"; ref: string }
  | { type: "size" | "meaning-size"; size: number }
  | { type: "show"; part: Shown; visible: boolean }
  | { type: "translation"; visible: boolean };
export function defaultLibraryState(): LibraryState {
  return {
    version: 1,
    bookmarks: [],
    readingPlace: null,
    arabicSize: 34,
    showTranslation: true,
  };
}
function valid(input: unknown): LibraryState {
  const s = input as LibraryState;
  if (
    !s ||
    s.version !== 1 ||
    !Array.isArray(s.bookmarks) ||
    s.bookmarks.length > 300 ||
    new Set(s.bookmarks).size !== s.bookmarks.length ||
    !s.bookmarks.every(
      (ref) => typeof ref === "string" && parseReference(ref)?.ref === ref,
    ) ||
    (s.readingPlace !== null &&
      (typeof s.readingPlace !== "string" ||
        parseReference(s.readingPlace)?.ref !== s.readingPlace)) ||
    !within(s.arabicSize, ARABIC_SIZES) ||
    (s.meaningSize !== undefined && !within(s.meaningSize, MEANING_SIZES)) ||
    typeof s.showTranslation !== "boolean" ||
    [s.showArabic, s.showSound, s.showExplanation, s.warmPage].some(
      (choice) => choice !== undefined && typeof choice !== "boolean",
    )
  )
    throw Error("Invalid saved reading preferences.");
  return { ...s, bookmarks: [...s.bookmarks] };
}
export function readLibraryState(storage: Pick<Storage, "getItem">): {
  state: LibraryState;
  warning: string | null;
  unreadable?: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(LIBRARY_KEY);
  } catch {
    return {
      state: defaultLibraryState(),
      warning: "Saved reading preferences could not be accessed.",
    };
  }
  try {
    return {
      state: raw !== null ? valid(JSON.parse(raw)) : defaultLibraryState(),
      warning: null,
    };
  } catch {
    return {
      state: defaultLibraryState(),
      unreadable: true,
      warning:
        "Saved reading preferences could not be read. The original value is protected; export a backup and recover it in Settings before saving new bookmarks.",
    };
  }
}
export function changeLibraryState(
  input: LibraryState,
  command: LibraryCommand,
): LibraryState {
  const s = valid(input);
  if (command.type === "bookmark" || command.type === "place") {
    const ref = parseReference(command.ref)?.ref;
    if (!ref) throw Error("Choose an existing surah and ayah.");
    if (command.type === "place") s.readingPlace = ref;
    else if (s.bookmarks.includes(ref))
      s.bookmarks = s.bookmarks.filter((r) => r !== ref);
    else {
      if (s.bookmarks.length === 300)
        throw Error(
          "You have 300 saved verses. Remove one before adding another.",
        );
      s.bookmarks.push(ref);
    }
  } else if (command.type === "size") s.arabicSize = command.size;
  else if (command.type === "meaning-size") s.meaningSize = command.size;
  else if (command.type === "show") s[command.part] = command.visible;
  else if (command.type === "translation") s.showTranslation = command.visible;
  return valid(s);
}
