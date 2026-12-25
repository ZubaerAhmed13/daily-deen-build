import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import type { SunnahDua } from "./sunnah-duas.ts";

/**
 * More supplications for daily life. Every Arabic wording is compared by tests
 * with the hadith it links to; meanings are this app's own brief explanations.
 */
const from = (source: string, ref: HadithRef) => ({
  source,
  hadith: HADITH_IDS[ref],
});

export const EVERYDAY_SUNNAH_DUAS: SunnahDua[] = [
  // Sleep and night
  {
    id: "last-words-at-night",
    title: "The last words before sleep",
    titleBn: "ঘুমের আগের শেষ কথা",
    category: "Daily",
    arabic:
      "اللَّهُمَّ أَسْلَمْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، اللَّهُمَّ آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
    transliteration:
      "Allāhumma aslamtu wajhī ilayk, wa fawwaḍtu amrī ilayk, wa aljaʾtu ẓahrī ilayk, raghbatan wa rahbatan ilayk, lā maljaʾa wa lā manjā minka illā ilayk. Allāhumma āmantu bikitābikal-ladhī anzalt, wa binabiyyikal-ladhī arsalt.",
    meaning:
      "O Allah, I submit my face to You, entrust my affairs to You and rely on You, in hope and in fear of You. There is no refuge or escape from You except to You. O Allah, I believe in the Book You sent down and the Prophet You sent.",
    meaningBn:
      "হে আল্লাহ, আমার চেহারা আপনার কাছে সমর্পণ করলাম, আমার বিষয় আপনার হাতে সঁপে দিলাম এবং আপনার উপর নির্ভর করলাম—আপনার প্রতি আশা ও ভয় নিয়ে। আপনার কাছ থেকে বাঁচার আশ্রয় শুধু আপনারই কাছে। হে আল্লাহ, আপনার নাযিল করা কিতাব ও আপনার পাঠানো নবীর উপর ঈমান এনেছি।",
    ...from("Sahih al-Bukhari 247", "bukhari:247"),
    note: "Make wudu, lie on your right side and let these be your last words.",
    noteBn: "ওজু করে ডান কাতে শুয়ে এগুলোকে শেষ কথা বানান।",
  },
  {
    id: "lying-down",
    title: "Lying down to sleep",
    titleBn: "শোয়ার সময়",
    category: "Daily",
    arabic:
      "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا، فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
    transliteration:
      "Bismika rabbī waḍaʿtu janbī, wa bika arfaʿuh. In amsakta nafsī farḥamhā, wa in arsaltahā faḥfaẓhā bimā taḥfaẓu bihī ʿibādakaṣ-ṣāliḥīn.",
    meaning:
      "In Your name, my Lord, I lie down, and by You I rise. If You keep my soul, have mercy on it; if You return it, protect it as You protect Your righteous servants.",
    meaningBn:
      "হে আমার রব, আপনার নামে শয়ন করলাম, আপনারই সাহায্যে উঠব। আমার প্রাণ রেখে দিলে তার উপর দয়া করুন; ফিরিয়ে দিলে যেভাবে আপনার নেক বান্দাদের রক্ষা করেন, সেভাবে তাকে রক্ষা করুন।",
    ...from("Sahih al-Bukhari 6320", "bukhari:6320"),
  },
  {
    id: "waking-at-night",
    title: "Waking up during the night",
    titleBn: "রাতে ঘুম ভেঙে গেলে",
    category: "Daily",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration:
      "Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulk, wa lahul-ḥamd, wa huwa ʿalā kulli shayʾin qadīr. Al-ḥamdu lillāh, wa subḥānallāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥawla wa lā quwwata illā billāh.",
    meaning:
      "There is no god but Allah alone, without partner. His is the dominion and His is the praise, and He has power over everything. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no strength or power except through Allah.",
    meaningBn:
      "আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই। রাজত্ব ও প্রশংসা তাঁরই, তিনি সবকিছুর উপর ক্ষমতাবান। সব প্রশংসা আল্লাহর, আল্লাহ পবিত্র, আল্লাহ ছাড়া কোনো উপাস্য নেই, আল্লাহ সবচেয়ে বড় এবং আল্লাহ ছাড়া কোনো শক্তি ও সামর্থ্য নেই।",
    ...from("Sahih al-Bukhari 1154", "bukhari:1154"),
    note: "Then ask for forgiveness or make any dua.",
    noteBn: "এরপর ক্ষমা চান বা যেকোনো দোয়া করুন।",
  },
  // Around the prayer
  {
    id: "light-everywhere",
    title: "Asking for light",
    titleBn: "নূর চাওয়া",
    category: "Worship",
    arabic:
      "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ يَسَارِي نُورًا، وَفَوْقِي نُورًا، وَتَحْتِي نُورًا، وَأَمَامِي نُورًا، وَخَلْفِي نُورًا، وَاجْعَلْ لِي نُورًا",
    transliteration:
      "Allāhummajʿal fī qalbī nūrā, wa fī baṣarī nūrā, wa fī samʿī nūrā, wa ʿan yamīnī nūrā, wa ʿan yasārī nūrā, wa fawqī nūrā, wa taḥtī nūrā, wa amāmī nūrā, wa khalfī nūrā, wajʿal lī nūrā.",
    meaning:
      "O Allah, put light in my heart, my sight and my hearing; light on my right and my left, above me and below me, in front of me and behind me; and give me light.",
    meaningBn:
      "হে আল্লাহ, আমার অন্তরে, দৃষ্টিতে ও শ্রবণে নূর দিন; আমার ডানে ও বামে, উপরে ও নিচে, সামনে ও পেছনে নূর দিন; আর আমাকে নূর দান করুন।",
    ...from("Sahih Muslim 763", "muslim:763a"),
  },
  {
    id: "after-fajr",
    title: "After the Fajr prayer",
    titleBn: "ফজরের সালাতের পর",
    category: "Worship",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration:
      "Allāhumma innī asʾaluka ʿilman nāfiʿā, wa rizqan ṭayyibā, wa ʿamalan mutaqabbalā.",
    meaning:
      "O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছে উপকারী জ্ঞান, পবিত্র রিজিক ও কবুল হওয়া আমল চাই।",
    ...from("Sunan Ibn Majah 925", "ibnmajah:925"),
  },
  {
    id: "after-witr",
    title: "After Witr",
    titleBn: "বিতরের পর",
    category: "Worship",
    arabic: "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ",
    transliteration: "Subḥānal-malikil-quddūs.",
    meaning: "Glory be to the King, the Most Holy.",
    meaningBn: "মহাপবিত্র বাদশাহ আল্লাহ পবিত্র।",
    ...from("Sunan an-Nasa’i 1699", "nasai:1699"),
    note: "Said three times; the third is drawn out.",
    noteBn: "তিনবার বলা হয়; তৃতীয়বার দীর্ঘ করে।",
  },
  {
    id: "sujud-recitation",
    title: "In the prostration of recitation",
    titleBn: "তিলাওয়াতের সিজদায়",
    category: "Worship",
    arabic:
      "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ",
    transliteration:
      "Sajada wajhiya lilladhī khalaqahū wa shaqqa samʿahū wa baṣarahū biḥawlihī wa quwwatih.",
    meaning:
      "My face has prostrated to the One who created it and opened its hearing and sight by His strength and power.",
    meaningBn:
      "আমার চেহারা তাঁর জন্য সিজদা করেছে, যিনি একে সৃষ্টি করেছেন এবং নিজ শক্তি ও ক্ষমতায় এর শ্রবণ ও দৃষ্টি খুলে দিয়েছেন।",
    ...from("Jami‘ at-Tirmidhi 580", "tirmidhi:580"),
  },
  {
    id: "refuge-in-pleasure",
    title: "Refuge in Allah’s pleasure",
    titleBn: "আল্লাহর সন্তুষ্টির আশ্রয়",
    category: "Worship",
    arabic:
      "اللَّهُمَّ أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ لَا أُحْصِي ثَنَاءً عَلَيْكَ أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ",
    transliteration:
      "Allāhumma aʿūdhu biriḍāka min sakhaṭik, wa bimuʿāfātika min ʿuqūbatik, wa aʿūdhu bika mink, lā uḥṣī thanāʾan ʿalayk, anta kamā athnayta ʿalā nafsik.",
    meaning:
      "O Allah, I seek refuge in Your pleasure from Your anger, in Your pardon from Your punishment, and in You from You. I cannot praise You enough; You are as You have praised Yourself.",
    meaningBn:
      "হে আল্লাহ, আপনার সন্তুষ্টির মাধ্যমে আপনার ক্রোধ থেকে, আপনার ক্ষমার মাধ্যমে আপনার শাস্তি থেকে এবং আপনারই মাধ্যমে আপনার থেকে আশ্রয় চাই। আপনার প্রশংসা গুনে শেষ করতে পারি না; আপনি তেমনই, যেমন নিজের প্রশংসা নিজে করেছেন।",
    ...from("Sahih Muslim 486", "muslim:486"),
    note: "The Prophet ﷺ was heard saying this in sujud at night.",
    noteBn: "নবী ﷺ-কে রাতে সিজদায় এটি বলতে শোনা গেছে।",
  },
  // At home and with people
  {
    id: "for-your-host",
    title: "For someone who gave you food",
    titleBn: "যিনি খাইয়েছেন তাঁর জন্য",
    category: "Daily",
    arabic:
      "اللَّهُمَّ بَارِكْ لَهُمْ فِي مَا رَزَقْتَهُمْ وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ",
    transliteration:
      "Allāhumma bārik lahum fī mā razaqtahum, waghfir lahum warḥamhum.",
    meaning:
      "O Allah, bless them in what You have provided for them, forgive them and have mercy on them.",
    meaningBn:
      "হে আল্লাহ, তাদের যে রিজিক দিয়েছেন তাতে বরকত দিন, তাদের ক্ষমা করুন এবং তাদের উপর দয়া করুন।",
    ...from("Sahih Muslim 2042", "muslim:2042"),
  },
  {
    id: "iftar-at-hosts",
    title: "Breaking the fast at someone’s home",
    titleBn: "কারও বাড়িতে ইফতার করলে",
    category: "Daily",
    arabic:
      "أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ",
    transliteration:
      "Afṭara ʿindakumuṣ-ṣāʾimūn, wa akala ṭaʿāmakumul-abrār, wa ṣallat ʿalaykumul-malāʾikah.",
    meaning:
      "May those who fast break their fast with you, may the righteous eat your food and may the angels pray for you.",
    meaningBn:
      "রোজাদাররা আপনাদের কাছে ইফতার করুক, নেককাররা আপনাদের খাবার খাক এবং ফেরেশতারা আপনাদের জন্য দোয়া করুক।",
    ...from("Sunan Abi Dawud 3854", "abudawud:3854"),
  },
  {
    id: "thanking-someone",
    title: "Thanking someone",
    titleBn: "কাউকে ধন্যবাদ জানাতে",
    category: "Daily",
    arabic: "جَزَاكَ اللَّهُ خَيْرًا",
    transliteration: "Jazākallāhu khayrā.",
    meaning: "May Allah reward you with good.",
    meaningBn: "আল্লাহ আপনাকে উত্তম প্রতিদান দিন।",
    ...from("Jami‘ at-Tirmidhi 2035", "tirmidhi:2035"),
    note: "To a woman: jazākillāhu khayrā.",
    noteBn: "নারীকে বলতে: জাযাকিল্লাহু খাইরান।",
  },
  {
    id: "loved-for-allah",
    title: "When someone says they love you for Allah",
    titleBn: "কেউ আল্লাহর জন্য ভালোবাসার কথা জানালে",
    category: "Daily",
    arabic: "أَحَبَّكَ الَّذِي أَحْبَبْتَنِي لَهُ",
    transliteration: "Aḥabbakal-ladhī aḥbabtanī lah.",
    meaning: "May the One for whose sake you love me love you.",
    meaningBn: "যাঁর জন্য আপনি আমাকে ভালোবাসেন, তিনি আপনাকে ভালোবাসুন।",
    ...from("Sunan Abi Dawud 5125", "abudawud:5125"),
  },
  {
    id: "end-of-gathering",
    title: "Before leaving a gathering",
    titleBn: "মজলিস থেকে ওঠার আগে",
    category: "Daily",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    transliteration:
      "Subḥānakallāhumma wa biḥamdik, ashhadu al-lā ilāha illā ant, astaghfiruka wa atūbu ilayk.",
    meaning:
      "Glory and praise be to You, O Allah. I testify that there is no god but You. I ask Your forgiveness and turn to You in repentance.",
    meaningBn:
      "হে আল্লাহ, আপনি পবিত্র ও প্রশংসিত। সাক্ষ্য দিচ্ছি, আপনি ছাড়া কোনো উপাস্য নেই। আপনার কাছে ক্ষমা চাই ও তাওবা করি।",
    ...from("Jami‘ at-Tirmidhi 3433", "tirmidhi:3433"),
  },
  {
    id: "seeing-hardship",
    title: "Seeing someone in hardship",
    titleBn: "কাউকে বিপদগ্রস্ত দেখলে",
    category: "Gratitude",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا",
    transliteration:
      "Al-ḥamdu lillāhil-ladhī ʿāfānī mimmab-talāka bih, wa faḍḍalanī ʿalā kathīrim-mimman khalaqa tafḍīlā.",
    meaning:
      "Praise be to Allah, who has spared me what He has tested you with and favoured me over many of those He created.",
    meaningBn:
      "সব প্রশংসা আল্লাহর, যিনি তোমাকে যা দিয়ে পরীক্ষা করেছেন তা থেকে আমাকে নিরাপদ রেখেছেন এবং তাঁর অনেক সৃষ্টির উপর আমাকে অনুগ্রহ দিয়েছেন।",
    ...from("Jami‘ at-Tirmidhi 3432", "tirmidhi:3432"),
    note: "Say it quietly, so the person is not hurt.",
    noteBn: "নিচু স্বরে বলুন, যেন তিনি কষ্ট না পান।",
  },
  // Family
  {
    id: "child-blessings",
    title: "Asking blessings for a child",
    titleBn: "সন্তানের জন্য বরকত চাওয়া",
    category: "Family",
    arabic:
      "اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ",
    transliteration:
      "Allāhumma akthir mālahū wa waladah, wa bārik lahū fīmā aʿṭaytah.",
    meaning:
      "O Allah, increase his wealth and children, and bless him in what You have given him.",
    meaningBn:
      "হে আল্লাহ, তার সম্পদ ও সন্তান বাড়িয়ে দিন এবং তাকে যা দিয়েছেন তাতে বরকত দিন।",
    ...from("Sahih al-Bukhari 6344", "bukhari:6344"),
    note: "The Prophet ﷺ prayed this for young Anas when his mother asked.",
    noteBn: "আনাস (রা.)-এর মায়ের অনুরোধে নবী ﷺ তাঁর জন্য এ দোয়া করেছিলেন।",
  },
  {
    id: "husband-and-wife",
    title: "Before husband and wife come together",
    titleBn: "স্বামী-স্ত্রী মিলনের আগে",
    category: "Family",
    arabic:
      "بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا",
    transliteration:
      "Bismillāh, Allāhumma jannibnash-shayṭān, wa jannibish-shayṭāna mā razaqtanā.",
    meaning:
      "In the name of Allah. O Allah, keep Satan away from us and from what You grant us.",
    meaningBn:
      "আল্লাহর নামে। হে আল্লাহ, শয়তানকে আমাদের থেকে এবং আমাদের যা দান করবেন তা থেকে দূরে রাখুন।",
    ...from("Sahih al-Bukhari 141", "bukhari:141"),
  },
  {
    id: "condolence",
    title: "Comforting someone who has lost a loved one",
    titleBn: "শোকাহত কাউকে সান্ত্বনা দিতে",
    category: "Patience",
    arabic:
      "إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى فَلْتَصْبِرْ وَلْتَحْتَسِبْ",
    transliteration:
      "Inna lillāhi mā akhadha wa lahū mā aʿṭā, wa kullu shayʾin ʿindahū biʾajalim-musammā, faltaṣbir waltaḥtasib.",
    meaning:
      "What Allah takes is His, and what He gives is His. Everything has an appointed time with Him. So be patient and hope for the reward.",
    meaningBn:
      "আল্লাহ যা নিয়েছেন তা তাঁরই, যা দিয়েছেন তাও তাঁরই। তাঁর কাছে সবকিছুর একটি নির্ধারিত সময় আছে। তাই ধৈর্য ধরুন ও সওয়াবের আশা রাখুন।",
    ...from("Sahih al-Bukhari 1284", "bukhari:1284"),
  },
  // Weather and sky
  {
    id: "asking-rain",
    title: "Asking for rain",
    titleBn: "বৃষ্টি চাওয়া",
    category: "Provision",
    arabic:
      "اللَّهُمَّ اسْقِنَا غَيْثًا مُغِيثًا مَرِيئًا مَرِيعًا نَافِعًا غَيْرَ ضَارٍّ عَاجِلًا غَيْرَ آجِلٍ",
    transliteration:
      "Allāhummasqinā ghaythan mughīthā, marīʾan marīʿā, nāfiʿan ghayra ḍārr, ʿājilan ghayra ājil.",
    meaning:
      "O Allah, give us rain that saves us, wholesome, plentiful and beneficial, not harmful, soon and without delay.",
    meaningBn:
      "হে আল্লাহ, আমাদের এমন বৃষ্টি দিন যা বিপদ দূর করে, তৃপ্তিকর, প্রাচুর্যময় ও উপকারী, ক্ষতিকর নয়; যা দ্রুত আসে, দেরিতে নয়।",
    ...from("Sunan Abi Dawud 1169", "abudawud:1169"),
  },
  {
    id: "after-rain",
    title: "After it has rained",
    titleBn: "বৃষ্টি হওয়ার পর",
    category: "Gratitude",
    arabic: "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ",
    transliteration: "Muṭirnā bifaḍlillāhi wa raḥmatih.",
    meaning: "We have been given rain by Allah’s grace and mercy.",
    meaningBn: "আল্লাহর অনুগ্রহ ও রহমতে আমরা বৃষ্টি পেয়েছি।",
    ...from("Sahih al-Bukhari 846", "bukhari:846"),
  },
  {
    id: "too-much-rain",
    title: "When there is too much rain",
    titleBn: "অতিবৃষ্টি হলে",
    category: "Protection",
    arabic:
      "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ",
    transliteration:
      "Allāhumma ḥawālaynā wa lā ʿalaynā. Allāhumma ʿalal-ākāmi waẓ-ẓirāb, wa buṭūnil-awdiyah, wa manābitish-shajar.",
    meaning:
      "O Allah, around us and not on us. O Allah, on the hills and mounds, in the valleys and where trees grow.",
    meaningBn:
      "হে আল্লাহ, আমাদের আশপাশে দিন, আমাদের উপর নয়। হে আল্লাহ, টিলা ও পাহাড়ে, উপত্যকার মাঝে এবং গাছ জন্মানোর জায়গায় দিন।",
    ...from("Sahih al-Bukhari 1014", "bukhari:1014"),
  },
  {
    id: "new-moon",
    title: "Seeing the new moon",
    titleBn: "নতুন চাঁদ দেখলে",
    category: "Daily",
    arabic:
      "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ",
    transliteration:
      "Allāhumma ahillahū ʿalaynā bil-amni wal-īmān, was-salāmati wal-islām, rabbī wa rabbukallāh.",
    meaning:
      "O Allah, let this moon rise over us with safety and faith, wellbeing and Islam. My Lord and your Lord is Allah.",
    meaningBn:
      "হে আল্লাহ, এই চাঁদ আমাদের উপর নিরাপত্তা ও ঈমান, শান্তি ও ইসলামের সঙ্গে উদিত করুন। আমার ও তোমার রব আল্লাহ।",
    ...from("Jami‘ at-Tirmidhi 3451", "tirmidhi:3451"),
  },
  // Travel and Hajj
  {
    id: "farewell-traveller",
    title: "Saying goodbye to a traveller",
    titleBn: "মুসাফিরকে বিদায় জানাতে",
    category: "Travel",
    arabic:
      "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ",
    transliteration: "Astawdiʿullāha dīnak, wa amānatak, wa khawātīma ʿamalik.",
    meaning:
      "I entrust to Allah your religion, your trusts and the last of your deeds.",
    meaningBn: "তোমার দ্বীন, আমানত ও শেষ আমল আল্লাহর হেফাজতে রাখলাম।",
    ...from("Sunan Abi Dawud 2600", "abudawud:2600"),
  },
  {
    id: "traveller-to-family",
    title: "What the traveller says to those who stay",
    titleBn: "যাঁরা থেকে যাচ্ছেন তাঁদের জন্য মুসাফিরের দোয়া",
    category: "Travel",
    arabic: "أَسْتَوْدِعُكَ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ",
    transliteration: "Astawdiʿukallāhal-ladhī lā taḍīʿu wadāʾiʿuh.",
    meaning: "I leave you in the care of Allah, whose trusts are never lost.",
    meaningBn:
      "তোমাকে আল্লাহর হেফাজতে রেখে যাচ্ছি, যাঁর কাছে রাখা আমানত কখনো নষ্ট হয় না।",
    ...from("Sunan Ibn Majah 2825", "ibnmajah:2825"),
  },
  {
    id: "talbiyah",
    title: "Talbiyah — for Hajj and Umrah",
    titleBn: "তালবিয়া — হজ ও উমরার জন্য",
    category: "Worship",
    arabic:
      "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
    transliteration:
      "Labbaykallāhumma labbayk, labbayka lā sharīka laka labbayk, innal-ḥamda wan-niʿmata laka wal-mulk, lā sharīka lak.",
    meaning:
      "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. All praise, blessings and dominion are Yours. You have no partner.",
    meaningBn:
      "আমি হাজির, হে আল্লাহ, আমি হাজির। আমি হাজির, আপনার কোনো শরিক নেই, আমি হাজির। সব প্রশংসা, নিয়ামত ও রাজত্ব আপনার। আপনার কোনো শরিক নেই।",
    ...from("Sahih al-Bukhari 1549", "bukhari:1549"),
  },
  // Hard times
  {
    id: "ever-living",
    title: "Asking for help by Allah’s mercy",
    titleBn: "আল্লাহর রহমতের উসিলায় সাহায্য চাওয়া",
    category: "Patience",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Yā ḥayyu yā qayyūm, biraḥmatika astaghīth.",
    meaning: "O Ever-Living, O Sustainer of all, by Your mercy I ask for help.",
    meaningBn:
      "হে চিরঞ্জীব, হে সবকিছুর ধারক, আপনার রহমতের উসিলায় সাহায্য চাই।",
    ...from("Jami‘ at-Tirmidhi 3524", "tirmidhi:3524"),
  },
  {
    id: "never-leave-me",
    title: "Do not leave me to myself",
    titleBn: "আমাকে আমার উপর ছেড়ে দেবেন না",
    category: "Patience",
    arabic:
      "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ وَأَصْلِحْ لِي شَأْنِي كُلَّهُ لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allāhumma raḥmataka arjū, falā takilnī ilā nafsī ṭarfata ʿayn, wa aṣliḥ lī shaʾnī kullah, lā ilāha illā ant.",
    meaning:
      "O Allah, it is Your mercy I hope for, so do not leave me to myself for the blink of an eye. Set right all my affairs. There is no god but You.",
    meaningBn:
      "হে আল্লাহ, আপনার রহমতেরই আশা করি; তাই চোখের পলকের জন্যও আমাকে আমার উপর ছেড়ে দেবেন না। আমার সব বিষয় ঠিক করে দিন। আপনি ছাড়া কোনো উপাস্য নেই।",
    ...from("Sunan Abi Dawud 5090", "abudawud:5090"),
  },
  {
    id: "allah-is-my-lord",
    title: "Allah is my Lord",
    titleBn: "আল্লাহই আমার রব",
    category: "Patience",
    arabic: "اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا",
    transliteration: "Allāhu Allāhu rabbī, lā ushriku bihī shayʾā.",
    meaning: "Allah, Allah is my Lord; I do not associate anything with Him.",
    meaningBn: "আল্লাহ, আল্লাহই আমার রব; তাঁর সঙ্গে কোনো কিছুকে শরিক করি না।",
    ...from("Sunan Abi Dawud 1525", "abudawud:1525"),
  },
  {
    id: "allah-is-enough",
    title: "Allah is enough for us",
    titleBn: "আল্লাহই আমাদের জন্য যথেষ্ট",
    category: "Patience",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    transliteration: "Ḥasbunallāhu wa niʿmal-wakīl.",
    meaning: "Allah is enough for us, and He is the best to trust in.",
    meaningBn: "আল্লাহই আমাদের জন্য যথেষ্ট, তিনি কতই না উত্তম অভিভাবক।",
    ...from("Jami‘ at-Tirmidhi 2431", "tirmidhi:2431"),
  },
  {
    id: "fearing-people",
    title: "When you fear harm from people",
    titleBn: "মানুষের ক্ষতির ভয় হলে",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ",
    transliteration:
      "Allāhumma innā najʿaluka fī nuḥūrihim, wa naʿūdhu bika min shurūrihim.",
    meaning:
      "O Allah, we place You before them, and we seek refuge in You from their evil.",
    meaningBn:
      "হে আল্লাহ, তাদের মোকাবিলায় আপনাকে রাখছি এবং তাদের অনিষ্ট থেকে আপনার আশ্রয় চাই।",
    ...from("Sunan Abi Dawud 1537", "abudawud:1537"),
  },
  // Protection
  {
    id: "hard-trials",
    title: "Refuge from hard trials",
    titleBn: "কঠিন বিপদ থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "أَعُوذُ بِاللَّهِ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ",
    transliteration:
      "Aʿūdhu billāhi min jahdil-balāʾ, wa darakish-shaqāʾ, wa sūʾil-qaḍāʾ, wa shamātatil-aʿdāʾ.",
    meaning:
      "I seek refuge in Allah from severe trials, from misery, from a bad outcome and from enemies rejoicing over me.",
    meaningBn:
      "আমি আল্লাহর আশ্রয় চাই কঠিন বিপদ থেকে, দুর্ভাগ্য থেকে, মন্দ পরিণতি থেকে এবং শত্রুদের আনন্দ থেকে।",
    ...from("Sahih al-Bukhari 6347", "bukhari:6347"),
    note: "The Prophet ﷺ told us to seek refuge from these four; the first words turn his instruction into a dua.",
    noteBn:
      "নবী ﷺ এই চারটি থেকে আশ্রয় চাইতে বলেছেন; প্রথম শব্দগুলো তাঁর নির্দেশকে দোয়ায় রূপ দেয়।",
  },
  {
    id: "serious-illness",
    title: "Refuge from serious illness",
    titleBn: "কঠিন রোগ থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-baraṣi wal-junūni wal-judhām, wa min sayyiʾil-asqām.",
    meaning:
      "O Allah, I seek refuge in You from skin disease, insanity, leprosy and evil illnesses.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছে শ্বেতরোগ, উন্মাদনা, কুষ্ঠ ও সব খারাপ রোগ থেকে আশ্রয় চাই।",
    ...from("Sunan Abi Dawud 1554", "abudawud:1554"),
  },
  {
    id: "poverty-and-injustice",
    title: "Refuge from poverty and injustice",
    titleBn: "দারিদ্র্য ও জুলুম থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ وَالْقِلَّةِ وَالذِّلَّةِ وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-faqri wal-qillati wadh-dhillah, wa aʿūdhu bika min an aẓlima aw uẓlam.",
    meaning:
      "O Allah, I seek refuge in You from poverty, scarcity and humiliation, and from wronging others or being wronged.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছে দারিদ্র্য, স্বল্পতা ও লাঞ্ছনা থেকে আশ্রয় চাই; আর জুলুম করা বা জুলুমের শিকার হওয়া থেকেও।",
    ...from("Sunan Abi Dawud 1544", "abudawud:1544"),
  },
  {
    id: "hunger-and-betrayal",
    title: "Refuge from hunger and betrayal",
    titleBn: "ক্ষুধা ও খিয়ানত থেকে আশ্রয়",
    category: "Provision",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ، فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ، فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-jūʿ, fa innahū biʾsaḍ-ḍajīʿ, wa aʿūdhu bika minal-khiyānah, fa innahā biʾsatil-biṭānah.",
    meaning:
      "O Allah, I seek refuge in You from hunger, for it is a bad companion at night, and from betrayal, for it is a bad thing to hide inside.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছে ক্ষুধা থেকে আশ্রয় চাই, কারণ তা মন্দ শয্যাসঙ্গী; আর খিয়ানত থেকে আশ্রয় চাই, কারণ তা অন্তরের মন্দ গোপন বিষয়।",
    ...from("Sunan Abi Dawud 1547", "abudawud:1547"),
  },
  {
    id: "my-own-deeds",
    title: "Refuge from the evil of my own deeds",
    titleBn: "নিজের কাজের অনিষ্ট থেকে আশ্রয়",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ",
    transliteration:
      "Allāhumma innī aʿūdhu bika min sharri mā ʿamiltu wa min sharri mā lam aʿmal.",
    meaning:
      "O Allah, I seek refuge in You from the evil of what I have done and of what I have not done.",
    meaningBn:
      "হে আল্লাহ, আমি যা করেছি এবং যা করিনি, তার অনিষ্ট থেকে আপনার আশ্রয় চাই।",
    ...from("Sahih Muslim 2716", "muslim:2716a"),
  },
  {
    id: "senses-and-heart",
    title: "Protecting my hearing, sight, tongue and heart",
    titleBn: "কান, চোখ, জিহ্বা ও অন্তরের হেফাজত",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي، وَمِنْ شَرِّ مَنِيِّي",
    transliteration:
      "Allāhumma innī aʿūdhu bika min sharri samʿī, wa min sharri baṣarī, wa min sharri lisānī, wa min sharri qalbī, wa min sharri maniyyī.",
    meaning:
      "O Allah, I seek refuge in You from the evil of my hearing, my sight, my tongue, my heart and my desire.",
    meaningBn:
      "হে আল্লাহ, আমার শ্রবণ, দৃষ্টি, জিহ্বা, অন্তর ও কামনার অনিষ্ট থেকে আপনার আশ্রয় চাই।",
    ...from("Sunan Abi Dawud 1551", "abudawud:1551"),
  },
  // Heart and character
  {
    id: "good-character",
    title: "Refuge from bad character",
    titleBn: "মন্দ চরিত্র থেকে আশ্রয়",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ وَالْأَعْمَالِ وَالْأَهْوَاءِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika min munkarātil-akhlāqi wal-aʿmāli wal-ahwāʾ.",
    meaning:
      "O Allah, I seek refuge in You from bad character, bad deeds and bad desires.",
    meaningBn:
      "হে আল্লাহ, মন্দ চরিত্র, মন্দ কাজ ও মন্দ কামনা থেকে আপনার আশ্রয় চাই।",
    ...from("Jami‘ at-Tirmidhi 3591", "tirmidhi:3591"),
  },
  {
    id: "turn-our-hearts",
    title: "Turn our hearts to obeying You",
    titleBn: "আমাদের অন্তর আপনার আনুগত্যে ফিরিয়ে দিন",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ",
    transliteration:
      "Allāhumma muṣarrifal-qulūb, ṣarrif qulūbanā ʿalā ṭāʿatik.",
    meaning: "O Allah, Turner of hearts, turn our hearts to obeying You.",
    meaningBn:
      "হে আল্লাহ, অন্তর পরিবর্তনকারী, আমাদের অন্তর আপনার আনুগত্যের দিকে ফিরিয়ে দিন।",
    ...from("Sahih Muslim 2655", "muslim:2655"),
  },
  {
    id: "i-have-submitted",
    title: "I have submitted to You",
    titleBn: "আপনার কাছে আত্মসমর্পণ করেছি",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ، لَا إِلَهَ إِلَّا أَنْتَ أَنْ تُضِلَّنِي",
    transliteration:
      "Allāhumma laka aslamt, wa bika āmant, wa ʿalayka tawakkalt, wa ilayka anabt, wa bika khāṣamt. Allāhumma innī aʿūdhu biʿizzatik, lā ilāha illā ant, an tuḍillanī.",
    meaning:
      "O Allah, I have submitted to You, believed in You, trusted You, turned to You, and argued only by Your help. O Allah, I seek refuge in Your might, there is no god but You, from being led astray.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছে আত্মসমর্পণ করেছি, আপনার উপর ঈমান এনেছি, আপনার উপর ভরসা করেছি, আপনার দিকে ফিরেছি এবং আপনার সাহায্যেই বিতর্ক করেছি। হে আল্লাহ, আপনি ছাড়া কোনো উপাস্য নেই; আপনার মর্যাদার আশ্রয় চাই, যেন আমাকে পথভ্রষ্ট না করেন।",
    ...from("Sahih Muslim 2717", "muslim:2717"),
  },
  {
    id: "pleased-with-allah",
    title: "Pleased with Allah as my Lord",
    titleBn: "রব হিসেবে আল্লাহতে সন্তুষ্ট",
    category: "Guidance",
    arabic:
      "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ رَسُولًا",
    transliteration:
      "Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bi Muḥammadin rasūlā.",
    meaning:
      "I am pleased with Allah as my Lord, Islam as my religion and Muhammad as my Messenger.",
    meaningBn:
      "রব হিসেবে আল্লাহতে, দ্বীন হিসেবে ইসলামে এবং রাসুল হিসেবে মুহাম্মদ ﷺ-এ আমি সন্তুষ্ট।",
    ...from("Sunan Abi Dawud 1529", "abudawud:1529"),
  },
  {
    id: "all-my-mistakes",
    title: "Forgiveness for every mistake",
    titleBn: "সব ভুলের ক্ষমা",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Allāhummaghfir lī mā qaddamtu wa mā akhkhart, wa mā asrartu wa mā aʿlant, antal-muqaddimu wa antal-muʾakhkhir, wa anta ʿalā kulli shayʾin qadīr.",
    meaning:
      "O Allah, forgive what I did before and what I do later, what I hid and what I did openly. You bring forward and You put back, and You have power over everything.",
    meaningBn:
      "হে আল্লাহ, আমার আগের ও পরের, গোপন ও প্রকাশ্য সব গুনাহ ক্ষমা করুন। আপনিই এগিয়ে দেন, আপনিই পিছিয়ে দেন এবং আপনি সবকিছুর উপর ক্ষমতাবান।",
    ...from("Sahih al-Bukhari 6398", "bukhari:6398"),
  },
  {
    id: "loving-allah",
    title: "Asking for Allah’s love",
    titleBn: "আল্লাহর ভালোবাসা চাওয়া",
    category: "Guidance",
    arabic:
      "وَأَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ، وَحُبَّ عَمَلٍ يُقَرِّبُ إِلَى حُبِّكَ",
    transliteration:
      "Wa asʾaluka ḥubbaka wa ḥubba may-yuḥibbuk, wa ḥubba ʿamaliy-yuqarribu ilā ḥubbik.",
    meaning:
      "I ask You for Your love, the love of those who love You, and the love of deeds that bring me closer to Your love.",
    meaningBn:
      "আপনার কাছে আপনার ভালোবাসা, যে আপনাকে ভালোবাসে তার ভালোবাসা এবং যে আমল আপনার ভালোবাসার কাছে নিয়ে যায় তার ভালোবাসা চাই।",
    ...from("Jami‘ at-Tirmidhi 3235", "tirmidhi:3235"),
    note: "The end of a longer dua; open the hadith for all of it.",
    noteBn: "একটি দীর্ঘ দোয়ার শেষ অংশ; পুরোটা হাদিসে পড়ুন।",
  },
  // Knowledge
  {
    id: "teach-me",
    title: "Benefit me by what You taught me",
    titleBn: "যা শিখিয়েছেন তা দিয়ে উপকার দিন",
    category: "Knowledge",
    arabic:
      "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي وَعَلِّمْنِي مَا يَنْفَعُنِي وَزِدْنِي عِلْمًا وَالْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ",
    transliteration:
      "Allāhummanfaʿnī bimā ʿallamtanī, wa ʿallimnī mā yanfaʿunī, wa zidnī ʿilmā, wal-ḥamdu lillāhi ʿalā kulli ḥāl.",
    meaning:
      "O Allah, benefit me by what You taught me, teach me what benefits me and increase me in knowledge. Praise be to Allah in every state.",
    meaningBn:
      "হে আল্লাহ, যা শিখিয়েছেন তা দিয়ে উপকার দিন, যা উপকার করবে তা শেখান এবং আমার জ্ঞান বাড়িয়ে দিন। সর্বাবস্থায় সব প্রশংসা আল্লাহর।",
    ...from("Sunan Ibn Majah 251", "ibnmajah:251"),
  },
  // Longer duas
  {
    id: "help-me",
    title: "Help me and do not help against me",
    titleBn: "আমাকে সাহায্য করুন, আমার বিরুদ্ধে নয়",
    category: "Patience",
    arabic:
      "رَبِّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ، وَانْصُرْنِي وَلَا تَنْصُرْ عَلَيَّ، وَامْكُرْ لِي وَلَا تَمْكُرْ عَلَيَّ، وَاهْدِنِي وَيَسِّرْ هُدَايَ إِلَيَّ، وَانْصُرْنِي عَلَى مَنْ بَغَى عَلَيَّ",
    transliteration:
      "Rabbi aʿinnī wa lā tuʿin ʿalayy, wanṣurnī wa lā tanṣur ʿalayy, wamkur lī wa lā tamkur ʿalayy, wahdinī wa yassir hudāya ilayy, wanṣurnī ʿalā mam-baghā ʿalayy.",
    meaning:
      "My Lord, help me and do not help against me. Support me and do not support others against me. Plan for me and not against me. Guide me and make guidance easy for me. Help me against those who wrong me.",
    meaningBn:
      "হে আমার রব, আমাকে সাহায্য করুন, আমার বিরুদ্ধে সাহায্য করবেন না। আমাকে সমর্থন দিন, আমার বিরুদ্ধে সমর্থন দেবেন না। আমার পক্ষে পরিকল্পনা করুন, আমার বিপক্ষে নয়। আমাকে পথ দেখান এবং তা আমার জন্য সহজ করুন। যে আমার উপর জুলুম করে, তার বিরুদ্ধে আমাকে সাহায্য করুন।",
    ...from("Sunan Abi Dawud 1510", "abudawud:1510"),
    note: "The first part of a longer dua; open the hadith for all of it.",
    noteBn: "একটি দীর্ঘ দোয়ার প্রথম অংশ; পুরোটা হাদিসে পড়ুন।",
  },
  {
    id: "for-all-of-us",
    title: "A dua for everyone in a gathering",
    titleBn: "মজলিসের সবার জন্য দোয়া",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ اقْسِمْ لَنَا مِنْ خَشْيَتِكَ مَا يَحُولُ بَيْنَنَا وَبَيْنَ مَعَاصِيكَ، وَمِنْ طَاعَتِكَ مَا تُبَلِّغُنَا بِهِ جَنَّتَكَ، وَمِنَ الْيَقِينِ مَا تُهَوِّنُ بِهِ عَلَيْنَا مُصِيبَاتِ الدُّنْيَا، وَمَتِّعْنَا بِأَسْمَاعِنَا وَأَبْصَارِنَا وَقُوَّتِنَا مَا أَحْيَيْتَنَا، وَاجْعَلْهُ الْوَارِثَ مِنَّا، وَاجْعَلْ ثَأْرَنَا عَلَى مَنْ ظَلَمَنَا، وَانْصُرْنَا عَلَى مَنْ عَادَانَا، وَلَا تَجْعَلْ مُصِيبَتَنَا فِي دِينِنَا، وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّنَا وَلَا مَبْلَغَ عِلْمِنَا، وَلَا تُسَلِّطْ عَلَيْنَا مَنْ لَا يَرْحَمُنَا",
    transliteration:
      "Allāhummaqsim lanā min khashyatika mā yaḥūlu baynanā wa bayna maʿāṣīk, wa min ṭāʿatika mā tuballighunā bihī jannatak, wa minal-yaqīni mā tuhawwinu bihī ʿalaynā muṣībātid-dunyā, wa mattiʿnā bi asmāʿinā wa abṣārinā wa quwwatinā mā aḥyaytanā, wajʿalhul-wāritha minnā, wajʿal thaʾranā ʿalā man ẓalamanā, wanṣurnā ʿalā man ʿādānā, wa lā tajʿal muṣībatanā fī dīninā, wa lā tajʿalid-dunyā akbara hamminā wa lā mablagha ʿilminā, wa lā tusalliṭ ʿalaynā mal-lā yarḥamunā.",
    meaning:
      "O Allah, give us such awe of You as keeps us from disobeying You, such obedience as brings us to Your Paradise and such certainty as makes the hardships of this world light. Let us enjoy our hearing, sight and strength as long as we live. Let our retaliation be only against those who wronged us, and help us against those who oppose us. Do not let hardship reach our religion. Do not make this world our greatest concern or the limit of our knowledge, and do not give power over us to those who show no mercy.",
    meaningBn:
      "হে আল্লাহ, আমাদের আপনার এমন ভয় দিন যা আপনার অবাধ্যতা থেকে বিরত রাখে, এমন আনুগত্য দিন যা আপনার জান্নাতে পৌঁছায় এবং এমন দৃঢ় বিশ্বাস দিন যা দুনিয়ার বিপদ সহজ করে। যত দিন বাঁচি, শ্রবণ, দৃষ্টি ও শক্তি থেকে উপকৃত হতে দিন। শুধু জালিমদের থেকেই আমাদের প্রতিশোধ হোক, আর শত্রুদের বিরুদ্ধে সাহায্য করুন। আমাদের দ্বীনে বিপদ দেবেন না। দুনিয়াকে আমাদের সবচেয়ে বড় চিন্তা ও জ্ঞানের শেষ সীমা বানাবেন না। যে আমাদের উপর দয়া করে না, তাকে আমাদের উপর ক্ষমতা দেবেন না।",
    ...from("Jami‘ at-Tirmidhi 3502", "tirmidhi:3502"),
  },
];
