/** Private, client-side Zakat estimates. No network prices, transfers or scholar rulings. */
import { westernDigits } from "../library/corpus.ts";
export const ZAKAT_STORAGE_KEY = "islamic-companion.zakat.v1";
export const assetFields = [
  {
    id: "cash",
    en: "Cash on hand",
    bn: "হাতে নগদ অর্থ",
  },
  {
    id: "bank",
    en: "Bank and current accounts",
    bn: "ব্যাংক হিসাব",
  },
  {
    id: "savings",
    en: "Savings, including Hajj funds",
    bn: "সঞ্চয় ও হজের জন্য জমানো অর্থ",
  },
  {
    id: "investments",
    en: "Investments and shares",
    bn: "বিনিয়োগ ও শেয়ার",
  },
  {
    id: "shares",
    en: "Shares and funds",
    bn: "শেয়ার ও ফান্ড",
  },
  {
    id: "crypto",
    en: "Cryptocurrency",
    bn: "ক্রিপ্টোকারেন্সি",
  },
  {
    id: "receivables",
    en: "Repayable loans owed to you",
    bn: "অন্যের কাছে পাওনা ঋণ",
  },
  {
    id: "businessInventory",
    en: "Business goods held for sale",
    bn: "বিক্রয়ের জন্য ব্যবসার পণ্য",
  },
  {
    id: "businessCash",
    en: "Business cash and bank balances",
    bn: "ব্যবসার নগদ ও ব্যাংক ব্যালেন্স",
  },
  {
    id: "businessReceivables",
    en: "Business invoices collectible",
    bn: "ব্যবসার পাওনা",
  },
  {
    id: "tradeProperty",
    en: "Property bought for resale",
    bn: "বিক্রয়ের উদ্দেশ্যে কেনা সম্পত্তি",
  },
  {
    id: "other",
    en: "Other zakatable wealth",
    bn: "অন্যান্য যাকাতযোগ্য সম্পদ",
  },
] as const;
export const liabilityFields = [
  {
    id: "debtsDue",
    en: "Personal debts currently due",
    bn: "এখন পরিশোধযোগ্য ব্যক্তিগত ঋণ",
  },
  {
    id: "billsDue",
    en: "Bills, taxes and rent due now",
    bn: "বর্তমানে পরিশোধযোগ্য বিল, কর ও ভাড়া",
  },
  {
    id: "businessDue",
    en: "Business payables due",
    bn: "এখন পরিশোধযোগ্য ব্যবসায়িক দেনা",
  },
] as const;

export type AssetId = (typeof assetFields)[number]["id"];
export type LiabilityId = (typeof liabilityFields)[number]["id"];
export type ZakatState = {
  version: 1;
  currency:
    | "EUR"
    | "USD"
    | "GBP"
    | "BDT"
    | "SAR"
    | "AED"
    | "PKR"
    | "INR"
    | "CAD"
    | "AUD"
    | "MYR";
  basis: "silver" | "gold";
  standard: "ir" | "alternate";
  hawl: "yes" | "no" | "unknown";
  assessmentDate: string;
  goldMode: "value" | "weight";
  silverMode: "value" | "weight";
  goldManual: string;
  silverManual: string;
  goldGrams: string;
  silverGrams: string;
  goldKarat: "24" | "22" | "21" | "18" | "14";
  silverPurity: "100" | "92.5" | "80";
  goldPerGram: string;
  silverPerGram: string;
  /** The day a fetched price belongs to; empty when typed by hand. */
  pricedOn: string;
  /** Jewellers in Bangladesh, India and Pakistan weigh in bhori (tola). */
  weightUnit: "g" | "bhori";
  /** Held for years, only part of a share's value is zakatable. */
  sharesMode: "trade" | "long";
  assets: Record<AssetId, string>;
  liabilities: Record<LiabilityId, string>;
  fitrPeople: string;
  fitrPerPerson: string;
};

