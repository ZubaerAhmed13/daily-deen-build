import { fullSurahUrl } from "./continuous.ts";
import type { AyahTiming } from "./continuous.ts";
import { queueForSurah } from "./catalog.ts";
import {
  audioUrl,
  backupAudioUrl,
  validateQueue,
  validateReciter,
  validateRepeat,
} from "./catalog.ts";
import type { ReciterId, RepeatCount } from "./catalog.ts";
export type TrackEvent =
  | "playing"
  | "pause"
  | "waiting"
  | "ended"
  | "error"
  | "timeupdate"
  | "loadedmetadata"
  | "seeking";
export interface MediaTrack {
  readonly ended: boolean;
  readonly paused: boolean;
  readonly currentTime?: number;
  readonly duration?: number;
  seek?: (seconds: number) => void;
  play: () => Promise<void>;
  pause: () => void;
  dispose: () => void;
  on: (event: TrackEvent, callback: () => void) => () => void;
}
/** Anything that is not the Qur’an: the adhan, or a dua in the device’s voice. */
export interface Clip {
  id: string;
  title: string;
  subtitle: string;
  kind: "recording" | "voice";
  /** The address of a recording, or the text to be spoken. */
  source: string;
}
export interface AudioSnapshot {
  clip: Clip | null;
  phase:
    | "idle"
    | "loading"
    | "playing"
    | "paused"
    | "ended"
    | "error"
    | "timeupdate"
    | "loadedmetadata"
    | "seeking";
  ref: string | null;
  index: number;
  total: number;
  reciter: ReciterId;
  repeat: RepeatCount;
  iteration: number;
  stopAfterAyah: boolean;
  message: string;
  mode: "ayah" | "surah" | "clip";
  timingsReady: boolean;
  position: number;
  duration: number;
}
interface AudioPorts {
  speak?: (text: string) => MediaTrack;
  /** Loads the next ayah ahead of time, so one follows the other smoothly. */
  warm?: (url: string) => void;
  /** With a timer the session recovers by itself from a broken connection. */
  after?: (ms: number, work: () => void) => () => void;
  online?: () => boolean;
  loadTimings?: (chapter: number, reciter: ReciterId) => Promise<AyahTiming[]>;
  create: (url: string) => MediaTrack;
  offlineSurahUrl?: (chapter: number, reciter: ReciterId) => string | null;
  notify: (snapshot: AudioSnapshot) => void;
}
export class AudioSession {
  private ports: AudioPorts;
  private queue: string[] = [];
  private track: MediaTrack | null = null;
  private off: Array<() => void> = [];
  private generation = 0;
  private attempt = 0;
  private wantsPlayback = false;
  private atBoundary = false;
  private chapter = 0;
  private timings: AyahTiming[] = [];
  private stopAt: number | null = null;
  private repeatedAyahIndex = -1;
  private stoppedAtAyah = false;
  private pendingPosition: number | null = null;
  private expectedDuration = 0;
  private resumeNotice = "";
  private failures = 0;
  private cancelRetry: (() => void) | null = null;
  private cancelWatch: (() => void) | null = null;
  private heardAt = 0;
  private recovering = false;
  private state: AudioSnapshot = {
    phase: "idle",
    clip: null,
    mode: "ayah",
    timingsReady: false,
    position: 0,
    duration: 0,
    ref: null,
    index: 0,
    total: 0,
    reciter: "alafasy",
    repeat: 1,
    iteration: 1,
    stopAfterAyah: false,
    message: "Choose a reciter, then tap Listen beside an ayah or passage.",
  };
  constructor(ports: AudioPorts) {
    this.ports = ports;
  }
  get snapshot(): AudioSnapshot {
    return { ...this.state };
  }
  private notify() {
    this.ports.notify(this.snapshot);
  }
  private get loaded() {
    return this.queue.length > 0;
  }
  private quiet() {
    this.recovering = false;
    this.cancelRetry?.();
    this.cancelWatch?.();
    this.cancelRetry = this.cancelWatch = null;
  }
  private release() {
    this.quiet();
    this.off.forEach((off) => off());
    this.off = [];
    this.track?.dispose();
    this.track = null;
  }
  /**
   * A recording that stands still for 12 seconds is asked for again. Weak
   * connections often leave a player "loading" for ever without any error.
   */
  private watch() {
    this.cancelWatch?.();
    const from = this.track?.currentTime ?? 0;
    this.cancelWatch =
      this.ports.after?.(12_000, () => {
        this.cancelWatch = null;
        const track = this.track;
        if (!track || !this.wantsPlayback) return;
        if (!track.paused && (track.currentTime ?? 0) !== from) this.watch();
        else this.recover();
      }) ?? null;
  }
  /** Tries again at the same place, then with another source. */
  private recover(): boolean {
    if (!this.ports.after || !this.loaded || this.state.clip?.kind === "voice")
      return false;
    if (this.cancelRetry) return true;
    const waiting = this.ports.online?.() === false;
    if (!waiting && ++this.failures > 4) return false;
    this.cancelWatch?.();
    this.cancelWatch = null;
    this.heardAt = Math.max(
      this.pendingPosition ?? 0,
      this.track?.currentTime ?? 0,
      this.state.position,
    );
    this.state.phase = "loading";
    this.state.message = waiting
      ? "No internet. The recording continues when you are back online."
      : "The connection is weak. Trying again…";
    this.notify();
    this.recovering = true;
    if (waiting) return true;
    this.cancelRetry = this.ports.after(
      [300, 1000, 2000, 4000][this.failures - 1],
      () => {
        this.cancelRetry = null;
        this.reopen();
      },
    );
    return true;
  }
  private reopen() {
    if (this.state.mode === "surah" && this.failures > 2) {
      // The whole-surah recording does not answer: go on ayah by ayah.
      this.state.mode = "ayah";
      this.state.timingsReady = false;
      this.timings = [];
      this.stopAt = null;
      this.repeatedAyahIndex = -1;
      this.heardAt = 0;
    }
    this.pendingPosition = this.heardAt > 1 ? this.heardAt : null;
    this.open(true);
  }
  /** Called when the device is online again. */
  reconnect() {
    if (this.wantsPlayback && this.state.phase === "loading") {
      this.failures = 0;
      this.quiet();
      this.reopen();
    }
  }
  private fail(error: unknown) {
    const denied = (error as { name?: string })?.name === "NotAllowedError";
    if (!denied && this.recover()) return;
    this.quiet();
    this.wantsPlayback = false;
    this.state.phase = denied ? "paused" : "error";
    this.state.message = denied
      ? "Tap Play in the audio controls to allow browser playback."
      : this.state.clip?.kind === "voice"
        ? "This phone has no working Arabic voice. You can add one in its text-to-speech settings."
        : this.state.mode === "clip"
          ? "This recording could not be played. Check your internet connection, then try again."
          : "This recording could not be played. Check your internet connection, then Retry or choose another reciter.";
    this.notify();
  }
  private playTrack() {
    this.stoppedAtAyah = false;
    const track = this.track;
    if (!track) return;
    this.wantsPlayback = true;
    this.state.phase = "loading";
    this.state.message = "Loading the selected recording…";
    this.notify();
    this.watch();
    const token = this.generation,
      attempt = ++this.attempt;
    try {
      void Promise.resolve(track.play()).then(
        () => {
          if (
            token !== this.generation ||
            attempt !== this.attempt ||
            !this.wantsPlayback
          )
            return;
          this.state.phase = "playing";
          this.state.message =
            this.resumeNotice || "Playing the original recording.";
          this.notify();
        },
        (error) => {
          if (token === this.generation && attempt === this.attempt)
            this.fail(error);
        },
      );
    } catch (error) {
      if (token === this.generation && attempt === this.attempt)
        this.fail(error);
    }
  }
  private open(autoplay: boolean) {
    const resumeAt =
      this.state.mode === "surah"
        ? (this.pendingPosition ?? this.state.position)
        : (this.pendingPosition ?? 0);
    if (resumeAt > 0) this.pendingPosition = resumeAt;
    const token = ++this.generation;
    this.attempt++;
    this.stoppedAtAyah = false;
    this.release();
    this.wantsPlayback = autoplay;
    this.state.ref = this.state.clip
      ? null
      : (this.queue[this.state.index] ?? null);
    this.state.total = this.queue.length;
    if (!this.loaded) {
      this.state.phase = "idle";
      this.notify();
      return;
    }
    if (this.state.mode !== "surah") {
      this.state.position = resumeAt;
      this.state.duration = 0;
    }
    this.state.phase = autoplay ? "loading" : "paused";
    this.state.message = autoplay
      ? "Loading the selected recording…"
      : "Paused. Tap Play to listen.";
    try {
      const local =
        this.state.mode === "surah"
          ? (this.ports.offlineSurahUrl?.(this.chapter, this.state.reciter) ??
            null)
          : null;
      const clip = this.state.clip;
      const ayah = (ref: string) =>
        // Every second try asks the other source.
        (this.failures % 2 ? backupAudioUrl : audioUrl)(
          ref,
          this.state.reciter,
        );
      const track =
        clip?.kind === "voice"
          ? this.ports.speak!(clip.source)
          : this.ports.create(
              clip
                ? clip.source
                : this.state.mode === "surah"
                  ? (local ?? fullSurahUrl(this.chapter, this.state.reciter))
                  : ayah(this.state.ref!),
            );
      this.track = track;
      if (this.state.mode === "surah") {
        this.timings = [];
        this.stopAt = null;
        this.repeatedAyahIndex = -1;
        this.state.stopAfterAyah = false;
        this.state.timingsReady = false;
        if (!local)
          void this.ports
            .loadTimings?.(this.chapter, this.state.reciter)
            .then((rows) => {
              if (token !== this.generation) return;
              this.timings = rows;
              this.state.timingsReady = rows.length === this.queue.length;
              this.updateTime();
            })
            .catch(() => {
              if (token === this.generation) {
                this.state.timingsReady = false;
                this.notify();
              }
            });
      }
      const on = (event: TrackEvent, handler: () => void) =>
        this.off.push(
          track.on(event, () => {
            if (token === this.generation && this.track === track) handler();
          }),
        );
      on("timeupdate", () => this.updateTime());
      on("loadedmetadata", () => {
        if (resumeAt > 0 && this.pendingPosition !== null) {
          const duration = track.duration;
          if (!Number.isFinite(duration) || !duration || duration <= 0) return;
          const changed =
            this.expectedDuration > 0 &&
            Math.abs(duration - this.expectedDuration) > 8;
          this.pendingPosition = null;
          this.expectedDuration = duration;
          this.resumeNotice = changed
            ? "The recording duration changed. Playing from the beginning."
            : "";
          track.seek?.(
            changed ? 0 : Math.max(0, Math.min(resumeAt, duration - 0.1)),
          );
          if (changed) this.state.message = this.resumeNotice;
          else if (this.state.phase === "playing")
            this.state.message = "Playing the original recording.";
        }
        this.updateTime();
      });
      on("seeking", () => {
        if (this.state.mode === "surah" && this.stopAt !== null) {
          this.stopAt = null;
          this.state.stopAfterAyah = false;
          this.notify();
        }
      });
      on("playing", () => {
        if (track.paused) return;
        if (this.atBoundary) {
          this.play();
          return;
        }
        this.stoppedAtAyah = false;
        this.wantsPlayback = true;
        this.state.phase = "playing";
        this.state.message =
          this.resumeNotice || "Playing the original recording.";
        this.notify();
        this.watch();
        const next = this.queue[this.state.index + 1];
        if (this.state.mode === "ayah" && next && this.ports.warm)
          this.ports.warm(ayah(next));
      });
      on("pause", () => {
        // Browsers also report a pause after a failed download.
        if (
          !track.paused ||
          track.ended ||
          this.recovering ||
          this.state.phase === "error"
        )
          return;
        this.quiet();
        this.wantsPlayback = false;
        this.attempt++;
        this.state.phase = "paused";
        this.state.message = this.stoppedAtAyah
          ? "Finished this ayah. Continue when you choose."
          : "Paused. Tap Play to continue.";
        this.notify();
      });
      on("waiting", () => {
        if (this.wantsPlayback && !this.recovering) {
          this.watch();
          this.state.phase = "loading";
          this.state.message =
            "Buffering the recording… Audio needs an internet connection.";
          this.notify();
        }
      });
      on("error", () => {
        if (this.wantsPlayback) this.fail(Error("media"));
      });
      on("ended", () => {
        if (!this.wantsPlayback) return;
        this.quiet();
        this.failures = 0;
        this.pendingPosition = null;
        if (this.state.mode === "surah") {
          this.wantsPlayback = false;
          this.stopAt = null;
          this.state.stopAfterAyah = false;
          this.state.phase = "ended";
          this.state.message = "Surah finished. Replay when you choose.";
          this.notify();
          return;
        }
        if (this.state.stopAfterAyah) {
          this.state.stopAfterAyah = false;
          this.wantsPlayback = false;
          this.atBoundary = this.state.index + 1 < this.queue.length;
          this.state.phase = this.atBoundary ? "paused" : "ended";
          this.state.message = this.atBoundary
            ? "Finished this ayah. Continue when you choose."
            : "Passage finished. Replay when you choose.";
          this.notify();
          return;
        }
        if (
          this.state.repeat === "loop" ||
          this.state.iteration < this.state.repeat
        ) {
          this.state.iteration++;
          this.open(true);
        } else if (this.state.index + 1 < this.queue.length) {
          this.state.index++;
          this.state.iteration = 1;
          this.open(true);
        } else {
          this.wantsPlayback = false;
          this.state.phase = "ended";
          this.state.message = "Passage finished. Replay when you choose.";
          this.notify();
        }
      });
      if (autoplay) this.playTrack();
      else this.notify();
    } catch (error) {
      this.fail(error);
    }
  }
  private updateTime() {
    if (!this.track) return;
    const now = this.track.currentTime ?? 0;
    // Ten seconds of sound after a retry: the connection is good again.
    if (this.failures && now > this.heardAt + 10) this.failures = 0;
    this.state.position = this.pendingPosition ?? now;
    this.state.duration = Number.isFinite(this.track.duration)
      ? this.track.duration!
      : 0;
    if (this.state.mode !== "surah") {
      this.notify();
      return;
    }
    if (
      this.state.duration &&
      this.timings.length &&
      Math.abs(this.timings.at(-1)!.end - this.state.duration) > 8
    ) {
      this.timings = [];
      this.state.timingsReady = false;
      this.state.stopAfterAyah = false;
      this.stopAt = null;
      this.repeatedAyahIndex = -1;
      this.state.iteration = 1;
    }
    if (
      this.stopAt !== null &&
      this.state.position >= this.stopAt &&
      this.wantsPlayback
    ) {
      const end = this.stopAt;
      this.stopAt = null;
      this.state.stopAfterAyah = false;
      this.pause(true);
      this.repeatedAyahIndex = -1;
      this.state.iteration = 1;
      this.track.seek?.(end);
      this.state.message = "Finished this ayah. Continue when you choose.";
      this.notify();
      return;
    }
    const row = this.timings.findLast((r) => r.start <= this.state.position);
    if (row && this.state.timingsReady && this.state.repeat !== 1) {
      if (this.repeatedAyahIndex < 0) {
        this.repeatedAyahIndex = row.ayah - 1;
        this.state.iteration = 1;
      }
      const repeated = this.timings[this.repeatedAyahIndex];
      if (
        repeated &&
        this.wantsPlayback &&
        !this.state.stopAfterAyah &&
        this.state.position >= repeated.end &&
        (this.state.repeat === "loop" ||
          this.state.iteration < this.state.repeat)
      ) {
        this.state.iteration++;
        this.state.index = repeated.ayah - 1;
        this.state.ref = `${this.chapter}:${repeated.ayah}`;
        this.state.position = repeated.start;
        this.track.seek?.(repeated.start);
        this.notify();
        return;
      }
      if (row.ayah - 1 !== this.repeatedAyahIndex) {
        this.repeatedAyahIndex = row.ayah - 1;
        this.state.iteration = 1;
      }
    }
    if (row) {
      this.state.index = row.ayah - 1;
      this.state.ref = `${this.chapter}:${row.ayah}`;
    }
    this.notify();
  }
  startSurah(
    chapter: number,
    options: { reciter?: ReciterId; position?: number; duration?: number } = {},
  ) {
    const reciter = validateReciter(options.reciter ?? this.state.reciter),
      position = options.position ?? 0;
    fullSurahUrl(chapter, reciter);
    if (
      !Number.isFinite(position) ||
      position < 0 ||
      position > 18000 ||
      (options.duration !== undefined &&
        (!Number.isFinite(options.duration) ||
          options.duration <= 0 ||
          options.duration > 18000))
    )
      throw Error("Choose a valid listening position.");
    this.fresh();
    this.state.reciter = reciter;
    this.pendingPosition = position > 0 ? position : null;
    this.expectedDuration = options.duration ?? 0;
    this.resumeNotice = "";
    this.chapter = chapter;
    this.queue = queueForSurah(`${chapter}:1`);
    this.state.mode = "surah";
    this.atBoundary = false;
    this.state.index = 0;
    this.state.iteration = 1;
    this.state.repeat = 1;
    this.repeatedAyahIndex = -1;
    this.state.position = position;
    this.state.duration = 0;
    this.open(true);
  }
  private fresh() {
    this.quiet();
    this.failures = 0;
    this.heardAt = 0;
    this.state.clip = null;
  }
  /** The adhan, or a dua: one sound, with the same controls. */
  startClip(clip: Clip) {
    if (!clip.source || (clip.kind === "voice" && !this.ports.speak))
      throw Error("This sound is not available on this device.");
    this.start(["1:1"], clip);
  }
  seek(seconds: number) {
    if (!this.track?.seek || !Number.isFinite(seconds)) return;
    this.pendingPosition = null;
    if (this.state.mode === "surah") {
      this.stopAt = null;
      this.state.stopAfterAyah = false;
      this.repeatedAyahIndex = -1;
      this.state.iteration = 1;
    }
    this.track.seek(
      Math.max(0, Math.min(seconds, this.state.duration || seconds)),
    );
    this.updateTime();
  }
  start(refs: readonly string[], clip: Clip | null = null) {
    const queue = validateQueue(refs);
    this.fresh();
    this.state.clip = clip;
    this.pendingPosition = null;
    this.expectedDuration = 0;
    this.resumeNotice = "";
    this.queue = queue;
    this.repeatedAyahIndex = -1;
    this.state.mode = clip ? "clip" : "ayah";
    if (clip) this.state.repeat = 1;
    this.timings = [];
    this.stopAt = null;
    this.state.position = 0;
    this.state.duration = 0;
    this.atBoundary = false;
    this.state.stopAfterAyah = false;
    this.state.index = 0;
    this.state.iteration = 1;
    this.open(true);
  }
  play() {
    if (!this.queue.length) return;
    if (this.state.phase === "error") this.failures = 0;
    if (
      this.state.mode === "surah" &&
      this.state.phase === "ended" &&
      this.track?.seek
    ) {
      this.seek(0);
      this.playTrack();
      return;
    }
    if (this.atBoundary) {
      this.atBoundary = false;
      this.state.index++;
      this.state.iteration = 1;
      this.open(true);
    } else if (this.state.phase === "ended") {
      this.state.index = 0;
      this.state.iteration = 1;
      this.open(true);
    } else if (!this.track || this.state.phase === "error") this.open(true);
    else this.playTrack();
  }
  pause(atAyahBoundary = false) {
    this.stoppedAtAyah = atAyahBoundary;
    const retrying = this.recovering;
    this.quiet();
    this.wantsPlayback = false;
    this.attempt++;
    this.track?.pause();
    // The broken recording is opened again when the user taps Play.
    if (retrying) {
      this.pendingPosition = this.heardAt > 1 ? this.heardAt : null;
      this.release();
    }
    if (this.queue.length) {
      this.state.phase = "paused";
      this.state.message = "Paused. Tap Play to continue.";
      this.notify();
    }
  }
  stop() {
    this.fresh();
    this.pendingPosition = null;
    this.expectedDuration = 0;
    this.resumeNotice = "";
    this.generation++;
    this.attempt++;
    this.wantsPlayback = false;
    this.release();
    this.queue = [];
    this.timings = [];
    this.stopAt = null;
    this.repeatedAyahIndex = -1;
    this.state.timingsReady = false;
    this.state.position = 0;
    this.state.duration = 0;
    this.atBoundary = false;
    this.state = {
      ...this.state,
      phase: "idle",
      mode: "ayah",
      stopAfterAyah: false,
      ref: null,
      index: 0,
      total: 0,
      iteration: 1,
      message: "Audio stopped. Choose an ayah or passage to listen again.",
    };
    this.notify();
  }
  next() {
    if (this.state.mode === "surah") {
      const row = this.timings[this.state.index + 1];
      if (row) this.seek(row.start);
      return;
    }
    if (this.state.index + 1 >= this.queue.length) return;
    this.atBoundary = false;
    this.failures = 0;
    this.pendingPosition = null;
    const play = this.state.phase !== "paused";
    this.state.index++;
    this.state.iteration = 1;
    this.open(play);
  }
  previous() {
    if (this.state.mode === "surah") {
      const row = this.timings[Math.max(0, this.state.index - 1)];
      if (row) this.seek(row.start);
      return;
    }
    if (this.state.index === 0 || !this.queue.length) return;
    this.atBoundary = false;
    this.failures = 0;
    this.pendingPosition = null;
    const play = this.state.phase !== "paused";
    this.state.index--;
    this.state.iteration = 1;
    this.open(play);
  }
  setReciter(value: ReciterId) {
    const reciter = validateReciter(value);
    if (reciter === this.state.reciter) return;
    const play = ["playing", "loading", "error"].includes(this.state.phase);
    this.state.reciter = reciter;
    this.failures = 0;
    this.pendingPosition = null;
    this.expectedDuration = 0;
    this.resumeNotice = "";
    if (this.state.mode === "surah") {
      this.state.index = 0;
      this.state.position = 0;
      this.state.duration = 0;
    }
    this.state.iteration = 1;
    this.repeatedAyahIndex = -1;
    if (this.state.clip) this.notify();
    else if (this.queue.length) this.open(play);
    else this.notify();
  }
  setStopAfterAyah(value: boolean) {
    if (this.state.mode === "surah") {
      this.updateTime();
      const row = this.timings[this.state.index];
      this.stopAt = value && row && this.state.timingsReady ? row.end : null;
      this.state.stopAfterAyah = this.stopAt !== null;
    } else this.state.stopAfterAyah = value === true;
    this.notify();
  }
  setRepeat(value: RepeatCount) {
    this.state.repeat = validateRepeat(value);
    this.state.iteration = 1;
    this.repeatedAyahIndex =
      this.state.mode === "surah" &&
      this.state.timingsReady &&
      this.state.repeat !== 1
        ? this.state.index
        : -1;
    this.notify();
  }
}
