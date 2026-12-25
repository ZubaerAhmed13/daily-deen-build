import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import type { Source } from "./days-data.ts";

/** What each day is, why it matters and what to do, in the app's own words. */
type Text = [string, string];
export interface DayText {
  history: Text;
  why: Text;
  todo: Text[];
  /** Where scholars differ, or something to be careful about. */
  note?: Text;
  sources: Source[];
}
const web = (book: string, name: string, number: string): Source => ({
  source: `${name} ${number}`,
  hadith: HADITH_IDS[`${book}:${number}` as HadithRef],
});
const bukhari = (n: string) => web("bukhari", "Sahih al-Bukhari", n);
const muslim = (n: string) => web("muslim", "Sahih Muslim", n);
const quran = (ref: string): Source => ({
  source: `Qur’an ${ref}`,
  url: `#quran/${ref.replace(":", "/")}`,
});
const inApp = (source: string, hadith: number): Source => ({ source, hadith });
const BOTH = "Sahih al-Bukhari and Sahih Muslim";

export const DAY_TEXT: Record<string, DayText> = {
  friday: {
    history: [
      "Adam was created on a Friday, entered Paradise on it and left it on it. Allah commands believers in the Qur’an to leave trade and hurry to the Friday prayer when the call is given.",
      "আদম (আ.)-কে শুক্রবারে সৃষ্টি করা হয়, এ দিনই তিনি জান্নাতে যান এবং এ দিনই সেখান থেকে বের হন। কুরআনে আল্লাহ আদেশ করেছেন, জুমার আযান হলে বেচাকেনা ছেড়ে সালাতের দিকে ছুটে যেতে।",
    ],
    why: [
      "It is the best day of the week and has an hour in which dua is answered. The two-rak‘ah Friday prayer replaces Dhuhr and is a duty for every adult man who is resident and able. Women may join, or pray Dhuhr at home.",
      "এটি সপ্তাহের সেরা দিন এবং এতে দোয়া কবুলের একটি সময় আছে। দুই রাকাত জুমা যোহরের বদলে আদায় হয়; সক্ষম ও মুকিম প্রত্যেক প্রাপ্তবয়স্ক পুরুষের জন্য এটি ফরজ। নারীরা যোগ দিতে পারেন, অথবা ঘরে যোহর পড়বেন।",
    ],
    todo: [
      [
        "Take a full bath and wear clean, good clothes. Men use perfume.",
        "গোসল করুন এবং পরিষ্কার, ভালো পোশাক পরুন। পুরুষেরা সুগন্ধি ব্যবহার করুন।",
      ],
      ["Go to the mosque early.", "আগে আগে মসজিদে যান।"],
      [
        "Pray two rak‘ahs before you sit down.",
        "বসার আগে দুই রাকাত সালাত পড়ুন।",
      ],
      ["Stay silent and listen to the sermon.", "চুপ থেকে খুতবা শুনুন।"],
      [
        "Send many blessings on the Prophet ﷺ.",
        "নবী ﷺ-এর ওপর বেশি বেশি দরুদ পড়ুন।",
      ],
      [
        "Make dua, above all in the last hour before Maghrib.",
        "দোয়া করুন, বিশেষ করে মাগরিবের আগের শেষ সময়ে।",
      ],
      [
        "Read Surah al-Kahf; many scholars recommend it.",
        "সূরা কাহফ পড়ুন; অনেক আলেম এটি উত্তম বলেছেন।",
      ],
    ],
    sources: [
      quran("62:9"),
      inApp("Sahih Muslim", 3711),
      inApp(BOTH, 5393),
      inApp(BOTH, 5205),
      inApp(BOTH, 3107),
      bukhari("935"),
      web("abudawud", "Abu Dawud", "1047"),
      web("abudawud", "Abu Dawud", "1048"),
      web("abudawud", "Abu Dawud", "1067"),
    ],
  },
  white: {
    history: [
      "They are called white because the full moon lights these nights. The Prophet ﷺ told his companions to fast three days each month, and named the 13th, 14th and 15th.",
      "পূর্ণিমার আলোয় রাতগুলো উজ্জ্বল থাকে, তাই এর নাম আইয়ামে বীয বা উজ্জ্বল দিন। নবী ﷺ সাহাবিদের প্রতি মাসে তিনটি রোজা রাখতে বলেছেন এবং ১৩, ১৪ ও ১৫ তারিখের কথা উল্লেখ করেছেন।",
    ],
    why: [
      "Each good deed counts ten times, so three fasts a month are like fasting all month, and doing it always is like fasting for life.",
      "প্রতিটি নেক আমলের সওয়াব দশ গুণ। তাই মাসে তিন রোজা পুরো মাস রোজার মতো, আর নিয়মিত রাখলে সারা জীবন রোজা রাখার মতো।",
    ],
    todo: [
      ["Fast the three days if you can.", "সম্ভব হলে তিন দিন রোজা রাখুন।"],
      [
        "If you miss them, fast any three days of the month.",
        "না পারলে মাসের যেকোনো তিন দিন রোজা রাখুন।",
      ],
      [
        "Pray some night prayer and Duha.",
        "কিছু রাতের সালাত ও চাশতের সালাত পড়ুন।",
      ],
    ],
    sources: [
      inApp("at-Tirmidhi, an-Nasa’i and Ahmad", 10108),
      inApp(BOTH, 4538),
      inApp(BOTH, 6017),
    ],
  },
  year: {
    history: [
      "The Islamic calendar counts from the Hijrah, the Prophet’s ﷺ move from Makkah to Madinah. The companions agreed on it in the time of the caliph Umar, and the year begins with Muharram.",
      "হিজরি বছর গণনা হয় নবী ﷺ-এর মক্কা থেকে মদিনায় হিজরত থেকে। খলিফা উমর (রা.)-এর সময় সাহাবিরা এতে একমত হন। বছর শুরু হয় মুহাররম দিয়ে।",
    ],
    why: [
      "Muharram is one of the four sacred months. After Ramadan, the best month to fast in is Muharram.",
      "মুহাররম চারটি সম্মানিত মাসের একটি। রমজানের পর রোজার সেরা মাস মুহাররম।",
    ],
    todo: [
      [
        "Look back at your year and turn to Allah.",
        "গত বছরের দিকে ফিরে দেখুন এবং আল্লাহর কাছে তাওবা করুন।",
      ],
      [
        "Fast as many days as you can this month.",
        "এ মাসে যত পারেন রোজা রাখুন।",
      ],
      [
        "Keep away from sin; it is graver in a sacred month.",
        "গুনাহ থেকে দূরে থাকুন; সম্মানিত মাসে তা আরও গুরুতর।",
      ],
      [
        "Plan to fast the 9th and 10th, Ashura.",
        "৯ ও ১০ তারিখ আশুরার রোজার পরিকল্পনা করুন।",
      ],
    ],
    note: [
      "There is no special prayer, fast or celebration for the first day itself.",
      "শুধু প্রথম দিনটির জন্য আলাদা কোনো সালাত, রোজা বা উৎসব নেই।",
    ],
    sources: [quran("9:36"), inApp("Sahih Muslim", 11261), bukhari("3934")],
  },
  ashura: {
    history: [
      "On this day Allah saved Musa and his people and drowned Pharaoh. In Madinah the Prophet ﷺ found the Jews fasting in thanks for it and said Muslims have more right to Musa, so he fasted and told people to fast. On the same date in 61 AH his grandson Husayn was killed at Karbala.",
      "এ দিন আল্লাহ মুসা (আ.) ও তাঁর জাতিকে রক্ষা করেন এবং ফেরাউনকে ডুবিয়ে দেন। মদিনায় নবী ﷺ দেখলেন ইহুদিরা এর শুকরিয়ায় রোজা রাখে। তিনি বললেন, মুসার ওপর আমাদের হক বেশি; তিনি রোজা রাখলেন ও রাখতে বললেন। ৬১ হিজরির একই তারিখে তাঁর নাতি হুসাইন (রা.) কারবালায় শহীদ হন।",
    ],
    why: [
      "The Prophet ﷺ hoped that fasting Ashura wipes out the small sins of the year before.",
      "নবী ﷺ আশা করেছেন, আশুরার রোজা আগের এক বছরের ছোট গুনাহ মুছে দেয়।",
    ],
    todo: [
      ["Fast the 10th of Muharram.", "১০ মুহাররম রোজা রাখুন।"],
      [
        "Fast the 9th with it; the 11th if you missed the 9th.",
        "সাথে ৯ তারিখেও রাখুন; ৯ না পারলে ১১ তারিখে।",
      ],
      [
        "Thank Allah for saving Musa, and trust Him in hardship.",
        "মুসা (আ.)-কে রক্ষার জন্য আল্লাহর শুকরিয়া করুন এবং বিপদে তাঁর ওপর ভরসা রাখুন।",
      ],
    ],
    note: [
      "Hitting oneself and loud wailing are not from the Prophet’s teaching.",
      "নিজেকে আঘাত করা ও উচ্চস্বরে বিলাপ নবীজির শিক্ষা নয়।",
    ],
    sources: [
      bukhari("2004"),
      muslim("1134a"),
      muslim("1162b"),
      inApp(BOTH, 10121),
    ],
  },
  mawlid: {
    history: [
      "The Prophet Muhammad ﷺ was born in Makkah on a Monday in the Year of the Elephant. The 12th of Rabi al-Awwal is the best-known date; historians also give others. Many also place his death in this month, in 11 AH.",
      "নবী মুহাম্মদ ﷺ হাতির বছরে এক সোমবারে মক্কায় জন্মগ্রহণ করেন। ১২ রবিউল আউয়াল সবচেয়ে পরিচিত তারিখ; ইতিহাসবিদেরা অন্য তারিখও বলেছেন। অনেকে তাঁর ইন্তেকালও এ মাসে, ১১ হিজরিতে, উল্লেখ করেন।",
    ],
    why: [
      "Allah sent him as a mercy to all the worlds and as the best example to follow.",
      "আল্লাহ তাঁকে সমস্ত জগতের জন্য রহমত ও সর্বোত্তম আদর্শ করে পাঠিয়েছেন।",
    ],
    todo: [
      [
        "Read about his life and teach it to your family.",
        "তাঁর জীবনী পড়ুন এবং পরিবারকে শেখান।",
      ],
      ["Send blessings on him often.", "তাঁর ওপর বেশি বেশি দরুদ পড়ুন।"],
      [
        "Choose one sunnah and keep it.",
        "একটি সুন্নাহ বেছে নিয়ে নিয়মিত পালন করুন।",
      ],
      [
        "Fast on Mondays, the day he was born.",
        "সোমবার রোজা রাখুন, যেদিন তিনি জন্মেছেন।",
      ],
    ],
    note: [
      "The Prophet ﷺ and his companions did not mark this date each year. Some scholars allow gatherings that remember him; others say it is an added practice and avoid it.",
      "নবী ﷺ ও সাহাবিরা প্রতিবছর এ তারিখ পালন করেননি। কিছু আলেম তাঁকে স্মরণ করার মজলিস জায়েজ বলেন; অন্যরা একে পরে যোগ হওয়া কাজ মনে করে এড়িয়ে চলেন।",
    ],
    sources: [quran("21:107"), quran("33:21"), quran("33:56"), muslim("1162e")],
  },
  miraj: {
    history: [
      "In one night Allah took the Prophet ﷺ from Makkah to al-Aqsa Mosque in Jerusalem, and from there up through the heavens. There the five daily prayers were made a duty.",
      "এক রাতে আল্লাহ নবী ﷺ-কে মক্কা থেকে জেরুজালেমের মসজিদুল আকসায় এবং সেখান থেকে আসমানসমূহে নিয়ে যান। সেখানেই পাঁচ ওয়াক্ত সালাত ফরজ হয়।",
    ],
    why: [
      "Prayer is the gift of this night: five prayers a day with the reward of fifty.",
      "সালাত এই রাতের উপহার: দিনে পাঁচ ওয়াক্ত, সওয়াব পঞ্চাশের।",
    ],
    todo: [
      ["Pray your five prayers on time.", "পাঁচ ওয়াক্ত সালাত সময়মতো পড়ুন।"],
      [
        "Read the start of Surah al-Isra with its meaning.",
        "সূরা বনি ইসরাইলের শুরু অর্থসহ পড়ুন।",
      ],
      [
        "Tell your children the story from sound hadith.",
        "সহিহ হাদিস থেকে সন্তানদের ঘটনাটি শোনান।",
      ],
    ],
    note: [
      "The 27th of Rajab is a popular date, but the exact night is not known. No special prayer or fast for it is proven.",
      "২৭ রজব প্রচলিত তারিখ, তবে সঠিক রাত নিশ্চিতভাবে জানা নেই। এর জন্য আলাদা কোনো সালাত বা রোজা প্রমাণিত নয়।",
    ],
    sources: [quran("17:1"), bukhari("349")],
  },
  barat: {
    history: [
      "Sha‘ban lies between Rajab and Ramadan. The Prophet ﷺ fasted more in it than in any month but Ramadan, and said that deeds are raised to Allah in it. Reports speak of forgiveness on its middle night.",
      "শাবান রজব ও রমজানের মাঝের মাস। রমজান ছাড়া নবী ﷺ এ মাসেই সবচেয়ে বেশি রোজা রাখতেন এবং বলেছেন, এ মাসে আমল আল্লাহর কাছে ওঠানো হয়। এর মধ্যরাতের ক্ষমা নিয়ে কিছু বর্ণনা আছে।",
    ],
    why: [
      "It is a time to ask forgiveness, end quarrels and prepare for Ramadan.",
      "এটি ক্ষমা চাওয়া, ঝগড়া মিটিয়ে ফেলা ও রমজানের প্রস্তুতির সময়।",
    ],
    todo: [
      [
        "Forgive people and make peace.",
        "মানুষকে ক্ষমা করুন ও সম্পর্ক ঠিক করুন।",
      ],
      [
        "Ask Allah for forgiveness, and pray at home as you like.",
        "আল্লাহর কাছে ক্ষমা চান এবং ঘরে নিজের মতো নফল পড়ুন।",
      ],
      [
        "Fast some days of Sha‘ban, and finish missed fasts.",
        "শাবানে কিছু রোজা রাখুন এবং কাজা রোজা শেষ করুন।",
      ],
    ],
    note: [
      "The hadiths about this night are graded weak by some scholars and acceptable together by others. A fixed prayer, a set number of rak‘ahs, fireworks and special foods have no basis in the Sunnah.",
      "এ রাতের হাদিসগুলো কিছু আলেমের মতে দুর্বল, অন্যদের মতে সব মিলিয়ে গ্রহণযোগ্য। নির্দিষ্ট রাকাতের বিশেষ সালাত, আতশবাজি বা বিশেষ খাবারের ভিত্তি সুন্নাহতে নেই।",
    ],
    sources: [
      bukhari("1969"),
      web("nasai", "an-Nasa’i", "2357"),
      web("ibnmajah", "Ibn Majah", "1390"),
    ],
  },
  ramadan: {
    history: [
      "The Qur’an was sent down in Ramadan. Fasting the month became a duty in the second year after the Hijrah, and it is one of the five pillars of Islam.",
      "কুরআন নাজিল হয়েছে রমজানে। হিজরতের দ্বিতীয় বছরে এ মাসের রোজা ফরজ হয়। এটি ইসলামের পাঁচ স্তম্ভের একটি।",
    ],
    why: [
      "Fasting teaches awareness of Allah. Whoever fasts with faith and hope of reward has past sins forgiven, and the gates of Paradise are opened.",
      "রোজা আল্লাহভীতি শেখায়। যে ঈমান ও সওয়াবের আশায় রোজা রাখে, তার আগের গুনাহ মাফ হয়; জান্নাতের দরজা খুলে দেওয়া হয়।",
    ],
    todo: [
      [
        "Make the intention and eat suhoor before Fajr.",
        "নিয়ত করুন এবং ফজরের আগে সেহরি খান।",
      ],
      [
        "Fast from Fajr to Maghrib, with your tongue as well.",
        "ফজর থেকে মাগরিব পর্যন্ত রোজা রাখুন, জিহ্বাকেও সংযত রাখুন।",
      ],
      [
        "Break the fast as soon as the sun sets, with dates or water.",
        "সূর্য ডোবার সাথে সাথে খেজুর বা পানি দিয়ে ইফতার করুন।",
      ],
      ["Pray Tarawih at night.", "রাতে তারাবি পড়ুন।"],
      [
        "Read the Qur’an every day and give charity.",
        "প্রতিদিন কুরআন পড়ুন ও দান করুন।",
      ],
    ],
    note: [
      "If you are ill, travelling, pregnant or breastfeeding, you may be excused and make up the days or feed the poor. Ask your doctor and a scholar.",
      "অসুস্থ, মুসাফির, গর্ভবতী বা দুগ্ধদানকারী হলে ছাড় থাকতে পারে; পরে কাজা বা ফিদিয়া দিতে হয়। চিকিৎসক ও আলেমের পরামর্শ নিন।",
    ],
    sources: [
      quran("2:183"),
      quran("2:185"),
      inApp(BOTH, 4196),
      inApp(BOTH, 10107),
      inApp("Sahih Muslim", 6105),
      bukhari("1903"),
      bukhari("1957"),
    ],
  },
  tennights: {
    history: [
      "The Qur’an was sent down on Laylat al-Qadr, the Night of Decree. The Prophet ﷺ spent these nights in worship, woke his family and stayed in the mosque for i‘tikaf.",
      "কুরআন নাজিল হয়েছে লাইলাতুল কদরে। নবী ﷺ এই রাতগুলো ইবাদতে কাটাতেন, পরিবারকে জাগাতেন এবং মসজিদে ইতিকাফ করতেন।",
    ],
    why: [
      "Laylat al-Qadr is better than a thousand months. Look for it in the odd nights: 21, 23, 25, 27 and 29.",
      "লাইলাতুল কদর হাজার মাসের চেয়ে উত্তম। বেজোড় রাতে খুঁজুন: ২১, ২৩, ২৫, ২৭ ও ২৯।",
    ],
    todo: [
      [
        "Pray at night, even a little, in all ten nights.",
        "দশ রাতই কিছু না কিছু রাতের সালাত পড়ুন।",
      ],
      ["Wake your family.", "পরিবারকে জাগান।"],
      [
        "Say often: Allāhumma innaka ‘afuwwun tuḥibbul-‘afwa fa‘fu ‘annī (O Allah, You are Pardoning and love pardon, so pardon me).",
        "বেশি বেশি পড়ুন: আল্লাহুম্মা ইন্নাকা আফুউন তুহিব্বুল আফওয়া ফা‘ফু আন্নি (হে আল্লাহ, আপনি ক্ষমাশীল, ক্ষমা ভালোবাসেন; আমাকে ক্ষমা করুন)।",
      ],
      [
        "Make i‘tikaf in the mosque if you can.",
        "সম্ভব হলে মসজিদে ইতিকাফ করুন।",
      ],
      [
        "Give your Zakat al-Fitr before the Eid prayer.",
        "ঈদের সালাতের আগে ফিতরা আদায় করুন।",
      ],
    ],
    note: [
      "Each night begins at Maghrib of the evening before the date.",
      "প্রতিটি রাত শুরু হয় আগের দিনের মাগরিব থেকে।",
    ],
    sources: [
      quran("97:1"),
      inApp(BOTH, 4540),
      inApp(BOTH, 4202),
      inApp(BOTH, 4944),
      bukhari("2026"),
      web("tirmidhi", "at-Tirmidhi", "3513"),
    ],
  },
  fitr: {
    history: [
      "When the Prophet ﷺ came to Madinah, its people had two days of play. He told them Allah had given them two better days: Eid al-Adha and Eid al-Fitr.",
      "নবী ﷺ মদিনায় এসে দেখলেন মানুষের দুটি খেলাধুলার দিন আছে। তিনি বললেন, আল্লাহ এর বদলে আরও উত্তম দুটি দিন দিয়েছেন: ঈদুল আযহা ও ঈদুল ফিতর।",
    ],
    why: [
      "It is the thanks at the end of Ramadan. Everyone eats, visits and shares, and the poor receive Zakat al-Fitr so that they can celebrate too.",
      "এটি রমজান শেষে শুকরিয়ার দিন। সবাই খায়, দেখা করে ও ভাগ করে নেয়; গরিবেরাও যেন আনন্দ করতে পারে, সে জন্য ফিতরা দেওয়া হয়।",
    ],
    todo: [
      ["Give Zakat al-Fitr before the prayer.", "সালাতের আগে ফিতরা দিন।"],
      [
        "Bathe, wear your best clothes and use perfume (men).",
        "গোসল করুন, সেরা পোশাক পরুন, পুরুষেরা সুগন্ধি ব্যবহার করুন।",
      ],
      [
        "Eat an odd number of dates before you leave.",
        "বের হওয়ার আগে বেজোড় সংখ্যক খেজুর খান।",
      ],
      [
        "Say the takbir on the way, until the prayer begins.",
        "পথে তাকবির বলুন, সালাত শুরু হওয়া পর্যন্ত।",
      ],
      [
        "Pray Eid with the community and come home by another road.",
        "জামাতে ঈদের সালাত পড়ুন এবং অন্য পথে ফিরুন।",
      ],
      [
        "Greet people: Taqabbalallāhu minnā wa minkum.",
        "সবাইকে বলুন: তাকাব্বাল্লাহু মিন্না ওয়া মিনকুম।",
      ],
      [
        "Visit relatives, forgive and give gifts.",
        "আত্মীয়দের দেখতে যান, ক্ষমা করুন ও উপহার দিন।",
      ],
    ],
    note: ["Fasting on this day is forbidden.", "এ দিন রোজা রাখা নিষেধ।"],
    sources: [
      web("abudawud", "Abu Dawud", "1134"),
      quran("2:185"),
      inApp(BOTH, 4520),
      inApp(BOTH, 4527),
      bukhari("953"),
      bukhari("986"),
    ],
  },
  shawwal: {
    history: [
      "The Prophet ﷺ said that whoever fasts Ramadan and follows it with six days of Shawwal is like someone who fasted the whole year.",
      "নবী ﷺ বলেছেন, যে রমজানের রোজা রেখে শাওয়ালে আরও ছয়টি রোজা রাখে, সে যেন সারা বছর রোজা রাখল।",
    ],
    why: [
      "A good deed counts ten times: thirty days become three hundred, and six become sixty. Together they make a year.",
      "নেক আমল দশ গুণ: ত্রিশ দিন হয় তিনশ, ছয় দিন হয় ষাট। মিলে পুরো এক বছর।",
    ],
    todo: [
      [
        "Start any day after Eid. The days need not be in a row.",
        "ঈদের পর যেকোনো দিন শুরু করুন। একটানা রাখা জরুরি নয়।",
      ],
      [
        "Many scholars advise making up missed Ramadan fasts first.",
        "অনেক আলেম আগে রমজানের কাজা রোজা রাখতে বলেন।",
      ],
      [
        "Finish all six before the month ends.",
        "মাস শেষ হওয়ার আগে ছয়টি পূর্ণ করুন।",
      ],
    ],
    sources: [muslim("1164a")],
  },
  tendays: {
    history: [
      "Allah swears by ten nights in Surah al-Fajr; most commentators say they are these. Hajj takes place in them, and they end with Arafah and the day of sacrifice.",
      "সূরা ফজরে আল্লাহ দশ রাতের শপথ করেছেন; বেশির ভাগ মুফাসসিরের মতে তা এই দশ রাত। এ দিনগুলোতে হজ হয় এবং শেষ হয় আরাফা ও কুরবানির দিনে।",
    ],
    why: [
      "No days are more beloved to Allah for good deeds than these ten.",
      "নেক আমলের জন্য আল্লাহর কাছে এই দশ দিনের চেয়ে প্রিয় কোনো দিন নেই।",
    ],
    todo: [
      [
        "Say often: Allāhu akbar, alḥamdu lillāh, lā ilāha illallāh, subḥānallāh.",
        "বেশি বেশি পড়ুন: আল্লাহু আকবার, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ, সুবহানাল্লাহ।",
      ],
      [
        "Fast the first nine days, above all the 9th.",
        "প্রথম নয় দিন রোজা রাখুন, বিশেষ করে ৯ তারিখ।",
      ],
      [
        "If you will sacrifice, do not cut your hair or nails until it is done.",
        "কুরবানি দিলে তা শেষ হওয়া পর্যন্ত চুল ও নখ কাটবেন না।",
      ],
      ["Give charity and read the Qur’an.", "দান করুন ও কুরআন পড়ুন।"],
    ],
    sources: [
      quran("89:2"),
      quran("22:28"),
      inApp("Sahih al-Bukhari", 6255),
      inApp("Sahih Muslim", 8954),
    ],
  },
  arafah: {
    history: [
      "On this day pilgrims stand at Arafah, the heart of Hajj. Here the Prophet ﷺ gave his farewell sermon, and the verse that the religion was made complete came down.",
      "এ দিন হাজিরা আরাফায় অবস্থান করেন, যা হজের মূল। এখানেই নবী ﷺ বিদায় হজের ভাষণ দেন এবং দ্বীন পূর্ণ হওয়ার আয়াত নাজিল হয়।",
    ],
    why: [
      "On no other day does Allah free more people from the Fire. Fasting it is hoped to wipe out the small sins of two years.",
      "অন্য কোনো দিন আল্লাহ এত বেশি মানুষকে জাহান্নাম থেকে মুক্তি দেন না। এর রোজা দুই বছরের ছোট গুনাহ মুছে দেয় বলে আশা করা হয়।",
    ],
    todo: [
      [
        "Fast, unless you are on Hajj at Arafah.",
        "রোজা রাখুন, যদি আপনি হজে আরাফায় না থাকেন।",
      ],
      [
        "Make long dua, above all in the afternoon.",
        "দীর্ঘ দোয়া করুন, বিশেষ করে বিকেলে।",
      ],
      [
        "Repeat: Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamd, wa huwa ‘alā kulli shay’in qadīr.",
        "বারবার পড়ুন: লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারিকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু, ওয়া হুয়া আলা কুল্লি শাইয়িন কাদির।",
      ],
      [
        "Begin the takbir after each prayer from Fajr, until Asr on the 13th.",
        "ফজর থেকে প্রতি ফরজ সালাতের পর তাকবির শুরু করুন, ১৩ তারিখের আসর পর্যন্ত।",
      ],
    ],
    note: [
      "Scholars differ on whether to follow your local date or the day of Hajj. Ask your mosque.",
      "স্থানীয় তারিখ নাকি হজের দিন অনুসরণ করবেন, এ নিয়ে আলেমদের মতভেদ আছে। আপনার মসজিদে জিজ্ঞেস করুন।",
    ],
    sources: [
      quran("5:3"),
      inApp(BOTH, 65298),
      muslim("1162b"),
      muslim("1348"),
      web("tirmidhi", "at-Tirmidhi", "3585"),
    ],
  },
  adha: {
    history: [
      "Ibrahim saw in a dream that he was sacrificing his son. Both submitted to Allah, and Allah ransomed the boy with a great sacrifice. Muslims follow this example each year.",
      "ইবরাহিম (আ.) স্বপ্নে দেখলেন তিনি ছেলেকে কুরবানি করছেন। দুজনই আল্লাহর হুকুম মেনে নিলেন, আর আল্লাহ এক মহান কুরবানির বিনিময়ে ছেলেকে মুক্ত করলেন। মুসলিমরা প্রতিবছর এই আদর্শ অনুসরণ করেন।",
    ],
    why: [
      "It shows that everything we have belongs to Allah. Neither the meat nor the blood reaches Him, but our piety does.",
      "এটি শেখায়, আমাদের সবকিছু আল্লাহর। গোশত বা রক্ত তাঁর কাছে পৌঁছে না, পৌঁছে তাকওয়া।",
    ],
    todo: [
      [
        "Bathe and wear your best clothes. Many wait to eat until after the prayer.",
        "গোসল করে সেরা পোশাক পরুন। অনেকে সালাতের পর খান।",
      ],
      [
        "Say the takbir and pray Eid with the community.",
        "তাকবির বলুন এবং জামাতে ঈদের সালাত পড়ুন।",
      ],
      [
        "Sacrifice only after the prayer, on the 10th, 11th or 12th; many scholars add the 13th.",
        "সালাতের পরেই কুরবানি করুন, ১০, ১১ বা ১২ তারিখে; অনেক আলেম ১৩ তারিখও বলেন।",
      ],
      [
        "Eat from it, give to family and friends, and feed the poor.",
        "নিজে খান, আত্মীয়-বন্ধুকে দিন এবং গরিবকে খাওয়ান।",
      ],
      [
        "Repeat the takbir after every prayer.",
        "প্রতি সালাতের পর তাকবির বলুন।",
      ],
    ],
    note: [
      "The sacrifice is a duty in the Hanafi school for those who can afford it, and a stressed sunnah in the other schools. Fasting on this day is forbidden.",
      "সামর্থ্যবানদের জন্য কুরবানি হানাফি মাযহাবে ওয়াজিব, অন্য মাযহাবে সুন্নতে মুআক্কাদা। এ দিন রোজা রাখা নিষেধ।",
    ],
    sources: [
      quran("37:102"),
      quran("22:37"),
      quran("108:2"),
      web("abudawud", "Abu Dawud", "1134"),
      inApp(BOTH, 5401),
      inApp(BOTH, 4527),
    ],
  },
  tashreeq: {
    history: [
      "These are the 11th, 12th and 13th of Dhul-Hijjah, when pilgrims stay at Mina. The name is linked to drying the meat of the sacrifice in the sun.",
      "এগুলো যিলহজের ১১, ১২ ও ১৩ তারিখ, যখন হাজিরা মিনায় থাকেন। কুরবানির গোশত রোদে শুকানো থেকে এ নাম এসেছে।",
    ],
    why: [
      "The Prophet ﷺ called them days of eating, drinking and remembering Allah.",
      "নবী ﷺ এগুলোকে পানাহার ও আল্লাহর যিকিরের দিন বলেছেন।",
    ],
    todo: [
      [
        "Say the takbir after every prayer until Asr on the 13th.",
        "১৩ তারিখের আসর পর্যন্ত প্রতি সালাতের পর তাকবির বলুন।",
      ],
      [
        "Eat, share the meat and visit people.",
        "খান, গোশত ভাগ করুন ও মানুষের সাথে দেখা করুন।",
      ],
      [
        "If you have not sacrificed yet, do it in these days.",
        "এখনো কুরবানি না হলে এই দিনগুলোতে করুন।",
      ],
    ],
    note: [
      "Do not fast on these days, except a pilgrim who has no sacrifice to offer.",
      "এ দিনগুলোতে রোজা রাখবেন না; শুধু যে হাজির কুরবানি নেই, তিনি পারেন।",
    ],
    sources: [quran("2:203"), muslim("1141a"), bukhari("1997")],
  },
};
