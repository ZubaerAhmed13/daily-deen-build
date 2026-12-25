import "./guide.css";
import { L, locale } from "../core/language.ts";
import { place } from "../core/place.ts";
import { esc, icon } from "../ui/shared.ts";
import { say } from "../ui/say.ts";
import { speakButton } from "../ui/speak.ts";
import { PRAYER_RECORDINGS } from "../audio/recordings.ts";
import { buildPrayer, buildWudu, PRAYERS, SCHOOLS } from "./flow.ts";
import type { PrayerKey, School, Step } from "./flow.ts";
import { drawing } from "./postures.ts";
import type { Who } from "./postures.ts";
import { choose, readSchool, readWho } from "./state.ts";
import { RAKAHS, TOPICS } from "./topics.ts";
import type { Part } from "./topics.ts";
import { WORDS } from "./words.ts";
import type { Bi } from "./words.ts";

const text = ({ en, bn }: Bi) => esc(L(en, bn));
const number = (value: number) => value.toLocaleString(locale());
const schoolName = (school: School) =>
  text(SCHOOLS.find(([id]) => id === school)![1]);

/** Surahs in their full recitation, the other words read by one reader. */
const SURAHS: Record<string, number> = {
  fatiha: 1,
  fatihaOnly: 1,
  ikhlas: 112,
  kawthar: 108,
};
const listenTo = (key: string, arabic: string) =>
  SURAHS[key]
    ? `<button type="button" class="button secondary" data-listen-surah="${SURAHS[key]}" data-surah-title="${text(WORDS[key].title)}">${icon("play")}<span>${L("Listen", "শুনুন")}</span></button>`
    : speakButton(
        arabic,
        PRAYER_RECORDINGS[key],
        L(WORDS[key].title.en, WORDS[key].title.bn),
      );

/** The Arabic, how it sounds and what it means, one short line at a time. */
function words(key: string, heading = true): string {
  const item = WORDS[key];
  const lines = item.lines ?? [[item.arabic, item.latin, item.meaning]];
  return `<section class="g-say">${heading ? `<h3>${text(item.title)}</h3>` : ""}${lines
    .map(
      ([arabic, latin, meaning]) =>
        `<div class="g-line"><p class="g-arabic" lang="ar" dir="rtl">${esc(arabic)}</p>${say(latin)}<p class="g-meaning">${text(meaning)}</p></div>`,
    )
    .join(
      "",
    )}<div class="g-say-foot">${listenTo(key, item.arabic)}</div></section>`;
}

function chooser(school: School, who: Who): string {
  return `<div class="g-choose"><div class="segmented" role="group" aria-label="${L("School", "মাযহাব")}">${SCHOOLS.map(([id, name]) => `<button type="button" data-school="${id}" aria-pressed="${id === school}">${text(name)}</button>`).join("")}</div><div class="segmented" role="group" aria-label="${L("Shown for", "যার জন্য")}"><button type="button" data-who="man" aria-pressed="${who === "man"}">${L("Man", "পুরুষ")}</button><button type="button" data-who="woman" aria-pressed="${who === "woman"}">${L("Woman", "নারী")}</button></div></div>`;
}

