import { dayFor } from "../companion/days-data.ts";
import {
  hijriNow,
  MONTHS,
  myCalendar,
  readMoon,
  refreshAnnounced,
} from "../core/hijri.ts";
import { friendlyDate } from "../core/dates.ts";
import { L, locale } from "../core/language.ts";
import { place } from "../core/place.ts";
import { esc } from "./shared.ts";

/**
 * The Islamic date beside the location, with today's special day. It moves on
 * at Maghrib, when the Islamic day begins, and at each new moon.
 */
export function mountHijri(root: HTMLElement): () => void {
  let shown = "";
  const paint = () => {
    const label = root.querySelector<HTMLAnchorElement>("a.topbar-label");
    if (!label || !place.location) return;
    try {
      const calendar = myCalendar(localStorage);
      const now = hijriNow(
        calendar,
        new Date(),
        place.location.timeZone,
        place.maghrib,
      );
      const special = dayFor(now.date, calendar);
      const n = (value: number) =>
        value.toLocaleString(locale(), { useGrouping: false });
      const [en, bn, ar] = MONTHS[now.month - 1];
      const civil = friendlyDate(
        now.evening ? prior(now.date) : now.date,
        "short",
      );
      shown = `<strong><span>${n(now.day)} ${L(en, bn)}</span> <span lang="ar" dir="rtl">${ar}</span></strong><span class="topbar-day${special ? " is-special" : ""}">${special ? `${now.evening ? L("Tonight", "আজ রাত") + " · " : ""}${esc(L(...(special.short ?? special.title)))}` : esc(civil)}</span>`;
      label.href = special ? `#days/${special.id}` : "#days";
      if (label.dataset.shown !== shown) {
        label.dataset.shown = shown;
        label.innerHTML = shown;
        label.classList.toggle("is-special", !!special);
      }
    } catch {
      /* Without a Hijri calendar the ordinary date stays. */
    }
  };
  const prior = (date: string) =>
    new Date(Date.parse(date + "T12:00Z") - 864e5).toISOString().slice(0, 10);
  const update = () => {
    paint();
    if (readMoon(localStorage).follow !== "saudi" || !navigator.onLine) return;
    void refreshAnnounced(localStorage, new Date())
      .then((changed) => {
        if (changed) document.dispatchEvent(new CustomEvent("moon-changed"));
      })
      .catch(() => {});
  };
  setInterval(paint, 30_000);
  addEventListener("online", update);
  document.addEventListener("moon-changed", paint);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) update();
  });
  update();
  return paint;
}
