import type { EventId, Schedule, Settings, Timetable } from "../core/types.ts";
import { LABELS, METHODS } from "../core/types.ts";
import {
  dateKey,
  bareTime,
  formatTime,
  friendlyDate,
  monthDates,
} from "../core/dates.ts";
import { getSchedule, nextPrayer, skyPhase } from "../core/prayers.ts";
import { daySpans, nightTimes, spanNow } from "../core/prayer-now.ts";
import type { Rest, Span } from "../core/prayer-now.ts";
import { esc, icon } from "./shared.ts";
import { momentOf, momentTile } from "./today-moment.ts";
import { L, locale } from "../core/language.ts";
const arabic = {
  fajr: "الفجر",
  dhuhr: "الظهر",
  asr: "العصر",
  maghrib: "المغرب",
  isha: "العشاء",
  sunrise: "الشروق",
};
/** How the times on a page were made, in one row that leads to the choice. */
export function sourceNote(s: Settings, table: Timetable | null): string {
  const published = s.mode === "published";
  return `<nav class="rows"><a href="#settings/${published ? "mosque" : "prayer"}">${icon("settings")}<span>${L("How the times are set", "সময় যেভাবে নির্ধারিত")}<small${published ? " data-no-translate" : ""}>${esc(published ? (table?.source.name ?? "") : METHODS[s.method])}</small></span>${icon("chevron-right")}</a></nav>`;
}
const REST_TITLES: Record<Rest, [string, string]> = {
  sunrise: ["The sun is rising", "সূর্য উঠছে"],
  zenith: ["The sun is at its highest", "সূর্য ঠিক মাথার উপরে"],
  sunset: ["The sun is setting", "সূর্য ডুবছে"],
};
/** A large time with a small AM or PM. */
const large = (at: Date | null, zone: string) =>
  formatTime(at, zone).replace(/\u00a0(.+)/, " <small>$1</small>");
