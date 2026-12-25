import { L } from "../core/language.ts";
import { readStudy, changeStudy, saveStudy, STUDY_KEY } from "./study-state.ts";
import type { StudyState } from "./study-state.ts";

export function mountStudy(
  host: HTMLElement,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const root = host.querySelector<HTMLElement>("#study-intro");
  if (!root) return () => undefined;
  const control = new AbortController();
  const loaded = readStudy(storage);
  let state: StudyState = loaded.state;
  let warning = loaded.warning ?? "";
  let active = false;
  const articles = [...host.querySelectorAll<HTMLElement>(".study-verse")];
  const paint = () => {
    host.classList.toggle("study-active", active);
    host
      .querySelector<HTMLButtonElement>("#study-toggle")!
      .setAttribute("aria-pressed", String(active));
    host.querySelector<HTMLButtonElement>("#study-toggle")!.textContent = active
      ? L("End memory practice", "অনুশীলন শেষ")
      : L("Start memory practice", "মুখস্থ অনুশীলন শুরু");
    let reviewed = 0;
    for (const article of articles) {
      const ref = article.dataset.studyRef!;
      const done = state.reviewed.includes(ref);
      if (done) reviewed++;
      const mark =
        article.querySelector<HTMLButtonElement>("[data-study-mark]")!;
      mark.textContent = done
        ? L("Practised ✓", "অনুশীলন হয়েছে ✓")
        : L("Mark practised", "অনুশীলন করেছি");
      mark.setAttribute("aria-pressed", String(done));
      const reveal = article.querySelector<HTMLButtonElement>(
        "[data-study-reveal]",
      )!;
      reveal.hidden = !active;
      const revealed = article.classList.contains("study-revealed");
      reveal.textContent = revealed
        ? L("Hide again", "আবার লুকান")
        : L("Reveal verse", "আয়াত দেখুন");
      reveal.setAttribute("aria-pressed", String(revealed));
      const hidden = active && !revealed;
      article
        .querySelector(".quran-arabic")
        ?.setAttribute("aria-hidden", String(hidden));
      article
        .querySelector(".verse-meaning")
        ?.setAttribute("aria-hidden", String(hidden));
      article
        .querySelector(".say")
        ?.setAttribute("aria-hidden", String(hidden));
    }
    root.querySelector<HTMLElement>("#study-count")!.textContent = L(
      `${reviewed} of ${articles.length} visible verses practised · ${state.reviewed.length} total saved`,
      `${articles.length}টি আয়াতের মধ্যে ${reviewed}টি অনুশীলন · মোট সংরক্ষিত ${state.reviewed.length}টি`,
    );
    root.querySelector<HTMLElement>("#study-warning")!.textContent = warning;
  };
  root.querySelector("#study-toggle")!.addEventListener(
    "click",
    () => {
      active = !active;
      if (active) articles.forEach((a) => a.classList.remove("study-revealed"));
      paint();
    },
    { signal: control.signal },
  );
  host.addEventListener(
    "click",
    (event) => {
      const element = event.target;
      if (!(element instanceof Element)) return;
      const reveal = element.closest<HTMLButtonElement>("[data-study-reveal]");
      if (reveal) {
        const article = reveal.closest<HTMLElement>(".study-verse")!;
        article.classList.toggle("study-revealed");
        paint();
        return;
      }
      const mark = element.closest<HTMLButtonElement>("[data-study-mark]");
      if (!mark) return;
      if (loaded.unreadable) {
        warning = loaded.warning!;
        paint();
        return;
      }
      const ref = mark.dataset.studyMark!;
      state = changeStudy(state, ref, !state.reviewed.includes(ref));
      warning = saveStudy(storage, state) ?? "";
      paint();
    },
    { signal: control.signal },
  );
  window.addEventListener(
    "storage",
    (event) => {
      if (event.key !== STUDY_KEY && event.key !== null) return;
      const next = readStudy(storage);
      if (!next.unreadable) state = next.state;
      warning = next.warning ?? "";
      paint();
    },
    { signal: control.signal },
  );
  paint();
  return () => {
    control.abort();
    host.classList.remove("study-active");
  };
}
