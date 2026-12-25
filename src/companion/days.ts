import { addDays, friendlyDate, formatTime } from "../core/dates.ts";
import {
  hijriNow,
  MONTHS,
  MOON_KEY,
  myCalendar,
  readMoon,
  refreshAnnounced,
} from "../core/hijri.ts";
import type { Follow, HijriCalendar, MoonChoice } from "../core/hijri.ts";
import { L, getLanguage, locale } from "../core/language.ts";
import { crescent, moonPhase } from "../core/moon.ts";
import { place } from "../core/place.ts";
import { downloadFile } from "../planner/download.ts";
import { esc, icon } from "../ui/shared.ts";
import { daysCalendar, kindOf, specialDays } from "./days-data.ts";
import type { SpecialDay } from "./days-data.ts";
import { DAY_TEXT } from "./days-text.ts";

const number = (value: number) =>
  value.toLocaleString(locale(), { useGrouping: false });
export const monthName = (month: number) =>
  L(MONTHS[month - 1][0], MONTHS[month - 1][1]);
export function whenText(day: SpecialDay, today: string): string {
  const days = Math.round(
    (Date.parse(day.date + "T12:00Z") - Date.parse(today + "T12:00Z")) / 864e5,
  );
  return days <= 0
    ? day.end
      ? L("Now", "চলছে")
      : L("Today", "আজ")
    : days === 1
      ? L("Tomorrow", "আগামীকাল")
      : L(`In ${number(days)} days`, `${number(days)} দিন পর`);
}
const dates = (day: SpecialDay) =>
  day.end
    ? `${esc(friendlyDate(day.date, "short"))} – ${esc(friendlyDate(day.end, "short"))}`
    : esc(friendlyDate(day.date));
/** The Hijri date of a day, such as "10 Muharram 1449". */
function hijriText(date: string, calendar: HijriCalendar): string {
  const { day, month, year } = calendar.parts(date);
  return `${number(day)} ${monthName(month)} ${number(year)}`;
}
function addToCalendar(days: SpecialDay[], status: HTMLElement) {
  downloadFile(
    daysCalendar(days, getLanguage() === "bn", new Date()),
    "islamic-special-days.ics",
    "text/calendar;charset=utf-8",
  );
  status.hidden = false;
  status.textContent = L(
    "Open the downloaded file and choose your calendar.",
    "ডাউনলোড হওয়া ফাইলটি খুলে আপনার ক্যালেন্ডার বেছে নিন।",
  );
}

/** The moon as it stands tonight, drawn from its real phase. */
export function moonDrawing(now: Date): string {
  const { cycle, lit } = moonPhase(now);
  const waxing = cycle < 0.5;
  const k = Math.abs(2 * lit - 1) * 46;
  const edge = waxing ? 1 : 0;
  // The southern half of the world sees the moon the other way up.
  const south = (place.location?.latitude ?? 1) < 0;
  return `<svg class="dy-moon" viewBox="0 0 100 100" aria-hidden="true"${south ? ' style="rotate:180deg"' : ""}><circle cx="50" cy="50" r="46" class="dark"/><path d="M50 4A46 46 0 0 ${edge} 50 96A${k.toFixed(1)} 46 0 0 ${lit > 0.5 ? edge : 1 - edge} 50 4Z" class="lit"/><g class="seas"><circle cx="38" cy="36" r="11"/><circle cx="60" cy="30" r="7"/><circle cx="62" cy="56" r="9"/><circle cx="34" cy="62" r="6"/><circle cx="50" cy="76" r="5"/></g></svg>`;
}
function phaseName(now: Date): string {
  const { cycle } = moonPhase(now);
  const names: [string, string][] = [
    ["New moon", "অমাবস্যা"],
    ["Young crescent", "নতুন চাঁদ"],
    ["First quarter", "প্রথম চতুর্থাংশ"],
    ["Growing moon", "বাড়ন্ত চাঁদ"],
    ["Full moon", "পূর্ণিমা"],
    ["Shrinking moon", "ক্ষয়িষ্ণু চাঁদ"],
    ["Last quarter", "শেষ চতুর্থাংশ"],
    ["Old crescent", "শেষ চাঁদ"],
  ];
  return L(...names[Math.round(cycle * 8) % 8]);
}
const FOLLOW: [Follow, [string, string]][] = [
  ["moon", ["Moon where I am", "আমার এলাকার চাঁদ"]],
  ["saudi", ["Saudi Arabia", "সৌদি আরব"]],
  ["diyanet", ["Diyanet (Türkiye)", "দিয়ানেত (তুরস্ক)"]],
];

