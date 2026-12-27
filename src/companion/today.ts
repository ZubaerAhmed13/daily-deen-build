import { hijriNow, myCalendar } from "../core/hijri.ts";
import { L } from "../core/language.ts";
import { place } from "../core/place.ts";
import { esc, icon } from "../ui/shared.ts";
import { readGoals } from "./goals-state.ts";
import { highlights, shortTitle } from "./highlight.ts";

/**
 * The highlight on Today wears the picture of the special day that is here or
 * near, and names the next one too when two fall together.
 */
function dress(hero: HTMLElement, today: string): void {
  const calendar = myCalendar(localStorage);
  const zone = place.location?.timeZone;
  const evening =
    !!zone &&
    hijriNow(calendar, new Date(), zone, place.maghrib).date !== today;
  const near = highlights(today, evening, calendar);
  if (!near.length) return;
  const [{ day }] = near;
  hero.style.setProperty(
    "--hero-picture",
    `url("${new URL(`days/${day.id}.webp`, document.baseURI).href}")`,
  );
  // The moon of the white days sits inside the ring, not beside it.
  if (day.id === "white") hero.style.setProperty("--hero-x", "0%");
  hero.classList.add("has-picture");
  hero.insertAdjacentHTML(
    "beforeend",
    `<div class="hero-days">${near
      .map(
        ({ day, when }) =>
          `<a class="hero-day" href="#days/${day.id}"><span><strong>${esc(shortTitle(day))}</strong> · ${esc(when)}</span>${icon("chevron-right")}</a>`,
      )
      .join("")}</div>`,
  );
}
/** One quiet row each for a plan or a month that is running. */
export function mountTodayRows(host: HTMLElement, today: string): void {
  const rows: [string, string, string, string][] = [];
  const { plan } = readGoals(localStorage).goals;
  if (plan)
    rows.push([
      "goals",
      "book-open",
      L("Your Qur’an plan", "আপনার কুরআন পরিকল্পনা"),
      plan.today.date === today && plan.read >= plan.today.to
        ? L("Today’s reading is done", "আজকের পড়া শেষ")
        : L("Today’s reading is waiting", "আজকের পড়া বাকি"),
    ]);
  try {
    if (myCalendar(localStorage).parts(today).month === 9)
      rows.push([
        "ramadan",
        "moon",
        L("Ramadan calendar", "রমজানের ক্যালেন্ডার"),
        L("Sehri and Iftar times", "সেহরি ও ইফতারের সময়"),
      ]);
    const hero = document.querySelector<HTMLElement>(".today-hero");
    if (hero && !hero.classList.contains("has-picture")) dress(hero, today);
  } catch {
    /* Without a Hijri calendar the other rows still help. */
  }
  host.innerHTML = rows.length
    ? `<nav class="rows" aria-label="${L("For now", "এখনকার জন্য")}">${rows
        .map(
          ([route, glyph, title, detail]) =>
            `<a href="#${route}">${icon(glyph)}<span>${esc(title)}<small>${esc(detail)}</small></span>${icon("chevron-right")}</a>`,
        )
        .join("")}</nav>`
    : "";
}
