import { L, getLanguage, locale } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import {
  assetFields,
  calculateZakat,
  defaultZakatState,
  hasZakatEntries,
  liabilityFields,
  money,
  readZakatDraft,
  ZAKAT_STORAGE_KEY,
} from "./calculation.ts";
import type {
  AssetId,
  LiabilityId,
  ZakatResult,
  ZakatState,
} from "./calculation.ts";
import { csvForZakat } from "./export.ts";
import { fetchPrices } from "./prices.ts";
import "./zakat.css";

type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type TextField = Exclude<
  keyof ZakatState,
  "version" | "assets" | "liabilities"
>;
const CURRENCIES: ZakatState["currency"][] = [
  "EUR",
  "USD",
  "GBP",
  "BDT",
  "SAR",
  "AED",
  "PKR",
  "INR",
  "CAD",
  "AUD",
  "MYR",
];

/* ---------- What someone can own: only the chosen parts are asked for ---------- */
interface Group {
  id: string;
  glyph: string;
  name: [string, string];
  assets: AssetId[];
}
const GROUPS: Group[] = [
  {
    id: "cash",
    glyph: "wallet",
    name: ["Cash & bank", "নগদ ও ব্যাংক"],
    assets: ["cash", "bank", "savings"],
  },
  {
    id: "metals",
    glyph: "gem",
    name: ["Gold & silver", "স্বর্ণ ও রূপা"],
    assets: [],
  },
  {
    id: "shares",
    glyph: "chart-line",
    name: ["Shares & funds", "শেয়ার ও ফান্ড"],
    assets: ["shares"],
  },
  {
    id: "crypto",
    glyph: "bitcoin",
    name: ["Crypto", "ক্রিপ্টো"],
    assets: ["crypto"],
  },
  {
    id: "owed",
    glyph: "hand-coins",
    name: ["Money owed to you", "আপনার পাওনা"],
    assets: ["receivables"],
  },
  {
    id: "business",
    glyph: "store",
    name: ["Business", "ব্যবসা"],
    assets: ["businessInventory", "businessCash", "businessReceivables"],
  },
  {
    id: "property",
    glyph: "building",
    name: ["Property to sell", "বিক্রির সম্পত্তি"],
    assets: ["tradeProperty"],
  },
  {
    id: "other",
    glyph: "layers",
    name: ["Something else", "অন্য কিছু"],
    assets: ["investments", "other"],
  },
];
const METAL_VALUES = [
  "goldManual",
  "silverManual",
  "goldGrams",
  "silverGrams",
] as const;
/** Short names and one helpful line, where a line helps. */
const FIELDS: Record<AssetId | LiabilityId, [string, string, string, string]> =
  {
    cash: ["Cash", "নগদ টাকা", "", ""],
    bank: ["Bank balance", "ব্যাংক ব্যালেন্স", "", ""],
    savings: [
      "Savings",
      "সঞ্চয়",
      "Also money put aside for Hajj or a house.",
      "হজ বা বাড়ির জন্য জমানো টাকাও।",
    ],
    shares: ["Value today", "আজকের মূল্য", "", ""],
    crypto: ["Value today", "আজকের মূল্য", "", ""],
    receivables: [
      "Loans you will get back",
      "ফেরত পাবেন এমন ঋণ",
      "Leave out what you no longer expect.",
      "যা পাওয়ার আশা নেই তা বাদ দিন।",
    ],
    businessInventory: [
      "Goods for sale",
      "বিক্রির পণ্য",
      "At today’s selling price. No tools or equipment.",
      "আজকের বিক্রয়মূল্যে। যন্ত্রপাতি নয়।",
    ],
    businessCash: ["Business cash & bank", "ব্যবসার নগদ ও ব্যাংক", "", ""],
    businessReceivables: [
      "Unpaid customer invoices",
      "ক্রেতাদের কাছে পাওনা",
      "",
      "",
    ],
    tradeProperty: [
      "Property bought to sell",
      "বিক্রির জন্য কেনা সম্পত্তি",
      "Not your home. For a rented-out flat, only the rent you still have.",
      "নিজের বাড়ি নয়। ভাড়া দেওয়া ফ্ল্যাটে শুধু হাতে থাকা ভাড়া।",
    ],
    investments: [
      "Pension or other investments",
      "পেনশন বা অন্য বিনিয়োগ",
      "Only the zakatable part.",
      "শুধু যাকাতযোগ্য অংশ।",
    ],
    other: ["Anything else", "অন্যান্য", "", ""],
    debtsDue: [
      "Debts",
      "ঋণ",
      "What is due now, not a whole mortgage. No interest.",
      "যা এখন পরিশোধযোগ্য, পুরো দীর্ঘমেয়াদি ঋণ নয়। সুদ নয়।",
    ],
    billsDue: [
      "Unpaid bills, rent and tax",
      "বকেয়া বিল, ভাড়া ও কর",
      "Not next month’s.",
      "আগামী মাসের নয়।",
    ],
    businessDue: ["Business bills & wages", "ব্যবসার বিল ও বেতন", "", ""],
  };

