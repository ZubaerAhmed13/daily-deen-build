import { L, locale } from "../core/language.ts";
import { icon } from "./icons.ts";
import { barcode } from "./product.ts";

interface Detector {
  detect(source: CanvasImageSource): Promise<{ rawValue: string }[]>;
}
type DetectorClass = {
  new (options: { formats: string[] }): Detector;
  getSupportedFormats(): Promise<string[]>;
};
type Read = (video: HTMLVideoElement) => Promise<string | null>;

/** The phone's own reader where there is one; otherwise one in the page. */
async function reader(): Promise<Read> {
  const Detector = (globalThis as { BarcodeDetector?: DetectorClass })
    .BarcodeDetector;
  const wanted = ["ean_13", "ean_8", "upc_a"];
  const known: string[] =
    (await Detector?.getSupportedFormats().catch(() => null)) ?? [];
  if (Detector && known.includes("ean_13")) {
    const detector = new Detector({
      formats: wanted.filter((format) => known.includes(format)),
    });
    let broken = 0;
    let spare: Promise<Read> | null = null;
    return async (video) => {
      if (spare) return (await spare)(video);
      try {
        for (const { rawValue } of await detector.detect(video)) {
          const code = barcode(rawValue);
          if (code) return code;
        }
      } catch {
        // Some phones list the reader but cannot start it.
        if (++broken > 4)
          spare = import("./decoder.ts").then((m) => m.reader());
      }
      return null;
    };
  }
  return (await import("./decoder.ts")).reader();
}

export type CameraProblem = "blocked" | "missing";
export class CameraError extends Error {
  problem: CameraProblem;
  constructor(problem: CameraProblem) {
    super(problem);
    this.problem = problem;
  }
}

export type Mode = "barcode" | "label";
/** What the sheet over the camera shows, and where “Details” leads. */
export interface Answer {
  html: string;
  tone: string;
  details?: () => void;
  /** The barcode whose ingredients a photo can now tell. */
  photo?: string;
}
export interface Work {
  /** Called at once with a card to wait behind, then with the answer. */
  code(ean: string, show: (answer: Answer) => void): Promise<void>;
  label(
    picture: HTMLCanvasElement,
    progress: (done: number, loading: boolean) => void,
    /** The barcode it belongs to, if one was scanned just before. */
    code: string,
  ): Promise<Answer>;
}

