import { L, getLanguage, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import { bindAyahMore, verseMarkup } from "./view.ts";
import { tafsirMarkup } from "./tafsir.ts";
import { studyIntro, studyActions } from "./study-markup.ts";
import { parseReference, westernDigits } from "./corpus.ts";
import type { Corpus, Surah, Verse } from "./corpus.ts";
import {
  isMeccan,
  partAt,
  PARTS,
  partName,
  partRange,
  partTotal,
  positionOf,
  revealed,
} from "./parts.ts";
import type { PartKind } from "./parts.ts";
import { readerOptions } from "./reader-options.ts";
import { scene } from "./scene.ts";
import { splitBasmala, surahTitle } from "./names.ts";

const STEP = 20;
const number = (value: number) =>
  value.toLocaleString(locale(), { useGrouping: false });

/** What an address such as quran/25/1 or quran/page/360 shows. */
export interface ReaderPlace {
  kind: PartKind | "surah";
  number: number;
  /** The whole surah or part, as positions among all ayat. */
  whole: { start: number; end: number };
  /** The ayat on this screen. */
  start: number;
  end: number;
  target: number;
}
export function readerPlace(corpus: Corpus, path: string): ReaderPlace | null {
  const [, first, second, third] = path.split("/");
  if (PARTS.includes(first as PartKind)) {
    const kind = first as PartKind;
    const whole = /^\d+$/.test(second ?? "")
      ? partRange(kind, Number(second))
      : null;
    const offset = third === undefined ? 0 : Number(third) - 1;
    if (!whole || !(offset >= 0 && offset < whole.end - whole.start))
      return null;
    // A page or a ruku is read in one go; a juz is far too long for that.
    const short = kind === "page" || kind === "ruku";
    const start = short
      ? whole.start
      : whole.start + Math.floor(offset / STEP) * STEP;
    return {
      kind,
      number: Number(second),
      whole,
      start,
      end: short ? whole.end : Math.min(start + STEP, whole.end),
      target: whole.start + offset,
    };
  }
  // A surah alone opens at its first ayah.
  const reference =
    path.split("/").length <= 3
      ? parseReference(first + ":" + (second ?? 1))
      : null;
  if (!reference) return null;
  const at = positionOf(reference.surah, 1);
  const start = at + Math.floor((reference.ayah - 1) / STEP) * STEP;
  const whole = {
    start: at,
    end: at + corpus.surahs[reference.surah - 1].count,
  };
  return {
    kind: "surah",
    number: reference.surah,
    whole,
    start,
    end: Math.min(start + STEP, whole.end),
    target: at + reference.ayah - 1,
  };
}

function ayah(verse: Verse, surah: Surah, whole: boolean): string {
  const [basmala, arabic] = splitBasmala(verse);
  const { ref } = verse;
  return `${verse.ayah === 1 && !whole ? `<p class="surah-break"><strong>${esc(surahTitle(surah))}</strong><span lang="ar" dir="rtl">${esc(surah.arabic)}</span></p>` : ""}${basmala ? `<p class="basmala" lang="ar" dir="rtl">${esc(basmala)}</p>` : ""}<div class="study-verse" data-study-ref="${ref}">${verseMarkup(verse, { arabic, label: whole ? number(verse.ayah) : ref, explain: true })}${studyActions(ref)}${tafsirMarkup(ref)}</div>`;
}

const options = (count: number, chosen: number, label: (n: number) => string) =>
  Array.from(
    { length: count },
    (_, i) =>
      `<option value="${i + 1}"${i + 1 === chosen ? " selected" : ""}>${label(i + 1)}</option>`,
  ).join("");
const switchLabel = (id: string, text: string, checked = true) =>
  `<label class="qt-switch" for="${id}"><span>${text}</span><input id="${id}" type="checkbox" role="switch"${checked ? " checked" : ""}></label>`;

/** Everything that changes the page, in one sheet that slides up. */
function tools(corpus: Corpus, place: ReaderPlace): string {
  const verse = corpus.verses[place.target];
  const tabs: (PartKind | "surah")[] = ["surah", ...PARTS];
  const chosen = (kind: PartKind | "surah") =>
    kind === "surah" ? verse.surah : partAt(kind, place.target);
  return `<dialog class="quran-tools" id="quran-tools" aria-labelledby="quran-tools-title"><div class="qt-head"><button type="button" class="qt-close" data-close-tools aria-label="${L("Close", "বন্ধ করুন")}">${icon("x")}</button><h2 id="quran-tools-title">${L("Quick tools", "দ্রুত উপকরণ")}</h2></div>
  <div class="qt-body">
  <form id="jump-verse" class="qt-group"><div class="quran-tabs" role="group" aria-label="${L("Go to", "যেখানে যাবেন")}">${tabs.map((kind) => `<button type="button" data-jump-kind="${kind}" aria-pressed="${kind === place.kind}">${partName(kind)}</button>`).join("")}</div>${tabs
    .map(
      (kind) =>
        `<div class="qt-jump" data-jump-row="${kind}"${kind === place.kind ? "" : " hidden"}><label for="jump-${kind}" class="sr-only">${partName(kind)}</label><select id="jump-${kind}">${kind === "surah" ? options(114, chosen(kind), (n) => `${number(n)}. ${esc(surahTitle(corpus.surahs[n - 1]))}`) : options(partTotal(kind), chosen(kind), (n) => `${partName(kind)} ${number(n)}`)}</select>${kind === "surah" ? `<label for="jump-ayah" class="sr-only">${L("Jump to ayah", "যে আয়াতে যাবেন")}</label><input id="jump-ayah" inputmode="numeric" maxlength="3" value="${verse.ayah}" aria-describedby="jump-hint" placeholder="${L("Ayah", "আয়াত")}">` : ""}<button class="button primary">${L("Go", "যান")}</button></div>`,
    )
    .join(
      "",
    )}<p id="jump-hint" class="small"${place.kind === "surah" ? "" : " hidden"}>${L("Ayat", "আয়াত")} ${number(1)}–${number(corpus.surahs[verse.surah - 1].count)}</p><p id="jump-status" class="small" role="status"></p></form>
  ${readerOptions()}
  ${getLanguage() === "en" ? `<div class="qt-group"><label for="english-edition">English translation</label><select id="english-edition"><option value="easy"${corpus.edition === "easy" ? " selected" : ""}>Clear modern English</option><option value="pickthall"${corpus.edition === "easy" ? "" : " selected"}>Pickthall (1930)</option></select></div>` : ""}
  <fieldset class="qt-group"><legend>${L("Listening", "শোনা")}</legend>${switchLabel("recitation-follow-ayah", L("Follow the recitation", "তিলাওয়াতের সঙ্গে চলুক"))}<div class="qt-actions"><button type="button" class="button secondary" data-audio-options data-close-tools>${L("Reciter", "কারি")}</button><button type="button" class="button secondary" data-download-surah="${verse.surah}">${L("Download Alafasy for offline listening", "অফলাইনে শোনার জন্য আলাফাসি ডাউনলোড")}</button><button type="button" class="text-button" data-remove-surah="${verse.surah}" hidden>${L("Remove offline recording", "অফলাইন রেকর্ডিং মুছুন")}</button></div><p class="small" data-offline-media-status role="status"></p></fieldset>
  <div class="qt-group"><strong class="qt-title">${L("Explanations", "ব্যাখ্যা")}</strong><div id="tafsir-offline"></div></div>
  </div></dialog>`;
}

export function readerMarkup(
  corpus: Corpus,
  path: string,
): { html: string; target: string | null; title: string } {
  const place = readerPlace(corpus, path);
  if (!place)
    return {
      html: '<section class="card empty"><h2>That verse reference is not valid.</h2><p>Choose an existing surah and ayah.</p><a class="button secondary" href="#quran">Browse the Qur’an</a></section>',
      target: null,
      title: "",
    };
  const { kind, whole, start, end } = place;
  const verses = corpus.verses.slice(start, end);
  const first = verses[0];
  const last = verses.at(-1)!;
  const surah = corpus.surahs[first.surah - 1];
  const inSurah = kind === "surah";
  const total = whole.end - whole.start;
  const go = (href: string, label: string, primary = false) =>
    `<a class="button ${primary ? "primary" : "secondary"}" href="#quran${href}">${label}</a>`;
  const base = inSurah ? `/${place.number}` : `/${kind}/${place.number}`;
  const unit = partName(kind).toLocaleLowerCase();
  const count = inSurah ? 114 : partTotal(kind);
  const beside = (n: number) => (inSurah ? `/${n}/1` : `/${kind}/${n}`);
  const previous =
    start > whole.start
      ? go(
          `${base}/${start - whole.start - STEP + 1}`,
          L("Previous verses", "আগের আয়াত"),
        )
      : place.number > 1
        ? go(
            beside(place.number - 1),
            L(`Previous ${unit}`, `আগের ${partName(kind)}`),
          )
        : "<span></span>";
  const next =
    end < whole.end
      ? go(
          `${base}/${end - whole.start + 1}`,
          L("Next verses", "পরের আয়াত"),
          true,
        )
      : place.number < count
        ? go(
            beside(place.number + 1),
            L(`Next ${unit}`, `পরের ${partName(kind)}`),
            true,
          )
        : go("", L("All surahs", "সব সূরা"));
  const name = surahTitle(surah);
  const title = inSurah
    ? `${number(surah.id)}. ${name}`
    : `${partName(kind)} ${number(place.number)}`;
  /** "Al-Baqara 2:142–252", or both names when it runs on into another. */
  const range = (from: number, to: number) => {
    const [a, b] = [corpus.verses[from], corpus.verses[to - 1]];
    const title = (verse: Verse) =>
      esc(surahTitle(corpus.surahs[verse.surah - 1]));
    return a.surah === b.surah
      ? `${title(a)} ${a.ref}–${b.ayah}`
      : `${title(a)} ${a.ref} – ${title(b)} ${b.ref}`;
  };
  return {
    // The first ayah opens with the head of its surah above it.
    target:
      place.target === whole.start
        ? null
        : `verse-${corpus.verses[place.target].surah}-${corpus.verses[place.target].ayah}`,
    title,
    html: `<section class="card reader-heading surah-banner"><div class="surah-banner-text"><h2>${inSurah ? `<span class="sr-only">${esc(name)}</span> <span lang="ar" dir="rtl">${esc(surah.arabic)}</span>` : range(whole.start, whole.end)}</h2>${inSurah && getLanguage() === "en" ? `<p>${esc(surah.meaning)}</p>` : ""}<p class="small">${L(`${total} verses`, `${number(total)} আয়াত`)}${inSurah ? ` · ${revealed(surah.id)}` : ""}</p><p class="small" id="reader-place"></p></div>${scene(isMeccan(surah.id))}<div class="surah-banner-actions"><button type="button" class="button primary" ${inSurah ? `data-listen-surah="${surah.id}" aria-label="${L("Listen to whole surah", "সম্পূর্ণ সূরা শুনুন")}"` : `data-listen-from="${first.ref}"`} data-surah-title="${esc(name)}">${icon("play")}<span>${L("Listen", "শুনুন")}</span></button><button type="button" class="button secondary" data-auto-scroll aria-pressed="false">${icon("arrow-down")}<span>${L("Auto scroll", "নিজে স্ক্রল")}</span></button></div></section><p class="small spaced reader-range-label">${inSurah ? L(`Ayat ${first.ayah}–${last.ayah} of ${total}`, `মোট ${number(total)} আয়াতের ${number(first.ayah)}–${number(last.ayah)}`) : range(start, end)}</p><div class="reader-verses">${verses.map((verse) => ayah(verse, corpus.surahs[verse.surah - 1], inSurah)).join("")}</div><div class="reader-study-bottom">${studyIntro()}</div><div class="reader-pagination">${previous}${next}</div>${tools(corpus, place)}`,
  };
}

/** The sheet, the menus under an ayah, and going somewhere else. */
export function bindReader(
  host: HTMLElement,
  title: string,
  signal: AbortSignal,
) {
  const heading = document.querySelector<HTMLElement>("#main h1");
  if (heading && title) heading.textContent = title;
  const sheet = host.querySelector<HTMLDialogElement>("#quran-tools");
  if (!sheet) return;
  const opener = document.createElement("button");
  opener.type = "button";
  opener.className = "quran-tools-button";
  opener.dataset.quranTools = "";
  opener.setAttribute("aria-label", L("Quick tools", "দ্রুত উপকরণ"));
  opener.innerHTML = icon("sliders-horizontal");
  document.querySelector(".topbar")?.append(opener);
  signal.addEventListener("abort", () => opener.remove());
  opener.addEventListener("click", () => sheet.showModal(), { signal });
  sheet.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element;
      // The dimmed page around the sheet belongs to the dialog itself.
      if (target === sheet || target.closest("[data-close-tools]"))
        sheet.close();
      const kind =
        target.closest<HTMLElement>("[data-jump-kind]")?.dataset.jumpKind;
      if (!kind) return;
      for (const tab of sheet.querySelectorAll<HTMLElement>("[data-jump-kind]"))
        tab.setAttribute("aria-pressed", String(tab.dataset.jumpKind === kind));
      for (const row of sheet.querySelectorAll<HTMLElement>("[data-jump-row]"))
        row.hidden = row.dataset.jumpRow !== kind;
      sheet.querySelector<HTMLElement>("#jump-hint")!.hidden = kind !== "surah";
    },
    { signal },
  );
  const surahs = sheet.querySelector<HTMLSelectElement>("#jump-surah")!;
  const ayahs = sheet.querySelector<HTMLInputElement>("#jump-ayah")!;
  surahs.addEventListener("change", () => (ayahs.value = "1"), { signal });
  sheet.querySelector("#jump-verse")!.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      const kind = sheet.querySelector<HTMLElement>(
        '[data-jump-kind][aria-pressed="true"]',
      )!.dataset.jumpKind!;
      const chosen = sheet.querySelector<HTMLSelectElement>(
        `#jump-${kind}`,
      )!.value;
      const ref =
        kind === "surah"
          ? parseReference(`${chosen}:${westernDigits(ayahs.value || "1")}`)
          : null;
      if (kind === "surah" && !ref) {
        sheet.querySelector("#jump-status")!.textContent = L(
          "Choose an existing ayah in this surah.",
          "এই সূরায় আছে এমন একটি আয়াত বেছে নিন।",
        );
        return;
      }
      sheet.close();
      const next = ref
        ? `quran/${ref.surah}/${ref.ayah}`
        : `quran/${kind}/${chosen}`;
      if (location.hash !== "#" + next) location.hash = next;
      else
        host
          .querySelector(`#verse-${ref?.surah}-${ref?.ayah}`)
          ?.scrollIntoView();
    },
    { signal },
  );
  bindAyahMore(host, signal);
}
