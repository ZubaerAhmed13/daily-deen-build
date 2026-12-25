import "../dhikr.css";
import { hadithHref } from "../hadith/links.ts";
import { changeDhikr, readDhikr, DHIKR_KEY, PHRASES } from "../core/dhikr.ts";
import type { DhikrCommand, DhikrState, Phrase } from "../core/dhikr.ts";
import {
  AFTER_PRAYER,
  countDay,
  DHIKR_DAY_KEY,
  readDhikrDays,
  setStep,
  week,
} from "../core/dhikr-day.ts";
import type { DhikrDays } from "../core/dhikr-day.ts";
import { L, locale } from "../core/language.ts";
import {
  BEAD_THEMES,
  DHIKR_APPEARANCE_KEY,
  dhikrLoopProgress,
  readDhikrAppearance,
  saveDhikrAppearance,
} from "./dhikr-appearance.ts";
import { letters, readSounds } from "./say.ts";
import { esc, icon } from "./shared.ts";

let sessionState: DhikrState | null = null;
const sessionWarning =
  "Changes work until this page is closed or reloaded, but this browser could not save them.";
const number = (value: number) =>
  value.toLocaleString(locale(), { useGrouping: false });
const THEME_NAMES: Record<string, [string, string]> = {
  obsidian: ["Obsidian beads", "কালো দানা"],
  pearl: ["Pearl beads", "মুক্তা দানা"],
  emerald: ["Emerald beads", "সবুজ দানা"],
  amber: ["Amber beads", "সোনালি দানা"],
  sandstone: ["Sandstone beads", "বেলে দানা"],
  wood: ["Wood beads", "কাঠের দানা"],
};

