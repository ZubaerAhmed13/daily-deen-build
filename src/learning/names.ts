import { translateText } from "../ui/localize.ts";
import { NAMES } from "./names-data.ts";
import { L, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
export function namesView(): string {
  return `<section class="names-page"><label class="sr-only" for="names-search">${L("Search names or meanings", "নাম বা অর্থ খুঁজুন")}</label><div class="find-field">${icon("search")}<input id="names-search" type="search" maxlength="100" placeholder="${L("Name or meaning", "নাম বা অর্থ")}"></div><p id="names-status" role="status" class="small"></p><div id="names-list" class="names-grid"></div></section>`;
}
export function mountNames(host: HTMLElement): () => void {
  const input = host.querySelector<HTMLInputElement>("#names-search")!,
    list = host.querySelector("#names-list")!;
  const paint = () => {
    const q = input.value.trim().toLowerCase();
    const matches = NAMES.filter((n) =>
      `${n.name} ${n.transliteration} ${n.en.meaning} ${translateText(n.en.meaning)}`
        .toLowerCase()
        .includes(q),
    );
    host.querySelector("#names-status")!.textContent = L(
      `${matches.length} names`,
      `${matches.length.toLocaleString("bn-BD")}টি নাম`,
    );
    list.innerHTML = matches
      .map(
        (n) =>
          `<article class="name-card"><span class="small">${n.number.toLocaleString(locale())}</span><p lang="ar" dir="rtl">${esc(n.name)}</p><h3 data-no-translate>${esc(n.transliteration)}</h3><p>${esc(n.en.meaning)}</p></article>`,
      )
      .join("");
  };
  input.addEventListener("input", paint);
  paint();
  return () => input.removeEventListener("input", paint);
}
