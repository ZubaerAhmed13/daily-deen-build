import { L } from "../core/language.ts";
import { ask, native } from "../native/bridge.ts";
import { esc } from "../ui/shared.ts";
import { additive } from "./additives.ts";
import type { Reason } from "./additives.ts";
import { assessProduct, assessText } from "./assess.ts";
import type { Finding, Product, Result, Verdict } from "./assess.ts";
import { CameraError, scan } from "./camera.ts";
import { icon } from "./icons.ts";
import { barcode, fetchProduct, productPage } from "./product.ts";
import "./halal.css";

const WHY = (): Record<Reason, string> => ({
  pork: L("From pigs", "শূকর থেকে"),
  alcohol: L("Alcoholic drink", "মদ"),
  blood: L("Blood", "রক্ত"),
  insect: L("From insects. Scholars differ.", "পোকা থেকে। আলেমদের মতভেদ আছে।"),
  gelatine: L("Often from pigs", "প্রায়ই শূকর থেকে"),
  bone: L("From animal bones", "পশুর হাড় থেকে"),
  fat: L("From plants or animals", "উদ্ভিদ বা পশু থেকে"),
  hair: L("Often from feathers or hair", "প্রায়ই পালক বা চুল থেকে"),
  spirit: L(
    "Alcohol. Scholars differ on small amounts.",
    "অ্যালকোহল। অল্প পরিমাণে আলেমদের মতভেদ আছে।",
  ),
  meat: L("Slaughter not known", "জবাইয়ের নিয়ম জানা নেই"),
  rennet: L("From calves. Scholars differ.", "বাছুর থেকে। আলেমদের মতভেদ আছে।"),
  trace: L("A little alcohol", "সামান্য অ্যালকোহল"),
  lecithin: L("Mostly from plants", "সাধারণত উদ্ভিদ থেকে"),
  flavour: L("May be made with alcohol", "অ্যালকোহল দিয়ে তৈরি হতে পারে"),
  cheese: L("Rennet may not be listed", "রেনেটের কথা লেখা না-ও থাকতে পারে"),
  juice: L(
    "May be cleared with gelatine",
    "জেলাটিন দিয়ে পরিষ্কার করা হতে পারে",
  ),
});
const HEAD = (): Record<Verdict, [string, string, string]> => ({
  haram: ["ban", L("Haram ingredient found", "হারাম উপাদান আছে"), ""],
  doubt: ["circle-help", L("Doubtful", "সন্দেহজনক"), ""],
  halal: [
    "badge-check",
    L("Marked halal", "হালাল চিহ্ন আছে"),
    L("Check the halal mark on the packet.", "প্যাকেটে হালাল চিহ্ন দেখে নিন।"),
  ],
  clear: [
    "search-check",
    L("Nothing haram found", "হারাম কিছু পাওয়া যায়নি"),
    L("This is not a halal certificate.", "এটি হালাল সনদ নয়।"),
  ],
  unknown: [
    "package-search",
    L("Not enough data", "যথেষ্ট তথ্য নেই"),
    L(
      "Type the ingredients from the packet below.",
      "প্যাকেটের উপাদানগুলো নিচে লিখুন।",
    ),
  ],
});
const MARK = { haram: "ban", doubt: "circle-help", note: "info" } as const;

const lines = (findings: Finding[]) => {
  const why = WHY();
  return findings.length
    ? `<ul class="halal-findings">${findings
        .map(
          ({ level, reason, name }) =>
            `<li data-level="${level}">${icon(MARK[level])}<span><strong data-no-translate>${esc(name)}</strong><small>${why[reason]}</small></span></li>`,
        )
        .join("")}</ul>`
    : "";
};
function card(result: Result, product: Product | null): string {
  const [glyph, title, hint] = HEAD()[result.verdict];
  return `<section class="card halal-result" data-verdict="${result.verdict}">${
    product
      ? `<div class="halal-product" data-no-translate><span class="halal-photo">${icon("package-search")}${product.picture ? `<img src="${esc(product.picture)}" alt="" width="84" height="84" decoding="async" referrerpolicy="no-referrer">` : ""}</span><p>${product.brand ? `<small>${esc(product.brand)}</small>` : ""}<strong>${esc(product.name)}</strong></p></div>`
      : ""
  }<div class="halal-verdict">${icon(glyph)}<h2 tabindex="-1">${title}</h2></div>${hint ? `<p>${hint}</p>` : ""}${lines(result.findings)}${
    product?.ingredients
      ? `<details><summary>${L("Ingredients", "উপাদান")}</summary><p data-no-translate lang="${esc(product.language)}">${esc(product.ingredients.replace(/_/g, ""))}</p></details>`
      : ""
  }${
    product
      ? `<a class="halal-source" href="${productPage(product.code)}" target="_blank" rel="noopener noreferrer">${L("Wrong or old? Open Food Facts", "ভুল বা পুরোনো? Open Food Facts")}${icon("external-link")}</a>`
      : ""
  }</section>`;
}
const message = (glyph: string, title: string, text: string, extra = "") =>
  `<section class="card halal-result" data-verdict="unknown"><div class="halal-verdict">${icon(glyph)}<h2 tabindex="-1">${title}</h2></div><p>${text}</p>${extra}</section>`;

/** Older versions of the Android app cannot lend the camera. */
const cameraHere = () =>
  !native || (JSON.parse(native.info("")).version ?? 1) >= 2;

