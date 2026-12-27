import { native } from "./native/bridge.ts";
import { L, locale } from "./core/language.ts";
import { subscribeOfflineProgress } from "./offline/progress.ts";
import type { OfflineProgress } from "./offline/progress.ts";
interface InstallPrompt extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}
let installPrompt: InstallPrompt | null = null,
  registration: ServiceWorkerRegistration | null = null,
  ready = false,
  installed = matchMedia("(display-mode: standalone)").matches,
  updating = false,
  failed = false;
let unavailable = false;
let progress: OfflineProgress | null = null;
let progressWorker: ServiceWorker | null = null;
let closeProgress = () => {};
const verifiedWorkers = new WeakMap<ServiceWorker, boolean>();
let readinessWorker: ServiceWorker | null = null;
let closeReadiness = () => {};
let needsRefresh = false;
function hasPendingChanges(): boolean {
  return Boolean(
    document.querySelector(
      "#preferences[data-unsaved],#mosque-form[data-unsaved],#ramadan-policy[data-unsaved],#calendar-form[data-unsaved],#reminders-form[data-unsaved]",
    ),
  );
}
function hasPlayingAudio(): boolean {
  return Array.from(document.querySelectorAll("audio")).some(
    (element) => !element.paused,
  );
}
function progressLabel() {
  if (!progress) return "";
  if (progress.phase === "checking")
    return L(
      "Checking files for offline use…",
      "অফলাইনে ব্যবহারের ফাইল যাচাই হচ্ছে…",
    );
  if (progress.phase === "saving")
    return L("Saving files on this device…", "এই ডিভাইসে ফাইল সংরক্ষণ হচ্ছে…");
  if (progress.phase === "failed")
    return ready
      ? L(
          "The new offline copy could not finish. Your previous offline copy is still available. Reconnect and reload to try again.",
          "নতুন অফলাইন কপি সম্পূর্ণ হয়নি। আগের অফলাইন কপি ব্যবহার করতে পারবেন। ইন্টারনেট সংযোগ দিয়ে রিলোড করে আবার চেষ্টা করুন।",
        )
      : L(
          "Offline setup could not finish. Reconnect and reload to try again.",
          "অফলাইন প্রস্তুতি সম্পূর্ণ হয়নি। ইন্টারনেট সংযোগ দিয়ে রিলোড করে আবার চেষ্টা করুন।",
        );
  return L(
    "Offline files checked and saved.",
    "অফলাইন ফাইল যাচাই ও সংরক্ষণ সম্পূর্ণ হয়েছে।",
  );
}
function paintProgress() {
  const holder = document.querySelector<HTMLElement>("#offline-progress");
  if (!holder) return;
  const phase = progress?.phase ?? "idle";
  if (holder.dataset.phase !== phase) {
    holder.dataset.phase = phase;
    holder.innerHTML =
      '<p class="small" data-offline-stage role="status"></p>' +
      (phase === "checking" || phase === "saving"
        ? '<progress class="offline-progress-meter"></progress><p class="small" data-offline-count aria-hidden="true"></p>'
        : "");
  }
  const label = holder.querySelector<HTMLElement>("[data-offline-stage]")!;
  if (label.textContent !== progressLabel())
    label.textContent = progressLabel();
  const meter = holder.querySelector<HTMLProgressElement>("progress");
  if (meter && progress) {
    meter.max = progress.total;
    meter.value = progress.completed;
    meter.setAttribute("aria-label", progressLabel());
    holder.querySelector("[data-offline-count]")!.textContent = L(
      `${new Intl.NumberFormat(locale()).format(progress.completed)} of ${new Intl.NumberFormat(locale()).format(progress.total)} files`,
      `${new Intl.NumberFormat(locale()).format(progress.total)}টি ফাইলের মধ্যে ${new Intl.NumberFormat(locale()).format(progress.completed)}টি`,
    );
  }
}
function panelHtml() {
  return `<section class="card offline-panel"><p class="offline-state">${ready ? L("Offline ready — prayer tools and reading are saved on this device.", "অফলাইন প্রস্তুত — সালাতের উপকরণ ও পাঠ এই ডিভাইসে সংরক্ষিত আছে।") : failed ? L("Offline setup could not finish. Reconnect and reload to try again.", "অফলাইন প্রস্তুতি সম্পূর্ণ হয়নি। ইন্টারনেট সংযোগ দিয়ে রিলোড করে আবার চেষ্টা করুন।") : unavailable ? L("Offline setup is not available in this session. Use the secure published app in a supported browser.", "এই সেশনে অফলাইন প্রস্তুতি পাওয়া যাচ্ছে না। সমর্থিত ব্রাউজারে নিরাপদ প্রকাশিত অ্যাপ ব্যবহার করুন।") : L("Preparing offline use. Keep this page open until setup completes.", "অফলাইনে ব্যবহারের প্রস্তুতি হচ্ছে। সম্পূর্ণ হওয়া পর্যন্ত এই পৃষ্ঠা খোলা রাখুন।")}</p><div id="offline-progress"></div>${native ? "" : installPrompt && !installed ? `<button id="install-app" class="button primary">${L("Install Daily Deen", "ডেইলি দ্বীন ইনস্টল করুন")}</button>` : `<p class="install-help">${installed ? L("Installation reported. Open the app from your home screen.", "ইনস্টল হয়েছে। হোমস্ক্রিন থেকে অ্যাপ খুলুন।") : L("To install: use your browser’s Install app option. On iPhone or iPad, use Share → Add to Home Screen.", "ইনস্টল করতে ব্রাউজারের Install app ব্যবহার করুন। iPhone বা iPad-এ Share → Add to Home Screen বেছে নিন।")}</p>`}</section>`;
}
function refreshReadiness() {
  ready =
    !!registration?.active && verifiedWorkers.get(registration.active) === true;
}
function paintReadiness() {
  const state = document.querySelector(".offline-state");
  if (state) {
    const panel = document.createElement("div");
    panel.innerHTML = panelHtml();
    state.textContent = panel.querySelector(".offline-state")!.textContent;
  }
  paintProgress();
}
function verifyActive(force = false) {
  const worker = registration?.active;
  refreshReadiness();
  if (
    !worker ||
    (!force && (worker === readinessWorker || worker === progressWorker))
  )
    return;
  closeReadiness();
  readinessWorker = worker;
  closeReadiness = subscribeOfflineProgress(worker, (snapshot) => {
    if (registration?.active !== worker) return;
    if (snapshot.phase === "ready" || snapshot.phase === "failed") {
      verifiedWorkers.set(worker, snapshot.phase === "ready");
      if (worker === progressWorker) {
        progress = snapshot;
        failed = snapshot.phase === "failed";
      }
      refreshReadiness();
      paintReadiness();
    }
  });
}
function followProgress(worker: ServiceWorker | null) {
  if (!worker || progressWorker === worker) return;
  closeProgress();
  progressWorker = worker;
  progress = null;
  closeProgress = subscribeOfflineProgress(worker, (snapshot) => {
    if (progressWorker !== worker) return;
    progress = snapshot;
    if (snapshot.phase === "ready" || snapshot.phase === "failed") {
      verifiedWorkers.set(worker, snapshot.phase === "ready");
      failed = snapshot.phase === "failed";
      refreshReadiness();
    }
    // Counts never replace installation/update controls or steal their focus.
    paintReadiness();
  });
  paintProgress();
}
function paint() {
  const panel = document.querySelector("#pwa-panel");
  if (panel) {
    panel.innerHTML = panelHtml();
    paintProgress();
    panel.querySelector("#install-app")?.addEventListener("click", async () => {
      const prompt = installPrompt;
      if (!prompt) return;
      installPrompt = null;
      try {
        await prompt.prompt();
        const result = await prompt.userChoice;
        installed = result.outcome === "accepted" || installed;
      } catch {
        /* Manual installation remains available. */
      }
      paint();
    });
  }
  const banner = document.querySelector<HTMLElement>("#pwa-update");
  if (banner) {
    banner.hidden = !registration?.waiting && !needsRefresh;
    banner.innerHTML =
      registration?.waiting || needsRefresh
        ? '<p>A new version is ready.</p><button class="button secondary" id="apply-app-update">Update app</button>'
        : "";
    banner.querySelector("#apply-app-update")?.addEventListener("click", () => {
      if (!registration?.waiting && !needsRefresh) return;
      if (hasPendingChanges() || hasPlayingAudio()) {
        const message = banner.querySelector("p");
        if (message)
          message.textContent =
            "Save or discard unfinished forms and pause audio before updating. Your information and current listening session have not changed.";
        return;
      }
      apply();
    });
  }
}
const waiting = () => !!registration?.waiting || needsRefresh;
function apply() {
  updating = true;
  if (registration?.waiting)
    registration.waiting.postMessage({ type: "APPLY_UPDATE" });
  else location.reload();
}

