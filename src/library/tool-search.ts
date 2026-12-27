import {
  categoryGrid,
  libraryHubCategories,
  searchCategories,
} from "./categories.ts";
import { L } from "../core/language.ts";
export function mountToolSearch(host: HTMLElement): () => void {
  const input = host.querySelector<HTMLInputElement>("#tool-search")!,
    clear = host.querySelector<HTMLButtonElement>("#tool-search-clear")!,
    results = host.querySelector<HTMLElement>("#tool-results")!,
    status = host.querySelector<HTMLElement>("#tool-search-status")!;
  const filter = () => {
    const query = input.value.trim(),
      count = searchCategories(query).length;
    clear.hidden = !query;
    results.innerHTML = query ? categoryGrid(query) : libraryHubCategories();
    // The same guides as on the Ask page, loaded once somebody searches.
    if (query.length > 2)
      void import("../ask/index.ts")
        .then(({ answers }) => {
          if (input.value.trim() !== query || !results.isConnected) return;
          const { html, found } = answers(query);
          results.insertAdjacentHTML("beforeend", html);
          if (found && !count)
            status.textContent = L(`${found} answers`, `${found}টি উত্তর`);
        })
        .catch(() => {});
    status.textContent = !query
      ? ""
      : count
        ? L(
            `${count} ${count === 1 ? "tool" : "tools"} found`,
            `${count}টি উপকরণ পাওয়া গেছে`,
          )
        : L(
            "No tools found. Try other words.",
            "কিছু পাওয়া যায়নি। অন্য শব্দে লিখুন।",
          );
  };
  const reset = () => {
    input.value = "";
    filter();
    input.focus();
  };
  input.addEventListener("input", filter);
  clear.addEventListener("click", reset);
  return () => {
    input.removeEventListener("input", filter);
    clear.removeEventListener("click", reset);
  };
}
