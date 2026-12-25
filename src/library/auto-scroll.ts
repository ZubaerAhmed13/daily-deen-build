import { L } from "../core/language.ts";
import { icon } from "../ui/shared.ts";

/** Pixels a second, from a slow recitation to quick reading. */
const SPEEDS = [10, 16, 24, 34, 46, 62, 84];
const SPEED_KEY = "islamic-companion.scroll-speed.v1";

/** Moves the page by itself. A touch holds it; the small bar steers it. */
export function mountAutoScroll(host: HTMLElement, signal: AbortSignal): void {
  const button = host.querySelector<HTMLElement>("[data-auto-scroll]");
  if (!button) return;
  let speed = 2;
  try {
    const saved = Number(localStorage.getItem(SPEED_KEY));
    if (saved >= 1 && saved <= SPEEDS.length) speed = saved - 1;
  } catch {
    /* The usual speed is fine. */
  }
  const bar = document.createElement("div");
  bar.className = "auto-scroll-bar";
  bar.hidden = true;
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", L("Auto scroll", "নিজে স্ক্রল"));
  bar.innerHTML = `<button type="button" data-speed="-1" aria-label="${L("Slower", "ধীরে")}">−</button><output aria-live="polite"></output><button type="button" data-speed="1" aria-label="${L("Faster", "দ্রুত")}">+</button><button type="button" data-stop aria-label="${L("Stop auto scroll", "স্ক্রল বন্ধ")}">${icon("x")}</button>`;
  host.append(bar);
  let running = false,
    held = false,
    last = 0,
    rest = 0,
    awake: WakeLockSentinel | undefined;
  const paint = () => {
    bar.querySelector("output")!.textContent = L(
      `Speed ${speed + 1}`,
      `গতি ${(speed + 1).toLocaleString("bn-BD")}`,
    );
  };
  const frame = (now: number) => {
    if (!running) return;
    const passed = Math.min(now - last, 100);
    last = now;
    if (!held) {
      rest += (passed / 1000) * SPEEDS[speed];
      const whole = Math.floor(rest);
      if (whole) {
        rest -= whole;
        scrollBy({ top: whole, behavior: "instant" });
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
          return stop();
      }
    }
    requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    bar.hidden = true;
    button.setAttribute("aria-pressed", "false");
    void awake?.release().catch(() => {});
    awake = undefined;
  };
  const start = () => {
    running = true;
    bar.hidden = false;
    button.setAttribute("aria-pressed", "true");
    paint();
    // From the button at the top, begin with the first ayah.
    const first = host.querySelector<HTMLElement>(".reader-verses");
    if (first && first.getBoundingClientRect().top > innerHeight / 2)
      first.scrollIntoView({ block: "start", behavior: "instant" });
    last = performance.now();
    requestAnimationFrame(frame);
    // The screen must not go dark in the middle of a page.
    void navigator.wakeLock
      ?.request("screen")
      .then((lock) => {
        if (running) awake = lock;
        else void lock.release();
      })
      .catch(() => {});
  };
  button.addEventListener("click", () => (running ? stop() : start()), {
    signal,
  });
  bar.addEventListener(
    "click",
    (event) => {
      const target = (event.target as Element).closest<HTMLElement>("button");
      if (!target) return;
      if ("stop" in target.dataset) return stop();
      speed = Math.max(
        0,
        Math.min(SPEEDS.length - 1, speed + Number(target.dataset.speed)),
      );
      paint();
      try {
        localStorage.setItem(SPEED_KEY, String(speed + 1));
      } catch {
        /* It counts until the page closes. */
      }
    },
    { signal },
  );
  const hold = () => (held = true);
  const release = () => {
    held = false;
    last = performance.now();
  };
  addEventListener("touchstart", hold, { signal, passive: true });
  addEventListener("touchend", release, { signal, passive: true });
  addEventListener("touchcancel", release, { signal, passive: true });
  signal.addEventListener("abort", stop);
}
