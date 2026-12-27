import { pronounce } from "../core/pronounce.ts";
import { hadithHref } from "../hadith/links.ts";
import { MORE_SUNNAH_DUAS } from "../library/sunnah-duas-more.ts";

/** Everything said in the prayer, each with its source. */
export type Bi = { en: string; bn: string };
export type Line = [string, string, Bi];
export interface Recitation {
  title: Bi;
  arabic: string;
  latin: string;
  meaning: Bi;
  source: string;
  href: string;
  /** The same text split for learning: Arabic, pronunciation, meaning. */
  lines?: Line[];
}
export const t = (en: string, bn: string): Bi => ({ en, bn });
/** Short lines first; the whole text and its sound are put together from them. */
function joined(lines: [string, Bi][]) {
  return {
    arabic: lines.map(([arabic]) => arabic).join(" "),
    latin: lines.map(([arabic]) => pronounce(arabic)).join(" "),
    meaning: t(
      lines.map(([, { en }]) => en).join(" "),
      lines.map(([, { bn }]) => bn).join(" "),
    ),
    lines: lines.map(
      ([arabic, meaning]): Line => [arabic, pronounce(arabic), meaning],
    ),
  };
}
const PEACE: [string, Bi][] = [
  [
    "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ،",
    t(
      "Peace be upon you, O Prophet, with Allah’s mercy and blessings.",
      "হে নবী, আপনার উপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক।",
    ),
  ],
  [
    "السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ،",
    t(
      "Peace be upon us and upon Allah’s righteous servants.",
      "আমাদের উপর এবং আল্লাহর সৎ বান্দাদের উপর শান্তি বর্ষিত হোক।",
    ),
  ],
];
/** One wording, kept in one place: the Duas collection. */
function shared(id: string): Recitation {
  const dua = MORE_SUNNAH_DUAS.find((item) => item.id === id)!;
  return {
    title: t(dua.title, dua.titleBn),
    arabic: dua.arabic,
    latin: dua.transliteration,
    meaning: t(dua.meaning, dua.meaningBn),
    source: dua.source,
    href: `#hadith/${dua.hadith}`,
  };
}
export const WORDS: Record<string, Recitation> = {
  bismillah: {
    title: t("At the start", "শুরুতে"),
    arabic: "بِسْمِ اللَّهِ",
    latin: "Bismillāh",
    meaning: t("In the name of Allah.", "আল্লাহর নামে।"),
    source: "Qur’an 1:1",
    href: "#quran/1/1",
  },
  afterWudu: {
    title: t("After wudu", "ওজুর পরে"),
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    latin:
      "Ashhadu al-lā ilāha illallāhu waḥdahū lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh.",
    meaning: t(
      "I testify that none has the right to be worshipped except Allah alone, without partner, and Muhammad is His servant and messenger.",
      "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই; তাঁর কোনো শরিক নেই এবং মুহাম্মদ ﷺ তাঁর বান্দা ও রাসুল।",
    ),
    source: "Sahih Muslim 234b",
    href: hadithHref("muslim:234b"),
  },
  takbir: {
    title: t("Takbir", "তাকবির"),
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allāhu akbar",
    meaning: t("Allah is the Greatest.", "আল্লাহ সর্বশ্রেষ্ঠ।"),
    source: "Sahih al-Bukhari 757",
    href: hadithHref("bukhari:757"),
  },
  refuge: {
    title: t("Seeking refuge", "আশ্রয় চাওয়া"),
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "Aʿūdhu billāhi minash-shayṭānir-rajīm.",
    meaning: t(
      "I seek refuge in Allah from Satan, the accursed.",
      "বিতাড়িত শয়তান থেকে আল্লাহর আশ্রয় চাই।",
    ),
    source: "Qur’an 16:98",
    href: "#quran/16/98",
  },
  ruku: {
    title: t("In ruku", "রুকুতে"),
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    latin: "Subḥāna rabbiyal-ʿaẓīm",
    meaning: t("Glory be to my Lord, the Magnificent.", "আমার মহান রব পবিত্র।"),
    source: "Sunan Abi Dawud 871",
    href: hadithHref("abudawud:871"),
  },
  sujud: {
    title: t("In sujud", "সিজদায়"),
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    latin: "Subḥāna rabbiyal-aʿlā",
    meaning: t(
      "Glory be to my Lord, the Most High.",
      "আমার সর্বোচ্চ রব পবিত্র।",
    ),
    source: "Sunan Abi Dawud 871",
    href: hadithHref("abudawud:871"),
  },
  tashahhud: {
    title: t("At-tahiyyat (Tashahhud)", "আত্তাহিয়্যাতু (তাশাহহুদ)"),
    arabic:
      "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    latin:
      "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt. As-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn. Ashhadu al-lā ilāha illallāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh.",
    meaning: t(
      "All greetings, prayers and good things belong to Allah. Peace be upon you, O Prophet, with Allah’s mercy and blessings. Peace be upon us and upon Allah’s righteous servants. I testify that none deserves worship but Allah, and I testify that Muhammad is His servant and messenger.",
      "সব সম্মান, সালাত ও পবিত্র বিষয় আল্লাহর জন্য। হে নবী, আপনার উপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের উপর এবং আল্লাহর সৎ বান্দাদের উপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং সাক্ষ্য দিচ্ছি, মুহাম্মদ ﷺ তাঁর বান্দা ও রাসুল।",
    ),
    lines: [
      [
        "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ،",
        "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt.",
        t(
          "All greetings, prayers and good things belong to Allah.",
          "সব সম্মান, সালাত ও পবিত্র বিষয় আল্লাহর জন্য।",
        ),
      ],
      [
        "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ،",
        "As-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh.",
        t(
          "Peace be upon you, O Prophet, with Allah’s mercy and blessings.",
          "হে নবী, আপনার উপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক।",
        ),
      ],
      [
        "السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ،",
        "As-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn.",
        t(
          "Peace be upon us and upon Allah’s righteous servants.",
          "আমাদের উপর এবং আল্লাহর সৎ বান্দাদের উপর শান্তি বর্ষিত হোক।",
        ),
      ],
      [
        "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
        "Ashhadu al-lā ilāha illallāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh.",
        t(
          "I testify that none deserves worship but Allah, and I testify that Muhammad is His servant and messenger.",
          "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং সাক্ষ্য দিচ্ছি, মুহাম্মদ ﷺ তাঁর বান্দা ও রাসুল।",
        ),
      ],
    ],
    source: "Sahih al-Bukhari 831",
    href: hadithHref("bukhari:831"),
  },
  salawat: {
    title: t("Durud Ibrahim (Salawat)", "দরুদে ইবরাহিম"),
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    latin:
      "Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdum-majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdum-majīd.",
    meaning: t(
      "O Allah, honour Muhammad and the family of Muhammad, as You honoured Ibrahim and the family of Ibrahim. You are worthy of all praise and glory. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are worthy of all praise and glory.",
      "হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারের উপর রহমত দিন, যেমন রহমত দিয়েছেন ইবরাহিম (আ.) ও তাঁর পরিবারের উপর। নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত। হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারকে বরকত দিন, যেমন বরকত দিয়েছেন ইবরাহিম (আ.) ও তাঁর পরিবারকে। নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত।",
    ),
    lines: [
      [
        "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
        "Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad,",
        t(
          "O Allah, honour Muhammad and the family of Muhammad,",
          "হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারের উপর রহমত দিন,",
        ),
      ],
      [
        "كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ",
        "kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm,",
        t(
          "as You honoured Ibrahim and the family of Ibrahim.",
          "যেমন রহমত দিয়েছেন ইবরাহিম (আ.) ও তাঁর পরিবারের উপর।",
        ),
      ],
      [
        "إِنَّكَ حَمِيدٌ مَجِيدٌ.",
        "innaka ḥamīdum-majīd.",
        t(
          "You are worthy of all praise and glory.",
          "নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত।",
        ),
      ],
      [
        "اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
        "Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad,",
        t(
          "O Allah, bless Muhammad and the family of Muhammad,",
          "হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারকে বরকত দিন,",
        ),
      ],
      [
        "كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ",
        "kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm,",
        t(
          "as You blessed Ibrahim and the family of Ibrahim.",
          "যেমন বরকত দিয়েছেন ইবরাহিম (আ.) ও তাঁর পরিবারকে।",
        ),
      ],
      [
        "إِنَّكَ حَمِيدٌ مَجِيدٌ.",
        "innaka ḥamīdum-majīd.",
        t(
          "You are worthy of all praise and glory.",
          "নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত।",
        ),
      ],
    ],
    source: "Sahih al-Bukhari 3370",
    href: hadithHref("bukhari:3370"),
  },
  dua: {
    title: t("Dua before salam", "সালামের আগের দোয়া"),
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin:
      "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār.",
    meaning: t(
      "Our Lord, grant us good in this world and the next, and protect us from the Fire.",
      "হে আমাদের রব, দুনিয়া ও আখিরাতে কল্যাণ দিন এবং আগুনের শাস্তি থেকে রক্ষা করুন।",
    ),
    source: "Qur’an 2:201",
    href: "#quran/2/201",
  },
  beforeSalam: shared("before-salam-refuge"),
  wronged: shared("wronged-myself"),
  salam: {
    title: t("The closing salam", "শেষ সালাম"),
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    latin: "As-salāmu ʿalaykum wa raḥmatullāh",
    meaning: t(
      "Peace and Allah’s mercy be upon you.",
      "আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।",
    ),
    source: "Sahih Muslim 582",
    href: hadithHref("muslim:582"),
  },

  opening: {
    title: t("Opening praise", "সানা"),
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ",
    latin:
      "Subḥānaka allāhumma wa biḥamdika, wa tabārakasmuka, wa taʿālā jadduka, wa lā ilāha ghayruk.",
    meaning: t(
      "Glory and praise belong to You, O Allah; blessed is Your name, exalted Your majesty, and none deserves worship but You.",
      "হে আল্লাহ, আপনি পবিত্র; প্রশংসা আপনার। আপনার নাম বরকতময়, মর্যাদা সুউচ্চ; আপনি ছাড়া উপাস্য নেই।",
    ),
    source: "at-Tirmidhi 243",
    href: hadithHref("tirmidhi:243"),
  },
  openingFace: {
    title: t("Opening dua", "প্রারম্ভিক দোয়া"),
    ...joined([
      [
        "وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ،",
        t(
          "I turn my face to the One who made the heavens and the earth, upright, and I am not one of those who set up partners.",
          "আমি একনিষ্ঠভাবে মুখ ফেরালাম তাঁর দিকে, যিনি আসমান ও জমিন সৃষ্টি করেছেন; আমি মুশরিকদের একজন নই।",
        ),
      ],
      [
        "إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ،",
        t(
          "My prayer, my worship, my life and my death are for Allah, Lord of all worlds.",
          "আমার সালাত, ইবাদত, জীবন ও মরণ আল্লাহর জন্য, যিনি সব জগতের রব।",
        ),
      ],
      [
        "لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ",
        t(
          "He has no partner. This I was told to do, and I am one of the Muslims.",
          "তাঁর কোনো শরিক নেই। আমাকে এরই আদেশ দেওয়া হয়েছে এবং আমি মুসলিমদের একজন।",
        ),
      ],
    ]),
    source: "Sahih Muslim 771a",
    href: hadithHref("muslim:771a"),
  },
  fatiha: {
    title: t("Surah Al-Fatihah", "সূরা ফাতিহা"),
    ...joined([
      [
        "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
        t(
          "In the name of Allah, the Most Merciful, the Giver of Mercy.",
          "আল্লাহর নামে, যিনি পরম দয়ালু, অতি মেহেরবান।",
        ),
      ],
      [
        "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        t(
          "All praise is for Allah, Lord of all worlds,",
          "সব প্রশংসা আল্লাহর, যিনি সব জগতের রব,",
        ),
      ],
      [
        "الرَّحْمَنِ الرَّحِيمِ",
        t(
          "the Most Merciful, the Giver of Mercy,",
          "পরম দয়ালু, অতি মেহেরবান,",
        ),
      ],
      [
        "مَالِكِ يَوْمِ الدِّينِ",
        t("Master of the Day of Judgement.", "বিচার দিনের মালিক।"),
      ],
      [
        "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        t(
          "You alone we worship, and You alone we ask for help.",
          "আমরা শুধু আপনারই ইবাদত করি এবং শুধু আপনারই কাছে সাহায্য চাই।",
        ),
      ],
      [
        "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        t("Guide us along the straight path,", "আমাদের সরল পথ দেখান,"),
      ],
      [
        "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        t(
          "the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
          "তাদের পথ, যাদের আপনি অনুগ্রহ করেছেন; তাদের নয় যাদের ওপর গজব পড়েছে, আর পথভ্রষ্টদেরও নয়।",
        ),
      ],
    ]),
    source: "Qur’an 1:1–7",
    href: "#quran/1/1",
  },
  ameen: {
    title: t("Amin", "আমিন"),
    arabic: "آمِينَ",
    latin: "Āmīn",
    meaning: t("O Allah, answer.", "হে আল্লাহ, কবুল করুন।"),
    source: "Sahih al-Bukhari 780",
    href: hadithHref("bukhari:780"),
  },
  ikhlas: {
    title: t("Surah Al-Ikhlas", "সূরা ইখলাস"),
    ...joined([
      [
        "قُلْ هُوَ اللَّهُ أَحَدٌ",
        t("Say: He is Allah, One.", "বলুন: তিনি আল্লাহ, এক।"),
      ],
      [
        "اللَّهُ الصَّمَدُ",
        t("Allah, on whom all depend.", "আল্লাহ, সবাই যাঁর মুখাপেক্ষী।"),
      ],
      [
        "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        t(
          "He has no child and was not born.",
          "তিনি কাউকে জন্ম দেননি এবং কারও থেকে জন্ম নেননি।",
        ),
      ],
      [
        "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        t("And no one is equal to Him.", "আর তাঁর সমকক্ষ কেউ নেই।"),
      ],
    ]),
    source: "Qur’an 112",
    href: "#quran/112/1",
  },
  kawthar: {
    title: t("Surah Al-Kawthar", "সূরা কাউসার"),
    ...joined([
      [
        "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        t("We have given you al-Kawthar.", "আমি আপনাকে কাউসার দান করেছি।"),
      ],
      [
        "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        t(
          "So pray to your Lord and sacrifice.",
          "তাই আপনার রবের জন্য সালাত পড়ুন ও কুরবানি করুন।",
        ),
      ],
      [
        "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        t(
          "The one who hates you is the one cut off.",
          "আপনার প্রতি বিদ্বেষী যে, সে-ই নির্বংশ।",
        ),
      ],
    ]),
    source: "Qur’an 108",
    href: "#quran/108/1",
  },
  rise: {
    title: t("While rising", "উঠতে উঠতে"),
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
    latin: "Samiʿallāhu liman ḥamidah.",
    meaning: t(
      "Allah hears the one who praises Him.",
      "যে আল্লাহর প্রশংসা করে, তিনি তা শোনেন।",
    ),
    source: "Sahih al-Bukhari 795",
    href: hadithHref("bukhari:795"),
  },
  praise: {
    title: t("Standing upright", "সোজা দাঁড়িয়ে"),
    arabic: "رَبَّنَا وَلَكَ الْحَمْدُ",
    latin: "Rabbanā wa lakal-ḥamd.",
    meaning: t(
      "Our Lord, all praise is Yours.",
      "হে আমাদের রব, সব প্রশংসা আপনার।",
    ),
    source: "Sahih al-Bukhari 795",
    href: hadithHref("bukhari:795"),
  },
  between: {
    title: t("Between the two sujud", "দুই সিজদার মাঝে"),
    arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    latin: "Rabbighfir lī, rabbighfir lī",
    meaning: t(
      "My Lord, forgive me; my Lord, forgive me.",
      "হে আমার রব, আমাকে ক্ষমা করুন; আমাকে ক্ষমা করুন।",
    ),
    source: "Ibn Majah 897",
    href: hadithHref("ibnmajah:897"),
  },
  tashahhudShafii: {
    title: t("Tashahhud", "তাশাহহুদ"),
    ...joined([
      [
        "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ،",
        t(
          "Blessed greetings, prayers and good things belong to Allah.",
          "বরকতময় সম্মান, সালাত ও পবিত্র বিষয় আল্লাহর জন্য।",
        ),
      ],
      ...PEACE,
      [
        "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ",
        t(
          "I testify that none deserves worship but Allah, and that Muhammad is the Messenger of Allah.",
          "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ ﷺ আল্লাহর রাসুল।",
        ),
      ],
    ]),
    source: "Sahih Muslim 403a",
    href: hadithHref("muslim:403a"),
  },
  tashahhudMaliki: {
    title: t("Tashahhud", "তাশাহহুদ"),
    ...joined([
      [
        "التَّحِيَّاتُ لِلَّهِ، الزَّاكِيَاتُ لِلَّهِ، الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ،",
        t(
          "Greetings belong to Allah, pure deeds belong to Allah, good things and prayers belong to Allah.",
          "সব সম্মান আল্লাহর, পবিত্র আমল আল্লাহর, উত্তম বিষয় ও সালাত আল্লাহর।",
        ),
      ],
      ...PEACE,
      [
        "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
        t(
          "I testify that none deserves worship but Allah, and that Muhammad is Allah’s servant and Messenger.",
          "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ ﷺ আল্লাহর বান্দা ও রাসুল।",
        ),
      ],
    ]),
    source: "Muwatta Malik, from Umar",
    href: hadithHref("malik:202"),
  },
  qunut: shared("qunut-witr"),
  qunutHanafi: {
    title: t("Dua Qunut", "দোয়া কুনুত"),
    ...joined([
      [
        "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ،",
        t(
          "O Allah, we ask You for help and forgiveness. We believe in You, rely on You and praise You for all good.",
          "হে আল্লাহ, আমরা আপনার সাহায্য ও ক্ষমা চাই। আপনার ওপর ঈমান রাখি, ভরসা করি এবং আপনার উত্তম প্রশংসা করি।",
        ),
      ],
      [
        "وَنَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ،",
        t(
          "We thank You and are not ungrateful, and we turn away from whoever disobeys You.",
          "আমরা আপনার শোকর করি, অকৃতজ্ঞ হই না; যে আপনার অবাধ্য, তাকে আমরা ত্যাগ করি।",
        ),
      ],
      [
        "اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ،",
        t(
          "O Allah, You alone we worship; to You we pray and bow down; to You we hurry and serve.",
          "হে আল্লাহ, আমরা শুধু আপনার ইবাদত করি, আপনার জন্যই সালাত ও সিজদা করি, আপনার দিকেই ছুটি ও সেবা করি।",
        ),
      ],
      [
        "وَنَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
        t(
          "We hope for Your mercy and fear Your punishment. Your punishment will reach those who deny You.",
          "আপনার রহমতের আশা করি এবং আপনার শাস্তিকে ভয় করি। আপনার শাস্তি অস্বীকারকারীদের ধরবেই।",
        ),
      ],
    ]),
    source: "Reported from Umar",
    href: "",
  },
  janazah: {
    title: t("Dua for the dead", "মৃতের জন্য দোয়া"),
    ...joined([
      [
        "اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا،",
        t(
          "O Allah, forgive our living and our dead, those here and those away, our young and our old, our men and our women.",
          "হে আল্লাহ, আমাদের জীবিত ও মৃত, উপস্থিত ও অনুপস্থিত, ছোট ও বড়, পুরুষ ও নারী সবাইকে ক্ষমা করুন।",
        ),
      ],
      [
        "اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ",
        t(
          "O Allah, whomever of us You keep alive, keep on Islam; and whomever You take, take in faith.",
          "হে আল্লাহ, আমাদের যাকে জীবিত রাখেন ইসলামের ওপর রাখুন, আর যাকে মৃত্যু দেন ঈমানের সাথে দিন।",
        ),
      ],
    ]),
    source: "at-Tirmidhi 1024",
    href: hadithHref("tirmidhi:1024"),
  },
  eidTakbir: {
    title: t("Takbir of Eid", "ঈদের তাকবির"),
    ...joined([
      [
        "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ،",
        t(
          "Allah is the Greatest, Allah is the Greatest. None deserves worship but Allah.",
          "আল্লাহ সর্বশ্রেষ্ঠ, আল্লাহ সর্বশ্রেষ্ঠ। আল্লাহ ছাড়া কোনো উপাস্য নেই।",
        ),
      ],
      [
        "وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
        t(
          "Allah is the Greatest, Allah is the Greatest, and all praise is for Allah.",
          "আল্লাহ সর্বশ্রেষ্ঠ, আল্লাহ সর্বশ্রেষ্ঠ, এবং সব প্রশংসা আল্লাহর।",
        ),
      ],
    ]),
    source: "Reported from Ibn Masʿud",
    href: "",
  },
  after: {
    title: t("After the prayer", "সালাতের পরে"),
    ...joined([
      [
        "أَسْتَغْفِرُ اللَّهَ",
        t(
          "I ask Allah to forgive me. (3 times)",
          "আমি আল্লাহর কাছে ক্ষমা চাই। (৩ বার)",
        ),
      ],
      [
        "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
        t(
          "O Allah, You are Peace and peace comes from You. Blessed are You, full of majesty and honour.",
          "হে আল্লাহ, আপনিই শান্তি, আপনার কাছ থেকেই শান্তি আসে। আপনি বরকতময়, মহিমা ও সম্মানের মালিক।",
        ),
      ],
    ]),
    source: "Sahih Muslim 591",
    href: hadithHref("muslim:591"),
  },
  salamShort: {
    title: t("The closing salam", "শেষ সালাম"),
    arabic: "السَّلَامُ عَلَيْكُمْ",
    latin: "As-salāmu ʿalaykum",
    meaning: t("Peace be upon you.", "আপনাদের ওপর শান্তি বর্ষিত হোক।"),
    source: "Muwatta Malik",
    href: hadithHref("malik:203"),
  },
};
/** The Maliki school leaves out the opening Bismillah in the fard prayers. */
const { lines } = WORDS.fatiha;
WORDS.fatihaOnly = {
  ...WORDS.fatiha,
  arabic: lines!
    .slice(1)
    .map(([arabic]) => arabic)
    .join(" "),
  latin: lines!
    .slice(1)
    .map(([, latin]) => latin)
    .join(" "),
  lines: lines!.slice(1),
};
