import { getLanguage, L } from "../core/language.ts";
import type { Language } from "../core/language.ts";
import type { Place } from "../core/places.ts";
import { placeBase } from "../core/travel-view.ts";
import type { Location } from "../core/types.ts";
import { native } from "../native/bridge.ts";
import { pictureOf } from "../pictures/index.ts";
import { esc, icon } from "./shared.ts";
import "./welcome.css";

/**
 * The first minutes with the app: the language, the place, and whether it may
 * call to prayer; then a short look around. Each step does one thing, says why
 * it asks before the phone does, and can be left out. The camera is asked for
 * by the halal check itself, the first time it is used.
 */
export const WELCOME_KEY = "islamic-companion.welcome.v1";
export interface Welcome {
  language(value: Language): void;
  place(location: Location): void;
  /** Must begin within the tap, so that the phone's question may appear. */
  adhan(yes: boolean): Promise<void>;
  end(): void;
}
/** Reminders on the web need a browser that can be woken up. */
const canRemind = () =>
  native !== null ||
  ("Notification" in window &&
    "PushManager" in window &&
    "serviceWorker" in navigator &&
    Notification.permission !== "denied");

export function mountWelcome(app: Welcome): void {
  const dialog = document.createElement("dialog");
  dialog.className = "welcome";
  document.querySelector("#app")!.after(dialog);
  let worker: Worker | undefined;
  let step = 0;
  let round = 0;

  const steps = [language, city, ...(canRemind() ? [adhan] : [])];
  const show = (next: number) => {
    round++;
    if (next >= steps.length) return end();
    step = next;
    delete dialog.dataset.search;
    dialog.lang = getLanguage();
    steps[step]();
    dialog.dataset.step = String(step);
    dialog.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  };
  function end() {
    worker?.terminate();
    try {
      localStorage.setItem(WELCOME_KEY, "1");
    } catch {
      /* Then it is asked once more next time. */
    }
    dialog.close();
    dialog.remove();
    app.end();
  }
  const page = (scene: string, title: string, text: string, body: string) => {
    dialog.setAttribute("aria-label", title);
    dialog.innerHTML = `<div class="welcome-top"><button type="button" class="welcome-back" data-back aria-label="${L("Back", "ফিরে যান")}">${icon("chevron-left")}</button><span class="welcome-dots" aria-hidden="true">${steps.map((_, i) => `<i${i === step ? " data-on" : ""}></i>`).join("")}</span></div><div class="welcome-picture" aria-hidden="true">${pictureOf(scene)}</div><div class="welcome-words"><h1 tabindex="-1">${title}</h1>${text ? `<p>${text}</p>` : ""}</div>${body}`;
    dialog
      .querySelector("[data-back]")!
      .addEventListener("click", () => show(step - 1));
  };
  const press = (selector: string, work: () => void) =>
    dialog.querySelector(selector)!.addEventListener("click", work);

  function language() {
    dialog.setAttribute("aria-label", "Daily Deen");
    dialog.innerHTML = `<div class="welcome-hello"><img src="./icon.svg" alt="" width="104" height="104"><p class="welcome-salam" lang="ar" dir="rtl">السلام عليكم</p><h1 tabindex="-1">Daily Deen</h1></div><div class="welcome-actions"><h2>Language <span lang="bn">· ভাষা</span></h2><button type="button" class="welcome-language" data-language="en" lang="en"><strong>English</strong>${icon("chevron-right")}</button><button type="button" class="welcome-language" data-language="bn" lang="bn"><strong>বাংলা</strong>${icon("chevron-right")}</button></div>`;
    for (const button of dialog.querySelectorAll<HTMLElement>(
      "[data-language]",
    ))
      button.addEventListener("click", () => {
        app.language(button.dataset.language as Language);
        show(1);
      });
  }

  function city() {
    page(
      "times",
      L("Where do you pray?", "আপনি কোথায় সালাত পড়েন?"),
      L("For prayer times and the qibla.", "সালাতের সময় ও কিবলার জন্য।"),
      `<div class="welcome-find" hidden><label class="sr-only" for="welcome-city">${L("City", "শহর")}</label><span>${icon("search")}<input id="welcome-city" type="search" autocomplete="off" maxlength="120" placeholder="${L("e.g. Worms", "যেমন ওয়ার্মস")}"></span><div class="welcome-cities"></div></div><p class="welcome-status" role="status"></p><div class="welcome-actions"><button type="button" class="button primary" data-here>${icon("pin")}<span>${L("Use my location", "আমার অবস্থান ব্যবহার করুন")}</span></button><button type="button" class="button secondary" data-search>${icon("search")}<span>${L("Choose a city", "শহর বেছে নিন")}</span></button><button type="button" class="welcome-later" data-later>${L("Later", "পরে")}</button></div>`,
    );
    const own = round;
    const status = dialog.querySelector<HTMLElement>(".welcome-status")!;
    const here = dialog.querySelector<HTMLButtonElement>("[data-here]")!;
    const chosen = (place: Location) => {
      if (own !== round) return;
      app.place(place);
      show(step + 1);
    };
    const search = () => {
      dialog.querySelector<HTMLElement>(".welcome-find")!.hidden = false;
      dialog.querySelector<HTMLElement>("[data-search]")!.hidden = true;
      dialog.dataset.search = "";
      const input = dialog.querySelector<HTMLInputElement>("#welcome-city")!;
      const list = dialog.querySelector<HTMLElement>(".welcome-cities")!;
      input.focus();
      if (!worker) {
        worker = new Worker(new URL("./place-worker.ts", import.meta.url), {
          type: "module",
        });
      }
      let asked = 0;
      worker.onmessage = ({
        data,
      }: MessageEvent<{ id: number; places?: Place[] }>) => {
        if (own !== round || data.id !== asked) return;
        // Towns near this device, going by its clock, come first.
        const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const near = ({ timeZone }: Place) => Number(timeZone === zone);
        const places = (data.places ?? [])
          .sort((a, b) => near(b) - near(a))
          .slice(0, 5);
        status.textContent = places.length
          ? ""
          : L(
              "Not found. Try the next bigger city.",
              "পাওয়া যায়নি। কাছের বড় শহর লিখুন।",
            );
        list.innerHTML = places
          .map(
            ({ name }) =>
              `<button type="button" data-no-translate>${icon("pin")}<span>${esc(name)}</span></button>`,
          )
          .join("");
        list.querySelectorAll("button").forEach((button, i) =>
          button.addEventListener("click", () => {
            const { name, latitude, longitude, timeZone } = places[i];
            chosen({ name, latitude, longitude, timeZone });
          }),
        );
      };
      input.addEventListener("input", () => {
        const query = input.value.trim();
        asked++;
        if (query.length < 2) {
          list.replaceChildren();
          status.textContent = "";
          return;
        }
        worker!.postMessage({
          id: asked,
          query,
          base: placeBase(import.meta.env.BASE_URL, document.baseURI),
        });
      });
    };
    const lost = (text: string) => {
      if (own !== round) return;
      here.disabled = false;
      if (dialog.dataset.search === undefined) search();
      status.textContent = text;
    };
    here.addEventListener("click", () => {
      if (!navigator.geolocation)
        return lost(
          L("Please choose your city.", "অনুগ্রহ করে আপনার শহর বেছে নিন।"),
        );
      here.disabled = true;
      status.textContent = L("Finding your place…", "আপনার স্থান খোঁজা হচ্ছে…");
      navigator.geolocation.getCurrentPosition(
        (position) => {
          import("../core/here.ts")
            .then(({ placeHere }) => placeHere(position))
            .then(chosen)
            .catch(() =>
              lost(
                L(
                  "Not found. Please choose your city.",
                  "পাওয়া যায়নি। অনুগ্রহ করে শহর বেছে নিন।",
                ),
              ),
            );
        },
        ({ code }) =>
          lost(
            code === 1
              ? L(
                  "No problem. Choose your city instead.",
                  "সমস্যা নেই। তাহলে শহর বেছে নিন।",
                )
              : L(
                  "Not found. Please choose your city.",
                  "পাওয়া যায়নি। অনুগ্রহ করে শহর বেছে নিন।",
                ),
          ),
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
      );
    });
    press("[data-search]", search);
    press("[data-later]", end);
  }

  function adhan() {
    page(
      "adhan",
      native
        ? L("Hear the adhan at prayer time", "সালাতের সময় আযান শুনুন")
        : L("A reminder at prayer time", "সালাতের সময় স্মরণিকা"),
      native
        ? L(
            "The phone asks to allow notifications.",
            "ফোন বিজ্ঞপ্তির অনুমতি চাইবে।",
          )
        : L(
            "Our reminder service only receives your prayer times.",
            "আমাদের স্মরণিকা সেবা শুধু আপনার সালাতের সময় পায়।",
          ),
      `<div class="welcome-actions"><button type="button" class="button primary" data-yes>${icon("bell")}<span>${L("Turn on", "চালু করুন")}</span></button><button type="button" class="button secondary" data-no>${L("Not now", "এখন নয়")}</button></div>`,
    );
    const yes = dialog.querySelector<HTMLButtonElement>("[data-yes]")!;
    yes.addEventListener("click", () => {
      const own = round;
      yes.disabled = true;
      void app
        .adhan(true)
        .catch(() => {})
        .then(() => own === round && show(step + 1));
    });
    press("[data-no]", () => {
      void app.adhan(false).catch(() => {});
      show(step + 1);
    });
  }

  // The phone's Back goes one step back; the first screen stays.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    if (step) show(step - 1);
  });
  dialog.showModal();
  show(0);
}