export function defaultZakatState(): ZakatState {
  return {
    version: 1,
    currency: "EUR",
    basis: "silver",
    standard: "ir",
    hawl: "unknown",
    assessmentDate: "",
    goldMode: "value",
    silverMode: "value",
    goldManual: "",
    silverManual: "",
    goldGrams: "",
    silverGrams: "",
    goldKarat: "24",
    silverPurity: "100",
    goldPerGram: "",
    silverPerGram: "",
    pricedOn: "",
    weightUnit: "g",
    sharesMode: "long",
    assets: Object.fromEntries(
      assetFields.map((field) => [field.id, ""]),
    ) as Record<AssetId, string>,
    liabilities: Object.fromEntries(
      liabilityFields.map((field) => [field.id, ""]),
    ) as Record<LiabilityId, string>,
    fitrPeople: "",
    fitrPerPerson: "",
  };
}

function allowed<T extends string>(
  value: unknown,
  choices: readonly T[],
  fallback: T,
): T {
  return typeof value === "string" && choices.includes(value as T)
    ? (value as T)
    : fallback;
}
export function normalizeZakatState(candidate: unknown): ZakatState {
  if (
    !candidate ||
    typeof candidate !== "object" ||
    (candidate as { version?: unknown }).version !== 1
  )
    throw Error("The saved Zakat draft is unsupported or unreadable.");
  const raw = candidate as Record<string, unknown>;
  const def = defaultZakatState();
  const text = (value: unknown) =>
    typeof value === "string" ? value.slice(0, 50) : "";
  const entries = (input: unknown, fields: readonly { id: string }[]) => {
    const source =
      input && typeof input === "object"
        ? (input as Record<string, unknown>)
        : {};
    return Object.fromEntries(
      fields.map((field) => [field.id, text(source[field.id])]),
    );
  };
  return {
    ...def,
    currency: allowed(
      raw.currency,
      [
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
      ],
      def.currency,
    ),
    basis: allowed(raw.basis, ["silver", "gold"], def.basis),
    standard: allowed(raw.standard, ["ir", "alternate"], def.standard),
    hawl: allowed(raw.hawl, ["yes", "no", "unknown"], def.hawl),
    assessmentDate: /^\d{4}-\d{2}-\d{2}$/.test(text(raw.assessmentDate))
      ? text(raw.assessmentDate)
      : "",
    goldMode: allowed(raw.goldMode, ["value", "weight"], def.goldMode),
    silverMode: allowed(raw.silverMode, ["value", "weight"], def.silverMode),
    goldManual: text(raw.goldManual),
    silverManual: text(raw.silverManual),
    goldGrams: text(raw.goldGrams),
    silverGrams: text(raw.silverGrams),
    goldKarat: allowed(
      raw.goldKarat,
      ["24", "22", "21", "18", "14"],
      def.goldKarat,
    ),
    silverPurity: allowed(
      raw.silverPurity,
      ["100", "92.5", "80"],
      def.silverPurity,
    ),
    goldPerGram: text(raw.goldPerGram),
    silverPerGram: text(raw.silverPerGram),
    pricedOn: /^\d{4}-\d{2}-\d{2}$/.test(text(raw.pricedOn))
      ? text(raw.pricedOn)
      : "",
    weightUnit: allowed(raw.weightUnit, ["g", "bhori"], def.weightUnit),
    sharesMode: allowed(raw.sharesMode, ["trade", "long"], def.sharesMode),
    assets: entries(raw.assets, assetFields) as Record<AssetId, string>,
    liabilities: entries(raw.liabilities, liabilityFields) as Record<
      LiabilityId,
      string
    >,
    fitrPeople: text(raw.fitrPeople),
    fitrPerPerson: text(raw.fitrPerPerson),
  };
}
export function readZakatDraft(storage: Pick<Storage, "getItem">): {
  state: ZakatState;
  warning: string | null;
  locked: boolean;
} {
  try {
    const raw = storage.getItem(ZAKAT_STORAGE_KEY);
    if (raw === null)
      return { state: defaultZakatState(), warning: null, locked: false };
    return {
      state: normalizeZakatState(JSON.parse(raw)),
      warning: null,
      locked: false,
    };
  } catch {
    return {
      state: defaultZakatState(),
      warning:
        "A saved draft could not be read. It was not overwritten. Export or remove the original storage value before starting again.",
      locked: true,
    };
  }
}
export type AmountResult = { amount: number; error: string | null };