function home(host: HTMLElement, signal: AbortSignal): void {
  const school = readSchool();
  const who = readWho();
  const now = place.prayer as PrayerKey;
  const tiles = (group: string) =>
    Object.entries(TOPICS)
      .filter(([, topic]) => topic.group === group)
      .map(
        ([id, topic]) =>
          `<li><a class="g-row" href="#guide/${id}">${icon(topic.icon)}<span>${text(topic.title)}</span></a></li>`,
      )
      .join("");
  host.innerHTML = `${chooser(school, who)}
  <a class="g-start" href="#guide/${now}">${drawing("fold", { who, hands: "belly" })}<span><small>${L("Pray along", "সাথে সাথে পড়ুন")}</small><strong>${text(PRAYERS[now].name)}</strong><span class="button primary">${icon("play")}${L("Start", "শুরু")}</span></span></a>
  <section class="card"><h2>${L("Choose a prayer", "সালাত বেছে নিন")}</h2><div class="g-table" role="table" aria-label="${L("Rak‘ahs", "রাকাত")}"><div role="row" class="g-head"><span role="columnheader">${L("Prayer", "সালাত")}</span><span role="columnheader">${L("Sunnah", "সুন্নাহ")}</span><span role="columnheader">${L("Fard", "ফরজ")}</span><span role="columnheader">${L("Sunnah", "সুন্নাহ")}</span></div>${RAKAHS[
    school
  ]
    .map(([id, before, fard, after]) => {
      const cell = (value: string) =>
        value
          ? esc(
              value.replace(/\d/, (digit) =>
                Number(digit).toLocaleString(locale()),
              ),
            )
          : "–";
      return `<div role="row"><span role="cell"><a class="button secondary compact" href="#guide/${id}">${text(PRAYERS[id as PrayerKey].name)}</a></span><span role="cell">${cell(before)}</span><strong role="cell">${number(fard)}</strong><span role="cell">${cell(after)}</span></div>`;
    })
    .join(
      "",
    )}</div><p class="small">${L("( ) optional · Witr is", "( ) ঐচ্ছিক · বিতর")} ${school === "hanafi" ? L("wajib", "ওয়াজিব") : L("a strong sunnah", "জোরালো সুন্নাহ")}</p></section>
  <h2 class="g-title">${L("Get ready", "প্রস্তুতি")}</h2>
  <ul class="g-list card"><li><a class="g-row" href="#guide/wudu">${icon("droplets")}<span>${L("Wudu, step by step", "ওজু, ধাপে ধাপে")}</span></a></li>${tiles("start")}<li><a class="g-row" href="#guide/words">${icon("book")}<span>${L("Learn the words", "পড়াগুলো শিখুন")}</span></a></li></ul>
  <h2 class="g-title">${L("More prayers", "আরও সালাত")}</h2>
  <ul class="g-list card">${tiles("prayers")}</ul>
  <h2 class="g-title">${L("In real life", "বাস্তব জীবনে")}</h2>
  <ul class="g-list card">${tiles("life")}</ul>`;
  bindChoice(host, signal, () => home(host, signal));
}

function bindChoice(
  host: HTMLElement,
  signal: AbortSignal,
  repaint: () => void,
): void {
  host
    .querySelectorAll<HTMLButtonElement>("[data-school],[data-who]")
    .forEach((button) =>
      button.addEventListener(
        "click",
        () => {
          const { school, who } = button.dataset;
          choose(school ? { school: school as School } : { who: who as Who });
          repaint();
          host
            .querySelector<HTMLElement>(
              school ? `[data-school=${school}]` : `[data-who=${who}]`,
            )
            ?.focus();
        },
        { signal },
      ),
    );
}

/** Where a prayer was left, so a look at a source does not start it again. */
const places = new Map<string, number>();

/** One step at a time, large enough to follow from the prayer mat. */
function follow(
  host: HTMLElement,
  steps: Step[],
  label: string,
  done: string,
  signal: AbortSignal,
): void {
  const who = readWho();
  let at = Math.min(places.get(label) ?? 0, steps.length - 1);
  let all = false;
  const total = Math.max(...steps.map(({ rakah }) => rakah));
  const card = (step: Step, index: number, level: 2 | 3) =>
    `<article class="card g-step"><div class="g-picture">${drawing(step.pose, { who, ...step })}</div><div class="g-copy"><p class="g-meta">${step.rakah ? `${L("Rak‘ah", "রাকাত")} ${number(step.rakah)}/${number(total)}` : `${L("Step", "ধাপ")} ${number(index + 1)}/${number(steps.length)}`}</p><h${level} tabindex="-1">${text(step.title)}</h${level}><p>${text(step.body)}</p>${step.times ? `<p class="g-times">${L(`Say it ${number(step.times)} times`, `${number(step.times)} বার পড়ুন`)}</p>` : ""}</div>${step.say.map((key) => words(key, step.say.length > 1)).join("")}</article>`;
  const keepAwake = async () => {
    // Without this the screen would go dark in the middle of a rak‘ah.
    try {
      const lock = await navigator.wakeLock?.request("screen");
      if (signal.aborted) void lock?.release();
      else
        signal.addEventListener("abort", () => void lock?.release(), {
          once: true,
        });
    } catch {
      /* The phone's own screen time applies. */
    }
  };
  function paint(focus = false): void {
    const last = at === steps.length - 1;
    host.innerHTML = `<div class="g-bar"><progress max="${steps.length}" value="${at + 1}" aria-label="${label}"></progress><button type="button" class="button secondary compact" data-all>${all ? L("One step at a time", "এক ধাপ করে") : L("Show all steps", "সব ধাপ দেখুন")}</button></div>
    ${all ? steps.map((step, index) => card(step, index, 2)).join("") : card(steps[at], at, 2)}
    ${all ? "" : `<div class="g-turn"><button type="button" class="button secondary" data-turn="-1"${at ? "" : " disabled"}>${L("Back", "পেছনে")}</button><button type="button" class="button primary" data-turn="1">${last ? done : L("Next", "পরের ধাপ")}</button></div>`}`;
    host.querySelector("[data-all]")!.addEventListener(
      "click",
      () => {
        all = !all;
        paint();
        host.querySelector<HTMLElement>("[data-all]")!.focus();
      },
      { signal },
    );
    host.querySelectorAll<HTMLElement>("[data-turn]").forEach((button) =>
      button.addEventListener(
        "click",
        () => {
          const next = at + Number(button.dataset.turn);
          if (next >= steps.length) {
            places.delete(label);
            location.hash = "guide";
            return;
          }
          at = Math.max(0, next);
          places.set(label, at);
          paint(true);
        },
        { signal },
      ),
    );
    if (focus) {
      const heading = host.querySelector<HTMLElement>(".g-step h2")!;
      heading.focus({ preventScroll: true });
      host.scrollIntoView({ block: "start" });
    }
  }
  paint();
  void keepAwake();
}

