import type { ZakatResult, ZakatState } from "./calculation.ts";

/** The calculation as a table for a spreadsheet. */
export function csvForZakat(state: ZakatState, result: ZakatResult) {
  const quote = (value: string) => '"' + value.replace(/"/g, '""') + '"';
  const rows = [
    ["Daily Deen Zakat estimate", state.currency],
    ["Assessment date", state.assessmentDate || ""],
    ["Nisab basis", state.basis],
    ["Nisab grams", String(result.nisabGrams)],
    ["Hawl confirmed", state.hawl],
    ["Category", "Value (" + state.currency + ")"],
  ];
  for (const [id, value] of Object.entries(result.categoryCents))
    rows.push([id, (value / 100).toFixed(2)]);
  rows.push(
    ["Total assets", (result.assetsCents / 100).toFixed(2)],
    ["Deductible liabilities", (result.deductionsCents / 100).toFixed(2)],
    ["Net wealth", (result.netCents / 100).toFixed(2)],
    [
      "Nisab",
      result.nisabCents === null ? "" : (result.nisabCents / 100).toFixed(2),
    ],
    ["Wealth Zakat due", (result.dueCents / 100).toFixed(2)],
    ["2.5% planning estimate", (result.provisionalCents / 100).toFixed(2)],
    [
      "Zakat al-Fitr estimate (separate)",
      result.fitrComplete
        ? (result.fitrCents / 100).toFixed(2)
        : "Not calculated",
    ],
    [
      "Guidance",
      "Not a binding scholarly ruling. Confirm with a qualified scholar.",
    ],
  );
  return "\ufeff" + rows.map((row) => row.map(quote).join(",")).join("\r\n");
}
