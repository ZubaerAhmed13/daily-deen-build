import { L, locale } from "../core/language.ts";
import { ask, native } from "../native/bridge.ts";
import { esc } from "../ui/shared.ts";
import { additive } from "./additives.ts";
import type { Reason } from "./additives.ts";
import { ASIAN } from "./asia.ts";
import { assessProduct, assessText, isList, marked } from "./assess.ts";
import type { Finding, Product, Result, Verdict } from "./assess.ts";
import { CameraError, openCamera } from "./camera.ts";
import type { Answer, Mode, Work } from "./camera.ts";
import { icon } from "./icons.ts";
import { barcode, fetchProduct, productPage } from "./product.ts";
import { keepOwn, nameOwn, ownProduct } from "./own.ts";
import { clearRecent, keepRecent, readRecent } from "./recent.ts";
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
  unknown: ["package-search", L("Not enough data", "যথেষ্ট তথ্য নেই"), ""],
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
const face = (product: Product) =>
  `<div class="halal-product" data-no-translate><span class="halal-photo">${icon("package-search")}${product.picture ? `<img src="${esc(product.picture)}" alt="" width="96" height="96" decoding="async" referrerpolicy="no-referrer">` : ""}</span><p>${product.brand ? `<small>${esc(product.brand)}</small>` : ""}<strong>${esc(product.name || product.code)}</strong></p></div>`;
const banner = (verdict: Verdict, tag = "h2") => {
  const [glyph, title] = HEAD()[verdict];
  return `<div class="halal-verdict">${icon(glyph)}<${tag}${tag === "h2" ? ' tabindex="-1"' : ""}>${title}</${tag}></div>`;
};
/** The list from the packet, with the words that matter in colour. */
const list = (text: string, findings: Finding[], language = "") =>
  `<div class="halal-list"><h3>${L("Ingredients", "উপাদান")}</h3><p data-no-translate${language ? ` lang="${esc(language)}"` : ""}>${marked(
    text.replace(/_/g, ""),
    findings,
  )
    .map(({ text: part, level }) =>
      level ? `<mark data-level="${level}">${esc(part)}</mark>` : esc(part),
    )
    .join("")}</p></div>`;
function card(
  result: Result,
  product: Product | null,
  photographed = "",
): string {
  const hint = photographed
    ? L(
        "Compare the text with the packet.",
        "লেখাটি প্যাকেটের সঙ্গে মিলিয়ে নিন।",
      )
    : result.verdict === "unknown" && product?.ingredients
      ? L("This language is not read yet.", "এই ভাষা এখনো পড়া যায় না।")
      : HEAD()[result.verdict][2];
  const text = product?.ingredients || photographed;
  const own = !!product?.own;
  return `<section class="card halal-result" data-verdict="${result.verdict}">${
    product ? face(product) : ""
  }${banner(result.verdict)}${hint ? `<p>${hint}</p>` : ""}${lines(result.findings)}${text ? list(text, result.findings, product?.language) : ""}${
    photographed
      ? `<button type="button" class="button secondary" data-edit>${L("Correct the text", "লেখা ঠিক করুন")}</button>`
      : ""
  }${
    own && !product!.picture
      ? `<label class="halal-name"><span>${L("Name of the product", "পণ্যের নাম")}</span><input type="text" maxlength="80" autocomplete="off" value="${esc(product!.name)}" data-name></label>`
      : ""
  }${
    product && (own || !text)
      ? `<button type="button" class="button ${text ? "secondary" : "primary"}" data-photo>${icon("scan-text")}<span>${text ? L("Take the photo again", "আবার ছবি তুলুন") : L("Photo of the ingredients", "উপাদানের ছবি তুলুন")}</span></button>`
      : ""
  }${
    product && !own && !product.list
      ? `<a class="halal-source" href="${productPage(product.code)}" target="_blank" rel="noopener noreferrer">${L("Wrong or old? Open Food Facts", "ভুল বা পুরোনো? Open Food Facts")}${icon("external-link")}</a>`
      : ""
  }</section>`;
}
/** The short answer over the camera. */
const brief = (result: Result, product: Product | null): string =>
  `${product ? face(product) : ""}${banner(result.verdict, "strong")}${
    result.findings.length
      ? `<ul class="halal-chips" data-no-translate>${result.findings
          .slice(0, 3)
          .map(
            ({ level, name }) => `<li data-level="${level}">${esc(name)}</li>`,
          )
          .join(
            "",
          )}${result.findings.length > 3 ? `<li>+${(result.findings.length - 3).toLocaleString(locale())}</li>` : ""}</ul>`
      : HEAD()[result.verdict][2]
        ? `<p>${HEAD()[result.verdict][2]}</p>`
        : ""
  }`;
