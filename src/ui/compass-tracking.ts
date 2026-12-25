import type { Settings } from "../core/types.ts";
import { L, locale } from "../core/language.ts";
import {
  isLevelEnough,
  isQiblaAligned,
  readHeading,
  resolveHeading,
  normalizeAngle,
  middleHeading,
  followFactor,
  turnAngle,
  magneticDeclination,
  screenRotation,
} from "../core/compass.ts";
import type { HeadingReading, OrientationInput } from "../core/compass.ts";
import { qiblaBearing } from "../core/qibla.ts";

const FRESH_MS = 3000;
const WAIT_MS = 8000;
const sourceRank = { relative: 0, absolute: 1, webkit: 2 };
type Signal = "idle" | "waiting" | "live" | "aligned" | "attention";

const labels = {
  idle: ["Ready", "প্রস্তুত"],
  waiting: ["Finding Qibla", "কিবলা খোঁজা হচ্ছে"],
  live: ["Qibla direction", "কিবলার দিক"],
  aligned: ["Facing Qibla", "কিবলামুখী"],
  attention: ["Check compass", "কম্পাস যাচাই করুন"],
} as const;

const flat = () => L("Hold your phone flat.", "ফোনটি সমান করে ধরুন।");
const waiting = () => L("Finding direction…", "দিক খোঁজা হচ্ছে…");

