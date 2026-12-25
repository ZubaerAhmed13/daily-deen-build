import { L, getLanguage, locale } from "../core/language.ts";
import { friendlyDate } from "../core/dates.ts";
import { westernDigits } from "../library/corpus.ts";
import { esc, icon } from "../ui/shared.ts";
import { MONTHS, myCalendar } from "../core/hijri.ts";
import { toHijri, toGregorian } from "./conversion.ts";
export function mountConverter(host: HTMLElement, today: string): () => void {
  // Both dates belong together: whichever is changed, the other follows.
  host.innerHTML = `<section class="card converter"><div id="conversion-result" class="conversion-result" role="status" aria-live="polite"></div>
    <label class="cv-date" for="gregorian-date">${L("Date", "তারিখ")}<input id="gregorian-date" type="date" min="1900-01-01" max="2100-12-31" value="${esc(today)}" aria-describedby="conversion-error"></label>
    <p class="cv-swap" aria-hidden="true">${icon("arrow-down")}${icon("arrow-down")}</p>
    <fieldset class="cv-hijri"><legend>${L("Islamic date", "হিজরি তারিখ")}</legend>
      <label for="hijri-day">${L("Day", "দিন")}<input id="hijri-day" inputmode="numeric" maxlength="2" aria-describedby="conversion-error"></label>
      <label for="hijri-month">${L("Month", "মাস")}<select id="hijri-month">${MONTHS.map(([en, bn], i) => `<option value="${i + 1}">${L(en, bn)}</option>`).join("")}</select></label>
      <label for="hijri-year">${L("Year", "বছর")}<input id="hijri-year" inputmode="numeric" maxlength="4" aria-describedby="conversion-error"></label>
    </fieldset>
    <p id="conversion-error" class="form-error small" role="alert"></p></section>`;
  const calendar = myCalendar(localStorage);
  const input = (id: string) => host.querySelector<HTMLInputElement>(`#${id}`)!;
  const result = host.querySelector<HTMLElement>("#conversion-result")!;
  function show(date: string, from?: "hijri") {
    const h = toHijri(date, calendar);
    const n = (value: number) =>
      value.toLocaleString(locale(), { useGrouping: false });
    result.innerHTML = `<h3>${L(`${h.day} ${MONTHS[h.month - 1][0]} ${h.year} AH`, `${n(h.day)} ${MONTHS[h.month - 1][1]} ${n(h.year)} হিজরি`)}</h3><p>${esc(friendlyDate(date))}<span class="sr-only"> ${date}</span></p>`;
    if (from) input("gregorian-date").value = date;
    if (from) return;
    input("hijri-day").value = String(h.day);
    input("hijri-month").value = String(h.month);
    input("hijri-year").value = String(h.year);
  }
  const number = (id: string) => {
    const value = westernDigits(input(id).value.trim());
    if (!/^\d+$/.test(value))
      throw Error("Enter valid whole-number Hijri dates.");
    return Number(value);
  };
  const error = host.querySelector<HTMLElement>("#conversion-error")!;
  const convert = (from?: "hijri") => {
    try {
      show(
        from
          ? toGregorian(
              number("hijri-year"),
              number("hijri-month"),
              number("hijri-day"),
              calendar,
            )
          : input("gregorian-date").value,
        from,
      );
      error.textContent = "";
    } catch (e) {
      error.textContent = (e as Error).message;
    }
  };
  host.addEventListener("input", (event) => {
    const { id } = event.target as HTMLElement;
    if (id === "gregorian-date" && input(id).value) convert();
    // A half-typed year is not a mistake yet.
    else if (id.startsWith("hijri") && input("hijri-year").value.length > 3)
      convert("hijri");
  });
  convert();
  return () => {};
}
