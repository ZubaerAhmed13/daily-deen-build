import { L } from "../core/language.ts";
import { keepFile, native } from "../native/bridge.ts";
import { icon } from "./shared.ts";
import { answerOn } from "../library/share-verse.ts";

/** The address that public/app-qr.svg holds. Both change together. */
export const APP_ADDRESS = "https://islamic-companion-beta.vercel.app/";
/** The signed Android app beside the pages; its version is told with it. */
const APK = "app/Daily-Deen.apk";
const APK_VERSION = "1.3";
const APK_NAME = "Daily-Deen.apk";

const actions = (what: string, primary: string) =>
  `<div class="share-app-actions">${primary}
      <button type="button" class="button ${primary ? "secondary" : "primary"}" data-app-share="${what}">${icon("share-2")}<span>${L("Share link", "লিংক শেয়ার")}</span></button>
      <button type="button" class="button secondary" data-app-copy="${what}">${icon("copy")}<span>${L("Copy link", "লিংক কপি")}</span></button>
    </div>`;
const panel = () => `<section class="card share-app">
    <h2>${L("Website", "ওয়েবসাইট")}</h2>
    <img src="./app-qr.svg" width="220" height="220" alt="${L("QR code that opens Daily Deen", "ডেইলি দ্বীন খোলার কিউআর কোড")}">
    <p>${L("Scan with a phone camera", "ফোনের ক্যামেরা দিয়ে স্ক্যান করুন")}</p>
    <p class="share-app-link" data-no-translate>${APP_ADDRESS.replace(/^https:\/\/|\/$/g, "")}</p>
    ${actions("", "")}
  </section>
  <section class="card share-app share-apk">
    <div class="share-apk-head"><img src="./icon.svg" width="60" height="60" alt=""><div><h2>${L("Android app", "অ্যান্ড্রয়েড অ্যাপ")}</h2><p>${L(`Version ${APK_VERSION} · with adhan and widgets`, `সংস্করণ ${APK_VERSION.replace(/\d/g, (n) => "০১২৩৪৫৬৭৮৯"[Number(n)])} · আযান ও উইজেটসহ`)}</p></div></div>
    ${actions(APK, `<a class="button primary" href="./${APK}" download="${APK_NAME}">${icon("download")}<span>${L("Download", "ডাউনলোড")}</span></a>`)}
  </section>`;

export function mountShareApp(host: HTMLElement): () => void {
  host.innerHTML = panel();
  for (const share of host.querySelectorAll<HTMLElement>("[data-app-share]")) {
    // Without a share sheet, copying is all there is.
    share.hidden = !navigator.share;
    share.addEventListener("click", () => {
      void navigator
        .share({
          title: "Daily Deen",
          url: APP_ADDRESS + share.dataset.appShare,
        })
        .catch((error: Error) => {
          if (error.name !== "AbortError")
            answerOn(share, L("Could not share", "শেয়ার করা যায়নি"));
        });
    });
  }
  // Inside the Android app the phone asks where to keep the file.
  if (native) {
    const get = host.querySelector<HTMLAnchorElement>("a[download]")!;
    get.addEventListener("click", (event) => {
      event.preventDefault();
      void fetch(get.href)
        .then((response) => {
          if (!response.ok) throw Error("No app file");
          return response.blob();
        })
        .then((file) =>
          keepFile(
            new Blob([file], {
              type: "application/vnd.android.package-archive",
            }),
            APK_NAME,
          ),
        )
        .catch(() =>
          answerOn(get, L("Could not download", "ডাউনলোড করা যায়নি")),
        );
    });
  }
  for (const copy of host.querySelectorAll<HTMLElement>("[data-app-copy]"))
    copy.addEventListener("click", () => {
      void navigator.clipboard
        .writeText(APP_ADDRESS + copy.dataset.appCopy)
        .then(
          () => answerOn(copy, L("Copied", "কপি হয়েছে")),
          () => answerOn(copy, L("Could not copy", "কপি করা যায়নি")),
        );
    });
  return () => {};
}
