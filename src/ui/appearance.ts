import { L } from "../core/language.ts";
import { icon } from "./shared.ts";

const THEME_KEY = "islamic-companion.appearance.v1";
const AUTO_KEY = "islamic-companion.appearance-auto.v1";
const THEMES = [
  {
    id: "jade",
    en: "Jade",
    bn: "জেড",
    detail: ["Forest green and ivory", "বন-সবুজ ও হাতির দাঁতের আভা"],
    chrome: "#fffefa",
    dark: false,
  },
  {
    id: "porcelain",
    en: "Porcelain",
    bn: "পোরসেলিন",
    detail: ["Cloud white and slate", "মেঘসাদা ও ধূসর"],
    chrome: "#ffffff",
    dark: false,
  },
  {
    id: "dune",
    en: "Dune",
    bn: "ডিউন",
    detail: ["Warm paper and copper", "উষ্ণ কাগজ ও তামাটে আভা"],
    chrome: "#fffaf1",
    dark: false,
  },
  {
    id: "aegean",
    en: "Aegean",
    bn: "এজিয়ান",
    detail: ["Sea blue and mist", "সমুদ্রনীল ও কুয়াশার আভা"],
    chrome: "#fbfdff",
    dark: false,
  },
  {
    id: "plum",
    en: "Plum Dusk",
    bn: "প্লাম ডাস্ক",
    detail: ["Aubergine and lilac", "বেগুনি ও লাইলাক"],
    chrome: "#312639",
    dark: true,
  },
  {
    id: "midnight",
    en: "Midnight",
    bn: "মিডনাইট",
    detail: ["Deep navy and ice blue", "গাঢ় নীল ও বরফনীল"],
    chrome: "#192633",
    dark: true,
  },
] as const;
type Theme = (typeof THEMES)[number];
export type ThemeId = Theme["id"];
type ThemeStorage = Pick<Storage, "getItem" | "setItem">;

function findTheme(id: string | null): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function themeName(id: ThemeId): string {
  const theme = findTheme(id);
  return L(theme.en, theme.bn);
}

export function appearancePicker(selected: ThemeId): string {
  return `<fieldset class="appearance-picker">
    <legend>${L("App theme", "অ্যাপের থিম")}</legend>
    <div class="appearance-grid">${THEMES.map(
      (theme) => `<label class="appearance-option">
      <input class="sr-only" type="radio" name="app-theme" value="${theme.id}" aria-label="${L(theme.en, theme.bn)}" ${selected === theme.id ? "checked" : ""}>
      <span class="appearance-card" data-theme-option="${theme.id}">
        <span class="appearance-sample" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="appearance-name">${L(theme.en, theme.bn)}<span aria-hidden="true" class="appearance-check">${icon("check")}</span></span>
        <span class="appearance-description">${L(theme.detail[0], theme.detail[1])}</span>
      </span></label>`,
    ).join("")}</div>
    <label class="settings-toggle-row appearance-auto" for="theme-auto"><span class="settings-toggle-copy"><strong>${L("Dark when my device is dark", "ডিভাইস ডার্ক হলে অ্যাপও ডার্ক")}</strong><span class="small">${L("Uses Midnight at those times, then returns to your theme.", "তখন মিডনাইট থিম দেখাবে, পরে আপনার থিমে ফিরবে।")}</span></span><input id="theme-auto" name="theme-auto" type="checkbox"${document.documentElement.hasAttribute("data-theme-auto") ? " checked" : ""}></label>
    <p class="small" id="appearance-status" role="status"></p>
  </fieldset>`;
}

/** The Qur'an pages may use warm paper instead of a light app theme. */
let warm = false;
export function setWarmPage(on: boolean) {
  if (warm === on) return;
  warm = on;
  document.dispatchEvent(new Event("warm-page-change"));
}
export function mountAppearance(root: HTMLElement, storage: ThemeStorage) {
  let selected = THEMES[0] as Theme;
  const page = document.documentElement;
  const deviceDark = matchMedia("(prefers-color-scheme: dark)");
  function setAuto(on: boolean) {
    page.toggleAttribute("data-theme-auto", on);
  }
  function apply(choice: Theme) {
    selected = choice;
    const theme =
      deviceDark.matches && !choice.dark && page.hasAttribute("data-theme-auto")
        ? findTheme("midnight")
        : warm && !choice.dark
          ? findTheme("dune")
          : choice;
    document.documentElement.dataset.companionTheme = theme.id;
    document.documentElement.dataset.companionTone = theme.dark
      ? "dark"
      : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.chrome);
    const control = root.querySelector<HTMLInputElement>(
      `input[name="app-theme"][value="${choice.id}"]`,
    );
    if (control) control.checked = true;
    const summary = root.querySelector("#settings-appearance-summary");
    if (summary) summary.textContent = themeName(choice.id);
  }
  try {
    setAuto(storage.getItem(AUTO_KEY) === "on");
    apply(findTheme(storage.getItem(THEME_KEY)));
  } catch {
    apply(THEMES[0]);
  }
  root.addEventListener("change", (event) => {
    const control = event.target;
    if (!(control instanceof HTMLInputElement)) return;
    if (control.name === "theme-auto") {
      setAuto(control.checked);
      apply(selected);
    } else if (control.name === "app-theme") apply(findTheme(control.value));
    else return;
    const status = root.querySelector("#appearance-status");
    try {
      storage.setItem(THEME_KEY, selected.id);
      storage.setItem(
        AUTO_KEY,
        page.hasAttribute("data-theme-auto") ? "on" : "off",
      );
      if (status)
        status.textContent = L(
          "Theme saved on this device.",
          "এই ডিভাইসে থিম সংরক্ষিত হয়েছে।",
        );
    } catch {
      if (status)
        status.textContent = L(
          "Theme applied for this visit.",
          "এই সেশনের জন্য থিম চালু হয়েছে।",
        );
    }
  });
  deviceDark.addEventListener("change", () => apply(selected));
  document.addEventListener("warm-page-change", () => apply(selected));
  window.addEventListener("storage", (event) => {
    if (event.key === AUTO_KEY) {
      setAuto(event.newValue === "on");
      apply(selected);
    }
    if (event.key === THEME_KEY || event.key === null)
      apply(findTheme(event.newValue));
  });
  return () => selected.id;
}
