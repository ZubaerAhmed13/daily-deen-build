import { readLibraryState, changeLibraryState, LIBRARY_KEY } from "./state.ts";
import type { LibraryState, LibraryCommand } from "./state.ts";
let unsaved: LibraryState | null = null;
const warning =
  "Reading changes work until this page is closed or reloaded, but this browser could not save them.";
export function readLibrarySession(storage: Pick<Storage, "getItem">) {
  return unsaved ? { state: unsaved, warning } : readLibraryState(storage);
}
export function createLibrarySession(
  storage: Pick<Storage, "getItem" | "setItem">,
) {
  function read() {
    return readLibrarySession(storage);
  }
  function change(command: LibraryCommand) {
    if (readLibraryState(storage).unreadable)
      throw Error(
        "Saved reading preferences are unreadable. Export a backup in Settings before resetting or restoring them. Nothing was overwritten.",
      );
    const state = changeLibraryState(read().state, command);
    try {
      storage.setItem(LIBRARY_KEY, JSON.stringify(state));
      unsaved = null;
      return { state, warning: null };
    } catch {
      unsaved = state;
      return { state, warning };
    }
  }
  return { read, change };
}
