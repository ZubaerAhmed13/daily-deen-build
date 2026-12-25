import { HADITH_IDS } from "../hadith/links.ts";
import { SUNNAH_DUAS } from "../library/sunnah-duas.ts";

/**
 * Daily adhkar. Every wording and number here comes from the hadith linked
 * beside it (tests compare the Arabic), so a repetition the source does not
 * give is not suggested. Qur'an passages are read from the app's own text.
 */
export type AdhkarSet = "morning" | "evening" | "prayer" | "sleep";
export interface Dhikr {
  id: string;
  title: [string, string];
  count: number;
  /** Verses from the bundled Qur'an text … */
  verses?: string[];
  /** … or a dua's wording. */
  arabic?: string;
  transliteration?: string;
  meaning?: [string, string];
  note?: [string, string];
  source: string;
  /** The report in the Hadith library. */
  hadith: number;
}
const dua = (id: string, count = 1, extra: Partial<Dhikr> = {}): Dhikr => {
  const found = SUNNAH_DUAS.find((item) => item.id === id);
  if (!found) throw Error("Missing dua " + id);
  return {
    id,
    title: [found.title, found.titleBn],
    count,
    arabic: found.arabic,
    transliteration: found.transliteration,
    meaning: [found.meaning, found.meaningBn],
    note: found.note ? [found.note, found.noteBn ?? found.note] : undefined,
    source: found.source,
    hadith: found.hadith,
    ...extra,
  };
};
const KURSI = {
  id: "kursi",
  title: ["Ayat al-Kursi", "আয়াতুল কুরসি"] as [string, string],
  count: 1,
  verses: ["2:255"],
};
const verses = (surah: number, count: number) =>
  Array.from({ length: count }, (_, i) => `${surah}:${i + 1}`);
const QULS: { id: string; title: [string, string]; verses: string[] }[] = [
  {
    id: "ikhlas",
    title: ["Surah Al-Ikhlas", "সূরা ইখলাস"],
    verses: verses(112, 4),
  },
  {
    id: "falaq",
    title: ["Surah Al-Falaq", "সূরা ফালাক"],
    verses: verses(113, 5),
  },
  { id: "nas", title: ["Surah An-Nas", "সূরা নাস"], verses: verses(114, 6) },
];
const TAHLIL = {
  arabic:
    "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  transliteration:
    "Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr.",
  meaning: [
    "None deserves worship but Allah alone, without partner. His is the dominion and the praise, and He has power over everything.",
    "একমাত্র আল্লাহ ছাড়া কোনো উপাস্য নেই, তাঁর কোনো শরিক নেই। রাজত্ব ও প্রশংসা তাঁরই, তিনি সবকিছুর উপর ক্ষমতাবান।",
  ] as [string, string],
};
const FATIR: Dhikr = {
  id: "fatir",
  title: ["Refuge from the self and Satan", "নিজের মন ও শয়তান থেকে আশ্রয়"],
  count: 1,
  arabic:
    "اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَشَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
  transliteration:
    "Allāhumma fāṭiras-samāwāti wal-arḍ, ʿālimal-ghaybi wash-shahādah, rabba kulli shayʾin wa malīkah, ashhadu al-lā ilāha illā ant. Aʿūdhu bika min sharri nafsī wa sharrish-shayṭāni wa shirkih, wa an aqtarifa ʿalā nafsī sūʾan aw ajurrahū ilā muslim.",
  meaning: [
    "O Allah, Creator of the heavens and earth, Knower of the unseen and the seen, Lord and Owner of everything: I testify that none deserves worship but You. Protect me from the evil of my own self, from Satan and his call to false worship, and from doing wrong to myself or bringing it upon a Muslim.",
    "হে আল্লাহ, আসমান-জমিনের স্রষ্টা, অদৃশ্য ও দৃশ্যের জ্ঞানী, সবকিছুর রব ও মালিক! আমি সাক্ষ্য দিচ্ছি, আপনি ছাড়া কোনো উপাস্য নেই। আমার মনের অনিষ্ট, শয়তান ও তার শিরকের অনিষ্ট এবং নিজের বা কোনো মুসলিমের ক্ষতি করা থেকে আপনার আশ্রয় চাই।",
  ],
  source: "Abu Dawud, at-Tirmidhi, an-Nasa’i and Ahmad",
  hadith: 3006,
};
const PRAISE_100: Dhikr = {
  id: "praise-100",
  title: ["SubhanAllahi wa bihamdihi", "সুবহানাল্লাহি ওয়া বিহামদিহি"],
  count: 100,
  arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  transliteration: "Subḥānallāhi wa biḥamdih.",
  meaning: [
    "Glory and praise belong to Allah.",
    "আল্লাহ পবিত্র, সব প্রশংসা তাঁরই।",
  ],
  note: [
    "The hadith says a hundred times in a day; you can spread them out.",
    "হাদিসে দিনে একশ বারের কথা আছে; ভাগ করেও পড়তে পারেন।",
  ],
  source: "Sahih al-Bukhari and Sahih Muslim",
  hadith: 5516,
};
const threeQuls = (extra: Partial<Dhikr> & Pick<Dhikr, "hadith">): Dhikr[] =>
  QULS.map((surah) => ({ ...surah, count: 3, source: "", ...extra }));
