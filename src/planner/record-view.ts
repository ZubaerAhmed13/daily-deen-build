import {
  addDays,
  dateKey,
  validDate,
  monthDates,
  friendlyDate,
} from "../core/dates.ts";
import { LABELS } from "../core/types.ts";
import { L, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import {
  PRAYERS,
  RECORD_KEY,
  recordCsv,
  monthRecordCount,
  readRecords,
  weekRecordSummary,
} from "./records.ts";
import type { PrayerId } from "./records.ts";
import { createRecordSession } from "./record-session.ts";
import { downloadFile } from "./download.ts";

export function mountRecords(
  host: HTMLElement,
  date: string,
  zone: string,
  storage: Pick<Storage, "getItem" | "setItem">,
  compact = false,
): () => void {
  try {
    validDate(date);
  } catch {
    host.innerHTML =
      '<section class="card"><h2>Choose a valid prayer-record date</h2><p>Dates must be real calendar days between 1900 and 2100.</p><a href="#tracker">Return to prayer history</a></section>';
    return () => {};
  }
  const session = createRecordSession(storage);
  const days = monthDates(date),
    first = days[0];
  const offset = (new Date(`${first}T12:00Z`).getUTCDay() + 6) % 7;
  const kinds = [
    ["", "Not tracked"],
    ["unspecified", "Prayed"],
    ["on-time", "On time"],
    ["made-up", "Made up later"],
    ["excused", "Excused"],
  ] as const;
  // On Today the circles sit beside the prayer times, already on the page.
  if (!compact)
    host.innerHTML = `<section class="card record-card">
      <div class="record-head"><a class="record-step" href="#tracker/${addDays(first, -1).slice(0, 7)}-01" aria-label="${L("Previous month", "আগের মাস")}">${icon("chevron-left")}</a><label><span class="sr-only">History month</span><input id="history-month" type="month" min="1900-01" max="2100-12" value="${esc(date.slice(0, 7))}"></label><a class="record-step" href="#tracker/${addDays(days.at(-1)!, 1)}" aria-label="${L("Next month", "পরের মাস")}">${icon("chevron-right")}</a></div>
      <div class="record-month" aria-label="Monthly prayer records"><div class="record-weekdays" aria-hidden="true">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<span>${d}</span>`).join("")}</div><div class="record-days">${Array.from({ length: offset }, () => '<span aria-hidden="true"></span>').join("")}${days.map((d) => `<a href="#tracker/${d}" data-record-day="${d}"${d === date ? ' aria-current="date"' : ""}><strong>${Number(d.slice(8)).toLocaleString(locale())}</strong><span class="record-dots" data-day-count="${d}" aria-hidden="true">${"<i></i>".repeat(5)}</span></a>`).join("")}</div></div>
      <p id="record-summary" class="record-summary"></p>
    </section>
    <section class="card record-day-card"><h2>${esc(friendlyDate(date))}</h2>
      <div class="record-list">${PRAYERS.map((id) => `<div class="record-row"><button type="button" class="prayer-check" data-record="${id}" aria-pressed="false">${icon("check")}</button><span class="record-name"><strong>${LABELS[id]}</strong><small data-record-note="${id}"></small></span><select id="record-kind-${id}" data-record-kind="${id}" aria-label="Status for ${LABELS[id]}">${kinds.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select></div>`).join("")}</div>
      <p id="record-status" role="status" aria-live="polite" class="small"></p>
    </section>
    <section class="card record-week-card"><h2>${L("Last seven days", "গত সাত দিন")}</h2><div id="record-week" role="status"></div></section>
    <div class="form-actions"><button type="button" id="records-csv" class="button secondary" aria-label="Download all records CSV">${icon("download")}<span>${L("Download my records", "আমার হিসাব ডাউনলোড করুন")}</span></button></div>`;
  const status = host.querySelector<HTMLElement>("#record-status")!;
  function paint(announcement = "") {
    const { state, warning } = session.read();
    const corrupted = readRecords(storage).unreadable;
    const exportButton = host.querySelector<HTMLButtonElement>("#records-csv");
    if (exportButton) exportButton.disabled = Boolean(corrupted);
    const future = date > dateKey(new Date(), zone);
    for (const id of PRAYERS) {
      const entry = state.days[date]?.[id];
      const button = host.querySelector<HTMLButtonElement>(
        `[data-record=${id}]`,
      )!;
      button.setAttribute("aria-pressed", String(Boolean(entry)));
      button.setAttribute(
        "aria-label",
        `${entry ? "Undo" : "Record"} ${LABELS[id]}${entry ? " record" : ""}`,
      );
      button.disabled = future && !entry;
      const select = host.querySelector<HTMLSelectElement>(
        `[data-record-kind=${id}]`,
      );
      if (select) {
        select.value = entry?.kind ?? (entry ? "unspecified" : "");
        select.disabled = future && !entry;
      }
      const note = host.querySelector(`[data-record-note=${id}]`);
      if (note)
        note.textContent =
          entry && entry.zone !== zone ? `Recorded in ${entry.zone}` : "";
    }
    const summary = host.querySelector("#record-summary");
    if (summary) {
      const count = compact
        ? Object.values(state.days[date] ?? {}).filter(
            (entry) => entry && entry.kind !== "excused",
          ).length
        : monthRecordCount(state, date.slice(0, 7));
      summary.textContent = compact
        ? L(
            `${count} of 5 prayed today`,
            `আজ ৫টির মধ্যে ${count.toLocaleString("bn-BD")}টি পড়েছেন`,
          )
        : `${count} ${count === 1 ? "prayer recorded" : "prayers recorded"} in this month`;
    }
    const week = host.querySelector("#record-week");
    if (week) {
      const v = weekRecordSummary(state, date);
      week.innerHTML = `<ul class="record-week">${[
        [v.onTime, "on time", "সময়মতো"],
        [v.madeUp, "made up", "কাযা আদায়"],
        [v.unspecified, "recorded without timing", "সময় ছাড়া"],
        [v.excused, "excused", "অব্যাহতি"],
        [v.untracked, "not tracked", "লেখা হয়নি"],
      ]
        .map(
          ([count, en, bn]) =>
            `<li><strong>${count.toLocaleString(locale())}</strong> ${L(String(en), String(bn))}</li>`,
        )
        .join("")}</ul>`;
    }
    for (const day of days) {
      const link = host.querySelector<HTMLAnchorElement>(
        `[data-record-day="${day}"]`,
      );
      const count = Object.keys(state.days[day] ?? {}).length;
      if (link) {
        link
          .querySelectorAll(".record-dots i")
          .forEach((dot, i) => dot.classList.toggle("is-on", i < count));
        link.setAttribute(
          "aria-label",
          `${friendlyDate(day)}, ${count} recorded`,
        );
      }
    }
    status.textContent = [
      warning,
      future
        ? "Future dates cannot be recorded yet. Existing records can still be undone."
        : "",
      announcement,
    ]
      .filter(Boolean)
      .join(" ");
  }
  for (const button of host.querySelectorAll<HTMLButtonElement>(
    "[data-record]",
  ))
    button.addEventListener("click", () => {
      const id = button.dataset.record as PrayerId;
      try {
        const wasRecorded = Boolean(session.read().state.days[date]?.[id]);
        session.change(
          { date, prayer: id, recorded: !wasRecorded },
          zone,
          new Date(),
        );
        paint(`${LABELS[id]} ${wasRecorded ? "record removed" : "recorded"}.`);
      } catch (error) {
        status.textContent = (error as Error).message;
      }
    });
  for (const select of host.querySelectorAll<HTMLSelectElement>(
    "[data-record-kind]",
  ))
    select.addEventListener("change", () => {
      const id = select.dataset.recordKind as PrayerId;
      try {
        session.change(
          {
            date,
            prayer: id,
            recorded: select.value !== "",
            ...(select.value
              ? {
                  kind: select.value as
                    | "on-time"
                    | "made-up"
                    | "excused"
                    | "unspecified",
                }
              : {}),
          },
          zone,
          new Date(),
        );
        paint(`${LABELS[id]} status updated.`);
      } catch (error) {
        status.textContent = (error as Error).message;
        paint((error as Error).message);
      }
    });
  for (const input of host.querySelectorAll<HTMLInputElement>("#history-month"))
    input.addEventListener("change", () => {
      try {
        const next = `${input.value}-01`;
        validDate(next);
        location.hash = `tracker/${next}`;
      } catch {
        status.textContent =
          "Choose a valid calendar date between 1900 and 2100.";
      }
    });
  host
    .querySelector("#records-csv")
    ?.addEventListener("click", () =>
      downloadFile(
        recordCsv(session.read().state),
        "prayer-records.csv",
        "text/csv;charset=utf-8",
      ),
    );
  const sync = (event: StorageEvent) => {
    if (event.key === RECORD_KEY || event.key === null)
      paint("Records refreshed from this browser.");
  };
  window.addEventListener("storage", sync);
  paint();
  return () => window.removeEventListener("storage", sync);
}
