import { ADHAN_RECORDING_URL } from "../audio/catalog.ts";
import { addDays } from "../core/dates.ts";
import { L } from "../core/language.ts";
import { getSchedule } from "../core/prayers.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { icon } from "../ui/shared.ts";
import { currentTimingSource, REMINDERS_KEY } from "./consent.ts";
import { validateChoices } from "./schedule.ts";
import type { ReminderPrayer } from "./schedule.ts";

const SOUND_KEY = "islamic-companion.adhan-sound.v1";
const LAST_PRAYER_KEY = "islamic-companion.adhan-last-prayer.v1";
const GRACE_MS = 10_000;
type StorageAccess = Pick<Storage, "getItem" | "setItem">;

export function createAdhanSound(storage: StorageAccess) {
  const enabledOnDevice = () => {
    try {
      return storage.getItem(SOUND_KEY) === "on";
    } catch {
      return false;
    }
  };
  let enabled = enabledOnDevice();
  let armedAt: number | null = null;
  let audio: HTMLAudioElement | null = null;
  let playing: "preview" | "prayer" | null = null;
  let previewTimer: ReturnType<typeof setTimeout> | undefined;
  let playAttempt = 0;
  let playbackFailed = false;
  let saveFailed = false;
  let playedKey = "";
  let panel: HTMLElement | null = null;
  let confirmed = false;
  let notice: HTMLElement | null = null;
  let schedule: {
    date: string;
    settings: Settings;
    table: Timetable | null;
    prayers: { id: ReminderPrayer; at: number; key: string }[];
  } | null = null;

  function paint() {
    if (notice) {
      notice.hidden = playing !== "prayer";
      notice.querySelector("strong")!.textContent = L(
        "Adhan is playing",
        "আজান চলছে",
      );
      notice.querySelector("button")!.textContent = L(
        "Stop Adhan",
        "আজান থামান",
      );
    }
    if (!panel?.isConnected) return;
    const checkbox = panel.querySelector<HTMLInputElement>("#reminder-adhan")!;
    checkbox.checked = enabled;
    checkbox.disabled = !confirmed && !enabled;
    const preview = panel.querySelector<HTMLButtonElement>("#preview-adhan")!;
    preview.disabled = playing === "prayer";
    preview.textContent =
      playing === "preview"
        ? L("Stop preview", "নমুনা থামান")
        : L("Preview Adhan", "আজানের নমুনা শুনুন");
    const status = panel.querySelector("#prayer-sound-status")!;
    const detail = saveFailed
      ? L(
          "The sound choice could not be saved.",
          "আজানের পছন্দ সংরক্ষণ করা যায়নি।",
        )
      : playbackFailed
        ? L(
            "Adhan could not play. Check your connection and try the preview.",
            "আজান চালানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার নমুনা চালান।",
          )
        : !confirmed
          ? L(
              "Confirm your location to schedule Adhan.",
              "আজানের জন্য অবস্থান নিশ্চিত করুন।",
            )
          : enabled
            ? armedAt === null
              ? L(
                  "Tap Preview Adhan to activate sound for this visit.",
                  "এই সেশনে আজান চালু করতে নমুনা শুনুন।",
                )
              : L(
                  "Adhan is ready while the app is visible.",
                  "অ্যাপ সামনে খোলা থাকলে আজান বাজবে।",
                )
            : "";
    if (status.textContent !== detail) status.textContent = detail;
  }

  function finish() {
    ++playAttempt;
    clearTimeout(previewTimer);
    playing = null;
    paint();
  }

  function stop() {
    finish();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }

  function play(kind: "preview" | "prayer") {
    if (!audio) {
      audio = document.createElement("audio");
      audio.hidden = true;
      audio.preload = "none";
      audio.src = ADHAN_RECORDING_URL;
      audio.addEventListener("ended", finish);
      audio.addEventListener("error", () => {
        if (!playing) return;
        armedAt = null;
        playbackFailed = true;
        finish();
      });
      audio.addEventListener("pause", () => {
        if (playing && audio?.paused) finish();
      });
      document.body.append(audio);
    }
    if (kind === "prayer" && !notice) {
      notice = document.createElement("aside");
      notice.className = "prayer-sound-now";
      notice.innerHTML =
        '<strong role="status"></strong><button class="button secondary" type="button"></button>';
      notice.querySelector("button")!.addEventListener("click", stop);
      document.body.append(notice);
    }
    if (audio.error) audio.load();
    playbackFailed = false;
    playing = kind;
    const attempt = ++playAttempt;
    audio.currentTime = 0;
    paint();
    void audio.play().then(
      () => {
        if (attempt !== playAttempt || kind !== "preview") return;
        armedAt = Date.now();
        previewTimer = setTimeout(stop, 6000);
        paint();
      },
      () => {
        if (attempt !== playAttempt) return;
        armedAt = null;
        playbackFailed = true;
        finish();
      },
    );
  }

  function selected(prayer: ReminderPrayer): boolean {
    try {
      const stored = storage.getItem(REMINDERS_KEY);
      return (
        !stored ||
        validateChoices(JSON.parse(stored).choices).prayers.includes(prayer)
      );
    } catch {
      return false;
    }
  }

  function tick(
    now: Date,
    date: string,
    settings: Settings,
    table: Timetable | null,
  ) {
    const recitationOpen = document.body.classList.contains(
      "recitation-expanded",
    );
    if (recitationOpen && playing === "prayer") stop();
    const activation = armedAt;
    if (
      !enabled ||
      activation === null ||
      recitationOpen ||
      document.hidden ||
      !document.hasFocus()
    )
      return;
    if (
      schedule?.date !== date ||
      schedule.settings !== settings ||
      schedule.table !== table
    ) {
      try {
        const prayers = [addDays(date, -1), date].flatMap((day) =>
          (getSchedule(day, settings, table)?.events ?? []).flatMap((event) =>
            event.isPrayer && event.at
              ? [
                  {
                    id: event.id as ReminderPrayer,
                    at: event.at.getTime(),
                    key: day + ":" + event.id,
                  },
                ]
              : [],
          ),
        );
        schedule = { date, settings, table, prayers };
      } catch {
        schedule = { date, settings, table, prayers: [] };
      }
    }
    const time = now.getTime();
    const prayer = schedule.prayers.find(
      (event) =>
        event.at >= activation &&
        event.at <= time &&
        event.at > time - GRACE_MS,
    );
    if (!prayer || playedKey === prayer.key) return;
    const activeSettings =
      settings.mode === "published" && table
        ? { ...settings, location: table.location }
        : settings;
    if (
      !selected(prayer.id) ||
      !currentTimingSource(storage, activeSettings, table)
    )
      return;
    playedKey = prayer.key;
    try {
      if (storage.getItem(LAST_PRAYER_KEY) === prayer.key) return;
      storage.setItem(LAST_PRAYER_KEY, prayer.key);
    } catch {
      /* The in-memory claim still prevents duplicate playback in this tab. */
    }
    if (
      playing ||
      [...document.querySelectorAll<HTMLMediaElement>("audio, video")].some(
        (media) => !media.paused && !media.ended,
      )
    )
      return;
    play("prayer");
  }

  function mount(host: HTMLElement, locationConfirmed: boolean) {
    confirmed = locationConfirmed;
    host.insertAdjacentHTML(
      "afterbegin",
      `<section class="card prayer-sound-card" aria-labelledby="prayer-sound-heading"><div class="prayer-sound-header"><span class="prayer-sound-icon" aria-hidden="true">${icon("bell")}</span><div><h2 id="prayer-sound-heading">${L("Prayer notification sound", "সালাতের বিজ্ঞপ্তির শব্দ")}</h2></div></div><div class="prayer-sound-options"><label class="check-label"><input id="reminder-adhan" type="checkbox" aria-describedby="prayer-sound-help"> ${L("Adhan at prayer start", "সালাতের শুরুতে আজান")}</label><button id="preview-adhan" class="button secondary" type="button"></button></div><p id="prayer-sound-help" class="small">${L("Plays while the app is open.", "অ্যাপ খোলা থাকলে বাজে।")}</p><p id="prayer-sound-status" class="small" role="status"></p></section>`,
    );
    panel = host.querySelector(".prayer-sound-card");
    const input = panel!.querySelector<HTMLInputElement>("#reminder-adhan")!;
    input.addEventListener("change", () => {
      saveFailed = false;
      try {
        storage.setItem(SOUND_KEY, input.checked ? "on" : "off");
        enabled = input.checked;
        if (!enabled && playing === "prayer") stop();
      } catch {
        saveFailed = true;
      }
      paint();
    });
    panel!.querySelector("#preview-adhan")!.addEventListener("click", () => {
      if (playing) stop();
      else play("preview");
    });
    paint();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) stop();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== null && event.key !== SOUND_KEY) return;
    enabled = enabledOnDevice();
    if (!enabled && playing === "prayer") stop();
    paint();
  });

  return { mount, tick };
}
