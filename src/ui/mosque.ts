import { EVENT_IDS, LABELS } from "../core/types.ts";
import type {
  EventId,
  Settings,
  Timetable,
  TimetableRow,
} from "../core/types.ts";
import { addDays, dateKey } from "../core/dates.ts";
import { L, locale } from "../core/language.ts";
import { mosqueTimetable } from "../core/mosque.ts";
import { calculateDay } from "../core/prayers.ts";
import { esc, icon } from "./shared.ts";

const NAMES: Record<EventId, string> = {
  fajr: "ফজর",
  sunrise: "সূর্যোদয়",
  dhuhr: "যোহর",
  asr: "আসর",
  maghrib: "মাগরিব",
  isha: "ইশা",
};
const SPANS = [
  [1, "1 day", "১ দিন"],
  [7, "1 week", "১ সপ্তাহ"],
  [30, "1 month", "১ মাস"],
] as const;
const minutes = (time: string) =>
  Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const clock = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/**
 * A mosque's times start from the calculated ones, so only the difference has
 * to be entered. A change also moves the days after it by the same minutes.
 */
export class MosqueDraft {
  private readonly base = new Map<string, Record<EventId, number | null>>();
  /** Minutes away from the starting time, by "date id", where it was changed. */
  private readonly moved = new Map<string, number>();
  /** Times for prayers that could not be calculated. */
  private readonly typed = new Map<string, string>();
  private readonly settings: Settings;
  constructor(settings: Settings, table: Timetable | null) {
    this.settings = settings;
    for (const row of table?.days ?? [])
      this.base.set(
        row.date,
        Object.fromEntries(
          EVENT_IDS.map((id) => [id, minutes(row[id])]),
        ) as Record<EventId, number>,
      );
  }
  private start(date: string) {
    let day = this.base.get(date);
    if (!day) {
      const { timeZone } = this.settings.location;
      day = Object.fromEntries(
        calculateDay(date, this.settings).events.map(({ id, at }) => [
          id,
          // A timetable date holds times of that date only.
          at && dateKey(at, timeZone) === date
            ? minutes(
                new Intl.DateTimeFormat("en-GB", {
                  timeZone,
                  hour: "2-digit",
                  minute: "2-digit",
                  hourCycle: "h23",
                }).format(at),
              )
            : null,
        ]),
      ) as Record<EventId, number | null>;
      this.base.set(date, day);
    }
    return day;
  }
  time(date: string, id: EventId): string {
    const base = this.start(date)[id];
    if (base === null) return this.typed.get(`${date} ${id}`) ?? "";
    let latest = "",
      by = 0;
    for (const [key, value] of this.moved) {
      const [day, prayer] = key.split(" ");
      if (prayer === id && day <= date && day > latest) {
        latest = day;
        by = value;
      }
    }
    return clock(Math.max(0, Math.min(1439, base + by)));
  }
  change(date: string, id: EventId, time: string): void {
    const key = `${date} ${id}`,
      base = this.start(date)[id];
    if (!/^\d\d:\d\d$/.test(time)) return;
    if (base === null) this.typed.set(key, time);
    else this.moved.set(key, minutes(time) - base);
  }
  rows(from: string, days: number): TimetableRow[] {
    return Array.from({ length: days }, (_, n) => {
      const date = addDays(from, n);
      return {
        date,
        ...Object.fromEntries(EVENT_IDS.map((id) => [id, this.time(date, id)])),
      } as TimetableRow;
    });
  }
}

export function mosqueForm(
  s: Settings,
  table: Timetable | null,
  today: string,
): string {
  const used = s.mode === "published" ? table : null;
  const left = used?.days.filter(({ date }) => date >= today).length ?? 30;
  const span = left >= 8 || !left ? 30 : left > 1 ? 7 : 1;
  return `<form id="mosque-form" class="mosque-form">
    <section class="card">
      <label for="mosque-name">${L("Mosque name", "মসজিদের নাম")}</label>
      <input id="mosque-name" name="mosque-name" required maxlength="120" autocomplete="off" value="${esc(used?.source.name ?? "")}">
      <div class="mosque-span">
        <div><label for="mosque-from">${L("From", "শুরু")}</label><input id="mosque-from" type="date" min="1900-01-01" max="2100-11-30" value="${esc(today)}" required></div>
        <div><span class="mosque-label" id="mosque-days-label">${L("For", "কত দিন")}</span><div class="segmented" role="group" aria-labelledby="mosque-days-label">${SPANS.map(([n, en, bn]) => `<button type="button" data-days="${n}" aria-pressed="${n === span}">${L(en, bn)}</button>`).join("")}</div></div>
      </div>
    </section>
    <section class="card mosque-times">
      <div class="mosque-days" role="group" aria-label="${L("Day", "দিন")}"></div>
      <div class="mosque-rows">${EVENT_IDS.map((id) => {
        const name = L(LABELS[id], NAMES[id]);
        const step = (by: number) =>
          `<button type="button" data-step="${by}" aria-label="${by < 0 ? L(`${name}: one minute earlier`, `${name}: এক মিনিট আগে`) : L(`${name}: one minute later`, `${name}: এক মিনিট পরে`)}">${icon(by < 0 ? "minus" : "plus")}</button>`;
        return `<div data-prayer="${id}"><label for="mosque-${id}">${name}</label>${step(-1)}<input id="mosque-${id}" name="${id}" type="time" required>${step(1)}</div>`;
      }).join("")}</div>
      <p class="small mosque-note">${L("Later days move by the same minutes.", "পরের দিনগুলোও একই মিনিটে সরে।")}</p>
    </section>
    <button type="submit" class="button primary">${L("Use these times", "এই সময় ব্যবহার করুন")}</button>
    ${used ? `<button type="button" class="button secondary" id="mosque-remove">${L("Back to calculated times", "গণনা করা সময়ে ফিরুন")}</button>` : ""}
    <p id="mosque-status" role="alert" class="small"></p>
  </form>`;
}

