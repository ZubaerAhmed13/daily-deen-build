import { L, getLanguage, locale } from "../core/language.ts";
import { readRecords } from "../planner/records.ts";
import type { Corpus } from "../library/corpus.ts";
import { readLibraryState } from "../library/state.ts";
import { esc } from "../ui/shared.ts";
import {
  daysLeft,
  forToday,
  GOALS_KEY,
  OWED,
  prayerProgress,
  readGoals,
  startPlan,
  TOTAL,
} from "./goals-state.ts";
import type { Goals, Owed } from "./goals-state.ts";

const number = (value: number) => value.toLocaleString(locale());
const prayerName: Record<Owed, [string, string]> = {
  fajr: ["Fajr", "ফজর"],
  dhuhr: ["Dhuhr", "যোহর"],
  asr: ["Asr", "আসর"],
  maghrib: ["Maghrib", "মাগরিব"],
  isha: ["Isha", "ইশা"],
  witr: ["Witr", "বিতর"],
  fast: ["Fasts", "রোজা"],
};

export function mountGoals(
  host: HTMLElement,
  today: string,
  signal: AbortSignal,
): void {
  const stored = readGoals(localStorage);
  let goals: Goals = stored.goals;
  let corpus: Corpus | null = null;
  let weight: number[] = [];
  let failed = false;
  host.innerHTML = `
  <section class="card" id="goal-plan" aria-labelledby="goal-plan-title"></section>
  <section class="card" id="goal-owed" aria-labelledby="goal-owed-title"></section>
  <section class="card" id="goal-progress" aria-labelledby="goal-progress-title"></section>
  <p class="small gl-foot" id="goal-status" role="status">${stored.unreadable ? L("Your saved goals could not be read. They stay untouched until you change something here.", "আপনার সংরক্ষিত লক্ষ্য পড়া যায়নি। এখানে কিছু না বদলানো পর্যন্ত সেগুলো যেমন আছে তেমনই থাকবে।") : ""}</p>`;
  const plan = host.querySelector<HTMLElement>("#goal-plan")!;
  const owed = host.querySelector<HTMLElement>("#goal-owed")!;
  const status = host.querySelector<HTMLElement>("#goal-status")!;
  const save = (next: Goals, message = "") => {
    goals = next;
    try {
      localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
      status.textContent = message;
    } catch {
      status.textContent = L(
        "This works for now but could not be saved on this device.",
        "এটি এখন কাজ করছে, তবে এই ডিভাইসে সংরক্ষণ করা যায়নি।",
      );
    }
  };
  const place = (index: number) => {
    const verse = corpus!.verses[Math.min(index, TOTAL - 1)];
    const surah = corpus!.surahs[verse.surah - 1];
    return {
      verse,
      name: `${getLanguage() === "bn" ? (surah.bengaliName ?? surah.name) : surah.name} ${number(verse.surah)}:${number(verse.ayah)}`,
      href: `#quran/${verse.surah}/${verse.ayah}`,
    };
  };

  function paintPlan() {
    const head = `<h2 id="goal-plan-title">${L("Finish the Qur’an", "কুরআন খতম")}</h2>`;
    if (!corpus) {
      plan.innerHTML =
        head +
        (failed
          ? `<p role="alert">${L("The Qur’an could not be opened. Check your connection and reload this page.", "কুরআন খোলা যায়নি। ইন্টারনেট দেখে পাতাটি আবার খুলুন।")}</p>`
          : `<p class="is-loading" role="status">${L("Preparing your plan…", "আপনার পরিকল্পনা প্রস্তুত হচ্ছে…")}</p>`);
      return;
    }
    if (!goals.plan) {
      const reading = readLibraryState(localStorage).state.readingPlace;
      plan.innerHTML = `${head}
      
      <form id="plan-form"><label for="plan-days">${L("Finish in", "শেষ করব")}<select id="plan-days">${[
        [30, "30 days (about one juz a day)", "৩০ দিনে (দিনে প্রায় এক পারা)"],
        [60, "60 days", "৬০ দিনে"],
        [90, "90 days", "৯০ দিনে"],
        [180, "6 months", "৬ মাসে"],
        [365, "One year", "এক বছরে"],
      ]
        .map(
          ([days, en, bn]) =>
            `<option value="${days}">${L(String(en), String(bn))}</option>`,
        )
        .join("")}</select></label>
      ${reading && reading !== "1:1" ? `<label class="check-label"><input type="checkbox" id="plan-continue"> ${L(`Continue from my reading place (${reading})`, `আমার পড়ার জায়গা (${reading}) থেকে শুরু`)}</label>` : ""}
      <button class="button primary">${L("Start my plan", "পরিকল্পনা শুরু করুন")}</button></form>
      ${goals.finished ? `<p class="small">${L(`Completed here: ${number(goals.finished)}`, `এখানে সম্পূর্ণ হয়েছে: ${number(goals.finished)} বার`)}</p>` : ""}`;
      return;
    }
    const current = forToday(goals.plan, weight, today);
    if (current !== goals.plan) save({ ...goals, plan: current });
    const { read, today: part } = current;
    const percent = Math.floor(
      ((weight[read - 1] ?? 0) / weight[TOTAL - 1]) * 100,
    );
    const done = read >= part.to;
    const from = place(part.from);
    const to = place(part.to - 1);
    plan.innerHTML = `${head}
    <div class="gl-row"><progress max="100" value="${percent}" aria-label="${L("Plan progress", "পরিকল্পনার অগ্রগতি")}"></progress><strong>${number(percent)}%</strong></div>
    <p class="gl-today"><span>${done ? L("Today’s reading is done", "আজকের পড়া শেষ") : L("Today’s reading", "আজকের পড়া")}</span><strong>${esc(from.name)} → ${esc(to.name)}</strong><small>${L(`${number(part.to - part.from)} verses · ${number(daysLeft(current, today))} days left`, `${number(part.to - part.from)} আয়াত · ${number(daysLeft(current, today))} দিন বাকি`)}</small></p>
    <div class="ad-actions">${
      done
        ? `<button type="button" class="button secondary" data-plan="more">${L("Read ahead", "আরও পড়ুন")}</button><button type="button" class="text-button" data-plan="undo">${L("Undo", "ফেরান")}</button>`
        : `<a class="button primary" href="${from.href}">${L("Open", "খুলুন")}</a><button type="button" class="button secondary" data-plan="done">${L("I’ve read this", "পড়েছি")}</button>`
    }<button type="button" class="text-button" data-plan="stop">${L("End plan", "পরিকল্পনা বন্ধ")}</button></div>`;
  }

  function paintOwed() {
    const total = OWED.reduce((sum, id) => sum + goals.owed[id], 0);
    owed.innerHTML = `<h2 id="goal-owed-title">${L("To make up", "কাযা সালাত")}</h2>
    
    <ul class="gl-owed">${OWED.map(
      (id) =>
        `<li><span>${L(...prayerName[id])}</span><button type="button" data-owed="${id}" data-step="-1" aria-label="${L(`Made up one ${prayerName[id][0]}`, `একটি ${prayerName[id][1]} আদায় করেছি`)}"${goals.owed[id] ? "" : " disabled"}>−</button><output>${number(goals.owed[id])}</output><button type="button" data-owed="${id}" data-step="1" aria-label="${L(`Add one missed ${prayerName[id][0]}`, `একটি বাদ পড়া ${prayerName[id][1]} যোগ করুন`)}">+</button></li>`,
    ).join("")}</ul>
    <form id="owed-days" class="gl-days"><label for="owed-count">${L("Add whole days", "পুরো দিন যোগ করুন")}<input id="owed-count" type="number" inputmode="numeric" min="1" max="3650" required></label><button class="button secondary">${L("Add", "যোগ")}</button></form>
    <p class="gl-total"><strong>${L(`${number(total)} left`, `${number(total)}টি বাকি`)}</strong> · ${L(`${number(goals.madeUp)} made up`, `${number(goals.madeUp)}টি আদায় হয়েছে`)}</p>
    `;
  }

  function paintProgress() {
    const records = readRecords(localStorage);
    const rows = prayerProgress(records.state, today, 30);
    const any = rows.some((row) => row.empty < 30);
    host.querySelector("#goal-progress")!.innerHTML =
      `<h2 id="goal-progress-title">${L("Your last 30 days", "গত ৩০ দিন")}</h2>
    ${
      any
        ? `<ul class="gl-chart">${rows
            .map((row) => {
              const parts: [string, number, string][] = [
                ["time", row.onTime, L("on time", "সময়মতো")],
                ["prayed", row.prayed, L("prayed", "আদায়")],
                ["made", row.madeUp, L("made up", "কাযা")],
                ["excused", row.excused, L("excused", "অব্যাহতি")],
              ];
              const words = parts
                .filter(([, count]) => count)
                .map(([, count, word]) => `${number(count)} ${word}`)
                .join(", ");
              return `<li><span>${L(...prayerName[row.prayer])}</span><span class="gl-bar" aria-hidden="true">${parts.map(([kind, count]) => (count ? `<i data-kind="${kind}" style="flex-grow:${count}"></i>` : "")).join("")}${row.empty ? `<i data-kind="empty" style="flex-grow:${row.empty}"></i>` : ""}</span><small>${words || L("not recorded", "লেখা হয়নি")}</small></li>`;
            })
            .join("")}</ul>`
        : `<p>${L("Tick your prayers on Today.", "“আজ” পাতায় সালাতে টিক দিন; এখানে ধীরে ধীরে একটি সারসংক্ষেপ তৈরি হবে।")}</p>`
    }
    `;
  }

  host.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      const form = event.target as HTMLFormElement;
      if (form.id === "plan-form" && corpus) {
        const days = Number(
          form.querySelector<HTMLSelectElement>("#plan-days")!.value,
        );
        const onward = form.querySelector<HTMLInputElement>("#plan-continue");
        const at = onward?.checked
          ? corpus.verses.findIndex(
              ({ ref }) =>
                ref === readLibraryState(localStorage).state.readingPlace,
            )
          : 0;
        save(
          { ...goals, plan: startPlan(weight, today, days, Math.max(0, at)) },
          L("Your plan has started.", "আপনার পরিকল্পনা শুরু হয়েছে।"),
        );
        paintPlan();
      } else if (form.id === "owed-days") {
        const input = form.querySelector<HTMLInputElement>("#owed-count")!;
        const days = input.valueAsNumber;
        if (!Number.isSafeInteger(days) || days < 1 || days > 3650) return;
        const next = { ...goals.owed };
        for (const id of OWED)
          if (id !== "witr" && id !== "fast")
            next[id] = Math.min(99999, next[id] + days);
        save({ ...goals, owed: next }, L("Added.", "যোগ হয়েছে।"));
        paintOwed();
      }
    },
    { signal },
  );
  host.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "[data-owed], [data-plan]",
      );
      if (!button) return;
      if (button.dataset.owed) {
        const id = button.dataset.owed as Owed;
        const step = Number(button.dataset.step);
        const value = Math.min(99999, Math.max(0, goals.owed[id] + step));
        save({
          ...goals,
          owed: { ...goals.owed, [id]: value },
          madeUp: goals.madeUp + (step < 0 ? 1 : 0),
        });
        paintOwed();
        const same = owed.querySelector<HTMLButtonElement>(
          `[data-owed="${id}"][data-step="${step}"]`,
        )!;
        (same.disabled
          ? (same.nextElementSibling!.nextElementSibling as HTMLElement)
          : same
        ).focus();
        return;
      }
      const current = goals.plan!;
      const action = button.dataset.plan;
      if (action === "done") {
        if (current.today.to >= TOTAL) {
          save(
            { ...goals, plan: null, finished: goals.finished + 1 },
            L(
              "You finished the Qur’an. May Allah accept it and make it a light for you.",
              "আপনি কুরআন খতম করেছেন। আল্লাহ কবুল করুন এবং একে আপনার জন্য নূর করুন।",
            ),
          );
        } else save({ ...goals, plan: { ...current, read: current.today.to } });
      } else if (action === "undo")
        save({ ...goals, plan: { ...current, read: current.today.from } });
      else if (action === "more") {
        const left = Math.max(1, daysLeft(current, today) - 1);
        save({
          ...goals,
          plan: {
            ...startPlan(weight, today, left, current.read),
            start: current.start,
            days: current.days,
          },
        });
      } else if (action === "stop") {
        if (
          !confirm(
            L(
              "End this plan? Your progress in it will be removed.",
              "পরিকল্পনাটি বন্ধ করবেন? এর অগ্রগতি মুছে যাবে।",
            ),
          )
        )
          return;
        save({ ...goals, plan: null });
      }
      paintPlan();
      plan.querySelector<HTMLElement>("a.button, button")?.focus();
    },
    { signal },
  );
  paintPlan();
  paintOwed();
  paintProgress();
  void import("../library/loader.ts")
    .then(({ loadCorpus }) => loadCorpus(signal))
    .then((loaded) => {
      if (signal.aborted) return;
      corpus = loaded;
      let sum = 0;
      weight = loaded.verses.map(
        ({ arabic }) => (sum += arabic.replace(/[^\u0621-\u064a]/g, "").length),
      );
      paintPlan();
    })
    .catch(() => {
      if (signal.aborted) return;
      failed = true;
      paintPlan();
    });
}