const group = (id: string) => GROUPS.find((item) => item.id === id)!;
const hasValues = (state: ZakatState, { id, assets }: Group) =>
  id === "metals"
    ? METAL_VALUES.some((name) => state[name].trim() !== "")
    : assets.some((asset) => state.assets[asset].trim() !== "");

const amount = (
  data: string,
  id: string,
  label: string,
  value: string,
  suffix: string,
  hint = "",
) =>
  `<label class="zk-field"><span class="zk-name">${label}</span><span class="zk-box"><input ${data}="${id}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="30" placeholder="0" aria-label="${label}" value="${esc(value)}"><i data-unit="${suffix}"></i></span>${hint ? `<small>${hint}</small>` : ""}<span class="zk-error" data-zakat-error="${id}" role="alert"></span></label>`;
const assetInput = (state: ZakatState, id: AssetId) =>
  amount(
    "data-zakat-asset",
    id,
    L(FIELDS[id][0], FIELDS[id][1]),
    state.assets[id],
    "currency",
    L(FIELDS[id][2], FIELDS[id][3]),
  );
const debtInput = (state: ZakatState, id: LiabilityId) =>
  amount(
    "data-zakat-liability",
    id,
    L(FIELDS[id][0], FIELDS[id][1]),
    state.liabilities[id],
    "currency",
    L(FIELDS[id][2], FIELDS[id][3]),
  );
const textInput = (
  state: ZakatState,
  id: TextField,
  label: string,
  suffix: string,
) => amount("data-zakat-field", id, label, state[id], suffix);
const segments = (
  state: ZakatState,
  id: TextField,
  label: string,
  choices: [string, string][],
) =>
  `<fieldset class="zk-segments"><legend>${label}</legend><div>${choices.map(([value, name]) => `<label><input type="radio" name="zakat-${id}" data-zakat-field="${id}" value="${value}"${state[id] === value ? " checked" : ""}><span>${name}</span></label>`).join("")}</div></fieldset>`;
const select = (
  state: ZakatState,
  id: TextField,
  label: string,
  choices: [string, string][],
) =>
  `<label class="zk-field"><span class="zk-name">${label}</span><select data-zakat-field="${id}" aria-label="${label}">${choices.map(([value, name]) => `<option value="${value}"${state[id] === value ? " selected" : ""}>${name}</option>`).join("")}</select></label>`;

