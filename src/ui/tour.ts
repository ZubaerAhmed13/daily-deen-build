import { L } from "../core/language.ts";
import { esc } from "./shared.ts";
import "./welcome.css";

/**
 * A short look around on the home page itself: one part after the other is lit
 * while the rest is dimmed. One tap goes on, and it can be left at any time.
 */
interface Stop {
  /** All of these are lit together. */
  parts: string[];
  title: string;
  text: string;
}
const STOPS = (): Stop[] => [
  {
    parts: [".today-hero"],
    title: L("The prayer now", "এখনকার সালাত"),
    text: L(
      "How long it lasts, and what comes next.",
      "কতক্ষণ আছে আর এরপর কোনটি।",
    ),
  },
  {
    parts: [".today-essentials .prayer-card"],
    title: L("Today’s prayers", "আজকের সালাত"),
    text: L("Tap a prayer when you have prayed.", "সালাত পড়া হলে তাতে চাপুন।"),
  },
  {
    parts: ["a.ask-line"],
    title: L("Ask", "জিজ্ঞাসা"),
    text: L(
      "Write what is happening, in your own words: “I am visiting a grave”.",
      "কী হচ্ছে নিজের ভাষায় লিখুন: “কবর জিয়ারতে যাচ্ছি”।",
    ),
  },
  {
    parts: [".now-tiles > :first-child:not([data-moment])"],
    title: L("Halal check", "হালাল যাচাই"),
    text: L(
      "Scan a barcode or photograph the ingredients. The camera is asked for the first time you do.",
      "বারকোড স্ক্যান করুন বা উপাদানের ছবি তুলুন। প্রথমবার ক্যামেরার অনুমতি চাওয়া হবে।",
    ),
  },
  {
    parts: ['nav [data-tab="quran"]'],
    title: L("Qur’an", "কুরআন"),
    text: L("Read, listen and understand.", "পড়ুন, শুনুন ও বুঝুন।"),
  },
  {
    parts: ['nav [data-tab="qibla"]', 'nav [data-tab="dhikr"]'],
    title: L("Qibla and dhikr", "কিবলা ও যিকির"),
    text: L("The direction to pray, and a counter.", "সালাতের দিক ও তাসবিহ।"),
  },
  {
    parts: ['nav [data-tab="library"]'],
    title: L("Everything else", "বাকি সবকিছু"),
    text: L(
      "Hadith, duas, learning to pray, zakat and the settings.",
      "হাদিস, দোয়া, সালাত শেখা, যাকাত ও সেটিংস।",
    ),
  },
];

export function startTour(root: HTMLElement): void {
  if (document.querySelector(".tour")) return;
  const visible = ({ parts }: Stop) =>
    parts
      .map((part) =>
        [...root.querySelectorAll<HTMLElement>(part)].find(
          (item) => item.getClientRects().length,
        ),
      )
      .filter((item) => item !== undefined);
  const stops = STOPS().filter((stop) => visible(stop).length);
  if (!stops.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "tour";
  dialog.setAttribute("aria-label", L("A short tour", "সংক্ষিপ্ত পরিচিতি"));
  dialog.innerHTML = `<span class="tour-light" aria-hidden="true"></span><section class="tour-card" aria-live="polite"><h2 tabindex="-1"></h2><p></p><div><button type="button" class="tour-skip" data-skip>${L("Skip", "বাদ দিন")}</button><span class="welcome-dots" aria-hidden="true">${stops.map(() => "<i></i>").join("")}</span><button type="button" class="button primary" data-next></button></div></section>`;
  root.after(dialog);
  const light = dialog.querySelector<HTMLElement>(".tour-light")!;
  const card = dialog.querySelector<HTMLElement>(".tour-card")!;
  const next = dialog.querySelector<HTMLButtonElement>("[data-next]")!;
  let at = 0;
  const place = () => {
    const boxes = visible(stops[at]).map((item) =>
      item.getBoundingClientRect(),
    );
    if (!boxes.length) return;
    const room = 6;
    const left = Math.max(4, Math.min(...boxes.map((b) => b.left)) - room);
    const right = Math.min(
      innerWidth - 4,
      Math.max(...boxes.map((b) => b.right)) + room,
    );
    const top = Math.max(4, Math.min(...boxes.map((b) => b.top)) - room);
    const bottom = Math.min(
      innerHeight - 4,
      Math.max(...boxes.map((b) => b.bottom)) + room,
    );
    Object.assign(light.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${right - left}px`,
      height: `${bottom - top}px`,
    });
    // The card stands where there is more room, and never leaves the screen.
    const { height } = card.getBoundingClientRect();
    const above = top - height - 14;
    const below = innerHeight - bottom > top || above < 12;
    card.style.top = `${Math.max(12, Math.min(innerHeight - height - 12, below ? bottom + 14 : above))}px`;
  };
  const show = () => {
    const { title, text } = stops[at];
    card.querySelector("h2")!.innerHTML = esc(title);
    card.querySelector("p")!.innerHTML = esc(text);
    next.textContent =
      at === stops.length - 1 ? L("Start", "শুরু করুন") : L("Next", "পরেরটি");
    dialog
      .querySelectorAll(".welcome-dots i")
      .forEach((dot, i) => dot.toggleAttribute("data-on", i === at));
    const [first] = visible(stops[at]);
    if (first && !first.closest("nav[aria-label='Main navigation'], .sidebar"))
      first.scrollIntoView({
        block: first.offsetHeight > innerHeight * 0.5 ? "start" : "center",
        behavior: "instant",
      });
    place();
  };
  const watch = new AbortController();
  const size = new ResizeObserver(place);
  size.observe(document.body);
  const end = () => {
    watch.abort();
    size.disconnect();
    dialog.close();
    dialog.remove();
    scrollTo({ top: 0, behavior: "instant" });
  };
  addEventListener("resize", place, { signal: watch.signal });
  addEventListener("scroll", place, { signal: watch.signal, passive: true });
  addEventListener("hashchange", end, { signal: watch.signal });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    end();
  });
  dialog.querySelector("[data-skip]")!.addEventListener("click", end);
  next.addEventListener("click", () => {
    if (++at < stops.length) show();
    else end();
  });
  dialog.showModal();
  show();
  next.focus({ preventScroll: true });
}
