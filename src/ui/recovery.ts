import {
  exportBackup,
  parseBackup,
  restoreBackup,
  unreadableKeys,
} from "../core/storage-recovery.ts";
import { downloadFile } from "../planner/download.ts";
import { esc, icon } from "./shared.ts";
import { L } from "../core/language.ts";

const FILE = "daily-deen-backup.json";
/**
 * There is no account, so a small file carries someone's data to a new phone.
 * Two buttons, and one more only if something stored here cannot be read.
 */
export function recoveryPanel() {
  return `<section class="card spaced settings-backup-card" id="backup-panel">
    <p>${L("There is no account here. One small file takes your settings, saved items, goals and history to another phone.", "এখানে কোনো অ্যাকাউন্ট নেই। একটি ছোট ফাইলে আপনার সেটিংস, সংরক্ষিত বিষয়, লক্ষ্য ও হিসাব অন্য ফোনে নেওয়া যায়।")}</p>
    <div class="move-steps">
      <div><h3>${L("On this phone", "এই ফোনে")}</h3><button type="button" class="button primary" id="backup-save">${icon("share-2")}<span>${L("Save my data", "আমার তথ্য সংরক্ষণ")}</span></button></div>
      <div><h3>${L("On the new phone", "নতুন ফোনে")}</h3><button type="button" class="button secondary" id="backup-open">${icon("download")}<span>${L("Bring it back", "ফিরিয়ে আনুন")}</span></button><input type="file" id="backup-file" accept=".json,application/json" hidden aria-label="${L("Saved data file", "সংরক্ষিত তথ্যের ফাইল")}"></div>
    </div>
    <div id="backup-recovery"></div>
    <p id="backup-status" role="status" class="small"></p></section>`;
}

export function mountRecovery(host: HTMLElement): () => void {
  const control = new AbortController();
  const { signal } = control;
  const status = host.querySelector<HTMLElement>("#backup-status")!;
  const input = host.querySelector<HTMLInputElement>("#backup-file")!;
  const list = host.querySelector<HTMLElement>("#backup-recovery")!;
  const say = (text: string) => (status.textContent = text);
  const explain = (error: unknown) =>
    say(
      error instanceof SyntaxError || !(error instanceof Error)
        ? L(
            "This file could not be read. Choose the file you saved with Daily Deen.",
            "ফাইলটি পড়া যায়নি। ডেইলি দ্বীন দিয়ে সংরক্ষণ করা ফাইল বেছে নিন।",
          )
        : error.message,
    );
  async function save() {
    try {
      const text = exportBackup(localStorage);
      const file = new File([text], FILE, { type: "application/json" });
      let shared = false;
      if (navigator.canShare?.({ files: [file] }))
        try {
          await navigator.share({ files: [file] });
          shared = true;
        } catch (error) {
          if ((error as Error).name === "AbortError") return;
        }
      if (!shared) downloadFile(text, FILE, "application/json;charset=utf-8");
      say(
        L(
          "Saved. Open this page on the new phone and choose the file.",
          "সংরক্ষিত। নতুন ফোনে এই পাতা খুলে ফাইলটি বেছে নিন।",
        ),
      );
    } catch (error) {
      explain(error);
    }
  }
  async function bring(file: File) {
    if (file.size > 4_500_000) {
      explain(null);
      return;
    }
    try {
      const saved = parseBackup(await file.text());
      if (signal.aborted) return;
      if (
        !confirm(
          L(
            `Use the data saved on ${saved.createdAt.slice(0, 10)}? It replaces what is on this phone.`,
            `${saved.createdAt.slice(0, 10)} তারিখের তথ্য ব্যবহার করবেন? এই ফোনের তথ্য বদলে যাবে।`,
          ),
        )
      )
        return;
      restoreBackup(localStorage, saved);
      location.reload();
    } catch (error) {
      if (!signal.aborted) explain(error);
    }
  }
  host
    .querySelector("#backup-save")!
    .addEventListener("click", () => void save(), { signal });
  host
    .querySelector("#backup-open")!
    .addEventListener("click", () => input.click(), { signal });
  input.addEventListener(
    "change",
    () => {
      const file = input.files?.[0];
      input.value = "";
      if (file) void bring(file);
    },
    { signal },
  );
  list.addEventListener(
    "click",
    (event) => {
      if (!(event.target as Element).closest("[data-reset]")) return;
      if (
        !confirm(
          L(
            "Delete the damaged part on this phone? Save your data first if you want to keep a copy.",
            "এই ফোনের নষ্ট অংশটি মুছবেন? কপি রাখতে চাইলে আগে তথ্য সংরক্ষণ করুন।",
          ),
        )
      )
        return;
      try {
        for (const key of unreadableKeys(localStorage))
          localStorage.removeItem(key);
        location.reload();
      } catch (error) {
        explain(error);
      }
    },
    { signal },
  );
  try {
    const bad = unreadableKeys(localStorage);
    if (bad.length)
      list.innerHTML = `<div class="notice"><p>${L("Part of your saved data is damaged and is not used:", "আপনার সংরক্ষিত তথ্যের একটি অংশ নষ্ট, তাই ব্যবহার হচ্ছে না:")} <span data-no-translate>${esc(bad.map((key) => key.split(".")[1]).join(", "))}</span></p><button type="button" class="button secondary" data-reset>${L("Delete the damaged part", "নষ্ট অংশ মুছুন")}</button></div>`;
  } catch {
    say(
      L(
        "This browser does not allow saving.",
        "এই ব্রাউজারে সংরক্ষণ করা যাচ্ছে না।",
      ),
    );
  }
  return () => control.abort();
}
