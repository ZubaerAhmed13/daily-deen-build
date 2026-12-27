import { hear, native } from "./native/bridge.ts";
import type { createAdhanSound } from "./reminders/adhan-sound.ts";
import { mountContinuations, paintContinuations } from "./ui/continuation.ts";
import {
  enableReminders,
  mountReminders,
  refreshReminders,
  showReminderStatus,
} from "./reminders/client.ts";
import { mountLocalization, translateText } from "./ui/localize.ts";
import {
  setLanguage,
  getLanguage,
  locale,
  L,
  LANGUAGE_KEY,
} from "./core/language.ts";
import { homeExtras, mountHomeExtras } from "./ui/home-extras.ts";
import { namesView, mountNames } from "./learning/names.ts";
import { learningView, mountLearning } from "./learning/view.ts";
import { inMuslimLand } from "./core/muslim-lands.ts";
import { mosqueForm, mountMosque } from "./ui/mosque.ts";
import { recoveryPanel, mountRecovery } from "./ui/recovery.ts";
import { methodDescription } from "./core/methods.ts";
import "./style.css";
import "./golden-gate.css";
import "./settings-experience.css";
import "./settings-detail.css";
import "./library-hub.css";
import "./duas-experience.css";
import "./reader.css";
import "./today-simple.css";
import "./today-elegant.css";
import "./vibrant-colors.css";
import "./companion-theme.css";
import "./appearance.css";
import "./mobile-refinement.css";
import "./elegance.css";
import "./shell.css";
import "./now.css";
import "./simple.css";
import "./pages.css";
import "./today-daily.css";

import { TravelDraft } from "./core/travel-view.ts";
import { LocationChoice, sameCity } from "./core/location-choice.ts";
import { displayLocationName } from "./core/location-label.ts";
import { mountPlaceSearch } from "./ui/place-search.ts";
import { TravelController, readTravel, saveTravel } from "./core/travel.ts";
import type { TravelStatus } from "./core/travel.ts";
import { mountRecords } from "./planner/record-view.ts";
import { libraryView } from "./library/view.ts";
import { CATEGORIES, halalHome, offerHalal } from "./library/categories.ts";
import { readLibraryState } from "./library/state.ts";

import { mountPwa, startPwa } from "./pwa.ts";
import { arrive, holding, leave, mountPlaces } from "./ui/places.ts";
import { LISTEN_TRIGGERS } from "./audio/triggers.ts";
import { liveCompassPanel, qiblaHelpView } from "./ui/compass.ts";
import { mountAppearance } from "./ui/appearance.ts";
import {
  addDays,
  dateKey,
  formatTime,
  friendlyDate,
  readClock,
  setClock,
  validDate,
} from "./core/dates.ts";
import {
  defaults,
  readSettings,
  saveSettings,
  applySettingsEdit,
  SETTINGS_KEY,
  TABLE_KEY,
} from "./core/settings.ts";
import { validateSettings } from "./core/settings.ts";
import { validateLocation } from "./core/location.ts";
import { getSchedule, nextPrayer } from "./core/prayers.ts";
import { place } from "./core/place.ts";
import { spanNow } from "./core/prayer-now.ts";
import { parseTimetable } from "./core/timetable.ts";
import type { Settings, Timetable } from "./core/types.ts";
import { EVENT_IDS, LABELS } from "./core/types.ts";
import { todayView, timetableView, locationSetup } from "./ui/views.ts";
import { settingsView, settingsSection } from "./ui/preferences.ts";
import {
  showSettingsNavigationGuard,
  settingsFormSnapshot,
} from "./ui/settings-navigation.ts";
import { esc, icon } from "./ui/shared.ts";
const storage = {
  getItem: (key: string) => localStorage.getItem(key),
  setItem: (key: string, value: string) => localStorage.setItem(key, value),
};
let adhanSound: ReturnType<typeof createAdhanSound> | undefined;
const loaded = readSettings(storage);
let locationConfirmed = loaded.confirmed;
let settings = loaded.settings,
  notice = loaded.warning ?? "",
  table: Timetable | null = null,
  unreadableTable = false;
const locationChoice = new LocationChoice(
  () => settings.location,
  () => locationConfirmed,
);
let lastPosition: GeolocationPosition | null = null;
let travelEnabled = readTravel(storage);
let travelStorageWarning = "";
const travelDraft = new TravelDraft();
let travelStatus: TravelStatus = {
  phase: "waiting",
  detail:
    "Saved location in use. Travel mode checks while visible; updates pause in Settings.",
};
let explicitTravelPending = false;
let importGeneration = 0,
  locationRevision = 0;
try {
  const raw = storage.getItem(TABLE_KEY);
  if (raw !== null) {
    try {
      table = parseTimetable(raw);
    } catch {
      unreadableTable = true;
      throw Error("Saved timetable unreadable");
    }
  }
} catch {
  notice =
    "Your saved timetable could not be read. The original is protected. Download a backup and recover it in Settings; published dates remain unavailable.";
}
function active(): Settings {
  return settings.mode === "published" && table
    ? { ...settings, location: table.location }
    : settings;
}
let today = dateKey(new Date(), active().location.timeZone),
  selectedDate = today;
