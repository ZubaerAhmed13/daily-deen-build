import { appearancePicker, themeName } from "./appearance.ts";
import type { ThemeId } from "./appearance.ts";
import { native } from "../native/bridge.ts";
import { clock12, clockChoice } from "../core/dates.ts";
import { getLanguage, L } from "../core/language.ts";
import { COUNTRIES } from "../core/countries.ts";
import { methodDescription } from "../core/methods.ts";
import type { Settings, Timetable } from "../core/types.ts";
import { EVENT_IDS, LABELS, METHODS } from "../core/types.ts";
import {
  displayLocationName,
  isUnnamedDeviceLocation,
} from "../core/location-label.ts";
import { esc, icon } from "./shared.ts";
import { locationSetup } from "./views.ts";
const selected = (a: string, b: string) => (a === b ? " selected" : "");
export const SETTINGS_SECTIONS = [
  "location",
  "prayer",
  "reminders",
  "language",
  "mosque",
  "reading",
  "appearance",
  "offline",
  "data",
  "share",
] as const;
export type SettingsSection = (typeof SETTINGS_SECTIONS)[number] | "index";
const remindersName = () =>
  native
    ? L("Adhan & reminders", "আযান ও স্মরণিকা")
    : L("Salah reminders", "সালাতের স্মরণিকা");
const offlineName = () =>
  native
    ? L("Offline use", "অফলাইনে ব্যবহার")
    : L("Install & offline", "ইনস্টল ও অফলাইন");
