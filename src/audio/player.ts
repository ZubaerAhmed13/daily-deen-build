import "./player.css";
import { surahName } from "../library/surah-names.ts";
import { getLanguage, L } from "../core/language.ts";
import { esc, icon } from "../ui/shared.ts";
import {
  ADHAN_RECORDING_URL,
  RECITERS,
  queueForDua,
  queueForSurah,
  readAudioPreferences,
  saveAudioPreferences,
} from "./catalog.ts";
import type { ReciterId, RepeatCount } from "./catalog.ts";
import { loadSurahTimings } from "./continuous.ts";
import { ListeningProgress } from "./listening-progress.ts";
import { mountListeningVerse } from "./listening-verse.ts";
import { readListeningPosition } from "./listening.ts";
import { AudioSession } from "./session.ts";
import type { AudioSnapshot, MediaTrack, TrackEvent } from "./session.ts";
import { LISTEN_TRIGGERS } from "./triggers.ts";
import { speechTrack } from "./voice.ts";
import { READER, recording } from "./recordings.ts";
import { voiceFailed } from "../ui/speak.ts";

const RATES = [1, 1.25, 1.5, 2, 0.75];
const REPEATS: RepeatCount[] = [1, 3, 5, "loop"];
const jump = (back: boolean) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${back ? "" : ' style="transform:scaleX(-1)"'}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg><span aria-hidden="true">15</span>`;
const clock = (n: number) =>
  `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;

/** Fixed texts carry both languages, so a change of language never stops the sound. */
const words = (en: string, bn: string) =>
  `<span data-words="${en}|${bn}">${L(en, bn)}</span>`;
const label = (en: string, bn: string) =>
  `aria-label="${L(en, bn)}" data-aria="${en}|${bn}"`;

const markup = () => `
  <div class="ap-bar">
    <button class="ap-open" id="recitation-expand" type="button" aria-expanded="false" aria-controls="recitation-details" ${label("Open the player", "প্লেয়ার খুলুন")} aria-describedby="recitation-title recitation-now">
      <strong id="recitation-title"></strong>
      <span id="recitation-now"></span>
    </button>
    <button id="recitation-play" type="button" class="ap-play"></button>
    <button id="recitation-close" type="button" class="ap-icon" aria-label="Stop recitation and close player">${icon("x")}</button>
    <span class="ap-line" aria-hidden="true"></span>
  </div>
  <div id="recitation-details" hidden>
    <div class="ap-head">
      <button id="recitation-collapse" class="ap-icon" type="button" ${label("Minimize player", "প্লেয়ার ছোট করুন")}>${icon("chevron-down")}</button>
      <span id="recitation-state"></span>
    </div>
    <div class="ap-stage" tabindex="0" role="group" ${label("Text", "লেখা")}>
      <div id="recitation-verse" class="ap-verse">
        <span id="recitation-verse-label" hidden></span>
        <strong id="recitation-verse-surah" hidden></strong>
        <p id="recitation-verse-arabic" lang="ar" dir="rtl"></p>
        <p id="recitation-verse-roman" lang="en" hidden></p>
        <p id="recitation-verse-meaning"></p>
        <p id="recitation-verse-source" role="status"></p>
        <div id="recitation-unsynced" hidden>
          <strong lang="ar" dir="rtl">الْقُرْآنُ الْكَرِيمُ</strong>
          <a id="recitation-read-along" href="#quran/1/1" class="button secondary">${words("Read along", "সাথে পড়ুন")}</a>
        </div>
      </div>
      <div class="ap-clip" id="recitation-clip" hidden><span>${icon("volume-2")}</span><p lang="ar" dir="rtl"></p></div>
    </div>
    <div class="ap-controls">
      <h2 id="recitation-display-title"></h2>
      <p id="recitation-display-reciter"></p>
      <div class="ap-time">
        <input id="recitation-seek" type="range" min="0" max="1" step="0.1" value="0" aria-label="Seek recitation" disabled>
        <span id="recitation-elapsed">0:00</span><span id="recitation-duration">0:00</span>
      </div>
      <div class="ap-transport">
        <button id="recitation-previous" type="button" class="ap-icon" ${label("Previous ayah", "আগের আয়াত")}>${icon("skip-back")}</button>
        <button id="recitation-back" type="button" class="ap-icon ap-jump" ${label("Back 15 seconds", "১৫ সেকেন্ড পিছনে")}>${jump(true)}</button>
        <button id="recitation-forward" type="button" class="ap-icon ap-jump" ${label("Forward 15 seconds", "১৫ সেকেন্ড সামনে")}>${jump(false)}</button>
        <button id="recitation-next" type="button" class="ap-icon" ${label("Next ayah", "পরের আয়াত")}>${icon("skip-forward")}</button>
      </div>
      <p id="recitation-status" class="small" role="status" aria-live="polite"></p>
      <div class="ap-options" id="recitation-options">
        <label id="recitation-reciter-field"><span>${words("Reciter", "কারি")}</span><select id="recitation-reciter" ${label("Reciter", "কারি")}>${Object.entries(
          RECITERS,
        )
          .map(([id, r]) => `<option value="${id}">${esc(r.name)}</option>`)
          .join("")}</select></label>
        <label id="recitation-repeat-field"><span>${words("Repeat each ayah", "প্রতি আয়াত পুনরাবৃত্তি")}</span><select id="recitation-repeat" ${label("Repeat each ayah", "প্রতি আয়াত পুনরাবৃত্তি")}><option value="1">Once</option><option value="3">3 times</option><option value="5">5 times</option><option value="loop">Continuously</option></select></label>
        <button id="recitation-speed" type="button"><span>${words("Speed", "গতি")}</span><b data-no-translate>1×</b></button>
        <label class="ap-switch" id="recitation-stop-field"><span>${words("Stop after this ayah", "এই আয়াতের পর থামুন")}</span><input type="checkbox" id="recitation-stop-ayah" role="switch"></label>
      </div>
      <p id="recitation-preference-status" class="small" role="status"></p>
    </div>
    <div id="recitation-native"></div>
  </div>`;