export function mountHalal(host: HTMLElement, wanted: string): () => void {
  const life = new AbortController();
  const { signal } = life;
  const code = barcode(wanted);
  host.innerHTML = `<div id="halal-answer" aria-live="polite"></div><section class="card halal-ask">${
    cameraHere()
      ? `<button type="button" class="button primary halal-scan" id="halal-scan">${icon("scan-barcode")}<span>${L("Scan a barcode", "বারকোড স্ক্যান করুন")}</span></button><p class="halal-or"><span>${L("or", "অথবা")}</span></p>`
      : ""
  }<form id="halal-form"><label for="halal-text">${L("Barcode, E-number or ingredients", "বারকোড, ই-নম্বর বা উপাদান")}</label><textarea id="halal-text" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="E471"></textarea><button class="button secondary">${icon("search")}<span>${L("Check", "দেখুন")}</span></button></form></section>`;
  const answer = host.querySelector<HTMLElement>("#halal-answer")!;
  const field = host.querySelector<HTMLTextAreaElement>("#halal-text")!;

  const show = (html: string, focus = true) => {
    answer.innerHTML = html;
    // A picture appears once it is whole; without one the drawing stays.
    const photo = answer.querySelector("img");
    photo?.addEventListener("load", () => photo.classList.add("is-whole"));
    photo?.addEventListener("error", () => photo.remove());
    if (focus)
      answer.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    if (focus) answer.scrollIntoView({ block: "nearest" });
  };
  async function look(ean: string) {
    show(
      `<section class="card halal-result is-loading" role="status"><p>${L("Looking it up…", "খোঁজা হচ্ছে…")}</p></section>`,
      false,
    );
    try {
      const product = await fetchProduct(ean, signal);
      if (signal.aborted) return;
      show(
        product
          ? card(assessProduct(product), product)
          : message(
              "package-search",
              L("Not in the list yet", "তালিকায় এখনো নেই"),
              L(
                "Type the ingredients from the packet below.",
                "প্যাকেটের উপাদানগুলো নিচে লিখুন।",
              ),
            ),
      );
    } catch {
      if (signal.aborted) return;
      show(
        message(
          "wifi-off",
          navigator.onLine
            ? L("Could not look it up", "খোঁজা যায়নি")
            : L("No internet", "ইন্টারনেট নেই"),
          L(
            "E-numbers and ingredients can still be checked below.",
            "ই-নম্বর ও উপাদান নিচে দেখা যাবে।",
          ),
          `<button type="button" class="button secondary" data-again>${icon("refresh-cw")}<span>${L("Try again", "আবার চেষ্টা করুন")}</span></button>`,
        ),
      );
      answer
        .querySelector("[data-again]")!
        .addEventListener("click", () => void look(ean));
    }
  }
  const open = (ean: string) => {
    if (ean === code) void look(ean);
    else location.hash = `halal/${ean}`;
  };
  function check(text: string) {
    const digits = text.replace(/[\s-]/g, "");
    if (/^\d{6,}$/.test(digits)) {
      const ean = barcode(digits);
      if (ean) open(ean);
      else
        show(
          message(
            "circle-help",
            L("Check the number", "নম্বরটি আবার দেখুন"),
            L(
              "One digit of this barcode is wrong or missing.",
              "বারকোডের একটি সংখ্যা ভুল বা বাদ পড়েছে।",
            ),
          ),
        );
      return;
    }
    const item = additive(text);
    if (item && !item.reason)
      show(
        message(
          "search-check",
          `<span data-no-translate>${item.code} · ${esc(item.name)}</span>`,
          L("Nothing haram known", "হারাম কিছু জানা নেই"),
        ),
      );
    else if (/^e[\s-]*\d+\w?$/i.test(text) && !item)
      show(
        message(
          "circle-help",
          L("Unknown E-number", "অজানা ই-নম্বর"),
          L("Check the number.", "নম্বরটি আবার দেখুন।"),
        ),
      );
    else show(card(assessText(item ? item.code : text), null));
  }
  host.querySelector("#halal-form")!.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = field.value.trim();
    if (!text) return field.focus();
    field.blur();
    check(text);
  });
  field.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    field.form!.requestSubmit();
  });
  const button = host.querySelector<HTMLButtonElement>("#halal-scan");
  button?.addEventListener("click", () => {
    button.disabled = true;
    scan(signal)
      .then((ean) => {
        if (ean) open(ean);
      })
      .catch((error) => {
        const blocked =
          error instanceof CameraError && error.problem === "blocked";
        show(
          message(
            "camera-off",
            blocked
              ? L("Camera not allowed", "ক্যামেরার অনুমতি নেই")
              : L("No camera found", "ক্যামেরা পাওয়া যায়নি"),
            L(
              "Type the number under the barcode instead.",
              "বারকোডের নিচের নম্বরটি লিখুন।",
            ),
            blocked && native
              ? `<button type="button" class="button secondary" data-allow>${icon("settings")}<span>${L("Phone settings", "ফোনের সেটিংস")}</span></button>`
              : "",
          ),
        );
        answer
          .querySelector("[data-allow]")
          ?.addEventListener("click", () => ask("settings", { page: "app" }));
      })
      .finally(() => {
        button.disabled = false;
      });
  });
  if (code) void look(code);
  return () => life.abort();
}
