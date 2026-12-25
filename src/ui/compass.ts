import type { Settings } from "../core/types.ts";
import { defaults } from "../core/settings.ts";
import { L, locale } from "../core/language.ts";
import { kaabaDistance, qiblaBearing } from "../core/qibla.ts";
import { displayLocationName } from "../core/location-label.ts";
import { esc, icon } from "./shared.ts";

const dialTicks = Array.from({ length: 72 }, (_, index) => {
  const degrees = index * 5;
  const weight =
    degrees % 90 === 0 ? "axis" : degrees % 30 === 0 ? "major" : "minor";
  const end = weight === "axis" ? 28 : weight === "major" ? 24 : 20;
  return `<path class="qibla-tick-${weight}" d="M150 15v${end - 15}" transform="rotate(${degrees} 150 150)"/>`;
}).join("");

const number = (value: number) =>
  new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(value);
const compassPoint = (bearing: number) =>
  [
    L("north", "উত্তর"),
    L("north-east", "উত্তর-পূর্ব"),
    L("east", "পূর্ব"),
    L("south-east", "দক্ষিণ-পূর্ব"),
    L("south", "দক্ষিণ"),
    L("south-west", "দক্ষিণ-পশ্চিম"),
    L("west", "পশ্চিম"),
    L("north-west", "উত্তর-পশ্চিম"),
  ][Math.round(bearing / 45) % 8];

export function liveCompassPanel(
  s: Settings = defaults,
  locationConfirmed = true,
): string {
  const place = displayLocationName(
    s.location.name,
    L("Choose your city", "আপনার শহর বেছে নিন"),
  );
  const bearing = qiblaBearing(s.location);
  const example = locationConfirmed ? "" : L("Example: ", "উদাহরণ: ");
  return `<section id="live-compass-panel" class="card simple-compass" data-confirmed="${locationConfirmed}" aria-labelledby="qibla-title">
    <header class="qibla-header">
      <h1 id="qibla-title" tabindex="-1">${L("Qibla compass", "কিবলা কম্পাস")}</h1>
      <a class="qibla-place" href="#settings/location" title="${esc(L("Change location", "অবস্থান বদলান"))}" data-no-translate>${icon("pin")}<span>${esc(example + place)}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      ${bearing === null ? "" : `<p class="qibla-facts">${number(bearing)}° ${compassPoint(bearing)} · ${number(kaabaDistance(s.location))} ${L("km to the Kaaba", "কিমি দূরে কাবা")}</p>`}
      <p id="qibla-location-notice" class="small" role="status"></p>
    </header>
    <div class="live-dial" data-signal="idle" role="img" aria-label="${L("Qibla compass — start to measure your direction", "কিবলা কম্পাস — দিক মাপতে চালু করুন")}">
      <div id="compass-cardinals" aria-hidden="true" data-no-translate>
        <svg class="qibla-ticks" viewBox="0 0 300 300" aria-hidden="true">${dialTicks}</svg>
        <span class="qibla-north">N</span>
      </div>
      <div id="live-direction" hidden><div id="live-needle" class="live-needle">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <path class="qibla-needle-tip" d="m150 64 16 86h-32Z"/>
          <path class="qibla-needle-facet" d="m150 64 16 86h-16Z"/>
        </svg>
        <span class="qibla-arrow-caption" aria-hidden="true">${L("QIBLA", "কিবলা")}</span>
      </div></div>
      <div class="kaaba-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m16 4 11 5v15l-11 5-11-5V9z" fill="currentColor"/><path d="m5 9 11 5 11-5M16 14v15M5 14l11 5 11-5" fill="none" stroke="#f5e5be" stroke-width="1.5"/></svg></div>
      <span class="qibla-phone-marker" aria-hidden="true"><span>${L("TOP OF PHONE", "ফোনের উপরের দিক")}</span><i></i></span>
    </div>
    <div class="qibla-signal" data-signal="idle" role="status"><i aria-hidden="true"></i><span id="compass-signal">${L("Ready to start", "চালুর জন্য প্রস্তুত")}</span></div>
    <svg class="qibla-eight" viewBox="0 0 64 32" hidden aria-hidden="true"><path pathLength="100" d="M32 16C26 6 20 4 14 4a12 12 0 0 0 0 24c6 0 12-2 18-12S44 4 50 4a12 12 0 0 1 0 24c-6 0-12-2-18-12Z"/></svg>
    <p id="turn-guidance" class="turn-guidance" aria-live="polite" aria-atomic="true">${L("Hold your phone flat.", "ফোনটি সমান করে ধরুন।")}</p>
    <div class="form-actions"><button id="compass-start" type="button" class="button primary" disabled>${L("Start compass", "কম্পাস চালু করুন")}</button><button id="compass-stop" type="button" class="text-button" hidden disabled>${L("Stop compass", "কম্পাস বন্ধ করুন")}</button></div>
    <p id="compass-status" class="small" role="status">${L("Preparing the compass…", "কম্পাস প্রস্তুত হচ্ছে…")}</p>
    <div class="form-actions qibla-more"><a class="button secondary qibla-help-link" href="#help/qibla">${L("Compass help", "কম্পাস সাহায্য")}</a></div>
  </section>`;
}