function moonCard(calendar: HijriCalendar): string {
  const now = new Date();
  const zone = place.location?.timeZone ?? "UTC";
  const today = hijriNow(calendar, now, zone, place.maghrib);
  const next = calendar.start(today.index + 1);
  const nextName = monthName(((today.index + 1) % 12) + 1);
  return `<a class="card dy-now" href="#days/moon">${moonDrawing(now)}<span><strong>${number(today.day)} ${monthName(today.month)} ${number(today.year)}</strong><small>${phaseName(now)} · ${esc(L(`${nextName} begins ${friendlyDate(next, "short")}`, `${nextName} শুরু ${friendlyDate(next, "short")}`))}</small></span><span class="dy-change">${L("Change", "বদলান")}</span></a>`;
}

function list(host: HTMLElement, today: string, signal: AbortSignal): void {
  const calendar = myCalendar(localStorage);
  const days = specialDays(today, calendar);
  host.innerHTML = `${moonCard(calendar)}
  <ol class="dy-list">${days
    .map(
      (day) =>
        `<li data-day="${day.id}"><a class="dy-card" href="#days/${day.id}"><img src="days/${day.id}.webp" alt="" loading="lazy" decoding="async" width="1080" height="675"><span class="dy-copy"><span class="dy-when">${whenText(day, today)}</span><strong>${esc(L(...day.title))}</strong><small>${dates(day)}</small></span></a></li>`,
    )
    .join("")}</ol>
  <div class="form-actions"><button type="button" class="button primary" id="days-calendar">${icon("calendar")}${L("Add all to my calendar", "সব আমার ক্যালেন্ডারে যোগ করুন")}</button></div><p class="small" role="status" id="days-status" hidden></p>
  <p class="small gl-foot">${L("Confirm Ramadan and Eid with your mosque.", "রমজান ও ঈদের তারিখ আপনার মসজিদ থেকে নিশ্চিত করুন।")}</p>`;
  host.querySelector("#days-calendar")!.addEventListener(
    "click",
    () =>
      // A weekly day would need fifty entries, so Friday stays on this page.
      addToCalendar(
        days.filter(({ id }) => id !== "friday"),
        host.querySelector("#days-status")!,
      ),
    { signal },
  );
}

function detail(
  host: HTMLElement,
  id: string,
  today: string,
  signal: AbortSignal,
): void {
  const calendar = myCalendar(localStorage);
  const kind = kindOf(id)!;
  const text = DAY_TEXT[id];
  const day = specialDays(today, calendar).find((item) => item.id === id);
  const links: Record<string, [string, string, string]> = {
    ramadan: ["ramadan", "Ramadan calendar", "রমজানের ক্যালেন্ডার"],
    tennights: ["ramadan", "Ramadan calendar", "রমজানের ক্যালেন্ডার"],
    fitr: ["zakat", "Work out Zakat al-Fitr", "ফিতরা হিসাব করুন"],
    miraj: ["guide", "Learn to pray", "সালাত শিখুন"],
    friday: ["guide/friday", "How to pray Jumu‘ah", "জুমা যেভাবে পড়বেন"],
    adha: ["guide/eid", "How to pray Eid", "ঈদের সালাত যেভাবে পড়বেন"],
  };
  const more = links[id];
  const heading = document.querySelector("#main h1");
  if (heading) heading.textContent = L(...kind.title);
  host.innerHTML = `<header class="dy-hero"><img src="days/${id}.webp" alt="" width="1080" height="675"><div class="dy-copy">${day ? `<span class="dy-when">${whenText(day, today)}</span>` : ""}${day ? `<p>${dates(day)}</p><p>${hijriText(day.date, calendar)}${day.end ? ` – ${hijriText(day.end, calendar)}` : ""}</p>` : ""}</div></header>
  <section class="card"><h2>${L("What to do", "কী করবেন")}</h2><ul class="dy-todo">${text.todo.map((item) => `<li>${icon("check")}<span>${esc(L(...item))}</span></li>`).join("")}</ul></section>
  <section class="card"><h2>${L("History", "ইতিহাস")}</h2><p>${esc(L(...text.history))}</p></section>
  <section class="card"><h2>${L("Why it matters", "কেন গুরুত্বপূর্ণ")}</h2><p>${esc(L(...text.why))}</p></section>
  ${text.note ? `<section class="card dy-note"><h2>${L("Good to know", "জেনে রাখুন")}</h2><p>${esc(L(...text.note))}</p></section>` : ""}
  <div class="form-actions">${more ? `<a class="button primary" href="#${more[0]}">${L(more[1], more[2])}</a>` : ""}${day && id !== "friday" ? `<button type="button" class="button secondary" id="days-calendar">${icon("calendar")}${L("Add to my calendar", "আমার ক্যালেন্ডারে যোগ করুন")}</button>` : ""}</div><p class="small" role="status" id="days-status" hidden></p>`;
  host
    .querySelector("#days-calendar")
    ?.addEventListener(
      "click",
      () => addToCalendar([day!], host.querySelector("#days-status")!),
      { signal },
    );
}

