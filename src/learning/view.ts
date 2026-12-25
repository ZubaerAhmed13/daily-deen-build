import { L } from "../core/language.ts";
import { LETTERS } from "./content.ts";
import { esc, icon } from "../ui/shared.ts";
export function learningView(route: string): string {
  if (route === "guide")
    return `<div id="prayer-guide-app"><p class="is-loading" role="status">${L("Opening the prayer guide…", "সালাতের গাইড খোলা হচ্ছে…")}</p></div>`;
  if (route === "alifba")
    return `<section class="card"><div id="letter-preview" class="letter-preview" role="status"><span lang="ar" dir="rtl">ا</span><strong>${L("Alif", "আলিফ")}</strong></div><div class="letter-grid">${LETTERS.map(([ar, en, bn], i) => `<button type="button" class="letter-tile" data-letter="${i}" aria-label="${L(en, bn)}"><span lang="ar">${ar}</span><small>${L(en, bn)}</small></button>`).join("")}</div></section>`;
  if (route === "hadith")
    return `<div id="hadith-library"><p class="is-loading" role="status">${L("Loading Hadith…", "হাদিস খোলা হচ্ছে…")}</p></div>`;

  return `<nav class="rows" aria-label="${L("Ask & learn", "জানুন ও শিখুন")}">${[
    ["guide", "How do I pray?", "সালাত কীভাবে পড়ব?", "guide"],
    ["qibla", "How do I find Qibla?", "কিবলা কীভাবে খুঁজব?", "compass"],
    ["ramadan", "When does Ramadan begin?", "রমজান কখন শুরু?", "moon"],
    ["duas", "What can I recite in dua?", "দোয়ায় কী পড়ব?", "duas"],
    ["hadith", "Learn from hadith", "হাদিস থেকে শিখুন", "scroll"],
  ]
    .map(
      ([href, en, bn, glyph]) =>
        `<a href="#${href}">${icon(glyph)}<span>${L(en, bn)}</span>${icon("chevron-right")}</a>`,
    )
    .join("")}</nav>`;
}
/** `from` is the page being left, so a hadith can lead back to it. */
export function mountLearning(host: HTMLElement, from = ""): () => void {
  const event = new AbortController();
  const guideApp = host.querySelector<HTMLElement>("#prayer-guide-app");
  const hadithHost = host.querySelector<HTMLElement>("#hadith-library");
  if (hadithHost)
    void import("../hadith/view.ts")
      .then((module) => {
        if (hadithHost.isConnected)
          module.mountHadith(hadithHost, event.signal, from);
      })
      .catch(() => {
        if (hadithHost.isConnected)
          hadithHost.textContent = L(
            "Hadith unavailable. Try again later.",
            "হাদিস খোলা যায়নি। পরে চেষ্টা করুন।",
          );
      });
  const loadGuide = async () => {
    if (!guideApp) return;
    try {
      const { mountGuide } = await import("../guide/view.ts");
      if (!event.signal.aborted && guideApp.isConnected)
        mountGuide(guideApp, location.hash.split("/")[1] ?? "", event.signal);
    } catch {
      if (!event.signal.aborted && guideApp.isConnected)
        guideApp.innerHTML = `<section class="card"><p role="alert">${L("Could not load the guide. Check your connection or offline readiness and try again.", "গাইড খোলা যায়নি। ইন্টারনেট বা অফলাইন প্রস্তুতি যাচাই করে আবার চেষ্টা করুন।")}</p><button type="button" class="button secondary" id="retry-prayer-guide">${L("Try again", "আবার চেষ্টা করুন")}</button></section>`;
    }
  };
  void loadGuide();
  host.addEventListener(
    "click",
    (e) => {
      if ((e.target as Element).closest("#retry-prayer-guide")) {
        void loadGuide();
        return;
      }
      const button = (e.target as Element).closest<HTMLButtonElement>(
        "[data-letter]",
      );
      if (button) {
        const [ar, en, bn] = LETTERS[Number(button.dataset.letter)];
        host.querySelector("#letter-preview")!.innerHTML =
          `<span lang="ar" dir="rtl">${ar}</span><strong>${L(en, bn)}</strong>`;
        host
          .querySelectorAll("[data-letter]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      }
    },
    { signal: event.signal },
  );
  return () => event.abort();
}
