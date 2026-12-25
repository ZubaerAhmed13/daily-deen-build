import { L } from "../core/language.ts";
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

/**
 * Asks for the camera now, and only now: nothing before this touches it. The
 * pictures are read on the phone and never kept or sent.
 */
export async function scan(signal: AbortSignal): Promise<string | null> {
  if (!navigator.mediaDevices?.getUserMedia) throw new CameraError("missing");
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 720 },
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
  if (signal.aborted) {
    stop();
    return null;
  }
  const [track] = stream.getVideoTracks();
  const able = (track.getCapabilities?.() ?? {}) as {
    torch?: boolean;
    focusMode?: string[];
  };
  const adjust = (value: object) =>
    track
      .applyConstraints({ advanced: [value as MediaTrackConstraintSet] })
      .catch(() => {});
  if (able.focusMode?.includes("continuous"))
    void adjust({ focusMode: "continuous" });

  const dialog = document.createElement("dialog");
  dialog.className = "halal-camera";
  dialog.setAttribute("aria-label", L("Scan a barcode", "বারকোড স্ক্যান"));
  dialog.innerHTML = `<video muted playsinline></video><div class="halal-aim" aria-hidden="true"></div><p>${L("Hold the barcode in the frame", "বারকোডটি ফ্রেমের মধ্যে ধরুন")}</p><div class="halal-camera-actions">${able.torch ? `<button type="button" class="button secondary" data-torch aria-pressed="false">${icon("flashlight")}<span>${L("Light", "আলো")}</span></button>` : ""}<button type="button" class="button secondary" data-close>${icon("x")}<span>${L("Close", "বন্ধ করুন")}</span></button></div>`;
  document.querySelector("#app")!.append(dialog);
  const video = dialog.querySelector("video")!;
  video.srcObject = stream;
  dialog.showModal();
  void video.play().catch(() => {});

  // The phone's Back closes the camera and leaves the page where it is.
  history.pushState(history.state, "");
  return new Promise((resolve) => {
    let over = false,
      timer = 0,
      last = "";
    const finish = (code: string | null, byBack = false) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      removeEventListener("popstate", back);
      document.removeEventListener("visibilitychange", away);
      signal.removeEventListener("abort", gone);
      stop();
      video.srcObject = null;
      dialog.close();
      dialog.remove();
      if (byBack || signal.aborted) resolve(code);
      else {
        addEventListener("popstate", () => resolve(code), { once: true });
        history.back();
      }
    };
    const back = () => finish(null, true);
    const away = () => document.hidden && finish(null);
    const gone = () => finish(null);
    addEventListener("popstate", back);
    document.addEventListener("visibilitychange", away);
    signal.addEventListener("abort", gone);
    track.addEventListener("ended", () => finish(null));
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish(null);
    });
    dialog
      .querySelector("[data-close]")!
      .addEventListener("click", () => finish(null));
    const torch = dialog.querySelector("[data-torch]");
    torch?.addEventListener("click", () => {
      const on = torch.getAttribute("aria-pressed") !== "true";
      torch.setAttribute("aria-pressed", String(on));
      void adjust({ torch: on });
    });
    void reader().then(
      (read) => {
        const look = async () => {
          if (over) return;
          const code =
            video.readyState >= 2 ? await read(video).catch(() => null) : null;
          if (over) return;
          // Seen twice, so a smudge is not taken for another product.
          if (code && code === last) {
            navigator.vibrate?.(50);
            finish(code);
            return;
          }
          if (code) last = code;
          timer = window.setTimeout(look, 90);
        };
        void look();
      },
      () => finish(null),
    );
  });
}
