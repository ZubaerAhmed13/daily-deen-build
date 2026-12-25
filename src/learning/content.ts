import { HADITH_IDS } from "../hadith/links.ts";
// Short editorial summaries, not verbatim hadith translations or fatwas.
export const HADITH = [
  {
    ref: "Sahih al-Bukhari 1",
    hadith: HADITH_IDS["bukhari:1"],
    en: "Intention",
    bn: "নিয়ত",
    meaning:
      "The value of an action is connected to its intention. Begin your daily acts with a sincere purpose.",
    meaningBn:
      "কাজের মূল্য নিয়তের সঙ্গে সম্পর্কিত। প্রতিদিনের কাজ আন্তরিক উদ্দেশ্য নিয়ে শুরু করুন।",
  },
  {
    ref: "Sahih al-Bukhari 631",
    hadith: HADITH_IDS["bukhari:631"],
    en: "Learn prayer",
    bn: "সালাত শিখুন",
    meaning:
      "The Prophet taught his companions to follow his example in prayer and to teach their families.",
    meaningBn:
      "নবী ﷺ তাঁর সাহাবিদের তাঁর দেখানো পদ্ধতিতে সালাত আদায় করতে এবং পরিবারকে তা শেখাতে বলেছেন।",
  },
  {
    ref: "Sahih al-Bukhari 6114",
    hadith: HADITH_IDS["bukhari:6114"],
    en: "Real strength",
    bn: "প্রকৃত শক্তি",
    meaning:
      "Self-control in anger is a sign of strength. Make room for a calm response.",
    meaningBn:
      "রাগের সময় নিজেকে নিয়ন্ত্রণ করাই প্রকৃত শক্তির পরিচয়। শান্তভাবে উত্তর দেওয়ার অভ্যাস করুন।",
  },
  {
    ref: "Sahih al-Bukhari 6018",
    hadith: HADITH_IDS["bukhari:6018"],
    en: "Kind speech",
    bn: "সুন্দর কথা",
    meaning:
      "Faith calls us to speak good words or remain silent, and to treat neighbours and guests well.",
    meaningBn:
      "ঈমান আমাদের ভালো কথা বলতে অথবা নীরব থাকতে এবং প্রতিবেশী ও অতিথির সঙ্গে ভালো আচরণ করতে শেখায়।",
  },
  {
    ref: "Sahih Muslim 2699a",
    hadith: HADITH_IDS["muslim:2699a"],
    en: "Help one another",
    bn: "একে অন্যকে সাহায্য করুন",
    meaning:
      "Helping someone through difficulty and seeking knowledge are valued acts of service.",
    meaningBn:
      "বিপদে মানুষকে সাহায্য করা এবং জ্ঞান অর্জন করা মর্যাদাপূর্ণ কাজ।",
  },
];
export const VERSES = [
  "94:5",
  "2:152",
  "13:28",
  "20:114",
  "2:286",
  "112:1",
  "39:53",
];
export const DUAS_DAILY = ["20:114", "2:201", "3:8", "14:40", "25:74"];
export const PRAYER_STEPS = [
  [
    "Prepare",
    "প্রস্তুতি",
    "Make wudu, wear clean clothing that covers the required parts of the body, and choose a clean place. Check that the prayer time has begun.",
    "ওযু করুন, শরীরের আবশ্যক অংশ ঢেকে পরিষ্কার পোশাক পরুন এবং পরিচ্ছন্ন জায়গা বেছে নিন। সালাতের সময় হয়েছে কি না দেখে নিন।",
  ],
  [
    "Face the Qibla",
    "কিবলামুখী হোন",
    "Face the Kaaba’s direction and intend in your heart which prayer you are offering.",
    "কাবার দিকে মুখ করুন এবং কোন সালাত আদায় করবেন তা মনে স্থির করুন।",
  ],
  [
    "Begin with takbir",
    "তাকবির দিয়ে শুরু করুন",
    "Stand if able. Say Allahu Akbar to begin. The placement and raising of the hands vary by school; learn the practice you follow from a teacher.",
    "সক্ষম হলে দাঁড়ান। আল্লাহু আকবার বলে শুরু করুন। হাত তোলা ও বাঁধার পদ্ধতিতে মাজহাবভেদে পার্থক্য আছে; আপনার অনুসৃত পদ্ধতি শিক্ষকের কাছে শিখুন।",
  ],
  [
    "Recite while standing",
    "দাঁড়িয়ে তিলাওয়াত",
    "Recite Al-Fatihah. In the first two rak‘ahs, add another passage from the Qur’an. Congregational recitation rules vary; follow your imam and school.",
    "সূরা আল-ফাতিহা পড়ুন। প্রথম দুই রাকআতে কুরআনের আরেকটি অংশ পড়ুন। জামাতে কিরাআতের নিয়মে পার্থক্য আছে; আপনার ইমাম ও মাজহাবের নির্দেশনা অনুসরণ করুন।",
  ],
  [
    "Bow in ruku",
    "রুকু করুন",
    "Say Allahu Akbar and bow with a settled posture. Glorify Allah, then rise and stand upright.",
    "আল্লাহু আকবার বলে স্থিরভাবে রুকু করুন। আল্লাহর পবিত্রতা ঘোষণা করে উঠে সোজা হয়ে দাঁড়ান।",
  ],
  [
    "Prostrate twice",
    "দুইবার সিজদা করুন",
    "Go into sujud, sit briefly between the two prostrations, then prostrate again. Let each posture settle. This completes one rak‘ah.",
    "সিজদা করুন, দুই সিজদার মাঝে কিছুক্ষণ বসুন, তারপর আবার সিজদা করুন। প্রতিটি অবস্থায় স্থির থাকুন। এভাবে এক রাকআত সম্পূর্ণ হয়।",
  ],
  [
    "Continue the prayer",
    "সালাত চালিয়ে যান",
    "Rise for the next rak‘ah. Sit for tashahhud after the second rak‘ah; for a three- or four-rak‘ah prayer, continue the remaining units and sit again at the end.",
    "পরের রাকআতের জন্য উঠুন। দ্বিতীয় রাকআতের পর তাশাহহুদের জন্য বসুন। তিন বা চার রাকআতের সালাতে বাকি রাকআত শেষ করে আবার বসুন।",
  ],
  [
    "Finish with salam",
    "সালাম দিয়ে শেষ করুন",
    "In the final sitting recite tashahhud, blessings on the Prophet and supplication as taught. End with salam. Ask a qualified teacher to check your prayer in person.",
    "শেষ বৈঠকে শেখানো নিয়মে তাশাহহুদ, নবীর প্রতি দরুদ ও দোয়া পড়ুন। সালাম দিয়ে শেষ করুন। যোগ্য শিক্ষকের কাছে সরাসরি সালাতের পদ্ধতি যাচাই করে নিন।",
  ],
];
export const LETTERS = [
  ["ا", "Alif", "আলিফ"],
  ["ب", "Ba", "বা"],
  ["ت", "Ta", "তা"],
  ["ث", "Tha", "ছা"],
  ["ج", "Jim", "জীম"],
  ["ح", "Ha", "হা"],
  ["خ", "Kha", "খা"],
  ["د", "Dal", "দাল"],
  ["ذ", "Dhal", "যাল"],
  ["ر", "Ra", "রা"],
  ["ز", "Zay", "যায়"],
  ["س", "Sin", "সীন"],
  ["ش", "Shin", "শীন"],
  ["ص", "Sad", "সোয়াদ"],
  ["ض", "Dad", "দোয়াদ"],
  ["ط", "Ta", "ত্বা"],
  ["ظ", "Dha", "যোয়া"],
  ["ع", "Ayn", "আইন"],
  ["غ", "Ghayn", "গাইন"],
  ["ف", "Fa", "ফা"],
  ["ق", "Qaf", "ক্বাফ"],
  ["ك", "Kaf", "কাফ"],
  ["ل", "Lam", "লাম"],
  ["م", "Mim", "মীম"],
  ["ن", "Nun", "নূন"],
  ["ه", "Ha", "হা"],
  ["و", "Waw", "ওয়াও"],
  ["ي", "Ya", "ইয়া"],
];
