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
    status.textContent = !query
      ? ""
      : count
        ? L(
            `${count} ${count === 1 ? "tool" : "tools"} found`,
            `${count}টি উপকরণ পাওয়া গেছে`,
          )
        : L(
            "No tools found. Try Qur’an, Dhikr or prayer guide.",
            "কোনো উপকরণ পাওয়া যায়নি। কুরআন, যিকির বা সালাত শেখা লিখুন।",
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