/** A separate, intentionally calm help page; technical details stay off the compass. */
export function qiblaHelpView(s: Settings = defaults): string {
  const bearing = qiblaBearing(s.location);
  const value =
    bearing === null
      ? L("Unavailable", "পাওয়া যাচ্ছে না")
      : new Intl.NumberFormat(locale(), {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        }).format(bearing) + "°";
  return `<section class="card qibla-help-page">
    <h3>${L("Find the Qibla", "কিবলার দিক খুঁজুন")}</h3>
    <ol>
      <li>${L("Hold your phone flat, with the top pointing away from you.", "ফোনটি সমান করে ধরুন, ফোনের ওপরের দিক নিজের থেকে দূরে রাখুন।")}</li>
      <li>${L("Follow the QIBLA arrow. Turn left or right as instructed.", "কিবলার তীর অনুসরণ করুন। নির্দেশ অনুযায়ী বামে বা ডানে ঘুরুন।")}</li>
      <li>${L("When you see the check mark, your phone is approximately facing the Qibla.", "টিক চিহ্ন দেখালে ফোনটি আনুমানিকভাবে কিবলামুখী।")}</li>
    </ol>
    <h3>${L("If the compass is unavailable", "কম্পাস কাজ না করলে")}</h3>
    <p>${L("Allow location and motion access. Keep away from magnets, large metal objects and electronics. Move the phone slowly in a figure 8 to recalibrate, and check your chosen location.", "অবস্থান ও মোশনের অনুমতি দিন। চুম্বক, বড় ধাতব বস্তু ও ইলেকট্রনিক্স থেকে দূরে থাকুন। কম্পাস ঠিক করতে ফোনটি আস্তে নাড়ান এবং অবস্থান যাচাই করুন।")}</p>
    <h3>${L("Direction details", "দিকের বিস্তারিত")}</h3>
    <dl class="qibla-help-facts">
      <div><dt>${L("Geographical Qibla", "ভৌগোলিক কিবলার দিক")}</dt><dd data-no-translate>${value}</dd></div>
      <div><dt>${L("Reference", "রেফারেন্স")}</dt><dd>${L("Clockwise from true north", "প্রকৃত উত্তর থেকে ঘড়ির কাঁটার দিকে")}</dd></div>
      <div><dt>${L("Location", "অবস্থান")}</dt><dd data-no-translate>${esc(s.location.name)}</dd></div>
      <div><dt>${L("Time zone", "সময় অঞ্চল")}</dt><dd data-no-translate>${esc(s.location.timeZone)}</dd></div>
    </dl>
    <p class="small">${L("The arrow is an estimate based on your location and device sensors, not a guaranteed precise measurement. If the sensor is unreliable, use a verified north reference and the bearing above.", "তীরটি অবস্থান ও ফোনের সেন্সর থেকে তৈরি আনুমানিক দিক; একেবারে নির্ভুল মাপ নয়। সেন্সর নির্ভরযোগ্য না হলে যাচাই করা উত্তর দিক এবং ওপরের কোণ ব্যবহার করুন।")}</p>
    <a class="button secondary" href="#settings/location">${L("Change location", "অবস্থান পরিবর্তন")}</a>
  </section>`;
}
