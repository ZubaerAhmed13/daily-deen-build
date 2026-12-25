/**
 * Longer Bangla interface copy. It loads after the page, and only when the app
 * is used in Bangla, so the first start stays small for everyone.
 */
const bnDigits = (text: string) =>
  text.replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)]!);

export const MORE: Record<string, string> = {
  "Not tracked": "লেখা হয়নি",
  History: "হিসাব",
  Reminders: "স্মরণিকা",
  Sources: "উৎস",
  "No internet. The recording continues when you are back online.":
    "ইন্টারনেট নেই। সংযোগ ফিরলে রেকর্ডিং নিজে থেকেই চলবে।",
  "The connection is weak. Trying again…": "সংযোগ দুর্বল। আবার চেষ্টা হচ্ছে…",
  "This recording could not be played. Check your internet connection, then try again.":
    "রেকর্ডিং চালানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।",
  "This sound is not available on this device.":
    "এই ডিভাইসে শব্দটি পাওয়া যায় না।",
  "None yet.": "এখনো কিছু নেই।",
  "Prayer calendar": "সালাতের ক্যালেন্ডার",
  "Add to my calendar": "আমার ক্যালেন্ডারে যোগ করুন",
  "Uthmani 1.1.": "উসমানী ১.১।",
  "(non-commercial use).": "(অবাণিজ্যিক ব্যবহার)।",
  "From your chosen prayer source": "আপনার বাছাই করা সময়ের উৎস থেকে",
  "Following recitation": "তিলাওয়াতের সঙ্গে চলছে",
  "Follow active ayah": "চলমান আয়াত অনুসরণ করুন",
  "My dhikr": "আমার যিকির",
  "Source:": "উৎস:",
  Prayed: "আদায় হয়েছে",
  "On time": "সময়মতো",
  "Made up later": "পরে কাযা আদায়",
  Excused: "অব্যাহতি",
  "Record a prayer when you choose.": "ইচ্ছা হলে আদায় করা সালাত লিখে রাখুন।",
  "An empty entry means “not tracked”, not “missed”.":
    "ফাঁকা মানে “লেখা হয়নি”, “বাদ পড়েছে” নয়।",
  "You can distinguish on-time, made-up and excused prayers in the full history.":
    "পূর্ণ হিসাবে সময়মতো, কাযা ও অব্যাহতি আলাদা করে লেখা যায়।",
  "Everything stays in this browser.": "সবকিছু এই ব্রাউজারেই থাকে।",
  "Sunrise¹": "সূর্যোদয়¹",
  "Sunset²": "সূর্যাস্ত²",
  "¹ Timetable sunrise follows your selected prayer source and adjustments.":
    "¹ সময়সূচির সূর্যোদয় আপনার বাছাই করা উৎস ও সমন্বয় অনুযায়ী।",
  "² Sunset is calculated independently from coordinates without prayer adjustments.":
    "² সূর্যাস্ত সমন্বয় ছাড়া শুধু স্থানাঙ্ক থেকে আলাদাভাবে গণনা করা।",
  "A timezone change can skip a civil date; that row’s unavailable markers leave the rest of the month accessible.":
    "সময় অঞ্চল বদলালে কোনো তারিখ বাদ পড়তে পারে; মাসের বাকি দিনগুলো ঠিকই দেখা যাবে।",
  "At extreme latitudes, some solar events do not occur; follow your community’s guidance for unavailable times.":
    "মেরুর কাছাকাছি কিছু সময় ঘটে না; সেসব ক্ষেত্রে স্থানীয় মসজিদের নির্দেশনা মানুন।",
  "Offline city data:": "অফলাইন শহরের তথ্য:",
  Attribution: "স্বীকৃতি",
  ". Online search uses": "। অনলাইন অনুসন্ধানে ব্যবহৃত হয়",
  ". Typing searches offline on this device.":
    "। লেখার সময় এই ডিভাইসেই অফলাইনে খোঁজা হয়।",
  "Online search sends the query and selected country.":
    "অনলাইনে খুঁজলে আপনার লেখা শব্দ ও বাছাই করা দেশ পাঠানো হয়।",
  "Your settings, prayer records and saved reading stay on this device.":
    "আপনার সেটিংস, সালাতের হিসাব ও সংরক্ষিত পাঠ এই ডিভাইসেই থাকে।",
  "Keep a private copy in case you change phones.":
    "ফোন বদলালে কাজে লাগবে, তাই একটি ব্যক্তিগত কপি রাখুন।",
  "Save a copy": "একটি কপি রাখুন",
  "This phone has no working Arabic voice. You can add one in its text-to-speech settings.":
    "এই ফোনে আরবি কণ্ঠ কাজ করছে না। ফোনের টেক্সট-টু-স্পিচ সেটিংসে যোগ করা যায়।",
  "Restore a backup": "ব্যাকআপ ফিরিয়ে আনুন",
  // Text sources
  ", via": ", মাধ্যম:",
  "v1.0.21, with its notes.": "v1.0.21, টীকাসহ।",
  ", is available in Reading settings; its reuse is for non-commercial purposes.":
    " পড়ার সেটিংসে পাওয়া যায়; পুনর্ব্যবহার শুধু অবাণিজ্যিক কাজে।",
  "A translation does not replace the Arabic Qur’an.":
    "অনুবাদ আরবি কুরআনের বিকল্প নয়।",
  "Explanations: Al-Mukhtasar by the": "ব্যাখ্যা: আল-মুখতাসার, প্রকাশক",
  "(English, CC BY 4.0) and QuranEnc.com (Bangla), shown as published.":
    "(ইংরেজি, CC BY 4.0) এবং QuranEnc.com (বাংলা); যেমন প্রকাশিত তেমনই দেখানো।",
  ". Audio normally streams online.": "। অডিও সাধারণত অনলাইনে চলে।",
  "Optional Alafasy surah recordings can be downloaded into private on-device Cache Storage for personal offline listening; these recordings are not included in JSON backups and can be removed individually.":
    "অফলাইনে শোনার জন্য আলাফাসির তিলাওয়াত এই ডিভাইসে নামিয়ে রাখা যায়; সেগুলো ব্যাকআপে থাকে না এবং আলাদা করে মুছতে পারবেন।",
  "Rights remain with the reciters.": "স্বত্ব কারিদের।",
  "Search is on-device text matching, with diacritics ignored for search only.":
    "অনুসন্ধান এই ডিভাইসেই হয়; শুধু খোঁজার সময় হরকত উপেক্ষা করা হয়।",
  "Displayed text stays unchanged.": "দেখানো লেখা অপরিবর্তিত থাকে।",
  "Nothing here is written or changed by this app or by AI.":
    "এখানকার কিছুই এই অ্যাপ বা এআই লেখেনি বা বদলায়নি।",
  "Bangla meanings and complete footnotes: Abu Bakr Zakaria / QuranEnc.com v1.1.1.":
    "বাংলা অর্থ ও সম্পূর্ণ টীকা: আবু বকর যাকারিয়া / QuranEnc.com v1.1.1।",
};
export const MORE_PATTERNS: [RegExp, (...args: string[]) => string][] = [
  [
    /^(\d+) prayers? recorded for this date$/,
    (count) => `আজ ${bnDigits(count)}টি সালাত লেখা হয়েছে`,
  ],
  [
    /^(\d+) prayers? recorded in this month$/,
    (count) => `এ মাসে ${bnDigits(count)}টি সালাত লেখা হয়েছে`,
  ],
];
