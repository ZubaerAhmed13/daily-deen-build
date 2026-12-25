import type { MediaTrack, TrackEvent } from "./session.ts";

/**
 * The device's own Arabic voice, with the controls of a recording. It is a
 * computer voice, so it reads duas only, never the Qur'an, and only where the
 * device has an Arabic voice. Nothing is sent anywhere.
 */
export const arabicVoice = (): SpeechSynthesisVoice | undefined =>
  "speechSynthesis" in window
    ? speechSynthesis
        .getVoices()
        .filter((voice) => /^ar\b/i.test(voice.lang) && voice.localService)
        .sort(
          (a, b) =>
            Number(/ar.SA/i.test(b.lang)) - Number(/ar.SA/i.test(a.lang)),
        )[0]
    : undefined;

export function speechTrack(
  text: string,
  options: { rate: () => number },
): MediaTrack {
  // Line by line: some devices cut long texts off, and pausing is reliable
  // only between two parts.
  const parts = text.split(/[\n.،؛]+/).filter((part) => part.trim());
  const listeners = new Map<TrackEvent, Set<() => void>>();
  const emit = (event: TrackEvent) =>
    listeners.get(event)?.forEach((listener) => listener());
  let at = 0,
    paused = true,
    ended = false,
    run = 0,
    // Kept here because some browsers forget a speech that nothing refers to.
    speech: SpeechSynthesisUtterance | null = null;
  const next = (turn: number, started: () => void, failed: () => void) => {
    const voice = arabicVoice();
    if (!voice) return failed();
    speech = new SpeechSynthesisUtterance(parts[at]);
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = 0.75 * options.rate();
    speech.onstart = () => {
      if (turn !== run) return;
      started();
      emit("playing");
      emit("timeupdate");
    };
    speech.onend = () => {
      if (turn !== run) return;
      if (++at < parts.length) return next(turn, started, failed);
      paused = ended = true;
      emit("ended");
    };
    speech.onerror = () => {
      if (turn === run) failed();
    };
    speechSynthesis.speak(speech);
  };
  const silence = () => {
    run++;
    paused = true;
    speechSynthesis.cancel();
  };
  return {
    get paused() {
      return paused;
    },
    get ended() {
      return ended;
    },
    play: () =>
      new Promise((resolve, reject) => {
        if (ended) at = 0;
        ended = false;
        silence();
        paused = false;
        const turn = run;
        const failed = () => {
          clearTimeout(timer);
          if (turn !== run) return;
          silence();
          reject(Error("voice"));
          emit("error");
        };
        const timer = setTimeout(failed, 6000);
        next(
          turn,
          () => {
            clearTimeout(timer);
            resolve();
          },
          failed,
        );
      }),
    pause: () => {
      if (paused) return;
      silence();
      emit("pause");
    },
    on(event, callback) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(callback);
      return () => listeners.get(event)!.delete(callback);
    },
    dispose: silence,
  };
}