/** One Islamic month: its own day large, the civil date small beneath. */
function monthGrid(
  calendar: HijriCalendar,
  index: number,
  today: string,
): string {
  const start = calendar.start(index);
  const length = calendar.parts(start).length;
  const lead = (new Date(start + "T12:00Z").getUTCDay() + 6) % 7;
  const special = new Map<string, SpecialDay>();
  for (const day of specialDays(start, calendar, length - 1))
    if (day.id !== "friday" && day.id !== "shawwal")
      for (let i = 0; i < length; i++) {
        const date = addDays(start, i);
        if (date >= day.date && date <= (day.end ?? day.date))
          if (!special.has(date) || !day.end) special.set(date, day);
      }
  const names = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale(), {
      weekday: "narrow",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(2024, 0, 1 + i))),
  );
  const cells = Array.from({ length }, (_, i) => {
    const date = addDays(start, i);
    const day = special.get(date);
    const inner = `<b>${number(i + 1)}</b><small>${number(Number(date.slice(8)))}</small>`;
    const label = `${number(i + 1)} · ${friendlyDate(date, "short")}${day ? ` · ${L(...day.title)}` : ""}`;
    const now = date === today ? ' aria-current="date"' : "";
    return day
      ? `<a href="#days/${day.id}" class="is-special" aria-label="${esc(label)}"${now}>${inner}</a>`
      : `<span aria-label="${esc(label)}" role="img"${now}>${inner}</span>`;
  });
  return `<div class="dy-grid">${names.map((name) => `<i aria-hidden="true">${name}</i>`).join("")}${'<span class="is-blank" aria-hidden="true"></span>'.repeat(lead)}${cells.join("")}</div>`;
}

