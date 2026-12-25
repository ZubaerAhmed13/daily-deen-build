import { fullSurahUrl } from "./continuous.ts";
import { validateReciter } from "./catalog.ts";
import type { ReciterId } from "./catalog.ts";
import { L } from "../core/language.ts";
export const LISTENING_KEY = "islamic-companion.listening.v1";
export interface ListeningPosition {
  version: 1;
  id: string;
  chapter: number;
  reciter: ReciterId;
  recording: string;
  position: number;
  duration: number;
  savedAt: number;
}
type Store = Pick<Storage, "getItem" | "setItem">;
export function validateListeningPosition(input: unknown): ListeningPosition {
  const p = input as ListeningPosition;
  if (
    !p ||
    p.version !== 1 ||
    typeof p.id !== "string" ||
    !/^[A-Za-z0-9-]{1,80}$/.test(p.id) ||
    !Number.isFinite(p.position) ||
    !Number.isFinite(p.duration) ||
    p.duration > 18000 ||
    p.position < 5 ||
    p.position >= p.duration - 2 ||
    !Number.isFinite(p.savedAt) ||
    p.savedAt < 0
  )
    throw Error("Invalid saved listening position.");
  const reciter = validateReciter(p.reciter);
  if (p.recording !== fullSurahUrl(p.chapter, reciter))
    throw Error("Saved position belongs to a different recording.");
  return {
    version: 1,
    id: p.id,
    chapter: p.chapter,
    reciter,
    recording: p.recording,
    position: p.position,
    duration: p.duration,
    savedAt: p.savedAt,
  };
}
export function readListeningPosition(storage: Pick<Storage, "getItem">): {
  position: ListeningPosition | null;
  warning: string | null;
  unreadable?: boolean;
  clearedId?: string;
} {
  try {
    const raw = storage.getItem(LISTENING_KEY);
    if (raw === null || raw === "null")
      return { position: null, warning: null };
    const value = JSON.parse(raw);
    if (
      value?.version === 1 &&
      value.cleared === true &&
      typeof value.id === "string" &&
      /^[A-Za-z0-9-]{1,80}$/.test(value.id)
    )
      return { position: null, warning: null, clearedId: value.id };
    return { position: validateListeningPosition(value), warning: null };
  } catch {
    return {
      position: null,
      unreadable: true,
      warning: L(
        "Saved listening position could not be read. It was not overwritten; use Backup & recovery in Settings.",
        "সংরক্ষিত শোনার অবস্থান পড়া যায়নি। আগের তথ্য বদলানো হয়নি; সেটিংসের ব্যাকআপ ও তথ্য পুনরুদ্ধার ব্যবহার করুন।",
      ),
    };
  }
}
export function saveListeningPosition(
  storage: Store,
  input: ListeningPosition,
): string | null {
  const position = validateListeningPosition(input);
  const previous = readListeningPosition(storage);
  if (previous.warning) return previous.warning;
  try {
    storage.setItem(LISTENING_KEY, JSON.stringify(position));
    return null;
  } catch {
    return L(
      "Listening continues, but this browser could not save your position.",
      "শোনা চলবে, তবে ব্রাউজার শোনার অবস্থান সংরক্ষণ করতে পারেনি।",
    );
  }
}
export function clearListeningPosition(
  storage: Store,
  id?: string,
): string | null {
  const previous = readListeningPosition(storage);
  if (previous.warning) return previous.warning;
  if (!previous.position || (id && previous.position.id !== id)) return null;
  try {
    storage.setItem(
      LISTENING_KEY,
      JSON.stringify({ version: 1, cleared: true, id: previous.position.id }),
    );
    return null;
  } catch {
    return L(
      "Your saved listening position could not be cleared.",
      "সংরক্ষিত শোনার অবস্থান মুছতে পারেনি।",
    );
  }
}
