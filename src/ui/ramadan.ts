import { L, locale } from "../core/language.ts";
import {
  ramadanRange,
  ramadanRows,
  nextFastEvent,
  ramadanCsv,
  readRamadanPolicies,
  upcomingRamadan,
  RAMADAN_KEY,
} from "../core/ramadan.ts";
import type {
  RamadanRange,
  RamadanRow,
  RamadanOverride,
} from "../core/ramadan.ts";
import { followed } from "../core/hijri.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { dateKey, formatTime, friendlyDate } from "../core/dates.ts";
import { esc, icon } from "./shared.ts";
const AUTHORITY_BN: Record<string, string> = {
  "New moon at your location": "আপনার এলাকার নতুন চাঁদ",
  "Saudi Arabia": "সৌদি আরব",
  Diyanet: "দিয়ানেত",
};
let sessionPolicies: Record<string, RamadanOverride> | null = null;
const sessionWarning =
  "Your dates work until this page is closed or reloaded, but this browser could not save them.";
export function mountRamadan(
  host: HTMLElement,
  s: Settings,
  table: Timetable | null,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  // The month before any dates the community has set; those are applied below.
  const calendar = followed(storage);
  const loaded = readRamadanPolicies(storage);
  let policies = sessionPolicies ?? loaded.policies,
    warning = sessionPolicies ? sessionWarning : (loaded.warning ?? ""),
    year = upcomingRamadan(new Date(), s.location.timeZone, calendar),
    range: RamadanRange,
    rows: RamadanRow[];
  const civilDay = (date: string) => new Date(date + "T12:00Z");
  const shortDate = new Intl.DateTimeFormat(locale(), {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const dateRange = new Intl.DateTimeFormat(locale(), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const unavailable = `<span aria-hidden="true">—</span><span class="sr-only">${L("Unavailable", "পাওয়া যায়নি")}</span>`;
  const eventTime = (at: Date | null, date: string) => {
    if (!at) return unavailable;
    const eventDate = dateKey(at, s.location.timeZone);
    return `${formatTime(at, s.location.timeZone)}${eventDate !== date ? ` <small title="${esc(friendlyDate(eventDate))}">(${esc(shortDate.format(civilDay(eventDate)))})</small>` : ""}`;
  };
  function countdown() {
    const next = nextFastEvent(new Date(), rows);
    const label = host.querySelector("#ramadan-next-label")!;
    const time = host.querySelector<HTMLTimeElement>("#ramadan-next-time")!;
    const detail = host.querySelector("#ramadan-next-detail")!;
    if (!next) {
      label.textContent = L("No upcoming fasting time", "আগামী রোজার সময় নেই");
      time.hidden = true;
      detail.textContent = "";
      return;
    }
    const total = Math.max(
      0,
      Math.ceil((next.at.getTime() - Date.now()) / 60000),
    );
    const days = Math.floor(total / 1440);
    const hours = Math.floor((total % 1440) / 60);
    const minutes = total % 60;
    const date = shortDate.format(
      civilDay(dateKey(next.at, s.location.timeZone)),
    );
    label.textContent =
      next.kind === "sehri"
        ? L("Next Sehri ends", "পরের সেহরি শেষ")
        : L("Next Iftar", "পরের ইফতার");
    time.hidden = false;
    time.dateTime = next.at.toISOString();
    time.textContent = formatTime(next.at, s.location.timeZone);
    detail.textContent = L(
      `${date} · in ${days ? `${days}d ` : ""}${hours}h ${minutes}m`,
      `${date} · আর ${days ? `${days} দিন ` : ""}${hours} ঘণ্টা ${minutes} মিনিট`,
    );
  }
  function render(focusId?: string) {
    range = ramadanRange(year, policies[String(year)], calendar);
    rows = ramadanRows(s, table, range);
    const issues = [...new Set(rows.map((row) => row.issue).filter(Boolean))];
    const policy = policies[String(year)],
      today = dateKey(new Date(), s.location.timeZone);
    const open = (id: string) =>
      host.querySelector<HTMLDetailsElement>("#" + id)?.open ? " open" : "";
    const dates = dateRange.formatRange(
      civilDay(range.dates[0]),
      civilDay(range.dates.at(-1)!),
    );
    host.innerHTML = `
      <section class="hero ramadan-hero">
        <div class="ramadan-overview">
          <div class="ramadan-overview-copy">
            
            <h2>${L(`Ramadan ${year} AH`, `রমজান ${year} হিজরি`)}</h2>
            <p>${esc(dates)}</p>
            <span class="calendar-status pill">${policy ? L(range.status, "বেছে নেওয়া স্থানীয় তারিখ") : L(range.status, "গণনাভিত্তিক · সম্ভাব্য")}</span>
          </div>
          <span class="ramadan-moon" aria-hidden="true">${icon("moon")}</span>
        </div>
        <div id="ramadan-countdown" class="no-print"><span id="ramadan-next-label"></span><time id="ramadan-next-time"></time><small id="ramadan-next-detail"></small></div>
      </section>
      <section class="card ramadan-calendar">
        
        <details id="ramadan-options" class="ramadan-disclosure no-print"${open("ramadan-options")}>
          <summary id="ramadan-options-summary">${L("Calendar options", "ক্যালেন্ডারের বিকল্প")}</summary>
          <form id="ramadan-year-form" class="ramadan-year-form">
            <label for="ramadan-year">${L("Hijri year", "হিজরি বছর")}</label>
            <div><input id="ramadan-year" type="number" min="1400" max="1500" step="1" value="${year}" required><button class="button secondary" type="submit">${L("Apply year", "বছর বেছে নিন")}</button></div>
            <p id="ramadan-year-status" class="small" role="status"></p>
          </form>
          <div class="form-actions"><button id="ramadan-print" class="button secondary">${icon("print")}${L("Print calendar", "ক্যালেন্ডার ছাপুন")}</button><button id="ramadan-download" class="button secondary">${icon("download")}${L("Download calendar CSV", "ক্যালেন্ডার CSV ডাউনলোড করুন")}</button></div>
        </details>
        ${issues.length ? `<div class="notice" role="status">${L("Some prayer times are unavailable.", "কিছু সালাতের সময় পাওয়া যায়নি।")} ${issues.map((issue) => esc(issue!)).join(" ")} <a href="#settings">${L("Review preferences", "সেটিংস দেখুন")}</a></div>` : ""}
        <div class="ramadan-times">
          <table>
            <caption class="sr-only">${L("Sehri and Iftar times", "সেহরি ও ইফতারের সময়")}</caption>
            <thead><tr><th scope="col">${L("Date", "তারিখ")}</th><th scope="col">${L("Sehri ends", "সেহরি শেষ")}</th><th scope="col">${L("Iftar", "ইফতার")}</th><th scope="col">${L("Fast length", "রোজার সময়")}</th></tr></thead>
            <tbody>${rows
              .map(
                (
                  row,
                ) => `<tr${row.date === today ? ' class="selected-date" aria-current="date"' : ""}>
              <th scope="row"><time datetime="${esc(row.date)}" title="${esc(friendlyDate(row.date))}">${esc(shortDate.format(civilDay(row.date)))}</time><small>${L(`Day ${row.day}`, `দিন ${row.day}`)}</small></th>
              <td>${eventTime(row.sehri, row.date)}</td><td>${eventTime(row.iftar, row.date)}</td>
              <td>${row.durationMinutes === null ? unavailable : L(`${Math.floor(row.durationMinutes / 60)}h ${row.durationMinutes % 60}m`, `${Math.floor(row.durationMinutes / 60)}ঘ ${row.durationMinutes % 60}মি`)}</td>
            </tr>`,
              )
              .join("")}</tbody>
          </table>
        </div>
        ${issues.length ? `<p class="small ramadan-calendar-note">${L("A dash means the time is unavailable.", "ড্যাশ মানে সময় পাওয়া যায়নি।")}</p>` : ""}
      </section>
      <p class="small ramadan-calendar-note"><a class="source-line" href="#days/moon"><span data-no-translate>${esc(policy ? range.authority : L(range.authority, AUTHORITY_BN[range.authority] ?? range.authority))}</span> · ${range.dates.length} ${L("days", "দিন")}</a></p>
      <details id="ramadan-community" class="card ramadan-disclosure no-print"${open("ramadan-community")}>
        <summary id="ramadan-community-summary">${L("Follow your community’s dates", "স্থানীয় রমজানের তারিখ অনুসরণ করুন")}</summary>
        
        <form id="ramadan-policy">
          <div class="ramadan-community-fields">
            <div><label for="ramadan-start">${L("Community first fasting date", "এলাকায় প্রথম রোজার তারিখ")}</label><input id="ramadan-start" type="date" required value="${esc(policy?.start ?? range.dates[0])}"></div>
            <div><label for="ramadan-length">${L("Community month length", "রমজান মাসের দৈর্ঘ্য")}</label><select id="ramadan-length"><option value="29"${(policy?.length ?? range.dates.length) === 29 ? " selected" : ""}>29 ${L("days", "দিন")}</option><option value="30"${(policy?.length ?? range.dates.length) === 30 ? " selected" : ""}>30 ${L("days", "দিন")}</option></select></div>
            <div><label for="ramadan-authority">${L("Community or authority name", "এলাকা বা কর্তৃপক্ষের নাম")}</label><input id="ramadan-authority" maxlength="120" required value="${esc(policy?.authority ?? "")}"></div>
          </div>
          <div class="form-actions"><button class="button primary">${L("Use community dates", "স্থানীয় তারিখ ব্যবহার করুন")}</button><button type="button" id="ramadan-calculated" class="text-button">${L("Use calculated dates", "গণনা করা তারিখ ব্যবহার করুন")}</button></div>
        </form>
      </details>
      <p id="ramadan-status" role="status" class="small" ${warning ? "" : "hidden"}>${esc(warning)}</p>`;
    if (focusId) host.querySelector<HTMLElement>("#" + focusId)?.focus();
    host
      .querySelector("#ramadan-year-form")!
      .addEventListener("submit", (event) => {
        event.preventDefault();
        const candidate = Number(
          host.querySelector<HTMLInputElement>("#ramadan-year")!.value,
        );
        try {
          ramadanRange(candidate, policies[String(candidate)], calendar);
          year = candidate;
          render("ramadan-year");
        } catch (error) {
          host.querySelector("#ramadan-year-status")!.textContent = (
            error as Error
          ).message;
        }
      });
    host
      .querySelector("#ramadan-print")!
      .addEventListener("click", () => window.print());
    host.querySelector("#ramadan-download")!.addEventListener("click", () => {
      const blob = new Blob([ramadanCsv(rows, range, s.location)], {
          type: "text/csv;charset=utf-8",
        }),
        url = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = url;
      a.download = `ramadan-${year}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
    });
    host.querySelector("#ramadan-policy")!.addEventListener("submit", (e) => {
      e.preventDefault();
      try {
        const policy: RamadanOverride = {
          year,
          start: host.querySelector<HTMLInputElement>("#ramadan-start")!.value,
          length: Number(
            host.querySelector<HTMLSelectElement>("#ramadan-length")!.value,
          ),
          authority:
            host.querySelector<HTMLInputElement>("#ramadan-authority")!.value,
        };
        ramadanRange(year, policy, calendar);
        policies = { ...policies, [year]: policy };
        save();
        render("ramadan-community-summary");
      } catch (error) {
        const status = host.querySelector<HTMLElement>("#ramadan-status")!;
        status.hidden = false;
        status.textContent = (error as Error).message;
      }
    });
    host.querySelector("#ramadan-calculated")!.addEventListener("click", () => {
      const next = { ...policies };
      delete next[String(year)];
      policies = next;
      save();
      render("ramadan-community-summary");
    });
    countdown();
  }
  function save() {
    if (readRamadanPolicies(storage).unreadable) {
      sessionPolicies = policies;
      warning =
        "Unreadable Ramadan dates were NOT overwritten. Download a backup and recover them in Settings.";
      return;
    }
    try {
      storage.setItem(RAMADAN_KEY, JSON.stringify(policies));
      sessionPolicies = null;
      warning = "Calendar preference saved on this device.";
    } catch {
      sessionPolicies = policies;
      warning = sessionWarning;
    }
  }
  render();
  const timer = setInterval(countdown, 1000);
  return () => clearInterval(timer);
}
