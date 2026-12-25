export const RECORD_KEY = "islamic-companion.records.v1";
import { addDays, dateKey, validDate } from "../core/dates.ts";
import { LABELS } from "../core/types.ts";
export const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export type PrayerId = (typeof PRAYERS)[number];
export type PrayerRecordKind = "on-time" | "made-up" | "excused";
export interface PrayerRecord {
  at: string;
  zone: string;
  /** Missing on older entries intentionally means timing was not specified. */
  kind?: PrayerRecordKind;
}
export interface RecordState {
  version: 1;
  days: Record<string, Partial<Record<PrayerId, PrayerRecord>>>;
}
export interface RecordCommand {
  date: string;
  prayer: PrayerId;
  recorded: boolean;
  kind?: PrayerRecordKind | "unspecified";
}
export interface RecordEdit {
  date: string;
  prayer: PrayerId;
  entry: PrayerRecord | null;
}
export const emptyRecords = (): RecordState => ({ version: 1, days: {} });
const knownZones = new Set<string>();
function validZone(zone: string) {
  if (typeof zone !== "string" || zone.length > 100 || !zone.includes("/"))
    throw Error("Choose a valid IANA timezone.");
  if (!knownZones.has(zone)) {
    new Intl.DateTimeFormat("en", { timeZone: zone }).format();
    knownZones.add(zone);
  }
}
function validate(input: unknown): RecordState {
  const s = input as RecordState;
  if (
    !s ||
    s.version !== 1 ||
    !s.days ||
    typeof s.days !== "object" ||
    Array.isArray(s.days)
  )
    throw Error("Invalid records.");
  const state = emptyRecords();
  let count = 0;
  for (const [date, entries] of Object.entries(s.days)) {
    validDate(date);
    if (!entries || typeof entries !== "object" || Array.isArray(entries))
      throw Error("Invalid records.");
    const clean: Partial<Record<PrayerId, PrayerRecord>> = {};
    for (const [prayer, entry] of Object.entries(entries)) {
      if (
        !PRAYERS.includes(prayer as PrayerId) ||
        !entry ||
        typeof entry.at !== "string" ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(entry.at) ||
        !Number.isFinite(Date.parse(entry.at)) ||
        new Date(entry.at).toISOString() !== entry.at ||
        (entry.kind !== undefined &&
          !["on-time", "made-up", "excused"].includes(entry.kind))
      )
        throw Error("Invalid records.");
      validZone(entry.zone);
      if (++count > 20_000)
        throw Error(
          "The maximum is 20,000 prayer records. Export your records before starting a new browser profile.",
        );
      clean[prayer as PrayerId] = {
        at: entry.at,
        zone: entry.zone,
        ...(entry.kind ? { kind: entry.kind } : {}),
      };
    }
    if (Object.keys(clean).length) state.days[date] = clean;
  }
  if (JSON.stringify(state).length > 2_000_000)
    throw Error(
      "Prayer records exceed 2 MB. Export your records before starting a new browser profile.",
    );
  return state;
}
export function readRecords(storage: Pick<Storage, "getItem">): {
  state: RecordState;
  warning: string | null;
  unreadable?: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(RECORD_KEY);
  } catch {
    return {
      state: emptyRecords(),
      warning: "Prayer records could not be accessed in this browser.",
    };
  }
  try {
    if (raw !== null && raw.length > 2_000_000)
      throw Error("Invalid records size.");
    return {
      state: raw !== null ? validate(JSON.parse(raw)) : emptyRecords(),
      warning: null,
    };
  } catch {
    return {
      state: emptyRecords(),
      unreadable: true,
      warning:
        "Saved prayer records could not be read. Your original data is protected. Export a backup and recover it in Settings before recording new prayers.",
    };
  }
}
export function changeRecord(
  input: RecordState,
  command: RecordCommand,
  zone: string,
  now: Date,
): RecordState {
  const s = validate(input);
  validDate(command.date);
  validZone(zone);
  if (
    !PRAYERS.includes(command.prayer) ||
    typeof command.recorded !== "boolean" ||
    (command.kind !== undefined &&
      !["on-time", "made-up", "excused", "unspecified"].includes(
        command.kind,
      )) ||
    !Number.isFinite(now.getTime())
  )
    throw Error("Choose a valid prayer record.");
  const existing = s.days[command.date]?.[command.prayer];
  if (command.recorded && (!existing || command.kind !== undefined)) {
    if (command.date > dateKey(now, zone))
      throw Error("Future dates cannot be recorded yet.");
    (s.days[command.date] ??= {})[command.prayer] = {
      at: existing?.at ?? now.toISOString(),
      zone: existing?.zone ?? zone,
      ...(command.kind === "unspecified"
        ? {}
        : command.kind
          ? { kind: command.kind }
          : existing?.kind
            ? { kind: existing.kind }
            : {}),
    };
  } else if (!command.recorded && existing) {
    delete s.days[command.date][command.prayer];
    if (!Object.keys(s.days[command.date]).length) delete s.days[command.date];
  }
  return validate(s);
}
export function monthRecordCount(state: RecordState, month: string): number {
  validDate(`${month}-01`);
  return Object.entries(state.days)
    .filter(([date]) => date.startsWith(`${month}-`))
    .reduce(
      (total, [, entries]) =>
        total +
        Object.values(entries).filter((e) => e && e.kind !== "excused").length,
      0,
    );
}
// Pending operations were validated when made. Rebase their final intent onto
// the latest persisted state, preserving unrelated additions and removals.
export function rebaseRecordEdits(
  input: RecordState,
  edits: Iterable<RecordEdit>,
): RecordState {
  const state = validate(input);
  for (const edit of edits) {
    validDate(edit.date);
    if (!PRAYERS.includes(edit.prayer))
      throw Error("Choose a valid prayer record.");
    if (edit.entry)
      (state.days[edit.date] ??= {})[edit.prayer] = { ...edit.entry };
    else if (state.days[edit.date]) {
      delete state.days[edit.date][edit.prayer];
      if (!Object.keys(state.days[edit.date]).length)
        delete state.days[edit.date];
    }
  }
  return validate(state);
}
export function weekRecordSummary(state: RecordState, end: string) {
  validDate(end);
  const clean = validate(state);
  const dates = Array.from({ length: 7 }, (_, i) => addDays(end, i - 6));
  const kinds = {
    onTime: 0,
    madeUp: 0,
    excused: 0,
    unspecified: 0,
    untracked: 0,
  };
  for (const date of dates)
    for (const prayer of PRAYERS) {
      const entry = clean.days[date]?.[prayer];
      if (!entry) kinds.untracked++;
      else if (entry.kind === "on-time") kinds.onTime++;
      else if (entry.kind === "made-up") kinds.madeUp++;
      else if (entry.kind === "excused") kinds.excused++;
      else kinds.unspecified++;
    }
  return { ...kinds, from: dates[0], to: end };
}

export function recordCsv(state: RecordState): string {
  const rows = [
    ["Date", "Prayer", "Recorded at UTC", "Original timezone", "Status"],
  ];
  for (const [date, entries] of Object.entries(validate(state).days).sort(
    ([a], [b]) => a.localeCompare(b),
  ))
    for (const id of PRAYERS) {
      const entry = entries[id];
      if (entry)
        rows.push([
          date,
          LABELS[id],
          entry.at,
          entry.zone,
          entry.kind ?? "unspecified",
        ]);
    }
  const cell = (value: string) => {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
  };
  return (
    "\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n"
  );
}
