import {
  readRecords,
  changeRecord,
  rebaseRecordEdits,
  RECORD_KEY,
} from "./records.ts";
import type { RecordEdit, RecordCommand } from "./records.ts";
// Keep only the latest local operation per date/prayer. Other tabs own their
// changes; a recovered write must never replace them with an old snapshot.
const unsaved = new WeakMap<object, Map<string, RecordEdit>>();
const warning =
  "Prayer records work until this page is closed or reloaded, but this browser could not save them.";
export function createRecordSession(
  storage: Pick<Storage, "getItem" | "setItem">,
) {
  function read() {
    const saved = readRecords(storage),
      edits = unsaved.get(storage);
    if (!edits) return saved;
    try {
      return {
        state: rebaseRecordEdits(saved.state, edits.values()),
        warning: [saved.warning, warning].filter(Boolean).join(" "),
      };
    } catch (error) {
      return {
        state: saved.state,
        warning: `Unsaved edits are still held on this page but cannot be combined with saved records: ${(error as Error).message} Free space in another tab, then try again.`,
      };
    }
  }
  function change(command: RecordCommand, zone: string, now: Date) {
    const saved = readRecords(storage),
      pending = unsaved.get(storage);
    if (saved.unreadable)
      throw Error(
        "Your saved prayer history is unreadable. Export a backup in Settings before resetting or restoring it. Nothing was overwritten.",
      );
    const current = pending
      ? rebaseRecordEdits(saved.state, pending.values())
      : saved.state;
    const state = changeRecord(current, command, zone, now);
    try {
      storage.setItem(RECORD_KEY, JSON.stringify(state));
      unsaved.delete(storage);
      return { state, warning: null };
    } catch {
      const edits = new Map(pending);
      edits.set(`${command.date}/${command.prayer}`, {
        date: command.date,
        prayer: command.prayer,
        entry: state.days[command.date]?.[command.prayer] ?? null,
      });
      unsaved.set(storage, edits);
      return { state, warning };
    }
  }
  return { read, change };
}