function metal(state: ZakatState, kind: "gold" | "silver"): string {
  const gold = kind === "gold";
  const name = gold ? L("Gold", "স্বর্ণ") : L("Silver", "রূপা");
  return `<div class="zk-metal" data-metal="${kind}">${segments(
    state,
    gold ? "goldMode" : "silverMode",
    name,
    [
      ["weight", L("Weight", "ওজন")],
      ["value", L("Value", "মূল্য")],
    ],
  )}<div class="zk-row" data-metal-weight="${kind}">${textInput(state, gold ? "goldGrams" : "silverGrams", gold ? L("Gold weight", "স্বর্ণের ওজন") : L("Silver weight", "রূপার ওজন"), "weight")}${
    gold
      ? select(
          state,
          "goldKarat",
          L("Gold purity", "স্বর্ণের বিশুদ্ধতা"),
          ["24", "22", "21", "18", "14"].map((k) => [
            k,
            L(`${k}K`, `${Number(k).toLocaleString("bn-BD")} ক্যারেট`),
          ]),
        )
      : select(state, "silverPurity", L("Silver purity", "রূপার বিশুদ্ধতা"), [
          ["100", L("Pure", "খাঁটি")],
          ["92.5", L("Sterling 92.5%", "স্টার্লিং ৯২.৫%")],
          ["80", L("80%", "৮০%")],
        ])
  }</div><div data-metal-value="${kind}">${textInput(state, gold ? "goldManual" : "silverManual", gold ? L("Gold value today", "স্বর্ণের আজকের মূল্য") : L("Silver value today", "রূপার আজকের মূল্য"), "currency")}</div></div>`;
}
function groupBody(state: ZakatState, { id, assets }: Group): string {
  if (id === "metals")
    return `${segments(state, "weightUnit", L("Weigh in", "ওজনের একক"), [
      ["g", L("Grams", "গ্রাম")],
      ["bhori", L("Bhori / tola", "ভরি")],
    ])}${metal(state, "gold")}${metal(state, "silver")}<p class="zk-hint">${L("The Hanafi school counts jewellery you wear. Many other scholars don’t.", "হানাফি মতে ব্যবহারের গয়নাও ধরতে হয়। অন্য অনেক আলেমের মতে নয়।")}</p>`;
  const inputs = assets.map((asset) => assetInput(state, asset)).join("");
  return id === "shares"
    ? `${segments(state, "sharesMode", L("I hold them", "আমি রেখেছি"), [
        ["long", L("For years", "বহু বছরের জন্য")],
        ["trade", L("To trade", "কেনাবেচার জন্য")],
      ])}${inputs}<p class="zk-hint" data-shares-hint></p>`
    : inputs;
}
const chip = (item: Group, on: boolean) =>
  `<button type="button" class="zk-chip" data-zakat-group="${item.id}" aria-pressed="${on}">${icon(item.glyph)}<span>${L(...item.name)}</span></button>`;
const groupCard = (state: ZakatState, item: Group, on: boolean) =>
  `<section class="zk-group" data-group-body="${item.id}" aria-label="${L(...item.name)}"${on ? "" : " hidden"}><h3>${icon(item.glyph)}${L(...item.name)}</h3>${groupBody(state, item)}</section>`;
const step = (n: number, title: string, body: string, side = "") =>
  `<section class="card zk-step" data-step="${n}"><div class="zk-step-head"><h2><b aria-hidden="true">${n.toLocaleString(locale())}</b>${title}</h2>${side}</div>${body}</section>`;

const RECEIVERS: [string, string][] = [
  ["The poor", "ফকির"],
  ["The needy", "মিসকিন"],
  ["Those who collect zakat", "যাকাত আদায়কারী"],
  ["Hearts to be won over", "যাদের মন জয় করা উদ্দেশ্য"],
  ["Freeing captives", "দাসমুক্তি"],
  ["People in debt", "ঋণগ্রস্ত"],
  ["In Allah’s cause", "আল্লাহর পথে"],
  ["Stranded travellers", "বিপদগ্রস্ত মুসাফির"],
];

