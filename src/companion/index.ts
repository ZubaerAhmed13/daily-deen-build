import "./companion.css";
import { L } from "../core/language.ts";

/** The pages beyond the first library, each loaded when it is opened. */
export function mountCompanion(
  host: HTMLElement,
  path: string,
  today: string,
): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  const [view, section] = path.split("/");
  const open = async () => {
    try {
      if (view === "adhkar") {
        const { mountAdhkar } = await import("./adhkar.ts");
        if (!signal.aborted) mountAdhkar(host, section, today, signal);
      } else if (view === "goals") {
        const { mountGoals } = await import("./goals.ts");
        if (!signal.aborted) mountGoals(host, today, signal);
      } else if (view === "days") {
        const { mountDays } = await import("./days.ts");
        if (!signal.aborted) mountDays(host, section, today, signal);
      } else if (view === "ask") {
        const { mountAsk } = await import("../ask/index.ts");
        if (!signal.aborted) mountAsk(host, section, signal);
      } else if (view === "privacy") {
        const { mountPrivacy } = await import("./privacy.ts");
        if (!signal.aborted) mountPrivacy(host, signal);
      } else if (view === "references") {
        const { mountReferences } = await import("./references.ts");
        if (!signal.aborted) await mountReferences(host);
      } else {
        const { mountTodayRows } = await import("./today.ts");
        if (!signal.aborted) mountTodayRows(host, today);
      }
    } catch {
      if (!signal.aborted && view !== "today")
        host.innerHTML = `<section class="card"><p role="alert">${L("This page could not be opened. Reload and try again.", "এই পাতা খোলা যায়নি। আবার লোড করে চেষ্টা করুন।")}</p></section>`;
    }
  };
  void open();
  return () => controller.abort();
}