/** 1:46–6:24 AM: AM or PM once, unless it changes on the way. */
export function timeRange(from: Date, to: Date, zone: string): string {
  const [a, b] = [formatTime(from, zone), formatTime(to, zone)];
  return `${a.slice(-2) === b.slice(-2) ? bareTime(from, zone) : a}–${b}`;
}
/** What the user can do right now, with a ring that runs down to its end. */
function heroNow(
  span: Span,
  next: { id: EventId; at: Date | null; date: string } | null,
  s: Settings,
  confirmed: boolean,
  events: Span[],
  table: Timetable | null,
): string {
  const time = (at: Date) => formatTime(at, s.location.timeZone);
  const until = (at: Date) => L(`until ${time(at)}`, `${time(at)} পর্যন্ত`);
  const ends = (at: Date) =>
    L(
      `<small>until</small> ${bareTime(at, s.location.timeZone)}`,
      `${bareTime(at, s.location.timeZone)} <small>পর্যন্ত</small>`,
    );
  let eyebrow: string,
    title: string,
    big: string,
    note = "",
    { from, to } = span;
  if (span.kind === "rest") {
    eyebrow = L("Do not pray now", "এখন সালাত নয়");
    title = L(...REST_TITLES[span.id as Rest]);
    big = ends(to);
    if (span.id === "sunset")
      note = L(
        "Only today’s missed Asr may still be prayed.",
        "শুধু আজকের আসর বাকি থাকলে পড়া যাবে।",
      );
  } else if (span.kind === "prayer") {
    eyebrow = L("Prayer now", "এখন সালাত");
    title = LABELS[span.id as EventId];
    big = ends(to);
    const rest = events.find(({ id }) => id === "sunrise");
    if (span.id === "fajr" && rest)
      note = L(
        `After Fajr, no voluntary prayer until ${time(rest.to)}.`,
        `ফজরের পর ${time(rest.to)} পর্যন্ত নফল সালাত নেই।`,
      );
    const night = span.id === "isha" ? nightTimes(span.date, s, table) : null;
    if (night)
      note = L(
        `Best before ${time(night.middle)}, the middle of the night.`,
        `মধ্যরাত ${time(night.middle)}-এর আগে পড়া উত্তম।`,
      );
    if (span.id === "asr")
      note = L(
        "After Asr, no voluntary prayer until Maghrib.",
        "আসরের পর মাগরিব পর্যন্ত নফল সালাত নেই।",
      );
  } else {
    eyebrow = L("Your next prayer", "পরবর্তী সালাত");
    title = next ? LABELS[next.id] : "";
    big = next?.at ? large(next.at, s.location.timeZone) : "";
    if (next?.at) to = next.at;
    note = L(`Duha prayer ${until(span.to)}`, `চাশতের সালাত ${until(span.to)}`);
  }
  return `<div class="hero-content"><span class="eyebrow light hero-state">${confirmed ? eyebrow : L("Example prayer times", "উদাহরণ সালাতের সময়")}</span><h2>${title}</h2><div class="hero-time">${big}</div><span id="countdown" class="sr-only"></span>${note ? `<p class="hero-note">${span.kind === "rest" ? `<a href="#hadith/10604">${note}</a>` : note}</p>` : ""}</div><div class="prayer-ring" aria-hidden="true" data-from="${from.getTime()}" data-to="${to.getTime()}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="44" pathLength="100"/></svg><b data-no-translate></b></div>`;
}
export function todayView(
  s: Settings,
  table: Timetable | null,
  date: string,
  now: Date,
  confirmed = true,
  halal = "",
): string {
  let day = null,
    next = null,
    span: Span | null = null,
    spans: Span[] = [],
    error = "";
  try {
    day = getSchedule(date, s, table);
    spans = daySpans(date, s, table);
  } catch (e) {
    error = (e as Error).message;
  }
  try {
    next = nextPrayer(now, s, table);
    span = spanNow(now, s, table);
  } catch {
    /* The day's own times remain visible. */
  }
  const zone = s.location.timeZone;
  /** The times without prayer stay in the highlight above, not in the list. */
  const row = (e: Schedule["events"][number]) => {
    const state =
      span?.kind === "prayer" && span.id === e.id && span.date === date
        ? "now"
        : next?.id === e.id && next.date === date
          ? "next"
          : "";
    return `<div class="prayer-row ${state === "now" ? "is-now" : state === "next" ? "upcoming" : ""}" data-prayer-row${state === "now" ? ' aria-current="time"' : ""}>${confirmed ? `<button type="button" class="prayer-check" data-record="${e.id}" aria-pressed="false">${icon("check")}</button>` : `<span class="prayer-check" aria-hidden="true"></span>`}<div class="prayer-name"><strong>${LABELS[e.id]}</strong><span lang="ar" dir="rtl">${arabic[e.id]}</span></div>${state ? `<span class="next-label">${state === "now" ? L("Now", "এখন") : L("Next", "এরপর")}</span>` : ""}<time>${large(e.at, zone)}</time></div>`;
  };
  const events = day?.events.filter((e) => e.isPrayer) ?? [];
  const night = nightTimes(date, s, table);
  const missing =
    s.mode === "calculated" && (!day || day.events.some((e) => !e.at));
  return `${confirmed ? "" : locationSetup()}<section class="hero today-hero" data-sky="${day ? skyPhase(now, day.events) : "day"}" data-state="${span?.kind ?? "none"}" data-change="${span?.to.getTime() ?? ""}">${
    span
      ? heroNow(span, next, s, confirmed, spans, table)
      : `<div class="hero-content"><span class="eyebrow light">${L("Your next prayer", "পরবর্তী সালাত")}</span><h2>${next ? LABELS[next.id] : "Times unavailable"}</h2>${next ? `<div class="hero-time">${large(next.at, zone)}</div><p><span id="countdown"></span></p>` : `<p><a href="#settings/prayer">${L("Check your prayer settings", "সালাতের সেটিংস দেখুন")}</a></p>`}</div>`
  }</section>
 <div class="today-essentials"><section class="card prayer-card"><div class="section-head today-prayer-heading"><h2>${L("Today’s prayers", "আজকের সালাত")}</h2><a class="button secondary compact" href="#timetable">${icon("calendar")}${L("Timetable", "সময়সূচি")}</a></div>
 ${
   day
     ? `<div class="prayer-list">${events
         .map(row)
         .join(
           "",
         )}${night ? `<div class="night-row">${icon("star")}<span><strong>${L("Tahajjud", "তাহাজ্জুদ")}</strong> <small>${L("last third of night", "রাতের শেষ ভাগ")}</small></span><time>${timeRange(night.lastThird, night.end, zone)}</time></div>` : ""}</div>`
     : s.mode === "calculated"
       ? `<div class="empty"><h3>Times unavailable for this date.</h3><p>${esc(error)}</p></div>`
       : '<div class="empty"><h3>No published times for this date.</h3><a class="button secondary" href="#settings/prayer">Review source</a></div>'
 }${missing ? '<p class="notice">Some solar events are unavailable at this location and date. Follow your community’s high-latitude guidance or import its timetable; unavailable times are not estimated.</p>' : ""}${confirmed ? `<div class="prayer-foot"><a href="#tracker/${esc(date)}"><span><span id="record-summary"></span><span class="sr-only"> · ${L("Prayer history", "সালাতের হিসাব")}</span></span>${icon("chevron-right")}</a></div><p id="record-status" role="status" aria-live="polite" class="small"></p>` : ""}</section>
 </div><a class="ask-line" href="#ask">${icon("search")}<span>${L("What do you need help with?", "কোন বিষয়ে সাহায্য দরকার?")}</span></a><div class="now-tiles">${halal}${momentTile(momentOf(now, day?.events ?? [], new Date(date + "T12:00Z").getUTCDay() === 5), !halal)}</div><nav class="quick" aria-label="${L("Daily shortcuts", "দৈনন্দিন শর্টকাট")}">${[
   ["duas", L("Duas", "দোয়া"), "duas"],
   ["hadith", L("Hadith", "হাদিস"), "scroll-text"],
   ["names", L("99 names", "৯৯ নাম"), "star"],
   ["guide", L("Learn to pray", "সালাত শিখুন"), "guide"],
 ]
   .map(
     ([href, label, glyph]) =>
       `<a href="#${href}">${icon(glyph)}<span>${label}</span></a>`,
   )
   .join("")}</nav>`;
}
export function timetableView(
  s: Settings,
  table: Timetable | null,
  date: string,
): string {
  const days = monthDates(date);
  return `<section class="card timetable-card"><div class="section-head"><h2>${esc(new Intl.DateTimeFormat(locale(), { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(days[0] + "T12:00Z")))}</h2><label class="date-label"><span class="sr-only">Timetable date</span><input id="timetable-date" type="date" min="1900-01-01" max="2100-12-31" value="${esc(date)}"></label></div><div class="table-scroll" tabindex="0" role="region" aria-label="Monthly prayer times"><table><caption class="sr-only">Monthly prayer times</caption><thead><tr><th scope="col">Date</th>${["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"].map((n) => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody>${days
    .map((d) => {
      let day = null;
      try {
        day = getSchedule(d, s, table);
      } catch {
        /* Keep the remaining month accessible. */
      }
      return `<tr class="${d === date ? "selected-date" : ""}"><th scope="row">${Number(d.slice(8)).toLocaleString(locale())}</th>${day ? day.events.map((e) => `<td>${bareTime(e.at, s.location.timeZone)}</td>`).join("") : `<td colspan="6">${s.mode === "published" ? "No published times" : "Unavailable — check location and community guidance"}</td>`}</tr>`;
    })
    .join(
      "",
    )}</tbody></table></div><div class="form-actions"><a class="button secondary" href="#calendar">${icon("calendar")}Add to my calendar</a></div></section>${sourceNote(s, table)}`;
}
export function locationSetup(
  detail = L(
    "Showing example times for Worms, Germany.",
    "এখন জার্মানির ওয়ার্মসের উদাহরণ সময় দেখানো হচ্ছে।",
  ),
): string {
  return `<section class="card location-setup" aria-label="${L("Set your prayer location", "সালাতের অবস্থান নির্ধারণ করুন")}"><span class="location-setup-icon" aria-hidden="true">${icon("pin")}</span><div><h2>${L("Where will you pray?", "আপনি কোথায় সালাত আদায় করবেন?")}</h2><p>${esc(detail)}</p></div><a class="button primary" href="#settings/location" aria-label="${L("Choose your location", "আপনার অবস্থান বেছে নিন")}">${L("Choose", "বেছে নিন")}</a></section>`;
}