let looked = 0;
/** Asks for a newer release; an app left open would never hear of one. */
async function look(): Promise<boolean> {
  if (!registration || !navigator.onLine) return false;
  looked = Date.now();
  return registration.update().then(
    () => true,
    () => false,
  );
}
/** Settled once a release that is being fetched is ready, or could not be. */
const fetched = () =>
  new Promise<void>((resolve) => {
    const worker = registration?.installing;
    if (!worker) return resolve();
    const settle = () => {
      if (worker.state === "installing") return;
      worker.removeEventListener("statechange", settle);
      resolve();
    };
    worker.addEventListener("statechange", settle);
  });

let away = 0;
/** A file chooser also hides the page, and must find it unchanged. */
let choosing = false;
/** An update takes over while the app is out of sight, never in use. */
function whileAway() {
  clearTimeout(away);
  if (!document.hidden) {
    choosing = false;
    if (Date.now() - looked > 60_000) void look();
    return;
  }
  away = window.setTimeout(() => {
    if (
      document.hidden &&
      waiting() &&
      !choosing &&
      !hasPendingChanges() &&
      !hasPlayingAudio() &&
      !document.querySelector("dialog[open]")
    )
      apply();
  }, 5000);
}

function mountCheck() {
  const button = document.querySelector<HTMLButtonElement>("#check-update");
  const status = document.querySelector<HTMLElement>("#check-update-status");
  if (!button || !status) return;
  const say = (text: string) => (status.textContent = text);
  button.addEventListener("click", async () => {
    button.disabled = true;
    say(L("Looking…", "দেখা হচ্ছে…"));
    const asked = await look();
    if (registration?.installing) say(L("Getting the update…", "আপডেট নামছে…"));
    await fetched();
    button.disabled = false;
    if (waiting()) {
      if (!hasPendingChanges() && !hasPlayingAudio()) return apply();
      return say(
        L("Pause the audio, then try again.", "অডিও থামিয়ে আবার চেষ্টা করুন।"),
      );
    }
    say(
      asked && !failed
        ? L("You have the newest version.", "আপনার কাছে সর্বশেষ সংস্করণ আছে।")
        : L("Could not check. Try again.", "দেখা যায়নি। আবার চেষ্টা করুন।"),
    );
  });
}
export function mountPwa() {
  verifyActive(true);
  paint();
  mountCheck();
}
export function startPwa() {
  const dirty = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    target
      .closest(
        "#preferences,#mosque-form,#ramadan-policy,#calendar-form,#reminders-form",
      )
      ?.setAttribute("data-unsaved", "true");
  };
  document.addEventListener("input", dirty, true);
  document.addEventListener("change", dirty, true);
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event as InstallPrompt;
    paint();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    installPrompt = null;
    paint();
  });
  window.addEventListener("online", paint);
  window.addEventListener("offline", paint);
  if (
    !import.meta.env.PROD ||
    !("serviceWorker" in navigator) ||
    !window.isSecureContext
  ) {
    unavailable = true;
    paint();
    return;
  }
  document.addEventListener("visibilitychange", whileAway);
  document.addEventListener(
    "click",
    ({ target }) => {
      if (target instanceof HTMLInputElement && target.type === "file")
        choosing = true;
    },
    true,
  );
  window.addEventListener("online", () => void look());
  setInterval(() => {
    if (!document.hidden) void look();
  }, 36e5);
  let lastController = navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const controller = navigator.serviceWorker.controller;
    if (lastController && controller && lastController !== controller)
      needsRefresh = true;
    lastController = controller;
    if (updating) {
      location.reload();
      return;
    }
    verifyActive();
    paint();
  });
  navigator.serviceWorker
    .register(new URL("sw.js", document.baseURI).href, {
      scope: "./",
      updateViaCache: "none",
    })
    .then((reg) => {
      registration = reg;
      looked = Date.now();
      const watch = () => {
        const worker = reg.installing;
        if (worker) {
          failed = false;
          followProgress(worker);
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed") {
              refreshReadiness();
              paint();
            }
            if (worker.state === "redundant" && progressWorker === worker) {
              closeProgress();
              failed = true;
              progress = {
                type: "OFFLINE_PROGRESS",
                version: 1,
                release: "unavailable",
                phase: "failed",
                completed: 0,
                total: 1,
              };
              paint();
            }
          });
        }
      };
      reg.addEventListener("updatefound", watch);
      watch();
      followProgress(reg.installing ?? reg.waiting ?? reg.active);
      verifyActive();
      paint();
      navigator.serviceWorker.ready.then(() => {
        verifyActive();
        paint();
      });
    })
    .catch(() => {
      failed = true;
      paint();
    });
}