/** The framed part with a margin, so no word at its edge is cut in two. */
function framed(video: HTMLVideoElement, frame: Element): HTMLCanvasElement {
  const box = video.getBoundingClientRect();
  const aim = frame.getBoundingClientRect();
  const { videoWidth, videoHeight } = video;
  const scale = Math.max(box.width / videoWidth, box.height / videoHeight);
  const across = (x: number) =>
    (x - box.left - (box.width - videoWidth * scale) / 2) / scale;
  const down = (y: number) =>
    (y - box.top - (box.height - videoHeight * scale) / 2) / scale;
  const [more, extra] = [aim.width * 0.08, aim.height * 0.05];
  const left = Math.max(0, across(aim.left - more));
  const top = Math.max(0, down(aim.top - extra));
  const width = Math.min(videoWidth, across(aim.right + more)) - left;
  const height = Math.min(videoHeight, down(aim.bottom + extra)) - top;
  const canvas = document.createElement("canvas");
  canvas.width = Math.min(2400, Math.max(1200, Math.round(width)));
  canvas.height = Math.round((canvas.width * height) / width);
  canvas
    .getContext("2d", { willReadFrequently: true })!
    .drawImage(
      video,
      left,
      top,
      width,
      height,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  return canvas;
}

/**
 * Asks for the camera now, and only now: nothing before this touches it. The
 * pictures are read on the phone and never kept or sent.
 */
export async function openCamera(
  signal: AbortSignal,
  first: Mode,
  work: Work,
  packet = "",
): Promise<void> {
  if (!navigator.mediaDevices?.getUserMedia) throw new CameraError("missing");
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1080 },
      },
    });
  } catch (error) {
    const { name } = error as DOMException;
    throw new CameraError(
      name === "NotAllowedError" || name === "SecurityError"
        ? "blocked"
        : "missing",
    );
  }
  const stop = () => stream.getTracks().forEach((track) => track.stop());
  if (signal.aborted) return stop();
  const [track] = stream.getVideoTracks();
  const able = (track.getCapabilities?.() ?? {}) as {
    torch?: boolean;
    focusMode?: string[];
  };
  // Small print needs the sharpest picture the phone can give; barcodes are
  // found faster in a smaller one. Each call replaces the one before it.
  const wish = { sharp: false, torch: false };
  const adjust = (change: Partial<typeof wish>) => {
    Object.assign(wish, change);
    const extra = {
      ...(able.focusMode?.includes("continuous") && {
        focusMode: "continuous",
      }),
      ...(able.torch && { torch: wish.torch }),
    };
    return track
      .applyConstraints({
        width: { ideal: wish.sharp ? 3840 : 1920 },
        height: { ideal: wish.sharp ? 2160 : 1080 },
        ...(Object.keys(extra).length && {
          advanced: [extra as MediaTrackConstraintSet],
        }),
      })
      .catch(() => {});
  };

  const dialog = document.createElement("dialog");
  dialog.className = "halal-camera";
  dialog.setAttribute("aria-label", L("Scanner", "স্ক্যানার"));
  const round = (name: string, glyph: string, label: string, more = "") =>
    `<button type="button" class="halal-round" data-${name} aria-label="${label}"${more}>${icon(glyph)}</button>`;
  dialog.innerHTML = `<video muted playsinline></video>
    <div class="halal-aim" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></div>
    <p class="halal-tip" role="status"></p>
    <div class="halal-top">${round("close", "x", L("Close", "বন্ধ করুন"))}${able.torch ? round("torch", "flashlight", L("Light", "আলো"), ' aria-pressed="false"') : ""}</div>
    <div class="halal-bottom"><button type="button" class="halal-shutter" data-shutter aria-label="${L("Read the ingredients", "উপাদান পড়ুন")}"><span></span></button>
    <div class="halal-modes" role="group" aria-label="${L("What to scan", "কী স্ক্যান করবেন")}"><button type="button" data-mode="barcode">${icon("scan-barcode")}<span>${L("Barcode", "বারকোড")}</span></button><button type="button" data-mode="label">${icon("scan-text")}<span>${L("Ingredients", "উপাদান")}</span></button></div></div>
    <section class="halal-sheet" aria-live="polite" hidden><div data-answer></div><div class="halal-sheet-actions"><button type="button" class="button secondary" data-next></button><button type="button" class="button primary" data-details>${L("Details", "বিস্তারিত")}${icon("chevron-right")}</button><button type="button" class="button primary" data-photo>${icon("scan-text")}${L("Ingredients", "উপাদান")}</button></div></section>`;
  document.querySelector("#app")!.append(dialog);
  const part = <T extends HTMLElement>(selector: string) =>
    dialog.querySelector<T>(selector)!;
  const video = part<HTMLVideoElement>("video");
  const aim = part(".halal-aim");
  const tip = part(".halal-tip");
  const sheet = part(".halal-sheet");
  const next = part("[data-next]");
  const details = part("[data-details]");
  const photo = part("[data-photo]");
  video.srcObject = stream;
  dialog.showModal();
  void video.play().catch(() => {});

  // The phone's Back closes the camera and leaves the page where it is.
  history.pushState(history.state, "");
  return new Promise((resolve) => {
    let over = false,
      timer = 0,
      mode = first,
      /** Counts every new start, so a late answer finds nobody waiting. */
      turn = 0,
      last = "",
      /** The packet whose ingredients are to be photographed. */
      about = packet,
      /** The code just answered; it may still be in front of the camera. */
      done = "",
      rested = 0,
      read: Read | null = null,
      then: (() => void) | undefined;
    const finish = (after?: () => void, byBack = false) => {
      if (over) return;
      over = true;
      turn++;
      clearTimeout(timer);
      removeEventListener("popstate", back);
      document.removeEventListener("visibilitychange", away);
      signal.removeEventListener("abort", gone);
      stop();
      video.srcObject = null;
      dialog.close();
      dialog.remove();
      const end = () => {
        after?.();
        resolve();
      };
      if (byBack || signal.aborted) end();
      else {
        addEventListener("popstate", end, { once: true });
        history.back();
      }
    };
    const back = () => finish(undefined, true);
    const away = () => document.hidden && finish();
    const gone = () => finish();
    addEventListener("popstate", back);
    document.addEventListener("visibilitychange", away);
    signal.addEventListener("abort", gone);
    track.addEventListener("ended", () => finish());
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish();
    });

    const say = (text: string) => {
      if (tip.textContent !== text) tip.textContent = text;
    };
    /** Back to aiming, for the first packet or the next one. */
    const aimAgain = () => {
      turn++;
      last = "";
      rested = performance.now();
      dialog.dataset.state = "aim";
      dialog.dataset.mode = mode;
      dialog.style.removeProperty("--done");
      if (video.paused) void video.play().catch(() => {});
      dialog.querySelector(".halal-still")?.remove();
      delete dialog.dataset.tone;
      sheet.hidden = true;
      then = undefined;
      dialog
        .querySelectorAll("[data-mode]")
        .forEach((button) =>
          button.setAttribute(
            "aria-pressed",
            String(button.getAttribute("data-mode") === mode),
          ),
        );
      say(
        mode === "barcode"
          ? L("Point at the barcode", "বারকোডের দিকে ধরুন")
          : L(
              "Fill the frame with the ingredients",
              "উপাদানের লেখায় ফ্রেম ভরুন",
            ),
      );
      void adjust({ sharp: mode === "label" });
      void import("./label.ts")
        .then(({ prepare, wake }) => (mode === "label" ? prepare() : wake()))
        .catch(() => {});
      clearTimeout(timer);
      if (mode === "barcode") void look();
    };
    const show = (answer: Answer) => {
      dialog.dataset.state = "answer";
      dialog.dataset.tone = answer.tone;
      part("[data-answer]").innerHTML = answer.html;
      const image = sheet.querySelector("img");
      image?.addEventListener("load", () => image.classList.add("is-whole"));
      image?.addEventListener("error", () => image.remove());
      next.innerHTML =
        mode === "barcode"
          ? `${icon("scan-barcode")}${L("Scan next", "আরেকটি")}`
          : `${icon("camera")}${L("Take again", "আবার তুলুন")}`;
      then = answer.details;
      details.hidden = !then || !!answer.photo;
      photo.hidden = !answer.photo;
      if (mode === "barcode") about = answer.photo ?? "";
      sheet.hidden = false;
      say("");
      next.focus({ preventScroll: true });
    };
    async function look() {
      const own = turn;
      try {
        read ??= await reader();
      } catch {
        return finish();
      }
      if (own !== turn) return;
      const code =
        video.readyState >= 2 ? await read(video).catch(() => null) : null;
      if (own !== turn) return;
      if (code && code === done && performance.now() - rested < 2500) {
        // Time to take the last packet away.
      } else if (code && code === last) {
        // Seen twice, so a smudge is not taken for another product.
        navigator.vibrate?.(50);
        done = code;
        dialog.dataset.state = "found";
        await work.code(code, (answer) => {
          if (own === turn) show(answer);
        });
        return;
      } else if (code) last = code;
      timer = window.setTimeout(look, 90);
    }
    async function shoot() {
      if (dialog.dataset.state !== "aim" || video.readyState < 2) return;
      const own = ++turn;
      const picture = framed(video, aim);
      // The moment stays in view; a paused video turns black on some phones.
      const still = document.createElement("canvas");
      still.className = "halal-still";
      still.width = video.videoWidth;
      still.height = video.videoHeight;
      still.getContext("2d")!.drawImage(video, 0, 0);
      video.after(still);
      // A running camera takes much of the power that reading needs.
      video.pause();
      navigator.vibrate?.(30);
      dialog.dataset.state = "reading";
      say(L("Reading…", "পড়া হচ্ছে…"));
      const answer = await work.label(
        picture,
        (part, loading) => {
          if (own !== turn) return;
          const share = part.toLocaleString(locale(), { style: "percent" });
          dialog.style.setProperty("--done", String(part));
          say(
            loading
              ? L(
                  `First time only: getting ready ${share}`,
                  `শুধু প্রথমবার: প্রস্তুত হচ্ছে ${share}`,
                )
              : L("Reading…", "পড়া হচ্ছে…"),
          );
        },
        about,
      );
      if (over) return;
      if (own !== turn) return;
      show(answer);
    }
    part("[data-close]").addEventListener("click", () => finish());
    part("[data-shutter]").addEventListener("click", () => void shoot());
    next.addEventListener("click", () => aimAgain());
    details.addEventListener("click", () => finish(then));
    photo.addEventListener("click", () => {
      mode = "label";
      aimAgain();
    });
    for (const button of dialog.querySelectorAll<HTMLElement>("[data-mode]"))
      button.addEventListener("click", () => {
        mode = button.dataset.mode as Mode;
        about = "";
        aimAgain();
      });
    const torch = dialog.querySelector("[data-torch]");
    torch?.addEventListener("click", () => {
      const on = torch.getAttribute("aria-pressed") !== "true";
      torch.setAttribute("aria-pressed", String(on));
      void adjust({ torch: on });
    });
    aimAgain();
  });
}