const root = document.querySelector<HTMLDivElement>("#app")!;
const currentTheme = mountAppearance(root, storage);
const nav = [
  ["today", "Today", "house"],
  ["timetable", "Timetable"],
  ["qibla", "Qibla", "compass"],
  ["help", "Compass help"],
  ["library", "More", "layout-grid"],
  ["quran", "Qur’an", "book-open"],
  ["duas", "Duas"],
  ["ramadan", "Ramadan"],
  ["zakat", "Zakat"],
  ["dhikr", "Dhikr", "orbit"],
  ["tracker", "Prayer history"],
  ["dates", "Date converter"],
  ["calendar", "Prayer calendar"],
  ["settings", "Settings", "settings"],
  ["guide", "Prayer guide"],
  ["alifba", "AlifBa"],
  ["hadith", "Hadith"],
  ["imam", "Imam guidance"],
  ["names", "Beautiful names"],
  ["verses", "Saved verses"],
  ["adhkar", "Daily adhkar"],
  ["goals", "My goals"],
  ["days", "Special days"],
  ["privacy", "Privacy"],
  ["references", "References"],
  ["halal", "Halal check"],
  ["ask", "Ask"],
];
/** Opened from the library or settings, and loaded only then. */
const COMPANION = ["adhkar", "goals", "days", "privacy", "references", "ask"];
/** Five tabs on a phone; a wide screen has room for Settings as well. */
const TABS = ["today", "quran", "qibla", "dhikr", "library", "settings"];
function routePath(): string {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return location.hash.slice(1);
  }
}
const couldNotOpen = () => L("Could not open.", "খোলা যায়নি।");
/** Where halal food is the rule, the halal check is neither shown nor run. */
const halalHere = () =>
  !inMuslimLand(
    locationConfirmed
      ? active().location.timeZone
      : Intl.DateTimeFormat().resolvedOptions().timeZone,
  );