export function dhikrView(): string {
  const toggle = (id: string, label: string) =>
    `<label class="dk-switch"><span>${label}</span><input id="${id}" type="checkbox" role="switch"></label>`;
  const close = (label: string) =>
    `<form method="dialog"><button class="dk-icon" aria-label="${label}">${icon("x")}</button></form>`;
  return `<section id="dhikr-app" class="dk">
  <header class="dk-head">
    <h1 tabindex="-1">${L("Dhikr", "যিকির")}</h1>
    <button type="button" class="dk-icon" id="dhikr-open-options" aria-label="${L("Counter options", "কাউন্টারের সেটিংস")}">${icon("sliders-horizontal")}</button>
  </header>
  <div class="segmented" role="group" aria-label="${L("What to count", "কী গণনা করবেন")}">
    <button type="button" data-mode="one" aria-pressed="true">${L("One phrase", "একটি যিকির")}</button>
    <button type="button" data-mode="prayer" aria-pressed="false">${L("After prayer", "সালাতের পর")}</button>
  </div>
  <button type="button" class="dk-phrase" id="dhikr-pick" aria-haspopup="dialog">
    <span id="dhikr-arabic" class="dk-arabic" lang="ar" dir="rtl"></span>
    <span id="dhikr-transliteration" class="dk-latin"></span>
    <span id="dhikr-meaning" class="dk-meaning"></span>
    <span class="dk-change">${L("Change", "বদলান")}${icon("chevron-down")}</span>
  </button>
  <ol class="dk-steps" id="dhikr-steps" hidden>${AFTER_PRAYER.map(([phrase, target]) => `<li>${esc(PHRASES[phrase].label)} <b>${number(target)}</b></li>`).join("")}</ol>
  <button id="dhikr-tap" type="button" class="dk-tap" aria-label="Count one dhikr">
    <svg viewBox="0 0 300 300" aria-hidden="true"><g id="dhikr-beads"></g></svg>
    <span class="dk-number"><strong id="dhikr-count" data-no-translate>0</strong><span id="dhikr-goal" data-no-translate></span><span id="dhikr-loop"></span></span>
  </button>
  <progress id="dhikr-progress" class="sr-only" aria-label="${L("Progress", "অগ্রগতি")}" max="33" value="0"></progress>
  <div class="dk-foot">
    <button type="button" id="dhikr-undo" aria-label="${L("Undo one", "একটি কমান")}">${icon("undo-2")}<span>${L("Undo", "কমান")}</span></button>
    <p><strong id="dhikr-today" data-no-translate>0</strong><span>${L("today", "আজ")}</span></p>
    <button type="button" id="dhikr-reset" aria-label="${L("Reset count", "গণনা নতুন করে শুরু করুন")}">${icon("rotate-ccw")}<span>${L("Reset", "রিসেট")}</span></button>
  </div>
  <p id="dhikr-status" role="status" class="small dk-status"></p>

  <dialog class="dk-sheet" id="dhikr-picker" aria-labelledby="dhikr-picker-title">
    <div class="dk-sheet-head"><h2 id="dhikr-picker-title" tabindex="-1" autofocus>${L("Choose a dhikr", "যিকির বেছে নিন")}</h2>${close(L("Close", "বন্ধ করুন"))}</div>
    <div class="dk-list">${Object.entries(PHRASES)
      .map(
        ([id, phrase]) =>
          `<button type="button" data-phrase="${id}" aria-pressed="false">${phrase.arabic ? `<span lang="ar" dir="rtl">${esc(phrase.arabic)}</span>` : ""}<strong>${esc(phrase.label)}</strong><small data-phrase-count="${id}"></small></button>`,
      )
      .join("")}</div>
    <form id="dhikr-custom-form"><label for="dhikr-custom">${L("My own phrase", "নিজের যিকির")}</label><div class="inline-form"><input id="dhikr-custom" maxlength="120" required><button class="button secondary">${L("Save phrase", "সংরক্ষণ")}</button></div></form>
  </dialog>

  <dialog class="dk-sheet" id="dhikr-options" aria-labelledby="dhikr-options-title">
    <div class="dk-sheet-head"><h2 id="dhikr-options-title" tabindex="-1" autofocus>${L("Options", "সেটিংস")}</h2>${close(L("Close", "বন্ধ করুন"))}</div>
    <form id="dhikr-target-form"><label for="dhikr-target">${L("Target", "লক্ষ্য")}</label>
      <div class="segmented" role="group" aria-label="${L("Common targets", "প্রচলিত লক্ষ্য")}">${[33, 99, 100, 1000].map((n) => `<button type="button" data-target="${n}" aria-pressed="false">${number(n)}</button>`).join("")}</div>
      <div class="inline-form"><input id="dhikr-target" type="number" inputmode="numeric" min="1" max="10000" step="1" required><button class="button secondary">${L("Save target", "লক্ষ্য সংরক্ষণ")}</button></div></form>
    ${toggle("dhikr-vibrate", L("Vibration", "কম্পন"))}
    ${toggle("dhikr-sound", L("Sound", "শব্দ"))}
    <fieldset><legend>${L("Beads", "দানার রং")}</legend><div class="dk-themes">${BEAD_THEMES.map((name) => `<button type="button" data-bead-choice="${name}" aria-label="${L(...THEME_NAMES[name])}" aria-pressed="false"></button>`).join("")}</div></fieldset>
    <div class="dk-week"><h3>${L("Last seven days", "শেষ সাত দিন")}</h3><ol id="dhikr-week"></ol><p id="dhikr-total" class="small"></p></div>
  </dialog>

  <dialog class="dk-sheet dk-ask" id="dhikr-confirm" aria-labelledby="dhikr-confirm-title">
    <h2 id="dhikr-confirm-title">${L("Start again from zero?", "আবার শূন্য থেকে শুরু করবেন?")}</h2>
    <div class="dk-ask-actions"><button type="button" id="dhikr-cancel-reset" class="button secondary">${L("Cancel", "বাতিল")}</button><button type="button" id="dhikr-confirm-reset" class="button primary">${L("Reset", "রিসেট")}</button></div>
  </dialog>
</section>`;
}

/** Up to forty beads are drawn one by one; larger targets share 33 beads. */
const beadsFor = (target: number) => (target <= 40 ? target : 33);

