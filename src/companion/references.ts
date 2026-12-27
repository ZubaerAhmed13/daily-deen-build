import { L } from "../core/language.ts";
import { ROWWAD_VERSION } from "../library/easy-english.ts";
import { TOPICS } from "../guide/topics.ts";
import { WORDS } from "../guide/words.ts";
import { manifest } from "../hadith/data.ts";
import { esc } from "../ui/shared.ts";
import { ADHKAR } from "./adhkar-data.ts";
import { DAY_TEXT } from "./days-text.ts";
import { PHRASES } from "../core/dhikr.ts";
import { sourceName } from "./sources.ts";

/** Every source in one place, so the pages themselves stay free of them. */
const out = (href: string, name: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${name}</a>`;
export async function mountReferences(host: HTMLElement): Promise<void> {
  const { languages } = await manifest();
  const card = (title: string, body: string) =>
    `<details class="card rf-card"><summary>${title}</summary>${body}</details>`;
  const text = (en: string, bn: string) => `<p>${L(en, bn)}</p>`;
  const chips = (items: [string, string][]) =>
    `<div class="rf-chips">${[...new Map(items)].map(([name, href]) => `<a class="chip" href="${esc(href)}"${/^https/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(sourceName(name))}</a>`).join("")}</div>`;
  const guide: [string, string][] = [
    ...Object.values(WORDS)
      .filter(({ href }) => href)
      .map(({ source, href }): [string, string] => [source, href]),
    ...Object.values(TOPICS).flatMap(({ sources }) => sources),
  ];
  const dhikr = Object.values(PHRASES).flatMap(
    ({ source }): [string, string][] =>
      source ? [[source.label, source.href]] : [],
  );
  const adhkar = Object.values(ADHKAR)
    .flat()
    .map(({ source, hadith }): [string, string] => [
      source,
      `#hadith/${hadith}`,
    ]);
  host.innerHTML = [
    card(
      L("Qur’an", "কুরআন"),
      text(
        `Arabic: ${out("https://tanzil.net/", "Tanzil Project")}, Uthmani 1.1, unchanged.`,
        `আরবি: ${out("https://tanzil.net/", "Tanzil Project")}, উসমানি ১.১, অপরিবর্তিত।`,
      ) +
        text(
          `English: Rowwad Translation Center, ${out("https://quranenc.com/en/browse/english_rwwad", "QuranEnc.com")} v${ROWWAD_VERSION}, with its notes. Pickthall, ${out("https://tanzil.net/trans/", "Tanzil translations")}.`,
          `ইংরেজি: Rowwad Translation Center, ${out("https://quranenc.com/en/browse/english_rwwad", "QuranEnc.com")} v${ROWWAD_VERSION}; Pickthall, ${out("https://tanzil.net/trans/", "Tanzil")}।`,
        ) +
        text(
          `Bangla: Abu Bakr Zakaria, ${out("https://quranenc.com/bn/browse/bengali_zakaria", "QuranEnc.com")} v1.1.1.`,
          `বাংলা: আবু বকর যাকারিয়া, ${out("https://quranenc.com/bn/browse/bengali_zakaria", "QuranEnc.com")} v1.1.1।`,
        ) +
        text(
          `Explanations: Al-Mukhtasar, ${out("https://tafsir.net", "Tafsir Center for Quranic Studies")}. English under ${out("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}, Bangla from ${out("https://quranenc.com/bn/browse/bengali_mokhtasar", "QuranEnc.com")}.`,
          `ব্যাখ্যা: আল-মুখতাসার, ${out("https://tafsir.net", "মারকায তাফসীর")}। ইংরেজি ${out("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}, বাংলা ${out("https://quranenc.com/bn/browse/bengali_mokhtasar", "QuranEnc.com")} থেকে।`,
        ) +
        text(
          `Pages, juz, hizb and ruku: ${out("https://github.com/quran-center/quran-meta", "quran-meta")}.`,
          `পাতা, পারা, হিযব ও রুকু: ${out("https://github.com/quran-center/quran-meta", "quran-meta")}।`,
        ),
    ),
    card(
      L("Hadith", "হাদিস"),
      text(
        `Texts, translations, explanations and gradings: ${out("https://hadeethenc.com/en", "HadeethEnc.com")} (English v${languages.en.version}, Bangla v${languages.bn.version}), unchanged.`,
        `পাঠ, অনুবাদ, ব্যাখ্যা ও মান: ${out("https://hadeethenc.com/bn", "HadeethEnc.com")} (ইংরেজি v${languages.en.version}, বাংলা v${languages.bn.version}), অপরিবর্তিত।`,
      ) +
        text(
          "88 hadiths marked “Our translation” were translated for this app from the Arabic of the collections. No scholar has reviewed them yet.",
          "“আমাদের অনুবাদ” লেখা ৮৮টি হাদিস মূল আরবি থেকে এই অ্যাপের জন্য অনুবাদ করা। এগুলো এখনো কোনো আলেম যাচাই করেননি।",
        ),
    ),
    card(
      L("Duas & adhkar", "দোয়া ও যিকির"),
      text(
        "Each Sunnah dua opens the hadith it comes from. Meanings are this app’s own short wording.",
        "প্রতিটি সুন্নাহ দোয়া থেকে তার হাদিস খোলা যায়। অর্থগুলো এই অ্যাপের নিজস্ব সংক্ষিপ্ত ভাষা।",
      ) + chips([...adhkar, ...dhikr]),
    ),
    card(L("Prayer guide", "সালাত শিক্ষা"), chips(guide)),
    card(
      L("Special days", "বিশেষ দিন"),
      chips(
        Object.values(DAY_TEXT).flatMap(({ sources }) =>
          sources.map(({ source, hadith, url }): [string, string] => [
            source,
            hadith ? `#hadith/${hadith}` : (url ?? "#days"),
          ]),
        ),
      ),
    ),
    card(
      L("Sound", "অডিও"),
      text(
        `Duas and prayer words: Hisn al-Muslim read by Hamad ad-Duraihim, ${out("https://islamhouse.com", "IslamHouse.com")}, unchanged.`,
        `দোয়া ও সালাতের পাঠ: হিসনুল মুসলিম, পাঠে হামাদ আদ-দুরাইহিম, ${out("https://islamhouse.com", "IslamHouse.com")}, অপরিবর্তিত।`,
      ) +
        text(
          `Qur’an: ${out("https://www.mp3quran.net/eng/api", "MP3Quran")}, ${out("https://alquran.cloud/cdn", "Al Quran Cloud")} and ${out("https://everyayah.com", "EveryAyah")}. Adhan: ${out("https://aladhan.com", "AlAdhan")}. Rights stay with the reciters.`,
          `কুরআন: ${out("https://www.mp3quran.net/eng/api", "MP3Quran")}, ${out("https://alquran.cloud/cdn", "Al Quran Cloud")} ও ${out("https://everyayah.com", "EveryAyah")}। আযান: ${out("https://aladhan.com", "AlAdhan")}। স্বত্ব কারিদের।`,
        ),
    ),
    card(
      L("Prayer times, dates & places", "সালাতের সময়, তারিখ ও স্থান"),
      text(
        `Moon dates and the 99 names: ${out("https://aladhan.com", "AlAdhan")}. Places: ${out("https://www.geonames.org", "GeoNames")} (${out("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}, <a href="./places/NOTICE.txt">notice</a>) and ${out("https://photon.komoot.io", "Photon")} (© ${out("https://www.openstreetmap.org/copyright", "OpenStreetMap contributors")}).`,
        `চাঁদের তারিখ ও ৯৯ নাম: ${out("https://aladhan.com", "AlAdhan")}। স্থান: ${out("https://www.geonames.org", "GeoNames")} (${out("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}, <a href="./places/NOTICE.txt">স্বীকৃতি</a>) ও ${out("https://photon.komoot.io", "Photon")} (© ${out("https://www.openstreetmap.org/copyright", "OpenStreetMap contributors")})।`,
      ),
    ),
    card(
      L("Zakat", "যাকাত"),
      text(
        `${out("https://nzf.org.uk/wp-content/uploads/2021/03/NZF_Calculating-your-Zakat_A5_P_2021_V1.1.pdf", "National Zakat Foundation")}, ${out("https://seekersguidance.org/zakatcalculator/", "SeekersGuidance")}, ${out("https://islamic-relief.org/Zakat/nisab/", "Islamic Relief")}. Prices: ${out("https://gold-api.com", "Gold API")}, ${out("https://www.exchangerate-api.com", "Rates By Exchange Rate API")}.`,
        `${out("https://nzf.org.uk/wp-content/uploads/2021/03/NZF_Calculating-your-Zakat_A5_P_2021_V1.1.pdf", "National Zakat Foundation")}, ${out("https://seekersguidance.org/zakatcalculator/", "SeekersGuidance")}, ${out("https://islamic-relief.org/Zakat/nisab/", "Islamic Relief")}। দাম: ${out("https://gold-api.com", "Gold API")}, ${out("https://www.exchangerate-api.com", "Rates By Exchange Rate API")}।`,
      ),
    ),
    card(
      L("Halal check", "হালাল যাচাই"),
      text(
        `Products: ${out("https://world.openfoodfacts.org", "Open Food Facts")}, entered by volunteers, under the ${out("https://opendatacommons.org/licenses/odbl/1-0/", "Open Database License")}. Photos: their contributors, ${out("https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 3.0")}. Products missing there: ${out("https://fdc.nal.usda.gov", "USDA FoodData Central")} and the ${out("https://www.foodsafetykorea.go.kr", "Ministry of Food and Drug Safety, South Korea")}.`,
        `পণ্যের তথ্য: ${out("https://world.openfoodfacts.org", "Open Food Facts")}, স্বেচ্ছাসেবকদের দেওয়া, ${out("https://opendatacommons.org/licenses/odbl/1-0/", "Open Database License")}। ছবি: অবদানকারীদের, ${out("https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 3.0")}। সেখানে না থাকলে: ${out("https://fdc.nal.usda.gov", "USDA FoodData Central")} ও ${out("https://www.foodsafetykorea.go.kr", "দক্ষিণ কোরিয়ার খাদ্য ও ঔষধ মন্ত্রণালয়")}।`,
      ) +
        text(
          `Doubtful E-numbers: ${out("https://isomer-user-content.by.gov.sg/48/15766cc5-7b0d-4df0-938e-e61f1cb2b91e/FOOD%20ADDITIVE%20LISTING%205.pdf", "Muis, Singapore")}. Carmine: allowed by ${out("https://halalmui.org/en/mui-cochineal-fatwa-decision-taken-from-the-opinions-of-many-experts/", "MUI, Indonesia")}, forbidden by the State Mufti of Brunei. No scholar has reviewed this app’s list yet.`,
          `সন্দেহজনক ই-নম্বর: ${out("https://isomer-user-content.by.gov.sg/48/15766cc5-7b0d-4df0-938e-e61f1cb2b91e/FOOD%20ADDITIVE%20LISTING%205.pdf", "Muis, সিঙ্গাপুর")}। কারমিন: ${out("https://halalmui.org/en/mui-cochineal-fatwa-decision-taken-from-the-opinions-of-many-experts/", "MUI, ইন্দোনেশিয়া")} বৈধ বলেছে, ব্রুনাইয়ের মুফতি হারাম বলেছেন। এই তালিকা এখনো কোনো আলেম যাচাই করেননি।`,
        ),
    ),
    card(
      L("Fonts, icons & licences", "ফন্ট, আইকন ও লাইসেন্স"),
      `<p>${out("./content/NOTICES.txt", L("All notices", "সব নোটিশ"))} · ${out("./content/OFL.txt", "Amiri Quran")} · ${out("./content/BENGALI-OFL.txt", "Noto Sans Bengali")} · ${out("./LUCIDE_LICENSE.txt", "Lucide")}</p>`,
    ),
    `<section class="rf-letter" aria-label="${L("A few words for you", "আপনার জন্য কিছু কথা")}">
      <h2>${L("Assalamu alaikum, dear reader", "আসসালামু আলাইকুম, প্রিয় পাঠক")}</h2>
      <p>${L("Thank you for spending a part of your day here. May Allah accept your prayers and your good deeds, put peace in your heart, and make every difficulty easy for you. May He bless you, your parents and everyone you love, and gather us all in Jannah.", "দিনের একটু সময় এখানে কাটানোর জন্য আপনাকে ধন্যবাদ। আল্লাহ আপনার সালাত ও সব ভালো কাজ কবুল করুন, আপনার অন্তরে শান্তি দিন এবং আপনার প্রতিটি কষ্ট সহজ করে দিন। তিনি আপনাকে, আপনার মা-বাবাকে ও আপনার সব প্রিয়জনকে বরকত দিন এবং আমাদের সবাইকে জান্নাতে একত্র করুন।")}</p>
      <p>${L("If this app has helped you, just pray for us and our families.", "এই অ্যাপ আপনার উপকারে এলে শুধু আমাদের ও আমাদের পরিবারের জন্য দোয়া করবেন।")}</p>
      <p class="rf-signed"><strong>${L("Daily Deen team", "ডেইলি দ্বীন টিম")}</strong><small>${L("Made with Claude", "Claude-এর সাহায্যে তৈরি")}</small></p>
    </section>`,
  ].join("");
}