export function mountMosque(
  host: HTMLElement,
  s: Settings,
  table: Timetable | null,
  today: string,
  apply: (table: Timetable) => void,
  remove: () => void,
): () => void {
  const events = new AbortController();
  const { signal } = events;
  const form = host.querySelector<HTMLFormElement>("#mosque-form")!,
    find = <T extends HTMLElement>(query: string) =>
      form.querySelector<T>(query)!,
    strip = find(".mosque-days"),
    first = find<HTMLInputElement>("#mosque-from"),
    status = find("#mosque-status");
  const used = s.mode === "published" ? table : null;
  const draft = new MosqueDraft(s, used);
  let from = today,
    day = today,
    days = Number(find('[data-days][aria-pressed="true"]').dataset.days);
  const paintTimes = () => {
    for (const id of EVENT_IDS)
      find<HTMLInputElement>(`[name="${id}"]`).value = draft.time(day, id);
  };
  const paint = () => {
    const weekday = new Intl.DateTimeFormat(locale(), {
        weekday: "short",
        timeZone: "UTC",
      }),
      number = new Intl.DateTimeFormat(locale(), {
        day: "numeric",
        timeZone: "UTC",
      }),
      full = new Intl.DateTimeFormat(locale(), {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "UTC",
      });
    strip.hidden = days === 1;
    find(".mosque-note").hidden = days === 1;
    strip.innerHTML = Array.from({ length: days }, (_, n) => {
      const date = addDays(from, n),
        at = new Date(`${date}T00:00:00Z`);
      return `<button type="button" data-day="${date}" aria-pressed="${date === day}" aria-label="${full.format(at)}"><small>${weekday.format(at)}</small>${number.format(at)}</button>`;
    }).join("");
    paintTimes();
  };
  form.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "button[data-days], button[data-day], button[data-step]",
      );
      if (!button) return;
      const { days: span, day: date, step } = button.dataset;
      if (span) {
        days = Number(span);
        form
          .querySelectorAll("[data-days]")
          .forEach((item) =>
            item.setAttribute("aria-pressed", String(item === button)),
          );
        if (day > addDays(from, days - 1)) day = from;
        paint();
      } else if (date) {
        day = date;
        strip
          .querySelectorAll("button")
          .forEach((item) =>
            item.setAttribute("aria-pressed", String(item === button)),
          );
        paintTimes();
      } else if (step) {
        const input =
          button.parentElement!.querySelector<HTMLInputElement>("input")!;
        const now = input.value ? minutes(input.value) : 12 * 60;
        input.value = clock(Math.max(0, Math.min(1439, now + Number(step))));
        draft.change(day, input.name as EventId, input.value);
      }
      status.textContent = "";
    },
    { signal },
  );
  form.addEventListener(
    "input",
    (event) => {
      const input = event.target as HTMLInputElement;
      status.textContent = "";
      if (input === first) {
        if (!first.value || !first.checkValidity()) return;
        from = day = first.value;
        paint();
      } else if (input.type === "time")
        draft.change(day, input.name as EventId, input.value);
    },
    { signal },
  );
  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      try {
        const rows = draft.rows(from, days);
        const missing = rows.find((row) => EVENT_IDS.some((id) => !row[id]));
        if (missing) {
          day = missing.date;
          paint();
          find<HTMLInputElement>(
            `[name="${EVENT_IDS.find((id) => !missing[id])}"]`,
          ).focus();
          throw Error(L("Enter the missing time.", "যে সময়টি নেই তা লিখুন।"));
        }
        // Days entered earlier stay, unless they are entered again here.
        const kept = (used?.days ?? []).filter(
          ({ date }) =>
            date >= today && (date < from || date > addDays(from, days - 1)),
        );
        apply(
          mosqueTimetable(
            find<HTMLInputElement>("#mosque-name").value,
            used?.source.url ?? "",
            s.location,
            [...kept, ...rows],
          ),
        );
      } catch (error) {
        status.textContent = (error as Error).message;
      }
    },
    { signal },
  );
  form
    .querySelector("#mosque-remove")
    ?.addEventListener("click", remove, { signal });
  paint();
  return () => events.abort();
}
