import { L } from "../core/language.ts";
import {
  downloadOfflineAudio,
  listOfflineAudio,
  removeOfflineAudio,
} from "./offline-media.ts";

export function mountOfflineAudio(host: HTMLElement): () => void {
  const download = host.querySelector<HTMLButtonElement>(
    "[data-download-surah]",
  );
  const remove = host.querySelector<HTMLButtonElement>("[data-remove-surah]");
  const status = host.querySelector<HTMLElement>("[data-offline-media-status]");
  if (!download || !remove || !status) return () => undefined;
  const chapter = Number(download.dataset.downloadSurah);
  const controller = new AbortController();
  let saved = false;
  let busy = false;
  let disposed = false;
  const paint = () => {
    download.hidden = saved;
    remove.hidden = !saved;
    download.disabled = busy;
    remove.disabled = busy;
  };
  const check = async () => {
    try {
      saved = (await listOfflineAudio()).has(`alafasy:${chapter}`);
      if (disposed) return;
      status.textContent = saved
        ? L(
            "Alafasy recording saved on this device. Select Alafasy in the recitation player to play it offline.",
            "এই ডিভাইসে আলাফাসির তিলাওয়াত সংরক্ষিত। অফলাইনে শুনতে প্লেয়ারে আলাফাসি বেছে নিন।",
          )
        : L(
            "Optional: download Alafasy for offline listening. Audio takes storage space and is not included in JSON backups.",
            "ঐচ্ছিক: অফলাইনে শুনতে আলাফাসি ডাউনলোড করুন। এতে ডিভাইসের জায়গা লাগে; JSON ব্যাকআপে অডিও থাকে না।",
          );
      paint();
    } catch {
      if (!disposed)
        status.textContent = L(
          "Audio storage is unavailable in this browser.",
          "এই ব্রাউজারে অডিও সংরক্ষণ করা যায় না।",
        );
    }
  };
  download.addEventListener(
    "click",
    async () => {
      if (busy) return;
      busy = true;
      status.textContent = L(
        "Downloading this recording… Keep this page open.",
        "তিলাওয়াত ডাউনলোড হচ্ছে… পৃষ্ঠা খোলা রাখুন।",
      );
      paint();
      try {
        const size = await downloadOfflineAudio(
          chapter,
          "alafasy",
          controller.signal,
        );
        if (disposed) return;
        saved = true;
        status.textContent = L(
          `Saved ${Math.round(size / 1048576)} MB for offline listening.`,
          `অফলাইনে শোনার জন্য ${Math.round(size / 1048576)} MB সংরক্ষিত হয়েছে।`,
        );
      } catch (error) {
        if (!disposed)
          status.textContent =
            L("Download failed: ", "ডাউনলোড ব্যর্থ: ") +
            (error as Error).message;
      } finally {
        busy = false;
        if (!disposed) paint();
      }
    },
    { signal: controller.signal },
  );
  remove.addEventListener(
    "click",
    async () => {
      if (busy) return;
      busy = true;
      paint();
      try {
        await removeOfflineAudio(chapter, "alafasy");
        if (disposed) return;
        saved = false;
        status.textContent = L(
          "Offline audio removed from this device. Qur’an text and saved progress are unchanged.",
          "ডিভাইস থেকে অফলাইন অডিও মুছে ফেলা হয়েছে। কুরআনের লেখা ও সংরক্ষিত অগ্রগতি অপরিবর্তিত।",
        );
      } catch (error) {
        if (!disposed) status.textContent = (error as Error).message;
      } finally {
        busy = false;
        if (!disposed) paint();
      }
    },
    { signal: controller.signal },
  );
  void check();
  return () => {
    disposed = true;
    controller.abort();
  };
}
