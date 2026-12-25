import { L } from "../core/language.ts";

export function settingsFormSnapshot(form: HTMLFormElement): string {
  return JSON.stringify(
    [
      ...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
        "input[name], select[name]",
      ),
    ].map((field) => [
      field.name,
      field instanceof HTMLInputElement &&
      (field.type === "checkbox" || field.type === "radio")
        ? field.checked
        : field.value,
    ]),
  );
}
export function showSettingsNavigationGuard(
  root: HTMLElement,
  discard: () => void,
): void {
  const host = root.querySelector<HTMLElement>("#unsaved-navigation");
  if (!host) return;
  host.innerHTML = `<section class="card draft-guard" role="alertdialog" aria-modal="true" aria-labelledby="draft-guard-title"><h2 id="draft-guard-title">${L("Keep your changes?", "আপনার পরিবর্তনগুলো রাখবেন?")}</h2><p>${L("You have unsaved preferences on this page. Keep editing, or discard these changes and continue.", "এই পৃষ্ঠায় কিছু পছন্দ সংরক্ষিত হয়নি। সম্পাদনা চালিয়ে যান অথবা পরিবর্তন বাতিল করে এগিয়ে যান।")}</p><div class="form-actions"><button class="button primary" type="button" id="keep-settings-editing">${L("Keep editing", "সম্পাদনা চালিয়ে যান")}</button><button class="button secondary" type="button" id="discard-settings-edits">${L("Discard changes and continue", "পরিবর্তন বাতিল করে এগিয়ে যান")}</button></div></section>`;
  const keep = host.querySelector<HTMLButtonElement>("#keep-settings-editing")!;
  const discardButton = host.querySelector<HTMLButtonElement>(
    "#discard-settings-edits",
  )!;
  const continueEditing = () => {
    host.replaceChildren();
    root
      .querySelector<HTMLElement>(
        'form[data-unsaved] input:not([type="hidden"]), form[data-unsaved] select, form[data-unsaved] button',
      )
      ?.focus();
  };
  keep.addEventListener("click", continueEditing);
  discardButton.addEventListener("click", discard);
  host
    .querySelector<HTMLElement>(".draft-guard")
    ?.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        continueEditing();
      }
      if (event.key !== "Tab") return;
      if (event.shiftKey && document.activeElement === keep) {
        event.preventDefault();
        discardButton.focus();
      } else if (!event.shiftKey && document.activeElement === discardButton) {
        event.preventDefault();
        keep.focus();
      }
    });
  keep.focus();
}