function part(item: Part, school: School, who: Who): string {
  const tag = item.ordered ? "ol" : "ul";
  const own = item.schools?.[school];
  return `<section class="card">${item.title ? `<h2>${text(item.title)}</h2>` : ""}${item.pose ? `<div class="g-picture">${drawing(item.pose, { who, hands: "belly" })}</div>` : ""}<${tag} class="g-points${item.ordered ? " is-ordered" : ""}">${item.items.map((point) => `<li>${text(point)}</li>`).join("")}</${tag}>${own ? `<div class="g-own"><strong>${schoolName(school)}</strong><p>${text(own)}</p></div>` : ""}${(item.say ?? []).map((key) => words(key)).join("")}</section>`;
}
function topicPage(host: HTMLElement, id: string, signal: AbortSignal): void {
  const topic = TOPICS[id];
  const school = readSchool();
  const who = readWho();
  const differs = topic.parts.some(({ schools }) => schools);
  host.innerHTML = `${differs ? chooser(school, who) : ""}${topic.parts.map((item) => part(item, school, who)).join("")}`;
  bindChoice(host, signal, () => topicPage(host, id, signal));
}

function wordsPage(host: HTMLElement, signal: AbortSignal): void {
  const school = readSchool();
  const tashahhud = {
    hanafi: "tashahhud",
    hanbali: "tashahhud",
    shafii: "tashahhudShafii",
    maliki: "tashahhudMaliki",
  }[school];
  const keys = [
    "takbir",
    ...(school === "maliki"
      ? []
      : [school === "shafii" ? "openingFace" : "opening", "refuge"]),
    "fatiha",
    "ikhlas",
    "kawthar",
    "ruku",
    "rise",
    "praise",
    "sujud",
    "between",
    tashahhud,
    "salawat",
    "beforeSalam",
    "wronged",
    "dua",
    school === "hanafi" || school === "maliki" ? "qunutHanafi" : "qunut",
    "salam",
    "after",
  ];
  host.innerHTML = `${chooser(school, readWho())}${keys
    .map(
      (key, index) =>
        `<details class="card g-word"${index === 0 ? " open" : ""}><summary>${text(WORDS[key].title)}</summary>${words(key, false)}</details>`,
    )
    .join("")}`;
  bindChoice(host, signal, () => wordsPage(host, signal));
}

export function mountGuide(
  host: HTMLElement,
  section: string,
  signal: AbortSignal,
): void {
  const heading = document.querySelector("#main h1");
  const title = (value: string) => {
    if (heading) heading.textContent = value;
  };
  const plain = ({ en, bn }: Bi) => L(en, bn);
  if (section in PRAYERS) {
    const key = section as PrayerKey;
    title(plain(PRAYERS[key].name));
    const school = readSchool();
    follow(
      host,
      buildPrayer(key, school, readWho()),
      plain(PRAYERS[key].name),
      L("Finish", "শেষ"),
      signal,
    );
  } else if (section === "wudu") {
    title(L("Wudu", "ওজু"));
    follow(
      host,
      buildWudu(readSchool()),
      L("Wudu", "ওজু"),
      L("Finish", "শেষ"),
      signal,
    );
  } else if (section === "words") {
    title(L("Learn the words", "পড়াগুলো শিখুন"));
    wordsPage(host, signal);
  } else if (TOPICS[section]) {
    title(plain(TOPICS[section].title));
    topicPage(host, section, signal);
  } else home(host, signal);
}
