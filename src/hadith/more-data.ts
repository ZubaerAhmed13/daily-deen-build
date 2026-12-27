import { LIFE_HADITHS } from "./life-data.ts";

/**
 * Hadiths the app cites that HadeethEnc does not publish yet.
 *
 * The Arabic is the text of the collections themselves, from the public domain
 * hadith-api (github.com/fawazahmed0/hadith-api), starting at the companion or
 * the narrator who heard them. English and Bangla are this app's own plain
 * translations and are shown as such.
 * Numbers never change: people save and share them.
 */
export interface OwnHadith {
  id: number;
  ref: string;
  topics: number[];
  level: "s" | "h";
  grade: [string, string];
  by: [string, string];
  title: [string, string];
  text: [string, string];
  arabic: string;
  note?: [string, string];
}
export const MORE_HADITHS: OwnHadith[] = [
  {
    id: 900001,
    ref: "abudawud:1047",
    topics: [472],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Abu Dawud 1047", "আবু দাউদ ১০৪৭ বর্ণনা করেছেন"],
    title: [
      "Send blessings on the Prophet ﷺ on Friday",
      "জুমার দিনে নবী ﷺ-এর উপর বেশি দরুদ",
    ],
    text: [
      "Aws ibn Aws reported that the Messenger of Allah ﷺ said: “Friday is among the best of your days. On it Adam was created and on it he died; on it the Trumpet will be blown and on it all will fall unconscious. So send many blessings on me that day, for your blessings are presented to me.” They asked: “Messenger of Allah, how will our blessings be presented to you when your body has decayed?” He said: “Allah, Mighty and Majestic, has forbidden the earth to consume the bodies of the prophets.”",
      "আওস ইবনে আওস (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের শ্রেষ্ঠ দিনগুলোর একটি জুমার দিন। এ দিনে আদমকে সৃষ্টি করা হয়েছে, এ দিনেই তাঁর মৃত্যু হয়েছে; এ দিনে শিঙ্গায় ফুঁ দেওয়া হবে এবং এ দিনেই সবাই বেহুঁশ হয়ে পড়বে। তাই এ দিনে আমার উপর বেশি বেশি দরুদ পড়ো, কারণ তোমাদের দরুদ আমার কাছে পেশ করা হয়।” সাহাবিরা বললেন: “ইয়া রাসুলাল্লাহ, আপনার দেহ যখন মাটিতে মিশে যাবে, তখন আমাদের দরুদ কীভাবে পেশ করা হবে?” তিনি বললেন: “মহান আল্লাহ মাটির জন্য নবীদের দেহ খাওয়া হারাম করেছেন।”",
    ],
    arabic:
      "عَنْ أَوْسِ بْنِ أَوْسٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «إِنَّ مِنْ أَفْضَلِ أَيَّامِكُمْ يَوْمَ الْجُمُعَةِ فِيهِ خُلِقَ آدَمُ وَفِيهِ قُبِضَ وَفِيهِ النَّفْخَةُ وَفِيهِ الصَّعْقَةُ فَأَكْثِرُوا عَلَيَّ مِنَ الصَّلَاةِ فِيهِ فَإِنَّ صَلَاتَكُمْ مَعْرُوضَةٌ عَلَيَّ». قَالَ قَالُوا يَا رَسُولَ اللَّهِ وَكَيْفَ تُعْرَضُ صَلَاتُنَا عَلَيْكَ وَقَدْ أَرِمْتَ يَقُولُونَ بَلِيتَ. فَقَالَ: «إِنَّ اللَّهَ عَزَّ وَجَلَّ حَرَّمَ عَلَى الأَرْضِ أَجْسَادَ الأَنْبِيَاءِ».",
  },
  {
    id: 900002,
    ref: "abudawud:1048",
    topics: [472],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1048", "আবু দাউদ ১০৪৮ বর্ণনা করেছেন"],
    title: [
      "The hour of answered dua on Friday",
      "জুমার দিনে দোয়া কবুলের সময়",
    ],
    text: [
      "Jabir ibn Abdullah reported that the Messenger of Allah ﷺ said: “Friday has twelve hours. No Muslim is found asking Allah, Mighty and Majestic, for something in one of them except that Allah gives it to him. So seek it in the last hour after Asr.”",
      "জাবির ইবনে আবদুল্লাহ (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “জুমার দিনে বারোটি সময় আছে। তার একটিতে কোনো মুসলিম মহান আল্লাহর কাছে যা চায়, আল্লাহ তাকে তা দেন। তাই আসরের পর দিনের শেষ সময়টিতে তা খোঁজো।”",
    ],
    arabic:
      "عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ، عَنْ رَسُولِ اللَّهِ صلى الله عليه وسلم أَنَّهُ قَالَ: «يَوْمُ الْجُمُعَةِ ثِنْتَا عَشْرَةَ». يُرِيدُ سَاعَةً «لَا يُوجَدُ مُسْلِمٌ يَسْأَلُ اللَّهَ عَزَّ وَجَلَّ شَيْئًا إِلَّا آتَاهُ اللَّهُ عَزَّ وَجَلَّ فَالْتَمِسُوهَا آخِرَ سَاعَةٍ بَعْدَ الْعَصْرِ».",
  },
  {
    id: 900003,
    ref: "abudawud:1067",
    topics: [472],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1067", "আবু দাউদ ১০৬৭ বর্ণনা করেছেন"],
    title: ["Who must attend the Friday prayer", "জুমার সালাত কার উপর ফরজ"],
    text: [
      "Tariq ibn Shihab reported that the Prophet ﷺ said: “The Friday prayer in congregation is a duty on every Muslim except four: a slave, a woman, a child or a sick person.” Abu Dawud said: Tariq ibn Shihab saw the Prophet ﷺ but did not hear anything from him.",
      "তারিক ইবনে শিহাব (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “জামাতে জুমার সালাত প্রত্যেক মুসলিমের উপর ওয়াজিব, চারজন ছাড়া: দাস, নারী, শিশু ও অসুস্থ ব্যক্তি।” আবু দাউদ বলেন: তারিক ইবনে শিহাব নবী ﷺ-কে দেখেছেন, তবে তাঁর কাছ থেকে সরাসরি কিছু শোনেননি।",
    ],
    arabic:
      "عَنْ طَارِقِ بْنِ شِهَابٍ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «الْجُمُعَةُ حَقٌّ وَاجِبٌ عَلَى كُلِّ مُسْلِمٍ فِي جَمَاعَةٍ إِلَّا أَرْبَعَةً عَبْدٌ مَمْلُوكٌ أَوِ امْرَأَةٌ أَوْ صَبِيٌّ أَوْ مَرِيضٌ». قَالَ أَبُو دَاوُدَ طَارِقُ بْنُ شِهَابٍ قَدْ رَأَى النَّبِيَّ صلى الله عليه وسلم وَلَمْ يَسْمَعْ مِنْهُ شَيْئًا.",
  },
  {
    id: 900004,
    ref: "abudawud:1134",
    topics: [486],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1134", "আবু দাউদ ১১৩৪ বর্ণনা করেছেন"],
    title: [
      "Allah gave you two better days",
      "আল্লাহ তোমাদের আরও উত্তম দুটি দিন দিয়েছেন",
    ],
    text: [
      "Anas reported: The Messenger of Allah ﷺ came to Madinah, and its people had two days on which they used to play. He asked: “What are these two days?” They said: “We used to play on them before Islam.” The Messenger of Allah ﷺ said: “Allah has replaced them for you with two better days: the day of Adha and the day of Fitr.”",
      "আনাস (রা.) থেকে বর্ণিত: রাসুলুল্লাহ ﷺ মদিনায় এলেন। সেখানকার মানুষ বছরে দুটি দিন খেলাধুলা করত। তিনি জিজ্ঞেস করলেন: “এ দুটি দিন কী?” তারা বলল: “জাহেলি যুগে আমরা এ দিনগুলোতে খেলাধুলা করতাম।” রাসুলুল্লাহ ﷺ বললেন: “আল্লাহ তোমাদের জন্য এ দুটির বদলে আরও উত্তম দুটি দিন দিয়েছেন: ঈদুল আযহা ও ঈদুল ফিতর।”",
    ],
    arabic:
      "عَنْ أَنَسٍ، قَالَ قَدِمَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْمَدِينَةَ وَلَهُمْ يَوْمَانِ يَلْعَبُونَ فِيهِمَا فَقَالَ: «مَا هَذَانِ الْيَوْمَانِ». قَالُوا كُنَّا نَلْعَبُ فِيهِمَا فِي الْجَاهِلِيَّةِ. فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «إِنَّ اللَّهَ قَدْ أَبْدَلَكُمْ بِهِمَا خَيْرًا مِنْهُمَا يَوْمَ الأَضْحَى وَيَوْمَ الْفِطْرِ».",
  },
  {
    id: 900005,
    ref: "abudawud:1149",
    topics: [486],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1149", "আবু দাউদ ১১৪৯ বর্ণনা করেছেন"],
    title: [
      "The extra takbirs of the Eid prayer",
      "ঈদের সালাতের অতিরিক্ত তাকবির",
    ],
    text: [
      "Aishah reported that in the prayers of Fitr and Adha the Messenger of Allah ﷺ used to say seven takbirs in the first rak‘ah and five in the second.",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ ঈদুল ফিতর ও ঈদুল আযহার সালাতে প্রথম রাকাতে সাতটি এবং দ্বিতীয় রাকাতে পাঁচটি তাকবির বলতেন।",
    ],
    arabic:
      "عَنْ عَائِشَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ يُكَبِّرُ فِي الْفِطْرِ وَالأَضْحَى فِي الأُولَى سَبْعَ تَكْبِيرَاتٍ وَفِي الثَّانِيَةِ خَمْسًا.",
    note: [
      "The schools differ on how many extra takbirs are said and when; the prayer guide shows each.",
      "অতিরিক্ত তাকবির কয়টি ও কখন—মাযহাবভেদে পার্থক্য আছে; সালাত শিক্ষায় প্রতিটি দেখানো আছে।",
    ],
  },
  {
    id: 900006,
    ref: "abudawud:1425",
    topics: [465, 313],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1425", "আবু দাউদ ১৪২৫ বর্ণনা করেছেন"],
    title: ["The words of Qunut in Witr", "বিতরের কুনুতের দোয়া"],
    text: [
      "Al-Hasan ibn Ali said: The Messenger of Allah ﷺ taught me words to say in Witr (one narrator said: in the Qunut of Witr): “O Allah, guide me among those You have guided, keep me safe among those You have kept safe, take care of me among those You have taken into Your care, bless what You have given me, and protect me from the evil of what You have decreed. You decree, and none decrees over You. No one is humiliated whom You befriend, and no one is honoured whom You take as an enemy. Blessed are You, our Lord, and exalted.”",
      "হাসান ইবনে আলী (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে বিতরে পড়ার জন্য কিছু কথা শিখিয়েছেন (এক বর্ণনাকারী বলেন: বিতরের কুনুতে): “হে আল্লাহ, যাদের আপনি হেদায়েত দিয়েছেন আমাকেও তাদের মধ্যে হেদায়েত দিন; যাদের নিরাপত্তা দিয়েছেন আমাকেও তাদের মধ্যে নিরাপত্তা দিন; যাদের অভিভাবক হয়েছেন আমারও অভিভাবক হোন; যা দিয়েছেন তাতে বরকত দিন এবং যা ফয়সালা করেছেন তার অনিষ্ট থেকে রক্ষা করুন। আপনিই ফয়সালা করেন, আপনার উপর কেউ ফয়সালা করতে পারে না। আপনি যার বন্ধু সে অপমানিত হয় না, আর আপনি যার শত্রু সে সম্মানিত হয় না। হে আমাদের রব, আপনি বরকতময় ও সুউচ্চ।”",
    ],
    arabic:
      "قَالَ الْحَسَنُ بْنُ عَلِيٍّ رضي الله عنهما عَلَّمَنِي رَسُولُ اللَّهِ صلى الله عليه وسلم كَلِمَاتٍ أَقُولُهُنَّ فِي الْوِتْرِ قَالَ ابْنُ جَوَّاسٍ فِي قُنُوتِ الْوِتْرِ «اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ وَعَافِنِي فِيمَنْ عَافَيْتَ وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ وَبَارِكْ لِي فِيمَا أَعْطَيْتَ وَقِنِي شَرَّ مَا قَضَيْتَ إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ».",
  },
  {
    id: 900007,
    ref: "abudawud:1516",
    topics: [321, 302],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1516", "আবু দাউদ ১৫১৬ বর্ণনা করেছেন"],
    title: [
      "Asking forgiveness a hundred times in one sitting",
      "এক বৈঠকে একশ বার ক্ষমা চাওয়া",
    ],
    text: [
      "Ibn Umar said: We used to count the Messenger of Allah ﷺ saying a hundred times in a single sitting: “My Lord, forgive me and accept my repentance; You are the One who accepts repentance, the Most Merciful.”",
      "ইবনে উমর (রা.) বলেন: আমরা গুনে দেখতাম, রাসুলুল্লাহ ﷺ এক বৈঠকে একশ বার বলতেন: “হে আমার রব, আমাকে ক্ষমা করুন এবং আমার তাওবা কবুল করুন; নিশ্চয়ই আপনি তাওবা কবুলকারী, পরম দয়ালু।”",
    ],
    arabic:
      "عَنِ ابْنِ عُمَرَ، قَالَ إِنْ كُنَّا لَنَعُدُّ لِرَسُولِ اللَّهِ صلى الله عليه وسلم فِي الْمَجْلِسِ الْوَاحِدِ مِائَةَ مَرَّةٍ «رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ».",
  },
  {
    id: 900008,
    ref: "abudawud:1523",
    topics: [465],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1523", "আবু দাউদ ১৫২৩ বর্ণনা করেছেন"],
    title: [
      "The surahs of refuge after every prayer",
      "প্রতি সালাতের পর আশ্রয় চাওয়ার সূরাগুলো",
    ],
    text: [
      "Uqbah ibn Amir said: The Messenger of Allah ﷺ told me to recite the surahs of seeking refuge after every prayer.",
      "উকবা ইবনে আমির (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে প্রতি সালাতের পর আশ্রয় চাওয়ার সূরাগুলো পড়তে আদেশ করেছেন।",
    ],
    arabic:
      "عَنْ عُقْبَةَ بْنِ عَامِرٍ، قَالَ أَمَرَنِي رَسُولُ اللَّهِ صلى الله عليه وسلم أَنْ أَقْرَأَ بِالْمُعَوِّذَاتِ دُبُرَ كُلِّ صَلَاةٍ.",
    note: [
      "These are Al-Falaq and An-Nas; Al-Ikhlas is often counted with them.",
      "এগুলো হলো সূরা ফালাক ও নাস; সূরা ইখলাসকেও অনেকে এর সঙ্গে গণ্য করেন।",
    ],
  },
  {
    id: 900009,
    ref: "abudawud:2130",
    topics: [571, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 2130", "আবু দাউদ ২১৩০ বর্ণনা করেছেন"],
    title: ["Congratulating a newly married couple", "নবদম্পতিকে অভিনন্দন"],
    text: [
      "Abu Hurayrah reported that when the Prophet ﷺ congratulated someone who had married, he would say: “May Allah bless you, send blessings upon you and join you both in good.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, কেউ বিয়ে করলে নবী ﷺ তাকে অভিনন্দন জানিয়ে বলতেন: “আল্লাহ তোমাকে বরকত দিন, তোমার উপর বরকত নাযিল করুন এবং তোমাদের দুজনকে কল্যাণের সঙ্গে একত্র রাখুন।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ إِذَا رَفَّأَ الإِنْسَانَ إِذَا تَزَوَّجَ قَالَ: «بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ».",
  },
  {
    id: 900010,
    ref: "abudawud:2357",
    topics: [514, 308],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 2357", "আবু দাউদ ২৩৫৭ বর্ণনা করেছেন"],
    title: [
      "What the Prophet ﷺ said when breaking his fast",
      "ইফতারের সময় নবী ﷺ যা বলতেন",
    ],
    text: [
      "Marwan ibn Salim said: I saw Ibn Umar hold his beard in his hand and cut what went beyond the hand. And he said: When he broke his fast, the Messenger of Allah ﷺ used to say: “Thirst has gone, the veins are moist, and the reward is confirmed, if Allah wills.”",
      "মারওয়ান ইবনে সালিম বলেন: আমি ইবনে উমরকে দেখেছি, তিনি দাড়ি মুঠোয় ধরে মুঠোর বাইরের অংশ কাটতেন। আর তিনি বলেন: রাসুলুল্লাহ ﷺ ইফতার করলে বলতেন: “পিপাসা দূর হয়েছে, শিরা-উপশিরা সিক্ত হয়েছে এবং ইনশাআল্লাহ প্রতিদান নির্ধারিত হয়েছে।”",
    ],
    arabic:
      "قَالَ رَأَيْتُ ابْنَ عُمَرَ يَقْبِضُ عَلَى لِحْيَتِهِ فَيَقْطَعُ مَا زَادَ عَلَى الْكَفِّ وَقَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا أَفْطَرَ قَالَ: «ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ».",
  },
  {
    id: 900011,
    ref: "abudawud:3767",
    topics: [290],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3767", "আবু দাউদ ৩৭৬৭ বর্ণনা করেছেন"],
    title: [
      "If you forget to say Bismillah when you eat",
      "খাওয়ার শুরুতে বিসমিল্লাহ ভুলে গেলে",
    ],
    text: [
      "Aishah reported that the Messenger of Allah ﷺ said: “When one of you eats, let him mention the name of Allah. If he forgets to mention it at the beginning, let him say: In the name of Allah at its beginning and at its end.”",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ খেতে বসলে যেন আল্লাহর নাম নেয়। শুরুতে নিতে ভুলে গেলে যেন বলে: বিসমিল্লাহি আওয়ালাহু ওয়া আখিরাহু—এর শুরুতে ও শেষে আল্লাহর নামে।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، رضي الله عنها أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «إِذَا أَكَلَ أَحَدُكُمْ فَلْيَذْكُرِ اسْمَ اللَّهِ تَعَالَى فَإِنْ نَسِيَ أَنْ يَذْكُرَ اسْمَ اللَّهِ تَعَالَى فِي أَوَّلِهِ فَلْيَقُلْ بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».",
  },
  {
    id: 900012,
    ref: "abudawud:4020",
    topics: [298, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 4020", "আবু দাউদ ৪০২০ বর্ণনা করেছেন"],
    title: ["The dua for new clothes", "নতুন কাপড় পরার দোয়া"],
    text: [
      "Abu Sa‘id al-Khudri reported: When the Messenger of Allah ﷺ had a new garment, he would call it by its name, a shirt or a turban, and then say: “O Allah, praise is Yours. You have clothed me with it. I ask You for its good and the good for which it was made, and I seek Your protection from its evil and the evil for which it was made.” Abu Nadrah said: When one of the Prophet’s companions put on new clothes, people would say to him: “May you wear it out, and may Allah give you another.”",
      "আবু সাঈদ খুদরি (রা.) থেকে বর্ণিত: রাসুলুল্লাহ ﷺ নতুন কাপড় পেলে তার নাম নিতেন—জামা বা পাগড়ি—তারপর বলতেন: “হে আল্লাহ, সব প্রশংসা আপনার। আপনিই আমাকে এটি পরিয়েছেন। আমি আপনার কাছে এর কল্যাণ এবং যে জন্য এটি তৈরি তার কল্যাণ চাই; আর এর অনিষ্ট এবং যে জন্য এটি তৈরি তার অনিষ্ট থেকে আশ্রয় চাই।” আবু নাদরা বলেন: নবী ﷺ-এর সাহাবিদের কেউ নতুন কাপড় পরলে তাঁকে বলা হতো: “তুমি এটি পুরোনো করো, আর আল্লাহ তোমাকে আরও দিন।”",
    ],
    arabic:
      "عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا اسْتَجَدَّ ثَوْبًا سَمَّاهُ بِاسْمِهِ إِمَّا قَمِيصًا أَوْ عِمَامَةً ثُمَّ يَقُولُ: «اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ». قَالَ أَبُو نَضْرَةَ فَكَانَ أَصْحَابُ النَّبِيِّ صلى الله عليه وسلم إِذَا لَبِسَ أَحَدُهُمْ ثَوْبًا جَدِيدًا قِيلَ لَهُ تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى.",
  },
  {
    id: 900013,
    ref: "abudawud:871",
    topics: [465],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 871", "আবু দাউদ ৮৭১ বর্ণনা করেছেন"],
    title: ["What to say in ruku and sujud", "রুকু ও সিজদায় যা বলতে হয়"],
    text: [
      "Hudhayfah reported that he prayed with the Prophet ﷺ. In his ruku he would say: “Glory be to my Lord, the Magnificent,” and in his sujud: “Glory be to my Lord, the Most High.” He never came to a verse of mercy without pausing to ask, nor to a verse of punishment without pausing to seek refuge.",
      "হুযায়ফা (রা.) থেকে বর্ণিত, তিনি নবী ﷺ-এর সঙ্গে সালাত আদায় করেছেন। তিনি রুকুতে বলতেন: “আমার মহান রব পবিত্র” এবং সিজদায় বলতেন: “আমার সুউচ্চ রব পবিত্র।” রহমতের আয়াতে এলে থেমে প্রার্থনা করতেন, আর শাস্তির আয়াতে এলে থেমে আশ্রয় চাইতেন।",
    ],
    arabic:
      "عَنْ حُذَيْفَةَ أَنَّهُ صَلَّى مَعَ النَّبِيِّ صلى الله عليه وسلم فَكَانَ يَقُولُ فِي رُكُوعِهِ «سُبْحَانَ رَبِّيَ الْعَظِيمِ». وَفِي سُجُودِهِ «سُبْحَانَ رَبِّيَ الأَعْلَى». وَمَا مَرَّ بِآيَةِ رَحْمَةٍ إِلَّا وَقَفَ عِنْدَهَا فَسَأَلَ وَلَا بِآيَةِ عَذَابٍ إِلَّا وَقَفَ عِنْدَهَا فَتَعَوَّذَ.",
  },
  {
    id: 900014,
    ref: "abudawud:893",
    topics: [469],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Abu Dawud 893", "আবু দাউদ ৮৯৩ বর্ণনা করেছেন"],
    title: [
      "Joining a prayer that has already begun",
      "জামাত শুরু হওয়ার পর যোগ দিলে",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When you come to the prayer while we are prostrating, prostrate, but do not count it as anything. Whoever catches the rak‘ah has caught the prayer.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “আমরা সিজদায় থাকা অবস্থায় তোমরা সালাতে এলে সিজদা করো, তবে সেটিকে রাকাত গণ্য করো না। আর যে রাকাত পেল, সে সালাত পেল।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «إِذَا جِئْتُمْ إِلَى الصَّلَاةِ وَنَحْنُ سُجُودٌ فَاسْجُدُوا وَلَا تَعُدُّوهَا شَيْئًا وَمَنْ أَدْرَكَ الرَّكْعَةَ فَقَدْ أَدْرَكَ الصَّلَاةَ».",
  },
  {
    id: 900015,
    ref: "bukhari:1032",
    topics: [308, 488],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1032", "বুখারী ১০৩২ বর্ণনা করেছেন"],
    title: ["When the Prophet ﷺ saw rain", "বৃষ্টি দেখলে নবী ﷺ যা বলতেন"],
    text: [
      "Aishah reported that when the Messenger of Allah ﷺ saw rain he would say: “May it be a beneficial downpour.”",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বৃষ্টি দেখলে বলতেন: “এটি যেন উপকারী বৃষ্টি হয়।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ إِذَا رَأَى الْمَطَرَ قَالَ: «صَيِّبًا نَافِعًا».",
    note: [
      "Other copies of Bukhari begin with “O Allah”: Allahumma sayyiban nafi‘an.",
      "বুখারীর অন্য কপিতে শুরুতে “আল্লাহুম্মা” আছে: আল্লাহুম্মা সাইয়্যিবান নাফিআন।",
    ],
  },
  {
    id: 900016,
    ref: "bukhari:1090",
    topics: [134],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1090", "বুখারী ১০৯০ বর্ণনা করেছেন"],
    title: [
      "The prayer was first made two rak‘ahs",
      "সালাত প্রথমে দুই রাকাত করে ফরজ হয়",
    ],
    text: [
      "Aishah said: When the prayer was first made obligatory, it was two rak‘ahs. Then the prayer of travel was left as it was, and the prayer at home was completed. Az-Zuhri said: I asked Urwah: “Why, then, does Aishah pray it in full?” He said: “She understood it as Uthman did.”",
      "আয়েশা (রা.) বলেন: সালাত প্রথমে দুই রাকাত করে ফরজ করা হয়েছিল। পরে সফরের সালাত তেমনই রাখা হয় এবং বাড়িতে থাকার সালাত পূর্ণ করা হয়। যুহরি বলেন: আমি উরওয়াকে জিজ্ঞেস করলাম: “তাহলে আয়েশা (রা.) কেন পূর্ণ পড়েন?” তিনি বললেন: “উসমান (রা.) যেমন ব্যাখ্যা করেছেন, তিনিও তেমন ব্যাখ্যা করেছেন।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتِ الصَّلَاةُ أَوَّلُ مَا فُرِضَتْ رَكْعَتَيْنِ فَأُقِرَّتْ صَلَاةُ السَّفَرِ، وَأُتِمَّتْ صَلَاةُ الْحَضَرِ. قَالَ الزُّهْرِيُّ فَقُلْتُ لِعُرْوَةَ مَا بَالُ عَائِشَةَ تُتِمُّ قَالَ تَأَوَّلَتْ مَا تَأَوَّلَ عُثْمَانُ.",
  },
  {
    id: 900017,
    ref: "bukhari:1112",
    topics: [134, 292],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1112", "বুখারী ১১১২ বর্ণনা করেছেন"],
    title: [
      "Joining Dhuhr and Asr on a journey",
      "সফরে যোহর ও আসর একত্রে পড়া",
    ],
    text: [
      "Anas ibn Malik said: When the Messenger of Allah ﷺ set out before the sun passed its highest point, he delayed Dhuhr until the time of Asr, then stopped and joined the two. If the sun had passed its highest point before he set out, he prayed Dhuhr and then rode on.",
      "আনাস ইবনে মালিক (রা.) বলেন: রাসুলুল্লাহ ﷺ সূর্য হেলে পড়ার আগে সফর শুরু করলে যোহরকে আসরের সময় পর্যন্ত পিছিয়ে দিতেন, তারপর নেমে দুটি একত্রে পড়তেন। আর রওনা হওয়ার আগেই সূর্য হেলে গেলে যোহর পড়ে সওয়ার হতেন।",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا ارْتَحَلَ قَبْلَ أَنْ تَزِيغَ الشَّمْسُ أَخَّرَ الظُّهْرَ إِلَى وَقْتِ الْعَصْرِ، ثُمَّ نَزَلَ فَجَمَعَ بَيْنَهُمَا، فَإِنْ زَاغَتِ الشَّمْسُ قَبْلَ أَنْ يَرْتَحِلَ صَلَّى الظُّهْرَ ثُمَّ رَكِبَ.",
  },
  {
    id: 900018,
    ref: "bukhari:1162",
    topics: [473],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1162", "বুখারী ১১৬২ বর্ণনা করেছেন"],
    title: ["The two rak‘ahs before Fajr", "ফজরের আগের দুই রাকাত"],
    text: [
      "Aishah reported that the Prophet ﷺ used to pray two rak‘ahs; then, if I was awake, he would talk with me, and if not he would lie down. I (the narrator Ali) said to Sufyan: “Some report it as the two rak‘ahs of Fajr.” Sufyan said: “That is what they are.”",
      "আয়েশা (রা.) থেকে বর্ণিত, নবী ﷺ দুই রাকাত পড়তেন; তারপর আমি জেগে থাকলে আমার সঙ্গে কথা বলতেন, নাহলে শুয়ে পড়তেন। (বর্ণনাকারী আলী বলেন) আমি সুফিয়ানকে বললাম: “কেউ কেউ একে ফজরের দুই রাকাত বলে বর্ণনা করেন।” সুফিয়ান বললেন: “সেটিই।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يُصَلِّي رَكْعَتَيْنِ فَإِنْ كُنْتُ مُسْتَيْقِظَةً حَدَّثَنِي وَإِلَّا اضْطَجَعَ. قُلْتُ لِسُفْيَانَ فَإِنَّ بَعْضَهُمْ يَرْوِيهِ رَكْعَتَيِ الْفَجْرِ. قَالَ سُفْيَانُ هُوَ ذَاكَ.",
  },
  {
    id: 900019,
    ref: "bukhari:1335",
    topics: [135],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1335", "বুখারী ১৩৩৫ বর্ণনা করেছেন"],
    title: ["Al-Fatihah in the funeral prayer", "জানাযার সালাতে সূরা ফাতিহা"],
    text: [
      "Talhah ibn Abdullah ibn Awf said: I prayed a funeral prayer behind Ibn Abbas, and he recited the Opening of the Book. He said: “So that they know it is a sunnah.”",
      "তালহা ইবনে আবদুল্লাহ ইবনে আওফ বলেন: আমি ইবনে আব্বাস (রা.)-এর পেছনে জানাযার সালাত পড়েছি। তিনি সূরা ফাতিহা পড়লেন এবং বললেন: “যেন তারা জানে যে এটি সুন্নাহ।”",
    ],
    arabic:
      "عَنْ طَلْحَةَ بْنِ عَبْدِ اللَّهِ بْنِ عَوْفٍ، قَالَ صَلَّيْتُ خَلْفَ ابْنِ عَبَّاسٍ رضي الله عنهما عَلَى جَنَازَةٍ فَقَرَأَ بِفَاتِحَةِ الْكِتَابِ قَالَ لِيَعْلَمُوا أَنَّهَا سُنَّةٌ.",
  },
  {
    id: 900020,
    ref: "bukhari:1903",
    topics: [513],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1903", "বুখারী ১৯০৩ বর্ণনা করেছেন"],
    title: [
      "Fasting is more than hunger and thirst",
      "রোজা শুধু না খেয়ে থাকা নয়",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Whoever does not give up false speech and acting on it, Allah has no need of him giving up his food and drink.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে মিথ্যা কথা ও সে অনুযায়ী কাজ ছাড়ে না, তার পানাহার ছাড়ায় আল্লাহর কোনো প্রয়োজন নেই।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ».",
  },
  {
    id: 900021,
    ref: "bukhari:1969",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1969", "বুখারী ১৯৬৯ বর্ণনা করেছেন"],
    title: ["Fasting often in Sha‘ban", "শাবানে বেশি রোজা রাখা"],
    text: [
      "Aishah said: The Messenger of Allah ﷺ would fast until we said he would not stop, and he would go without fasting until we said he would not fast. I never saw the Messenger of Allah ﷺ fast a complete month except Ramadan, and I never saw him fast more than in Sha‘ban.",
      "আয়েশা (রা.) বলেন: রাসুলুল্লাহ ﷺ এমনভাবে রোজা রাখতেন যে আমরা বলতাম, তিনি আর ছাড়বেন না; আবার এমনভাবে ছাড়তেন যে আমরা বলতাম, তিনি আর রাখবেন না। রমজান ছাড়া কোনো মাস তাঁকে পুরো রোজা রাখতে দেখিনি, আর শাবানের চেয়ে বেশি রোজা রাখতেও দেখিনি।",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتْ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَصُومُ حَتَّى نَقُولَ لَا يُفْطِرُ، وَيُفْطِرُ حَتَّى نَقُولَ لَا يَصُومُ. فَمَا رَأَيْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم اسْتَكْمَلَ صِيَامَ شَهْرٍ إِلَّا رَمَضَانَ، وَمَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ.",
  },
  {
    id: 900022,
    ref: "bukhari:1997",
    topics: [522],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1997", "বুখারী ১৯৯৭ বর্ণনা করেছেন"],
    title: ["No fasting on the days of Tashriq", "তাশরিকের দিনে রোজা নেই"],
    text: [
      "Aishah and Ibn Umar said: No one was permitted to fast on the days of Tashriq except a pilgrim who could not find an animal to offer.",
      "আয়েশা ও ইবনে উমর (রা.) বলেন: তাশরিকের দিনগুলোতে রোজা রাখার অনুমতি দেওয়া হয়নি, শুধু সেই হাজি ছাড়া যে কুরবানির পশু পায়নি।",
    ],
    arabic:
      "عَنْ عَائِشَةَ، وَعَنْ سَالِمٍ، عَنِ ابْنِ عُمَرَ رضي الله عنهم قَالَا لَمْ يُرَخَّصْ فِي أَيَّامِ التَّشْرِيقِ أَنْ يُصَمْنَ، إِلَّا لِمَنْ لَمْ يَجِدِ الْهَدْيَ.",
  },
  {
    id: 900023,
    ref: "bukhari:2004",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2004", "বুখারী ২০০৪ বর্ণনা করেছেন"],
    title: ["Why Muslims fast on Ashura", "আশুরায় কেন রোজা রাখা হয়"],
    text: [
      "Ibn Abbas said: The Prophet ﷺ came to Madinah and saw the Jews fasting on the day of Ashura. He asked: “What is this?” They said: “This is a good day. On this day Allah saved the Children of Israel from their enemy, so Musa fasted on it.” He said: “I have more right to Musa than you.” So he fasted on it and told people to fast.",
      "ইবনে আব্বাস (রা.) বলেন: নবী ﷺ মদিনায় এসে দেখলেন ইহুদিরা আশুরার দিনে রোজা রাখছে। তিনি জিজ্ঞেস করলেন: “এটি কী?” তারা বলল: “এটি একটি উত্তম দিন। এ দিনে আল্লাহ বনি ইসরাইলকে তাদের শত্রু থেকে রক্ষা করেছেন, তাই মুসা (আ.) এ দিনে রোজা রেখেছেন।” তিনি বললেন: “তোমাদের চেয়ে মুসার উপর আমার হক বেশি।” এরপর তিনি রোজা রাখলেন এবং রোজা রাখার আদেশ দিলেন।",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ قَدِمَ النَّبِيُّ صلى الله عليه وسلم الْمَدِينَةَ، فَرَأَى الْيَهُودَ تَصُومُ يَوْمَ عَاشُورَاءَ، فَقَالَ: «مَا هَذَا». قَالُوا هَذَا يَوْمٌ صَالِحٌ، هَذَا يَوْمٌ نَجَّى اللَّهُ بَنِي إِسْرَائِيلَ مِنْ عَدُوِّهِمْ، فَصَامَهُ مُوسَى. قَالَ: «فَأَنَا أَحَقُّ بِمُوسَى مِنْكُمْ». فَصَامَهُ وَأَمَرَ بِصِيَامِهِ.",
  },
  {
    id: 900024,
    ref: "bukhari:2311",
    topics: [293, 40],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2311", "বুখারী ২৩১১ বর্ণনা করেছেন"],
    title: ["Ayat al-Kursi before sleep", "ঘুমের আগে আয়াতুল কুরসি"],
    text: [
      "Abu Hurayrah said: The Messenger of Allah ﷺ put me in charge of guarding the zakah of Ramadan. Someone came and began to scoop up the food. I caught him and said: “By Allah, I will take you to the Messenger of Allah ﷺ.” He said: “I am needy, I have a family to support and I am in great want.” So I let him go.\nIn the morning the Prophet ﷺ said: “Abu Hurayrah, what did your prisoner do last night?” I said: “Messenger of Allah, he complained of great need and of a family, so I pitied him and let him go.” He said: “He lied to you, and he will return.” I knew he would return because the Messenger of Allah ﷺ had said so. I watched for him, and he came scooping up the food. I caught him and said: “I will take you to the Messenger of Allah ﷺ.” He said: “Let me go. I am needy and have a family. I will not come back.” I pitied him and let him go.\nIn the morning the Messenger of Allah ﷺ said to me: “Abu Hurayrah, what did your prisoner do?” I said: “Messenger of Allah, he complained of great need and of a family, so I pitied him and let him go.” He said: “He lied to you, and he will return.” I watched for him a third time. He came scooping up the food, and I caught him and said: “I will take you to the Messenger of Allah ﷺ. This is the last of three times that you claim you will not come back, and then you come back.”\nHe said: “Let me go, and I will teach you words by which Allah will benefit you.” I said: “What are they?” He said: “When you go to your bed, recite Ayat al-Kursi, ‘Allah, there is no god but Him, the Ever-Living, the Sustainer of all’, to the end of the verse. A guardian from Allah will stay with you, and no devil will come near you until morning.” So I let him go.\nIn the morning the Messenger of Allah ﷺ said to me: “What did your prisoner do last night?” I said: “Messenger of Allah, he said he would teach me words by which Allah would benefit me, so I let him go.” He said: “What are they?” I said: “He told me: When you go to your bed, recite Ayat al-Kursi from beginning to end, and he told me: A guardian from Allah will stay with you, and no devil will come near you until morning.” (The companions were the keenest of people for good.) The Prophet ﷺ said: “He told you the truth, though he is a great liar. Do you know who you have been speaking to these three nights, Abu Hurayrah?” I said: “No.” He said: “That was a devil.”",
      "আবু হুরায়রা (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে রমজানের যাকাত পাহারা দেওয়ার দায়িত্ব দিলেন। একজন এসে মুঠি ভরে খাদ্য নিতে লাগল। আমি তাকে ধরে বললাম: “আল্লাহর কসম, তোমাকে রাসুলুল্লাহ ﷺ-এর কাছে নিয়ে যাব।” সে বলল: “আমি অভাবী, আমার পরিবার আছে, আমার খুব প্রয়োজন।” তাই তাকে ছেড়ে দিলাম।\nসকালে নবী ﷺ বললেন: “আবু হুরায়রা, গত রাতে তোমার বন্দী কী করল?” আমি বললাম: “ইয়া রাসুলাল্লাহ, সে খুব অভাব ও পরিবারের কথা বলল; দয়া করে তাকে ছেড়ে দিয়েছি।” তিনি বললেন: “সে তোমাকে মিথ্যা বলেছে, সে আবার আসবে।” রাসুলুল্লাহ ﷺ বলেছেন বলে আমি বুঝলাম সে আসবেই। আমি অপেক্ষায় থাকলাম। সে এসে মুঠি ভরে খাদ্য নিতে লাগল। তাকে ধরে বললাম: “তোমাকে রাসুলুল্লাহ ﷺ-এর কাছে নিয়ে যাব।” সে বলল: “আমাকে ছেড়ে দিন। আমি অভাবী, আমার পরিবার আছে। আর আসব না।” দয়া করে তাকে ছেড়ে দিলাম।\nসকালে রাসুলুল্লাহ ﷺ আমাকে বললেন: “আবু হুরায়রা, তোমার বন্দী কী করল?” আমি বললাম: “ইয়া রাসুলাল্লাহ, সে খুব অভাব ও পরিবারের কথা বলল; দয়া করে তাকে ছেড়ে দিয়েছি।” তিনি বললেন: “সে তোমাকে মিথ্যা বলেছে, সে আবার আসবে।” তৃতীয়বার আমি তার অপেক্ষায় থাকলাম। সে এসে মুঠি ভরে খাদ্য নিতে লাগলে তাকে ধরে বললাম: “তোমাকে রাসুলুল্লাহ ﷺ-এর কাছে নিয়ে যাব। তিনবারের এটিই শেষ; তুমি বলো আর আসবে না, তারপর আবার আসো।”\nসে বলল: “আমাকে ছেড়ে দিন, আপনাকে এমন কিছু কথা শেখাব যা দিয়ে আল্লাহ আপনার উপকার করবেন।” আমি বললাম: “সেগুলো কী?” সে বলল: “বিছানায় গেলে আয়াতুল কুরসি—‘আল্লাহ, তিনি ছাড়া কোনো উপাস্য নেই, তিনি চিরঞ্জীব, সবকিছুর ধারক’—আয়াতের শেষ পর্যন্ত পড়বেন। তাহলে আল্লাহর পক্ষ থেকে একজন রক্ষক আপনার সঙ্গে থাকবেন এবং সকাল পর্যন্ত কোনো শয়তান আপনার কাছে আসবে না।” তাই তাকে ছেড়ে দিলাম।\nসকালে রাসুলুল্লাহ ﷺ আমাকে বললেন: “গত রাতে তোমার বন্দী কী করল?” আমি বললাম: “ইয়া রাসুলাল্লাহ, সে বলল আমাকে এমন কথা শেখাবে যা দিয়ে আল্লাহ আমার উপকার করবেন, তাই তাকে ছেড়ে দিয়েছি।” তিনি বললেন: “সেগুলো কী?” আমি বললাম: “সে আমাকে বলেছে: বিছানায় গেলে আয়াতুল কুরসি শুরু থেকে শেষ পর্যন্ত পড়বে; তাহলে আল্লাহর পক্ষ থেকে একজন রক্ষক তোমার সঙ্গে থাকবেন এবং সকাল পর্যন্ত কোনো শয়তান তোমার কাছে আসবে না।” (সাহাবিরা কল্যাণের প্রতি সবচেয়ে বেশি আগ্রহী ছিলেন।) নবী ﷺ বললেন: “সে তোমাকে সত্য বলেছে, যদিও সে বড় মিথ্যাবাদী। আবু হুরায়রা, তিন রাত ধরে কার সঙ্গে কথা বলছ জানো?” আমি বললাম: “না।” তিনি বললেন: “সে ছিল এক শয়তান।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ وَكَّلَنِي رَسُولُ اللَّهِ صلى الله عليه وسلم بِحِفْظِ زَكَاةِ رَمَضَانَ، فَأَتَانِي آتٍ فَجَعَلَ يَحْثُو مِنَ الطَّعَامِ، فَأَخَذْتُهُ، وَقُلْتُ وَاللَّهِ لأَرْفَعَنَّكَ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم. قَالَ إِنِّي مُحْتَاجٌ، وَعَلَيَّ عِيَالٌ، وَلِي حَاجَةٌ شَدِيدَةٌ. قَالَ فَخَلَّيْتُ عَنْهُ فَأَصْبَحْتُ فَقَالَ النَّبِيُّ صلى الله عليه وسلم «يَا أَبَا هُرَيْرَةَ مَا فَعَلَ أَسِيرُكَ الْبَارِحَةَ». قَالَ قُلْتُ يَا رَسُولَ اللَّهِ شَكَا حَاجَةً شَدِيدَةً وَعِيَالًا فَرَحِمْتُهُ، فَخَلَّيْتُ سَبِيلَهُ. قَالَ: «أَمَا إِنَّهُ قَدْ كَذَبَكَ وَسَيَعُودُ». فَعَرَفْتُ أَنَّهُ سَيَعُودُ لِقَوْلِ رَسُولِ اللَّهِ صلى الله عليه وسلم إِنَّهُ سَيَعُودُ. فَرَصَدْتُهُ فَجَاءَ يَحْثُو مِنَ الطَّعَامِ فَأَخَذْتُهُ فَقُلْتُ لأَرْفَعَنَّكَ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم. قَالَ دَعْنِي فَإِنِّي مُحْتَاجٌ، وَعَلَيَّ عِيَالٌ لَا أَعُودُ، فَرَحِمْتُهُ، فَخَلَّيْتُ سَبِيلَهُ فَأَصْبَحْتُ، فَقَالَ لِي رَسُولُ اللَّهِ صلى الله عليه وسلم «يَا أَبَا هُرَيْرَةَ، مَا فَعَلَ أَسِيرُكَ». قُلْتُ يَا رَسُولَ اللَّهِ شَكَا حَاجَةً شَدِيدَةً وَعِيَالًا، فَرَحِمْتُهُ فَخَلَّيْتُ سَبِيلَهُ. قَالَ: «أَمَا إِنَّهُ قَدْ كَذَبَكَ وَسَيَعُودُ». فَرَصَدْتُهُ الثَّالِثَةَ فَجَاءَ يَحْثُو مِنَ الطَّعَامِ، فَأَخَذْتُهُ فَقُلْتُ لأَرْفَعَنَّكَ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم، وَهَذَا آخِرُ ثَلَاثِ مَرَّاتٍ أَنَّكَ تَزْعُمُ لَا تَعُودُ ثُمَّ تَعُودُ. قَالَ دَعْنِي أُعَلِّمْكَ كَلِمَاتٍ يَنْفَعُكَ اللَّهُ بِهَا. قُلْتُ مَا هُوَ قَالَ إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ} حَتَّى تَخْتِمَ الآيَةَ، فَإِنَّكَ لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ وَلَا يَقْرَبَنَّكَ شَيْطَانٌ حَتَّى تُصْبِحَ. فَخَلَّيْتُ سَبِيلَهُ فَأَصْبَحْتُ، فَقَالَ لِي رَسُولُ اللَّهِ صلى الله عليه وسلم «مَا فَعَلَ أَسِيرُكَ الْبَارِحَةَ». قُلْتُ يَا رَسُولَ اللَّهِ زَعَمَ أَنَّهُ يُعَلِّمُنِي كَلِمَاتٍ، يَنْفَعُنِي اللَّهُ بِهَا، فَخَلَّيْتُ سَبِيلَهُ. قَالَ: «مَا هِيَ». قُلْتُ قَالَ لِي إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ مِنْ أَوَّلِهَا حَتَّى تَخْتِمَ {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ} وَقَالَ لِي لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ وَلَا يَقْرَبَكَ شَيْطَانٌ حَتَّى تُصْبِحَ، وَكَانُوا أَحْرَصَ شَيْءٍ عَلَى الْخَيْرِ. فَقَالَ النَّبِيُّ صلى الله عليه وسلم «أَمَا إِنَّهُ قَدْ صَدَقَكَ وَهُوَ كَذُوبٌ، تَعْلَمُ مَنْ تُخَاطِبُ مُنْذُ ثَلَاثِ لَيَالٍ يَا أَبَا هُرَيْرَةَ». قَالَ لَا. قَالَ: «ذَاكَ شَيْطَانٌ».",
  },
  {
    id: 900025,
    ref: "bukhari:2442",
    topics: [277, 267],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2442", "বুখারী ২৪৪২ বর্ণনা করেছেন"],
    title: ["A Muslim is a brother to a Muslim", "এক মুসলিম আরেক মুসলিমের ভাই"],
    text: [
      "Abdullah ibn Umar reported that the Messenger of Allah ﷺ said: “A Muslim is the brother of a Muslim: he does not wrong him, nor does he abandon him. Whoever takes care of his brother’s need, Allah takes care of his need. Whoever relieves a Muslim of a hardship, Allah will relieve him of one of the hardships of the Day of Resurrection. And whoever covers a Muslim’s faults, Allah will cover his on the Day of Resurrection.”",
      "আবদুল্লাহ ইবনে উমর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “মুসলিম মুসলিমের ভাই; সে তার উপর জুলুম করে না এবং তাকে অসহায় ছেড়ে দেয় না। যে তার ভাইয়ের প্রয়োজন পূরণে থাকে, আল্লাহ তার প্রয়োজন পূরণে থাকেন। যে কোনো মুসলিমের একটি কষ্ট দূর করে, আল্লাহ কিয়ামতের দিনের কষ্টগুলোর একটি তার থেকে দূর করবেন। আর যে কোনো মুসলিমের দোষ ঢেকে রাখে, আল্লাহ কিয়ামতের দিন তার দোষ ঢেকে রাখবেন।”",
    ],
    arabic:
      "أَنَّ عَبْدَ اللَّهِ بْنَ عُمَرَ رضي الله عنهما أَخْبَرَهُ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ، وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ، وَمَنْ فَرَّجَ عَنْ مُسْلِمٍ كُرْبَةً فَرَّجَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرُبَاتِ يَوْمِ الْقِيَامَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ».",
  },
  {
    id: 900026,
    ref: "bukhari:321",
    topics: [134],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 321", "বুখারী ৩২১ বর্ণনা করেছেন"],
    title: ["Prayers missed during menstruation", "হায়েযের সময়ের সালাত"],
    text: [
      "Mu‘adhah reported that a woman said to Aishah: “Should one of us make up her prayers once she is clean?” She said: “Are you a Haruriyyah? We had our periods in the time of the Prophet ﷺ, and he did not tell us to do so,” or she said: “and we did not do so.”",
      "মুআযা থেকে বর্ণিত, এক নারী আয়েশা (রা.)-কে বললেন: “আমাদের কেউ পবিত্র হলে কি সেই সালাতগুলো কাযা করবে?” তিনি বললেন: “তুমি কি হারুরিয়া? নবী ﷺ-এর সময় আমাদের হায়েয হতো, তিনি আমাদের তা আদেশ করতেন না।” অথবা বললেন: “আমরা তা করতাম না।”",
    ],
    arabic:
      "حَدَّثَتْنِي مُعَاذَةُ، أَنَّ امْرَأَةً، قَالَتْ لِعَائِشَةَ أَتَجْزِي إِحْدَانَا صَلَاتَهَا إِذَا طَهُرَتْ فَقَالَتْ أَحَرُورِيَّةٌ أَنْتِ كُنَّا نَحِيضُ مَعَ النَّبِيِّ صلى الله عليه وسلم فَلَا يَأْمُرُنَا بِهِ. أَوْ قَالَتْ فَلَا نَفْعَلُهُ.",
    note: [
      "The Haruriyyah were an early group that made religion harder than it is.",
      "হারুরিয়া ছিল প্রথম যুগের একটি দল, যারা দ্বীনকে কঠিন করে ফেলেছিল।",
    ],
  },
  {
    id: 900027,
    ref: "bukhari:3371",
    topics: [313, 211],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 3371", "বুখারী ৩৩৭১ বর্ণনা করেছেন"],
    title: [
      "Asking Allah to protect children",
      "সন্তানদের জন্য আল্লাহর আশ্রয় চাওয়া",
    ],
    text: [
      "Ibn Abbas said: The Prophet ﷺ used to ask for protection for al-Hasan and al-Husayn, saying: “Your forefather used to seek protection with these words for Isma‘il and Ishaq: I seek refuge in the perfect words of Allah from every devil and harmful creature, and from every harmful eye.”",
      "ইবনে আব্বাস (রা.) বলেন: নবী ﷺ হাসান ও হুসাইনের জন্য আশ্রয় চেয়ে বলতেন: “তোমাদের পূর্বপুরুষ (ইবরাহিম) এই কথাগুলো দিয়ে ইসমাইল ও ইসহাকের জন্য আশ্রয় চাইতেন: আল্লাহর পূর্ণ বাণীর আশ্রয় চাই প্রত্যেক শয়তান ও ক্ষতিকর প্রাণী থেকে এবং প্রত্যেক অনিষ্টকর চোখ থেকে।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم يُعَوِّذُ الْحَسَنَ وَالْحُسَيْنَ وَيَقُولُ: «إِنَّ أَبَاكُمَا كَانَ يُعَوِّذُ بِهَا إِسْمَاعِيلَ وَإِسْحَاقَ، أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ».",
  },
  {
    id: 900028,
    ref: "bukhari:349",
    topics: [81, 134],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 349", "বুখারী ৩৪৯ বর্ণনা করেছেন"],
    title: [
      "The night the five prayers were given",
      "যে রাতে পাঁচ ওয়াক্ত সালাত দেওয়া হলো",
    ],
    text: [
      "Anas ibn Malik said: Abu Dharr used to relate that the Messenger of Allah ﷺ said: “The roof of my house was opened while I was in Makkah, and Jibril came down. He opened my chest and washed it with Zamzam water. Then he brought a golden basin full of wisdom and faith, poured it into my chest and closed it. He took my hand and went up with me to the lowest heaven. When I came to the lowest heaven, Jibril said to its keeper: ‘Open.’ He said: ‘Who is it?’ He said: ‘Jibril.’ He said: ‘Is anyone with you?’ He said: ‘Yes, Muhammad ﷺ is with me.’ He said: ‘Has he been sent for?’ He said: ‘Yes.’\nWhen he opened, we rose above the lowest heaven, and there sat a man with many figures on his right and many on his left. When he looked to his right he laughed, and when he looked to his left he wept. He said: ‘Welcome to the righteous prophet and righteous son.’ I asked Jibril: ‘Who is this?’ He said: ‘This is Adam. The figures on his right and left are the souls of his children. Those on the right are the people of Paradise, and those on the left are the people of the Fire. So when he looks to his right he laughs, and when he looks to his left he weeps.’ Then he took me up to the second heaven and said to its keeper: ‘Open.’ Its keeper said to him what the first had said, and he opened.”\nAnas said: He mentioned that he found Adam, Idris, Musa, Isa and Ibrahim, may Allah’s blessings be upon them, in the heavens. He did not establish where each one was, except that he found Adam in the lowest heaven and Ibrahim in the sixth. Anas said: When Jibril passed by Idris with the Prophet ﷺ, Idris said: “Welcome to the righteous prophet and righteous brother.” “I asked: ‘Who is this?’ He said: ‘This is Idris.’ Then I passed by Musa, who said: ‘Welcome to the righteous prophet and righteous brother.’ I asked: ‘Who is this?’ He said: ‘This is Musa.’ Then I passed by Isa, who said: ‘Welcome to the righteous brother and righteous prophet.’ I asked: ‘Who is this?’ He said: ‘This is Isa.’ Then I passed by Ibrahim, who said: ‘Welcome to the righteous prophet and righteous son.’ I asked: ‘Who is this?’ He said: ‘This is Ibrahim ﷺ.’”\nIbn Shihab said: Ibn Hazm told me that Ibn Abbas and Abu Habbah al-Ansari used to say that the Prophet ﷺ said: “Then I was taken up until I reached a level where I heard the scratching of the pens.”\nIbn Hazm and Anas ibn Malik said that the Prophet ﷺ said: “Allah made fifty prayers obligatory on my nation. I returned with that until I passed by Musa. He said: ‘What has Allah made obligatory on your nation?’ I said: ‘Fifty prayers.’ He said: ‘Go back to your Lord, for your nation cannot bear that.’ I went back, and He reduced part of it. I returned to Musa and said: ‘He has reduced part of it.’ He said: ‘Go back to your Lord, for your nation cannot bear it.’ I went back, and He reduced part of it. I returned to him, and he said: ‘Go back to your Lord, for your nation cannot bear that.’ I went back to Him, and He said: ‘They are five, and they are fifty. The word is not changed with Me.’ I returned to Musa, and he said: ‘Go back to your Lord.’ I said: ‘I feel shy before my Lord.’ Then he took me on until we reached the Lote Tree of the Utmost Boundary, covered in colours I do not know. Then I was brought into Paradise. In it were strings of pearls, and its soil was musk.”",
      "আনাস ইবনে মালিক (রা.) বলেন: আবু যর (রা.) বর্ণনা করতেন, রাসুলুল্লাহ ﷺ বলেছেন: “আমি মক্কায় থাকতে আমার ঘরের ছাদ খোলা হলো এবং জিবরিল নেমে এলেন। তিনি আমার বুক খুলে যমযমের পানিতে ধুলেন। তারপর হিকমত ও ঈমানে ভরা একটি সোনার পাত্র এনে আমার বুকে ঢেলে তা বন্ধ করে দিলেন। এরপর আমার হাত ধরে আমাকে দুনিয়ার আসমানে নিয়ে গেলেন। সেখানে পৌঁছে জিবরিল আসমানের রক্ষককে বললেন: ‘খুলুন।’ তিনি বললেন: ‘কে?’ বললেন: ‘জিবরিল।’ তিনি বললেন: ‘আপনার সঙ্গে কেউ আছেন?’ বললেন: ‘হ্যাঁ, আমার সঙ্গে মুহাম্মদ ﷺ আছেন।’ তিনি বললেন: ‘তাঁকে কি ডাকা হয়েছে?’ বললেন: ‘হ্যাঁ।’\nখোলা হলে আমরা দুনিয়ার আসমানে উঠলাম। দেখি একজন বসে আছেন; তাঁর ডানে অনেক মানুষের আকৃতি, বামেও অনেক। ডানে তাকালে তিনি হাসেন, বামে তাকালে কাঁদেন। তিনি বললেন: ‘স্বাগতম, নেককার নবী ও নেককার সন্তান।’ আমি জিবরিলকে জিজ্ঞেস করলাম: ‘ইনি কে?’ তিনি বললেন: ‘ইনি আদম। তাঁর ডানে ও বামে এগুলো তাঁর সন্তানদের রূহ। ডানের লোকেরা জান্নাতি, বামের লোকেরা জাহান্নামি। তাই ডানে তাকালে তিনি হাসেন, বামে তাকালে কাঁদেন।’ তারপর তিনি আমাকে দ্বিতীয় আসমানে নিয়ে গেলেন এবং এর রক্ষককে বললেন: ‘খুলুন।’ রক্ষক প্রথমজনের মতোই বললেন, তারপর খুলে দিলেন।”\nআনাস (রা.) বলেন: তিনি উল্লেখ করেছেন যে আসমানগুলোতে আদম, ইদরিস, মুসা, ঈসা ও ইবরাহিম (আলাইহিমুস সালাম)-কে পেয়েছেন। কে কোন স্তরে ছিলেন তা নির্দিষ্ট করেননি; শুধু বলেছেন, আদমকে দুনিয়ার আসমানে এবং ইবরাহিমকে ষষ্ঠ আসমানে পেয়েছেন। আনাস (রা.) বলেন: জিবরিল নবী ﷺ-কে নিয়ে ইদরিসের পাশ দিয়ে গেলে তিনি বললেন: “স্বাগতম, নেককার নবী ও নেককার ভাই।” “আমি বললাম: ‘ইনি কে?’ তিনি বললেন: ‘ইনি ইদরিস।’ তারপর মুসার পাশ দিয়ে গেলাম। তিনি বললেন: ‘স্বাগতম, নেককার নবী ও নেককার ভাই।’ আমি বললাম: ‘ইনি কে?’ বললেন: ‘ইনি মুসা।’ তারপর ঈসার পাশ দিয়ে গেলাম। তিনি বললেন: ‘স্বাগতম, নেককার ভাই ও নেককার নবী।’ আমি বললাম: ‘ইনি কে?’ বললেন: ‘ইনি ঈসা।’ তারপর ইবরাহিমের পাশ দিয়ে গেলাম। তিনি বললেন: ‘স্বাগতম, নেককার নবী ও নেককার সন্তান।’ আমি বললাম: ‘ইনি কে?’ বললেন: ‘ইনি ইবরাহিম ﷺ।’”\nইবনে শিহাব বলেন: ইবনে হাযম আমাকে জানিয়েছেন, ইবনে আব্বাস ও আবু হাব্বা আনসারি (রা.) বলতেন, নবী ﷺ বলেছেন: “তারপর আমাকে আরও উপরে নেওয়া হলো, এমন এক সমতলে পৌঁছলাম যেখানে কলমের লেখার শব্দ শুনছিলাম।”\nইবনে হাযম ও আনাস ইবনে মালিক (রা.) বলেন, নবী ﷺ বলেছেন: “আল্লাহ আমার উম্মতের উপর পঞ্চাশ ওয়াক্ত সালাত ফরজ করলেন। আমি তা নিয়ে ফিরে মুসার পাশ দিয়ে গেলাম। তিনি বললেন: ‘আল্লাহ আপনার উম্মতের উপর কী ফরজ করেছেন?’ বললাম: ‘পঞ্চাশ ওয়াক্ত সালাত।’ তিনি বললেন: ‘আপনার রবের কাছে ফিরে যান, আপনার উম্মত তা পারবে না।’ আমি ফিরে গেলাম, তিনি কিছু অংশ কমালেন। মুসার কাছে ফিরে বললাম: ‘কিছু অংশ কমিয়েছেন।’ তিনি বললেন: ‘আপনার রবের কাছে ফিরে যান, আপনার উম্মত পারবে না।’ আমি ফিরে গেলাম, তিনি আরও কিছু অংশ কমালেন। আবার তাঁর কাছে এলে তিনি বললেন: ‘আপনার রবের কাছে ফিরে যান, আপনার উম্মত তা পারবে না।’ আমি ফিরে গেলাম। আল্লাহ বললেন: ‘এগুলো পাঁচ, আর এগুলোই পঞ্চাশ। আমার কাছে কথার বদল হয় না।’ মুসার কাছে ফিরলে তিনি বললেন: ‘আপনার রবের কাছে ফিরে যান।’ আমি বললাম: ‘আমার রবের কাছে আমি লজ্জাবোধ করছি।’ তারপর তিনি আমাকে নিয়ে চললেন এবং সিদরাতুল মুনতাহায় পৌঁছলেন। তা এমন সব রঙে ঢাকা ছিল, যা আমি জানি না কী। তারপর আমাকে জান্নাতে প্রবেশ করানো হলো। সেখানে ছিল মুক্তার মালা, আর তার মাটি ছিল মিশক।”",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ، قَالَ كَانَ أَبُو ذَرٍّ يُحَدِّثُ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «فُرِجَ عَنْ سَقْفِ بَيْتِي وَأَنَا بِمَكَّةَ، فَنَزَلَ جِبْرِيلُ فَفَرَجَ صَدْرِي، ثُمَّ غَسَلَهُ بِمَاءِ زَمْزَمَ، ثُمَّ جَاءَ بِطَسْتٍ مِنْ ذَهَبٍ مُمْتَلِئٍ حِكْمَةً وَإِيمَانًا، فَأَفْرَغَهُ فِي صَدْرِي ثُمَّ أَطْبَقَهُ، ثُمَّ أَخَذَ بِيَدِي فَعَرَجَ بِي إِلَى السَّمَاءِ الدُّنْيَا، فَلَمَّا جِئْتُ إِلَى السَّمَاءِ الدُّنْيَا قَالَ جِبْرِيلُ لِخَازِنِ السَّمَاءِ افْتَحْ. قَالَ مَنْ هَذَا قَالَ هَذَا جِبْرِيلُ. قَالَ هَلْ مَعَكَ أَحَدٌ قَالَ نَعَمْ مَعِي مُحَمَّدٌ صلى الله عليه وسلم. فَقَالَ أُرْسِلَ إِلَيْهِ قَالَ نَعَمْ. فَلَمَّا فَتَحَ عَلَوْنَا السَّمَاءَ الدُّنْيَا، فَإِذَا رَجُلٌ قَاعِدٌ عَلَى يَمِينِهِ أَسْوِدَةٌ وَعَلَى يَسَارِهِ أَسْوِدَةٌ، إِذَا نَظَرَ قِبَلَ يَمِينِهِ ضَحِكَ، وَإِذَا نَظَرَ قِبَلَ يَسَارِهِ بَكَى، فَقَالَ مَرْحَبًا بِالنَّبِيِّ الصَّالِحِ وَالاِبْنِ الصَّالِحِ. قُلْتُ لِجِبْرِيلَ مَنْ هَذَا قَالَ هَذَا آدَمُ. وَهَذِهِ الأَسْوِدَةُ عَنْ يَمِينِهِ وَشِمَالِهِ نَسَمُ بَنِيهِ، فَأَهْلُ الْيَمِينِ مِنْهُمْ أَهْلُ الْجَنَّةِ، وَالأَسْوِدَةُ الَّتِي عَنْ شِمَالِهِ أَهْلُ النَّارِ، فَإِذَا نَظَرَ عَنْ يَمِينِهِ ضَحِكَ، وَإِذَا نَظَرَ قِبَلَ شِمَالِهِ بَكَى، حَتَّى عَرَجَ بِي إِلَى السَّمَاءِ الثَّانِيَةِ فَقَالَ لِخَازِنِهَا افْتَحْ. فَقَالَ لَهُ خَازِنُهَا مِثْلَ مَا قَالَ الأَوَّلُ فَفَتَحَ». قَالَ أَنَسٌ فَذَكَرَ أَنَّهُ وَجَدَ فِي السَّمَوَاتِ آدَمَ وَإِدْرِيسَ وَمُوسَى وَعِيسَى وَإِبْرَاهِيمَ - صَلَوَاتُ اللَّهِ عَلَيْهِمْ - وَلَمْ يُثْبِتْ كَيْفَ مَنَازِلُهُمْ، غَيْرَ أَنَّهُ ذَكَرَ أَنَّهُ وَجَدَ آدَمَ فِي السَّمَاءِ الدُّنْيَا، وَإِبْرَاهِيمَ فِي السَّمَاءِ السَّادِسَةِ. قَالَ أَنَسٌ فَلَمَّا مَرَّ جِبْرِيلُ بِالنَّبِيِّ صلى الله عليه وسلم بِإِدْرِيسَ قَالَ مَرْحَبًا بِالنَّبِيِّ الصَّالِحِ وَالأَخِ الصَّالِحِ. فَقُلْتُ مَنْ هَذَا قَالَ هَذَا إِدْرِيسُ. ثُمَّ مَرَرْتُ بِمُوسَى فَقَالَ مَرْحَبًا بِالنَّبِيِّ الصَّالِحِ وَالأَخِ الصَّالِحِ. قُلْتُ مَنْ هَذَا قَالَ هَذَا مُوسَى. ثُمَّ مَرَرْتُ بِعِيسَى فَقَالَ مَرْحَبًا بِالأَخِ الصَّالِحِ وَالنَّبِيِّ الصَّالِحِ. قُلْتُ مَنْ هَذَا قَالَ هَذَا عِيسَى. ثُمَّ مَرَرْتُ بِإِبْرَاهِيمَ فَقَالَ مَرْحَبًا بِالنَّبِيِّ الصَّالِحِ وَالاِبْنِ الصَّالِحِ. قُلْتُ مَنْ هَذَا قَالَ هَذَا إِبْرَاهِيمُ صلى الله عليه وسلم «. قَالَ ابْنُ شِهَابٍ فَأَخْبَرَنِي ابْنُ حَزْمٍ أَنَّ ابْنَ عَبَّاسٍ وَأَبَا حَبَّةَ الأَنْصَارِيَّ كَانَا يَقُولَانِ قَالَ النَّبِيُّ صلى الله عليه وسلم» ثُمَّ عُرِجَ بِي حَتَّى ظَهَرْتُ لِمُسْتَوًى أَسْمَعُ فِيهِ صَرِيفَ الأَقْلَامِ «. قَالَ ابْنُ حَزْمٍ وَأَنَسُ بْنُ مَالِكٍ قَالَ النَّبِيُّ صلى الله عليه وسلم» فَفَرَضَ اللَّهُ عَلَى أُمَّتِي خَمْسِينَ صَلَاةً، فَرَجَعْتُ بِذَلِكَ حَتَّى مَرَرْتُ عَلَى مُوسَى فَقَالَ مَا فَرَضَ اللَّهُ لَكَ عَلَى أُمَّتِكَ قُلْتُ فَرَضَ خَمْسِينَ صَلَاةً. قَالَ فَارْجِعْ إِلَى رَبِّكَ، فَإِنَّ أُمَّتَكَ لَا تُطِيقُ ذَلِكَ. فَرَاجَعْتُ فَوَضَعَ شَطْرَهَا، فَرَجَعْتُ إِلَى مُوسَى قُلْتُ وَضَعَ شَطْرَهَا. فَقَالَ رَاجِعْ رَبَّكَ، فَإِنَّ أُمَّتَكَ لَا تُطِيقُ، فَرَاجَعْتُ فَوَضَعَ شَطْرَهَا، فَرَجَعْتُ إِلَيْهِ فَقَالَ ارْجِعْ إِلَى رَبِّكَ، فَإِنَّ أُمَّتَكَ لَا تُطِيقُ ذَلِكَ، فَرَاجَعْتُهُ. فَقَالَ هِيَ خَمْسٌ وَهْيَ خَمْسُونَ، لَا يُبَدَّلُ الْقَوْلُ لَدَيَّ. فَرَجَعْتُ إِلَى مُوسَى فَقَالَ رَاجِعْ رَبَّكَ. فَقُلْتُ اسْتَحْيَيْتُ مِنْ رَبِّي. ثُمَّ انْطَلَقَ بِي حَتَّى انْتَهَى بِي إِلَى سِدْرَةِ الْمُنْتَهَى، وَغَشِيَهَا أَلْوَانٌ لَا أَدْرِي مَا هِيَ، ثُمَّ أُدْخِلْتُ الْجَنَّةَ، فَإِذَا فِيهَا حَبَايِلُ اللُّؤْلُؤِ، وَإِذَا تُرَابُهَا الْمِسْكُ «.",
    note: [
      "Five prayers a day carry the reward of fifty. The Night Journey is also described in other authentic reports.",
      "দিনে পাঁচ ওয়াক্তের সওয়াব পঞ্চাশের সমান। মিরাজের বিবরণ অন্যান্য সহিহ বর্ণনাতেও আছে।",
    ],
  },
  {
    id: 900029,
    ref: "bukhari:3934",
    topics: [401],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 3934", "বুখারী ৩৯৩৪ বর্ণনা করেছেন"],
    title: [
      "Why the Islamic year begins with the Hijrah",
      "ইসলামি সাল কেন হিজরত থেকে শুরু",
    ],
    text: [
      "Sahl ibn Sa‘d said: They did not count from when the Prophet ﷺ was sent, nor from his death. They counted only from his arrival in Madinah.",
      "সাহল ইবনে সাদ (রা.) বলেন: তাঁরা নবী ﷺ-এর নবুওয়ত লাভ থেকে সাল গণনা করেননি, তাঁর মৃত্যু থেকেও নয়; গণনা করেছেন শুধু তাঁর মদিনায় আগমন থেকে।",
    ],
    arabic:
      "عَنْ سَهْلِ بْنِ سَعْدٍ، قَالَ مَا عَدُّوا مِنْ مَبْعَثِ النَّبِيِّ صلى الله عليه وسلم وَلَا مِنْ وَفَاتِهِ، مَا عَدُّوا إِلَّا مِنْ مَقْدَمِهِ الْمَدِينَةَ.",
  },
  {
    id: 900030,
    ref: "bukhari:6324",
    topics: [293, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6324", "বুখারী ৬৩২৪ বর্ণনা করেছেন"],
    title: ["Words before sleep and after waking", "ঘুমের আগে ও জেগে ওঠার পর"],
    text: [
      "Hudhayfah said: When the Prophet ﷺ wanted to sleep, he would say: “In Your name, O Allah, I die and I live.” When he woke from his sleep, he would say: “Praise be to Allah, who gave us life after He caused us to die, and to Him is the resurrection.”",
      "হুযায়ফা (রা.) বলেন: নবী ﷺ ঘুমাতে চাইলে বলতেন: “হে আল্লাহ, আপনার নামে আমি মরি ও বাঁচি।” আর ঘুম থেকে জাগলে বলতেন: “সব প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যু দেওয়ার পর জীবন দিয়েছেন; আর তাঁর কাছেই পুনরুত্থান।”",
    ],
    arabic:
      "عَنْ حُذَيْفَةَ، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا أَرَادَ أَنْ يَنَامَ قَالَ: «بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا». وَإِذَا اسْتَيْقَظَ مِنْ مَنَامِهِ قَالَ: «الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ».",
  },
  {
    id: 900031,
    ref: "bukhari:636",
    topics: [469],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 636", "বুখারী ৬৩৬ বর্ণনা করেছেন"],
    title: ["Walk calmly to the prayer", "শান্তভাবে সালাতে আসুন"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “When you hear the iqamah, walk to the prayer with calmness and dignity, and do not hurry. Pray what you catch, and complete what you missed.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “ইকামত শুনলে তোমরা শান্তি ও গাম্ভীর্যের সঙ্গে সালাতের দিকে হেঁটে যাও, তাড়াহুড়া করো না। যতটুকু পাও আদায় করো, আর যা ছুটে গেছে তা পূর্ণ করো।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «إِذَا سَمِعْتُمُ الإِقَامَةَ فَامْشُوا إِلَى الصَّلَاةِ، وَعَلَيْكُمْ بِالسَّكِينَةِ وَالْوَقَارِ وَلَا تُسْرِعُوا، فَمَا أَدْرَكْتُمْ فَصَلُّوا وَمَا فَاتَكُمْ فَأَتِمُّوا».",
  },
  {
    id: 900032,
    ref: "bukhari:6369",
    topics: [313, 307],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6369", "বুখারী ৬৩৬৯ বর্ণনা করেছেন"],
    title: [
      "Refuge from worry, sorrow and debt",
      "দুশ্চিন্তা, দুঃখ ও ঋণ থেকে আশ্রয়",
    ],
    text: [
      "Amr ibn Abi Amr said: I heard Anas say: The Prophet ﷺ used to say: “O Allah, I seek refuge in You from worry and sorrow, from weakness and laziness, from cowardice and miserliness, from the burden of debt and from being overpowered by men.”",
      "আমর ইবনে আবি আমর বলেন: আমি আনাস (রা.)-কে বলতে শুনেছি: নবী ﷺ বলতেন: “হে আল্লাহ, আমি আপনার কাছে আশ্রয় চাই দুশ্চিন্তা ও দুঃখ থেকে, অক্ষমতা ও অলসতা থেকে, ভীরুতা ও কৃপণতা থেকে, ঋণের বোঝা ও মানুষের প্রাবল্য থেকে।”",
    ],
    arabic:
      "سَمِعْتُ أَنَسًا، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم يَقُولُ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ».",
  },
  {
    id: 900033,
    ref: "bukhari:6409",
    topics: [302],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6409", "বুখারী ৬৪০৯ বর্ণনা করেছেন"],
    title: ["A treasure of Paradise", "জান্নাতের একটি ভাণ্ডার"],
    text: [
      "Abu Musa al-Ash‘ari said: The Prophet ﷺ was going up a mountain path. When a man reached the top, he called out in a loud voice: “There is no god but Allah, and Allah is the Greatest.” The Messenger of Allah ﷺ was on his mule. He said: “You are not calling on one who is deaf or absent.” Then he said: “Abu Musa (or: Abdullah), shall I not tell you words from the treasure of Paradise?” I said: “Yes.” He said: “There is no strength and no power except through Allah.”",
      "আবু মুসা আশআরি (রা.) বলেন: নবী ﷺ একটি গিরিপথে উঠছিলেন। একজন উপরে উঠে উচ্চস্বরে বলল: “লা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার।” রাসুলুল্লাহ ﷺ তাঁর খচ্চরের উপর ছিলেন। তিনি বললেন: “তোমরা কোনো বধির বা অনুপস্থিত কাউকে ডাকছ না।” তারপর বললেন: “আবু মুসা (অথবা আবদুল্লাহ), তোমাকে কি জান্নাতের ভাণ্ডারের একটি কথা জানাব না?” আমি বললাম: “অবশ্যই।” তিনি বললেন: “লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ—আল্লাহ ছাড়া কোনো শক্তি ও সামর্থ্য নেই।”",
    ],
    arabic:
      "عَنْ أَبِي مُوسَى الأَشْعَرِيِّ، قَالَ أَخَذَ النَّبِيُّ صلى الله عليه وسلم فِي عَقَبَةٍ - أَوْ قَالَ فِي ثَنِيَّةٍ، قَالَ - فَلَمَّا عَلَا عَلَيْهَا رَجُلٌ نَادَى فَرَفَعَ صَوْتَهُ لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ. قَالَ وَرَسُولُ اللَّهِ صلى الله عليه وسلم عَلَى بَغْلَتِهِ قَالَ: «فَإِنَّكُمْ لَا تَدْعُونَ أَصَمَّ وَلَا غَائِبًا». ثُمَّ قَالَ: «يَا أَبَا مُوسَى - أَوْ يَا عَبْدَ اللَّهِ أَلَا أَدُلُّكَ عَلَى كَلِمَةٍ مِنْ كَنْزِ الْجَنَّةِ». قُلْتُ بَلَى. قَالَ: «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».",
  },
  {
    id: 900034,
    ref: "bukhari:6465",
    topics: [277],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6465", "বুখারী ৬৪৬৫ বর্ণনা করেছেন"],
    title: ["Small deeds, done regularly", "অল্প হলেও নিয়মিত আমল"],
    text: [
      "Aishah said: The Prophet ﷺ was asked: “Which deeds are most beloved to Allah?” He said: “The most regular of them, even if they are few.” And he said: “Take on only the deeds you can bear.”",
      "আয়েশা (রা.) বলেন: নবী ﷺ-কে জিজ্ঞেস করা হলো: “আল্লাহর কাছে সবচেয়ে প্রিয় আমল কোনটি?” তিনি বললেন: “যা নিয়মিত করা হয়, অল্প হলেও।” আর তিনি বললেন: “তোমরা ততটুকু আমলের দায়িত্ব নাও, যতটুকু পারবে।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها أَنَّهَا قَالَتْ سُئِلَ النَّبِيُّ صلى الله عليه وسلم أَيُّ الأَعْمَالِ أَحَبُّ إِلَى اللَّهِ قَالَ: «أَدْوَمُهَا وَإِنْ قَلَّ». وَقَالَ: «اكْلَفُوا مِنَ الأَعْمَالِ مَا تُطِيقُونَ».",
  },
  {
    id: 900035,
    ref: "bukhari:795",
    topics: [465],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 795", "বুখারী ৭৯৫ বর্ণনা করেছেন"],
    title: ["Rising from ruku", "রুকু থেকে ওঠা"],
    text: [
      "Abu Hurayrah said: When the Prophet ﷺ said “Allah hears the one who praises Him,” he would say: “O Allah, our Lord, praise is Yours.” When he bowed and when he raised his head, the Prophet ﷺ would say the takbir, and when he rose from the two prostrations he would say “Allah is the Greatest.”",
      "আবু হুরায়রা (রা.) বলেন: নবী ﷺ “সামিআল্লাহু লিমান হামিদাহ” বলার পর বলতেন: “আল্লাহুম্মা রাব্বানা ওয়া লাকাল হামদ।” রুকু করার সময় ও মাথা তোলার সময় তিনি তাকবির বলতেন এবং দুই সিজদা থেকে ওঠার সময় বলতেন “আল্লাহু আকবার।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا قَالَ: «سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ». قَالَ: «اللَّهُمَّ رَبَّنَا وَلَكَ الْحَمْدُ». وَكَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا رَكَعَ وَإِذَا رَفَعَ رَأْسَهُ يُكَبِّرُ، وَإِذَا قَامَ مِنَ السَّجْدَتَيْنِ قَالَ: «اللَّهُ أَكْبَرُ».",
  },
  {
    id: 900036,
    ref: "bukhari:834",
    topics: [465, 313],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 834", "বুখারী ৮৩৪ বর্ণনা করেছেন"],
    title: [
      "The dua Abu Bakr was taught for his prayer",
      "সালাতে পড়ার জন্য আবু বকর (রা.)-কে শেখানো দোয়া",
    ],
    text: [
      "Abu Bakr as-Siddiq said to the Messenger of Allah ﷺ: “Teach me a dua to say in my prayer.” He said: “Say: O Allah, I have wronged myself greatly, and none forgives sins but You. So grant me forgiveness from You and have mercy on me. You are the Most Forgiving, the Most Merciful.”",
      "আবু বকর সিদ্দিক (রা.) রাসুলুল্লাহ ﷺ-কে বললেন: “আমাকে একটি দোয়া শেখান, যা সালাতে পড়ব।” তিনি বললেন: “বলো: হে আল্লাহ, আমি নিজের উপর অনেক জুলুম করেছি, আর আপনি ছাড়া কেউ গুনাহ ক্ষমা করে না। তাই আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার উপর দয়া করুন। নিশ্চয়ই আপনি ক্ষমাশীল, পরম দয়ালু।”",
    ],
    arabic:
      "عَنْ أَبِي بَكْرٍ الصِّدِّيقِ رضي الله عنه أَنَّهُ قَالَ لِرَسُولِ اللَّهِ صلى الله عليه وسلم عَلِّمْنِي دُعَاءً أَدْعُو بِهِ فِي صَلَاتِي. قَالَ: «قُلِ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ».",
  },
  {
    id: 900037,
    ref: "bukhari:935",
    topics: [472],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 935", "বুখারী ৯৩৫ বর্ণনা করেছেন"],
    title: ["A blessed moment on Friday", "জুমার দিনের একটি বরকতময় সময়"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ mentioned Friday and said: “In it is a time when no Muslim stands praying and asks Allah Most High for something except that He gives it to him.” And he showed with his hand that it is short.",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ জুমার দিনের কথা উল্লেখ করে বললেন: “এতে এমন একটি সময় আছে, যখন কোনো মুসলিম দাঁড়িয়ে সালাতরত অবস্থায় আল্লাহ তাআলার কাছে কিছু চাইলে তিনি তাকে তা দেন।” আর তিনি হাত দিয়ে দেখালেন যে সময়টি অল্প।",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم ذَكَرَ يَوْمَ الْجُمُعَةِ فَقَالَ: «فِيهِ سَاعَةٌ لَا يُوَافِقُهَا عَبْدٌ مُسْلِمٌ، وَهْوَ قَائِمٌ يُصَلِّي، يَسْأَلُ اللَّهَ تَعَالَى شَيْئًا إِلَّا أَعْطَاهُ إِيَّاهُ». وَأَشَارَ بِيَدِهِ يُقَلِّلُهَا.",
  },
  {
    id: 900038,
    ref: "bukhari:953",
    topics: [486],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 953", "বুখারী ৯৫৩ বর্ণনা করেছেন"],
    title: [
      "Eating dates before the Eid al-Fitr prayer",
      "ঈদুল ফিতরের সালাতের আগে খেজুর খাওয়া",
    ],
    text: [
      "Anas said: On the day of Fitr the Messenger of Allah ﷺ would not go out in the morning until he had eaten some dates. In another report from Anas: “and he would eat an odd number of them.”",
      "আনাস (রা.) বলেন: ঈদুল ফিতরের দিন রাসুলুল্লাহ ﷺ কয়েকটি খেজুর না খেয়ে সকালে বের হতেন না। আনাস (রা.)-এর আরেক বর্ণনায় আছে: “তিনি বেজোড় সংখ্যায় খেতেন।”",
    ],
    arabic:
      "عَنْ أَنَسٍ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم لَا يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ. وَقَالَ مُرَجَّى بْنُ رَجَاءٍ حَدَّثَنِي عُبَيْدُ اللَّهِ قَالَ حَدَّثَنِي أَنَسٌ عَنِ النَّبِيِّ صلى الله عليه وسلم وَيَأْكُلُهُنَّ وِتْرًا.",
  },
  {
    id: 900039,
    ref: "bukhari:956",
    topics: [486],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 956", "বুখারী ৯৫৬ বর্ণনা করেছেন"],
    title: [
      "The Eid prayer comes before the sermon",
      "ঈদে আগে সালাত, পরে খুতবা",
    ],
    text: [
      "Abu Sa‘id al-Khudri said: On the days of Fitr and Adha the Messenger of Allah ﷺ used to go out to the prayer ground. The first thing he began with was the prayer. Then he would turn and stand facing the people while they sat in their rows, and he would admonish them, advise them and give them instructions. If he wanted to send out an expedition he would do so, or if he wanted to order something he would order it. Then he would leave.\nAbu Sa‘id said: People kept to that until I went out with Marwan, the governor of Madinah, on an Adha or a Fitr. When we reached the prayer ground, there was a pulpit that Kathir ibn as-Salt had built, and Marwan wanted to climb it before praying. I pulled at his garment, but he pulled away from me, climbed up and gave the sermon before the prayer. I said to him: “By Allah, you have changed it.” He said: “Abu Sa‘id, what you know has gone.” I said: “By Allah, what I know is better than what I do not know.” He said: “People would not sit for us after the prayer, so I put it before the prayer.”",
      "আবু সাঈদ খুদরি (রা.) বলেন: ঈদুল ফিতর ও ঈদুল আযহার দিন রাসুলুল্লাহ ﷺ ঈদগাহে যেতেন। প্রথমে তিনি সালাত দিয়ে শুরু করতেন। তারপর ঘুরে মানুষের দিকে মুখ করে দাঁড়াতেন, আর মানুষ নিজ নিজ কাতারে বসে থাকত। তিনি তাদের নসিহত করতেন, উপদেশ দিতেন ও আদেশ করতেন। কোনো বাহিনী পাঠাতে চাইলে পাঠাতেন, কোনো কিছুর আদেশ দিতে চাইলে দিতেন। তারপর ফিরে যেতেন।\nআবু সাঈদ (রা.) বলেন: মানুষ এভাবেই চলছিল। শেষে এক ঈদুল আযহা বা ঈদুল ফিতরে আমি মদিনার শাসক মারওয়ানের সঙ্গে বের হলাম। ঈদগাহে এসে দেখি কাসির ইবনুস সালতের বানানো একটি মিম্বর। মারওয়ান সালাতের আগেই তাতে উঠতে চাইলেন। আমি তাঁর কাপড় ধরে টানলাম, কিন্তু তিনি ছাড়িয়ে নিয়ে উঠলেন এবং সালাতের আগে খুতবা দিলেন। আমি বললাম: “আল্লাহর কসম, আপনারা বদলে ফেলেছেন।” তিনি বললেন: “আবু সাঈদ, আপনি যা জানেন তা চলে গেছে।” আমি বললাম: “আল্লাহর কসম, আমি যা জানি তা, যা জানি না তার চেয়ে উত্তম।” তিনি বললেন: “সালাতের পর মানুষ আমাদের জন্য বসত না, তাই খুতবা সালাতের আগে করেছি।”",
    ],
    arabic:
      "عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَخْرُجُ يَوْمَ الْفِطْرِ وَالأَضْحَى إِلَى الْمُصَلَّى، فَأَوَّلُ شَيْءٍ يَبْدَأُ بِهِ الصَّلَاةُ ثُمَّ يَنْصَرِفُ، فَيَقُومُ مُقَابِلَ النَّاسِ، وَالنَّاسُ جُلُوسٌ عَلَى صُفُوفِهِمْ، فَيَعِظُهُمْ وَيُوصِيهِمْ وَيَأْمُرُهُمْ، فَإِنْ كَانَ يُرِيدُ أَنْ يَقْطَعَ بَعْثًا قَطَعَهُ، أَوْ يَأْمُرَ بِشَيْءٍ أَمَرَ بِهِ، ثُمَّ يَنْصَرِفُ. قَالَ أَبُو سَعِيدٍ فَلَمْ يَزَلِ النَّاسُ عَلَى ذَلِكَ حَتَّى خَرَجْتُ مَعَ مَرْوَانَ وَهْوَ أَمِيرُ الْمَدِينَةِ فِي أَضْحًى أَوْ فِطْرٍ، فَلَمَّا أَتَيْنَا الْمُصَلَّى إِذَا مِنْبَرٌ بَنَاهُ كَثِيرُ بْنُ الصَّلْتِ، فَإِذَا مَرْوَانُ يُرِيدُ أَنْ يَرْتَقِيَهُ قَبْلَ أَنْ يُصَلِّيَ، فَجَبَذْتُ بِثَوْبِهِ فَجَبَذَنِي فَارْتَفَعَ، فَخَطَبَ قَبْلَ الصَّلَاةِ، فَقُلْتُ لَهُ غَيَّرْتُمْ وَاللَّهِ. فَقَالَ أَبَا سَعِيدٍ، قَدْ ذَهَبَ مَا تَعْلَمُ. فَقُلْتُ مَا أَعْلَمُ وَاللَّهِ خَيْرٌ مِمَّا لَا أَعْلَمُ. فَقَالَ إِنَّ النَّاسَ لَمْ يَكُونُوا يَجْلِسُونَ لَنَا بَعْدَ الصَّلَاةِ فَجَعَلْتُهَا قَبْلَ الصَّلَاةِ.",
  },
  {
    id: 900040,
    ref: "bukhari:962",
    topics: [486],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 962", "বুখারী ৯৬২ বর্ণনা করেছেন"],
    title: [
      "They all prayed before the Eid sermon",
      "তাঁরা সবাই খুতবার আগে ঈদের সালাত পড়তেন",
    ],
    text: [
      "Ibn Abbas said: I attended Eid with the Messenger of Allah ﷺ, Abu Bakr, Umar and Uthman. All of them used to pray before the sermon.",
      "ইবনে আব্বাস (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ, আবু বকর, উমর ও উসমান (রা.)-এর সঙ্গে ঈদে উপস্থিত ছিলাম। তাঁরা সবাই খুতবার আগে সালাত পড়তেন।",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، قَالَ شَهِدْتُ الْعِيدَ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم وَأَبِي بَكْرٍ وَعُمَرَ وَعُثْمَانَ رضي الله عنهم فَكُلُّهُمْ كَانُوا يُصَلُّونَ قَبْلَ الْخُطْبَةِ.",
  },
  {
    id: 900041,
    ref: "bukhari:986",
    topics: [486],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 986", "বুখারী ৯৮৬ বর্ণনা করেছেন"],
    title: [
      "Going one way and returning another on Eid",
      "ঈদে এক পথে গিয়ে অন্য পথে ফেরা",
    ],
    text: [
      "Jabir said: On the day of Eid the Prophet ﷺ used to go by one road and return by another.",
      "জাবির (রা.) বলেন: ঈদের দিন নবী ﷺ এক পথে যেতেন এবং অন্য পথে ফিরতেন।",
    ],
    arabic:
      "عَنْ جَابِرٍ، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا كَانَ يَوْمُ عِيدٍ خَالَفَ الطَّرِيقَ.",
  },
  {
    id: 900042,
    ref: "ibnmajah:1390",
    topics: [277],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Ibn Majah 1390", "ইবনে মাজাহ ১৩৯০ বর্ণনা করেছেন"],
    title: ["The middle night of Sha‘ban", "শাবানের মধ্যরাত"],
    text: [
      "Abu Musa al-Ash‘ari reported that the Messenger of Allah ﷺ said: “On the middle night of Sha‘ban Allah looks at His creation and forgives all of them except one who worships others beside Him or one who holds a grudge.”",
      "আবু মুসা আশআরি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “শাবানের মধ্যরাতে আল্লাহ সৃষ্টির প্রতি দৃষ্টি দেন এবং মুশরিক ও বিদ্বেষ পোষণকারী ছাড়া তাঁর সব সৃষ্টিকে ক্ষমা করেন।”",
    ],
    arabic:
      "عَنْ أَبِي مُوسَى الأَشْعَرِيِّ، عَنْ رَسُولِ اللَّهِ صلى الله عليه وسلم قَالَ: «إِنَّ اللَّهَ لَيَطَّلِعُ فِي لَيْلَةِ النِّصْفِ مِنْ شَعْبَانَ فَيَغْفِرُ لِجَمِيعِ خَلْقِهِ إِلَّا لِمُشْرِكٍ أَوْ مُشَاحِنٍ».",
  },
  {
    id: 900043,
    ref: "ibnmajah:3850",
    topics: [313, 302],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Ibn Majah 3850", "ইবনে মাজাহ ৩৮৫০ বর্ণনা করেছেন"],
    title: ["What to say on Laylatul Qadr", "লাইলাতুল কদরে যা বলবেন"],
    text: [
      "Aishah said: “Messenger of Allah, if I find Laylatul Qadr, what should I pray?” He said: “Say: O Allah, You are Pardoning and You love to pardon, so pardon me.”",
      "আয়েশা (রা.) বললেন: “ইয়া রাসুলাল্লাহ, আমি যদি লাইলাতুল কদর পাই, কী দোয়া করব?” তিনি বললেন: “বলো: হে আল্লাহ, আপনি ক্ষমাশীল, ক্ষমা করতে ভালোবাসেন; তাই আমাকে ক্ষমা করুন।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، أَنَّهَا قَالَتْ يَا رَسُولَ اللَّهِ أَرَأَيْتَ إِنْ وَافَقْتُ لَيْلَةَ الْقَدْرِ مَا أَدْعُو قَالَ: «تَقُولِينَ اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي».",
  },
  {
    id: 900044,
    ref: "malik:202",
    topics: [465],
    level: "s",
    grade: [
      "Authentic, as a saying of the companion",
      "সাহাবির উক্তি হিসেবে সহিহ",
    ],
    by: ["Narrated by Malik in al-Muwatta", "মুয়াত্তায় মালিক বর্ণনা করেছেন"],
    title: [
      "The tashahhud Umar taught from the pulpit",
      "উমর (রা.) মিম্বর থেকে যে তাশাহহুদ শিখিয়েছেন",
    ],
    text: [
      "Abd ar-Rahman ibn Abd al-Qari reported that he heard Umar ibn al-Khattab teaching people the tashahhud from the pulpit. He said: “Say: Greetings are for Allah, pure deeds are for Allah, good words and prayers are for Allah. Peace be upon you, O Prophet, and the mercy and blessings of Allah. Peace be upon us and upon the righteous servants of Allah. I testify that there is no god but Allah, and I testify that Muhammad is His servant and His Messenger.”",
      "আবদুর রহমান ইবনে আবদুল কারি থেকে বর্ণিত, তিনি উমর ইবনুল খাত্তাব (রা.)-কে মিম্বরে দাঁড়িয়ে মানুষকে তাশাহহুদ শেখাতে শুনেছেন। তিনি বলছিলেন: “বলো: সব অভিবাদন আল্লাহর, পবিত্র আমল আল্লাহর, উত্তম কথা ও সালাত আল্লাহর। হে নবী, আপনার উপর শান্তি এবং আল্লাহর রহমত ও বরকত। শান্তি আমাদের উপর এবং আল্লাহর নেক বান্দাদের উপর। আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং আমি সাক্ষ্য দিচ্ছি, মুহাম্মদ তাঁর বান্দা ও রাসুল।”",
    ],
    arabic:
      "عَنْ عَبْدِ الرَّحْمَنِ بْنِ عَبْدٍ الْقَارِيِّ، أَنَّهُ سَمِعَ عُمَرَ بْنَ الْخَطَّابِ، وَهُوَ عَلَى الْمِنْبَرِ يُعَلِّمُ النَّاسَ التَّشَهُّدَ يَقُولُ قُولُوا التَّحِيَّاتُ لِلَّهِ الزَّاكِيَاتُ لِلَّهِ الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
  },
  {
    id: 900045,
    ref: "malik:203",
    topics: [465],
    level: "s",
    grade: [
      "Authentic, as a saying of the companion",
      "সাহাবির উক্তি হিসেবে সহিহ",
    ],
    by: ["Narrated by Malik in al-Muwatta", "মুয়াত্তায় মালিক বর্ণনা করেছেন"],
    title: [
      "How Ibn Umar closed his prayer",
      "ইবনে উমর (রা.) যেভাবে সালাত শেষ করতেন",
    ],
    text: [
      "Nafi‘ reported that Abdullah ibn Umar used to say the tashahhud: “In the name of Allah. Greetings are for Allah, prayers are for Allah, pure deeds are for Allah. Peace be upon the Prophet, and the mercy and blessings of Allah. Peace be upon us and upon the righteous servants of Allah. I have testified that there is no god but Allah; I have testified that Muhammad is the Messenger of Allah.” He said this in the first two rak‘ahs, and when he had finished his tashahhud he made whatever dua came to him.\nWhen he sat at the end of his prayer he said the tashahhud in the same way, except that he put the tashahhud first and then made whatever dua came to him. When he had finished and wanted to say the salam, he said: “Peace be upon the Prophet, and the mercy and blessings of Allah. Peace be upon us and upon the righteous servants of Allah.” Then he said “Peace be upon you” to his right, then he returned the imam’s greeting, and if someone on his left had greeted him he returned his greeting.",
      "নাফি থেকে বর্ণিত, আবদুল্লাহ ইবনে উমর (রা.) এভাবে তাশাহহুদ পড়তেন: “আল্লাহর নামে। সব অভিবাদন আল্লাহর, সালাত আল্লাহর, পবিত্র আমল আল্লাহর। নবীর উপর শান্তি এবং আল্লাহর রহমত ও বরকত। শান্তি আমাদের উপর এবং আল্লাহর নেক বান্দাদের উপর। আমি সাক্ষ্য দিয়েছি, আল্লাহ ছাড়া কোনো উপাস্য নেই; আমি সাক্ষ্য দিয়েছি, মুহাম্মদ আল্লাহর রাসুল।” প্রথম দুই রাকাতে তিনি এটি বলতেন এবং তাশাহহুদ শেষ করে মনে যা আসত সে দোয়া করতেন।\nসালাতের শেষে বসলেও একইভাবে তাশাহহুদ পড়তেন; আগে তাশাহহুদ, তারপর মনে যা আসত সে দোয়া। তাশাহহুদ শেষ করে সালাম দিতে চাইলে বলতেন: “নবীর উপর শান্তি এবং আল্লাহর রহমত ও বরকত। শান্তি আমাদের উপর এবং আল্লাহর নেক বান্দাদের উপর।” তারপর ডানে “আসসালামু আলাইকুম” বলতেন, তারপর ইমামের সালামের জবাব দিতেন, আর বাম পাশের কেউ তাঁকে সালাম দিলে তার জবাব দিতেন।",
    ],
    arabic:
      "عَنْ نَافِعٍ، أَنَّ عَبْدَ اللَّهِ بْنَ عُمَرَ، كَانَ يَتَشَهَّدُ فَيَقُولُ بِاسْمِ اللَّهِ التَّحِيَّاتُ لِلَّهِ الصَّلَوَاتُ لِلَّهِ الزَّاكِيَاتُ لِلَّهِ السَّلَامُ عَلَى النَّبِيِّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ شَهِدْتُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ شَهِدْتُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. يَقُولُ هَذَا فِي الرَّكْعَتَيْنِ الأُولَيَيْنِ وَيَدْعُو إِذَا قَضَى تَشَهُّدَهُ بِمَا بَدَا لَهُ فَإِذَا جَلَسَ فِي آخِرِ صَلَاتِهِ تَشَهَّدَ كَذَلِكَ أَيْضًا إِلَّا أَنَّهُ يُقَدِّمُ التَّشَهُّدَ ثُمَّ يَدْعُو بِمَا بَدَا لَهُ فَإِذَا قَضَى تَشَهُّدَهُ وَأَرَادَ أَنْ يُسَلِّمَ قَالَ السَّلَامُ عَلَى النَّبِيِّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ السَّلَامُ عَلَيْكُمْ عَنْ يَمِينِهِ ثُمَّ يَرُدُّ عَلَى الإِمَامِ فَإِنْ سَلَّمَ عَلَيْهِ أَحَدٌ عَنْ يَسَارِهِ رَدَّ عَلَيْهِ.",
  },
  {
    id: 900046,
    ref: "muslim:1134a",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1134", "মুসলিম ১১৩৪ বর্ণনা করেছেন"],
    title: [
      "Fasting the ninth as well as the tenth",
      "দশমের সঙ্গে নবম দিনেও রোজা",
    ],
    text: [
      "Abu Ghatafan said: I heard Abdullah ibn Abbas say: When the Messenger of Allah ﷺ fasted on the day of Ashura and told people to fast, they said: “Messenger of Allah, it is a day the Jews and Christians honour.” The Messenger of Allah ﷺ said: “Next year, if Allah wills, we will fast on the ninth day.” He said: But the next year did not come before the Messenger of Allah ﷺ had passed away.",
      "আবু গাতাফান বলেন: আমি আবদুল্লাহ ইবনে আব্বাস (রা.)-কে বলতে শুনেছি: রাসুলুল্লাহ ﷺ আশুরার দিন রোজা রাখলেন এবং রাখতে আদেশ দিলেন। তখন সাহাবিরা বললেন: “ইয়া রাসুলাল্লাহ, এটি এমন দিন যাকে ইহুদি ও খ্রিস্টানরা সম্মান করে।” রাসুলুল্লাহ ﷺ বললেন: “ইনশাআল্লাহ আগামী বছর আমরা নবম দিনেও রোজা রাখব।” তিনি বলেন: কিন্তু পরের বছর আসার আগেই রাসুলুল্লাহ ﷺ ইন্তেকাল করেন।",
    ],
    arabic:
      "سَمِعْتُ عَبْدَ اللَّهِ بْنَ عَبَّاسٍ رضي الله عنهما يَقُولُ حِينَ صَامَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَوْمَ عَاشُورَاءَ وَأَمَرَ بِصِيَامِهِ قَالُوا يَا رَسُولَ اللَّهِ إِنَّهُ يَوْمٌ تُعَظِّمُهُ الْيَهُودُ وَالنَّصَارَى. فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «فَإِذَا كَانَ الْعَامُ الْمُقْبِلُ - إِنْ شَاءَ اللَّهُ - صُمْنَا الْيَوْمَ التَّاسِعَ». قَالَ فَلَمْ يَأْتِ الْعَامُ الْمُقْبِلُ حَتَّى تُوُفِّيَ رَسُولُ اللَّهِ صلى الله عليه وسلم.",
  },
  {
    id: 900047,
    ref: "muslim:1141a",
    topics: [522],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1141", "মুসলিম ১১৪১ বর্ণনা করেছেন"],
    title: ["Tashriq: days of eating and drinking", "তাশরিক: পানাহারের দিন"],
    text: [
      "Nubayshah al-Hudhali reported that the Messenger of Allah ﷺ said: “The days of Tashriq are days of eating and drinking.”",
      "নুবায়শা হুযালি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তাশরিকের দিনগুলো পানাহারের দিন।”",
    ],
    arabic:
      "عَنْ نُبَيْشَةَ، الْهُذَلِيِّ قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «أَيَّامُ التَّشْرِيقِ أَيَّامُ أَكْلٍ وَشُرْبٍ».",
    note: [
      "The days of Tashriq are 11, 12 and 13 Dhul-Hijjah.",
      "তাশরিকের দিন হলো যিলহজের ১১, ১২ ও ১৩ তারিখ।",
    ],
  },
  {
    id: 900048,
    ref: "muslim:1162b",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1162", "মুসলিম ১১৬২ বর্ণনা করেছেন"],
    title: [
      "Fasting on Mondays, Arafah and Ashura",
      "সোমবার, আরাফা ও আশুরার রোজা",
    ],
    text: [
      "Abu Qatadah al-Ansari reported that the Messenger of Allah ﷺ was asked about his fasting, and the Messenger of Allah ﷺ became angry. Umar said: “We are pleased with Allah as our Lord, with Islam as our religion, with Muhammad as our Messenger, and with our pledge as a pledge.” Then he was asked about fasting every day. He said: “Such a person has neither fasted nor broken his fast.” He was asked about fasting two days and eating one day. He said: “Who is able to do that?” He was asked about fasting one day and eating two days. He said: “I wish Allah would give us the strength for that.” He was asked about fasting one day and eating one day. He said: “That is the fast of my brother Dawud, peace be upon him.”\nHe was asked about fasting on Monday. He said: “That is the day I was born, and the day I was sent,” or “the day revelation came to me.” He said: “Fasting three days of every month, and one Ramadan after another, is fasting all the time.” He was asked about fasting on the day of Arafah. He said: “It makes up for the past year and the coming one.” He was asked about fasting on the day of Ashura. He said: “It makes up for the past year.”",
      "আবু কাতাদা আনসারি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ-কে তাঁর রোজা সম্পর্কে জিজ্ঞেস করা হলে তিনি রাগ করলেন। উমর (রা.) বললেন: “আমরা রব হিসেবে আল্লাহতে, দ্বীন হিসেবে ইসলামে, রাসুল হিসেবে মুহাম্মদে এবং আমাদের বায়আতে সন্তুষ্ট।” এরপর তাঁকে সারা বছর রোজা রাখা সম্পর্কে জিজ্ঞেস করা হলো। তিনি বললেন: “সে রোজাও রাখেনি, ছাড়েওনি।” দুই দিন রেখে এক দিন ছাড়া সম্পর্কে জিজ্ঞেস করা হলে বললেন: “কে তা পারবে?” এক দিন রেখে দুই দিন ছাড়া সম্পর্কে জিজ্ঞেস করা হলে বললেন: “আল্লাহ যদি আমাদের সে শক্তি দিতেন!” এক দিন রেখে এক দিন ছাড়া সম্পর্কে জিজ্ঞেস করা হলে বললেন: “সেটি আমার ভাই দাউদ (আ.)-এর রোজা।”\nতাঁকে সোমবারের রোজা সম্পর্কে জিজ্ঞেস করা হলো। তিনি বললেন: “এ দিনে আমার জন্ম হয়েছে এবং এ দিনে আমাকে পাঠানো হয়েছে” অথবা “আমার উপর ওহি নাযিল হয়েছে।” তিনি বললেন: “প্রতি মাসে তিন দিন এবং এক রমজানের পর আরেক রমজানের রোজা—এটিই সারা বছরের রোজা।” আরাফার দিনের রোজা সম্পর্কে জিজ্ঞেস করা হলে বললেন: “তা আগের ও পরের বছরের গুনাহ মোচন করে।” আশুরার দিনের রোজা সম্পর্কে জিজ্ঞেস করা হলে বললেন: “তা আগের বছরের গুনাহ মোচন করে।”",
    ],
    arabic:
      "عَنْ أَبِي قَتَادَةَ الأَنْصَارِيِّ، رضي الله عنه أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم سُئِلَ عَنْ صَوْمِهِ قَالَ فَغَضِبَ رَسُولُ اللَّهِ صلى الله عليه وسلم فَقَالَ عُمَرُ رضي الله عنه رَضِينَا بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ رَسُولًا وَبِبَيْعَتِنَا بَيْعَةً. قَالَ فَسُئِلَ عَنْ صِيَامِ الدَّهْرِ فَقَالَ: «لَا صَامَ وَلَا أَفْطَرَ». أَوْ «مَا صَامَ وَمَا أَفْطَرَ». قَالَ فَسُئِلَ عَنْ صَوْمِ يَوْمَيْنِ وَإِفْطَارِ يَوْمٍ قَالَ: «وَمَنْ يُطِيقُ ذَلِكَ». قَالَ وَسُئِلَ عَنْ صَوْمِ يَوْمٍ وَإِفْطَارِ يَوْمَيْنِ قَالَ: «لَيْتَ أَنَّ اللَّهَ قَوَّانَا لِذَلِكَ». قَالَ وَسُئِلَ عَنْ صَوْمِ يَوْمٍ وَإِفْطَارِ يَوْمٍ قَالَ: «ذَاكَ صَوْمُ أَخِي دَاوُدَ عَلَيْهِ السَّلَامُ». قَالَ وَسُئِلَ عَنْ صَوْمِ يَوْمِ الاِثْنَيْنِ قَالَ: «ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ وَيَوْمٌ بُعِثْتُ أَوْ أُنْزِلَ عَلَيَّ فِيهِ». قَالَ فَقَالَ: «صَوْمُ ثَلَاثَةٍ مِنْ كُلِّ شَهْرٍ وَرَمَضَانَ إِلَى رَمَضَانَ صَوْمُ الدَّهْرِ». قَالَ وَسُئِلَ عَنْ صَوْمِ يَوْمِ عَرَفَةَ فَقَالَ: «يُكَفِّرُ السَّنَةَ الْمَاضِيَةَ وَالْبَاقِيَةَ». قَالَ وَسُئِلَ عَنْ صَوْمِ يَوْمِ عَاشُورَاءَ فَقَالَ: «يُكَفِّرُ السَّنَةَ الْمَاضِيَةَ».",
  },
  {
    id: 900049,
    ref: "muslim:1162e",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1162", "মুসলিম ১১৬২ বর্ণনা করেছেন"],
    title: [
      "Why the Prophet ﷺ fasted on Mondays",
      "নবী ﷺ কেন সোমবার রোজা রাখতেন",
    ],
    text: [
      "Abu Qatadah al-Ansari reported that the Messenger of Allah ﷺ was asked about fasting on Monday. He said: “On it I was born, and on it revelation came to me.”",
      "আবু কাতাদা আনসারি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ-কে সোমবারের রোজা সম্পর্কে জিজ্ঞেস করা হলো। তিনি বললেন: “এ দিনে আমার জন্ম হয়েছে এবং এ দিনে আমার উপর ওহি নাযিল হয়েছে।”",
    ],
    arabic:
      "عَنْ أَبِي قَتَادَةَ الأَنْصَارِيِّ، رضي الله عنه أَنَّرَسُولَ اللَّهِ صلى الله عليه وسلم سُئِلَ عَنْ صَوْمِ الاِثْنَيْنِ فَقَالَ: «فِيهِ وُلِدْتُ وَفِيهِ أُنْزِلَ عَلَيَّ».",
  },
  {
    id: 900050,
    ref: "muslim:1164a",
    topics: [524],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1164", "মুসলিম ১১৬৪ বর্ণনা করেছেন"],
    title: ["Six fasts of Shawwal", "শাওয়ালের ছয় রোজা"],
    text: [
      "Abu Ayyub al-Ansari reported that the Messenger of Allah ﷺ said: “Whoever fasts Ramadan and then follows it with six days of Shawwal, it is like fasting all the time.”",
      "আবু আইয়ুব আনসারি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে রমজানের রোজা রাখল, তারপর শাওয়ালের ছয়টি রোজা রাখল, তা সারা বছর রোজা রাখার মতো।”",
    ],
    arabic:
      "عَنْ أَبِي أَيُّوبَ الأَنْصَارِيِّ، رضي الله عنه أَنَّهُ حَدَّثَهُ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ».",
  },
  {
    id: 900051,
    ref: "muslim:234b",
    topics: [441, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 234", "মুসলিম ২৩৪ বর্ণনা করেছেন"],
    title: ["The testimony after wudu", "ওজুর পরের শাহাদাত"],
    text: [
      "Uqbah ibn Amir al-Juhani reported that the Messenger of Allah ﷺ said the same (as in the longer report), but with the words: “Whoever performs wudu and says: I testify that there is no god but Allah alone, without partner, and I testify that Muhammad is His servant and His Messenger.”",
      "উকবা ইবনে আমির জুহানি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ (দীর্ঘ বর্ণনাটির) অনুরূপ বলেছেন, তবে এ শব্দে: “যে ওজু করে বলে: আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই; এবং আমি সাক্ষ্য দিচ্ছি, মুহাম্মদ তাঁর বান্দা ও রাসুল।”",
    ],
    arabic:
      "عَنْ عُقْبَةَ بْنِ عَامِرٍ الْجُهَنِيِّ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم. قَالَ فَذَكَرَ مِثْلَهُ غَيْرَ أَنَّهُ قَالَ: «مَنْ تَوَضَّأَ فَقَالَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ».",
    note: [
      "The longer report says that the eight gates of Paradise are opened for such a person.",
      "দীর্ঘ বর্ণনায় আছে, তার জন্য জান্নাতের আটটি দরজা খুলে দেওয়া হয়।",
    ],
  },
  {
    id: 900052,
    ref: "muslim:2702a",
    topics: [321, 302],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2702", "মুসলিম ২৭০২ বর্ণনা করেছেন"],
    title: [
      "The Prophet ﷺ asked forgiveness every day",
      "নবী ﷺ প্রতিদিন ক্ষমা চাইতেন",
    ],
    text: [
      "Al-Agharr al-Muzani, a companion, reported that the Messenger of Allah ﷺ said: “My heart becomes covered, and I ask Allah’s forgiveness a hundred times a day.”",
      "সাহাবি আগার মুযানি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “আমার অন্তরে আবরণ আসে, আর আমি দিনে একশ বার আল্লাহর কাছে ক্ষমা চাই।”",
    ],
    arabic:
      "عَنِ الأَغَرِّ الْمُزَنِيِّ، - وَكَانَتْ لَهُ صُحْبَةٌ - أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «إِنَّهُ لَيُغَانُ عَلَى قَلْبِي وَإِنِّي لأَسْتَغْفِرُ اللَّهَ فِي الْيَوْمِ مِائَةَ مَرَّةٍ».",
    note: [
      "Scholars explain the covering as a brief pause in his constant remembrance of Allah.",
      "আলেমরা এই আবরণের ব্যাখ্যা করেছেন আল্লাহর নিরবচ্ছিন্ন স্মরণে সামান্য বিরতি হিসেবে।",
    ],
  },
  {
    id: 900053,
    ref: "muslim:705a",
    topics: [134],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 705", "মুসলিম ৭০৫ বর্ণনা করেছেন"],
    title: [
      "Joining prayers without fear or travel",
      "ভয় বা সফর ছাড়া দুই সালাত একত্রে",
    ],
    text: [
      "Ibn Abbas said: The Messenger of Allah ﷺ prayed Dhuhr and Asr together, and Maghrib and Isha together, without fear and without travel.",
      "ইবনে আব্বাস (রা.) বলেন: রাসুলুল্লাহ ﷺ ভয় বা সফর ছাড়াই যোহর ও আসর একত্রে এবং মাগরিব ও ইশা একত্রে পড়েছেন।",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، قَالَ صَلَّى رَسُولُ اللَّهِ صلى الله عليه وسلم الظُّهْرَ وَالْعَصْرَ جَمِيعًا وَالْمَغْرِبَ وَالْعِشَاءَ جَمِيعًا فِي غَيْرِ خَوْفٍ وَلَا سَفَرٍ.",
    note: [
      "Scholars differ on when this is allowed; it is for real need, not a habit.",
      "কখন এটি জায়েয, তা নিয়ে আলেমদের মতভেদ আছে; এটি প্রকৃত প্রয়োজনে, অভ্যাস হিসেবে নয়।",
    ],
  },
  {
    id: 900054,
    ref: "muslim:720",
    topics: [473, 277],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 720", "মুসলিম ৭২০ বর্ণনা করেছেন"],
    title: ["A charity for every joint", "প্রতিটি জোড়ার সদকা"],
    text: [
      "Abu Dharr reported that the Prophet ﷺ said: “Every morning a charity is due for every joint of each of you. Every ‘Glory be to Allah’ is a charity, every ‘Praise be to Allah’ is a charity, every ‘There is no god but Allah’ is a charity, every ‘Allah is the Greatest’ is a charity, encouraging good is a charity and forbidding wrong is a charity. Two rak‘ahs prayed in the forenoon (Duha) are enough for all of that.”",
      "আবু যর (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “প্রতিদিন সকালে তোমাদের প্রত্যেকের প্রতিটি জোড়ার উপর একটি সদকা আছে। প্রতিটি ‘সুবহানাল্লাহ’ সদকা, প্রতিটি ‘আলহামদুলিল্লাহ’ সদকা, প্রতিটি ‘লা ইলাহা ইল্লাল্লাহ’ সদকা, প্রতিটি ‘আল্লাহু আকবার’ সদকা, সৎকাজের আদেশ সদকা, অসৎকাজের নিষেধ সদকা। আর চাশতের (দোহার) দুই রাকাত এ সবকিছুর জন্য যথেষ্ট।”",
    ],
    arabic:
      "عَنْ أَبِي ذَرٍّ، عَنِ النَّبِيِّ صلى الله عليه وسلم أَنَّهُ قَالَ: «يُصْبِحُ عَلَى كُلِّ سُلَامَى مِنْ أَحَدِكُمْ صَدَقَةٌ فَكُلُّ تَسْبِيحَةٍ صَدَقَةٌ وَكُلُّ تَحْمِيدَةٍ صَدَقَةٌ وَكُلُّ تَهْلِيلَةٍ صَدَقَةٌ وَكُلُّ تَكْبِيرَةٍ صَدَقَةٌ وَأَمْرٌ بِالْمَعْرُوفِ صَدَقَةٌ وَنَهْيٌ عَنِ الْمُنْكَرِ صَدَقَةٌ وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى».",
  },
  {
    id: 900055,
    ref: "muslim:881a",
    topics: [472, 473],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 881", "মুসলিম ৮৮১ বর্ণনা করেছেন"],
    title: ["Four rak‘ahs after Jumu‘ah", "জুমার পর চার রাকাত"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When one of you prays the Friday prayer, let him pray four rak‘ahs after it.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ জুমার সালাত পড়লে সে যেন এরপর চার রাকাত পড়ে।”",
    ],
    arabic:
      "عَنْ أَبِيهِ، عَنْ أَبِي، هُرَيْرَةَ قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «إِذَا صَلَّى أَحَدُكُمُ الْجُمُعَةَ فَلْيُصَلِّ بَعْدَهَا أَرْبَعًا».",
  },
  {
    id: 900056,
    ref: "muslim:882a",
    topics: [472, 473],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 882", "মুসলিম ৮৮২ বর্ণনা করেছেন"],
    title: ["Two rak‘ahs at home after Jumu‘ah", "জুমার পর ঘরে দুই রাকাত"],
    text: [
      "Nafi‘ reported that when Abdullah (ibn Umar) had prayed the Friday prayer, he would leave and pray two rak‘ahs in his house. Then he said: “The Messenger of Allah ﷺ used to do that.”",
      "নাফি থেকে বর্ণিত, আবদুল্লাহ (ইবনে উমর রা.) জুমার সালাত পড়ে ফিরে নিজের ঘরে দুই রাকাত পড়তেন। তারপর বলতেন: “রাসুলুল্লাহ ﷺ এমন করতেন।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ، أَنَّهُ كَانَ إِذَا صَلَّى الْجُمُعَةَ انْصَرَفَ فَسَجَدَ سَجْدَتَيْنِ فِي بَيْتِهِ ثُمَّ قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَصْنَعُ ذَلِكَ.",
  },
  {
    id: 900057,
    ref: "muslim:975",
    topics: [498, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 975", "মুসলিম ৯৭৫ বর্ণনা করেছেন"],
    title: ["Greeting the people of the graves", "কবরবাসীদের সালাম"],
    text: [
      "Buraydah said: When they went out to the graveyard, the Messenger of Allah ﷺ used to teach them to say (in one report): “Peace be upon the people of these homes,” (and in another:) “Peace be upon you, people of these homes, believers and Muslims. If Allah wills, we will join you. I ask Allah for wellbeing for us and for you.”",
      "বুরায়দা (রা.) বলেন: তাঁরা কবরস্থানে গেলে রাসুলুল্লাহ ﷺ তাঁদের বলতে শেখাতেন (এক বর্ণনায়): “এই ঘরগুলোর অধিবাসীদের উপর শান্তি,” (আরেক বর্ণনায়): “হে এই ঘরগুলোর মুমিন ও মুসলিম অধিবাসীরা, তোমাদের উপর শান্তি। ইনশাআল্লাহ আমরাও তোমাদের সঙ্গে মিলিত হব। আল্লাহর কাছে আমাদের ও তোমাদের জন্য নিরাপত্তা চাই।”",
    ],
    arabic:
      "عَنْ سُلَيْمَانَ بْنِ بُرَيْدَةَ، عَنْ أَبِيهِ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُعَلِّمُهُمْ إِذَا خَرَجُوا إِلَى الْمَقَابِرِ فَكَانَ قَائِلُهُمْ يَقُولُ - فِي رِوَايَةِ أَبِي بَكْرٍ - السَّلَامُ عَلَى أَهْلِ الدِّيَارِ - وَفِي رِوَايَةِ زُهَيْرٍ - السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ أَسْأَلُ اللَّهَ لَنَا وَلَكُمْ الْعَافِيَةَ.",
  },
  {
    id: 900058,
    ref: "nasai:2357",
    topics: [524],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by An-Nasa’i 2357", "নাসাঈ ২৩৫৭ বর্ণনা করেছেন"],
    title: ["The month people overlook", "যে মাস মানুষ ভুলে থাকে"],
    text: [
      "Usamah ibn Zayd said: I said: “Messenger of Allah, I do not see you fast in any month as you fast in Sha‘ban.” He said: “That is a month people overlook, between Rajab and Ramadan. It is a month in which deeds are raised to the Lord of the worlds, and I love my deeds to be raised while I am fasting.”",
      "উসামা ইবনে যায়েদ (রা.) বলেন: আমি বললাম: “ইয়া রাসুলাল্লাহ, শাবানে আপনাকে যত রোজা রাখতে দেখি, অন্য কোনো মাসে তা দেখি না।” তিনি বললেন: “রজব ও রমজানের মাঝের এই মাসটি মানুষ ভুলে থাকে। এ মাসে আমলগুলো বিশ্বজগতের রবের কাছে তোলা হয়; আমি ভালোবাসি, আমার আমল তোলার সময় আমি যেন রোজাদার থাকি।”",
    ],
    arabic:
      "حَدَّثَنِي أُسَامَةُ بْنُ زَيْدٍ، قَالَ قُلْتُ يَا رَسُولَ اللَّهِ لَمْ أَرَكَ تَصُومُ شَهْرًا مِنَ الشُّهُورِ مَا تَصُومُ مِنْ شَعْبَانَ. قَالَ: «ذَلِكَ شَهْرٌ يَغْفُلُ النَّاسُ عَنْهُ بَيْنَ رَجَبٍ وَرَمَضَانَ وَهُوَ شَهْرٌ تُرْفَعُ فِيهِ الأَعْمَالُ إِلَى رَبِّ الْعَالَمِينَ فَأُحِبُّ أَنْ يُرْفَعَ عَمَلِي وَأَنَا صَائِمٌ».",
  },
  {
    id: 900059,
    ref: "tirmidhi:243",
    topics: [465],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 243", "তিরমিযী ২৪৩ বর্ণনা করেছেন"],
    title: ["The opening words of the prayer", "সালাত শুরুর দোয়া (সানা)"],
    text: [
      "Aishah said: When the Prophet ﷺ began the prayer, he would say: “Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, and there is no god but You.”",
      "আয়েশা (রা.) বলেন: নবী ﷺ সালাত শুরু করলে বলতেন: “হে আল্লাহ, আপনি পবিত্র ও প্রশংসিত। আপনার নাম বরকতময়, আপনার মর্যাদা সুউচ্চ এবং আপনি ছাড়া কোনো উপাস্য নেই।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا افْتَتَحَ الصَّلَاةَ قَالَ: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ».",
    note: [
      "At-Tirmidhi noted a weak narrator in this chain. The same words are reported by other routes, and Umar used them.",
      "তিরমিযি এই সনদের একজন বর্ণনাকারীকে দুর্বল বলেছেন। একই কথা অন্য সূত্রেও এসেছে এবং উমর (রা.) এটি পড়তেন।",
    ],
  },
  {
    id: 900060,
    ref: "tirmidhi:3585",
    topics: [302, 309],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 3585", "তিরমিযী ৩৫৮৫ বর্ণনা করেছেন"],
    title: [
      "The best dua is that of the day of Arafah",
      "শ্রেষ্ঠ দোয়া আরাফার দিনের দোয়া",
    ],
    text: [
      "Amr ibn Shu‘ayb reported from his father, from his grandfather, that the Prophet ﷺ said: “The best dua is the dua of the day of Arafah, and the best that I and the prophets before me have said is: There is no god but Allah alone, without partner. His is the dominion, His is the praise, and He has power over everything.”",
      "আমর ইবনে শুআইব তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: “শ্রেষ্ঠ দোয়া আরাফার দিনের দোয়া। আর আমি ও আমার আগের নবীরা যা বলেছি তার মধ্যে শ্রেষ্ঠ হলো: আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই; রাজত্ব তাঁর, প্রশংসা তাঁর এবং তিনি সবকিছুর উপর ক্ষমতাবান।”",
    ],
    arabic:
      "عَنْ عَمْرِو بْنِ شُعَيْبٍ، عَنْ أَبِيهِ، عَنْ جَدِّهِ، أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ: «خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ وَخَيْرُ مَا قُلْتُ أَنَا وَالنَّبِيُّونَ مِنْ قَبْلِي لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ».",
  },
  {
    id: 900061,
    ref: "muslim:2042",
    topics: [290, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2042", "মুসলিম ২০৪২ বর্ণনা করেছেন"],
    title: [
      "A dua for those who gave you food",
      "যারা খাইয়েছে তাদের জন্য দোয়া",
    ],
    text: [
      "Abdullah ibn Busr said: The Messenger of Allah ﷺ stayed with my father. We brought him food and a dish of dates and butter, and he ate from it. Then dates were brought to him; he ate them and put the stones between his two fingers, joining the index and middle fingers. (Shu‘bah said: I think that is in the report, if Allah wills: putting the stones between the two fingers.) Then a drink was brought; he drank and passed it to the one on his right. My father, holding the reins of his mount, said: “Pray to Allah for us.” He said: “O Allah, bless them in what You have provided for them, forgive them and have mercy on them.”",
      "আবদুল্লাহ ইবনে বুসর (রা.) বলেন: রাসুলুল্লাহ ﷺ আমার পিতার মেহমান হলেন। আমরা তাঁকে খাবার ও খেজুর-মাখনের একটি পদ দিলাম, তিনি তা থেকে খেলেন। তারপর খেজুর আনা হলে তিনি খেতে লাগলেন এবং তর্জনী ও মধ্যমা মিলিয়ে দুই আঙুলের মাঝে বিচি রাখলেন। (শুবা বলেন: আমার ধারণা, ইনশাআল্লাহ দুই আঙুলের মাঝে বিচি রাখার কথা এতে আছে।) তারপর পানীয় আনা হলে তিনি পান করে ডান পাশের জনকে দিলেন। আমার পিতা তাঁর বাহনের লাগাম ধরে বললেন: “আমাদের জন্য আল্লাহর কাছে দোয়া করুন।” তিনি বললেন: “হে আল্লাহ, আপনি তাদের যে রিজিক দিয়েছেন তাতে বরকত দিন, তাদের ক্ষমা করুন এবং তাদের উপর দয়া করুন।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ بُسْرٍ، قَالَ نَزَلَ رَسُولُ اللَّهِ صلى الله عليه وسلم عَلَى أَبِي - قَالَ - فَقَرَّبْنَا إِلَيْهِ طَعَامًا وَوَطْبَةً فَأَكَلَ مِنْهَا ثُمَّ أُتِيَ بِتَمْرٍ فَكَانَ يَأْكُلُهُ وَيُلْقِي النَّوَى بَيْنَ إِصْبَعَيْهِ وَيَجْمَعُ السَّبَّابَةَ وَالْوُسْطَى - قَالَ شُعْبَةُ هُوَ ظَنِّي وَهُوَ فِيهِ إِنْ شَاءَ اللَّهُ إِلْقَاءُ النَّوَى بَيْنَ الإِصْبَعَيْنِ - ثُمَّ أُتِيَ بِشَرَابٍ فَشَرِبَهُ ثُمَّ نَاوَلَهُ الَّذِي عَنْ يَمِينِهِ - قَالَ - فَقَالَ أَبِي وَأَخَذَ بِلِجَامِ دَابَّتِهِ ادْعُ اللَّهَ لَنَا فَقَالَ: «اللَّهُمَّ بَارِكْ لَهُمْ فِي مَا رَزَقْتَهُمْ وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ».",
  },
  {
    id: 900062,
    ref: "tirmidhi:3432",
    topics: [308],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 3432", "তিরমিযী ৩৪৩২ বর্ণনা করেছেন"],
    title: ["When you see someone being tested", "কাউকে বিপদগ্রস্ত দেখলে"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Whoever sees someone afflicted and says: Praise be to Allah, who has spared me what He has tested you with and has greatly favoured me over many of those He created, that affliction will not strike him.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে কোনো বিপদগ্রস্তকে দেখে বলে: সব প্রশংসা আল্লাহর, যিনি তোমাকে যা দিয়ে পরীক্ষা করেছেন তা থেকে আমাকে নিরাপদ রেখেছেন এবং তাঁর অনেক সৃষ্টির উপর আমাকে অনুগ্রহ দিয়েছেন—সেই বিপদ তাকে স্পর্শ করবে না।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «مَنْ رَأَى مُبْتَلًى فَقَالَ الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا لَمْ يُصِبْهُ ذَلِكَ الْبَلَاءُ».",
    note: [
      "Say it quietly, so the person is not hurt by it.",
      "নিচু স্বরে বলুন, যেন সেই ব্যক্তি কষ্ট না পান।",
    ],
  },
  {
    id: 900063,
    ref: "tirmidhi:3433",
    topics: [308, 287],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3433", "তিরমিযী ৩৪৩৩ বর্ণনা করেছেন"],
    title: ["Words before leaving a gathering", "মজলিস থেকে ওঠার আগের কথা"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Whoever sits in a gathering with much idle talk and says before he gets up from it: Glory and praise be to You, O Allah. I testify that there is no god but You. I ask Your forgiveness and turn to You in repentance, he is forgiven what happened in that gathering.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে এমন মজলিসে বসল যেখানে অনেক অনর্থক কথা হলো, তারপর সেখান থেকে ওঠার আগে বলল: হে আল্লাহ, আপনি পবিত্র ও প্রশংসিত। আমি সাক্ষ্য দিচ্ছি, আপনি ছাড়া কোনো উপাস্য নেই। আমি আপনার কাছে ক্ষমা চাই ও তাওবা করি—তার ওই মজলিসের ভুল ক্ষমা করা হয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «مَنْ جَلَسَ فِي مَجْلِسٍ فَكَثُرَ فِيهِ لَغَطُهُ فَقَالَ قَبْلَ أَنْ يَقُومَ مِنْ مَجْلِسِهِ ذَلِكَ سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ. إِلَّا غُفِرَ لَهُ مَا كَانَ فِي مَجْلِسِهِ ذَلِكَ».",
  },
  {
    id: 900064,
    ref: "tirmidhi:2035",
    topics: [267, 308],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 2035", "তিরমিযী ২০৩৫ বর্ণনা করেছেন"],
    title: [
      "Thanking someone in the best way",
      "সবচেয়ে সুন্দরভাবে ধন্যবাদ জানানো",
    ],
    text: [
      "Usamah ibn Zayd reported that the Messenger of Allah ﷺ said: “Whoever is done a favour and says to the one who did it: May Allah reward you with good, has given the fullest praise.”",
      "উসামা ইবনে যায়েদ (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যার প্রতি কেউ ভালো কাজ করল এবং সে তাকে বলল: জাযাকাল্লাহু খাইরান—আল্লাহ তোমাকে উত্তম প্রতিদান দিন—সে পরিপূর্ণ প্রশংসা করল।”",
    ],
    arabic:
      "عَنْ أُسَامَةَ بْنِ زَيْدٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «مَنْ صُنِعَ إِلَيْهِ مَعْرُوفٌ فَقَالَ لِفَاعِلِهِ جَزَاكَ اللَّهُ خَيْرًا فَقَدْ أَبْلَغَ فِي الثَّنَاءِ».",
  },
  {
    id: 900065,
    ref: "ibnmajah:2825",
    topics: [292, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 2825", "ইবনে মাজাহ ২৮২৫ বর্ণনা করেছেন"],
    title: [
      "What a traveller says to those who stay",
      "যাঁরা থেকে যাচ্ছেন তাঁদের জন্য মুসাফিরের দোয়া",
    ],
    text: [
      "Abu Hurayrah said: The Messenger of Allah ﷺ bade me farewell and said: “I leave you in the care of Allah, whose trusts are never lost.”",
      "আবু হুরায়রা (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে বিদায় জানিয়ে বললেন: “তোমাকে আল্লাহর হেফাজতে রেখে যাচ্ছি, যাঁর কাছে রাখা আমানত কখনো নষ্ট হয় না।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ وَدَّعَنِي رَسُولُ اللَّهِ صلى الله عليه وسلم فَقَالَ: «أَسْتَوْدِعُكَ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ».",
  },
  {
    id: 900066,
    ref: "bukhari:1154",
    topics: [484, 293, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1154", "বুখারী ১১৫৪ বর্ণনা করেছেন"],
    title: ["If you wake during the night", "রাতে ঘুম ভেঙে গেলে"],
    text: [
      "Ubadah ibn as-Samit reported that the Prophet ﷺ said: “Whoever wakes at night and says: There is no god but Allah alone, without partner. His is the dominion, His is the praise, and He has power over everything. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no strength and no power except through Allah; and then says: O Allah, forgive me, or makes a dua, he is answered. If he performs wudu and prays, his prayer is accepted.”",
      "উবাদা ইবনুস সামিত (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “যে রাতে জেগে উঠে বলে: আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই; রাজত্ব তাঁর, প্রশংসা তাঁর এবং তিনি সবকিছুর উপর ক্ষমতাবান। সব প্রশংসা আল্লাহর, আল্লাহ পবিত্র, আল্লাহ ছাড়া কোনো উপাস্য নেই, আল্লাহ সবচেয়ে বড় এবং আল্লাহ ছাড়া কোনো শক্তি ও সামর্থ্য নেই; তারপর বলে: হে আল্লাহ, আমাকে ক্ষমা করুন, অথবা দোয়া করে—তার দোয়া কবুল হয়। আর ওজু করে সালাত পড়লে তার সালাত কবুল হয়।”",
    ],
    arabic:
      "حَدَّثَنِي عُبَادَةُ بْنُ الصَّامِتِ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «مَنْ تَعَارَّ مِنَ اللَّيْلِ فَقَالَ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. ثُمَّ قَالَ اللَّهُمَّ اغْفِرْ لِي. أَوْ دَعَا اسْتُجِيبَ، فَإِنْ تَوَضَّأَ وَصَلَّى قُبِلَتْ صَلَاتُهُ».",
  },
  {
    id: 900067,
    ref: "bukhari:247",
    topics: [293, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 247", "বুখারী ২৪৭ বর্ণনা করেছেন"],
    title: ["The last words before sleep", "ঘুমের আগের শেষ কথা"],
    text: [
      "Al-Bara ibn Azib said: The Prophet ﷺ said: “When you go to your bed, perform wudu as you do for prayer, then lie down on your right side and say: O Allah, I have submitted my face to You, entrusted my affairs to You and relied on You for support, in hope and in fear of You. There is no refuge and no escape from You except to You. O Allah, I believe in Your Book which You have sent down and in Your Prophet whom You have sent. If you die that night, you die on the natural faith. Make these the last words you say.” I repeated them to the Prophet ﷺ, and when I reached “O Allah, I believe in Your Book which You have sent down,” I said: “and Your Messenger.” He said: “No: and Your Prophet whom You have sent.”",
      "বারা ইবনে আযিব (রা.) বলেন: নবী ﷺ বললেন: “বিছানায় যাওয়ার সময় সালাতের ওজুর মতো ওজু করো, তারপর ডান কাতে শুয়ে বলো: হে আল্লাহ, আমি আমার চেহারা আপনার কাছে সমর্পণ করলাম, আমার বিষয় আপনার হাতে সঁপে দিলাম এবং আপনার উপর নির্ভর করলাম—আপনার প্রতি আশা ও ভয় নিয়ে। আপনার কাছ থেকে বাঁচার আশ্রয় শুধু আপনারই কাছে। হে আল্লাহ, আপনি যে কিতাব নাযিল করেছেন এবং যে নবীকে পাঠিয়েছেন, তাতে আমি ঈমান এনেছি। সেই রাতে মারা গেলে তুমি ফিতরাতের (স্বভাবধর্মের) উপর মারা যাবে। এগুলোই যেন তোমার শেষ কথা হয়।” আমি নবী ﷺ-কে কথাগুলো আবার শোনালাম। “হে আল্লাহ, আপনি যে কিতাব নাযিল করেছেন তাতে ঈমান এনেছি” পর্যন্ত এসে বললাম: “এবং আপনার রাসুলের উপর।” তিনি বললেন: “না, বরং: এবং আপনার সেই নবীর উপর, যাঁকে আপনি পাঠিয়েছেন।”",
    ],
    arabic:
      "عَنِ الْبَرَاءِ بْنِ عَازِبٍ، قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم «إِذَا أَتَيْتَ مَضْجَعَكَ فَتَوَضَّأْ وُضُوءَكَ لِلصَّلَاةِ، ثُمَّ اضْطَجِعْ عَلَى شِقِّكَ الأَيْمَنِ، ثُمَّ قُلِ اللَّهُمَّ أَسْلَمْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، اللَّهُمَّ آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ. فَإِنْ مُتَّ مِنْ لَيْلَتِكَ فَأَنْتَ عَلَى الْفِطْرَةِ، وَاجْعَلْهُنَّ آخِرَ مَا تَتَكَلَّمُ بِهِ». قَالَ فَرَدَّدْتُهَا عَلَى النَّبِيِّ صلى الله عليه وسلم فَلَمَّا بَلَغْتُ «اللَّهُمَّ آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ». قُلْتُ وَرَسُولِكَ. قَالَ: «لَا، وَنَبِيِّكَ الَّذِي أَرْسَلْتَ».",
  },
  {
    id: 900068,
    ref: "ibnmajah:925",
    topics: [465, 313],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Ibn Majah 925", "ইবনে মাজাহ ৯২৫ বর্ণনা করেছেন"],
    title: ["A dua after the Fajr prayer", "ফজরের সালাতের পরের দোয়া"],
    text: [
      "Umm Salamah reported that when the Prophet ﷺ prayed Fajr and said the salam, he would say: “O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.”",
      "উম্মে সালামা (রা.) থেকে বর্ণিত, নবী ﷺ ফজরের সালাতে সালাম ফেরানোর পর বলতেন: “হে আল্লাহ, আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র রিজিক এবং কবুল হওয়া আমল চাই।”",
    ],
    arabic:
      "عَنْ أُمِّ سَلَمَةَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يَقُولُ إِذَا صَلَّى الصُّبْحَ حِينَ يُسَلِّمُ «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».",
  },
  {
    id: 900069,
    ref: "muslim:2716a",
    topics: [313],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2716", "মুসলিম ২৭১৬ বর্ণনা করেছেন"],
    title: ["Refuge from what I have done", "নিজের কাজের অনিষ্ট থেকে আশ্রয়"],
    text: [
      "Farwah ibn Nawfal said: I asked Aishah what the Messenger of Allah ﷺ used to pray to Allah with. She said: He used to say: “O Allah, I seek refuge in You from the evil of what I have done and from the evil of what I have not done.”",
      "ফারওয়া ইবনে নাওফাল বলেন: রাসুলুল্লাহ ﷺ আল্লাহর কাছে কী দোয়া করতেন, আমি আয়েশা (রা.)-কে জিজ্ঞেস করলাম। তিনি বললেন: তিনি বলতেন: “হে আল্লাহ, আমি যা করেছি তার অনিষ্ট এবং যা করিনি তার অনিষ্ট থেকে আপনার কাছে আশ্রয় চাই।”",
    ],
    arabic:
      "سَأَلْتُ عَائِشَةَ عَمَّا كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَدْعُو بِهِ اللَّهَ قَالَتْ كَانَ يَقُولُ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ».",
  },
  {
    id: 900070,
    ref: "abudawud:1554",
    topics: [313],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Abu Dawud 1554", "আবু দাউদ ১৫৫৪ বর্ণনা করেছেন"],
    title: ["Refuge from serious illness", "কঠিন রোগ থেকে আশ্রয়"],
    text: [
      "Anas reported that the Prophet ﷺ used to say: “O Allah, I seek refuge in You from leprosy that whitens the skin, from insanity, from leprosy that wastes the limbs, and from evil diseases.”",
      "আনাস (রা.) থেকে বর্ণিত, নবী ﷺ বলতেন: “হে আল্লাহ, আমি আপনার কাছে শ্বেতরোগ, উন্মাদনা, কুষ্ঠ এবং সব খারাপ রোগ থেকে আশ্রয় চাই।”",
    ],
    arabic:
      "عَنْ أَنَسٍ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يَقُولُ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الأَسْقَامِ».",
  },
  {
    id: 900071,
    ref: "abudawud:1544",
    topics: [313],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1544", "আবু দাউদ ১৫৪৪ বর্ণনা করেছেন"],
    title: [
      "Refuge from poverty and injustice",
      "দারিদ্র্য ও জুলুম থেকে আশ্রয়",
    ],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ used to say: “O Allah, I seek refuge in You from poverty, scarcity and humiliation, and I seek refuge in You from wronging others or being wronged.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলতেন: “হে আল্লাহ, আমি আপনার কাছে দারিদ্র্য, স্বল্পতা ও লাঞ্ছনা থেকে আশ্রয় চাই; আর আশ্রয় চাই কারও উপর জুলুম করা বা জুলুমের শিকার হওয়া থেকে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يَقُولُ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ وَالْقِلَّةِ وَالذِّلَّةِ وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ».",
  },
  {
    id: 900072,
    ref: "tirmidhi:3524",
    topics: [307, 313],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3524", "তিরমিযী ৩৫২৪ বর্ণনা করেছেন"],
    title: [
      "When something troubled the Prophet ﷺ",
      "কোনো বিষয় নবী ﷺ-কে কষ্ট দিলে",
    ],
    text: [
      "Anas ibn Malik said: When something troubled the Prophet ﷺ, he would say: “O Ever-Living, O Sustainer of all, by Your mercy I ask for help.” With the same chain, the Messenger of Allah ﷺ said: “Keep saying: O Possessor of Majesty and Honour.”",
      "আনাস ইবনে মালিক (রা.) বলেন: কোনো বিষয় নবী ﷺ-কে কষ্ট দিলে তিনি বলতেন: “হে চিরঞ্জীব, হে সবকিছুর ধারক, আপনার রহমতের উসিলায় সাহায্য চাই।” একই সনদে রাসুলুল্লাহ ﷺ বলেছেন: “তোমরা ‘ইয়া যাল জালালি ওয়াল ইকরাম’ বলতে থাকো।”",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا كَرَبَهُ أَمْرٌ قَالَ: «يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ». وَبِإِسْنَادِهِ قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «أَلِظُّوا بِيَا ذَا الْجَلَالِ وَالإِكْرَامِ».",
  },
  {
    id: 900073,
    ref: "abudawud:5090",
    topics: [307, 301],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Abu Dawud 5090", "আবু দাউদ ৫০৯০ বর্ণনা করেছেন"],
    title: ["The dua of one in distress", "দুর্দশাগ্রস্ত মানুষের দোয়া"],
    text: [
      "Abd ar-Rahman ibn Abi Bakrah said to his father: “Father, I hear you pray every morning: O Allah, give me health in my body. O Allah, give me health in my hearing. O Allah, give me health in my sight. There is no god but You. You repeat it three times in the morning and three times in the evening.” He said: “I heard the Messenger of Allah ﷺ pray with these words, and I love to follow his sunnah.” Another narrator added: “and you say: O Allah, I seek refuge in You from disbelief and poverty. O Allah, I seek refuge in You from the punishment of the grave. There is no god but You. You repeat it three times in the morning and three times in the evening, praying with these words.” “I love to follow his sunnah.” He said: The Messenger of Allah ﷺ said: “The words of one in distress are: O Allah, it is Your mercy I hope for, so do not leave me to myself for the blink of an eye. Set right all my affairs. There is no god but You.” Some narrators have more than others.",
      "আবদুর রহমান ইবনে আবি বাকরা তাঁর পিতাকে বললেন: “বাবা, আমি শুনি আপনি প্রতিদিন সকালে দোয়া করেন: হে আল্লাহ, আমার দেহে সুস্থতা দিন। হে আল্লাহ, আমার শ্রবণে সুস্থতা দিন। হে আল্লাহ, আমার দৃষ্টিতে সুস্থতা দিন। আপনি ছাড়া কোনো উপাস্য নেই। আপনি সকালে তিনবার ও সন্ধ্যায় তিনবার এটি বলেন।” তিনি বললেন: “আমি রাসুলুল্লাহ ﷺ-কে এ কথাগুলো দিয়ে দোয়া করতে শুনেছি, আর তাঁর সুন্নাহ অনুসরণ করতে ভালোবাসি।” আরেক বর্ণনাকারী যোগ করেন: “আর আপনি বলেন: হে আল্লাহ, কুফর ও দারিদ্র্য থেকে আশ্রয় চাই। হে আল্লাহ, কবরের আযাব থেকে আশ্রয় চাই। আপনি ছাড়া কোনো উপাস্য নেই। সকালে তিনবার ও সন্ধ্যায় তিনবার এগুলো দিয়ে দোয়া করেন।” “আমি তাঁর সুন্নাহ অনুসরণ করতে ভালোবাসি।” তিনি বলেন, রাসুলুল্লাহ ﷺ বলেছেন: “দুর্দশাগ্রস্তের দোয়া হলো: হে আল্লাহ, আপনার রহমতেরই আশা করি; তাই চোখের পলকের জন্যও আমাকে আমার নিজের উপর ছেড়ে দেবেন না। আমার সব বিষয় ঠিক করে দিন। আপনি ছাড়া কোনো উপাস্য নেই।” বর্ণনাকারীদের কেউ কেউ অন্যদের চেয়ে কিছু বেশি বলেছেন।",
    ],
    arabic:
      "أَنَّهُ قَالَ لأَبِيهِ يَا أَبَةِ إِنِّي أَسْمَعُكَ تَدْعُو كُلَّ غَدَاةٍ اللَّهُمَّ عَافِنِي فِي بَدَنِي اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي لَا إِلَهَ إِلَّا أَنْتَ تُعِيدُهَا ثَلَاثًا حِينَ تُصْبِحُ وَثَلَاثًا حِينَ تُمْسِي. فَقَالَ إِنِّي سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَدْعُو بِهِنَّ فَأَنَا أُحِبُّ أَنْ أَسْتَنَّ بِسُنَّتِهِ. قَالَ عَبَّاسٌ فِيهِ وَتَقُولُ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ لَا إِلَهَ إِلَّا أَنْتَ تُعِيدُهَا ثَلَاثًا حِينَ تُصْبِحُ وَثَلَاثًا حِينَ تُمْسِي فَتَدْعُو بِهِنَّ فَأُحِبُّ أَنْ أَسْتَنَّ بِسُنَّتِهِ قَالَ وَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «دَعَوَاتُ الْمَكْرُوبِ اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ وَأَصْلِحْ لِي شَأْنِي كُلَّهُ لَا إِلَهَ إِلَّا أَنْتَ». وَبَعْضُهُمْ يَزِيدُ عَلَى صَاحِبِهِ.",
  },
  {
    id: 900074,
    ref: "abudawud:1525",
    topics: [307, 313],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1525", "আবু দাউদ ১৫২৫ বর্ণনা করেছেন"],
    title: ["Words to say in distress", "কষ্টের সময়ের কথা"],
    text: [
      "Asma bint Umays said: The Messenger of Allah ﷺ said to me: “Shall I not teach you words to say in distress? Allah, Allah is my Lord; I do not associate anything with Him.”",
      "আসমা বিনতে উমাইস (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে বললেন: “তোমাকে কি এমন কিছু কথা শেখাব না, যা কষ্টের সময় বলবে? আল্লাহ, আল্লাহই আমার রব; তাঁর সঙ্গে কোনো কিছুকে শরিক করি না।”",
    ],
    arabic:
      "عَنْ أَسْمَاءَ بِنْتِ عُمَيْسٍ، قَالَتْ قَالَ لِي رَسُولُ اللَّهِ صلى الله عليه وسلم «أَلَا أُعَلِّمُكِ كَلِمَاتٍ تَقُولِينَهُنَّ عِنْدَ الْكَرْبِ أَوْ فِي الْكَرْبِ اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا».",
  },
  {
    id: 900075,
    ref: "bukhari:141",
    topics: [191, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 141", "বুখারী ১৪১ বর্ণনা করেছেন"],
    title: [
      "Before husband and wife come together",
      "স্বামী-স্ত্রী মিলনের আগে",
    ],
    text: [
      "Ibn Abbas reported that the Prophet ﷺ said: “If one of you, when he comes to his wife, says: In the name of Allah. O Allah, keep Satan away from us and keep Satan away from what You grant us, and a child is decreed for them, it will not harm the child.”",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “তোমাদের কেউ স্ত্রীর কাছে আসার সময় যদি বলে: আল্লাহর নামে। হে আল্লাহ, শয়তানকে আমাদের থেকে দূরে রাখুন এবং আমাদের যা দান করবেন তা থেকেও শয়তানকে দূরে রাখুন—আর তাদের জন্য সন্তান নির্ধারিত হয়, তবে শয়তান তার ক্ষতি করবে না।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، يَبْلُغُ بِهِ النَّبِيَّ صلى الله عليه وسلم قَالَ: «لَوْ أَنَّ أَحَدَكُمْ إِذَا أَتَى أَهْلَهُ قَالَ بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا. فَقُضِيَ بَيْنَهُمَا وَلَدٌ، لَمْ يَضُرَّهُ».",
  },
  {
    id: 900076,
    ref: "bukhari:1549",
    topics: [138],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1549", "বুখারী ১৫৪৯ বর্ণনা করেছেন"],
    title: ["The talbiyah of the Prophet ﷺ", "নবী ﷺ-এর তালবিয়া"],
    text: [
      "Abdullah ibn Umar reported that the talbiyah of the Messenger of Allah ﷺ was: “Here I am, O Allah, here I am. Here I am, You have no partner, here I am. All praise, blessings and dominion are Yours. You have no partner.”",
      "আবদুল্লাহ ইবনে উমর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ-এর তালবিয়া ছিল: “আমি হাজির, হে আল্লাহ, আমি হাজির। আমি হাজির, আপনার কোনো শরিক নেই, আমি হাজির। নিশ্চয়ই সব প্রশংসা, নিয়ামত ও রাজত্ব আপনার। আপনার কোনো শরিক নেই।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما أَنَّ تَلْبِيَةَ، رَسُولِ اللَّهِ صلى الله عليه وسلم لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.",
  },
  {
    id: 900077,
    ref: "tirmidhi:580",
    topics: [468],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 580", "তিরমিযী ৫৮০ বর্ণনা করেছেন"],
    title: ["In the prostration of recitation", "তিলাওয়াতের সিজদায়"],
    text: [
      "Aishah said: When prostrating for the Qur’an at night, the Messenger of Allah ﷺ used to say: “My face has prostrated to the One who created it and opened its hearing and its sight by His strength and His power.”",
      "আয়েশা (রা.) বলেন: রাতে তিলাওয়াতের সিজদায় রাসুলুল্লাহ ﷺ বলতেন: “আমার চেহারা তাঁর জন্য সিজদা করেছে, যিনি একে সৃষ্টি করেছেন এবং নিজ শক্তি ও ক্ষমতায় এর শ্রবণ ও দৃষ্টি খুলে দিয়েছেন।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَقُولُ فِي سُجُودِ الْقُرْآنِ بِاللَّيْلِ «سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ».",
  },
  {
    id: 900078,
    ref: "nasai:1699",
    topics: [465, 484],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by An-Nasa’i 1699", "নাসাঈ ১৬৯৯ বর্ণনা করেছেন"],
    title: ["After the Witr prayer", "বিতরের সালাতের পর"],
    text: [
      "Ubayy ibn Ka‘b reported that the Messenger of Allah ﷺ used to pray Witr with three rak‘ahs. In the first he recited “Glorify the name of your Lord, the Most High,” in the second “Say: O disbelievers,” and in the third “Say: He is Allah, One,” and he made the Qunut before the ruku. When he finished he would say: “Glory be to the King, the Most Holy,” three times, drawing out the last.",
      "উবাই ইবনে কাব (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ তিন রাকাত বিতর পড়তেন। প্রথম রাকাতে সূরা আলা, দ্বিতীয় রাকাতে সূরা কাফিরুন এবং তৃতীয় রাকাতে সূরা ইখলাস পড়তেন, আর রুকুর আগে কুনুত পড়তেন। শেষ করার পর তিনবার বলতেন: “সুবহানাল মালিকিল কুদ্দুস—মহাপবিত্র বাদশাহ পবিত্র,” এবং শেষবার দীর্ঘ করতেন।",
    ],
    arabic:
      "عَنْ أُبَيِّ بْنِ كَعْبٍ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ يُوتِرُ بِثَلَاثِ رَكَعَاتٍ كَانَ يَقْرَأُ فِي الأُولَى بِـ {سَبِّحِ اسْمَ رَبِّكَ الأَعْلَى} وَفِي الثَّانِيَةِ بِـ {قُلْ يَا أَيُّهَا الْكَافِرُونَ} وَفِي الثَّالِثَةِ بِـ {قُلْ هُوَ اللَّهُ أَحَدٌ} وَيَقْنُتُ قَبْلَ الرُّكُوعِ فَإِذَا فَرَغَ قَالَ عِنْدَ فَرَاغِهِ «سُبْحَانَ الْمَلِكِ الْقُدُّوسِ». ثَلَاثَ مَرَّاتٍ يُطِيلُ فِي آخِرِهِنَّ.",
  },
  {
    id: 900079,
    ref: "ibnmajah:251",
    topics: [313, 284],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Ibn Majah 251", "ইবনে মাজাহ ২৫১ বর্ণনা করেছেন"],
    title: ["Teach me what benefits me", "যা উপকার করে তা শেখান"],
    text: [
      "Abu Hurayrah said: The Messenger of Allah ﷺ used to say: “O Allah, benefit me by what You have taught me, teach me what will benefit me and increase me in knowledge. Praise be to Allah in every state.”",
      "আবু হুরায়রা (রা.) বলেন: রাসুলুল্লাহ ﷺ বলতেন: “হে আল্লাহ, আমাকে যা শিখিয়েছেন তা দিয়ে উপকার দিন, যা আমার উপকার করবে তা শেখান এবং আমার জ্ঞান বাড়িয়ে দিন। সর্বাবস্থায় সব প্রশংসা আল্লাহর।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَقُولُ: «اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي وَعَلِّمْنِي مَا يَنْفَعُنِي وَزِدْنِي عِلْمًا وَالْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ».",
  },
  {
    id: 900080,
    ref: "tirmidhi:3502",
    topics: [313],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 3502", "তিরমিযী ৩৫০২ বর্ণনা করেছেন"],
    title: [
      "The dua the Prophet ﷺ made for his companions",
      "সাহাবিদের জন্য নবী ﷺ-এর দোয়া",
    ],
    text: [
      "Ibn Umar said: The Messenger of Allah ﷺ rarely got up from a gathering without making this dua for his companions: “O Allah, grant us such awe of You as will stand between us and disobeying You, such obedience to You as will bring us to Your Paradise, and such certainty as will make the hardships of this world light for us. Let us enjoy our hearing, our sight and our strength as long as You keep us alive, and make them last as long as we do. Let our retaliation be against those who wronged us, and help us against those who oppose us. Do not let our hardship be in our religion. Do not make this world our greatest concern or the limit of our knowledge, and do not give power over us to those who show us no mercy.”",
      "ইবনে উমর (রা.) বলেন: সাহাবিদের জন্য এই দোয়া না করে রাসুলুল্লাহ ﷺ খুব কমই কোনো মজলিস থেকে উঠতেন: “হে আল্লাহ, আমাদের আপনার এমন ভয় দিন, যা আমাদের ও আপনার অবাধ্যতার মাঝে বাধা হয়; এমন আনুগত্য দিন, যা আমাদের আপনার জান্নাতে পৌঁছায়; এমন দৃঢ় বিশ্বাস দিন, যা দুনিয়ার বিপদ আমাদের জন্য সহজ করে। যত দিন বাঁচিয়ে রাখেন, আমাদের শ্রবণ, দৃষ্টি ও শক্তি থেকে উপকৃত হতে দিন এবং এগুলো আমাদের শেষ পর্যন্ত বাকি রাখুন। যারা আমাদের উপর জুলুম করেছে, শুধু তাদের থেকেই আমাদের প্রতিশোধ হোক; যারা শত্রুতা করে তাদের বিরুদ্ধে আমাদের সাহায্য করুন। আমাদের দ্বীনে বিপদ দেবেন না। দুনিয়াকে আমাদের সবচেয়ে বড় চিন্তা ও জ্ঞানের শেষ সীমা বানাবেন না। আর যে আমাদের উপর দয়া করে না, তাকে আমাদের উপর ক্ষমতা দেবেন না।”",
    ],
    arabic:
      "أَنَّ ابْنَ عُمَرَ، قَالَ قَلَّمَا كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَقُومُ مِنْ مَجْلِسٍ حَتَّى يَدْعُوَ بِهَؤُلَاءِ الْكَلِمَاتِ لأَصْحَابِهِ «اللَّهُمَّ اقْسِمْ لَنَا مِنْ خَشْيَتِكَ مَا يَحُولُ بَيْنَنَا وَبَيْنَ مَعَاصِيكَ وَمِنْ طَاعَتِكَ مَا تُبَلِّغُنَا بِهِ جَنَّتَكَ وَمِنَ الْيَقِينِ مَا تُهَوِّنُ بِهِ عَلَيْنَا مُصِيبَاتِ الدُّنْيَا وَمَتِّعْنَا بِأَسْمَاعِنَا وَأَبْصَارِنَا وَقُوَّتِنَا مَا أَحْيَيْتَنَا وَاجْعَلْهُ الْوَارِثَ مِنَّا وَاجْعَلْ ثَأْرَنَا عَلَى مَنْ ظَلَمَنَا وَانْصُرْنَا عَلَى مَنْ عَادَانَا وَلَا تَجْعَلْ مُصِيبَتَنَا فِي دِينِنَا وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّنَا وَلَا مَبْلَغَ عِلْمِنَا وَلَا تُسَلِّطْ عَلَيْنَا مَنْ لَا يَرْحَمُنَا».",
  },
  {
    id: 900081,
    ref: "bukhari:6344",
    topics: [313],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6344", "বুখারী ৬৩৪৪ বর্ণনা করেছেন"],
    title: [
      "A dua for a child’s wealth, family and blessings",
      "সন্তানের সম্পদ, পরিবার ও বরকতের দোয়া",
    ],
    text: [
      "Anas said: My mother said: “Messenger of Allah, Anas is your servant; pray to Allah for him.” He said: “O Allah, increase his wealth and his children, and bless him in what You have given him.”",
      "আনাস (রা.) বলেন: আমার মা বললেন: “ইয়া রাসুলাল্লাহ, আনাস আপনার খাদেম; তার জন্য আল্লাহর কাছে দোয়া করুন।” তিনি বললেন: “হে আল্লাহ, তার সম্পদ ও সন্তান বাড়িয়ে দিন এবং তাকে যা দিয়েছেন তাতে বরকত দিন।”",
    ],
    arabic:
      "عَنْ أَنَسٍ رضي الله عنه قَالَ قَالَتْ أُمِّي يَا رَسُولَ اللَّهِ خَادِمُكَ أَنَسٌ ادْعُ اللَّهَ لَهُ. قَالَ: «اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ».",
  },
  {
    id: 900082,
    ref: "abudawud:1169",
    topics: [488, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1169", "আবু দাউদ ১১৬৯ বর্ণনা করেছেন"],
    title: ["Asking for rain", "বৃষ্টির জন্য দোয়া"],
    text: [
      "Jabir ibn Abdullah said: People came to the Prophet ﷺ weeping (because of drought), and he said: “O Allah, give us rain that saves us, wholesome, plentiful and beneficial, not harmful, soon and without delay.” He said: Then the sky covered them with clouds.",
      "জাবির ইবনে আবদুল্লাহ (রা.) বলেন: (অনাবৃষ্টির কারণে) কয়েকজন কাঁদতে কাঁদতে নবী ﷺ-এর কাছে এলেন। তিনি বললেন: “হে আল্লাহ, আমাদের এমন বৃষ্টি দিন যা বিপদ দূর করে, তৃপ্তিকর, প্রাচুর্যময় ও উপকারী, ক্ষতিকর নয়; যা দ্রুত আসে, দেরিতে নয়।” তিনি বলেন: তখন আকাশ মেঘে ঢেকে গেল।",
    ],
    arabic:
      "عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ، قَالَ أَتَتِ النَّبِيَّ صلى الله عليه وسلم بَوَاكِي فَقَالَ: «اللَّهُمَّ اسْقِنَا غَيْثًا مُغِيثًا مَرِيئًا مَرِيعاً نَافِعًا غَيْرَ ضَارٍّ عَاجِلًا غَيْرَ آجِلٍ». قَالَ فَأَطْبَقَتْ عَلَيْهِمُ السَّمَاءُ.",
  },
  {
    id: 900083,
    ref: "abudawud:5095",
    topics: [303, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 5095", "আবু দাউদ ৫০৯৫ বর্ণনা করেছেন"],
    title: [
      "Leaving home with Allah’s protection",
      "আল্লাহর নামে ঘর থেকে বের হওয়া",
    ],
    text: [
      "Anas ibn Malik reported that the Prophet ﷺ said: “When a man leaves his house and says: In the name of Allah, I put my trust in Allah, there is no strength and no power except through Allah, it is then said to him: You have been guided, taken care of and protected. The devils move away from him, and another devil says to them: What can you do with a man who has been guided, taken care of and protected?”",
      "আনাস ইবনে মালিক (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “কেউ ঘর থেকে বের হওয়ার সময় যদি বলে: আল্লাহর নামে, আমি আল্লাহর উপর ভরসা করলাম, আল্লাহ ছাড়া কোনো শক্তি ও সামর্থ্য নেই—তখন তাকে বলা হয়: তোমাকে পথ দেখানো হয়েছে, তোমার জন্য যথেষ্ট করা হয়েছে এবং তোমাকে রক্ষা করা হয়েছে। শয়তানরা তার থেকে সরে যায়, আর এক শয়তান আরেকজনকে বলে: যাকে পথ দেখানো হয়েছে, যার জন্য যথেষ্ট করা হয়েছে এবং যাকে রক্ষা করা হয়েছে, তাকে তুমি কী করবে?”",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ، أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ: «إِذَا خَرَجَ الرَّجُلُ مِنْ بَيْتِهِ فَقَالَ بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ». قَالَ: «يُقَالُ حِينَئِذٍ هُدِيتَ وَكُفِيتَ وَوُقِيتَ فَتَتَنَحَّى لَهُ الشَّيَاطِينُ فَيَقُولُ لَهُ شَيْطَانٌ آخَرُ كَيْفَ لَكَ بِرَجُلٍ قَدْ هُدِيَ وَكُفِيَ وَوُقِيَ».",
  },
  {
    id: 900084,
    ref: "bukhari:5743",
    topics: [211, 297],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5743", "বুখারী ৫৭৪৩ বর্ণনা করেছেন"],
    title: [
      "Asking Allah to heal a family member",
      "পরিবারের কারও আরোগ্য চাওয়া",
    ],
    text: [
      "Aishah reported that the Prophet ﷺ used to pray for the protection of some of his family. He would pass his right hand over them and say: “O Allah, Lord of mankind, take away the suffering. Heal him, for You are the Healer. There is no healing but Yours, a healing that leaves no illness behind.”",
      "আয়েশা (রা.) থেকে বর্ণিত, নবী ﷺ পরিবারের কারও জন্য আল্লাহর আশ্রয় চাইতেন। তিনি ডান হাত বুলিয়ে বলতেন: “হে আল্লাহ, মানুষের রব, কষ্ট দূর করে দিন। তাকে সুস্থ করুন, আপনিই আরোগ্যদাতা। আপনার আরোগ্য ছাড়া কোনো আরোগ্য নেই—এমন আরোগ্য, যা কোনো রোগ বাকি রাখে না।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يُعَوِّذُ بَعْضَ أَهْلِهِ، يَمْسَحُ بِيَدِهِ الْيُمْنَى وَيَقُولُ: «اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا».",
  },
  {
    id: 900085,
    ref: "bukhari:3370",
    topics: [465, 302],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 3370", "বুখারী ৩৩৭০ বর্ণনা করেছেন"],
    title: [
      "How to send blessings on the Prophet ﷺ",
      "নবী ﷺ-এর উপর দরুদ যেভাবে পড়তে হয়",
    ],
    text: [
      "Abd ar-Rahman ibn Abi Layla said: Ka‘b ibn Ujrah met me and said: “Shall I not give you a gift that I heard from the Prophet ﷺ?” I said: “Yes, give it to me.” He said: We asked the Messenger of Allah ﷺ: “Messenger of Allah, how do we send blessings on you, the people of the house? Allah has already taught us how to greet you.” He said: “Say: O Allah, honour Muhammad and the family of Muhammad as You honoured Ibrahim and the family of Ibrahim; You are worthy of all praise and glory. O Allah, bless Muhammad and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim; You are worthy of all praise and glory.”",
      "আবদুর রহমান ইবনে আবি লায়লা বলেন: কাব ইবনে উজরা (রা.) আমার সঙ্গে দেখা করে বললেন: “তোমাকে কি এমন একটি উপহার দেব না, যা আমি নবী ﷺ-এর কাছ থেকে শুনেছি?” আমি বললাম: “অবশ্যই দিন।” তিনি বললেন: আমরা রাসুলুল্লাহ ﷺ-কে জিজ্ঞেস করলাম: “ইয়া রাসুলাল্লাহ, আপনাদের আহলে বাইতের উপর দরুদ কীভাবে পড়ব? সালাম কীভাবে দেব, তা তো আল্লাহ আমাদের শিখিয়েছেন।” তিনি বললেন: “বলো: হে আল্লাহ, মুহাম্মদ ও মুহাম্মদের পরিবারের উপর রহমত দিন, যেমন ইবরাহিম ও ইবরাহিমের পরিবারের উপর দিয়েছেন; নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত। হে আল্লাহ, মুহাম্মদ ও মুহাম্মদের পরিবারকে বরকত দিন, যেমন ইবরাহিম ও ইবরাহিমের পরিবারকে দিয়েছেন; নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত।”",
    ],
    arabic:
      "لَقِيَنِي كَعْبُ بْنُ عُجْرَةَ فَقَالَ أَلَا أُهْدِي لَكَ هَدِيَّةً سَمِعْتُهَا مِنَ النَّبِيِّ، صلى الله عليه وسلم فَقُلْتُ بَلَى، فَأَهْدِهَا لِي. فَقَالَ سَأَلْنَا رَسُولَ اللَّهِ صلى الله عليه وسلم فَقُلْنَا يَا رَسُولَ اللَّهِ كَيْفَ الصَّلَاةُ عَلَيْكُمْ أَهْلَ الْبَيْتِ فَإِنَّ اللَّهَ قَدْ عَلَّمَنَا كَيْفَ نُسَلِّمُ. قَالَ: «قُولُوا اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ».",
  },
  {
    id: 900086,
    ref: "muslim:588a",
    topics: [465, 313],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 588", "মুসলিম ৫৮৮ বর্ণনা করেছেন"],
    title: [
      "Refuge from four trials before the salam",
      "সালামের আগে চারটি বিষয় থেকে আশ্রয়",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When one of you says the tashahhud, let him seek refuge in Allah from four things, saying: O Allah, I seek refuge in You from the punishment of Hell, from the punishment of the grave, from the trials of life and death, and from the evil of the trial of the False Messiah.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ তাশাহহুদ পড়লে সে যেন চারটি বিষয় থেকে আল্লাহর আশ্রয় চেয়ে বলে: হে আল্লাহ, আমি আপনার কাছে জাহান্নামের আযাব, কবরের আযাব, জীবন ও মৃত্যুর ফিতনা এবং মাসিহ দাজ্জালের ফিতনার অনিষ্ট থেকে আশ্রয় চাই।”",
    ],
    arabic:
      "عَنْ أَبِي سَلَمَةَ، عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم «إِذَا تَشَهَّدَ أَحَدُكُمْ فَلْيَسْتَعِذْ بِاللَّهِ مِنْ أَرْبَعٍ يَقُولُ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ».",
  },
  {
    id: 900087,
    ref: "tirmidhi:3391",
    topics: [301],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3391", "তিরমিযী ৩৩৯১ বর্ণনা করেছেন"],
    title: ["Words for the morning and the evening", "সকাল ও সন্ধ্যার কথা"],
    text: [
      "Abu Hurayrah said: The Messenger of Allah ﷺ used to teach his companions, saying: “In the morning let each of you say: O Allah, through You we reach the morning and through You we reach the evening, through You we live and through You we die, and to You is the return. And in the evening let him say: O Allah, through You we reach the evening and through You we reach the morning, through You we live and through You we die, and to You is the resurrection.”",
      "আবু হুরায়রা (রা.) বলেন: রাসুলুল্লাহ ﷺ সাহাবিদের শেখাতেন: “সকাল হলে তোমাদের প্রত্যেকে যেন বলে: হে আল্লাহ, আপনারই সাহায্যে আমরা সকালে পৌঁছি ও সন্ধ্যায় পৌঁছি, আপনারই ইচ্ছায় বাঁচি ও মরি, আর আপনার কাছেই ফিরে যাওয়া। আর সন্ধ্যা হলে যেন বলে: হে আল্লাহ, আপনারই সাহায্যে আমরা সন্ধ্যায় পৌঁছি ও সকালে পৌঁছি, আপনারই ইচ্ছায় বাঁচি ও মরি, আর আপনার কাছেই পুনরুত্থান।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُعَلِّمُ أَصْحَابَهُ يَقُولُ: «إِذَا أَصْبَحَ أَحَدُكُمْ فَلْيَقُلِ اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ. وَإِذَا أَمْسَى فَلْيَقُلِ اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ».",
  },
  {
    id: 900088,
    ref: "tirmidhi:1024",
    topics: [135, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1024", "তিরমিযী ১০২৪ বর্ণনা করেছেন"],
    title: ["The dua of the funeral prayer", "জানাযার সালাতের দোয়া"],
    text: [
      "Abu Ibrahim al-Ashhali reported from his father, who said: When the Messenger of Allah ﷺ prayed a funeral prayer, he would say: “O Allah, forgive our living and our dead, those present and those absent, our young and our old, our men and our women.” Yahya said: Abu Salamah ibn Abd ar-Rahman related the same to me from Abu Hurayrah, from the Prophet ﷺ, and added: “O Allah, whoever of us You keep alive, keep him alive in Islam, and whoever of us You take, take him in faith.”",
      "আবু ইবরাহিম আশহালি তাঁর পিতা থেকে বর্ণনা করেন: রাসুলুল্লাহ ﷺ জানাযার সালাতে বলতেন: “হে আল্লাহ, আমাদের জীবিত ও মৃত, উপস্থিত ও অনুপস্থিত, ছোট ও বড়, পুরুষ ও নারী—সবাইকে ক্ষমা করুন।” ইয়াহইয়া বলেন: আবু সালামা ইবনে আবদুর রহমান আবু হুরায়রা (রা.) থেকে, তিনি নবী ﷺ থেকে একই কথা আমাকে বর্ণনা করেছেন এবং যোগ করেছেন: “হে আল্লাহ, আমাদের যাকে জীবিত রাখেন তাকে ইসলামের উপর জীবিত রাখুন, আর যাকে মৃত্যু দেন তাকে ঈমানের উপর মৃত্যু দিন।”",
    ],
    arabic:
      "كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا صَلَّى عَلَى الْجَنَازَةِ قَالَ: «اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا». قَالَ يَحْيَى وَحَدَّثَنِي أَبُو سَلَمَةَ بْنُ عَبْدِ الرَّحْمَنِ، عَنْ أَبِي هُرَيْرَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم مِثْلَ ذَلِكَ وَزَادَ فِيهِ «اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الإِسْلَامِ وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الإِيمَانِ».",
  },
  ...LIFE_HADITHS,
];