export function zakatView(
  state: ZakatState,
  warning: string | null,
  open: ReadonlySet<string>,
): string {
  return `<div class="zk">
  <p class="notice" data-zakat-storage-warning role="status"${warning ? "" : " hidden"}>${esc(warning ?? "")}</p>
  <form id="zakat-form" novalidate>
  <section class="zk-hero" aria-label="${L("Your zakat", "আপনার যাকাত")}" aria-live="polite">
    <h2 id="zakat-result-label"></h2>
    <strong id="zakat-due"></strong>
    <div class="zk-meter" id="zakat-meter" hidden><span><i></i></span><small><span id="zakat-meter-net"></span><span id="zakat-meter-nisab"></span></small></div>
    <p id="zakat-explanation"></p>
  </section>
  ${step(
    1,
    L("What do you have?", "আপনার কী কী আছে?"),
    `<div class="zk-chips" role="group" aria-label="${L("What do you have?", "আপনার কী কী আছে?")}">${GROUPS.map((item) => chip(item, open.has(item.id))).join("")}</div>${GROUPS.map((item) => groupCard(state, item, open.has(item.id))).join("")}`,
    `<label class="zk-currency"><span class="sr-only">${L("Currency", "মুদ্রা")}</span><select data-zakat-field="currency" aria-label="${L("Currency", "মুদ্রা")}">${CURRENCIES.map((code) => `<option${state.currency === code ? " selected" : ""}>${code}</option>`).join("")}</select></label>`,
  )}
  ${step(
    2,
    L("What must you pay now?", "এখন কী পরিশোধ করতে হবে?"),
    `<div class="zk-group">${debtInput(state, "debtsDue")}${debtInput(state, "billsDue")}<div data-business-debt>${debtInput(state, "businessDue")}</div></div>`,
  )}
  ${step(
    3,
    L("Nisab", "নিসাব"),
    `<div class="zk-group">${segments(
      state,
      "basis",
      L("Measure by", "যা দিয়ে মাপবেন"),
      [
        ["silver", L("Silver", "রূপা")],
        ["gold", L("Gold", "স্বর্ণ")],
      ],
    )}<p class="zk-hint">${L("Many scholars advise silver: more people in need are helped.", "অনেক আলেম রূপার পরামর্শ দেন: এতে বেশি অভাবী মানুষ উপকৃত হয়।")}</p>
    <button type="button" class="button secondary zk-price" data-zakat-price>${icon("refresh-cw")}<span>${L("Use today’s price", "আজকের দাম আনুন")}</span></button><p class="zk-hint" id="zakat-price-status" role="status"></p>
    <div class="zk-row">${textInput(state, "silverPerGram", L("Silver price per gram", "প্রতি গ্রাম রূপার দাম"), "currency")}${textInput(state, "goldPerGram", L("Gold price per gram", "প্রতি গ্রাম স্বর্ণের দাম"), "currency")}</div>
    ${segments(state, "standard", L("Nisab weight", "নিসাবের ওজন"), [
      [
        "ir",
        `<span data-standard="ir">${L("612.36 g", "৬১২.৩৬ গ্রাম")}</span>`,
      ],
      [
        "alternate",
        `<span data-standard="alternate">${L("595 g", "৫৯৫ গ্রাম")}</span>`,
      ],
    ])}</div>`,
  )}
  ${step(
    4,
    L("Has a lunar year passed?", "এক চন্দ্রবছর পূর্ণ হয়েছে?"),
    `<div class="zk-group">${segments(
      state,
      "hawl",
      L("Since you first had the nisab", "প্রথম নিসাব হওয়ার পর থেকে"),
      [
        ["yes", L("Yes", "হ্যাঁ")],
        ["no", L("Not yet", "এখনো নয়")],
        ["unknown", L("Not sure", "নিশ্চিত নই")],
      ],
    )}<label class="zk-field"><span class="zk-name">${L("My zakat day (optional)", "আমার যাকাতের দিন (ঐচ্ছিক)")}</span><input data-zakat-field="assessmentDate" type="date" value="${esc(state.assessmentDate)}"></label></div>`,
  )}
  <section class="card zk-sum" id="zakat-breakdown" hidden><h2>${L("How it adds up", "হিসাবের বিবরণ")}</h2><dl id="zakat-lines"></dl><div class="zk-actions"><button id="zakat-print" type="button" class="button secondary">${icon("printer")}<span>${L("Print or PDF", "প্রিন্ট বা PDF")}</span></button><button id="zakat-csv" type="button" class="button secondary">${icon("download")}<span>${L("Table (CSV)", "টেবিল (CSV)")}</span></button></div></section>
  <details class="card zk-more" id="zakat-fitr"><summary>${L("Zakat al-Fitr", "ফিতরা")}</summary><div class="zk-group"><div class="zk-row">${textInput(state, "fitrPeople", L("People", "কতজন"), "")}${textInput(state, "fitrPerPerson", L("Amount per person", "জনপ্রতি পরিমাণ"), "currency")}</div><p class="zk-hint">${L("Ask your mosque for this year’s amount. Give it before the Eid prayer.", "এ বছরের পরিমাণ মসজিদে জেনে নিন। ঈদের সালাতের আগে দিন।")}</p><p class="zk-fitr"><strong id="zakat-fitr-value"></strong></p></div></details>
  <details class="card zk-more"><summary>${L("Who can receive it?", "কারা যাকাত পাবেন?")}</summary><ul class="zk-list">${RECEIVERS.map(([en, bn]) => `<li>${L(en, bn)}</li>`).join("")}</ul><p class="zk-hint">${L("Usually not your own parents, children, husband or wife.", "সাধারণত নিজের পিতা-মাতা, সন্তান, স্বামী বা স্ত্রী নন।")}</p><p><a class="button secondary" href="#quran/9/60">${icon("book-open")}<span>${L("Qur’an 9:60", "কুরআন ৯:৬০")}</span></a></p></details>
  <details class="card zk-more"><summary>${L("What doesn’t count", "যা ধরা হয় না")}</summary><p>${L("Your home, car, clothes, furniture and work tools don’t count. Farm produce and livestock have their own rules, which are not worked out here.", "নিজের বাড়ি, গাড়ি, পোশাক, আসবাব ও কাজের যন্ত্রপাতি ধরা হয় না। ফসল ও গবাদিপশুর নিয়ম আলাদা, তা এখানে হিসাব করা হয় না।")}</p><p>${L("This is an estimate, not a fatwa. Ask a scholar about pensions, jewellery, large debts or missed years.", "এটি একটি আনুমানিক হিসাব, ফতোয়া নয়। পেনশন, গয়না, বড় ঋণ বা বাদ পড়া বছরের জন্য আলেমকে জিজ্ঞাসা করুন।")}</p></details>
  <div class="zk-clear"><button type="button" id="zakat-reset" class="text-button">${L("Clear everything", "সব মুছুন")}</button><span class="small" id="zakat-save-status" role="status"></span></div>
  <button type="button" class="zk-mini" hidden><span></span><strong></strong>${icon("arrow-down")}</button>
  </form></div>`;
}

