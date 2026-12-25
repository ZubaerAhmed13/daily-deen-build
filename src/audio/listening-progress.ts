import {
  clearListeningPosition,
  readListeningPosition,
  saveListeningPosition,
  LISTENING_KEY,
} from "./listening.ts";
import { fullSurahUrl } from "./continuous.ts";
import { L } from "../core/language.ts";
import type { AudioSnapshot } from "./session.ts";
export type CheckpointLock = (work: () => void) => Promise<void>;
const browserLock: CheckpointLock = async (work) => {
  if (typeof navigator !== "undefined" && navigator.locks)
    await navigator.locks.request(LISTENING_KEY, { mode: "exclusive" }, work);
  else work(); // Older browsers retain best-effort identity checks.
};
interface Playback {
  id: string;
  initialOwners: Set<string | null>;
  resumedId: string;
  lastSaved: number;
  written: boolean;
  cleared: boolean;
}
export class ListeningProgress {
  private playback: Playback | null = null;
  warning = "";
  private storage: Pick<Storage, "getItem" | "setItem">;
  private changed: () => void;
  private now: () => number;
  private serialize: CheckpointLock;
  constructor(
    storage: Pick<Storage, "getItem" | "setItem">,
    changed: () => void,
    now = () => Date.now(),
    serialize = browserLock,
  ) {
    this.storage = storage;
    this.changed = changed;
    this.now = now;
    this.serialize = serialize;
  }
  begin(resumedId = "") {
    const previous = readListeningPosition(this.storage),
      owner = resumedId || previous.position?.id || previous.clearedId || null;
    // A queued flush from our previous track may acquire the lock after this begin.
    const initialOwners = new Set<string | null>([owner]);
    if (this.playback) {
      initialOwners.add(this.playback.id);
      if (!this.playback.written)
        for (const pendingOwner of this.playback.initialOwners)
          initialOwners.add(pendingOwner);
    }
    this.playback = {
      id: crypto.randomUUID(),
      initialOwners,
      resumedId,
      lastSaved: -Infinity,
      written: false,
      cleared: false,
    };
  }
  owns(id: string): boolean {
    const run = this.playback;
    return !!run && (run.written ? run.id === id : run.resumedId === id);
  }
  async update(state: AudioSnapshot, force = false): Promise<void> {
    const run = this.playback;
    if (
      !run ||
      state.mode !== "surah" ||
      !state.ref ||
      !Number.isFinite(state.duration) ||
      state.duration <= 0
    )
      return;
    // Capture both the track state and its writer before awaiting the browser lock.
    const snapshot = { ...state };
    try {
      await this.serialize(() => this.write(run, snapshot, force));
    } catch {
      this.warning = L(
        "Listening continues, but this browser could not save your position.",
        "শোনা চলবে, তবে ব্রাউজার শোনার অবস্থান সংরক্ষণ করতে পারেনি।",
      );
    }
  }
  private write(run: Playback, state: AudioSnapshot, force: boolean) {
    const previous = readListeningPosition(this.storage);
    if (previous.warning) {
      this.warning = previous.warning;
      return;
    }
    const owner = previous.position?.id ?? previous.clearedId ?? null;
    if (run.written ? owner !== run.id : !run.initialOwners.has(owner)) return;
    if (state.phase === "ended" || state.position >= state.duration - 2) {
      if (!run.cleared) {
        this.warning =
          clearListeningPosition(
            this.storage,
            run.written ? run.id : run.resumedId || run.id,
          ) ?? "";
        run.cleared = true;
        if (
          previous.position &&
          !this.warning &&
          readListeningPosition(this.storage).position === null
        )
          this.changed();
      }
      return;
    }
    if (
      state.position < 5 ||
      (!force && state.phase !== "playing") ||
      (!force && this.now() - run.lastSaved < 5000)
    )
      return;
    const chapter = Number(state.ref!.split(":")[0]);
    this.warning =
      saveListeningPosition(this.storage, {
        version: 1,
        id: run.id,
        chapter,
        reciter: state.reciter,
        recording: fullSurahUrl(chapter, state.reciter),
        position: state.position,
        duration: state.duration,
        savedAt: this.now(),
      }) ?? "";
    if (!this.warning) {
      run.lastSaved = this.now();
      run.written = true;
      run.cleared = false;
      this.changed();
    }
  }
}