function route(): string {
  const key = routePath().split("/")[0];
  if (key === "halal" && !halalHere()) {
    location.replace("#library");
    return "library";
  }
  return nav.some((n) => n[0] === key) ? key : "today";
}
function updateTravelStatus(status: TravelStatus) {
  travelStatus = status;
  const el = document.querySelector("#travel-status, #compass-location-status");
  if (el && settings.mode === "calculated") el.textContent = travelDetail();
  const compassNotice = document.querySelector("#qibla-location-notice");
  if (compassNotice)
    compassNotice.textContent =
      status.phase !== "error" || settings.mode !== "calculated"
        ? ""
        : locationConfirmed
          ? L(
              "Location unavailable. Using saved place.",
              "অবস্থান পাওয়া যায়নি। সংরক্ষিত স্থান ব্যবহার করা হচ্ছে।",
            )
          : L(
              "Location unavailable. Choose your place above.",
              "অবস্থান পাওয়া যায়নি। উপরে আপনার স্থান বাছুন।",
            );
  const refresh = document.querySelector<HTMLButtonElement>("#refresh-travel");
  if (refresh)
    refresh.disabled = status.phase === "checking" || travelDraft.active;
}
function travelDetail(): string {
  if (settings.mode === "published")
    return "Travel updates are paused. Your imported timetable keeps its own location.";
  if (route() === "settings")
    return "Travel updates pause here so your edits stay safe. Return to Today to refresh.";
  if (travelDraft.active)
    return "Travel updates pause while you use this form. Your selected location stays in use. Change page to resume location checks.";
  const stamp = travelStatus.checkedAt
    ? L(
        ` Last checked ${formatTime(new Date(travelStatus.checkedAt), active().location.timeZone)} (${active().location.timeZone}).`,
        ` সর্বশেষ যাচাই ${formatTime(new Date(travelStatus.checkedAt), active().location.timeZone)} (${active().location.timeZone})।`,
      )
    : "";
  return travelStatus.detail + stamp;
}
const travel = new TravelController({
  now: () => Date.now(),
  canRefresh: () =>
    !document.hidden &&
    route() !== "settings" &&
    settings.mode === "calculated" &&
    !travelDraft.active &&
    !locationChoice.pending,
  permission: async () =>
    navigator.permissions
      ? (await navigator.permissions.query({ name: "geolocation" })).state
      : "unknown",
  locate: () =>
    new Promise((resolve, reject) => {
      if (lastPosition && Date.now() - lastPosition.timestamp <= 60000) {
        resolve(lastPosition);
        return;
      }
      if (!navigator.geolocation) {
        reject(Error("Location is not supported by this browser."));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          lastPosition = position;
          resolve(position);
        },
        reject,
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000,
        },
      );
    }),
  status: updateTravelStatus,
  propose: (location, accuracy) => {
    const differentCity = locationChoice.propose(location, accuracy);
    if (differentCity) paintLocationChoice();
    return differentCity;
  },
});
travel.setEnabled(travelEnabled);
function invalidateLocation() {
  locationChoice.invalidate();
  travel.invalidate();
  paintLocationChoice();
}
function paintLocationChoice() {
  const host = root.querySelector<HTMLElement>("#location-confirmation");
  if (!host) return;
  const candidate = locationChoice.pending;
  host.innerHTML = candidate
    ? `<section class="location-confirmation card" aria-label="${L("Confirm new city", "নতুন শহর নিশ্চিত করুন")}"><h2>${L("New city detected", "নতুন শহর শনাক্ত হয়েছে")}</h2><p class="location-city-name" data-no-translate>${esc(candidate.location.name)}</p><div class="form-actions"><button id="accept-location" type="button" class="button primary">${L("Use this location", "এই অবস্থান ব্যবহার করুন")}</button><button id="reject-location" type="button" class="text-button">${L("Not now", "এখন নয়")}</button></div></section>`
    : "";
  host.querySelector("#accept-location")?.addEventListener("click", () => {
    const location = locationChoice.accept();
    if (!location) return;
    travel.invalidate();
    settings = { ...settings, location };
    locationConfirmed = true;
    today = dateKey(new Date(), location.timeZone);
    selectedDate = today;
    notice =
      saveSettings(storage, settings) ??
      L("City updated.", "শহর পরিবর্তন হয়েছে।");
    safeRender();
  });
  host.querySelector("#reject-location")?.addEventListener("click", () => {
    locationChoice.reject();
    paintLocationChoice();
  });
}
function message(text: string) {
  notice = text;
  const el = document.querySelector("#status");
  if (el) {
    el.textContent = text;
    el.classList.toggle("has-notice", Boolean(text));
  }
}
function safeRender() {
  try {
    render();
  } catch (error) {
    message(
      error instanceof Error
        ? error.message
        : "Something could not be displayed. Review your settings.",
    );
  }
}
let disposeView: (() => void) | undefined;
let compassActive = false;
let renderedPath = routePath() || "today";
function render() {
  const resumeCompass = route() === "qibla" && compassActive;
  disposeView?.();
  compassActive = resumeCompass;
  disposeView = undefined;
  importGeneration++;
  const s = active(),
    view = route();
  // From the home page straight to the camera, but not again on the way back.
  const scan = view === "halal" && routePath() === "halal/scan";
  if (scan) history.replaceState(history.state, "", "#halal");
  place.location = s.location;
  try {
    place.maghrib =
      getSchedule(today, s, table)?.events.find(({ id }) => id === "maghrib")
        ?.at ?? null;
    const span = spanNow(new Date(), s, table);
    place.prayer =
      span?.kind === "prayer"
        ? span.id
        : (nextPrayer(new Date(), s, table)?.id ?? "fajr");
  } catch {
    place.maghrib = null;
  }
  const section = nav.find(([key]) => key === view) ?? nav[0];
  const sectionTitle = translateText(section[1]);
  const activeNav = TABS.includes(view)
    ? view
    : view === "timetable" || view === "ask"
      ? "today"
      : view === "verses"
        ? "quran"
        : view === "help"
          ? "qibla"
          : view === "privacy"
            ? "settings"
            : "library";
  offerHalal(halalHere());
  const libraryTool = CATEGORIES.find(([key]) => key === view);
  const inner = ["hadith", "days", "guide", "quran", "halal", "ask"].includes(
    view,
  )
    ? routePath().split("/")[1]
    : "";
  const crumb = libraryTool
    ? inner
      ? [view, sectionTitle]
      : view === "quran"
        ? null
        : view === "verses"
          ? ["quran", L("Qur’an", "কুরআন")]
          : ["library", L("More", "আরও")]
    : view === "privacy" || view === "references"
      ? ["settings", L("Settings", "সেটিংস")]
      : view === "help"
        ? ["qibla", L("Qibla", "কিবলা"), L("Back to compass", "কম্পাসে ফিরুন")]
        : inner
          ? [view, sectionTitle]
          : null;
  if (
    libraryTool ||
    view === "privacy" ||
    view === "references" ||
    view === "library" ||
    (view === "settings" && settingsSection(routePath()) === "reminders")
  )
    void import("./library-interiors.css").catch(() => {});
  if (view === "settings" && settingsSection(routePath()) === "appearance")
    void import("./appearance-picker.css").catch(() => {});
  const isQibla = view === "qibla";
  const isSettings = view === "settings";
  let content = "";
  try {
    content = ["guide", "alifba", "hadith", "imam"].includes(view)
      ? learningView(view)
      : COMPANION.includes(view)
        ? `<div id="companion-app"><p class="is-loading" role="status">${L("Opening…", "খোলা হচ্ছে…")}</p></div>`
        : view === "names"
          ? `<div id="names-app">${namesView()}</div>`
          : view === "zakat"
            ? '<div id="zakat-app" aria-busy="true"></div>'
            : view === "halal"
              ? '<div id="halal-app"></div>'
              : view === "tracker"
                ? locationConfirmed
                  ? '<div id="records-app"></div>'
                  : ""
                : view === "dates"
                  ? '<div id="converter-app"></div>'
                  : view === "calendar"
                    ? '<div id="calendar-app"></div>'
                    : view === "settings"
                      ? settingsView(
                          s,
                          table,
                          travelEnabled,
                          settingsSection(routePath()),
                          locationConfirmed,
                          currentTheme(),
                        ) +
                        (settingsSection(routePath()) === "mosque" &&
                        locationConfirmed
                          ? mosqueForm(s, table, today)
                          : "") +
                        (settingsSection(routePath()) === "data"
                          ? recoveryPanel()
                          : "")
                      : view === "help"
                        ? qiblaHelpView(s)
                        : isQibla
                          ? liveCompassPanel(s, locationConfirmed)
                          : view === "timetable"
                            ? timetableView(s, table, selectedDate)
                            : view === "ramadan"
                              ? '<div id="ramadan-app"></div>'
                              : ["library", "quran", "duas", "verses"].includes(
                                    view,
                                  )
                                ? libraryView()
                                : view === "dhikr"
                                  ? `<div id="dhikr-host" aria-busy="true"><section class="card is-loading"><h1 tabindex="-1">${L("Dhikr / Zikir", "যিকির / তাসবিহ")}</h1><p role="status">${L("Opening Dhikr…", "যিকির খোলা হচ্ছে…")}</p></section></div>`
                                  : todayView(
                                      s,
                                      table,
                                      today,
                                      new Date(),
                                      locationConfirmed,
                                      halalHome(),
                                    );
  } catch (error) {
    content = `<section class="card empty"><h2>These times are unavailable</h2><p>${esc(error instanceof Error ? error.message : "Review your settings.")}</p><a href="#settings">Review preferences</a></section>`;
  }
  if (
    !locationConfirmed &&
    ["timetable", "ramadan", "calendar", "tracker"].includes(view)
  )
    content =
      (view === "tracker"
        ? locationSetup(
            L(
              "Choose your city, then tick your prayers.",
              "শহর বেছে নিন, তারপর সালাত চিহ্নিত করুন।",
            ),
          )
        : locationSetup()) + content;
  if (view === "today") {
    content += `<div id="companion-app"></div><div data-continuation></div><div id="home-extras">${homeExtras(today)}</div>`;
  }
  const tabs = TABS.map((key) => nav.find(([id]) => id === key)!);
  root.innerHTML = `<a class="skip-link" href="#main">Skip to content</a><aside class="sidebar"><a class="brand" href="#today" aria-label="Daily Deen home"><img class="brand-logo" src="./icon.svg" alt="" width="44" height="44"><span>Daily<br><strong>Deen</strong></span></a><nav aria-label="Main navigation">${tabs
    .map(
      ([key, label, glyph]) =>
        `<a href="#${key}" data-tab="${key}"${key === activeNav || (key === "library" && activeNav === "settings") ? ' aria-current="page"' : ""}>${icon(glyph)}<span>${label}</span></a>`,
    )
    .join("")}</nav></aside><div class="workspace">${
    isQibla || isSettings || view === "dhikr"
      ? ""
      : `<header class="topbar"><a class="topbar-label" href="#days"><strong data-hijri></strong><span>${esc(friendlyDate(today, "short"))}</span></a>${
          view === "today"
            ? `<a class="location-chip" data-no-translate href="#settings/location">${icon("pin")}<span>${
                locationConfirmed
                  ? esc(
                      displayLocationName(
                        s.location.name,
                        L("Choose your city", "আপনার শহর বেছে নিন"),
                      ),
                    )
                  : esc(L("Example: ", "উদাহরণ: ") + s.location.name)
              }</span></a>`
            : ""
        }</header>`
  }<main id="main" data-view="${view}"${libraryTool ? " data-library-detail" : ""} class="${view === "today" ? "today-main" : isQibla ? "qibla-main" : isSettings ? "settings-main" + (settingsSection(routePath()) === "index" ? "" : " settings-detail-main") : view === "library" ? "library-main" : view === "zakat" ? "zakat-main" : view === "dhikr" ? "dhikr-main" : ""}">${isQibla || view === "dhikr" || (isSettings && settingsSection(routePath()) !== "index") ? "" : `<div class="page-heading"><div class="companion-heading"><div>${crumb ? `<a class="eyebrow library-breadcrumb" href="#${crumb[0]}" aria-label="${crumb[2] ?? L(`Back to ${crumb[1]}`, `${crumb[1]}: ফিরে যান`)}">${icon("chevron-left")}<span>${crumb[1]}</span></a>` : ""}<h1 tabindex="-1">${esc(view === "days" && inner === "moon" ? L("Islamic calendar", "ইসলামি ক্যালেন্ডার") : sectionTitle)}</h1></div></div></div>`}<div id="status" role="status" aria-live="polite" class="${notice ? "has-notice" : ""}">${esc(notice)}</div>${travelStorageWarning ? `<p id="travel-storage-warning" class="notice" role="status">${esc(travelStorageWarning)}</p>` : ""}<div id="pwa-update" class="update-banner" hidden></div><div id="reminder-status-global" class="notice" role="status" hidden></div><div id="unsaved-navigation"></div><div id="location-confirmation"></div>${content}</main></div>`;
  bind();
  paintContinuations(root, storage);
  paintLocationChoice();
  updateTravelStatus(travelStatus);
  if (view === "settings" && root.querySelector("#city-search"))
    disposeView = mountPlaceSearch(
      root.querySelector("#preferences")!,
      (place) => {
        setFields(place);
        keepPreferences();
      },
      () => {
        locationRevision++;
        invalidateLocation();
      },
    );
  if (view === "settings") {
    const disposeSearch = disposeView;
    const recovery = root.querySelector<HTMLElement>("#backup-panel");
    const disposeRecovery = recovery ? mountRecovery(recovery) : () => {};
    const disposeMosque = root.querySelector("#mosque-form")
      ? mountMosque(
          root,
          s,
          table,
          today,
          (parsed) => {
            if (unreadableTable) {
              message(
                "Stored mosque times are unreadable and were NOT replaced. Download a backup and recover them in Settings.",
              );
              return;
            }
            invalidateLocation();
            table = parsed;
            settings = {
              ...settings,
              mode: "published",
              location: parsed.location,
            };
            let warning = "";
            try {
              storage.setItem(TABLE_KEY, JSON.stringify(parsed));
            } catch {
              warning =
                "This timetable works for this session but could not be saved.";
            }
            notice =
              warning ||
              saveSettings(storage, settings) ||
              L("Mosque times saved.", "মসজিদের সময় সংরক্ষিত।");
            safeRender();
          },
          () => {
            settings = { ...settings, mode: "calculated" };
            notice =
              saveSettings(storage, settings) ||
              L("Calculated times are used again.", "আবার গণনা করা সময়।");
            safeRender();
          },
        )
      : () => {};
    disposeView = () => {
      disposeSearch?.();
      disposeMosque();
      disposeRecovery();
    };
  }
  const readingHost = root.querySelector<HTMLElement>("#reading-preferences");
  if (readingHost)
    void import("./ui/reading-preferences.ts")
      .then(({ mountReadingPreferences }) => {
        if (readingHost.isConnected)
          mountReadingPreferences(readingHost, storage);
      })
      .catch(() => message("Reading settings could not be loaded."));
  if (view === "qibla") {
    const host = root.querySelector<HTMLElement>("#live-compass-panel")!;
    void import("./ui/compass-tracking.ts")
      .then(({ mountCompass }) => {
        if (!host.isConnected) return;
        disposeView = mountCompass(
          host,
          s,
          () => void travel.refresh(true, true),
          {
            resume: resumeCompass,
            onActiveChange: (active) => (compassActive = active),
          },
        );
      })
      .catch(() => {
        if (!host.isConnected) return;
        compassActive = false;
        host.querySelector("#compass-status")!.textContent = L(
          "Compass unavailable. See Compass help.",
          "কম্পাস চালু হচ্ছে না। কম্পাস সাহায্য দেখুন।",
        );
      });
  }
  if (view === "halal") {
    const host = root.querySelector<HTMLElement>("#halal-app")!;
    void import("./halal/view.ts")
      .then(({ mountHalal }) => {
        if (host.isConnected) disposeView = mountHalal(host, inner ?? "", scan);
      })
      .catch(() => (host.textContent = couldNotOpen()));
  }
  if (view === "zakat") {
    const zakatHost = root.querySelector<HTMLElement>("#zakat-app")!;
    void import("./zakat/view.ts")
      .then(({ mountZakat }) => {
        if (zakatHost.isConnected) {
          zakatHost.removeAttribute("aria-busy");
          disposeView = mountZakat(zakatHost, localStorage);
        }
      })
      .catch(() => {
        if (zakatHost.isConnected) {
          zakatHost.removeAttribute("aria-busy");
          zakatHost.textContent = couldNotOpen();
        }
      });
  }
  if (view === "today")
    disposeView = mountHomeExtras(
      root.querySelector("#home-extras")!,
      today,
      storage,
    );
  if (["guide", "alifba", "hadith", "imam"].includes(view))
    disposeView = mountLearning(root, renderedPath);
  if (view === "names")
    disposeView = mountNames(root.querySelector("#names-app")!);
  if (view === "dhikr") {
    const host = root.querySelector<HTMLElement>("#dhikr-host")!;
    void import("./ui/dhikr.ts")
      .then(({ dhikrView, mountDhikr }) => {
        if (!host.isConnected) return;
        const restoreFocus = host.contains(document.activeElement);
        host.innerHTML = dhikrView();
        const counter = host.querySelector<HTMLElement>("#dhikr-app")!;
        disposeView = mountDhikr(counter, storage);
        host.removeAttribute("aria-busy");
        if (restoreFocus) counter.querySelector("h1")?.focus();
      })
      .catch(() => {
        if (!host.isConnected) return;
        host.removeAttribute("aria-busy");
        host.textContent = L(
          "Dhikr could not load. Refresh and try again.",
          "যিকির খোলা যায়নি। রিফ্রেশ করে আবার চেষ্টা করুন।",
        );
      });
  }
  if (["library", "quran", "duas", "verses"].includes(view)) {
    const libraryHost = root.querySelector<HTMLElement>("#library-app")!;
    const libraryPath = routePath();
    libraryHost.setAttribute("aria-busy", "true");
    void import("./library/controller.ts")
      .then(({ mountLibrary }) => {
        if (!libraryHost.isConnected) return;
        libraryHost.removeAttribute("aria-busy");
        disposeView = mountLibrary(libraryHost, libraryPath, storage);
      })
      .catch(() => {
        if (!libraryHost.isConnected) return;
        libraryHost.removeAttribute("aria-busy");
        libraryHost.textContent = L(
          "The Library could not open. Please reload and try again.",
          "লাইব্রেরি খোলা যাচ্ছে না। আবার লোড করে চেষ্টা করুন।",
        );
      });
  }
  if ((view === "today" || view === "tracker") && locationConfirmed) {
    const disposePrevious = disposeView;
    const disposeRecords = mountRecords(
      root.querySelector(view === "today" ? ".prayer-card" : "#records-app")!,
      view === "today"
        ? today
        : routePath().includes("/")
          ? routePath().slice("tracker/".length)
          : today,
      s.location.timeZone,
      storage,
      view === "today",
    );
    disposeView = () => {
      disposePrevious?.();
      disposeRecords();
    };
  }
  /** Mounts a page's own code when it arrives, unless the page has changed. */
  const later = (
    selector: string,
    load: () => Promise<(host: HTMLElement) => () => void>,
  ) => {
    const host = root.querySelector<HTMLElement>(selector);
    if (!host) return;
    const previous = disposeView;
    void load()
      .then((mount) => {
        if (!host.isConnected) return;
        const dispose = mount(host);
        disposeView = () => {
          previous?.();
          dispose();
        };
      })
      .catch(() => {
        if (host.isConnected && view !== "today")
          host.textContent = L(
            "This page could not be opened. Reload and try again.",
            "এই পাতা খোলা যায়নি। আবার লোড করে চেষ্টা করুন।",
          );
      });
  };
  if (view === "today" || COMPANION.includes(view))
    later("#companion-app", async () => {
      const { mountCompanion } = await import("./companion/index.ts");
      return (host) => mountCompanion(host, routePath() || "today", today);
    });
  if (view === "settings")
    later(
      "#share-app",
      async () => (await import("./ui/share-app.ts")).mountShareApp,
    );
  if (view === "dates")
    later("#converter-app", async () => {
      const { mountConverter } = await import("./planner/conversion-view.ts");
      return (host) => mountConverter(host, today);
    });
  if (view === "ramadan")
    later("#ramadan-app", async () => {
      const { mountRamadan } = await import("./ui/ramadan.ts");
      return (host) => mountRamadan(host, s, table, storage);
    });
  if (view === "calendar")
    later("#calendar-app", async () => {
      const { mountCalendarExport } =
        await import("./planner/calendar-view.ts");
      return (host) => mountCalendarExport(host, s, table, today);
    });
  const reminderHost = root.querySelector<HTMLElement>("#reminders-panel");
  if (native) {
    keepPhone(root, reminderHost);
    if (!locationConfirmed)
      reminderHost?.insertAdjacentHTML("beforebegin", locationSetup());
  } else if (reminderHost) {
    mountReminders(reminderHost, s, table, storage, locationConfirmed);
    void import("./reminders/adhan-sound.ts")
      .then(({ createAdhanSound }) => {
        if (reminderHost.isConnected)
          (adhanSound ??= createAdhanSound(storage)).mount(
            reminderHost,
            locationConfirmed,
          );
      })
      .catch(() => {});
    if (!locationConfirmed)
      reminderHost.insertAdjacentHTML(
        "afterbegin",
        locationSetup(L("Needed for reminders.", "স্মরণিকার জন্য দরকার।")),
      );
  }
  if (native) {
    // The Android app has alarms of its own.
  } else if (locationConfirmed) refreshReminders(s, table, storage);
  else showReminderStatus(s, table, storage, false);
  mountPwa();
  tick(false);
  renderedPath = routePath() || "today";
  document.title = `${getLanguage() === "bn" ? "ডেইলি দ্বীন" : nav.find((n) => n[0] === view)?.[1] + " · Daily Deen"}`;
}
/** Inside the Android app: its adhan, widgets and reminders. */
function keepPhone(page: HTMLElement, panel: HTMLElement | null = null) {
  void import("./native/app.ts")
    .then((app) => {
      app.keepPhone({
        settings: active(),
        table,
        confirmed: locationConfirmed,
      });
      if (panel?.isConnected) app.mountAdhanPanel(panel);
      app.paintSummary();
      if (route() === "today") app.inviteAdhan(page);
    })
    .catch(() => {});
}
/** The times may have moved on while the app was away. */
function awake() {
  // Other pages may hold something half written.
  if (readClock() && ["today", "timetable", "ramadan"].includes(route()))
    return safeRender();
  if (native) keepPhone(root);
  else if (locationConfirmed) refreshReminders(active(), table, storage, true);
}
function setFields(loc: Settings["location"]) {
  for (const [id, value] of [
    ["location-name", loc.name],
    ["latitude", loc.latitude],
    ["longitude", loc.longitude],
    ["timezone", loc.timeZone],
  ]) {
    const input = document.getElementById(
      String(id),
    ) as HTMLInputElement | null;
    if (input) input.value = String(value);
  }
  refreshSettingsDraft();
}
function refreshSettingsDraft(
  form = root.querySelector<HTMLFormElement>("#preferences"),
) {
  if (!form?.dataset.initialSnapshot) return;
  form.toggleAttribute(
    "data-unsaved",
    settingsFormSnapshot(form) !== form.dataset.initialSnapshot,
  );
}
function keepPreferences(
  form = root.querySelector<HTMLFormElement>("#preferences"),
) {
  if (form?.hasAttribute("data-unsaved") && form.checkValidity())
    form.requestSubmit();
}
let savedTimer = 0;
/** A word at the edge of the screen that leaves by itself. */
function saySaved() {
  const text = L("Saved", "সংরক্ষিত");
  message(text);
  clearTimeout(savedTimer);
  savedTimer = window.setTimeout(() => {
    if (notice === text) message("");
  }, 2200);
}
function bind() {
  document.querySelector("#show-tour")?.addEventListener("click", showTour);
  const preferences = document.querySelector<HTMLFormElement>("#preferences");
  if (preferences) {
    preferences.addEventListener(
      "invalid",
      (event) => {
        const details = (event.target as HTMLElement).closest("details");
        if (details) details.open = true;
      },
      true,
    );
    preferences.dataset.initialSnapshot = settingsFormSnapshot(preferences);
    preferences.addEventListener("input", () =>
      refreshSettingsDraft(preferences),
    );
    // Every finished change is kept at once; there is nothing to press.
    preferences.addEventListener("change", () => {
      refreshSettingsDraft(preferences);
      keepPreferences(preferences);
    });
  }
  document
    .querySelector<HTMLSelectElement>("#method")
    ?.addEventListener("change", (e) => {
      const value = (e.target as HTMLSelectElement).value as Settings["method"];
      document.querySelector("#method-description")!.textContent =
        methodDescription(value);
    });
  document.querySelector("#preferences")?.addEventListener("input", (e) => {
    invalidateLocation();
    if (
      ["location-name", "latitude", "longitude", "timezone"].includes(
        (e.target as HTMLElement).id,
      )
    )
      locationRevision++;
  });
  document.querySelectorAll<HTMLInputElement>("#timetable-date").forEach((el) =>
    el.addEventListener("change", () => {
      try {
        validDate(el.value);
        selectedDate = el.value;
        safeRender();
      } catch (e) {
        message((e as Error).message);
      }
    }),
  );
  document
    .querySelector<HTMLSelectElement>("#mode")
    ?.addEventListener("change", (e) => {
      locationRevision++;
      invalidateLocation();
      const locked = (e.target as HTMLSelectElement).value === "published";
      document
        .querySelectorAll<HTMLFieldSetElement>("[data-calculated]")
        .forEach((f) => (f.disabled = locked));
      if (locked && table) setFields(table.location);
    });
  document
    .querySelector("#suggest-zone")
    ?.addEventListener("click", async (event) => {
      const form = (event.currentTarget as HTMLElement).closest("form")!;
      const revision = ++locationRevision;
      try {
        invalidateLocation();
        const lat = Number(
            (document.querySelector("#latitude") as HTMLInputElement).value,
          ),
          lon = Number(
            (document.querySelector("#longitude") as HTMLInputElement).value,
          );
        const { suggestTimeZone } = await import("./core/time-zone.ts");
        if (!form.isConnected || revision !== locationRevision) return;
        (form.querySelector("#timezone") as HTMLInputElement).value =
          suggestTimeZone(lat, lon);
        refreshSettingsDraft();
        if (form.hasAttribute("data-unsaved")) keepPreferences(form);
        else saySaved();
      } catch (e) {
        if (form.isConnected && revision === locationRevision)
          message((e as Error).message);
      }
    });
  document
    .querySelector<HTMLButtonElement>("#detect-location")
    ?.addEventListener("click", function () {
      if (!navigator.geolocation) {
        message("Location is not supported here. Choose a city instead.");
        return;
      }
      const button = this,
        form = button.closest("form")!,
        revision = locationRevision;
      button.disabled = true;
      message("Finding your location…");
      const current = () =>
        form.isConnected &&
        revision === locationRevision &&
        (form.querySelector("#mode") as HTMLSelectElement).value ===
          "calculated";
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            if (!current()) return;
            const { placeHere } = await import("./core/here.ts");
            const candidate = await placeHere(position);
            if (!current()) return;
            if (locationConfirmed && sameCity(settings.location, candidate)) {
              message(
                L(
                  "You're already in this city.",
                  "আপনি ইতিমধ্যে এই শহরেই আছেন।",
                ),
              );
              return;
            }
            setFields(candidate);
            keepPreferences(form);
          } catch (e) {
            if (current()) message((e as Error).message);
          } finally {
            button.disabled = false;
          }
        },
        (error) => {
          button.disabled = false;
          if (!current()) return;
          message(
            error.code === 1
              ? "Location permission was denied. Choose a city instead."
              : "Your location could not be found. Choose a city instead.",
          );
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
      );
    });
  document
    .querySelector<HTMLFormElement>("#preferences")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      try {
        const form = e.currentTarget as HTMLFormElement;
        const data = new FormData(form);
        const section = form.dataset.section;
        if (section === "language") {
          setClock(String(data.get("clock")));
          const problem = setLanguage(String(data.get("language")));
          const field = document.activeElement?.id;
          form.removeAttribute("data-unsaved");
          safeRender();
          document.getElementById(field || "language")?.focus();
          if (problem) message(problem);
          else saySaved();
          return;
        }
        if (section !== "location" && section !== "prayer")
          throw Error("Choose a settings page before saving.");
        if (!locationConfirmed && section !== "location")
          throw Error(
            L(
              "Confirm your location before saving prayer preferences.",
              "সালাতের পছন্দ সংরক্ষণের আগে অবস্থান নিশ্চিত করুন।",
            ),
          );
        const next = applySettingsEdit(settings, section, data, table);
        const wasTravel = travelEnabled;
        const wasShown = `${locationConfirmed} ${settings.mode}`;
        if (section === "location" && next.mode === "calculated")
          travelEnabled = data.get("travel-enabled") === "on";
        travel.setEnabled(travelEnabled);
        settings = next;
        if (section === "location") locationConfirmed = true;
        today = dateKey(new Date(), active().location.timeZone);
        selectedDate = today;
        const settingsWarning = saveSettings(storage, settings);
        const travelWarning =
          section === "location" ? saveTravel(storage, travelEnabled) : null;
        if (section === "location") travelStorageWarning = travelWarning ?? "";
        form.removeAttribute("data-unsaved");
        form.dataset.initialSnapshot = settingsFormSnapshot(form);
        // Checked as soon as the settings are left.
        if (travelEnabled && !wasTravel && settings.mode === "calculated")
          explicitTravelPending = true;
        if (
          travelWarning ||
          `${locationConfirmed} ${settings.mode}` !== wasShown
        )
          safeRender();
        else awake();
        const warnings = [settingsWarning, travelWarning].filter(Boolean);
        if (warnings.length) message(warnings.join(" "));
        else saySaved();
      } catch (error) {
        message((error as Error).message);
      }
    });
}
let lastNext = "";
function tick(allowRender = true) {
  const s = active(),
    now = new Date(),
    newToday = dateKey(now, s.location.timeZone);
  if (locationConfirmed) adhanSound?.tick(now, newToday, settings, table);
  if (newToday !== today) {
    if (selectedDate === today) selectedDate = newToday;
    today = newToday;
    if (allowRender && route() !== "settings") {
      safeRender();
      return;
    }
  }
  let next;
  try {
    next = nextPrayer(now, s, table);
  } catch {
    return;
  }
  const key = next ? `${next.date}:${next.id}` : "";
  if (allowRender && route() === "today" && key !== lastNext) {
    lastNext = key;
    safeRender();
    return;
  }
  lastNext = key;
  // A prayer can end before the next one begins, so the hero has its own end.
  const change = Number(
    document.querySelector<HTMLElement>(".today-hero")?.dataset.change,
  );
  if (allowRender && change && now.getTime() >= change) {
    safeRender();
    return;
  }
  const el = document.querySelector("#countdown");
  const ends =
    Number(document.querySelector<HTMLElement>(".prayer-ring")?.dataset.to) ||
    next?.at?.getTime();
  if (el && ends) {
    const total = Math.max(0, Math.ceil((ends - now.getTime()) / 60000));
    const h = Math.floor(total / 60),
      min = total % 60;
    el.textContent = `in ${h}h ${String(min).padStart(2, "0")}m`;
    const ring = document.querySelector<HTMLElement>(".prayer-ring");
    if (ring) {
      const from = Number(ring.dataset.from),
        left = (ends - now.getTime()) / (ends - from);
      ring.style.setProperty(
        "--left",
        String(Math.min(100, Math.max(0, left * 100))),
      );
      const label = ring.querySelector("b")!,
        digits = (n: number) => L(String(n), n.toLocaleString("bn")),
        text = [h ? digits(h) + L("h", " ঘ") : "", digits(min) + L("m", " মি")]
          .join(" ")
          .trim();
      if (label.textContent !== text) label.textContent = text;
    }
  }
}
window.addEventListener("hashchange", () => {
  const targetPath = routePath() || "today";
  if (
    renderedPath.split("/")[0] === "settings" &&
    targetPath !== renderedPath &&
    root.querySelector("form[data-unsaved]")
  ) {
    const oldUrl = new URL(location.href);
    oldUrl.hash = renderedPath;
    history.replaceState(history.state, "", oldUrl);
    showSettingsNavigationGuard(root, () => {
      root
        .querySelectorAll("form[data-unsaved]")
        .forEach((form) => form.removeAttribute("data-unsaved"));
      location.hash = targetPath;
    });
    return;
  }
  travelDraft.navigate();
  notice = "";
  if (route() === "settings") {
    invalidateLocation();
    updateTravelStatus({
      phase: "waiting",
      detail: "Saved location in use. Return to Today to check your location.",
    });
  }
  leave(renderedPath);
  safeRender();
  arrive();
  void travel.refresh(explicitTravelPending && route() !== "settings");
  if (route() !== "settings") explicitTravelPending = false;
  document
    .querySelector<HTMLHeadingElement>("h1")
    ?.focus({ preventScroll: true });
});
window.addEventListener("online", awake);
// The Android app says when it is back in front.
if (native) hear("shown", awake);
if ("serviceWorker" in navigator)
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data?.type !== "OPEN_PRAYER_TIMES") return;
    if (document.querySelector("form[data-unsaved]")) {
      const status = document.querySelector("#status");
      if (status)
        status.innerHTML = `${L("A prayer reminder arrived. Your unfinished form is still here.", "সালাতের স্মরণিকা এসেছে। আপনার অসম্পূর্ণ ফর্ম রাখা আছে।")} <a href="#today">${L("View prayer times", "সালাতের সময় দেখুন")}</a>`;
    } else location.hash = "today";
  });