const short = (glyph: string, title: string, text: string) =>
  `<div class="halal-verdict">${icon(glyph)}<strong>${title}</strong></div><p>${text}</p>`;
const message = (glyph: string, title: string, text: string, extra = "") =>
  `<section class="card halal-result" data-verdict="unknown"><div class="halal-verdict">${icon(glyph)}<h2 tabindex="-1">${title}</h2></div><p>${text}</p>${extra}</section>`;

/** Older versions of the Android app cannot lend the camera. */
const cameraHere = () =>
  !native || (JSON.parse(native.info("")).version ?? 1) >= 2;

/** A packet in the corners of a viewfinder. */
const PICTURE = `<svg class="halal-art" viewBox="0 0 220 132" aria-hidden="true"><g class="halal-packet"><rect x="62" y="16" width="96" height="100" rx="12"/><path d="M62 38h96" /><circle cx="110" cy="58" r="11"/><path d="M106 58l3 3 6-6"/></g><g class="halal-bars">${[
  76, 80, 86, 91, 95, 101, 105, 111, 115, 120, 126, 130, 135, 141,
]
  .map(
    (x, i) =>
      `<rect x="${x}" y="80" width="${i % 3 ? 2 : 3.4}" height="24" rx=".6"/>`,
  )
  .join(
    "",
  )}</g><path class="halal-corners" d="M38 30V16a10 10 0 0 1 10-10h14M158 6h14a10 10 0 0 1 10 10v14M182 102v14a10 10 0 0 1-10 10h-14M62 126H48a10 10 0 0 1-10-10v-14"/><path class="halal-beam" d="M46 92h128"/></svg>`;

