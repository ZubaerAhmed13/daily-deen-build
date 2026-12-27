import { icon } from "./shared.ts";
import { L } from "../core/language.ts";
import { watchProblems } from "../companion/problems.ts";
import { mountHijri } from "./hijri-bar.ts";
import { mountSpeak } from "./speak.ts";

/**
 * App-shell behaviour that sits around every page: the large title moves into
 * the top bar on scroll, long reading pages give the tab bar's space back, and
 * a page change is confirmed with one brief movement. Loaded after first paint;
 * every page works without it.
 */
const READING = new Set([
  "quran",
  "duas",
  "hadith",
  "names",
  "guide",
  "adhkar",
]);
const OWN_HEADER = new Set(["qibla", "dhikr"]);

export function mountShell(root: HTMLElement): void {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let watcher: IntersectionObserver | undefined;
  let path = currentPath();
  let lastY = 0;
  mountSpeak();
  const paintHijri = mountHijri(root);
  watchProblems();

  function prepare() {
    paintHijri();
    watcher?.disconnect();
    document.body.classList.remove("tabs-compact");
    lastY = scrollY;
    const workspace = root.querySelector<HTMLElement>(".workspace");
    const main = root.querySelector<HTMLElement>("#main");
    const title = main?.querySelector("h1");
    if (!workspace || !main || !title || OWN_HEADER.has(main.dataset.view!))
      return;
    let bar = workspace.querySelector<HTMLElement>(".topbar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "compact-bar";
      workspace.prepend(bar);
    }
    const parent = parentOf(currentPath());
    const lead = document.createElement("div");
    lead.className = "bar-title";
    if (parent) {
      const back = document.createElement("a");
      back.href = "#" + parent;
      back.innerHTML = icon("chevron-left");
      back.setAttribute(
        "aria-label",
        parent === "settings"
          ? L("Back to Settings", "সেটিংসে ফিরুন")
          : parent === "library"
            ? L("Back to More", "আরও-তে ফিরুন")
            : L("Back", "ফিরুন"),
      );
      lead.append(back);
    }
    const name = document.createElement("span");
    name.setAttribute("aria-hidden", "true");
    lead.append(name);
    bar.prepend(lead);
    watcher = new IntersectionObserver(
      ([entry]) => {
        name.textContent = title.textContent;
        workspace.classList.toggle(
          "is-scrolled",
          !entry.isIntersecting && entry.boundingClientRect.top < 60,
        );
      },
      { rootMargin: "-56px 0px 0px 0px" },
    );
    watcher.observe(title);
  }

  // Pages are replaced as a whole, so a new direct child means a new page.
  new MutationObserver(prepare).observe(root, { childList: true });
  prepare();

  addEventListener("hashchange", () => {
    const from = path;
    path = currentPath();
    const main = root.querySelector<HTMLElement>("#main");
    if (!main || calm.matches || from === path || !main.animate) return;
    const deeper = parentOf(path) === from.split("/")[0],
      back = parentOf(from) === path;
    // Opacity alone on Settings: its save bar is fixed to the screen, and a
    // moving parent would carry it along.
    const shift =
      main.dataset.view === "settings" || !(deeper || back)
        ? "0"
        : deeper
          ? "14px"
          : "-14px";
    main.animate(
      [
        { opacity: 0.35, translate: shift },
        { opacity: 1, translate: "0" },
      ],
      { duration: 200, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  });

  addEventListener(
    "scroll",
    () => {
      const view = root.querySelector<HTMLElement>("#main")?.dataset.view;
      const delta = scrollY - lastY;
      if (Math.abs(delta) < 12) return;
      lastY = scrollY;
      document.body.classList.toggle(
        "tabs-compact",
        delta > 0 && scrollY > 160 && !!view && READING.has(view),
      );
    },
    { passive: true },
  );
}

function currentPath(): string {
  return location.hash.replace(/^#/, "") || "today";
}

/** The page one level up, or null for the five tabs and Today's own pages. */
function parentOf(path: string): string | null {
  const [view, section] = path.split("/");
  if (view === "settings") return section ? "settings" : "library";
  if (["hadith", "days", "guide", "quran", "ask"].includes(view) && section)
    return view;
  if (view === "verses") return "quran";
  if (view === "privacy" || view === "references") return "settings";
  return [
    "today",
    "quran",
    "qibla",
    "library",
    "dhikr",
    "help",
    "ask",
  ].includes(view)
    ? null
    : "library";
}
