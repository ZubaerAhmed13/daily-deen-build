import { L, getLanguage } from "../core/language.ts";
import { once, verifiedStore } from "../core/verified-store.ts";
import type { FileRef } from "../core/verified-store.ts";
import { esc } from "../ui/shared.ts";

/**
 * Al-Mukhtasar, the short explanation by the Tafsir Center for Quranic
 * Studies: English from the Center itself (CC BY 4.0), Bangla from
 * QuranEnc.com. Shown exactly as published, one surah at a time.
 */
type Language = "en" | "bn";
const store = verifiedStore(
  "content/tafsir/",
  "islamic-companion:tafsir-library",
);
const index = () =>
  once("tafsir-index", async () => {
    const response = await fetch(
      new URL("content/tafsir/index.json", document.baseURI),
    );
    if (!response.ok) throw Error("Explanation unavailable");
    return (await response.json()) as Record<Language, FileRef[]>;
  });
async function explanation(ref: string, language: Language): Promise<string> {
  const [surah, ayah] = ref.split(":").map(Number);
  const rows = await once(`tafsir-${language}-${surah}`, async () =>
    store.read((await index())[language][surah - 1]),
  );
  return (rows as string[])[ayah - 1];
}

export function tafsirMarkup(ref: string): string {
  return `<details class="verse-tafsir" data-tafsir="${ref}"><summary>${L("Explanation", "ব্যাখ্যা")}</summary><div class="verse-tafsir-body"></div></details>`;
}
function links(ref: string): string {
  const [surah, ayah] = ref.split(":");
  const external = (href: string, label: string) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  return `<p class="small verse-tafsir-links">${external(
    getLanguage() === "bn"
      ? `https://quran.com/bn/${ref}/tafsirs/bn-tafsir-abu-bakr-zakaria`
      : `https://quran.com/${ref}/tafsirs/en-tafisr-ibn-kathir`,
    L("Longer tafsir (Ibn Kathir)", "বিস্তারিত তাফসির (যাকারিয়া)"),
  )} ${external(
    `https://corpus.quran.com/wordbyword.jsp?chapter=${surah}&verse=${ayah}`,
    L("Word by word", "শব্দে শব্দে (ইংরেজি)"),
  )}</p>`;
}
export function mountTafsir(host: HTMLElement): {
  stop: () => void;
  showAll: (open: boolean) => void;
} {
  const controller = new AbortController();
  const { signal } = controller;
  const fill = async (details: HTMLDetailsElement) => {
    const body = details.querySelector<HTMLElement>(".verse-tafsir-body")!;
    const ref = details.dataset.tafsir!;
    const language: Language = getLanguage();
    if (body.dataset.ready === language) return;
    body.innerHTML = `<p class="is-loading" role="status">${L("Opening…", "খোলা হচ্ছে…")}</p>`;
    try {
      const text = await explanation(ref, language);
      if (signal.aborted) return;
      body.dataset.ready = language;
      body.innerHTML = `${text
        .split(/\r?\n+/)
        .filter((line) => line.trim())
        .map((line) => `<p lang="${language}">${esc(line)}</p>`)
        .join("")}${links(ref)}`;
    } catch {
      if (signal.aborted) return;
      body.innerHTML = `<p role="alert">${L("This explanation isn’t on your device yet, and it couldn’t be downloaded.", "এই ব্যাখ্যা এখনো আপনার ডিভাইসে নেই এবং ডাউনলোড করা যায়নি।")}</p><button type="button" class="button secondary" data-tafsir-retry>${L("Try again", "আবার চেষ্টা করুন")}</button>${links(ref)}`;
    }
  };
  // "toggle" does not bubble, so it is caught on the way down.
  host.addEventListener(
    "toggle",
    (event) => {
      const details = event.target as HTMLDetailsElement;
      if (details.matches?.("[data-tafsir]") && details.open)
        void fill(details);
    },
    { signal, capture: true },
  );
  host.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element;
      const explain = target.closest<HTMLElement>("[data-explain]");
      if (explain) {
        const details = host.querySelector<HTMLDetailsElement>(
          `[data-tafsir="${explain.dataset.explain}"]`,
        )!;
        details.open = !details.open;
        explain.setAttribute("aria-expanded", String(details.open));
        // Under a long ayah it would open out of sight.
        if (details.open)
          void fill(details).then(() => {
            const { top } = details.getBoundingClientRect();
            if (!signal.aborted && top > innerHeight * 0.75)
              details.scrollIntoView({ block: "start" });
          });
      }
      const retry = target.closest("[data-tafsir-retry]");
      if (retry) void fill(retry.closest("details")!);
    },
    { signal },
  );
  // Coming back to a page opens what was open there, perhaps before this ran.
  for (const details of host.querySelectorAll<HTMLDetailsElement>(
    "[data-tafsir][open]",
  )) {
    host
      .querySelector(`[data-explain="${details.dataset.tafsir}"]`)
      ?.setAttribute("aria-expanded", "true");
    void fill(details);
  }
  const panel = host.querySelector<HTMLElement>("#tafsir-offline");
  if (panel) void offline(panel, signal);
  return {
    stop: () => controller.abort(),
    showAll(open) {
      for (const details of host.querySelectorAll<HTMLDetailsElement>(
        "[data-tafsir]",
      ))
        details.open = open;
      for (const button of host.querySelectorAll("[data-explain]"))
        button.setAttribute("aria-expanded", String(open));
    },
  };
}
async function offline(panel: HTMLElement, signal: AbortSignal) {
  const language: Language = getLanguage();
  const files = await index().catch(() => null);
  if (!files || signal.aborted) return;
  const { saved, total, bytes } = await store.state(files[language]);
  if (signal.aborted) return;
  if (saved === total) {
    panel.innerHTML = `<p class="small">${L("All explanations are saved on this device.", "সব ব্যাখ্যা এই ডিভাইসে সংরক্ষিত।")}</p>`;
    return;
  }
  panel.innerHTML = `<button type="button" class="button secondary">${L("Save all explanations for offline", "সব ব্যাখ্যা অফলাইনের জন্য সংরক্ষণ")}</button><p class="small" role="status">${L(`About ${Math.max(1, Math.round(bytes / 1e6))} MB. Explanations you open are saved anyway.`, `প্রায় ${Math.max(1, Math.round(bytes / 1e6)).toLocaleString("bn-BD")} এমবি। যেগুলো খোলেন সেগুলো এমনিতেই সংরক্ষিত থাকে।`)}</p>`;
  const button = panel.querySelector("button")!;
  button.addEventListener(
    "click",
    async () => {
      button.disabled = true;
      try {
        await store.saveAll(
          files[language],
          [...files.en, ...files.bn],
          (done, all) =>
            (button.textContent = Math.round((done / all) * 100) + "%"),
          signal,
        );
        if (!signal.aborted) void offline(panel, signal);
      } catch {
        if (signal.aborted) return;
        button.disabled = false;
        button.textContent = L("Try again", "আবার চেষ্টা করুন");
        panel.querySelector("p")!.textContent = L(
          "Not everything could be saved. Check your connection and free space.",
          "সব সংরক্ষণ করা যায়নি। ইন্টারনেট ও খালি জায়গা দেখুন।",
        );
      }
    },
    { signal },
  );
}
