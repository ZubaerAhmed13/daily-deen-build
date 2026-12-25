import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import type { SunnahDua } from "./sunnah-duas.ts";

/**
 * Essential occasions beyond the first collection. Each Arabic wording is
 * checked by tests against the hadith text HadeethEnc publishes, where it
 * publishes one; meanings are this app's own brief explanations.
 */
const BUKHARI = (n: number) => ({
  source: `Sahih al-Bukhari ${n}`,
  hadith: HADITH_IDS[`bukhari:${n}` as HadithRef],
});
const MUSLIM = (n: string) => ({
  source: `Sahih Muslim ${n}`,
  hadith: HADITH_IDS[`muslim:${n}` as HadithRef],
});
const ABU_DAWUD = (n: number) => ({
  source: `Sunan Abi Dawud ${n}`,
  hadith: HADITH_IDS[`abudawud:${n}` as HadithRef],
});
const TIRMIDHI = (n: number) => ({
  source: `Jami‘ at-Tirmidhi ${n}`,
  hadith: HADITH_IDS[`tirmidhi:${n}` as HadithRef],
});
const IBN_MAJAH = (n: number) => ({
  source: `Sunan Ibn Majah ${n}`,
  hadith: HADITH_IDS[`ibnmajah:${n}` as HadithRef],
});