window.addEventListener("focus", () => {
  awake();
  tick();
  void travel.refresh();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    tick();
    awake();
    void travel.refresh();
  } else invalidateLocation();
});
function holdTravelDraft(event: Event) {
  const target = event.target as HTMLElement;
  if (
    !travelEnabled ||
    route() === "settings" ||
    (!target.closest("form") && target.id !== "ramadan-year")
  )
    return;
  travelDraft.edit();
  invalidateLocation();
  updateTravelStatus(travelStatus);
}
for (const type of ["input", "change", "submit"])
  root.addEventListener(type, holdTravelDraft, true);
document.addEventListener(
  "play",
  (event) => {
    const target = event.target;
    if (target instanceof HTMLAudioElement)
      for (const audio of document.querySelectorAll("audio"))
        if (audio !== target) audio.pause();
  },
  true,
);
mountLocalization();
let playerAttached = false;
let pendingRecitation: HTMLButtonElement | null = null;
void import("./audio/player.ts").then(({ mountRecitation }) => {
  mountRecitation(root, storage);
  playerAttached = true;
  const action = pendingRecitation;
  pendingRecitation = null;
  if (action?.isConnected) action.click();
});
root.addEventListener(
  "click",
  (event) => {
    if (playerAttached || !(event.target instanceof Element)) return;
    const action = event.target.closest<HTMLButtonElement>(LISTEN_TRIGGERS);
    if (!action || !root.contains(action)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    pendingRecitation = action;
  },
  true,
);
mountContinuations(root, storage);
document.addEventListener("moon-changed", () => {
  if (route() !== "days") holding(safeRender);
});
void import("./ui/shell.ts").then(({ mountShell }) => mountShell(root));
mountPlaces();
// An installed app asks the browser not to clear what is saved in it.
if (matchMedia("(display-mode: standalone)").matches)
  void navigator.storage?.persist?.().catch(() => false);
/** Nothing was ever chosen here: the app introduces itself first. */
const WELCOME_KEY = "islamic-companion.welcome.v1";
function isNew(): boolean {
  if (locationConfirmed || route() !== "today") return false;
  try {
    return [SETTINGS_KEY, LANGUAGE_KEY, WELCOME_KEY, TABLE_KEY].every(
      (key) => localStorage.getItem(key) === null,
    );
  } catch {
    return false;
  }
}
const tour = () =>
  void import("./ui/tour.ts")
    .then(({ startTour }) => startTour(root))
    .catch(() => {});
function showTour() {
  addEventListener("hashchange", () => setTimeout(tour, 250), { once: true });
  location.hash = "today";
}
async function welcome() {
  const page = document.documentElement;
  page.dataset.welcome = "";
  try {
    const { mountWelcome } = await import("./ui/welcome.ts");
    mountWelcome({
      language(value) {
        setLanguage(value);
        safeRender();
      },
      place(location) {
        settings = { ...settings, location };
        locationConfirmed = true;
        invalidateLocation();
        today = dateKey(new Date(), location.timeZone);
        selectedDate = today;
        notice = saveSettings(storage, settings) ?? "";
        safeRender();
      },
      async adhan(yes) {
        if (native) (await import("./native/app.ts")).answerAdhan(yes);
        else if (yes) await enableReminders(settings, table, storage);
      },
      end() {
        welcoming = false;
        keepHadiths();
        safeRender();
        tour();
      },
    });
  } catch {
    welcoming = false;
  }
  delete page.dataset.welcome;
}
let welcoming = isNew();
safeRender();
arrive();
if (welcoming) void welcome();
startPwa();
/**
 * The hadiths come onto the device by themselves, a little after the page is
 * up, so that they open at once and without internet. Text only, once.
 */
let hadithsIn: string | null = null;
function keepHadiths() {
  const language = getLanguage();
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (
    welcoming ||
    hadithsIn === language ||
    !navigator.onLine ||
    connection?.saveData
  )
    return;
  hadithsIn = language;
  import("./hadith/data.ts")
    .then(({ keepAll }) => keepAll(language))
    .catch(() => {
      // Tried again when the internet or the app comes back.
      if (hadithsIn === language) hadithsIn = null;
    });
}
setTimeout(() => {
  keepHadiths();
  window.addEventListener("online", keepHadiths);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) keepHadiths();
  });
}, 4000);
void travel.refresh();
setInterval(() => void travel.refresh(), 5 * 60 * 1000);
setInterval(tick, 1000);