export function mountCompass(
  host: HTMLElement,
  s: Settings,
  requestLocation: () => void = () => {},
  session?: { resume: boolean; onActiveChange: (active: boolean) => void },
): () => void {
  const start = host.querySelector<HTMLButtonElement>("#compass-start")!,
    stop = host.querySelector<HTMLButtonElement>("#compass-stop")!,
    direction = host.querySelector<HTMLElement>("#live-direction")!,
    needle = host.querySelector<HTMLElement>("#live-needle")!,
    status = host.querySelector("#compass-status")!,
    guidance = host.querySelector("#turn-guidance")!,
    badge = host.querySelector("#compass-signal")!,
    signalHost = host.querySelector<HTMLElement>(".qibla-signal")!,
    ring = host.querySelector<HTMLElement>("#compass-cardinals")!,
    dial = host.querySelector<HTMLElement>(".live-dial")!;
  const bearing = qiblaBearing(s.location),
    declination = magneticDeclination(s.location, new Date()),
    degrees = new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 });
  const lifecycle = new AbortController();
  const screenAngle = () =>
    screenRotation(
      screen.orientation?.angle,
      (window as Window & { orientation?: number }).orientation,
    );
  let generation = 0,
    running = false,
    signal: Signal = "idle",
    last: HeadingReading | null = null,
    received = 0,
    waitingSince = 0,
    filtered = 0,
    recent: number[] = [],
    everRead = false,
    steady = 0,
    rotation = screenAngle(),
    needleAngle = 0,
    ringAngle = 0;
  const setText = (element: Element, value: string) => {
    if (element.textContent !== value) element.textContent = value;
  };
  function setSignal(next: Signal, detail: string) {
    if (signal !== next) {
      signal = next;
      dial.dataset.signal = next;
      signalHost.dataset.signal = next;
      const [en, bn] = labels[next];
      setText(badge, L(en, bn));
    }
    setText(status, detail);
  }
  const eight = host.querySelector<HTMLElement>(".qibla-eight")!;
  const calibrate = (needed: boolean) => (eight.hidden = !needed);
  /**
   * A device without a compass still shows the way: the dial lies like a map,
   * with north at the top.
   */
  function showMap() {
    if (bearing === null) return;
    direction.hidden = false;
    needle.style.transform = `rotate(${bearing}deg)`;
    needle.style.setProperty("--qibla-needle-counter", `${-bearing}deg`);
    needleAngle = bearing;
    setSignal(
      "attention",
      L(
        "This device has no compass. Turn the N to north.",
        "এই ডিভাইসে কম্পাস নেই। N চিহ্ন উত্তর দিকে রাখুন।",
      ),
    );
    dial.dataset.signal = "map";
    setText(
      guidance,
      L(
        `Qibla is ${degrees.format(bearing)}° from north`,
        `উত্তর থেকে কিবলা ${degrees.format(bearing)}°`,
      ),
    );
    dial.setAttribute("aria-label", guidance.textContent!);
  }
  function clearReading() {
    calibrate(false);
    last = null;
    recent = [];
    steady = 0;
    needleAngle = 0;
    ringAngle = 0;
    direction.hidden = true;
    ring.style.transform = "";
    ring.style.setProperty("--qibla-label-rotation", "0deg");
    setText(guidance, flat());
    dial.setAttribute(
      "aria-label",
      L(
        "Qibla compass — no reliable direction reading",
        "কিবলা কম্পাস — নির্ভরযোগ্য দিকের তথ্য নেই",
      ),
    );
  }
  function wait(detail: string) {
    clearReading();
    waitingSince = performance.now();
    setSignal("waiting", detail);
  }
  function remove() {
    const focusStart = document.activeElement === stop;
    window.removeEventListener("deviceorientation", onReading);
    window.removeEventListener("deviceorientationabsolute", onReading);
    if (running) session?.onActiveChange(false);
    running = false;
    start.disabled = false;
    start.hidden = false;
    stop.disabled = true;
    stop.hidden = true;
    if (focusStart) start.focus({ preventScroll: true });
  }
  function halt(reason: string, next: Signal = "attention") {
    generation++;
    remove();
    clearReading();
    setSignal(next, reason);
  }
  function paint(reading: HeadingReading) {
    const heading = resolveHeading(
      { ...reading, heading: filtered },
      "auto",
      null,
      declination,
    );
    const rawHeading = resolveHeading(reading, "auto", null, declination);
    if (bearing === null || heading === null || rawHeading === null) {
      direction.hidden = true;
      setSignal(
        "attention",
        bearing === null
          ? L(
              "A unique Qibla direction is unavailable here.",
              "এখানে কিবলার একটি নির্দিষ্ট দিক নির্ধারণ করা যাচ্ছে না।",
            )
          : L(
              "No reliable direction. See Compass help.",
              "নির্ভরযোগ্য দিক নেই। কম্পাস সাহায্য দেখুন।",
            ),
      );
      return;
    }
    const turn = turnAngle(bearing, heading);
    const aligned = isQiblaAligned(
      turn,
      turnAngle(bearing, rawHeading),
      steady,
      reading.accuracy,
      signal === "aligned",
    );
    // Keep rotations continuous across north and across the left/right boundary.
    needleAngle += turnAngle(turn, normalizeAngle(needleAngle));
    ringAngle += turnAngle(normalizeAngle(-heading), normalizeAngle(ringAngle));
    needle.style.transform = `rotate(${needleAngle}deg)`;
    needle.style.setProperty("--qibla-needle-counter", `${-needleAngle}deg`);
    ring.style.transform = `rotate(${ringAngle}deg)`;
    ring.style.setProperty("--qibla-label-rotation", `${-ringAngle}deg`);
    direction.hidden = false;
    const angle = degrees.format(Math.abs(turn));
    const instruction = aligned
      ? L("✓ Facing Qibla", "✓ কিবলামুখী")
      : Math.abs(turn) <= 5
        ? L("Near Qibla · hold steady", "কিবলার কাছাকাছি · স্থির থাকুন")
        : turn > 0
          ? L(`Turn right ${angle}°`, `ডানে ${angle}° ঘুরুন`)
          : L(`Turn left ${angle}°`, `বামে ${angle}° ঘুরুন`);
    setText(guidance, instruction);
    dial.setAttribute(
      "aria-label",
      L(
        `Estimated Qibla direction: ${instruction}`,
        `কিবলার আনুমানিক দিক: ${instruction}`,
      ),
    );
    if (aligned && signal !== "aligned")
      try {
        navigator.vibrate?.(40);
      } catch {
        /* Haptics are optional. */
      }
    const rough = (reading.accuracy ?? 0) > 15;
    calibrate(rough);
    setSignal(
      aligned ? "aligned" : "live",
      rough
        ? L(
            `Accuracy ±${degrees.format(reading.accuracy!)}°. Move your phone in a figure 8.`,
            `নির্ভুলতা ±${degrees.format(reading.accuracy!)}°। ফোনটি ইংরেজি ৮-এর মতো ঘোরান।`,
          )
        : "",
    );
  }
  function onReading(raw: Event) {
    if (!running || lifecycle.signal.aborted || document.hidden) return;
    const now = performance.now();
    if (last && now - received > FRESH_MS) wait(waiting());
    const nextRotation = screenAngle();
    if (nextRotation !== rotation) {
      rotation = nextRotation;
      wait(waiting());
    }
    const input = raw as unknown as OrientationInput;
    const event = {
      alpha: input.alpha,
      beta: input.beta,
      gamma: input.gamma,
      webkitCompassHeading: input.webkitCompassHeading,
      webkitCompassAccuracy: input.webkitCompassAccuracy,
      absolute:
        input.absolute === true || raw.type === "deviceorientationabsolute",
    };
    const reading = readHeading(event, rotation);
    if (!reading?.absolute) {
      const source = Number.isFinite(event.webkitCompassHeading)
        ? "webkit"
        : event.absolute
          ? "absolute"
          : "relative";
      if (last && last.source !== source) return;
      const tilted =
        Number.isFinite(event.beta) &&
        Number.isFinite(event.gamma) &&
        !isLevelEnough(event.beta!, event.gamma!);
      const weak =
        source === "webkit" &&
        (event.webkitCompassHeading! < 0 ||
          event.webkitCompassHeading! > 360 ||
          (event.webkitCompassAccuracy !== undefined &&
            (!Number.isFinite(event.webkitCompassAccuracy) ||
              event.webkitCompassAccuracy < 0 ||
              event.webkitCompassAccuracy > 25)));
      if (tilted || weak) {
        clearReading();
        setSignal(
          "attention",
          tilted
            ? L("Hold your phone flat.", "ফোনটি সমান করে ধরুন।")
            : L(
                "Move your phone in a figure 8, away from metal and magnets.",
                "ধাতু ও চুম্বক থেকে দূরে ফোনটি ইংরেজি ৮-এর মতো ঘোরান।",
              ),
        );
        calibrate(weak);
      } else if (!last && reading?.source === "relative") {
        setSignal(
          "attention",
          L(
            "No reliable compass direction. See Help.",
            "নির্ভরযোগ্য দিক পাওয়া যায়নি। সাহায্য দেখুন।",
          ),
        );
      }
      // Empty packets and relative motion never refresh or replace an absolute fix.
      return;
    }
    if (last && sourceRank[reading.source] < sourceRank[last.source]) return;
    if (!last || last.source !== reading.source) {
      filtered = reading.heading;
      recent = [reading.heading];
      steady = 1;
    } else {
      recent = [...recent, reading.heading].slice(-3);
      const middle = middleHeading(recent);
      const change = turnAngle(middle, filtered);
      steady =
        Math.abs(turnAngle(reading.heading, last.heading)) <= 4
          ? Math.min(steady + 1, 2)
          : 1;
      filtered =
        Math.abs(change) > 25 || now - received > 400
          ? middle
          : normalizeAngle(filtered + change * followFactor(now - received));
    }
    last = reading;
    everRead = true;
    received = now;
    paint(reading);
  }
  function listen() {
    running = true;
    start.hidden = true;
    start.disabled = true;
    stop.disabled = false;
    stop.hidden = false;
    session?.onActiveChange(true);
    rotation = screenAngle();
    window.addEventListener("deviceorientation", onReading);
    window.addEventListener("deviceorientationabsolute", onReading);
    wait(waiting());
  }
  start.addEventListener(
    "click",
    async () => {
      if (running || start.disabled) return;
      if (!window.isSecureContext) {
        halt(
          L(
            "Compass access needs a secure HTTPS connection.",
            "কম্পাসের জন্য নিরাপদ এইচটিটিপিএস সংযোগ প্রয়োজন।",
          ),
        );
        return;
      }
      const token = ++generation;
      const focusStop = document.activeElement === start;
      start.disabled = true;
      start.hidden = true;
      stop.disabled = false;
      stop.hidden = false;
      if (focusStop) stop.focus({ preventScroll: true });
      setSignal(
        "waiting",
        L("Allow compass access if asked…", "চাইলে কম্পাসের অনুমতি দিন…"),
      );
      try {
        if (!("DeviceOrientationEvent" in window)) {
          requestLocation();
          remove();
          showMap();
          return;
        }
        const type = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
          requestPermission?: (absolute?: boolean) => Promise<string>;
        };
        // Request during the Start gesture, before anything awaits location.
        const permission = type.requestPermission
          ? await type.requestPermission(true)
          : "granted";
        if (lifecycle.signal.aborted || token !== generation) return;
        if (permission !== "granted") {
          halt(
            L(
              "Compass permission was denied. Allow motion access in your browser and try again.",
              "কম্পাসের অনুমতি দেওয়া হয়নি। ব্রাউজারে মোশনের অনুমতি দিয়ে আবার চেষ্টা করুন।",
            ),
          );
          return;
        }
        listen();
        if (!document.hidden) requestLocation();
      } catch {
        if (!lifecycle.signal.aborted && token === generation)
          halt(
            L(
              "Compass access is unavailable. Check motion permissions, then try again.",
              "কম্পাস ব্যবহার করা যাচ্ছে না। মোশনের অনুমতি দেখে আবার চেষ্টা করুন।",
            ),
          );
      }
    },
    { signal: lifecycle.signal },
  );
  stop.addEventListener(
    "click",
    () => halt(L("Compass stopped.", "কম্পাস বন্ধ।"), "idle"),
    { signal: lifecycle.signal },
  );
  document.addEventListener(
    "visibilitychange",
    () => {
      if (running)
        wait(
          document.hidden ? L("Compass paused.", "কম্পাসে বিরতি।") : waiting(),
        );
    },
    { signal: lifecycle.signal },
  );
  const rotated = () => {
    const next = screenAngle();
    if (running && next !== rotation) {
      rotation = next;
      wait(waiting());
    }
  };
  screen.orientation?.addEventListener("change", rotated, {
    signal: lifecycle.signal,
  });
  window.addEventListener("orientationchange", rotated, {
    signal: lifecycle.signal,
  });
  const timer = setInterval(() => {
    if (!running || document.hidden) return;
    const now = performance.now();
    if (last && now - received > FRESH_MS) wait(waiting());
    else if (
      !last &&
      !everRead &&
      signal === "waiting" &&
      now - waitingSince > WAIT_MS / 2
    )
      showMap();
    else if (!last && signal === "waiting" && now - waitingSince > WAIT_MS)
      setSignal(
        "attention",
        L(
          "No compass signal. See Compass help.",
          "কম্পাসের সংকেত নেই। কম্পাস সাহায্য দেখুন।",
        ),
      );
  }, 500);
  // It starts by itself wherever the phone allows that. An iPhone wants a tap
  // first and refuses here, so its Start button stays. Without a confirmed
  // place the button stays too: it asks for the location first.
  const begin = async () => {
    if (!("DeviceOrientationEvent" in window)) return showMap();
    const type = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: (absolute?: boolean) => Promise<string>;
    };
    const answer = await type.requestPermission?.(true).catch(() => "");
    if (
      (answer ?? "granted") === "granted" &&
      !running &&
      !generation &&
      !lifecycle.signal.aborted
    )
      listen();
  };
  if (session?.resume) listen();
  else if (window.isSecureContext) {
    start.disabled = false;
    setSignal("idle", "");
    if (host.dataset.confirmed === "true") void begin();
  } else {
    start.disabled = false;
    setSignal("idle", L("", ""));
  }
  return () => {
    generation++;
    lifecycle.abort();
    remove();
    clearInterval(timer);
  };
}