/** Which calendar to follow, and a one-day correction for this month. */
function moonPage(host: HTMLElement, signal: AbortSignal): void {
  let choice = readMoon(localStorage);
  const zone = place.location?.timeZone ?? "UTC";
  const save = (next: MoonChoice, focus: string) => {
    choice = next;
    let warning = "";
    try {
      localStorage.setItem(MOON_KEY, JSON.stringify(next));
    } catch {
      warning = L("This could not be saved.", "সংরক্ষণ করা যায়নি।");
    }
    paint(warning);
    host.querySelector<HTMLElement>(focus)?.focus();
    document.dispatchEvent(new CustomEvent("moon-changed"));
    if (next.follow === "saudi") update();
  };
  const update = () =>
    void refreshAnnounced(localStorage, new Date(), signal)
      .then((changed) => {
        if (!changed || signal.aborted) return;
        paint();
        document.dispatchEvent(new CustomEvent("moon-changed"));
      })
      .catch(() => {});
  function paint(warning = "") {
    const now = new Date();
    const calendar = myCalendar(localStorage);
    const today = hijriNow(calendar, now, zone, place.maghrib);
    const evening = addDays(today.start, 28);
    const seen =
      place.location && today.date <= addDays(evening, 1)
        ? crescent(evening, place.location)
        : null;
    const base = choice.shift?.month === today.index ? choice.shift.days : 0;
    const lit = Math.round(moonPhase(now).lit * 100);
    const months = [1, 2, 3, 4, 5, 6].map((step) => {
      const index = today.index + step;
      return `<li><span lang="ar" dir="rtl">${MONTHS[index % 12][2]}</span><strong>${monthName((index % 12) + 1)}</strong><time>${esc(friendlyDate(calendar.start(index), "short"))}</time></li>`;
    });
    host.innerHTML = `<section class="card dy-tonight">${moonDrawing(now)}<span class="dy-arabic" lang="ar" dir="rtl">${MONTHS[today.month - 1][2]}</span><h2>${number(today.day)} ${monthName(today.month)} ${number(today.year)}</h2><p>${phaseName(now)} · ${number(lit)}%</p>${seen ? `<p class="small">${esc(L(`Look for the new moon on ${friendlyDate(evening, "short")}, just after ${formatTime(seen.sunset, zone)}${seen.visible ? "." : ". It will be hard to see."}`, `নতুন চাঁদ খুঁজুন ${friendlyDate(evening, "short")}, ${formatTime(seen.sunset, zone)}-এর পরপর${seen.visible ? "।" : "। দেখা কঠিন হবে।"}`))}</p>` : ""}</section>
    <section class="card"><h2 id="moon-follow">${L("Follow", "অনুসরণ করুন")}</h2><div class="choice-list" role="radiogroup" aria-labelledby="moon-follow">${FOLLOW.map(([id, label]) => `<label class="choice"><input type="radio" name="moon" value="${id}"${choice.follow === id ? " checked" : ""}><span>${L(...label)}</span></label>`).join("")}</div>
    <h2 id="moon-shift">${L(`My mosque started ${monthName(today.month)}`, `আমার মসজিদে ${monthName(today.month)} শুরু হয়েছে`)}</h2><div class="segmented" role="group" aria-labelledby="moon-shift">${(
      [
        [-1, L("A day earlier", "এক দিন আগে")],
        [0, L("Same day", "একই দিনে")],
        [1, L("A day later", "এক দিন পরে")],
      ] as const
    )
      .map(
        ([value, label]) =>
          `<button type="button" data-shift="${value}" aria-pressed="${base === value}">${label}</button>`,
      )
      .join(
        "",
      )}</div><p class="small" role="status">${esc(warning)}</p></section>
    <section class="card"><h2>${monthName(today.month)}</h2>${monthGrid(calendar, today.index, today.date)}</section>
    <section class="card"><h2>${L("Next months", "পরের মাসগুলো")}</h2><ol class="dy-months">${months.join("")}</ol></section>
    <div class="form-actions"><a class="button secondary" href="#dates">${icon("calendar")}${L("Date converter", "তারিখ রূপান্তর")}</a><a class="button secondary" href="#ramadan">${icon("moon")}${L("Ramadan calendar", "রমজানের ক্যালেন্ডার")}</a></div>`;
    host
      .querySelectorAll<HTMLInputElement>("input[name=moon]")
      .forEach((input) =>
        input.addEventListener(
          "change",
          () =>
            save(
              { follow: input.value as Follow, shift: null },
              `input[value=${input.value}]`,
            ),
          { signal },
        ),
      );
    host.querySelectorAll<HTMLElement>("[data-shift]").forEach((button) =>
      button.addEventListener(
        "click",
        () => {
          const days = Number(button.dataset.shift);
          // The month as it is now, whichever way it was moved before.
          save(
            {
              ...choice,
              shift: days ? { month: today.index, days: days as -1 | 1 } : null,
            },
            `[data-shift="${days}"]`,
          );
        },
        { signal },
      ),
    );
  }
  paint();
  if (choice.follow === "saudi") update();
}

export function mountDays(
  host: HTMLElement,
  section: string | undefined,
  today: string,
  signal: AbortSignal,
): void {
  try {
    if (section === "moon") moonPage(host, signal);
    else if (section && DAY_TEXT[section]) detail(host, section, today, signal);
    else list(host, today, signal);
  } catch {
    host.innerHTML = `<section class="card"><p role="alert">${L("This browser does not support the Islamic calendar.", "এই ব্রাউজারে ইসলামি ক্যালেন্ডার নেই।")}</p></section>`;
  }
}
