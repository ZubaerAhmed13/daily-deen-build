import { L } from "../core/language.ts";
import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import { westernDigits } from "../library/corpus.ts";
import { sourceName } from "../companion/sources.ts";
import { esc, icon } from "../ui/shared.ts";

// Curated reference summaries, NOT verbatim hadith translations.
// Every number resolves to one specific narration in Sahih al-Bukhari or Sahih Muslim.
// Each opens in full in the Hadith library.
export const HADITH_TOPICS = [
  ["all", "All topics", "সব বিষয়"],
  ["faith", "Faith & intentions", "ঈমান ও নিয়ত"],
  ["prayer", "Wudu & prayer", "ওজু ও সালাত"],
  ["quran", "Qur’an & learning", "কুরআন ও শিক্ষা"],
  ["dhikr", "Remembrance & worship", "যিকির ও ইবাদত"],
  ["character", "Character & kindness", "আচরণ ও সদাচার"],
] as const;
export type HadithTopic = (typeof HADITH_TOPICS)[number][0];
export interface HadithNote {
  id: string;
  topic: Exclude<HadithTopic, "all">;
  ref: string;
  /** The full text in the app’s own Hadith library. */
  hadith: number;
  title: string;
  titleBn: string;
  meaning: string;
  meaningBn: string;
}
const item = (
  id: string,
  topic: HadithNote["topic"],
  collection: "bukhari" | "muslim",
  number: string,
  title: string,
  titleBn: string,
  meaning: string,
  meaningBn: string,
): HadithNote => ({
  id,
  topic,
  ref: `Sahih ${collection === "bukhari" ? "al-Bukhari" : "Muslim"} ${number}`,
  hadith: HADITH_IDS[`${collection}:${number}` as HadithRef],
  title,
  titleBn,
  meaning,
  meaningBn,
});
export const CURATED_HADITH: readonly HadithNote[] = [
  item(
    "intentions",
    "faith",
    "bukhari",
    "1",
    "Begin with intention",
    "নিয়ত দিয়ে শুরু",
    "Actions are judged by their intentions. Renew your purpose before worship and everyday work.",
    "কাজের মূল্য নিয়তের সঙ্গে সম্পর্কিত। ইবাদত ও দৈনন্দিন কাজের আগে উদ্দেশ্য ঠিক করুন।",
  ),
  item(
    "pillars",
    "faith",
    "bukhari",
    "8",
    "The five pillars",
    "ইসলামের পাঁচ স্তম্ভ",
    "The narration identifies testimony of faith, prayer, zakat, Hajj and Ramadan fasting as Islam’s five foundations.",
    "এই বর্ণনায় শাহাদাত, সালাত, যাকাত, হজ ও রমজানের রোজাকে ইসলামের পাঁচ ভিত্তি বলা হয়েছে।",
  ),
  item(
    "wudu",
    "prayer",
    "bukhari",
    "159",
    "Learning wudu",
    "ওজুর পদ্ধতি",
    "A companion demonstrated the Prophet’s washing sequence. Use the prayer guide for its steps and ask a teacher to check them.",
    "একজন সাহাবি নবী ﷺ-এর ওজুর ধাপ দেখিয়েছেন। গাইড দেখে অনুশীলন করুন এবং শিক্ষকের কাছে যাচাই করুন।",
  ),
  item(
    "after-wudu",
    "prayer",
    "muslim",
    "234b",
    "Words after wudu",
    "ওজুর পরের যিকির",
    "After completing ablution, a declaration affirming Allah’s oneness and Muhammad’s message is narrated.",
    "ওজু শেষ করে আল্লাহর একত্ব ও মুহাম্মদ ﷺ-এর রিসালাতের সাক্ষ্য দেওয়ার কথা এসেছে।",
  ),
  item(
    "learn-prayer",
    "prayer",
    "bukhari",
    "631",
    "Learn how to pray",
    "সালাত শিখুন",
    "The Prophet directed companions to pray following his example and to pass their learning to their families.",
    "নবী ﷺ সাহাবিদের তাঁর দেখানো পদ্ধতিতে সালাত পড়তে ও পরিবারকে শেখাতে বলেছেন।",
  ),
  item(
    "calm-prayer",
    "prayer",
    "bukhari",
    "757",
    "Slow down in prayer",
    "সালাতে স্থিরতা",
    "Prayer includes settling calmly in bowing, standing, prostration and sitting, rather than rushing movements.",
    "সালাতে তাড়াহুড়া নয়; রুকু, দাঁড়ানো, সিজদা ও বসার প্রতিটি অবস্থায় স্থিরতা জরুরি।",
  ),
  item(
    "five-prayers",
    "prayer",
    "bukhari",
    "528",
    "Return to the five prayers",
    "পাঁচ ওয়াক্ত সালাত",
    "The five daily prayers are compared to washing in a river five times: repeated worship cleanses wrongdoing.",
    "পাঁচ ওয়াক্ত সালাতকে দিনে পাঁচবার নদীতে গোসলের সঙ্গে তুলনা করা হয়েছে; নিয়মিত সালাত গুনাহ মোচনের মাধ্যম।",
  ),
  item(
    "after-prayer",
    "prayer",
    "muslim",
    "591",
    "Remember Allah after prayer",
    "সালাতের পর যিকির",
    "The Prophet sought forgiveness three times after finishing prayer and remembered Allah as the source of peace.",
    "নবী ﷺ সালাত শেষে তিনবার ক্ষমা চাইতেন এবং আল্লাহকে শান্তির উৎস হিসেবে স্মরণ করতেন।",
  ),
  item(
    "quran-learning",
    "quran",
    "bukhari",
    "5027",
    "Learn and teach the Qur’an",
    "কুরআন শিখুন ও শেখান",
    "Learning the Qur’an and teaching it to others is praised. Begin with a manageable passage.",
    "কুরআন শেখা ও অন্যকে শেখানোর মর্যাদা বর্ণিত হয়েছে। অল্প অংশ দিয়ে শুরু করুন।",
  ),
  item(
    "seeking-knowledge",
    "quran",
    "muslim",
    "2699a",
    "Seek beneficial knowledge",
    "উপকারী জ্ঞান অর্জন",
    "This longer narration values seeking knowledge, easing hardship and gathering to recite and study the Qur’an.",
    "এই দীর্ঘ বর্ণনায় জ্ঞান অর্জন, বিপদে সহায়তা এবং একসঙ্গে কুরআন পাঠ ও অধ্যয়নের মর্যাদা এসেছে।",
  ),
  item(
    "ramadan",
    "dhikr",
    "bukhari",
    "1901",
    "Fast with sincere faith",
    "ঈমান নিয়ে রোজা",
    "Ramadan fasting with sincere faith and hope for Allah’s reward is linked with forgiveness; the narration also mentions Laylat al-Qadr.",
    "ঈমান ও সওয়াবের আশায় রমজানের রোজা পালনের সঙ্গে ক্ষমার সুসংবাদ এসেছে; লাইলাতুল কদরের কথাও রয়েছে।",
  ),
  item(
    "remembrance",
    "dhikr",
    "muslim",
    "2675a",
    "Remember Allah often",
    "বেশি বেশি আল্লাহকে স্মরণ",
    "A sacred narration emphasizes Allah’s nearness to the servant who remembers Him.",
    "হাদিসে কুদসিতে আল্লাহকে স্মরণকারী বান্দার প্রতি তাঁর নৈকট্যের কথা এসেছে।",
  ),
  item(
    "consistency",
    "dhikr",
    "bukhari",
    "6465",
    "Small, regular good deeds",
    "অল্প হলেও নিয়মিত আমল",
    "Consistent good deeds, even if few, are beloved. Choose an amount you can sustain.",
    "অল্প হলেও নিয়মিত সৎকাজ প্রিয়। সামর্থ্য অনুযায়ী চালিয়ে যেতে পারবেন এমন আমল বেছে নিন।",
  ),
  item(
    "no-harm",
    "character",
    "bukhari",
    "10",
    "Do not harm others",
    "অন্যকে কষ্ট দেবেন না",
    "The narration links being a Muslim with keeping fellow Muslims safe from harm by speech and actions.",
    "বর্ণনায় মুসলিমদের নিজের কথা ও কাজের অনিষ্ট থেকে নিরাপদ রাখার শিক্ষা এসেছে।",
  ),
  item(
    "good-for-others",
    "character",
    "bukhari",
    "13",
    "Wish good for others",
    "অন্যের জন্য কল্যাণ চান",
    "Faith is linked to wanting for one’s brother the good one wants for oneself.",
    "নিজের জন্য যে কল্যাণ চান, ভাইয়ের জন্যও তা চাওয়া ঈমানের সঙ্গে সম্পর্কিত।",
  ),
  item(
    "good-character",
    "character",
    "bukhari",
    "3559",
    "Good character matters",
    "উত্তম চরিত্র",
    "The Prophet discouraged indecent language and praised those with the best manners.",
    "নবী ﷺ অশালীন ভাষা পরিহার করেছেন এবং উত্তম চরিত্রের প্রশংসা করেছেন।",
  ),
  item(
    "kind-words",
    "character",
    "bukhari",
    "6018",
    "Speak good or be silent",
    "ভালো কথা বলুন",
    "Speak beneficial words or remain silent; the same narration calls for care toward neighbours and guests.",
    "ভালো কথা বলুন অথবা নীরব থাকুন; একই বর্ণনায় প্রতিবেশী ও মেহমানের প্রতি সদাচারের কথা আছে।",
  ),
  item(
    "anger",
    "character",
    "bukhari",
    "6114",
    "Strength is self-control",
    "আত্মসংযমই শক্তি",
    "Real strength is shown by controlling oneself when angry, not by overpowering other people.",
    "প্রকৃত শক্তি অন্যকে হারানো নয়; রাগের সময় নিজেকে সংযত রাখা।",
  ),
  item(
    "help",
    "character",
    "bukhari",
    "2442",
    "Help in times of hardship",
    "বিপদে পাশে থাকুন",
    "Do not oppress or abandon others in difficulty; easing a person’s hardship is greatly valued.",
    "কারও প্রতি জুলুম করবেন না বা বিপদে ফেলে রাখবেন না; মানুষের কষ্ট লাঘবের মর্যাদা আছে।",
  ),
  item(
    "respect",
    "character",
    "muslim",
    "2564a",
    "Avoid contempt and injustice",
    "অবজ্ঞা ও অন্যায় এড়ান",
    "The narration warns against jealousy, hostility, humiliation and disregarding the dignity of others.",
    "এই বর্ণনায় হিংসা, শত্রুতা, অপমান এবং অন্যের মর্যাদা ক্ষুণ্ণ করা থেকে সতর্ক করা হয়েছে।",
  ),
];
export function filterHadith(
  query: string,
  topic: HadithTopic = "all",
): HadithNote[] {
  const parts = westernDigits(query)
    .normalize("NFKC")
    .toLocaleLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return CURATED_HADITH.filter((h) => {
    if (topic !== "all" && h.topic !== topic) return false;
    const text = [h.ref, h.id, h.title, h.titleBn, h.meaning, h.meaningBn]
      .join(" ")
      .normalize("NFKC")
      .toLocaleLowerCase();
    return parts.every((part) => text.includes(part));
  });
}
const topicLabel = (topic: HadithTopic) => {
  const found = HADITH_TOPICS.find(([key]) => key === topic)!;
  return L(found[1], found[2]);
};
export function hadithLibraryView(): string {
  return `<section class="card hadith-intro">
    <div class="hadith-controls" role="search" aria-label="${L("Find hadith", "হাদিস খুঁজুন")}">
      <label class="sr-only" for="hadith-search">${L("Search Hadith", "হাদিস অনুসন্ধান")}</label>
      <div class="find-field">${icon("search")}<input type="search" id="hadith-search" maxlength="120" autocomplete="off" placeholder="${L("Prayer, kindness, 591…", "সালাত, সদাচার, ৫৯১…")}"></div>
      <label for="hadith-topic">${L("Topic", "বিষয়")}</label>
      <select id="hadith-topic">${HADITH_TOPICS.map(([id, en, bn]) => `<option value="${id}">${L(en, bn)}</option>`).join("")}</select>
    </div>
    <p class="small">${L("Short summaries, not full translations.", "সংক্ষিপ্ত ভাবার্থ, হুবহু অনুবাদ নয়।")}</p>
    <p class="small" role="status" aria-live="polite" id="hadith-count"></p>
  </section>
  <div id="hadith-results" class="hadith-results"></div>`;
}
export function hadithCard(h: HadithNote): string {
  return `<article class="card hadith-entry" data-hadith="${esc(h.id)}" data-topic="${esc(h.topic)}">
    <div class="hadith-entry-top"><span class="pill">${esc(topicLabel(h.topic))}</span><span class="small">${esc(sourceName(h.ref))}</span></div>
    <h3>${esc(L(h.title, h.titleBn))}</h3>
    <p>${esc(L(h.meaning, h.meaningBn))}</p>
    <a class="button secondary" href="#hadith/${h.hadith}">${L("Read the full hadith", "পুরো হাদিস পড়ুন")}</a>
  </article>`;
}
export function mountHadithLibrary(host: HTMLElement): () => void {
  const search = host.querySelector<HTMLInputElement>("#hadith-search")!;
  const topic = host.querySelector<HTMLSelectElement>("#hadith-topic")!;
  const results = host.querySelector<HTMLElement>("#hadith-results")!;
  const status = host.querySelector<HTMLElement>("#hadith-count")!;
  const render = () => {
    const found = filterHadith(
      search.value.slice(0, 120),
      topic.value as HadithTopic,
    );
    results.innerHTML = found.length
      ? found.map(hadithCard).join("")
      : `<section class="card"><p>${L("No hadith found. Try a different topic or keyword.", "কোনো হাদিস পাওয়া যায়নি। অন্য বিষয় বা শব্দ দিয়ে খুঁজুন।")}</p></section>`;
    status.textContent = L(
      `${found.length} of ${CURATED_HADITH.length} narrations shown`,
      `${CURATED_HADITH.length.toLocaleString("bn-BD")}টির মধ্যে ${found.length.toLocaleString("bn-BD")}টি বর্ণনা দেখানো হচ্ছে`,
    );
  };
  search.addEventListener("input", render);
  topic.addEventListener("change", render);
  render();
  return () => {
    search.removeEventListener("input", render);
    topic.removeEventListener("change", render);
  };
}
