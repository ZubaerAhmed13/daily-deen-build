/** Every button in the app that starts a sound. They all open one player. */
export const LISTEN_TRIGGERS = [
  "listen",
  "listen-from",
  "listen-surah",
  "listen-dua",
  "audio-options",
  "resume-listening",
  "play-adhan",
  "speak",
  "clip",
]
  .map((name) => `button[data-${name}]`)
  .join();