/** One player for every sound in the app: Qur’an, adhan and spoken duas. */
export function mountRecitation(
  routeRoot: HTMLElement,
  storage: Pick<Storage, "getItem" | "setItem">,
): () => void {
  const loaded = readAudioPreferences(storage);
  const progress = new ListeningProgress(storage, () =>
    document.dispatchEvent(new CustomEvent("listening-position-changed")),
  );
  let userRepeat = loaded.preferences.repeat,
    fullTitle = "",
    opened = false,
    returnFocus: HTMLElement | null = null,
    scrubbing = false,
    rate = 1,
    activeVerse = "",
    metadataKey = "",
    preferenceWarning = loaded.warning ?? "";
  const abort = new AbortController();
  const { signal } = abort;
  const host = document.createElement("aside");
  host.id = "recitation-player";
  host.className = "ap";
  host.hidden = true;
  host.setAttribute("aria-label", L("Audio player", "অডিও প্লেয়ার"));
  host.innerHTML = markup();
  const backdrop = document.createElement("div");
  backdrop.id = "recitation-backdrop";
  backdrop.className = "ap-backdrop";
  backdrop.hidden = true;
  document.body.append(backdrop, host);
  const find = <T extends HTMLElement>(id: string) =>
    host.querySelector<T>(`#recitation-${id}`)!;
  const details = find("details"),
    openButton = find<HTMLButtonElement>("expand"),
    closeButton = find<HTMLButtonElement>("close"),
    play = find<HTMLButtonElement>("play"),
    seek = find<HTMLInputElement>("seek"),
    reciter = find<HTMLSelectElement>("reciter"),
    repeat = find<HTMLSelectElement>("repeat"),
    stopAyah = find<HTMLInputElement>("stop-ayah"),
    native = find("native");
  const verseView = mountListeningVerse(host);
  const on = (id: string, event: string, work: (event: Event) => void) =>
    find(id).addEventListener(event, work, { signal });
  const setText = (element: Element, value: string) => {
    if (element.textContent !== value) element.textContent = value;
  };

  function persist(state: AudioSnapshot, force = false) {
    void progress
      .update(state, force)
      .then(() =>
        setText(
          find("preference-status"),
          [preferenceWarning, progress.warning].filter(Boolean).join(" "),
        ),
      );
  }

  /* ---------- Small bar and full player ---------- */
  function expanded(value: boolean) {
    details.hidden = !value;
    backdrop.hidden = !value;
    host.classList.toggle("is-expanded", value);
    document.body.classList.toggle("recitation-expanded", value);
    routeRoot.inert = value;
    host.setAttribute("role", value ? "dialog" : "region");
    host.toggleAttribute("aria-modal", value);
    if (value) {
      host.setAttribute("aria-modal", "true");
      // There is one Play and one Close button; they move with the view.
      find("back").after(play);
      host.querySelector(".ap-head")!.append(closeButton);
      details.scrollTop = 0;
    } else openButton.after(play, closeButton);
    openButton.setAttribute("aria-expanded", String(value));
    space();
    if (value) {
      verseView.update(session.snapshot, true);
      find("collapse").focus({ preventScroll: true });
    }
  }
  function minimize() {
    expanded(false);
    const { ref, clip } = session.snapshot;
    if (!ref && !clip) {
      opened = false;
      paint(session.snapshot);
      returnFocus?.focus({ preventScroll: true });
    } else openButton.focus({ preventScroll: true });
  }
  openButton.addEventListener("click", () => expanded(true), { signal });
  on("collapse", "click", minimize);
  on("read-along", "click", () => expanded(false));
  backdrop.addEventListener("click", minimize, { signal });
  // Back, or any other page, shows that page and leaves the small bar.
  addEventListener(
    "hashchange",
    () => {
      if (host.classList.contains("is-expanded")) expanded(false);
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (!host.classList.contains("is-expanded")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        minimize();
      } else if (event.key === "Tab") {
        const controls = [
          ...host.querySelectorAll<HTMLElement>(
            "button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),summary,[tabindex='0']",
          ),
        ].filter((el) => el.getClientRects().length > 0 && el.tabIndex >= 0);
        const first = controls[0],
          last = controls.at(-1)!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    },
    { signal },
  );
  function space() {
    if (!opened) return;
    const covered = Math.ceil(
      innerHeight - host.getBoundingClientRect().top + 24,
    );
    document.body.style.setProperty(
      "--recitation-space",
      host.classList.contains("is-expanded") ? "100px" : `${covered}px`,
    );
  }
  const observer =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(space);
  observer?.observe(host);
  // Keyboard users never lose the focused control behind the small bar.
  routeRoot.addEventListener(
    "focusin",
    ({ target }) => {
      if (
        !opened ||
        !(target instanceof HTMLElement) ||
        !target.closest("main")
      )
        return;
      requestAnimationFrame(() => {
        if (
          !opened ||
          document.activeElement !== target ||
          !target.matches(":focus-visible")
        )
          return;
        const control = target.getBoundingClientRect(),
          overlay = host.getBoundingClientRect();
        if (control.bottom + 12 > overlay.top && control.top < overlay.bottom)
          scrollBy({
            top: control.bottom - overlay.top + 20,
            behavior: "instant",
          });
      });
    },
    { signal },
  );

  /* ---------- What is shown ---------- */
  let spoken = getLanguage();
  const translate = () => {
    if (spoken === getLanguage()) return;
    spoken = getLanguage();
    const pick = (both: string) => {
      const [en, bn] = both.split("|");
      return L(en, bn);
    };
    for (const node of host.querySelectorAll<HTMLElement>("[data-words]"))
      setText(node, pick(node.dataset.words!));
    for (const node of host.querySelectorAll<HTMLElement>("[data-aria]"))
      node.setAttribute("aria-label", pick(node.dataset.aria!));
    paint(session.snapshot);
  };
  const language = new MutationObserver(translate);
  language.observe(document.documentElement, { attributeFilter: ["lang"] });
  function paint(state: AudioSnapshot) {
    persist(state, state.phase === "paused" || state.phase === "ended");
    const { ref, clip } = state;
    if (state.phase === "error" && clip?.kind === "voice") voiceFailed();
    const loadedNow = Boolean(ref || clip);
    const continuous = state.mode === "surah";
    const timed = !continuous || state.timingsReady;
    const busy = state.phase === "playing" || state.phase === "loading";
    host.hidden = !opened;
    document.body.classList.toggle("recitation-open", opened);
    host.dataset.phase = state.phase;
    host.dataset.kind = clip ? "clip" : loadedNow ? "quran" : "none";
    host.dataset.untimed = String(!timed);
    if (!opened) document.body.style.removeProperty("--recitation-space");
    verseView.update(state, opened && host.classList.contains("is-expanded"));

    const currentVerse = ref && timed ? ref : "";
    if (activeVerse !== currentVerse) {
      activeVerse = currentVerse;
      if (currentVerse)
        document.body.dataset.recitationActiveRef = currentVerse;
      else delete document.body.dataset.recitationActiveRef;
      document.dispatchEvent(
        new CustomEvent("recitation-verse-change", {
          detail: { ref: currentVerse, mode: state.mode },
        }),
      );
    }

    const [chapter, verse] = (ref ?? "0:0").split(":").map(Number);
    const title = clip
      ? clip.title
      : ref
        ? continuous
          ? fullTitle || L(`Surah ${chapter}`, `সূরা ${chapter}`)
          : `${surahName(chapter)} · ${L("Ayah", "আয়াত")} ${verse}`
        : L("Listen", "শুনুন");
    const voice = clip?.subtitle ?? RECITERS[state.reciter].name;
    setText(find("title"), title);
    setText(find("display-title"), title);
    setText(find("display-reciter"), voice);
    setText(
      find("now"),
      state.phase === "loading" || state.phase === "error"
        ? state.message
        : ref && timed
          ? L(
              `${voice} · Ayah ${ref} · ${state.index + 1} of ${state.total}${state.repeat === 1 ? "" : state.repeat === "loop" ? " · Repeating this ayah" : ` · Repetition ${state.iteration} of ${state.repeat}`}`,
              `${voice} · আয়াত ${ref} · ${state.index + 1} / ${state.total}${state.repeat === 1 ? "" : state.repeat === "loop" ? " · এই আয়াত বারবার বাজছে" : ` · পুনরাবৃত্তি ${state.iteration} / ${state.repeat}`}`,
            )
          : voice,
    );
    const labels: Partial<Record<AudioSnapshot["phase"], string>> = {
      loading: L("Loading", "লোড হচ্ছে"),
      playing: L("Playing", "চলছে"),
      paused: L("Paused", "বিরতি"),
      ended: L("Finished", "শেষ হয়েছে"),
      error: L("Not available", "পাওয়া যায়নি"),
    };
    setText(find("state"), labels[state.phase] ?? "");
    setText(find("status"), loadedNow ? state.message : "");
    find("verse").hidden = !ref;
    find("clip").hidden = !clip;
    if (clip)
      setText(
        find("clip").querySelector("p")!,
        clip.kind === "voice" ? clip.source : "",
      );

    const label = busy
      ? L("Pause", "থামান")
      : state.phase === "error"
        ? L("Try again", "আবার চেষ্টা করুন")
        : state.phase === "ended"
          ? L("Play again", "আবার চালান")
          : state.message.startsWith("Finished this ayah")
            ? L("Continue", "চালিয়ে যান")
            : L("Play", "চালান");
    if (play.dataset.label !== label) {
      play.dataset.label = label;
      play.innerHTML = `${icon(busy ? "pause" : state.phase === "error" || state.phase === "ended" ? "rotate-ccw" : "play")}<span class="sr-only">${label}</span>`;
    }
    play.disabled = !loadedNow;

    seek.disabled = !state.duration;
    seek.max = String(state.duration || 1);
    if (!scrubbing) seek.value = String(state.position);
    seek.setAttribute(
      "aria-valuetext",
      `${clock(state.position)} / ${clock(state.duration)}`,
    );
    setText(find("elapsed"), clock(state.position));
    setText(find("duration"), clock(state.duration));
    host.style.setProperty(
      "--ap-played",
      (state.duration
        ? Math.max(0, Math.min(100, (state.position / state.duration) * 100))
        : 0) + "%",
    );
    paintBuffer();
    find<HTMLButtonElement>("back").disabled = !state.duration;
    find<HTMLButtonElement>("forward").disabled = !state.duration;
    const several = Boolean(ref) && state.total > 1 && timed;
    find<HTMLButtonElement>("previous").disabled =
      !several || state.index === 0;
    find<HTMLButtonElement>("next").disabled =
      !several || state.index + 1 >= state.total;

    reciter.value = state.reciter;
    repeat.value = String(clip ? userRepeat : state.repeat);
    repeat.disabled = !timed;
    stopAyah.checked = state.stopAfterAyah;
    stopAyah.disabled = !ref || !timed;
    find("reciter-field").hidden = Boolean(clip);
    find("repeat-field").hidden = Boolean(clip) || !timed;
    find("stop-field").hidden = !ref || !timed || state.total < 2;
    setText(find("speed").querySelector("b")!, rate + "×");
    setText(
      find("preference-status"),
      [preferenceWarning, progress.warning].filter(Boolean).join(" "),
    );

    for (const button of routeRoot.querySelectorAll<HTMLButtonElement>(
      LISTEN_TRIGGERS,
    )) {
      const active = busy && isCurrent(button, state);
      if (button.classList.contains("is-playing") === active) continue;
      button.classList.toggle("is-playing", active);
      const glyph = button.querySelector("svg[data-icon]");
      if (glyph) glyph.outerHTML = icon(active ? "pause" : "play");
    }
    paintSystemControls(state, title, voice);
    if (opened) space();
  }
  /** Whether a Listen button belongs to what the player holds right now. */
  function isCurrent(button: HTMLButtonElement, state: AudioSnapshot): boolean {
    const { listen, listenSurah, speak, clip } = button.dataset;
    if (state.clip)
      return speak !== undefined
        ? state.clip.source === speak
        : clip !== undefined
          ? state.clip.source === recording(clip).url
          : "playAdhan" in button.dataset && state.clip.id === "adhan";
    if (!state.ref) return false;
    if (listenSurah)
      return state.mode === "surah" && state.ref.split(":")[0] === listenSurah;
    return (
      listen === state.ref && (state.mode === "ayah" || state.timingsReady)
    );
  }
  function paintSystemControls(
    state: AudioSnapshot,
    title: string,
    artist: string,
  ) {
    if (!("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (!state.ref && !state.clip) {
      metadataKey = "";
      session.metadata = null;
      session.playbackState = "none";
      return;
    }
    const key = title + artist;
    if (key !== metadataKey && typeof MediaMetadata !== "undefined") {
      metadataKey = key;
      session.metadata = new MediaMetadata({
        title,
        artist,
        album: "Daily Deen",
        artwork: ["192", "512"].map((size) => ({
          src: new URL(
            `${import.meta.env.BASE_URL}icon-${size}.png`,
            document.baseURI,
          ).href,
          sizes: `${size}x${size}`,
          type: "image/png",
        })),
      });
    }
    session.playbackState =
      state.phase === "playing" || state.phase === "loading"
        ? "playing"
        : "paused";
    try {
      if (state.duration > 0)
        session.setPositionState({
          duration: state.duration,
          position: Math.min(state.position, state.duration),
          playbackRate: rate,
        });
      else session.setPositionState();
    } catch {
      /* Optional platform control. */
    }
  }
  function paintBuffer() {
    let buffered = 0;
    if (Number.isFinite(element.duration) && element.duration > 0)
      for (let i = 0; i < element.buffered.length; i++)
        if (
          element.currentTime >= element.buffered.start(i) &&
          element.currentTime <= element.buffered.end(i)
        )
          buffered = (element.buffered.end(i) / element.duration) * 100;
    host.style.setProperty("--ap-buffered", Math.min(100, buffered) + "%");
  }

  /* ---------- The sound itself ---------- */
  // One element for everything. Phones allow a page to go on playing only
  // through the element the user started, so it is never replaced.
  const element = document.createElement("audio");
  element.controls = false;
  element.tabIndex = -1;
  element.preload = "auto";
  element.setAttribute("aria-label", "Recitation audio controls");
  element.addEventListener("progress", paintBuffer, { signal });
  element.addEventListener(
    "play",
    () => {
      if (["paused", "ended"].includes(session.snapshot.phase))
        progress.begin();
    },
    { signal },
  );
  function create(url: string): MediaTrack {
    if (!element.isConnected) native.append(element);
    // Part of a longer recording: "#from=2.5&to=9".
    const part = new URLSearchParams(/#(.*)$/.exec(url)?.[1] ?? "");
    const from = Number(part.get("from") ?? 0),
      until = Number(part.get("to") ?? Infinity);
    const over = () => element.ended || element.currentTime >= until;
    const toStart = () => {
      if (element.currentTime < from) element.currentTime = from;
    };
    element.src = url.replace(/#.*$/, "");
    element.defaultPlaybackRate = rate;
    element.playbackRate = rate;
    if (from) element.addEventListener("loadedmetadata", toStart);
    return {
      get currentTime() {
        return Math.max(0, element.currentTime - from);
      },
      get duration() {
        return Math.min(element.duration, until) - from;
      },
      seek: (at: number) => {
        element.currentTime = from + at;
      },
      get ended() {
        return over();
      },
      get paused() {
        return element.paused;
      },
      play: () => {
        if (over()) element.currentTime = from;
        return element.play();
      },
      pause: () => element.pause(),
      on: (event: TrackEvent, callback: () => void) => {
        if (event === "ended" && until !== Infinity) {
          // "timeupdate" comes four times a second, too seldom for a short word.
          const check = () => {
            if (!element.paused && over()) {
              element.pause();
              callback();
            }
          };
          const timer = window.setInterval(check, 60);
          element.addEventListener("ended", callback);
          return () => {
            clearInterval(timer);
            element.removeEventListener("ended", callback);
          };
        }
        element.addEventListener(event, callback);
        return () => element.removeEventListener(event, callback);
      },
      dispose: () => {
        element.removeEventListener("loadedmetadata", toStart);
        rate = element.playbackRate;
        element.pause();
      },
    };
  }
  function unload() {
    element.pause();
    element.removeAttribute("src");
    element.load();
    element.remove();
    next = null;
  }
  let next: HTMLAudioElement | null = null;
  const savedAudio = new Set<string>();
  document.addEventListener(
    "offline-media-updated",
    (event) => {
      const item = (
        event as CustomEvent<{
          chapter: number;
          reciter: ReciterId;
          saved: boolean;
        }>
      ).detail;
      if (item?.reciter !== "alafasy") return;
      const key = `${item.reciter}:${item.chapter}`;
      if (item.saved) savedAudio.add(key);
      else savedAudio.delete(key);
    },
    { signal },
  );
  void import("./offline-media.ts")
    .then(({ listOfflineAudio }) => listOfflineAudio())
    .then((entries) => entries.forEach((key) => savedAudio.add(key)))
    .catch(() => {
      /* Streaming remains available when optional storage is unavailable. */
    });
  const session = new AudioSession({
    create,
    speak: (text) => speechTrack(text, { rate: () => rate }),
    warm: (url) => {
      if (
        (navigator as { connection?: { saveData?: boolean } }).connection
          ?.saveData
      )
        return;
      next = new Audio();
      next.preload = "auto";
      next.src = url;
    },
    after: (ms, work) => {
      const timer = setTimeout(work, ms);
      return () => clearTimeout(timer);
    },
    online: () => navigator.onLine,
    notify: paint,
    loadTimings: loadSurahTimings,
    offlineSurahUrl: (chapter, selected) =>
      savedAudio.has(`${selected}:${chapter}`)
        ? new URL(
            `offline-audio/${selected}/${String(chapter).padStart(3, "0")}.mp3`,
            new URL(import.meta.env.BASE_URL, document.baseURI),
          ).href
        : null,
  });
  addEventListener("online", () => session.reconnect(), { signal });

  /* ---------- Controls ---------- */
  session.setReciter(loaded.preferences.reciter);
  session.setRepeat(loaded.preferences.repeat);
  seek.addEventListener("input", () => session.seek(seek.valueAsNumber), {
    signal,
  });
  seek.addEventListener("pointerdown", () => (scrubbing = true), { signal });
  for (const event of ["pointerup", "pointercancel"])
    addEventListener(event, () => (scrubbing = false), { signal });
  seek.addEventListener("blur", () => (scrubbing = false), { signal });
  const skip = (seconds: number) =>
    session.seek(session.snapshot.position + seconds);
  const toggle = () => {
    const { phase } = session.snapshot;
    if (phase === "playing" || phase === "loading") return session.pause();
    if (phase !== "error") progress.begin();
    session.play();
  };
  on("back", "click", () => skip(-15));
  on("forward", "click", () => skip(15));
  on("previous", "click", () => session.previous());
  on("next", "click", () => session.next());
  on("play", "click", toggle);
  on("speed", "click", () => {
    rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length];
    element.defaultPlaybackRate = rate;
    element.playbackRate = rate;
    paint(session.snapshot);
  });
  function save() {
    preferenceWarning =
      saveAudioPreferences(storage, {
        version: 1,
        reciter: session.snapshot.reciter,
        repeat: userRepeat,
      }) ?? "";
    paint(session.snapshot);
  }
  on("reciter", "change", () => {
    persist(session.snapshot, true);
    progress.begin();
    session.setReciter(reciter.value as ReciterId);
    save();
  });
  on("repeat", "change", () => {
    userRepeat = REPEATS.find((value) => String(value) === repeat.value)!;
    session.setRepeat(userRepeat);
    save();
  });
  on("stop-ayah", "change", () => session.setStopAfterAyah(stopAyah.checked));
  function stop() {
    persist(session.snapshot, true);
    session.stop();
    unload();
    session.setRepeat(userRepeat);
    opened = false;
    expanded(false);
    paint(session.snapshot);
  }
  on("close", "click", () => {
    stop();
    (returnFocus?.isConnected
      ? returnFocus
      : document.querySelector<HTMLElement>("h1")
    )?.focus({ preventScroll: true });
  });
  const actions: Partial<
    Record<MediaSessionAction, MediaSessionActionHandler>
  > = {
    play: () => session.play(),
    pause: () => session.pause(),
    stop,
    seekbackward: (detail) => skip(-(detail.seekOffset ?? 15)),
    seekforward: (detail) => skip(detail.seekOffset ?? 15),
    seekto: (detail) => {
      if (detail.seekTime !== undefined) session.seek(detail.seekTime);
    },
    previoustrack: () => session.previous(),
    nexttrack: () => session.next(),
  };
  const systemActions = (enabled: boolean) => {
    if ("mediaSession" in navigator)
      for (const [action, work] of Object.entries(actions))
        try {
          navigator.mediaSession.setActionHandler(
            action as MediaSessionAction,
            enabled ? work! : null,
          );
        } catch {
          /* Browser-specific support. */
        }
  };
  systemActions(true);

  /* ---------- Listen buttons anywhere in the app ---------- */
  function resume() {
    const stored = readListeningPosition(storage);
    const { position } = stored;
    if (!position)
      throw Error(
        stored.warning ??
          L(
            "No saved listening position is available.",
            "সংরক্ষিত শোনার অবস্থান নেই।",
          ),
      );
    const current = session.snapshot;
    if (
      progress.owns(position.id) &&
      current.mode === "surah" &&
      current.reciter === position.reciter &&
      Number(current.ref?.split(":")[0]) === position.chapter &&
      ["playing", "loading", "paused"].includes(current.phase)
    ) {
      if (current.phase === "paused") {
        progress.begin();
        session.play();
      }
      return;
    }
    persist(current, true);
    progress.begin(position.id);
    fullTitle = surahName(position.chapter);
    session.startSurah(position.chapter, {
      reciter: position.reciter,
      position: position.position,
      duration: position.duration,
    });
    save();
  }
  function start(button: HTMLButtonElement) {
    const { listen, listenSurah, listenFrom, listenDua, speak, clip } =
      button.dataset;
    persist(session.snapshot, true);
    progress.begin();
    if (
      speak !== undefined ||
      clip !== undefined ||
      "playAdhan" in button.dataset
    ) {
      // The voice and a recording never sound together.
      if (speak !== undefined) unload();
      const title =
        button.dataset.title ??
        button
          .closest("article, section, details, .card")
          ?.querySelector("h2, h3, summary strong, summary")
          ?.textContent?.trim()
          .slice(0, 80) ??
        L("Dua", "দোয়া");
      if (clip !== undefined) {
        const { url, exact } = recording(clip);
        session.startClip({
          id: "dua",
          title,
          subtitle: exact
            ? READER()
            : READER() +
              L(" · wording differs slightly", " · পাঠে সামান্য পার্থক্য"),
          kind: "recording",
          source: url,
        });
        return;
      }
      session.startClip(
        speak !== undefined
          ? {
              id: "dua",
              title,
              subtitle: L("Your phone’s Arabic voice", "ফোনের আরবি কণ্ঠ"),
              kind: "voice",
              source: speak,
            }
          : {
              id: "adhan",
              title: L("Adhan", "আযান"),
              subtitle: "AlAdhan.com",
              kind: "recording",
              source: ADHAN_RECORDING_URL,
            },
      );
      return;
    }
    if (listenSurah) {
      fullTitle = button.dataset.surahTitle ?? "";
      session.startSurah(Number(listenSurah));
      return;
    }
    session.setRepeat(userRepeat);
    session.start(
      listen
        ? [listen]
        : listenFrom
          ? queueForSurah(listenFrom)
          : queueForDua(listenDua!),
    );
  }
  routeRoot.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        LISTEN_TRIGGERS,
      );
      if (!button || !routeRoot.contains(button)) return;
      returnFocus = button;
      const state = session.snapshot;
      const known =
        opened &&
        state.phase !== "idle" &&
        state.phase !== "ended" &&
        isCurrent(button, state);
      opened = true;
      try {
        if (button.hasAttribute("data-audio-options")) {
          paint(state);
          expanded(true);
          reciter.focus({ preventScroll: true });
        } else if (button.hasAttribute("data-resume-listening")) resume();
        else if (known) toggle();
        else start(button);
      } catch (error) {
        paint(session.snapshot);
        find("status").textContent = find("now").textContent = (
          error as Error
        ).message;
      }
    },
    { signal },
  );
  // The adhan at prayer time, or any other sound, silences the voice.
  document.addEventListener(
    "play",
    (event) => {
      if (event.target !== element && session.snapshot.clip?.kind === "voice")
        session.pause();
    },
    { signal, capture: true },
  );
  const flush = () => persist(session.snapshot, true);
  addEventListener("pagehide", flush, { signal });
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) flush();
    },
    { signal },
  );
  paint(session.snapshot);
  return () => {
    flush();
    abort.abort();
    observer?.disconnect();
    language.disconnect();
    systemActions(false);
    session.stop();
    unload();
    verseView.dispose();
    routeRoot.inert = false;
    delete document.body.dataset.recitationActiveRef;
    document.body.classList.remove("recitation-open", "recitation-expanded");
    document.body.style.removeProperty("--recitation-space");
    backdrop.remove();
    host.remove();
  };
}