export function mountDhikr(
  host: HTMLElement,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const loaded = readDhikr(storage);
  const abort = new AbortController();
  const { signal } = abort;
  let state = sessionState ?? loaded.state,
    sessionOnly = sessionState !== null,
    days = readDhikrDays(storage),
    appearance = readDhikrAppearance(storage),
    drawn = 0,
    ignoreClick = false,
    start: { x: number; y: number } | null = null,
    sounds: AudioContext | null = null,
    awake: WakeLockSentinel | null = null;
  const find = <T extends HTMLElement>(id: string) =>
    host.querySelector<T>("#dhikr-" + id)!;
  const on = (id: string, event: string, work: (event: Event) => void) =>
    find(id).addEventListener(event, work, { signal });
  const status = find("status"),
    tap = find<HTMLButtonElement>("tap");
  const today = () => new Date().toLocaleDateString("sv");

  /* ---------- Feedback ---------- */
  function sound(high: boolean) {
    if (!appearance.sound) return;
    try {
      sounds ??= new AudioContext();
      if (sounds.state !== "running") void sounds.resume();
      const tone = sounds.createOscillator(),
        gain = sounds.createGain(),
        at = sounds.currentTime;
      tone.frequency.value = high ? 760 : 570;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.055, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
      tone.connect(gain).connect(sounds.destination);
      tone.start(at);
      tone.stop(at + 0.1);
    } catch {
      /* Sound is optional and never blocks counting. */
    }
  }
  function buzz(done: boolean) {
    if (!state.vibration) return;
    try {
      // A finished round feels different from a single count.
      navigator.vibrate?.(done ? [30, 60, 30] : 12);
    } catch {
      /* Haptics are optional. */
    }
  }
  /** The screen stays on while someone is counting. */
  async function stayAwake() {
    if (awake || document.hidden || !("wakeLock" in navigator)) return;
    try {
      awake = await navigator.wakeLock.request("screen");
      awake.addEventListener("release", () => (awake = null));
      if (signal.aborted) void awake.release();
    } catch {
      /* Low battery or no permission: the phone decides. */
    }
  }

  /* ---------- What is shown ---------- */
  function view() {
    if (days.mode === "prayer") {
      const step = setStep(days.set);
      return { ...step, loop: 1 };
    }
    const { loop, inLoop } = dhikrLoopProgress(
      state.counts[state.current],
      state.target,
    );
    return {
      index: -1,
      phrase: state.current as Phrase,
      target: state.target,
      count: inLoop,
      loop,
    };
  }
  function beads(target: number, count: number) {
    const total = beadsFor(target);
    const group = find<HTMLElement>("beads");
    if (drawn !== total) {
      drawn = total;
      const size = Math.min(10.5, 360 / total);
      group.innerHTML = Array.from({ length: total }, (_, index) => {
        const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
        return `<circle r="${size.toFixed(1)}" cx="${(150 + 132 * Math.cos(angle)).toFixed(1)}" cy="${(150 + 132 * Math.sin(angle)).toFixed(1)}"/>`;
      }).join("");
    }
    const lit = target === total ? count : Math.floor((count / target) * total);
    [...group.children].forEach((bead, index) => {
      bead.classList.toggle("is-on", index < lit);
      bead.classList.toggle("is-last", index === lit - 1);
    });
  }
  function update() {
    const now = view();
    const phrase = PHRASES[now.phrase];
    const own = now.phrase === "custom";
    const set = days.mode === "prayer";
    host.dataset.beadTheme = appearance.theme;
    host.dataset.mode = days.mode;
    for (const button of host.querySelectorAll<HTMLElement>("[data-mode]"))
      if (button !== host)
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.mode === days.mode),
        );
    const arabic = find("arabic");
    arabic.textContent = own ? state.custom : phrase.arabic;
    arabic.lang = own ? "" : "ar";
    arabic.dir = own ? "auto" : "rtl";
    arabic.classList.toggle("is-long", arabic.textContent.length > 70);
    find("transliteration").textContent =
      own || readSounds() === "off" ? "" : letters(phrase.transliteration);
    find("meaning").textContent = own ? "" : phrase.meaning;
    find<HTMLButtonElement>("pick").disabled = set;
    find("steps").hidden = !set;
    [...find("steps").children].forEach((step, index) => {
      step.toggleAttribute("data-done", index < now.index || days.set === 100);
      if (index === now.index) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    const count = find("count");
    count.textContent = number(now.count);
    count.toggleAttribute("data-wide", now.count >= 1000);
    find("goal").textContent = `/ ${number(now.target)}`;
    find("loop").textContent = set
      ? days.set === 100
        ? L("Complete", "সম্পূর্ণ")
        : ""
      : now.loop > 1
        ? L(`Round ${now.loop}`, `${number(now.loop)} নম্বর বার`)
        : "";
    const meter = find<HTMLProgressElement>("progress");
    meter.max = now.target;
    meter.value = now.count;
    beads(now.target, now.count);

    const total = state.counts[state.current];
    find("today").textContent = number(days.days[today()] ?? 0);
    find("total").textContent = L(
      `${PHRASES[state.current].label}: ${total} total`,
      `${PHRASES[state.current].label}: মোট ${number(total)}`,
    );
    const empty = set ? days.set === 0 : total === 0;
    find<HTMLButtonElement>("undo").disabled = empty;
    find<HTMLButtonElement>("reset").disabled = empty;
    for (const button of host.querySelectorAll<HTMLElement>("[data-phrase]")) {
      const id = button.dataset.phrase as Phrase;
      button.setAttribute("aria-pressed", String(id === state.current));
      const counted = state.counts[id];
      button.querySelector("small")!.textContent = counted
        ? number(counted)
        : "";
    }
    for (const button of host.querySelectorAll<HTMLElement>("[data-target]"))
      button.setAttribute(
        "aria-pressed",
        String(Number(button.dataset.target) === state.target),
      );
    for (const button of host.querySelectorAll<HTMLElement>(
      "[data-bead-choice]",
    ))
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.beadChoice === appearance.theme),
      );
    const vibrate = find<HTMLInputElement>("vibrate");
    vibrate.checked = state.vibration;
    vibrate.closest("label")!.hidden = !("vibrate" in navigator);
    find<HTMLInputElement>("sound").checked = appearance.sound;
    const past = week(days, today()),
      most = Math.max(1, ...past.map(({ count }) => count));
    find("week").innerHTML = past
      .map(({ day, count }) => {
        const name = new Intl.DateTimeFormat(locale(), {
          weekday: "short",
          timeZone: "UTC",
        }).format(new Date(day + "T12:00Z"));
        return `<li><b>${count ? number(count) : ""}</b><i style="height:${Math.round((count / most) * 56) + 3}px"></i><span>${name}</span></li>`;
      })
      .join("");
  }

  /* ---------- Changes ---------- */
  function saveDays(next: DhikrDays) {
    days = next;
    try {
      storage.setItem(DHIKR_DAY_KEY, JSON.stringify(days));
    } catch {
      status.textContent = sessionWarning;
    }
  }
  function command(next: DhikrCommand): boolean {
    try {
      const fresh = readDhikr(storage);
      if (fresh.unreadable)
        throw Error(
          "Saved dhikr is unreadable. Export a backup in Settings before resetting or restoring it. Counts were not overwritten.",
        );
      if (!sessionOnly && !fresh.warning) state = fresh.state;
      state = changeDhikr(state, next);
      status.textContent = "";
      try {
        storage.setItem(DHIKR_KEY, JSON.stringify(state));
        sessionOnly = false;
        sessionState = null;
      } catch {
        sessionOnly = true;
        sessionState = state;
        status.textContent = sessionWarning;
      }
      return true;
    } catch (error) {
      status.textContent = (error as Error).message;
      return false;
    }
  }
  function count(change: 1 | -1) {
    if (days.mode === "prayer") {
      if (change === 1 && days.set === 100) saveDays({ ...days, set: 0 });
      const done = days.set + change;
      if (done < 0) return;
      // Undo at the start of a phrase goes back into the one before.
      const { phrase } = setStep(change === 1 ? days.set : done);
      const chosen = state.current;
      if (
        !command({ type: "select", phrase }) ||
        !command({ type: change === 1 ? "increment" : "undo" })
      )
        return;
      command({ type: "select", phrase: chosen });
      saveDays(countDay({ ...days, set: done }, today(), change));
      const finished = change === 1 && [33, 66, 100].includes(done);
      if (change === 1) {
        sound(finished);
        buzz(finished);
      }
      if (done === 100) status.textContent = L("Complete.", "সম্পূর্ণ হয়েছে।");
      update();
      return;
    }
    if (!command({ type: change === 1 ? "increment" : "undo" })) return;
    saveDays(countDay(days, today(), change));
    const finished =
      change === 1 && state.counts[state.current] % state.target === 0;
    if (change === 1) {
      sound(finished);
      buzz(finished);
    }
    if (finished && !status.textContent)
      status.textContent = L("Target reached.", "লক্ষ্য পূরণ হয়েছে।");
    update();
  }

  /* ---------- Counting ---------- */
  tap.addEventListener(
    "click",
    () => {
      if (ignoreClick) {
        ignoreClick = false;
        return;
      }
      void stayAwake();
      count(1);
      tap.classList.remove("is-tapped");
      void tap.offsetWidth;
      tap.classList.add("is-tapped");
    },
    { signal },
  );
  tap.addEventListener(
    "pointerdown",
    (event) => {
      start =
        event.pointerType === "touch"
          ? { x: event.clientX, y: event.clientY }
          : null;
    },
    { signal },
  );
  tap.addEventListener(
    "pointerup",
    (event) => {
      if (!start) return;
      const dx = event.clientX - start.x,
        dy = event.clientY - start.y;
      start = null;
      if (dx > -55 || Math.abs(dy) > 65) return;
      ignoreClick = true;
      setTimeout(() => (ignoreClick = false), 360);
      count(-1);
    },
    { signal },
  );
  tap.addEventListener("pointercancel", () => (start = null), { signal });
  on("undo", "click", () => count(-1));

  /* ---------- Sheets ---------- */
  const picker = find<HTMLDialogElement>("picker"),
    options = find<HTMLDialogElement>("options"),
    ask = find<HTMLDialogElement>("confirm");
  for (const sheet of [picker, options, ask])
    sheet.addEventListener(
      "click",
      (event) => {
        // A tap beside the sheet closes it.
        if (event.target === sheet) sheet.close();
      },
      { signal },
    );
  on("pick", "click", () => {
    find<HTMLInputElement>("custom").value = state.custom;
    picker.showModal();
    picker
      .querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ block: "center" });
  });
  on("open-options", "click", () => {
    find<HTMLInputElement>("target").value = String(state.target);
    options.showModal();
  });
  on("reset", "click", () => ask.showModal());
  on("cancel-reset", "click", () => ask.close());
  on("confirm-reset", "click", () => {
    if (days.mode === "prayer") saveDays({ ...days, set: 0 });
    else command({ type: "reset" });
    ask.close();
    update();
    tap.focus();
  });
  host.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "button",
      );
      if (!button) return;
      const { mode, phrase, target, beadChoice } = button.dataset;
      if (mode) saveDays({ ...days, mode: mode as DhikrDays["mode"] });
      else if (phrase) {
        command({ type: "select", phrase });
        picker.close();
      } else if (target) {
        command({ type: "target", target: Number(target) });
        find<HTMLInputElement>("target").value = target;
      } else if (beadChoice) {
        appearance = {
          ...appearance,
          theme: BEAD_THEMES.find((name) => name === beadChoice)!,
        };
        saveAppearance();
      } else return;
      update();
    },
    { signal },
  );
  function saveAppearance() {
    if (!saveDhikrAppearance(storage, appearance))
      status.textContent = sessionWarning;
  }
  on("target-form", "submit", (event) => {
    event.preventDefault();
    command({
      type: "target",
      target: Number(find<HTMLInputElement>("target").value),
    });
    update();
    options.close();
  });
  on("custom-form", "submit", (event) => {
    event.preventDefault();
    if (
      command({ type: "custom", label: find<HTMLInputElement>("custom").value })
    )
      command({ type: "select", phrase: "custom" });
    update();
    picker.close();
  });
  on("vibrate", "change", (event) => {
    command({
      type: "vibration",
      enabled: (event.target as HTMLInputElement).checked,
    });
    buzz(false);
    update();
  });
  on("sound", "change", (event) => {
    appearance = {
      ...appearance,
      sound: (event.target as HTMLInputElement).checked,
    };
    saveAppearance();
    sound(false);
  });

  addEventListener(
    "storage",
    (event) => {
      if (event.key === DHIKR_APPEARANCE_KEY)
        appearance = readDhikrAppearance(storage);
      else if (event.key === DHIKR_DAY_KEY) days = readDhikrDays(storage);
      else if (event.key === DHIKR_KEY && !sessionOnly) {
        const result = readDhikr(storage);
        state = result.state;
        status.textContent =
          result.warning ?? "Count updated from another tab.";
      } else return;
      update();
    },
    { signal },
  );
  update();
  status.textContent = sessionOnly ? sessionWarning : (loaded.warning ?? "");
  return () => {
    abort.abort();
    void awake?.release().catch(() => {});
    void sounds?.close().catch(() => {});
  };
}