export function settingsSection(path: string): SettingsSection {
  const part = path.split("/")[1];
  return SETTINGS_SECTIONS.includes(part as (typeof SETTINGS_SECTIONS)[number])
    ? (part as SettingsSection)
    : "index";
}
export function settingsView(
  s: Settings,
  table: Timetable | null,
  travelEnabled = false,
  section: SettingsSection = "index",
  confirmed = true,
  theme: ThemeId = "jade",
): string {
  const locked = s.mode === "published";
  const back = `<a class="settings-back" href="#settings" aria-label="${L("Back to Settings", "সেটিংসে ফিরুন")}">${icon("chevron-left")}<span>${L("Settings", "সেটিংস")}</span></a>`;
  const heading = (title: string) =>
    `<section class="settings-page-heading"><h1 tabindex="-1">${title}</h1></section>`;
  if (section === "index") {
    const entries = [
      [
        "location",
        L("Location", "অবস্থান"),
        confirmed
          ? displayLocationName(
              s.location.name,
              L("Choose your city", "আপনার শহর বেছে নিন"),
            )
          : L("Choose and confirm your city", "আপনার শহর বেছে নিশ্চিত করুন"),
        "pin",
      ],
      [
        "prayer",
        L("Prayer calculation", "সালাতের গণনাপদ্ধতি"),
        locked
          ? (table?.source.name ?? L("Mosque timetable", "মসজিদের সময়সূচি"))
          : METHODS[s.method],
        "sun",
      ],
      [
        "reminders",
        remindersName(),
        confirmed
          ? L("Checking reminder status…", "স্মরণিকার অবস্থা দেখা হচ্ছে…")
          : L("Confirm your city first", "আগে অবস্থান নিশ্চিত করুন"),
        "bell",
      ],
      [
        "language",
        L("Language & clock", "ভাষা ও ঘড়ি"),
        `${getLanguage() === "bn" ? "বাংলা" : "English"} · ${clock12() ? L("12-hour", "১২ ঘণ্টা") : L("24-hour", "২৪ ঘণ্টা")}`,
        "globe",
      ],
      [
        "mosque",
        L("Mosque timetable", "মসজিদের সময়সূচি"),
        table?.source.name ??
          L(
            "Community prayer times",
            "আপনার সম্প্রদায়ের সালাত শুরুর সময় লিখুন",
          ),
        "mosque",
      ],
      [
        "reading",
        L("Reading & audio", "পড়া ও তিলাওয়াত"),
        L("Qur’an display and recitation", "কুরআনের লেখা ও তিলাওয়াতের পছন্দ"),
        "headphones",
      ],
      ["appearance", L("Appearance", "চেহারা"), themeName(theme), "palette"],
      [
        "days/moon",
        L("Islamic calendar", "ইসলামি ক্যালেন্ডার"),
        L("Moon and dates", "চাঁদ ও তারিখ"),
        "moon",
      ],
      [
        "privacy",
        L("Privacy", "গোপনীয়তা"),
        L("What stays and what leaves", "কী থাকে, কী বাইরে যায়"),
        "shield-check",
      ],
      [
        "references",
        L("References", "তথ্যসূত্র"),
        L("Where everything comes from", "সবকিছুর উৎস"),
        "book-open",
      ],
      [
        "share",
        L("Share the app", "অ্যাপ শেয়ার করুন"),
        L("Link and QR code", "লিংক ও কিউআর কোড"),
        "qr-code",
      ],
    ];
    const row = (glyph: string, title: string, detail: string) =>
      `<span class="settings-item-icon">${icon(glyph)}</span><span class="settings-item-copy"><strong>${esc(title)}</strong>${detail}</span><span class="settings-chevron" aria-hidden="true">${icon("chevron-right")}</span>`;
    const link = ([key, title, detail, glyph]: string[]) =>
      `<a class="settings-item" href="#${["privacy", "references", "days/moon"].includes(key) ? key : "settings/" + key}">${row(glyph, title, `<span class="small" ${key === "location" || (key === "mosque" && table) ? "data-no-translate" : ""} ${key === "reminders" ? 'id="reminder-settings-summary"' : key === "appearance" ? 'id="settings-appearance-summary"' : ""}>${esc(detail)}</span>`)}</a>`;
    const tour = `<button type="button" id="show-tour" class="settings-item">${row("compass", L("Show me around", "অ্যাপটি ঘুরে দেখুন"), `<span class="small">${L("A short tour", "সংক্ষিপ্ত পরিচিতি")}</span>`)}</button>`;
    const update = `<button type="button" id="check-update" class="settings-item">${row("refresh-cw", L("Check for updates", "আপডেট দেখুন"), `<span id="check-update-status" class="small" role="status">${L("Get the newest version", "সর্বশেষ সংস্করণ নিন")}</span>`)}</button>`;
    const group = (id: string, title: string, items: string[][], more = "") =>
      `<section class="settings-group"><h3 id="settings-group-${id}">${esc(title)}</h3><nav class="settings-grid" aria-label="${esc(title)}">${items.map(link).join("")}${more}</nav></section>`;
    return `<div class="settings-overview">${group("prayer", L("Prayer & location", "সালাত ও অবস্থান"), [entries[0], entries[1], entries[2], entries[4], entries[7]])}${group("personal", L("Your experience", "আপনার অভিজ্ঞতা"), [entries[3], entries[5], entries[6]])}${group("device", L("App & privacy", "অ্যাপ ও গোপনীয়তা"), [entries[10], entries[8], entries[9]], tour + update)}</div>`;
  }
  if (section === "appearance")
    return back + heading(L("Appearance", "চেহারা")) + appearancePicker(theme);
  if (section === "location")
    return (
      back +
      heading(L("Location", "অবস্থান")) +
      `<form id="preferences" class="settings-detail-form settings-location-form" data-section="location">
        <input id="mode" name="mode" type="hidden" value="${s.mode}">
        <section class="card settings-card settings-find-city">
          <div class="settings-card-heading">
            <span class="settings-card-icon" aria-hidden="true">${icon("pin")}</span>
            <h2>${L("Find your city", "আপনার শহর খুঁজুন")}</h2>
          </div>
          ${isUnnamedDeviceLocation(s.location.name) ? `<p class="notice">${L("Your saved place needs a city name. Choose a city or use your location.", "সংরক্ষিত স্থানের শহরের নাম নেই। শহর বেছে নিন বা অবস্থান শনাক্ত করুন।")}</p>` : ""}
          <fieldset data-calculated ${locked ? "disabled" : ""}>
            <label for="city-search">${L("City or postal code", "শহর বা পোস্টকোড")}</label>
            <div class="settings-search-row">
              <div class="settings-city-input">${icon("search")}<input id="city-search" type="search" maxlength="120" autocomplete="off" placeholder="${L("e.g. Worms", "যেমন ওয়ার্মস")}" aria-describedby="city-search-status"></div>
              <button type="button" id="search-online" class="button secondary" aria-label="${L("Search online", "অনলাইনে খুঁজুন")}">${L("Search", "খুঁজুন")}</button>
            </div>
            <div id="place-country-row" class="settings-form-field" hidden><label for="place-country">${L("Country", "দেশ")}</label><select id="place-country">${COUNTRIES.map((c) => `<option value="${c.code}">${esc(new Intl.DisplayNames([getLanguage() === "bn" ? "bn" : "en"], { type: "region" }).of(c.code) ?? c.name)}</option>`).join("")}</select></div>
            <p id="city-search-status" class="small" role="status">${L("Cities offline · Postcodes online", "শহর অফলাইনে · পোস্টকোড অনলাইনে")}</p>
            <div id="city-results" class="place-results"></div>
            <div class="settings-location-quick">
              <button type="button" class="button secondary" id="detect-location">${icon("pin")} ${L("Use my location", "আমার অবস্থান ব্যবহার করুন")}</button>
            </div>
          </fieldset>
        </section>
        <section class="card settings-card settings-selected-city">
          <div class="settings-card-heading"><h2>${L("Selected location", "নির্বাচিত অবস্থান")}</h2></div>
          <fieldset data-calculated ${locked ? "disabled" : ""}>
            <div class="settings-form-field"><label for="location-name">${L("Location name", "অবস্থানের নাম")}</label><input id="location-name" name="location-name" value="${esc(isUnnamedDeviceLocation(s.location.name) ? "" : s.location.name)}" placeholder="${esc(L("City, town or village", "শহর বা গ্রামের নাম"))}" required maxlength="120"></div>
            <div class="settings-form-field"><label for="timezone">${L("Timezone", "সময় অঞ্চল")}</label><div class="settings-timezone-row"><input id="timezone" name="timezone" value="${esc(s.location.timeZone)}" list="timezones" required><button type="button" class="text-button" id="suggest-zone" aria-label="${L("Suggest a time zone from coordinates", "স্থানাঙ্ক দেখে সময় অঞ্চল প্রস্তাব করুন")}">${L("Suggest", "খুঁজুন")}</button></div>
              <datalist id="timezones">${Intl.supportedValuesOf("timeZone")
                .map((z) => `<option value="${esc(z)}"></option>`)
                .join("")}</datalist></div>
            <details class="settings-inline-details location-coordinates">
              <summary>${L("Coordinates (advanced)", "স্থানাঙ্ক (অতিরিক্ত)")}</summary>
              <div class="form-grid">
                <div><label for="latitude">${L("Latitude", "অক্ষাংশ")}</label><input id="latitude" name="latitude" type="number" step="any" min="-90" max="90" required value="${s.location.latitude}"></div>
                <div><label for="longitude">${L("Longitude", "দ্রাঘিমাংশ")}</label><input id="longitude" name="longitude" type="number" step="any" min="-180" max="180" required value="${s.location.longitude}"></div>
              </div>
            </details>
          </fieldset>
          ${locked ? `<p class="notice">${L("Your imported timetable determines the location. Choose calculated mode to edit it.", "আমদানি করা সময়সূচি অবস্থান নির্ধারণ করে। বদলাতে গণনাপদ্ধতি বেছে নিন।")}</p>` : ""}
        </section>
        <section class="card settings-card settings-travel-card">
          <div class="settings-card-heading"><h2>${L("Location updates", "অবস্থান হালনাগাদ")}</h2></div>
          <fieldset data-calculated ${locked ? "disabled" : ""}>
            <label class="settings-toggle-row" for="travel-enabled"><span class="settings-toggle-copy"><strong>${L("Check for a new city", "নতুন শহর খুঁজুন")}</strong></span><input id="travel-enabled" name="travel-enabled" type="checkbox" ${travelEnabled ? "checked" : ""}></label>
          </fieldset>
        </section>
      </form>`
    );
  if (section === "prayer")
    return (
      back +
      heading(L("Prayer calculation", "সালাতের গণনাপদ্ধতি")) +
      (!confirmed
        ? locationSetup(
            L(
              "Needed before you set prayer times.",
              "সালাতের সময় ঠিক করার আগে দরকার।",
            ),
          )
        : "") +
      `<form id="preferences" class="settings-detail-form settings-prayer-form" data-section="prayer">
        <fieldset ${!confirmed ? "disabled" : ""}>
          <section class="card settings-card">
            <div class="settings-card-heading"><span class="settings-card-icon" aria-hidden="true">${icon("calendar")}</span><div><h2>${L("Timetable source", "সময়সূচির উৎস")}</h2></div></div>
            <label for="mode">${L("Prayer times", "সালাতের সময়")}</label>
            <select id="mode" name="mode">
              <option value="calculated"${selected(s.mode, "calculated")}>${L("Calculate on this device", "এই ডিভাইসে গণনা করুন")}</option>
              <option value="published"${selected(s.mode, "published")}${!table ? " disabled" : ""}>${L("Use imported timetable", "আমদানি করা সময়সূচি ব্যবহার করুন")}${!table ? " — " + L("Add a mosque timetable first", "আগে মসজিদের সময়সূচি যোগ করুন") : ""}</option>
            </select>
            <a class="button secondary" href="#settings/mosque">${L("Manage mosque timetable", "মসজিদের সময়সূচি পরিচালনা করুন")}${icon("chevron-right")}</a>
            
          </section>
          <section class="card settings-card settings-calculation-card">
            <div class="settings-card-heading"><span class="settings-card-icon" aria-hidden="true">${icon("sun")}</span><div><h2>${L("Calculation preferences", "গণনার পছন্দ")}</h2></div></div>
            <fieldset data-calculated ${locked ? "disabled" : ""}>
              <div class="settings-form-field">
                <label for="method">${L("Calculation method", "গণনাপদ্ধতি")}</label>
                <select id="method" name="method">${Object.entries(METHODS)
                  .map(
                    ([k, v]) =>
                      `<option value="${k}"${selected(s.method, k)}>${esc(v)}</option>`,
                  )
                  .join("")}</select>
                <p id="method-description" class="small settings-help-text" role="status">${esc(methodDescription(s.method))}</p>
              </div>
              <div class="settings-form-grid">
                <div class="settings-form-field">
                  <label for="asr">${L("Asr calculation", "আসরের গণনা")}</label>
                  <select id="asr" name="asr"><option value="standard"${selected(s.asr, "standard")}>${L("Standard (earlier)", "স্ট্যান্ডার্ড (আগে)")}</option><option value="hanafi"${selected(s.asr, "hanafi")}>${L("Hanafi (later)", "হানাফি (পরে)")}</option></select>
                </div>
                <div class="settings-form-field">
                  <label for="high-latitude">${L("High-latitude rule", "উচ্চ অক্ষাংশের নিয়ম")}</label>
                  <select id="high-latitude" name="highLatitude"><option value="seventh"${selected(s.highLatitude, "seventh")}>${L("One seventh of the night", "রাতের এক-সপ্তমাংশ")}</option><option value="middle"${selected(s.highLatitude, "middle")}>${L("Middle of the night", "রাতের মধ্যভাগ")}</option><option value="angle"${selected(s.highLatitude, "angle")}>${L("Twilight angle", "গোধূলির কোণ")}</option></select>
                </div>
              </div>
              
            </fieldset>
          </section>
          <section class="card settings-card settings-adjustments-card">
            <fieldset data-calculated ${locked ? "disabled" : ""}>
              <details class="settings-adjustments">
                <summary><span>${L("Fine adjustments in minutes", "মিনিটে সময় সমন্বয়")}</span><span class="small">${L("Optional · minutes", "ঐচ্ছিক · মিনিট")}</span></summary>
                
                <div class="form-grid">${EVENT_IDS.map((id) => `<div><label for="offset-${id}"><span>${LABELS[id]}</span> ${L("adjustment", "সমন্বয়")}</label><input id="offset-${id}" name="offset-${id}" type="number" min="-60" max="60" step="1" required value="${s.adjustments[id]}"></div>`).join("")}</div>
              </details>
            </fieldset>
          </section>
        </fieldset>
      </form>`
    );
  if (section === "language")
    return (
      back +
      heading(L("Language &amp; clock", "ভাষা ও ঘড়ি")) +
      `<form id="preferences" data-section="language" class="card settings-language-form"><label for="language">${L("Language / ভাষা", "ভাষা / Language")}</label><select id="language" name="language"><option value="en"${getLanguage() === "en" ? " selected" : ""}>English</option><option value="bn"${getLanguage() === "bn" ? " selected" : ""}>বাংলা</option></select><label for="clock">${L("Clock", "ঘড়ি")}</label><select id="clock" name="clock">${[
        ["auto", L("Same as phone", "ফোনের মতো")],
        ["12", L("12-hour · 2:30 PM", "১২ ঘণ্টা · ২:৩০ PM")],
        ["24", L("24-hour · 14:30", "২৪ ঘণ্টা · ১৪:৩০")],
      ]
        .map(
          ([value, name]) =>
            `<option value="${value}"${selected(value, clockChoice())}>${name}</option>`,
        )
        .join("")}</select></form>`
    );
  if (section === "reminders")
    return (
      back +
      heading(remindersName()) +
      '<div id="reminders-panel"></div>' +
      (native
        ? ""
        : `<section class="card adhan-listen"><h2>${L("Listen to the adhan", "আযান শুনুন")}</h2><button type="button" class="button secondary" data-play-adhan>${icon("play")}<span>${L("Play adhan", "আযান চালু করুন")}</span></button></section>`)
    );
  if (section === "mosque")
    return (
      back +
      heading(L("Mosque timetable", "মসজিদের সময়সূচি")) +
      (confirmed
        ? `${Math.abs(s.location.latitude - 49.632) < 0.15 && Math.abs(s.location.longitude - 8.359) < 0.15 ? `<a href="https://namazvakitleri.diyanet.gov.tr/de-DE/11088/worms-gebetszeiten" class="button secondary official-timetable" target="_blank" rel="noopener noreferrer">Open official Worms timetable ↗</a>` : ""}`
        : locationSetup(
            L(
              "Needed before you set prayer times.",
              "সালাতের সময় ঠিক করার আগে দরকার।",
            ),
          ))
    );
  if (section === "offline")
    return back + heading(offlineName()) + '<div id="pwa-panel"></div>';
  if (section === "share")
    return (
      back +
      heading(L("Share the app", "অ্যাপ শেয়ার করুন")) +
      '<div id="share-app"></div>'
    );
  if (section === "data")
    return back + heading(L("Move to a new phone", "নতুন ফোনে নিন"));
  return (
    back +
    heading(L("Reading & audio", "পড়া ও তিলাওয়াত")) +
    '<div id="reading-preferences" aria-live="polite"></div>'
  );
}