function paint(
  host: HTMLElement,
  state: ZakatState,
  result: ZakatResult,
  open: ReadonlySet<string>,
  locked: boolean,
) {
  const at = <T extends HTMLElement>(selector: string) =>
    host.querySelector<T>(selector)!;
  const fmt = (cents: number) => money(cents, state.currency, getLanguage());
  const started = hasZakatEntries(state) && result.assetsCents > 0;
  const nisab = result.nisabCents;
  // Only a wrong entry stops the sum; a missing price is just the next step.
  const wrong = Object.keys(result.fieldIssues).some(
    (field) => !field.endsWith("PerGram"),
  );
  const asking = result.status === "incomplete";
  const later =
    result.status === "hawl-unknown" || result.status === "hawl-not-met";
  const label = !started
    ? L("Your zakat", "আপনার যাকাত")
    : wrong
      ? L("Check the marked field", "চিহ্নিত ঘরটি দেখুন")
      : asking
        ? L("One price is missing", "একটি দাম বাকি")
        : result.status === "below-nisab"
          ? L("No zakat due", "যাকাত ফরজ নয়")
          : result.status === "due"
            ? L("Your zakat", "আপনার যাকাত")
            : result.status === "hawl-not-met"
              ? L("Nothing due yet", "এখনো ফরজ হয়নি")
              : L("If a lunar year has passed", "এক চন্দ্রবছর পূর্ণ হলে");
  const sum =
    !started || asking
      ? "—"
      : result.status === "hawl-unknown"
        ? fmt(result.provisionalCents)
        : fmt(result.dueCents);
  at("#zakat-result-label").textContent = label;
  at("#zakat-due").textContent = sum;
  at("#zakat-explanation").textContent = !started
    ? L(
        "Choose what you have. The sum builds up as you type.",
        "আপনার যা আছে তা বেছে নিন। লেখার সঙ্গে সঙ্গে হিসাব হবে।",
      )
    : wrong
      ? ""
      : asking
        ? L(
            "Tap “Use today’s price” in step 3.",
            "৩ নম্বর ধাপে “আজকের দাম আনুন” চাপুন।",
          )
        : result.status === "below-nisab"
          ? L("What you have is below the nisab.", "আপনার সম্পদ নিসাবের কম।")
          : result.status === "hawl-not-met"
            ? L(
                `About ${fmt(result.provisionalCents)} when the year is complete.`,
                `বছর পূর্ণ হলে প্রায় ${fmt(result.provisionalCents)}।`,
              )
            : L(
                `2.5% of ${fmt(result.netCents)}`,
                `${fmt(result.netCents)}-এর ২.৫%`,
              );
  const hero = at(".zk-hero");
  hero.dataset.zakatStatus = started ? result.status : "empty";
  const meter = at("#zakat-meter");
  meter.hidden = !started || asking || nisab === null;
  if (nisab) {
    const part = Math.min(1, result.netCents / nisab);
    at("#zakat-meter i").style.width = part * 100 + "%";
    at("#zakat-meter-net").textContent = L(
      `You have ${fmt(result.netCents)}`,
      `আপনার ${fmt(result.netCents)}`,
    );
    at("#zakat-meter-nisab").textContent = L(
      `Nisab ${fmt(nisab)}`,
      `নিসাব ${fmt(nisab)}`,
    );
  }
  const mini = at(".zk-mini");
  mini.querySelector("span")!.textContent = later
    ? L("About", "প্রায়")
    : L("Your zakat", "আপনার যাকাত");
  mini.querySelector("strong")!.textContent =
    result.status === "hawl-not-met" ? fmt(result.provisionalCents) : sum;
  mini.toggleAttribute("data-ready", started && !asking);

  // The sum, line by line.
  at("#zakat-breakdown").hidden = !started;
  const lines: [string, number, string?][] = [];
  const add = (name: string, cents: number) => {
    if (cents > 0) lines.push([name, cents]);
  };
  for (const item of GROUPS)
    if (item.id === "metals") {
      add(L("Gold", "স্বর্ণ"), result.categoryCents.gold);
      add(L("Silver", "রূপা"), result.categoryCents.silver);
    } else if (item.assets.length === 1)
      add(L(...item.name), result.categoryCents[item.assets[0]]);
    else
      for (const id of item.assets)
        add(L(FIELDS[id][0], FIELDS[id][1]), result.categoryCents[id]);
  const row = (name: string, value: string, id = "", strong = false) =>
    `<div${strong ? ' class="is-total"' : ""}><dt>${name}</dt><dd${id ? ` id="${id}"` : ""}>${value}</dd></div>`;
  at("#zakat-lines").innerHTML =
    lines.map(([name, cents]) => row(name, fmt(cents))).join("") +
    row(
      L("You have", "মোট সম্পদ"),
      fmt(result.assetsCents),
      "zakat-assets",
      true,
    ) +
    row(
      L("To pay now", "এখনকার দেনা"),
      "−" + fmt(result.deductionsCents),
      "zakat-deductions",
    ) +
    row(
      L("Counts for zakat", "যাকাতযোগ্য"),
      fmt(result.netCents),
      "zakat-net",
      true,
    ) +
    row(L("Nisab", "নিসাব"), nisab === null ? "—" : fmt(nisab), "zakat-nisab") +
    row(
      L("2.5%", "২.৫%"),
      asking ? "—" : fmt(result.provisionalCents),
      "zakat-estimate",
      true,
    );

  // The form itself.
  for (const item of GROUPS) {
    const on = open.has(item.id);
    at(`[data-zakat-group="${item.id}"]`).setAttribute(
      "aria-pressed",
      String(on),
    );
    at(`[data-group-body="${item.id}"]`).hidden = !on;
  }
  at("[data-business-debt]").hidden =
    !open.has("business") && state.liabilities.businessDue.trim() === "";
  for (const kind of ["gold", "silver"] as const) {
    const weighs = state[`${kind}Mode`] === "weight";
    at(`[data-metal-weight="${kind}"]`).hidden = !weighs;
    at(`[data-metal-value="${kind}"]`).hidden = weighs;
    // A price is asked for only when the nisab or a weight needs it.
    at(`[data-zakat-field="${kind}PerGram"]`).closest<HTMLElement>(
      ".zk-field",
    )!.hidden =
      state.basis !== kind &&
      !(open.has("metals") && weighs && state[`${kind}Grams`].trim() !== "");
  }
  const weights = {
    ir: state.basis === "gold" ? 87.48 : 612.36,
    alternate: state.basis === "gold" ? 85 : 595,
  };
  for (const [id, grams] of Object.entries(weights))
    at(`[data-standard="${id}"]`).textContent = L(
      `${grams} g`,
      `${grams.toLocaleString("bn-BD")} গ্রাম`,
    );
  at("[data-shares-hint]").textContent =
    state.sharesMode === "long"
      ? L(
          "A quarter of the value is counted, as the National Zakat Foundation advises when the exact share is unknown.",
          "মূল্যের এক-চতুর্থাংশ ধরা হয়; সঠিক অংশ জানা না থাকলে ন্যাশনাল যাকাত ফাউন্ডেশনের পরামর্শ এটি।",
        )
      : L("The full value is counted.", "পুরো মূল্য ধরা হয়।");
  for (const unit of host.querySelectorAll<HTMLElement>("[data-unit]"))
    unit.textContent =
      unit.dataset.unit === "currency"
        ? state.currency
        : unit.dataset.unit === "weight"
          ? state.weightUnit === "g"
            ? L("g", "গ্রাম")
            : L("bhori", "ভরি")
          : "";
  const people = result.fitrIssues.some((issue) => issue.includes("whole"));
  for (const error of host.querySelectorAll<HTMLElement>(
    "[data-zakat-error]",
  )) {
    const id = error.dataset.zakatError!;
    const input = error
      .closest(".zk-field")!
      .querySelector<HTMLInputElement>("input")!;
    // A price nobody typed yet is a step, not a mistake.
    const bad =
      input.value.trim() !== "" &&
      (id in result.fieldIssues ||
        (id === "fitrPeople" && people) ||
        (id === "fitrPerPerson" &&
          result.fitrIssues.some((issue) => issue.startsWith("Fitr amount"))));
    error.textContent = !bad
      ? ""
      : id === "fitrPeople"
        ? L("A whole number, such as 5", "পূর্ণ সংখ্যা, যেমন 5")
        : L("Numbers only, such as 1250.50", "শুধু সংখ্যা, যেমন 1250.50");
    input.setAttribute("aria-invalid", String(bad));
  }
  at("#zakat-fitr-value").textContent = result.fitrComplete
    ? fmt(result.fitrCents)
    : "";
  for (const id of ["#zakat-print", "#zakat-csv"])
    at<HTMLButtonElement>(id).disabled = asking || locked;
}