/** No locale guessing: comma or dot is a decimal separator, not a grouping separator. */
function decimal(value: string, label: string, places: number): AmountResult {
  const input = westernDigits(value.trim());
  if (!input) return { amount: 0, error: null };
  const normalized = input.replace(",", ".");
  if (!new RegExp("^\\d+(?:\\.\\d{1," + places + "})?$").test(normalized))
    return {
      amount: 0,
      error:
        label +
        ": enter a non-negative value with up to " +
        places +
        " decimal places.",
    };
  const amount = Number(normalized);
  if (!Number.isFinite(amount) || amount > 1e11)
    return { amount: 0, error: label + ": value is too large." };
  return { amount, error: null };
}
/** Currency values are stored and summed as minor units to avoid floating-point pennies. */
export function amountInCents(
  value: string,
  label: string,
  places = 2,
): AmountResult {
  const parsed = decimal(value, label, places);
  return { amount: Math.round(parsed.amount * 100), error: parsed.error };
}

/** One bhori or tola: 7.5 of gold and 52.5 of silver are the nisab. */
export const BHORI_GRAMS = 11.664;
/** NZF: 25% of the value when a company's own figures are not at hand. */
export const LONG_SHARES_PART = 0.25;

export type ZakatResult = {
  assetsCents: number;
  deductionsCents: number;
  netCents: number;
  nisabCents: number | null;
  nisabGrams: number;
  provisionalCents: number;
  dueCents: number;
  fitrCents: number;
  fitrComplete: boolean;
  categoryCents: Record<string, number>;
  issues: string[];
  /** The same messages by the field they belong to. */
  fieldIssues: Record<string, string>;
  fitrIssues: string[];
  status:
    | "incomplete"
    | "below-nisab"
    | "hawl-not-met"
    | "hawl-unknown"
    | "due";
};

/** True once the person has typed any amount, weight or metal price. */
export function hasZakatEntries(state: ZakatState): boolean {
  return [
    state.goldManual,
    state.silverManual,
    state.goldGrams,
    state.silverGrams,
    state.goldPerGram,
    state.silverPerGram,
    ...Object.values(state.assets),
    ...Object.values(state.liabilities),
  ].some((value) => value.trim() !== "");
}