const tasbih = (
  id: string,
  count: number,
  arabic: string,
  transliteration: string,
  meaning: [string, string],
  source: string,
  hadith: number,
): Dhikr => ({
  id,
  title: [transliteration.replace(".", ""), meaning[1]],
  count,
  arabic,
  transliteration,
  meaning,
  source,
  hadith,
});

export const ADHKAR: Record<AdhkarSet, Dhikr[]> = {
  morning: [
    ...threeQuls({
      source: "Abu Dawud, at-Tirmidhi and an-Nasa’i",
      hadith: 6082,
    }),
    {
      id: "morning-dominion",
      title: ["When morning comes", "সকাল হলে"],
      count: 1,
      arabic:
        "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
      transliteration:
        "Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr.",
      meaning: [
        "Morning has come to us and all dominion belongs to Allah. Praise is His; none deserves worship but Him alone, without partner, and He has power over everything.",
        "আমাদের সকাল হলো, আর সব রাজত্ব আল্লাহর। প্রশংসা তাঁরই; তিনি একক, তাঁর কোনো শরিক নেই, তিনি সবকিছুর উপর ক্ষমতাবান।",
      ],
      source: "Sahih Muslim",
      hadith: 3008,
    },
    dua("morning-trust", 1, { hadith: 5490 }),
    dua("best-istighfar", 1, { hadith: 5503 }),
    dua("nothing-harms", 3),
    dua("wellbeing"),
    FATIR,
    {
      id: "as-many-as-creation",
      title: ["As many as His creation", "তাঁর সৃষ্টির সংখ্যার সমান"],
      count: 3,
      arabic:
        "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
      transliteration:
        "Subḥānallāhi wa biḥamdih, ʿadada khalqih, wa riḍā nafsih, wa zinata ʿarshih, wa midāda kalimātih.",
      meaning: [
        "Glory and praise belong to Allah: as many as His creation, as much as pleases Him, as heavy as His Throne and as endless as His words.",
        "আল্লাহর পবিত্রতা ও প্রশংসা—তাঁর সৃষ্টির সংখ্যার সমান, তাঁর সন্তুষ্টি পরিমাণ, তাঁর আরশের ওজন পরিমাণ এবং তাঁর বাণীর কালি পরিমাণ।",
      ],
      source: "Sahih Muslim",
      hadith: 5508,
    },
    {
      id: "tahlil-10",
      title: ["La ilaha illallahu wahdahu…", "লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু…"],
      count: 10,
      ...TAHLIL,
      source: "Sahih al-Bukhari and Sahih Muslim",
      hadith: 5517,
    },
    PRAISE_100,
  ],
  evening: [
    ...threeQuls({
      source: "Abu Dawud, at-Tirmidhi and an-Nasa’i",
      hadith: 6082,
    }),
    dua("evening-dominion"),
    {
      id: "evening-trust",
      title: ["Evening trust in Allah", "সন্ধ্যায় আল্লাহর উপর ভরসা"],
      count: 1,
      arabic:
        "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
      transliteration:
        "Allāhumma bika amsaynā, wa bika aṣbaḥnā, wa bika naḥyā, wa bika namūt, wa ilaykan-nushūr.",
      meaning: [
        "O Allah, through You we reach evening and morning, live and die; to You is the resurrection.",
        "হে আল্লাহ, আপনারই সাহায্যে আমরা সন্ধ্যা ও সকালে পৌঁছি, বাঁচি ও মৃত্যুবরণ করি; আপনার কাছেই পুনরুত্থান।",
      ],
      note: [
        "Another report ends with “wa ilaykal-maṣīr” (to You is the return).",
        "অন্য বর্ণনায় শেষে “ওয়া ইলাইকাল মাসীর” আছে।",
      ],
      source: "Jami‘ at-Tirmidhi 3391",
      hadith: HADITH_IDS["tirmidhi:3391"],
    },
    dua("best-istighfar", 1, { hadith: 5503 }),
    dua("nothing-harms", 3),
    dua("wellbeing"),
    FATIR,
    dua("new-place-protection", 3, {
      title: ["Refuge in Allah’s perfect words", "আল্লাহর পূর্ণ বাণীর আশ্রয়"],
      note: [
        "Reported three times in the evening by at-Tirmidhi (graded good).",
        "তিরমিযিতে সন্ধ্যায় তিনবার পড়ার বর্ণনা আছে (মান: হাসান)।",
      ],
      source: "Jami‘ at-Tirmidhi; wording also in Sahih Muslim",
      hadith: 5932,
    }),
    PRAISE_100,
  ],
  prayer: [
    {
      id: "istighfar-3",
      title: ["Astaghfirullah", "আসতাগফিরুল্লাহ"],
      count: 3,
      arabic: "أَسْتَغْفِرُ اللَّهَ",
      transliteration: "Astaghfirullāh.",
      meaning: ["I ask Allah’s forgiveness.", "আল্লাহর কাছে ক্ষমা চাই।"],
      source: "Sahih Muslim",
      hadith: 10947,
    },
    dua("after-prayer-peace", 1, { note: undefined }),
    {
      id: "none-can-withhold",
      title: [
        "None can withhold what You give",
        "আপনি যা দেন তা কেউ ঠেকাতে পারে না",
      ],
      count: 1,
      arabic:
        TAHLIL.arabic +
        "، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
      transliteration:
        TAHLIL.transliteration +
        " Allāhumma lā māniʿa limā aʿṭayt, wa lā muʿṭiya limā manaʿt, wa lā yanfaʿu dhal-jaddi minkal-jadd.",
      meaning: [
        TAHLIL.meaning[0] +
          " O Allah, none can withhold what You give, none can give what You withhold, and no one’s fortune avails them against You.",
        TAHLIL.meaning[1] +
          " হে আল্লাহ, আপনি যা দেন তা কেউ ঠেকাতে পারে না, আপনি যা না দেন তা কেউ দিতে পারে না, আর কারও সৌভাগ্য আপনার বিপরীতে কাজে আসে না।",
      ],
      source: "Sahih al-Bukhari and Sahih Muslim",
      hadith: 65102,
    },
    tasbih(
      "tasbih-33",
      33,
      "سُبْحَانَ اللَّهِ",
      "Subḥānallāh.",
      ["Glory belongs to Allah.", "সুবহানাল্লাহ — আল্লাহ পবিত্র"],
      "Sahih Muslim",
      10948,
    ),
    tasbih(
      "tahmid-33",
      33,
      "الْحَمْدُ لِلَّهِ",
      "Al-ḥamdu lillāh.",
      ["Praise belongs to Allah.", "আলহামদুলিল্লাহ — সব প্রশংসা আল্লাহর"],
      "Sahih Muslim",
      10948,
    ),
    tasbih(
      "takbir-33",
      33,
      "اللَّهُ أَكْبَرُ",
      "Allāhu akbar.",
      ["Allah is the Greatest.", "আল্লাহু আকবার — আল্লাহ সর্বশ্রেষ্ঠ"],
      "Sahih Muslim",
      10948,
    ),
    {
      id: "complete-hundred",
      title: ["Complete the hundred", "একশ পূর্ণ করুন"],
      count: 1,
      ...TAHLIL,
      source: "Sahih Muslim",
      hadith: 10948,
    },
    { ...KURSI, source: "an-Nasa’i (as-Sunan al-Kubra)", hadith: 10950 },
    ...QULS.map((surah) => ({
      ...surah,
      count: 1,
      source: "Abu Dawud, at-Tirmidhi and an-Nasa’i",
      hadith: HADITH_IDS["abudawud:1523"],
    })),
    dua("gratitude-and-worship", 1, { hadith: 3518 }),
  ],
  sleep: [
    {
      ...KURSI,
      source: "Sahih al-Bukhari 2311",
      hadith: HADITH_IDS["bukhari:2311"],
    },
    {
      id: "baqarah-end",
      title: ["Last two verses of Al-Baqarah", "সূরা বাকারার শেষ দুই আয়াত"],
      count: 1,
      verses: ["2:285", "2:286"],
      source: "Sahih al-Bukhari and Sahih Muslim",
      hadith: 6274,
    },
    ...threeQuls({
      source: "Sahih al-Bukhari",
      hadith: 65060,
      note: [
        "He would join his palms, blow into them, recite the three surahs, then wipe over his body, three times.",
        "তিনি দুই হাতের তালু মিলিয়ে ফুঁ দিয়ে তিনটি সূরা পড়তেন, তারপর শরীরে হাত বুলাতেন—তিনবার।",
      ],
    }),
    tasbih(
      "sleep-tasbih",
      33,
      "سُبْحَانَ اللَّهِ",
      "Subḥānallāh.",
      ["Glory belongs to Allah.", "সুবহানাল্লাহ — আল্লাহ পবিত্র"],
      "Sahih al-Bukhari and Sahih Muslim",
      6076,
    ),
    tasbih(
      "sleep-tahmid",
      33,
      "الْحَمْدُ لِلَّهِ",
      "Al-ḥamdu lillāh.",
      ["Praise belongs to Allah.", "আলহামদুলিল্লাহ — সব প্রশংসা আল্লাহর"],
      "Sahih al-Bukhari and Sahih Muslim",
      6076,
    ),
    tasbih(
      "sleep-takbir",
      34,
      "اللَّهُ أَكْبَرُ",
      "Allāhu akbar.",
      ["Allah is the Greatest.", "আল্লাহু আকবার — আল্লাহ সর্বশ্রেষ্ঠ"],
      "Sahih al-Bukhari and Sahih Muslim",
      6076,
    ),
    {
      id: "lay-my-side",
      title: ["Lying down", "শোয়ার সময়"],
      count: 1,
      arabic:
        "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
      transliteration:
        "Bismika rabbī waḍaʿtu jambī, wa bika arfaʿuh, in amsakta nafsī farḥamhā, wa in arsaltahā faḥfaẓhā bimā taḥfaẓu bihī ʿibādakaṣ-ṣāliḥīn.",
      meaning: [
        "In Your name, my Lord, I lay down my side, and by You I raise it. If You keep my soul, have mercy on it; if You send it back, guard it as You guard Your righteous servants.",
        "হে আমার রব, আপনার নামে শুয়েছি, আপনার সাহায্যেই উঠব। আমার প্রাণ রেখে দিলে দয়া করুন; ফিরিয়ে দিলে সৎ বান্দাদের মতো রক্ষা করুন।",
      ],
      source: "Sahih al-Bukhari and Sahih Muslim",
      hadith: 6034,
    },
    {
      id: "protect-on-that-day",
      title: ["Protection on the Day of Rising", "পুনরুত্থান দিবসের সুরক্ষা"],
      count: 1,
      arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
      transliteration: "Allāhumma qinī ʿadhābaka yawma tabʿathu ʿibādak.",
      meaning: [
        "O Allah, protect me from Your punishment on the day You raise Your servants.",
        "হে আল্লাহ, যেদিন আপনার বান্দাদের পুনরুত্থিত করবেন, সেদিনের শাস্তি থেকে আমাকে রক্ষা করুন।",
      ],
      source: "Jami‘ at-Tirmidhi",
      hadith: 6167,
    },
    dua("sleep"),
  ],
};