export const MORE_SUNNAH_DUAS: SunnahDua[] = [
  // Around the prayer
  {
    id: "durud-ibrahim",
    title: "Durud Ibrahim — blessings on the Prophet ﷺ",
    titleBn: "দরুদে ইবরাহিম — নবী ﷺ-এর উপর দরুদ",
    category: "Worship",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    transliteration:
      "Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdum-majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdum-majīd.",
    meaning:
      "O Allah, honour Muhammad and his family as You honoured Ibrahim and his family; You are worthy of all praise and glory. O Allah, bless Muhammad and his family as You blessed Ibrahim and his family; You are worthy of all praise and glory.",
    meaningBn:
      "হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারের উপর রহমত দিন, যেমন ইবরাহিম (আ.) ও তাঁর পরিবারের উপর দিয়েছেন; নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত। হে আল্লাহ, মুহাম্মদ ﷺ ও তাঁর পরিবারকে বরকত দিন, যেমন ইবরাহিম (আ.) ও তাঁর পরিবারকে দিয়েছেন; নিশ্চয়ই আপনি প্রশংসিত, মহিমান্বিত।",
    ...BUKHARI(3370),
    note: "Said in the final sitting of the prayer after At-tahiyyat, and at any other time.",
    noteBn:
      "সালাতের শেষ বৈঠকে আত্তাহিয়্যাতুর পর পড়া হয়; অন্য যেকোনো সময়ও পড়া যায়।",
  },
  {
    id: "after-wudu",
    title: "After wudu",
    titleBn: "ওজুর পর",
    category: "Worship",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
    transliteration:
      "Ashhadu al-lā ilāha illallāhu wa anna Muḥammadan ʿabdullāhi wa rasūluh.",
    meaning:
      "I testify that none deserves worship but Allah, and that Muhammad is Allah’s servant and messenger.",
    meaningBn:
      "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ ﷺ আল্লাহর বান্দা ও রাসুল।",
    ...MUSLIM("234a"),
  },
  {
    id: "ruku-sujud-praise",
    title: "Praise in ruku and sujud",
    titleBn: "রুকু ও সিজদায় প্রশংসা",
    category: "Worship",
    arabic: "سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ",
    transliteration: "Subbūḥun quddūsun rabbul-malāʾikati war-rūḥ.",
    meaning:
      "Perfect and most holy is the Lord of the angels and of the Spirit (Jibril).",
    meaningBn: "ফেরেশতাগণ ও রূহের (জিবরাইলের) রব অতি পবিত্র, অতি মহান।",
    ...MUSLIM("487a"),
  },
  {
    id: "sujud-forgiveness",
    title: "Asking forgiveness in sujud",
    titleBn: "সিজদায় ক্ষমা চাওয়া",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ وَأَوَّلَهُ وَآخِرَهُ وَعَلَانِيَتَهُ وَسِرَّهُ",
    transliteration:
      "Allāhummaghfir lī dhambī kullah, diqqahū wa jillah, wa awwalahū wa ākhirah, wa ʿalāniyatahū wa sirrah.",
    meaning:
      "O Allah, forgive all my sins: small and great, first and last, open and hidden.",
    meaningBn:
      "হে আল্লাহ, আমার সব গুনাহ ক্ষমা করুন—ছোট ও বড়, প্রথম ও শেষ, প্রকাশ্য ও গোপন।",
    ...MUSLIM("483"),
  },
  {
    id: "before-salam-refuge",
    title: "Before salam: refuge from four trials",
    titleBn: "সালামের আগে: চার বিপদ থেকে আশ্রয়",
    category: "Worship",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika min ʿadhābi jahannam, wa min ʿadhābil-qabr, wa min fitnatil-maḥyā wal-mamāt, wa min sharri fitnatil-masīḥid-dajjāl.",
    meaning:
      "O Allah, protect me from the punishment of Hell, the punishment of the grave, the trials of life and death, and the evil of the False Messiah’s trial.",
    meaningBn:
      "হে আল্লাহ, জাহান্নামের শাস্তি, কবরের শাস্তি, জীবন-মৃত্যুর পরীক্ষা এবং দাজ্জালের ফিতনার অনিষ্ট থেকে আপনার আশ্রয় চাই।",
    ...MUSLIM("588a"),
  },
  {
    id: "wronged-myself",
    title: "I have wronged myself",
    titleBn: "আমি নিজের উপর জুলুম করেছি (দোয়া মাসুরা)",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    transliteration:
      "Allāhumma innī ẓalamtu nafsī ẓulman kathīrā, wa lā yaghfirudh-dhunūba illā ant, faghfir lī maghfiratam-min ʿindik, warḥamnī innaka antal-ghafūrur-raḥīm.",
    meaning:
      "O Allah, I have wronged myself greatly and only You forgive sins. Grant me forgiveness from Yourself and have mercy on me; You are the Forgiving, the Merciful.",
    meaningBn:
      "হে আল্লাহ, আমি নিজের উপর অনেক জুলুম করেছি, আর আপনি ছাড়া কেউ গুনাহ ক্ষমা করে না। আপনার পক্ষ থেকে আমাকে ক্ষমা করুন ও দয়া করুন; আপনিই ক্ষমাশীল, দয়ালু।",
    ...BUKHARI(834),
    note: "Taught to Abu Bakr to say in his prayer; commonly said before salam.",
    noteBn:
      "আবু বকর (রা.)-কে সালাতে পড়ার জন্য শেখানো হয়েছিল; সাধারণত সালামের আগে পড়া হয়।",
  },
  {
    id: "after-prayer-peace",
    title: "After the prayer",
    titleBn: "সালাতের পর",
    category: "Worship",
    arabic:
      "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
    transliteration:
      "Allāhumma antas-salāmu wa minkas-salām, tabārakta dhal-jalāli wal-ikrām.",
    meaning:
      "O Allah, You are Peace and peace comes from You. Blessed are You, Owner of majesty and honour.",
    meaningBn:
      "হে আল্লাহ, আপনিই শান্তি, আপনার কাছ থেকেই শান্তি আসে। হে মহিমা ও সম্মানের অধিকারী, আপনি বরকতময়।",
    ...MUSLIM("591"),
    note: "Said after asking Allah’s forgiveness (astaghfirullah) three times.",
    noteBn: "তিনবার “আসতাগফিরুল্লাহ” বলার পর পড়া হয়।",
  },
  {
    id: "qunut-witr",
    title: "Qunut in Witr",
    titleBn: "বিতরের কুনুত",
    category: "Worship",
    arabic:
      "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ وَعَافِنِي فِيمَنْ عَافَيْتَ وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ وَبَارِكْ لِي فِيمَا أَعْطَيْتَ وَقِنِي شَرَّ مَا قَضَيْتَ إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
    transliteration:
      "Allāhummahdinī fīman hadayt, wa ʿāfinī fīman ʿāfayt, wa tawallanī fīman tawallayt, wa bārik lī fīmā aʿṭayt, wa qinī sharra mā qaḍayt, innaka taqḍī wa lā yuqḍā ʿalayk, wa innahū lā yadhillu maw-wālayt, wa lā yaʿizzu man ʿādayt, tabārakta rabbanā wa taʿālayt.",
    meaning:
      "O Allah, guide me among those You guide, give me wellbeing, take me into Your care, bless what You give me and shield me from the harm of what You decree. You decree and none decrees over You; none You befriend is humbled and none You oppose is honoured. Blessed and exalted are You, our Lord.",
    meaningBn:
      "হে আল্লাহ, যাদের হেদায়াত দিয়েছেন তাদের মধ্যে আমাকেও দিন, সুস্থতা ও নিরাপত্তা দিন, আমার অভিভাবক হোন, যা দিয়েছেন তাতে বরকত দিন এবং আপনার ফয়সালার অনিষ্ট থেকে রক্ষা করুন। আপনিই ফয়সালা করেন, আপনার উপর কেউ করে না। আপনি যার বন্ধু সে অপমানিত হয় না, আর যার শত্রু সে সম্মানিত হয় না। হে আমাদের রব, আপনি বরকতময় ও সুউচ্চ।",
    ...ABU_DAWUD(1425),
    note: "One reported qunut. Many Hanafis say a different one; follow what you were taught.",
    noteBn:
      "এটি বর্ণিত একটি কুনুত। হানাফিরা সাধারণত অন্য একটি কুনুত পড়েন; আপনি যেটি শিখেছেন সেটি পড়তে পারেন।",
  },
  // Morning and evening
  {
    id: "evening-dominion",
    title: "When evening comes",
    titleBn: "সন্ধ্যা হলে",
    category: "Worship",
    arabic:
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    transliteration:
      "Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Rabbi asʾaluka khayra mā fī hādhihil-laylati wa khayra mā baʿdahā, wa aʿūdhu bika min sharri mā fī hādhihil-laylati wa sharri mā baʿdahā. Rabbi aʿūdhu bika minal-kasali wa sūʾil-kibar. Rabbi aʿūdhu bika min ʿadhābin fin-nāri wa ʿadhābin fil-qabr.",
    meaning:
      "Evening has come to us and all dominion belongs to Allah. Praise is His; none deserves worship but Him alone, without partner, and He has power over everything. My Lord, I ask for the good of this night and what follows, and seek refuge from its harm, from laziness, from the misery of old age, and from punishment in the Fire and the grave.",
    meaningBn:
      "আমাদের সন্ধ্যা হলো, আর সব রাজত্ব আল্লাহর। প্রশংসা তাঁরই; তিনি একক, তাঁর কোনো শরিক নেই, তিনি সবকিছুর উপর ক্ষমতাবান। হে আমার রব, এই রাত ও এর পরের কল্যাণ চাই এবং এর অনিষ্ট, অলসতা, বার্ধক্যের কষ্ট, আগুনের শাস্তি ও কবরের শাস্তি থেকে আপনার আশ্রয় চাই।",
    ...MUSLIM("2723b"),
    note: "In the morning the opening becomes “Aṣbaḥnā wa aṣbaḥal-mulku lillāh”.",
    noteBn: "সকালে শুরুটা হবে “আসবাহনা ওয়া আসবাহাল মুলকু লিল্লাহ”।",
  },
  {
    id: "nothing-harms",
    title: "Morning and evening protection",
    titleBn: "সকাল-সন্ধ্যার সুরক্ষা",
    category: "Protection",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillāhil-ladhī lā yaḍurru maʿasmihī shayʾun fil-arḍi wa lā fis-samāʾ, wa huwas-samīʿul-ʿalīm.",
    meaning:
      "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm. He hears and knows all.",
    meaningBn:
      "আল্লাহর নামে, যাঁর নামের সঙ্গে আসমান-জমিনের কিছুই ক্ষতি করতে পারে না। তিনি সব শোনেন, সব জানেন।",
    ...ABU_DAWUD(5088),
    note: "Said three times in the morning and three times in the evening.",
    noteBn: "সকালে তিনবার ও সন্ধ্যায় তিনবার পড়া হয়।",
  },
  {
    id: "wellbeing",
    title: "Wellbeing in faith, family and wealth",
    titleBn: "দ্বীন, পরিবার ও সম্পদে নিরাপত্তা",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي",
    transliteration:
      "Allāhumma innī asʾalukal-ʿāfiyata fid-dunyā wal-ākhirah. Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyata fī dīnī wa dunyāya wa ahlī wa mālī.",
    meaning:
      "O Allah, I ask You for wellbeing in this life and the next. O Allah, I ask You for pardon and wellbeing in my faith, my worldly life, my family and my wealth.",
    meaningBn:
      "হে আল্লাহ, দুনিয়া ও আখিরাতে নিরাপত্তা চাই। হে আল্লাহ, আমার দ্বীন, দুনিয়া, পরিবার ও সম্পদে ক্ষমা ও নিরাপত্তা চাই।",
    ...ABU_DAWUD(5074),
    note: "The opening of a longer morning and evening dua; open the hadith for all of it.",
    noteBn: "সকাল-সন্ধ্যার দীর্ঘ দোয়ার শুরু; পুরোটা হাদিসে পড়ুন।",
  },
  // Eating, dressing, everyday moments
  {
    id: "forgot-bismillah",
    title: "Forgot to say Bismillah before eating",
    titleBn: "খাওয়ার শুরুতে বিসমিল্লাহ ভুলে গেলে",
    category: "Daily",
    arabic: "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",
    transliteration: "Bismillāhi awwalahū wa ākhirah.",
    meaning: "In the name of Allah, at its beginning and its end.",
    meaningBn: "আল্লাহর নামে—এর শুরুতে ও শেষে।",
    ...ABU_DAWUD(3767),
  },
  {
    id: "after-food",
    title: "After eating",
    titleBn: "খাওয়ার পর",
    category: "Gratitude",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Al-ḥamdu lillāhil-ladhī aṭʿamanī hādhā wa razaqanīhi min ghayri ḥawlim-minnī wa lā quwwah.",
    meaning:
      "Praise belongs to Allah, who fed me this and provided it without any power or strength of my own.",
    meaningBn:
      "সব প্রশংসা আল্লাহর, যিনি আমার কোনো শক্তি-সামর্থ্য ছাড়াই আমাকে এটি খাইয়েছেন ও রিজিক দিয়েছেন।",
    ...TIRMIDHI(3458),
  },
  {
    id: "new-clothes",
    title: "Wearing new clothes",
    titleBn: "নতুন পোশাক পরার সময়",
    category: "Gratitude",
    arabic:
      "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ",
    transliteration:
      "Allāhumma lakal-ḥamdu anta kasawtanīh, asʾaluka min khayrihī wa khayri mā ṣuniʿa lah, wa aʿūdhu bika min sharrihī wa sharri mā ṣuniʿa lah.",
    meaning:
      "O Allah, praise is Yours; You clothed me in this. I ask You for its good and the good it was made for, and seek refuge from its harm and the harm it was made for.",
    meaningBn:
      "হে আল্লাহ, প্রশংসা আপনার; আপনিই আমাকে এটি পরিয়েছেন। এর কল্যাণ ও এটি যে কল্যাণের জন্য তৈরি তা চাই, আর এর অনিষ্ট ও যে অনিষ্টের জন্য তৈরি তা থেকে আশ্রয় চাই।",
    ...ABU_DAWUD(4020),
  },
  {
    id: "sneezing",
    title: "Sneezing and replying",
    titleBn: "হাঁচি ও তার জবাব",
    category: "Daily",
    arabic:
      "الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    transliteration:
      "Al-ḥamdu lillāh.\nYarḥamukallāh.\nYahdīkumullāhu wa yuṣliḥu bālakum.",
    meaning:
      "The one who sneezes: Praise belongs to Allah. The one who hears: May Allah have mercy on you. The reply: May Allah guide you and set your affairs right.",
    meaningBn:
      "যিনি হাঁচি দিলেন: সব প্রশংসা আল্লাহর। যিনি শুনলেন: আল্লাহ আপনাকে দয়া করুন। তার জবাব: আল্লাহ আপনাদের হেদায়াত দিন ও অবস্থা সুন্দর করুন।",
    ...BUKHARI(6224),
  },
  {
    id: "anger",
    title: "When angry",
    titleBn: "রাগ হলে",
    category: "Patience",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ",
    transliteration: "Aʿūdhu billāhi minash-shayṭān.",
    meaning: "I seek refuge in Allah from Satan.",
    meaningBn: "শয়তান থেকে আল্লাহর আশ্রয় চাই।",
    ...BUKHARI(3282),
  },
  // Weather and travel
  {
    id: "rain",
    title: "When it rains",
    titleBn: "বৃষ্টি হলে",
    category: "Daily",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    transliteration: "Allāhumma ṣayyiban nāfiʿā.",
    meaning: "O Allah, make it a beneficial rain.",
    meaningBn: "হে আল্লাহ, একে উপকারী বৃষ্টি করুন।",
    ...BUKHARI(1032),
  },
  {
    id: "strong-wind",
    title: "In strong wind",
    titleBn: "ঝড়-বাতাসে",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنَّا نَسْأَلُكَ مِنْ خَيْرِ هَذِهِ الرِّيحِ وَخَيْرِ مَا فِيهَا وَخَيْرِ مَا أُمِرَتْ بِهِ وَنَعُوذُ بِكَ مِنْ شَرِّ هَذِهِ الرِّيحِ وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُمِرَتْ بِهِ",
    transliteration:
      "Allāhumma innā nasʾaluka min khayri hādhihir-rīḥi wa khayri mā fīhā wa khayri mā umirat bih, wa naʿūdhu bika min sharri hādhihir-rīḥi wa sharri mā fīhā wa sharri mā umirat bih.",
    meaning:
      "O Allah, we ask You for the good of this wind, the good it carries and the good it was sent with, and seek refuge from its harm, the harm it carries and the harm it was sent with.",
    meaningBn:
      "হে আল্লাহ, এই বাতাসের কল্যাণ, এতে যা আছে ও একে যে আদেশ দেওয়া হয়েছে তার কল্যাণ চাই; আর এর অনিষ্ট, এতে যা আছে ও একে যে আদেশ দেওয়া হয়েছে তার অনিষ্ট থেকে আশ্রয় চাই।",
    ...TIRMIDHI(2252),
  },
  {
    id: "travel",
    title: "Setting out on a journey",
    titleBn: "সফরে রওনা হলে",
    category: "Travel",
    arabic:
      "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ وَكَآبَةِ الْمَنْظَرِ وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
    transliteration:
      "Subḥānal-ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn. Allāhumma innā nasʾaluka fī safarinā hādhal-birra wat-taqwā, wa minal-ʿamali mā tarḍā. Allāhumma hawwin ʿalaynā safaranā hādhā waṭwi ʿannā buʿdah. Allāhumma antaṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl. Allāhumma innī aʿūdhu bika min waʿthāʾis-safar, wa kaʾābatil-manẓar, wa sūʾil-munqalabi fil-māli wal-ahl.",
    meaning:
      "Glory to the One who placed this at our service when we could not have mastered it; to our Lord we return. O Allah, grant us goodness, mindfulness and deeds that please You on this journey. Make it easy and its distance short. You are our companion on the road and the guardian of our family. Protect us from hardship, sorrowful sights and a bad return to our property and family.",
    meaningBn:
      "পবিত্র তিনি, যিনি একে আমাদের অধীন করেছেন, অথচ আমরা তা পারতাম না; আমরা আমাদের রবের কাছেই ফিরে যাব। হে আল্লাহ, এই সফরে নেকি, তাকওয়া ও আপনার পছন্দের আমল চাই। সফর সহজ করুন, দূরত্ব কমিয়ে দিন। আপনিই সফরের সঙ্গী ও পরিবারের অভিভাবক। সফরের কষ্ট, দুঃখজনক দৃশ্য এবং সম্পদ ও পরিবারে মন্দ প্রত্যাবর্তন থেকে আশ্রয় চাই।",
    ...MUSLIM("1342"),
    note: "Said after “Allāhu akbar” three times.",
    noteBn: "তিনবার “আল্লাহু আকবার” বলার পর পড়া হয়।",
  },
  {
    id: "returning-home",
    title: "Returning from a journey",
    titleBn: "সফর থেকে ফেরার সময়",
    category: "Travel",
    arabic: "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ",
    transliteration: "Āyibūna tāʾibūna ʿābidūna li-rabbinā ḥāmidūn.",
    meaning: "We return, repenting, worshipping and praising our Lord.",
    meaningBn:
      "আমরা ফিরছি—তাওবাকারী, ইবাদতকারী এবং আমাদের রবের প্রশংসাকারী হয়ে।",
    ...MUSLIM("1342"),
  },
  // Hard moments
  {
    id: "istikhara",
    title: "Istikhara — asking Allah to choose",
    titleBn: "ইস্তিখারা — সিদ্ধান্তে আল্লাহর সাহায্য",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِي الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي",
    transliteration:
      "Allāhumma innī astakhīruka biʿilmik, wa astaqdiruka biqudratik, wa asʾaluka min faḍlikal-ʿaẓīm, fa innaka taqdiru wa lā aqdir, wa taʿlamu wa lā aʿlam, wa anta ʿallāmul-ghuyūb. Allāhumma in kunta taʿlamu anna hādhal-amra khayrul-lī fī dīnī wa maʿāshī wa ʿāqibati amrī, faqdurhu lī wa yassirhu lī thumma bārik lī fīh. Wa in kunta taʿlamu anna hādhal-amra sharrul-lī fī dīnī wa maʿāshī wa ʿāqibati amrī, faṣrifhu ʿannī waṣrifnī ʿanh, waqdur liyal-khayra ḥaythu kān, thumma arḍinī.",
    meaning:
      "O Allah, I ask You to choose for me by Your knowledge and to enable me by Your power. You are able and I am not; You know and I do not. If this matter is good for my faith, my living and my end, decree it, ease it and bless it. If it is bad for them, turn it from me and me from it, decree good for me wherever it is, and make me content with it.",
    meaningBn:
      "হে আল্লাহ, আপনার জ্ঞানে আমার জন্য কল্যাণ বেছে দিন এবং আপনার ক্ষমতায় আমাকে সামর্থ্য দিন। আপনি পারেন, আমি পারি না; আপনি জানেন, আমি জানি না। এ কাজ আমার দ্বীন, জীবিকা ও পরিণামের জন্য ভালো হলে তা নির্ধারণ করুন, সহজ করুন ও বরকত দিন। মন্দ হলে তা আমার থেকে ও আমাকে তা থেকে ফিরিয়ে দিন, যেখানে কল্যাণ আছে তা দিন এবং তাতে আমাকে সন্তুষ্ট করুন।",
    ...BUKHARI(6382),
    note: "Pray two voluntary rak‘ahs first, and name your matter in place of “this matter”.",
    noteBn:
      "আগে দুই রাকআত নফল সালাত পড়ুন এবং “এই কাজ” বলার জায়গায় নিজের বিষয়টি উল্লেখ করুন।",
  },
  {
    id: "distress",
    title: "In distress",
    titleBn: "কঠিন বিপদে",
    category: "Patience",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    transliteration:
      "Lā ilāha illallāhul-ʿaẓīmul-ḥalīm. Lā ilāha illallāhu rabbul-ʿarshil-ʿaẓīm. Lā ilāha illallāhu rabbus-samāwāti wa rabbul-arḍi wa rabbul-ʿarshil-karīm.",
    meaning:
      "None deserves worship but Allah, the Great, the Forbearing; Lord of the mighty Throne; Lord of the heavens, Lord of the earth and Lord of the noble Throne.",
    meaningBn:
      "আল্লাহ ছাড়া কোনো উপাস্য নেই—তিনি মহান, সহনশীল; তিনি মহান আরশের রব; তিনি আসমানসমূহের রব, জমিনের রব ও সম্মানিত আরশের রব।",
    ...BUKHARI(6346),
  },
  {
    id: "calamity",
    title: "When loss or calamity strikes",
    titleBn: "বিপদ বা প্রিয়জন হারালে",
    category: "Patience",
    arabic:
      "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    transliteration:
      "Innā lillāhi wa innā ilayhi rājiʿūn. Allāhumma’jurnī fī muṣībatī wa akhlif lī khayram-minhā.",
    meaning:
      "We belong to Allah and to Him we return. O Allah, reward me in my loss and give me something better in its place.",
    meaningBn:
      "আমরা আল্লাহর এবং তাঁর কাছেই ফিরে যাব। হে আল্লাহ, আমার বিপদে প্রতিদান দিন এবং এর বদলে আরও ভালো কিছু দিন।",
    ...MUSLIM("918a"),
  },
  {
    id: "debt",
    title: "Relief from debt",
    titleBn: "ঋণমুক্তির দোয়া",
    category: "Provision",
    arabic:
      "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    transliteration:
      "Allāhummakfinī biḥalālika ʿan ḥarāmik, wa aghninī bifaḍlika ʿamman siwāk.",
    meaning:
      "O Allah, let what You made lawful be enough for me without the unlawful, and by Your bounty free me from needing anyone but You.",
    meaningBn:
      "হে আল্লাহ, হারামের বদলে আপনার হালালই আমার জন্য যথেষ্ট করুন এবং আপনার অনুগ্রহে আপনি ছাড়া সবার মুখাপেক্ষিতা থেকে মুক্ত করুন।",
    ...TIRMIDHI(3563),
  },
  // Family, illness, farewell
  {
    id: "newly-married",
    title: "For a newly married couple",
    titleBn: "নবদম্পতির জন্য",
    category: "Family",
    arabic:
      "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    transliteration:
      "Bārakallāhu laka wa bāraka ʿalayka wa jamaʿa baynakumā fī khayr.",
    meaning:
      "May Allah bless you, send blessings upon you, and bring you both together in goodness.",
    meaningBn:
      "আল্লাহ আপনাকে বরকত দিন, আপনার উপর বরকত নাজিল করুন এবং আপনাদের দুজনকে কল্যাণে একত্র রাখুন।",
    ...ABU_DAWUD(2130),
  },
  {
    id: "protect-children",
    title: "Protection for children",
    titleBn: "সন্তানের সুরক্ষা",
    category: "Family",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    transliteration:
      "Aʿūdhu bikalimātillāhit-tāmmah, min kulli shayṭānin wa hāmmah, wa min kulli ʿaynin lāmmah.",
    meaning:
      "I seek refuge in Allah’s perfect words from every devil, every harmful creature and every envious eye.",
    meaningBn:
      "আল্লাহর পরিপূর্ণ বাণীর মাধ্যমে প্রত্যেক শয়তান, ক্ষতিকর প্রাণী ও বদনজর থেকে আশ্রয় চাই।",
    ...BUKHARI(3371),
    note: "The Prophet ﷺ sought this protection for his grandsons Hasan and Husayn.",
    noteBn: "নবী ﷺ তাঁর নাতি হাসান ও হুসাইনের (রা.) জন্য এভাবে আশ্রয় চাইতেন।",
  },
  {
    id: "visiting-sick",
    title: "Visiting someone who is ill",
    titleBn: "রোগী দেখতে গেলে",
    category: "Family",
    arabic: "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ",
    transliteration: "Lā baʾsa ṭahūrun in shāʾ Allāh.",
    meaning: "No harm; may it be a purification, if Allah wills.",
    meaningBn: "ভয় নেই, আল্লাহ চাইলে এটি গুনাহ থেকে পবিত্রতার কারণ হবে।",
    ...BUKHARI(5656),
  },
  {
    id: "asking-cure",
    title: "Asking Allah to cure someone",
    titleBn: "রোগীর আরোগ্যের জন্য",
    category: "Family",
    arabic:
      "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
    transliteration: "Asʾalullāhal-ʿaẓīma rabbal-ʿarshil-ʿaẓīmi an yashfiyak.",
    meaning: "I ask Allah the Great, Lord of the mighty Throne, to cure you.",
    meaningBn: "মহান আল্লাহ, মহান আরশের রবের কাছে চাই, তিনি আপনাকে সুস্থ করুন।",
    ...ABU_DAWUD(3106),
    note: "Said seven times beside the person. Seek medical care as well.",
    noteBn: "রোগীর পাশে সাতবার পড়া হয়। চিকিৎসাও নিন।",
  },
  {
    id: "body-pain",
    title: "When something hurts",
    titleBn: "শরীরে ব্যথা হলে",
    category: "Protection",
    arabic: "أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
    transliteration:
      "Aʿūdhu billāhi wa qudratihī min sharri mā ajidu wa uḥādhir.",
    meaning:
      "I seek refuge in Allah and His power from the harm of what I feel and fear.",
    meaningBn:
      "আমি যা অনুভব করছি ও যার আশঙ্কা করছি, তার অনিষ্ট থেকে আল্লাহ ও তাঁর ক্ষমতার আশ্রয় চাই।",
    ...MUSLIM("2202"),
    note: "Place your hand where it hurts, say “Bismillāh” three times, then this seven times. Seek medical care as well.",
    noteBn:
      "ব্যথার জায়গায় হাত রেখে তিনবার “বিসমিল্লাহ”, তারপর এটি সাতবার পড়া হয়। চিকিৎসাও নিন।",
  },
  {
    id: "for-the-deceased",
    title: "For the living and the dead (funeral prayer)",
    titleBn: "জীবিত ও মৃতদের জন্য (জানাযার দোয়া)",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ",
    transliteration:
      "Allāhummaghfir liḥayyinā wa mayyitinā, wa shāhidinā wa ghāʾibinā, wa ṣaghīrinā wa kabīrinā, wa dhakarinā wa unthānā. Allāhumma man aḥyaytahū minnā fa aḥyihī ʿalal-islām, wa man tawaffaytahū minnā fatawaffahū ʿalal-īmān.",
    meaning:
      "O Allah, forgive our living and our dead, those present and absent, our young and old, our men and women. Whoever You keep alive, keep on Islam; whoever You take, take in faith.",
    meaningBn:
      "হে আল্লাহ, আমাদের জীবিত ও মৃত, উপস্থিত ও অনুপস্থিত, ছোট ও বড়, পুরুষ ও নারীদের ক্ষমা করুন। যাকে জীবিত রাখবেন তাকে ইসলামের উপর রাখুন, যাকে মৃত্যু দেবেন তাকে ঈমানের সঙ্গে দিন।",
    ...TIRMIDHI(1024),
  },
  {
    id: "visiting-graves",
    title: "Visiting graves",
    titleBn: "কবর যিয়ারতের সময়",
    category: "Hereafter",
    arabic:
      "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ",
    transliteration:
      "As-salāmu ʿalaykum ahlad-diyāri minal-muʾminīna wal-muslimīn, wa innā in shāʾ Allāhu lalāḥiqūn, asʾalullāha lanā wa lakumul-ʿāfiyah.",
    meaning:
      "Peace be upon you, believers and Muslims of these dwellings. If Allah wills, we will join you. I ask Allah for wellbeing for us and for you.",
    meaningBn:
      "হে এই গৃহসমূহের মুমিন ও মুসলিম অধিবাসীরা, আপনাদের উপর শান্তি হোক। আল্লাহ চাইলে আমরাও আপনাদের সঙ্গে মিলিত হব। আমাদের ও আপনাদের জন্য আল্লাহর কাছে নিরাপত্তা চাই।",
    ...MUSLIM("975"),
  },
  // Ramadan
  {
    id: "breaking-fast",
    title: "Breaking the fast (iftar)",
    titleBn: "ইফতারের সময়",
    category: "Worship",
    arabic:
      "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    transliteration:
      "Dhahabaẓ-ẓamaʾu wabtallatil-ʿurūqu wa thabatal-ajru in shāʾ Allāh.",
    meaning:
      "Thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.",
    meaningBn:
      "পিপাসা দূর হলো, শিরাগুলো সিক্ত হলো এবং আল্লাহ চাইলে সওয়াব স্থির হলো।",
    ...ABU_DAWUD(2357),
  },
  {
    id: "laylat-al-qadr",
    title: "Laylatul Qadr",
    titleBn: "লাইলাতুল কদরে",
    category: "Forgiveness",
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    transliteration: "Allāhumma innaka ʿafuwwun tuḥibbul-ʿafwa faʿfu ʿannī.",
    meaning: "O Allah, You pardon and love to pardon, so pardon me.",
    meaningBn:
      "হে আল্লাহ, আপনি ক্ষমাশীল, ক্ষমা করতে ভালোবাসেন; আমাকে ক্ষমা করুন।",
    ...IBN_MAJAH(3850),
  },
  // Broad requests
  {
    id: "steadfast-heart",
    title: "A heart firm in faith",
    titleBn: "দ্বীনের উপর অটল হৃদয়",
    category: "Guidance",
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    transliteration: "Yā muqallibal-qulūbi thabbit qalbī ʿalā dīnik.",
    meaning: "O Turner of hearts, keep my heart firm on Your religion.",
    meaningBn:
      "হে হৃদয় পরিবর্তনকারী, আমার হৃদয়কে আপনার দ্বীনের উপর অটল রাখুন।",
    ...TIRMIDHI(2140),
  },
  {
    id: "useful-knowledge",
    title: "Refuge from knowledge that does not benefit",
    titleBn: "অনুপকারী জ্ঞান থেকে আশ্রয়",
    category: "Knowledge",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ وَمِنْ قَلْبٍ لَا يَخْشَعُ وَمِنْ نَفْسٍ لَا تَشْبَعُ وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    transliteration:
      "Allāhumma innī aʿūdhu bika min ʿilmil-lā yanfaʿ, wa min qalbil-lā yakhshaʿ, wa min nafsil-lā tashbaʿ, wa min daʿwatil-lā yustajābu lahā.",
    meaning:
      "O Allah, protect me from knowledge that brings no benefit, a heart without humility, a self never satisfied and a prayer that is not answered.",
    meaningBn:
      "হে আল্লাহ, যে জ্ঞান উপকার করে না, যে হৃদয় বিনয়ী হয় না, যে মন তৃপ্ত হয় না এবং যে দোয়া কবুল হয় না—তা থেকে আশ্রয় চাই।",
    ...MUSLIM("2722"),
  },
  {
    id: "lasting-blessings",
    title: "Keeping Allah’s blessings",
    titleBn: "নিয়ামত ধরে রাখা",
    category: "Gratitude",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ وَتَحَوُّلِ عَافِيَتِكَ وَفُجَاءَةِ نِقْمَتِكَ وَجَمِيعِ سَخَطِكَ",
    transliteration:
      "Allāhumma innī aʿūdhu bika min zawāli niʿmatik, wa taḥawwuli ʿāfiyatik, wa fujāʾati niqmatik, wa jamīʿi sakhaṭik.",
    meaning:
      "O Allah, protect me from losing Your blessings, from a change in the wellbeing You gave, from sudden punishment and from all that displeases You.",
    meaningBn:
      "হে আল্লাহ, আপনার নিয়ামত চলে যাওয়া, নিরাপত্তা বদলে যাওয়া, হঠাৎ শাস্তি ও আপনার সব অসন্তুষ্টি থেকে আশ্রয় চাই।",
    ...MUSLIM("2739"),
  },
  {
    id: "faith-life-hereafter",
    title: "Goodness in faith, life and the Hereafter",
    titleBn: "দ্বীন, দুনিয়া ও আখিরাতের কল্যাণ",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ",
    transliteration:
      "Allāhumma aṣliḥ lī dīnil-ladhī huwa ʿiṣmatu amrī, wa aṣliḥ lī dunyāyal-latī fīhā maʿāshī, wa aṣliḥ lī ākhiratil-latī fīhā maʿādī, wajʿalil-ḥayāta ziyādatal-lī fī kulli khayr, wajʿalil-mawta rāḥatal-lī min kulli sharr.",
    meaning:
      "O Allah, set right my religion, which guards my affairs; my worldly life, in which I live; and my Hereafter, to which I return. Make life an increase in every good and death a rest from every evil.",
    meaningBn:
      "হে আল্লাহ, আমার দ্বীন ঠিক করে দিন, যা আমার সব বিষয়ের রক্ষাকবচ; দুনিয়া ঠিক করে দিন, যেখানে আমার জীবিকা; আখিরাত ঠিক করে দিন, যেখানে আমার প্রত্যাবর্তন। জীবনকে সব কল্যাণ বৃদ্ধির এবং মৃত্যুকে সব অনিষ্ট থেকে শান্তির কারণ করুন।",
    ...MUSLIM("2720"),
  },
  {
    id: "all-good",
    title: "Asking for all good",
    titleBn: "সব কল্যাণ চাওয়া",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ",
    transliteration:
      "Allāhumma innī asʾaluka minal-khayri kullih, ʿājilihī wa ājilih, mā ʿalimtu minhu wa mā lam aʿlam. Wa aʿūdhu bika minash-sharri kullih, ʿājilihī wa ājilih, mā ʿalimtu minhu wa mā lam aʿlam.",
    meaning:
      "O Allah, I ask You for all good, near and far, known to me and unknown; and I seek refuge from all evil, near and far, known to me and unknown.",
    meaningBn:
      "হে আল্লাহ, সব কল্যাণ চাই—নিকট ও দূরের, যা জানি ও যা জানি না। আর সব অকল্যাণ থেকে আশ্রয় চাই—নিকট ও দূরের, যা জানি ও যা জানি না।",
    ...IBN_MAJAH(3846),
    note: "The opening of a longer dua taught to Aishah; open the hadith for all of it.",
    noteBn: "আয়েশা (রা.)-কে শেখানো দীর্ঘ দোয়ার শুরু; পুরোটা হাদিসে পড়ুন।",
  },
];
