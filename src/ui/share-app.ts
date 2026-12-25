import { L } from "../core/language.ts";
import { icon } from "./shared.ts";
import { answerOn } from "../library/share-verse.ts";

/** The address that public/app-qr.svg holds. Both change together. */
export const APP_ADDRESS = "https://islamic-companion-beta.vercel.app/";

const panel = () =>
  `<section class="card share-app">
    <img src="./app-qr.svg" width="260" height="260" alt="${L("QR code that opens Daily Deen", "ডেইলি দ্বীন খোলার কিউআর কোড")}">
    <p>${L("Scan with a phone camera", "ফোনের ক্যামেরা দিয়ে স্ক্যান করুন")}</p>
    <p class="share-app-link" data-no-translate>${APP_ADDRESS.replace(/^https:\/\/|\/$/g, "")}</p>
    <div class="share-app-actions">
      <button type="button" class="button primary" data-app-share>${icon("share-2")}<span>${L("Share link", "লিংক শেয়ার")}</span></button>
      <button type="button" class="button secondary" data-app-copy>${icon("copy")}<span>${L("Copy link", "লিংক কপি")}</span></button>
    </div>
  </section>`;

export function mountShareApp(host: HTMLElement): () => void {
  host.innerHTML = panel();
  const share = host.querySelector<HTMLElement>("[data-app-share]")!;
  const copy = host.querySelector<HTMLElement>("[data-app-copy]")!;
  // Without a share sheet, copying is all there is.
  share.hidden = !navigator.share;
  share.addEventListener("click", () => {
    void navigator
      .share({ title: "Daily Deen", url: APP_ADDRESS })
      .catch((error: Error) => {
        if (error.name !== "AbortError")
          answerOn(share, L("Could not share", "শেয়ার করা যায়নি"));
      });
  });
  copy.addEventListener("click", () => {
    void navigator.clipboard.writeText(APP_ADDRESS).then(
      () => answerOn(copy, L("Copied", "কপি হয়েছে")),
      () => answerOn(copy, L("Could not copy", "কপি করা যায়নি")),
    );
  });
  return () => {};
}