export function calculateZakat(state: ZakatState): ZakatResult {
  const issues: string[] = [];
  const fieldIssues: Record<string, string> = {};
  const report = (field: string, message: string) => {
    issues.push(message);
    fieldIssues[field] ??= message;
  };
  const fitrIssues: string[] = [];
  const categoryCents: Record<string, number> = {};
  const parseMoney = (value: string, label: string, field: string): number => {
    const parsed = amountInCents(value, label);
    if (parsed.error) report(field, parsed.error);
    return parsed.amount;
  };
  const parsePrecise = (
    value: string,
    label: string,
    places: number,
    field: string,
  ): number => {
    const parsed = decimal(value, label, places);
    if (parsed.error) report(field, parsed.error);
    return parsed.amount;
  };

  const goldRate = parsePrecise(
    state.goldPerGram,
    "Gold price per gram",
    4,
    "goldPerGram",
  );
  const silverRate = parsePrecise(
    state.silverPerGram,
    "Silver price per gram",
    4,
    "silverPerGram",
  );
  const unit = state.weightUnit === "bhori" ? BHORI_GRAMS : 1;
  const weightGold =
    state.goldMode === "weight"
      ? parsePrecise(state.goldGrams, "Gold weight", 3, "goldGrams") * unit
      : 0;
  const weightSilver =
    state.silverMode === "weight"
      ? parsePrecise(state.silverGrams, "Silver weight", 3, "silverGrams") *
        unit
      : 0;
  if (weightGold > 0 && goldRate <= 0)
    report(
      "goldPerGram",
      "Enter the current gold price per gram to value your gold.",
    );
  if (weightSilver > 0 && silverRate <= 0)
    report(
      "silverPerGram",
      "Enter the current silver price per gram to value your silver.",
    );

  categoryCents.gold =
    state.goldMode === "value"
      ? parseMoney(state.goldManual, "Gold market value", "goldManual")
      : Math.round(
          weightGold * (Number(state.goldKarat) / 24) * goldRate * 100,
        );
  categoryCents.silver =
    state.silverMode === "value"
      ? parseMoney(state.silverManual, "Silver market value", "silverManual")
      : Math.round(
          weightSilver * (Number(state.silverPurity) / 100) * silverRate * 100,
        );
  for (const field of assetFields)
    categoryCents[field.id] = parseMoney(
      state.assets[field.id],
      field.en,
      field.id,
    );
  if (state.sharesMode === "long")
    categoryCents.shares = Math.round(categoryCents.shares * LONG_SHARES_PART);

  const assetsCents = Math.round(
    categoryCents.gold +
      categoryCents.silver +
      assetFields.reduce((total, field) => total + categoryCents[field.id], 0),
  );
  for (const field of liabilityFields)
    categoryCents[field.id] = parseMoney(
      state.liabilities[field.id],
      field.en,
      field.id,
    );
  const deductionsCents = liabilityFields.reduce(
    (total, field) => total + categoryCents[field.id],
    0,
  );
  const netCents = Math.max(0, assetsCents - deductionsCents);

  const nisabGrams =
    state.basis === "gold"
      ? state.standard === "ir"
        ? 87.48
        : 85
      : state.standard === "ir"
        ? 612.36
        : 595;
  const chosenRate = state.basis === "gold" ? goldRate : silverRate;
  const nisabCents =
    chosenRate > 0 ? Math.round(nisabGrams * chosenRate * 100) : null;
  if (nisabCents === null)
    report(
      state.basis + "PerGram",
      "Enter the current " +
        state.basis +
        " price per gram in " +
        state.currency +
        " to calculate nisab.",
    );
  const estimate = Math.round(netCents * 0.025);
  const eligible =
    nisabCents !== null && netCents > 0 && netCents >= nisabCents;
  const status: ZakatResult["status"] =
    issues.length > 0
      ? "incomplete"
      : !eligible
        ? "below-nisab"
        : state.hawl === "no"
          ? "hawl-not-met"
          : state.hawl === "unknown"
            ? "hawl-unknown"
            : "due";

  const persons =
    state.fitrPeople.trim() === ""
      ? 0
      : Number(westernDigits(state.fitrPeople));
  if (!Number.isInteger(persons) || persons < 0 || persons > 100000)
    fitrIssues.push("Enter a whole number of people (up to 100,000).");
  const fitrRate = amountInCents(state.fitrPerPerson, "Fitr amount per person");
  if (fitrRate.error) fitrIssues.push(fitrRate.error);
  if (persons > 0 && fitrRate.amount === 0 && !fitrRate.error)
    fitrIssues.push("Enter the locally confirmed Fitr amount per person.");
  if (fitrRate.amount > 0 && persons === 0)
    fitrIssues.push("Enter the number of people covered.");
  const fitrComplete =
    fitrIssues.length === 0 && persons > 0 && fitrRate.amount > 0;

  return {
    assetsCents,
    deductionsCents,
    netCents,
    nisabCents,
    nisabGrams,
    provisionalCents: status === "incomplete" ? 0 : estimate,
    dueCents: status === "due" ? estimate : 0,
    fitrCents: fitrComplete ? persons * fitrRate.amount : 0,
    fitrComplete,
    categoryCents,
    issues,
    fieldIssues,
    fitrIssues,
    status,
  };
}

export function money(
  cents: number,
  currency: ZakatState["currency"],
  language = "en",
): string {
  return new Intl.NumberFormat(language === "bn" ? "bn-BD" : "en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