export function mountHalal(
  host: HTMLElement,
  wanted: string,
  scanNow = false,
): () => void {
  const life = new AbortController();
  const { signal } = life;
  const code = barcode(wanted);
  const camera = cameraHere();
  host.innerHTML = `<div id="halal-answer" aria-live="polite"></div>${
    camera
      ? `<section class="halal-hero"${code ? " data-small" : ""}>${PICTURE}<div class="halal-hero-actions"><button type="button" class="halal-scan" id="halal-scan">${icon("scan-barcode")}<span>${L("Scan a barcode", "বারকোড স্ক্যান করুন")}</span></button><button type="button" class="halal-scan is-second" id="halal-photo">${icon("scan-text")}<span>${L("Photo of the ingredients", "উপাদানের ছবি তুলুন")}</span></button></div></section>`
      : ""
  }<form id="halal-form" class="halal-ask"><label class="sr-only" for="halal-text">${L("Barcode, E-number or ingredients", "বারকোড, ই-নম্বর বা উপাদান")}</label><span class="halal-field">${icon("search")}<textarea id="halal-text" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L("Number or ingredient", "নম্বর বা উপাদান")}"></textarea></span><button class="button primary">${L("Check", "দেখুন")}</button></form><section id="halal-recent"></section>`;
  const answer = host.querySelector<HTMLElement>("#halal-answer")!;
  const field = host.querySelector<HTMLTextAreaElement>("#halal-text")!;
  const recent = host.querySelector<HTMLElement>("#halal-recent")!;

  const watchPhotos = (inside: HTMLElement) => {
    // A picture appears once it is whole; without one the drawing stays.
    for (const photo of inside.querySelectorAll("img")) {
      if (photo.complete && photo.naturalWidth) photo.classList.add("is-whole");
      photo.addEventListener("load", () => photo.classList.add("is-whole"));
      photo.addEventListener("error", () => photo.remove());
    }
  };
  function paintRecent(all = false) {
    const products = readRecent(localStorage).filter(
      (product) => product.code !== code,
    );
    recent.hidden = !products.length;
    const shown = all ? products : products.slice(0, 5);
    recent.innerHTML = `<div class="halal-recent-head"><h2>${L("Recent", "সাম্প্রতিক")}</h2><button type="button" class="button secondary compact" data-clear>${L("Clear", "মুছুন")}</button></div><nav class="halal-rows" aria-label="${L("Recent", "সাম্প্রতিক")}">${shown
      .map((product) => {
        const { verdict } = assessProduct(product);
        const [glyph, title] = HEAD()[verdict];
        return `<a href="#halal/${product.code}" data-verdict="${verdict}"><span class="halal-photo">${icon("package-search")}${product.picture ? `<img src="${esc(product.picture)}" alt="" width="52" height="52" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}</span><span><strong data-no-translate>${esc(product.name || product.code)}</strong><small>${icon(glyph)}${title}</small></span>${icon("chevron-right")}</a>`;
      })
      .join(
        "",
      )}</nav>${shown.length < products.length ? `<button type="button" class="button secondary" data-all>${L("Show all", "সব দেখুন")}</button>` : ""}`;
    watchPhotos(recent);
    recent
      .querySelector("[data-all]")
      ?.addEventListener("click", () => paintRecent(true));
    recent.querySelector("[data-clear]")!.addEventListener("click", () => {
      clearRecent(localStorage);
      paintRecent();
    });
  }
  const show = (html: string, focus = true) => {
    answer.innerHTML = html;
    watchPhotos(answer);
    host.querySelector(".halal-hero")?.toggleAttribute("data-small", true);
    if (focus)
      answer.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    if (focus) answer.scrollIntoView({ block: "nearest" });
  };
  /** From the open database, from this person's photo, or from last time. */
  async function find(ean: string): Promise<Product | null> {
    const own = ownProduct(localStorage, ean);
    try {
      const listed = await fetchProduct(ean, signal);
      const product =
        own && !listed?.ingredients
          ? { ...own, ...(listed && { ...listed, ...LIST(own) }) }
          : listed;
      if (product) {
        keepRecent(localStorage, product);
        if (!signal.aborted) paintRecent();
      }
      return product;
    } catch (error) {
      const known =
        own ?? readRecent(localStorage).find((one) => one.code === ean);
      if (known && !signal.aborted) return known;
      throw error;
    }
  }
  const LIST = ({ ingredients }: Product) => ({
    ingredients,
    language: "",
    own: true,
  });
  const NOT_YET = (): [string, string, string] => [
    "package-search",
    L("Not in the list yet", "তালিকায় এখনো নেই"),
    camera
      ? L(
          "Take one photo of the ingredients. It is remembered for this barcode.",
          "উপাদানের একটি ছবি তুলুন। এই বারকোডের জন্য তা মনে রাখা হবে।",
        )
      : L(
          "Type the ingredients from the packet below.",
          "প্যাকেটের উপাদানগুলো নিচে লিখুন।",
        ),
  ];
  const NO_ANSWER = (): [string, string, string] => [
    "wifi-off",
    navigator.onLine
      ? L("Could not look it up", "খোঁজা যায়নি")
      : L("No internet", "ইন্টারনেট নেই"),
    L(
      "E-numbers and ingredients can still be checked below.",
      "ই-নম্বর ও উপাদান নিচে দেখা যাবে।",
    ),
  ];
  async function look(ean: string) {
    show(
      `<section class="card halal-result is-loading" role="status"><div class="halal-product"><span class="halal-photo"></span><p><i></i><i></i></p></div><span class="sr-only">${L("Looking it up…", "খোঁজা হচ্ছে…")}</span></section>`,
      false,
    );
    try {
      const product = await find(ean);
      if (signal.aborted) return;
      show(
        product
          ? card(assessProduct(product), product)
          : message(
              ...NOT_YET(),
              camera
                ? `<button type="button" class="button primary" data-photo>${icon("scan-text")}<span>${L("Photo of the ingredients", "উপাদানের ছবি তুলুন")}</span></button>`
                : "",
            ),
      );
      start(answer.querySelector("[data-photo]"), "label", ean);
      const name = answer.querySelector<HTMLInputElement>("[data-name]");
      name?.addEventListener("change", () => {
        nameOwn(localStorage, ean, name.value);
        const own = ownProduct(localStorage, ean)!;
        keepRecent(localStorage, own);
        paintRecent();
        answer.querySelector(".halal-product strong")!.textContent =
          own.name || ean;
      });
    } catch {
      if (signal.aborted) return;
      show(
        message(
          ...NO_ANSWER(),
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
  const work: Work = {
    async code(ean, tell) {
      tell({
        tone: "",
        html: `<div class="is-loading"><div class="halal-product"><span class="halal-photo"></span><p><i></i><i></i></p></div></div><span class="sr-only">${L("Looking it up…", "খোঁজা হচ্ছে…")}</span>`,
      });
      try {
        const product = await find(ean);
        const result = product && assessProduct(product);
        tell(
          product && result
            ? {
                tone: result.verdict,
                html: brief(result, product),
                details: () => open(ean),
                ...(!product.ingredients &&
                  !product.tags.length && { photo: ean }),
              }
            : { tone: "unknown", html: short(...NOT_YET()), photo: ean },
        );
      } catch {
        const [glyph, title] = NO_ANSWER();
        tell({
          tone: "unknown",
          html: short(glyph, title, NOT_YET()[2]),
          photo: ean,
        });
      }
    },
    async label(picture, progress, ean): Promise<Answer> {
      const unclear = {
        tone: "unknown",
        html: short(
          "scan-text",
          L("Could not read it well", "ঠিকমতো পড়া যায়নি"),
          L(
            "Hold it flat, close and in good light.",
            "সমান করে, কাছে ও ভালো আলোতে ধরুন।",
          ),
        ),
      };
      try {
        const { readLabel } = await import("./label.ts");
        // A reader that was stopped, as when memory runs short, starts anew once.
        const { text, sure, weakest } = await readLabel(
          picture,
          progress,
        ).catch((error: unknown) => {
          console.warn("Label reader:", String(error));
          return readLabel(picture, progress);
        });
        const result = assessText(text);
        const words =
          text.match(ASIAN.test(text) ? /\p{L}{2,}/gu : /\p{L}{4,}/gu)
            ?.length ?? 0;
        const found = result.findings.some(({ level }) => level !== "note");
        // A poor photo may hide a word, so it never says that all is well.
        if (
          words < 3 ||
          sure < (found ? 0.75 : 0.92) ||
          (!found && weakest < 0.85)
        )
          return unclear;
        // Nor does a photo of the wrong side of the packet.
        if (result.verdict === "clear" && !isList(text))
          return {
            tone: "unknown",
            html: short(
              "scan-text",
              L("No ingredient list seen", "উপাদানের তালিকা দেখা যায়নি"),
              L(
                "Include the word Zutaten or Ingredients.",
                "Zutaten বা Ingredients শব্দটিও ছবিতে রাখুন।",
              ),
            ),
          };
        if (ean) {
          const known = await fetchProduct(ean, signal).catch(() => null);
          const product = keepOwn(localStorage, ean, text, known);
          keepRecent(localStorage, product);
          if (!signal.aborted) paintRecent();
          return {
            tone: assessProduct(product).verdict,
            html: brief(assessProduct(product), product),
            details: () => (ean === code ? undefined : open(ean)),
          };
        }
        return {
          tone: result.verdict,
          html: brief(result, null),
          details: () => {
            show(card(result, null, text));
            answer
              .querySelector("[data-edit]")!
              .addEventListener("click", () => {
                field.value = text;
                grow();
                field.focus();
              });
          },
        };
      } catch {
        return navigator.onLine
          ? unclear
          : {
              tone: "unknown",
              html: short(
                "wifi-off",
                L("No internet", "ইন্টারনেট নেই"),
                L(
                  "The first photo needs internet once.",
                  "প্রথম ছবির জন্য একবার ইন্টারনেট লাগে।",
                ),
              ),
            };
      }
    },
  };
  const grow = () => {
    field.style.height = "auto";
    field.style.height = `${Math.min(field.scrollHeight, 200)}px`;
  };
  field.addEventListener("input", grow);
  const start = (button: HTMLButtonElement | null, mode: Mode, ean = "") =>
    button?.addEventListener("click", () => {
      button.disabled = true;
      openCamera(signal, mode, work, ean)
        .then(() => {
          // The page behind shows what the photo has told.
          if (ean && ean === code && ownProduct(localStorage, ean))
            void look(ean);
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
  start(host.querySelector<HTMLButtonElement>("#halal-scan"), "barcode");
  start(host.querySelector<HTMLButtonElement>("#halal-photo"), "label");
  paintRecent();
  if (code) void look(code);
  if (scanNow) host.querySelector<HTMLElement>("#halal-scan")?.click();
  return () => life.abort();
}