export function mountZakat(
  host: HTMLElement,
  storage: DraftStorage,
): () => void {
  const read = readZakatDraft(storage);
  const { state } = read;
  let { locked } = read;
  const control = new AbortController();
  const { signal } = control;
  const open = new Set(
    GROUPS.filter((item) => hasValues(state, item)).map(({ id }) => id),
  );
  if (!open.size) open.add("cash");
  host.innerHTML = zakatView(state, read.warning, open);
  const form = host.querySelector<HTMLFormElement>("#zakat-form")!;
  const saved = host.querySelector<HTMLElement>("#zakat-save-status")!;
  const priceStatus = host.querySelector<HTMLElement>("#zakat-price-status")!;
  const priceButton =
    host.querySelector<HTMLButtonElement>("[data-zakat-price]")!;
  const input = (name: string) =>
    form.querySelector<HTMLInputElement>(`[data-zakat-field="${name}"]`)!;
  const day = (iso: string) =>
    new Date(iso + "T12:00:00").toLocaleDateString(locale(), {
      day: "numeric",
      month: "long",
    });
  const showPriceDay = () => {
    priceStatus.textContent = state.pricedOn
      ? L(
          `Market price of ${day(state.pricedOn)}`,
          `${day(state.pricedOn)}-এর বাজারদর`,
        )
      : "";
  };

  function update(save: boolean) {
    const result = calculateZakat(state);
    paint(host, state, result, open, locked);
    if (save && !locked)
      try {
        storage.setItem(ZAKAT_STORAGE_KEY, JSON.stringify(state));
        saved.textContent = L("Saved on this device", "এই ডিভাইসে সংরক্ষিত");
      } catch {
        saved.textContent = L(
          "Could not be saved on this device.",
          "এই ডিভাইসে সংরক্ষণ করা যায়নি।",
        );
      }
    return result;
  }
  async function price() {
    priceButton.disabled = true;
    priceStatus.textContent = L("Asking for the price…", "দাম আনা হচ্ছে…");
    const { currency } = state;
    try {
      const found = await fetchPrices(currency, signal);
      if (currency !== state.currency) return void price();
      state.goldPerGram = input("goldPerGram").value = found.gold;
      state.silverPerGram = input("silverPerGram").value = found.silver;
      state.pricedOn = found.day;
      update(true);
      showPriceDay();
    } catch {
      if (!signal.aborted)
        priceStatus.textContent = L(
          "The price could not be fetched. Try again, or type it in.",
          "দাম আনা যায়নি। আবার চেষ্টা করুন বা নিজে লিখুন।",
        );
    }
    priceButton.disabled = false;
  }
  const edit = (event: Event) => {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    const { zakatField, zakatAsset, zakatLiability } = target.dataset;
    if (assetFields.some(({ id }) => id === zakatAsset))
      state.assets[zakatAsset as AssetId] = target.value;
    else if (liabilityFields.some(({ id }) => id === zakatLiability))
      state.liabilities[zakatLiability as LiabilityId] = target.value;
    else if (zakatField && zakatField in state)
      (state as unknown as Record<string, string>)[zakatField] = target.value;
    else return;
    if (zakatField?.endsWith("PerGram")) {
      state.pricedOn = "";
      showPriceDay();
    }
    if (zakatField === "currency" && event.type === "change") {
      if (state.pricedOn) {
        // A fetched price belongs to the old currency.
        for (const name of ["goldPerGram", "silverPerGram"] as const)
          state[name] = input(name).value = "";
        state.pricedOn = "";
        void price();
      }
      update(true);
      saved.textContent = L(
        "Your amounts were not converted.",
        "আপনার পরিমাণগুলো রূপান্তর করা হয়নি।",
      );
      return;
    }
    update(true);
  };
  const toggle = (id: string) => {
    const item = group(id);
    if (!open.has(id)) {
      open.add(id);
      if (id === "metals" && !hasValues(state, item))
        for (const name of ["goldMode", "silverMode"] as const) {
          state[name] = "weight";
          form.querySelector<HTMLInputElement>(
            `[data-zakat-field="${name}"][value="weight"]`,
          )!.checked = true;
        }
      update(false);
      form
        .querySelector<HTMLElement>(
          `[data-group-body="${id}"] input[type="text"]:not([hidden] *)`,
        )
        ?.focus({ preventScroll: true });
      return;
    }
    if (hasValues(state, item)) {
      if (
        !confirm(
          L(
            `Remove what you entered under ${item.name[0]}?`,
            `“${item.name[1]}”-এর তথ্য মুছবেন?`,
          ),
        )
      )
        return;
      for (const asset of item.assets) {
        state.assets[asset] = "";
        form.querySelector<HTMLInputElement>(
          `[data-zakat-asset="${asset}"]`,
        )!.value = "";
      }
      if (id === "metals")
        for (const name of METAL_VALUES) state[name] = input(name).value = "";
    }
    open.delete(id);
    update(true);
  };
  function reset() {
    if (
      !confirm(
        L(
          "Clear all amounts? This cannot be undone.",
          "সব তথ্য মুছবেন? ফিরিয়ে আনা যাবে না।",
        ),
      )
    )
      return;
    try {
      storage.removeItem(ZAKAT_STORAGE_KEY);
    } catch {
      saved.textContent = L(
        "Could not be removed from this device.",
        "এই ডিভাইস থেকে মুছা যায়নি।",
      );
      return;
    }
    Object.assign(state, defaultZakatState());
    locked = false;
    dispose();
    again = mountZakat(host, storage);
    scrollTo({ top: 0 });
  }
  function csv() {
    const result = update(false);
    if (result.issues.length || locked) return;
    const url = URL.createObjectURL(
      new Blob([csvForZakat(state, result)], {
        type: "text/csv;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `daily-deen-zakat-${state.assessmentDate || "estimate"}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  let again: (() => void) | undefined;
  form.addEventListener("submit", (event) => event.preventDefault(), {
    signal,
  });
  form.addEventListener("input", edit, { signal });
  form.addEventListener("change", edit, { signal });
  form.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLElement>("button");
      if (!button) return;
      if (button.dataset.zakatGroup) toggle(button.dataset.zakatGroup);
      else if (button === priceButton) void price();
      else if (button.id === "zakat-reset") reset();
      else if (button.id === "zakat-print") window.print();
      else if (button.id === "zakat-csv") csv();
      else if (button.matches(".zk-mini"))
        form
          .querySelector("#zakat-breakdown")!
          .scrollIntoView({ block: "start" });
    },
    { signal },
  );
  // Once the total has scrolled away, a small bar keeps it in view.
  const mini = host.querySelector<HTMLElement>(".zk-mini")!;
  const seen = new Set<Element>();
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) seen.add(entry.target);
      else seen.delete(entry.target);
    mini.hidden = seen.size > 0;
  });
  watcher.observe(host.querySelector(".zk-hero")!);
  watcher.observe(host.querySelector("#zakat-breakdown")!);
  const dispose = () => {
    control.abort();
    watcher.disconnect();
  };
  update(false);
  showPriceDay();
  return () => {
    dispose();
    again?.();
  };
}
