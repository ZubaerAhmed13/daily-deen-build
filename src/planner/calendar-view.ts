import { L } from "../core/language.ts";
import { translateText } from "../ui/localize.ts";
import { dateKey, formatTime } from "../core/dates.ts";
import { LABELS } from "../core/types.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { esc } from "../ui/shared.ts";
import { sourceNote } from "../ui/views.ts";
import { buildPrayerCalendar } from "./calendar.ts";
import type { CalendarSnapshot } from "./calendar.ts";
import { downloadFile } from "./download.ts";

export function mountCalendarExport(
  host: HTMLElement,
  settings: Settings,
  table: Timetable | null,
  today: string,
): () => void {
  let generation = 0,
    disposed = false,
    snapshot: CalendarSnapshot | null = null;
  const location =
    settings.mode === "published" && table ? table.location : settings.location;
  host.innerHTML = `<section class="card"><div class="section-head"><div><h2>Add to my calendar</h2><p>${esc(location.name)} · ${esc(location.timeZone)}</p></div></div><form id="calendar-form" novalidate><div class="planner-fields"><label>Start date<input id="calendar-start" type="date" min="1900-01-01" max="2100-12-31" value="${esc(today)}"></label><label>End date<input id="calendar-end" type="date" min="1900-01-01" max="2100-12-31" value="${esc(today)}"></label><label>Calendar reminder<select id="calendar-alarm"><option value="none">No reminder</option><option value="0">At prayer start</option>${[5, 10, 15, 30].map((n) => `<option value="${n}">${n} minutes before</option>`).join("")}</select></label></div><div class="form-actions"><button class="button primary" id="calendar-build">Preview calendar</button><button type="button" class="button secondary" id="calendar-download" disabled>Download .ics calendar</button></div><p id="calendar-status" role="status" aria-live="polite" class="small"></p></form><div id="calendar-preview" hidden></div></section><p class="small gl-foot">${L("The file does not change by itself. If you change your city or method, delete the old events and add a new file.", "ফাইলটি নিজে থেকে বদলায় না। শহর বা পদ্ধতি বদলালে পুরনো ইভেন্ট মুছে নতুন ফাইল যোগ করুন।")}</p>`;
  const find = <T extends HTMLElement>(id: string) =>
    host.querySelector<T>(`#${id}`)!;
  const form = find<HTMLFormElement>("calendar-form"),
    status = find("calendar-status"),
    preview = find("calendar-preview");
  const build = find<HTMLButtonElement>("calendar-build"),
    download = find<HTMLButtonElement>("calendar-download");
  const value = (id: string) => find<HTMLInputElement>(id).value;
  function invalidate() {
    generation++;
    snapshot = null;
    download.disabled = true;
    build.disabled = false;
    preview.hidden = true;
    preview.replaceChildren();
    status.textContent = "Choices changed. Preview again before downloading.";
  }
  form.addEventListener("input", invalidate);
  form.addEventListener("change", invalidate);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    invalidate();
    const token = generation;
    build.disabled = true;
    status.textContent =
      "Checking every prayer time and preparing your preview…";
    try {
      const alarm = value("calendar-alarm");
      const result = await buildPrayerCalendar(
        settings,
        table,
        {
          start: value("calendar-start"),
          end: value("calendar-end"),
          alarm: alarm === "none" ? null : Number(alarm),
        },
        new Date(),
      );
      if (disposed || token !== generation) return;
      snapshot = result;
      preview.innerHTML = `<div class="calendar-review spaced"><span class="pill">Review before downloading</span><h3>${L(`${result.eventCount} prayer start markers`, `${result.eventCount}টি সালাত শুরুর নির্দেশক`)}</h3><p>${esc(location.name)} · ${esc(result.timeZone)}<br>${result.start} — ${result.end}</p><p><strong>${L(result.alarm === null ? "No reminders" : result.alarm === 0 ? "Reminder at prayer start" : `${result.alarm} minutes before each prayer`, result.alarm === null ? "স্মরণিকা নেই" : result.alarm === 0 ? "সালাতের শুরুতে স্মরণিকা" : `প্রতি সালাতের ${result.alarm} মিনিট আগে`)}</strong></p><p class="small">${result.source
        .split("\n")
        .map((line) => esc(translateText(line)))
        .join(
          "<br>",
        )}<br>${L("Generated:", "তৈরির সময়:")} ${esc(result.generatedAt)}</p><div class="table-scroll" role="region" aria-label="Calendar prayer start preview" tabindex="0"><table><caption>${L(`Times use ${esc(result.timeZone)}. An extra date is shown for prayers after midnight.`, `সময় অঞ্চল ${esc(result.timeZone)}। মধ্যরাতের পরের সালাতের জন্য আলাদা তারিখ দেখানো হয়েছে।`)}</caption><thead><tr><th scope="col">Prayer day</th><th scope="col">Prayer</th><th scope="col">Local start</th></tr></thead><tbody>${result.markers
        .map((marker) => {
          const at = new Date(marker.at),
            localDate = dateKey(at, result.timeZone);
          return `<tr><th scope="row">${marker.date}</th><td>${LABELS[marker.prayer]}</td><td>${localDate !== marker.date ? `${localDate} ` : ""}${formatTime(at, result.timeZone)}</td></tr>`;
        })
        .join("")}</tbody></table></div></div>`;
      preview.hidden = false;
      download.disabled = false;
      status.textContent =
        "Preview ready. Check the dates, source and reminders, then download.";
    } catch (error) {
      if (disposed || token !== generation) return;
      status.textContent = (error as Error).message;
    } finally {
      if (!disposed && token === generation) build.disabled = false;
    }
  });
  download.addEventListener("click", () => {
    if (!snapshot || disposed) return;
    downloadFile(
      snapshot.text,
      `prayers-${snapshot.start}-${snapshot.end}.ics`,
      "text/calendar;charset=utf-8",
    );
    status.textContent =
      "Calendar file downloaded. Import it in your calendar app and check its reminder settings.";
  });
  return () => {
    disposed = true;
    generation++;
    snapshot = null;
  };
}
