import { LIFE_IDS } from "../hadith/links-life.ts";
import type { LifeRef } from "../hadith/links-life.ts";
import { HADITH_IDS } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import type { SunnahDua } from "./sunnah-duas.ts";

/**
 * For the moments people ask about most: a death, an illness, debt, doubt,
 * good and bad news. The Arabic is compared by tests with the hadith.
 */
const IDS = { ...HADITH_IDS, ...LIFE_IDS };
const from = (source: string, ref: HadithRef | LifeRef) => ({
  source,
  hadith: IDS[ref],
});

export const LIFE_SUNNAH_DUAS: SunnahDua[] = [
  {
    id: "after-a-death",
    title: "Right after someone has died",
    titleBn: "কেউ মারা গেলে সাথে সাথে",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِي وَلَهُ، وَأَعْقِبْنِي مِنْهُ عُقْبَى حَسَنَةً",
    transliteration: "Allāhummaghfir lī walah, waʾaʿqibnī minhu ʿuqbā ḥasanah.",
    meaning:
      "O Allah, forgive me and him, and give me a good outcome after him.",
    meaningBn:
      "হে আল্লাহ, আমাকে ও তাঁকে ক্ষমা করুন এবং তাঁর পরে আমাকে উত্তম পরিণাম দিন।",
    ...from("Sahih Muslim 919", "muslim:919a"),
    note: "For a woman who has died say “wa lahā” and “minhā”.",
    noteBn: "মৃত নারী হলে “ওয়া লাহা” ও “মিনহা” বলুন।",
  },
  {
    id: "closing-the-eyes",
    title: "When you close the eyes of the dead",
    titleBn: "মৃতের চোখ বন্ধ করার সময়",
    category: "Hereafter",
    arabic:
      "وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ، وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ الْعَالَمِينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ، وَنَوِّرْ لَهُ فِيهِ",
    transliteration:
      "Warfaʿ darajatahū fil-mahdiyyīn, wakhlufhu fī ʿaqibihī fil-ghābirīn, waghfir lanā walahū yā rabbal-ʿālamīn, wafsaḥ lahū fī qabrih, wanawwir lahū fīh.",
    meaning:
      "Raise his rank among the rightly guided and take care of those he leaves behind. Forgive us and him, Lord of the worlds. Make his grave wide for him and fill it with light.",
    meaningBn:
      "হিদায়াতপ্রাপ্তদের মধ্যে তাঁর মর্যাদা বাড়িয়ে দিন এবং তিনি যাদের রেখে গেছেন তাদের দেখাশোনা করুন। হে বিশ্বজগতের রব, আমাদের ও তাঁকে ক্ষমা করুন। তাঁর কবর প্রশস্ত করুন এবং তাতে আলো দিন।",
    ...from("Sahih Muslim 920", "muslim:920a"),
    note: "The Prophet ﷺ began with “O Allah, forgive Abu Salamah”: say the person’s own name there.",
    noteBn:
      "নবী ﷺ শুরু করেছিলেন “হে আল্লাহ, আবু সালামাকে ক্ষমা করুন” বলে; সেখানে মৃতের নাম বলুন।",
  },
  {
    id: "one-person-who-died",
    title: "For one person who has died",
    titleBn: "একজন মৃত ব্যক্তির জন্য",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ، وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ، وَأَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ",
    transliteration:
      "Allāhummaghfir lahū warḥamh, waʿāfihī waʿfu ʿanh, waʾakrim nuzulah, wawassiʿ mudkhalah, waghsilhu bil-māʾi wath-thalji wal-barad, wanaqqihī minal-khaṭāyā kamā naqqaytath-thawbal-abyaḍa minad-danas, waʾabdilhu dāran khayran min dārih, waʾahlan khayran min ahlih, wazawjan khayran min zawjih, waʾadkhilhul-jannah, waʾaʿidhhu min ʿadhābil-qabr.",
    meaning:
      "O Allah, forgive him and have mercy on him, keep him safe and pardon him. Honour his arrival and make his entrance wide. Wash him with water, snow and hail, and cleanse him of mistakes as You cleanse a white garment of dirt. Give him a home better than his home, a family better than his family and a spouse better than his spouse. Let him enter Paradise, and protect him from the punishment of the grave.",
    meaningBn:
      "হে আল্লাহ, তাঁকে ক্ষমা করুন ও রহম করুন, নিরাপদে রাখুন ও মাফ করুন। তাঁকে সম্মানের সাথে গ্রহণ করুন, তাঁর প্রবেশস্থল প্রশস্ত করুন। তাঁকে পানি, বরফ ও শিলা দিয়ে ধুয়ে দিন এবং ভুলত্রুটি থেকে এমন পরিষ্কার করুন, যেমন সাদা কাপড় ময়লা থেকে পরিষ্কার করেন। তাঁকে তাঁর ঘরের চেয়ে উত্তম ঘর, পরিবারের চেয়ে উত্তম পরিবার ও সঙ্গীর চেয়ে উত্তম সঙ্গী দিন। তাঁকে জান্নাতে নিন এবং কবরের আজাব থেকে রক্ষা করুন।",
    ...from("Sahih Muslim 963", "muslim:963b"),
    note: "These words are for a man. For a woman the endings change: “ighfir lahā warḥamhā wa ʿāfihā waʿfu ʿanhā”. You may also simply pray in your own language.",
    noteBn:
      "এই শব্দগুলো পুরুষের জন্য। নারীর জন্য শেষের অংশ বদলায়: “ইগফির লাহা ওয়ারহামহা ওয়া আফিহা ওয়া‘ফু আনহা”। নিজের ভাষাতেও দোয়া করা যায়।",
  },
  {
    id: "placing-in-the-grave",
    title: "Laying someone in the grave",
    titleBn: "কবরে রাখার সময়",
    category: "Hereafter",
    arabic: "بِسْمِ اللَّهِ وَعَلَى سُنَّةِ رَسُولِ اللَّهِ",
    transliteration: "Bismillāhi waʿalā sunnati rasūlillāh.",
    meaning:
      "In the name of Allah, and upon the way of the Messenger of Allah.",
    meaningBn: "আল্লাহর নামে এবং রাসুলুল্লাহ ﷺ-এর সুন্নাহ অনুযায়ী।",
    ...from("Sunan Abi Dawud 3213", "abudawud:3213"),
  },
  {
    id: "protection-for-the-dead",
    title: "Asking protection for someone who has died",
    titleBn: "মৃতের জন্য নিরাপত্তা চাওয়া",
    category: "Hereafter",
    arabic:
      "اللَّهُمَّ إِنَّ فُلَانَ ابْنَ فُلَانٍ فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهِ فِتْنَةَ الْقَبْرِ، وَعَذَابَ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَمْدِ، اللَّهُمَّ فَاغْفِرْ لَهُ وَارْحَمْهُ، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    transliteration:
      "Allāhumma inna fulānabna fulānin fī dhimmatika waḥabli jiwārik, faqihī fitnatal-qabr, waʿadhāban-nār, waʾanta ahlul-wafāʾi wal-ḥamd, Allāhumma faghfir lahū warḥamh, innaka antal-ghafūrur-raḥīm.",
    meaning:
      "O Allah, this person, child of this person, is in Your care and under Your protection. Guard him from the trial of the grave and the punishment of the Fire; You keep Your promise and all praise is Yours. O Allah, forgive him and have mercy on him; You are the Forgiving, the Merciful.",
    meaningBn:
      "হে আল্লাহ, অমুকের সন্তান অমুক আপনার জিম্মায় ও আপনার আশ্রয়ে আছে। তাকে কবরের পরীক্ষা ও জাহান্নামের আজাব থেকে রক্ষা করুন; আপনি ওয়াদা রক্ষাকারী ও প্রশংসার অধিকারী। হে আল্লাহ, তাকে ক্ষমা করুন ও দয়া করুন; নিশ্চয়ই আপনি ক্ষমাশীল, দয়ালু।",
    ...from("Sunan Abi Dawud 3202", "abudawud:3202"),
    note: "Instead of “fulān ibn fulān” say the name and the father’s name.",
    noteBn: "“ফুলান ইবনু ফুলান”-এর জায়গায় নাম ও বাবার নাম বলুন।",
  },
  {
    id: "all-the-graves",
    title: "For everyone in the graveyard",
    titleBn: "কবরস্থানের সবার জন্য",
    category: "Hereafter",
    arabic:
      "السَّلَامُ عَلَى أَهْلِ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَيَرْحَمُ اللَّهُ الْمُسْتَقْدِمِينَ مِنَّا وَالْمُسْتَأْخِرِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَلَاحِقُونَ",
    transliteration:
      "As-salāmu ʿalā ahlid-diyāri minal-muʾminīna wal-muslimīn, wayarḥamullāhul-mustaqdimīna minnā wal-mustaʾkhirīn, waʾinnā in shāʾallāhu bikum lalāḥiqūn.",
    meaning:
      "Peace be upon the people of these homes, believers and Muslims. May Allah have mercy on those of us who went ahead and those who come later. We will, if Allah wills, join you.",
    meaningBn:
      "এই ঘরগুলোর মুমিন ও মুসলিম অধিবাসীদের উপর শান্তি হোক। আমাদের মধ্যে যারা আগে গেছেন ও যারা পরে আসবেন, আল্লাহ সবার উপর দয়া করুন। আল্লাহ চাইলে আমরাও আপনাদের সাথে মিলিত হব।",
    ...from("Sahih Muslim 974", "muslim:974b"),
  },
  {
    id: "sudden-death",
    title: "Refuge from a sudden, hard death",
    titleBn: "আকস্মিক ও কঠিন মৃত্যু থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدْمِ، وَأَعُوذُ بِكَ مِنَ التَّرَدِّي، وَأَعُوذُ بِكَ مِنَ الْغَرَقِ وَالْحَرَقِ وَالْهَرَمِ، وَأَعُوذُ بِكَ أَنْ يَتَخَبَّطَنِي الشَّيْطَانُ عِنْدَ الْمَوْتِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-hadm, waʾaʿūdhu bika minat-taraddī, waʾaʿūdhu bika minal-gharaqi wal-ḥaraqi wal-haram, waʾaʿūdhu bika an yatakhabbaṭanish-shayṭānu ʿindal-mawt.",
    meaning:
      "O Allah, I seek refuge in You from being crushed and from falling, from drowning, burning and extreme old age, and from Satan leading me astray at death.",
    meaningBn:
      "হে আল্লাহ, আমি আপনার আশ্রয় চাই চাপা পড়া ও উপর থেকে পড়ে যাওয়া থেকে, ডুবে যাওয়া, পুড়ে যাওয়া ও চরম বার্ধক্য থেকে এবং মৃত্যুর সময় শয়তান আমাকে বিভ্রান্ত করা থেকে।",
    ...from("Sunan Abi Dawud 1552", "abudawud:1552"),
  },
  {
    id: "nightmare",
    title: "When you wake up afraid",
    titleBn: "রাতে ভয়ে ঘুম ভাঙলে",
    category: "Protection",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ",
    transliteration:
      "Aʿūdhu bikalimātillāhit-tāmmati min ghaḍabihī waʿiqābihī washarri ʿibādih, wamin hamazātish-shayāṭīni waʾan yaḥḍurūn.",
    meaning:
      "I seek refuge in the perfect words of Allah from His anger and His punishment, from the evil of His servants, and from the whispers of the devils and their coming to me.",
    meaningBn:
      "আমি আল্লাহর পূর্ণ বাণীর আশ্রয় চাই তাঁর রাগ ও শাস্তি থেকে, তাঁর বান্দাদের অনিষ্ট থেকে, শয়তানদের কুমন্ত্রণা ও আমার কাছে তাদের আসা থেকে।",
    ...from("Jami‘ at-Tirmidhi 3528", "tirmidhi:3528"),
  },
  {
    id: "jibril-ruqyah",
    title: "Reciting over someone who is ill",
    titleBn: "অসুস্থের উপর পড়ার দোয়া",
    category: "Protection",
    arabic:
      "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
    transliteration:
      "Bismillāhi arqīk, min kulli shayʾin yuʾdhīk, min sharri kulli nafsin aw ʿayni ḥāsid, Allāhu yashfīk, bismillāhi arqīk.",
    meaning:
      "In the name of Allah I recite over you, from everything that hurts you, from the evil of every soul or envious eye. May Allah heal you. In the name of Allah I recite over you.",
    meaningBn:
      "আল্লাহর নামে আপনার উপর পড়ছি, যা কিছু আপনাকে কষ্ট দেয় তা থেকে, প্রতিটি প্রাণ বা হিংসুক চোখের অনিষ্ট থেকে। আল্লাহ আপনাকে আরোগ্য দিন। আল্লাহর নামে আপনার উপর পড়ছি।",
    ...from("Sahih Muslim 2186", "muslim:2186"),
    note: "These are the words the angel Jibril said over the Prophet ﷺ.",
    noteBn: "ফেরেশতা জিবরাইল (আ.) নবী ﷺ-এর উপর এই কথাগুলো পড়েছিলেন।",
  },
  {
    id: "weak-and-lazy",
    title: "Refuge from weakness and laziness",
    titleBn: "অক্ষমতা ও অলসতা থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْهَرَمِ، وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-ʿajz, wal-kasal, wal-jubn, wal-haram, wal-bukhl, waʾaʿūdhu bika min ʿadhābil-qabr, waʾaʿūdhu bika min fitnatil-maḥyā wal-mamāt.",
    meaning:
      "O Allah, I seek refuge in You from inability, laziness, cowardice, frail old age and meanness. I seek refuge in You from the punishment of the grave and from the trials of life and death.",
    meaningBn:
      "হে আল্লাহ, আমি আপনার আশ্রয় চাই অক্ষমতা, অলসতা, ভীরুতা, অসহায় বার্ধক্য ও কৃপণতা থেকে। আশ্রয় চাই কবরের আজাব থেকে এবং জীবন ও মৃত্যুর ফিতনা থেকে।",
    ...from("Sahih Muslim 2706", "muslim:2706a"),
  },
  {
    id: "old-age",
    title: "Refuge from frail old age",
    titleBn: "অসহায় বার্ধক্য থেকে আশ্রয়",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا",
    transliteration:
      "Allāhumma innī aʿūdhu bika minal-bukhl, waʾaʿūdhu bika minal-jubn, waʾaʿūdhu bika an uradda ilā ardhalil-ʿumur, waʾaʿūdhu bika min fitnatid-dunyā.",
    meaning:
      "O Allah, I seek refuge in You from meanness and from cowardice, from being returned to the frailest age, and from the trial of this world.",
    meaningBn:
      "হে আল্লাহ, আমি আপনার আশ্রয় চাই কৃপণতা ও ভীরুতা থেকে, চরম বার্ধক্যে ফিরিয়ে দেওয়া থেকে এবং দুনিয়ার ফিতনা থেকে।",
    ...from("Sahih al-Bukhari 6365", "bukhari:6365"),
  },
  {
    id: "far-from-my-sins",
    title: "At the start of the prayer",
    titleBn: "সালাতের শুরুতে",
    category: "Worship",
    arabic:
      "اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ",
    transliteration:
      "Allāhumma bāʿid baynī wabayna khaṭāyāya kamā bāʿadta baynal-mashriqi wal-maghrib, Allāhumma naqqinī min khaṭāyāya kamā yunaqqath-thawbul-abyaḍu minad-danas, Allāhummaghsilnī min khaṭāyāya bith-thalji wal-māʾi wal-barad.",
    meaning:
      "O Allah, put distance between me and my mistakes as You put distance between east and west. O Allah, cleanse me of my mistakes as a white garment is cleansed of dirt. O Allah, wash me of my mistakes with snow, water and hail.",
    meaningBn:
      "হে আল্লাহ, আমার ও আমার ভুলত্রুটির মধ্যে পূর্ব ও পশ্চিমের মতো দূরত্ব করে দিন। হে আল্লাহ, সাদা কাপড় যেমন ময়লা থেকে পরিষ্কার হয়, আমাকে আমার ভুলত্রুটি থেকে তেমন পরিষ্কার করুন। হে আল্লাহ, বরফ, পানি ও শিলা দিয়ে আমার ভুলত্রুটি ধুয়ে দিন।",
    ...from("Sahih al-Bukhari 744", "bukhari:744"),
    note: "Said quietly after the first takbir, before Al-Fatihah.",
    noteBn: "প্রথম তাকবিরের পর, সূরা ফাতিহার আগে নীরবে পড়া হয়।",
  },
  {
    id: "between-two-sujuds",
    title: "Sitting between the two sujuds",
    titleBn: "দুই সিজদার মাঝে",
    category: "Worship",
    arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    transliteration: "Rabbighfir lī, rabbighfir lī.",
    meaning: "My Lord, forgive me. My Lord, forgive me.",
    meaningBn: "হে আমার রব, আমাকে ক্ষমা করুন। হে আমার রব, আমাকে ক্ষমা করুন।",
    ...from("Sunan Ibn Majah 897", "ibnmajah:897"),
  },
  {
    id: "ruku-forgiveness",
    title: "Praise and forgiveness in ruku",
    titleBn: "রুকুতে প্রশংসা ও ক্ষমা চাওয়া",
    category: "Worship",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي",
    transliteration: "Subḥānakallāhumma rabbanā wabiḥamdik, Allāhummaghfir lī.",
    meaning:
      "Glory and praise be to You, O Allah, our Lord. O Allah, forgive me.",
    meaningBn:
      "হে আল্লাহ, আমাদের রব, আপনি পবিত্র, সব প্রশংসা আপনার। হে আল্লাহ, আমাকে ক্ষমা করুন।",
    ...from("Sahih al-Bukhari 794", "bukhari:794"),
    note: "Also said in sujud.",
    noteBn: "সিজদায়ও পড়া হয়।",
  },
  {
    id: "tahajjud-opening",
    title: "Opening the night prayer",
    titleBn: "তাহাজ্জুদের শুরুতে",
    category: "Worship",
    arabic:
      "اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allāhumma laka aslamt, wabika āmant, waʿalayka tawakkalt, waʾilayka anabt, wabika khāṣamt, waʾilayka ḥākamt, faghfir lī mā qaddamtu wamā akhkhart, wamā asrartu wamā aʿlant, antal-muqaddimu waʾantal-muʾakhkhir, lā ilāha illā ant.",
    meaning:
      "O Allah, to You I have submitted, in You I believe, on You I rely, to You I turn, with Your help I argue and to You I bring my case. Forgive me what I have done before and what I will do, what I hid and what I showed. You bring forward and You put back. There is no god but You.",
    meaningBn:
      "হে আল্লাহ, আপনার কাছেই আত্মসমর্পণ করেছি, আপনার উপর ঈমান এনেছি, আপনার উপর ভরসা করেছি, আপনার দিকে ফিরেছি, আপনার সাহায্যেই তর্ক করি এবং আপনার কাছেই বিচার চাই। আমার আগের ও পরের, গোপন ও প্রকাশ্য সব গুনাহ ক্ষমা করুন। আপনিই এগিয়ে দেন, আপনিই পিছিয়ে দেন। আপনি ছাড়া কোনো উপাস্য নেই।",
    ...from("Sahih al-Bukhari 1120", "bukhari:1120"),
    note: "This is the last part of a longer dua; the hadith has all of it.",
    noteBn: "এটি একটি দীর্ঘ দোয়ার শেষ অংশ; পুরোটা হাদিসে আছে।",
  },
  {
    id: "truth-in-doubt",
    title: "When you do not know what is right",
    titleBn: "কোনটা সঠিক বুঝতে না পারলে",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ رَبَّ جِبْرَائِيلَ، وَمِيكَائِيلَ، وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ",
    transliteration:
      "Allāhumma rabba jibrāʾīl, wamīkāʾīl, waʾisrāfīl, fāṭiras-samāwāti wal-arḍ, ʿālimal-ghaybi wash-shahādah, anta taḥkumu bayna ʿibādika fīmā kānū fīhi yakhtalifūn, ihdinī limakhtulifa fīhi minal-ḥaqqi biʾidhnik, innaka tahdī man tashāʾu ilā ṣirāṭin mustaqīm.",
    meaning:
      "O Allah, Lord of Jibril, Mika’il and Israfil, Creator of the heavens and the earth, Knower of the unseen and the seen: You judge between Your servants in what they differ about. Guide me, by Your leave, to the truth in what they differ about. You guide whom You will to a straight path.",
    meaningBn:
      "হে আল্লাহ, জিবরাইল, মিকাইল ও ইসরাফিলের রব, আসমান ও জমিনের স্রষ্টা, গোপন ও প্রকাশ্যের জ্ঞানী: আপনার বান্দারা যা নিয়ে মতভেদ করে, আপনিই তাতে বিচার করেন। যে সত্য নিয়ে মতভেদ হয়েছে, আপনার অনুমতিতে আমাকে তার পথ দেখান। আপনি যাকে চান সরল পথ দেখান।",
    ...from("Sahih Muslim 770", "muslim:770"),
  },
  {
    id: "good-news",
    title: "When something good happens",
    titleBn: "ভালো কিছু ঘটলে",
    category: "Gratitude",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ",
    transliteration: "Al-ḥamdu lillāhilladhī biniʿmatihī tatimmuṣ-ṣāliḥāt.",
    meaning: "Praise be to Allah, by whose favour good things are completed.",
    meaningBn: "সব প্রশংসা আল্লাহর, যাঁর অনুগ্রহে ভালো কাজ সম্পন্ন হয়।",
    ...from("Sunan Ibn Majah 3803", "ibnmajah:3803"),
  },
  {
    id: "bad-news",
    title: "When something is not as you wished",
    titleBn: "কিছু পছন্দমতো না হলে",
    category: "Patience",
    arabic: "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ",
    transliteration: "Al-ḥamdu lillāhi ʿalā kulli ḥāl.",
    meaning: "Praise be to Allah in every situation.",
    meaningBn: "সব অবস্থায় প্রশংসা আল্লাহর।",
    ...from("Sunan Ibn Majah 3803", "ibnmajah:3803"),
  },
  {
    id: "allah-decreed",
    title: "After a setback",
    titleBn: "আশা ভঙ্গ হলে",
    category: "Patience",
    arabic: "قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ",
    transliteration: "Qadarullāhi wamā shāʾa faʿal.",
    meaning: "This is Allah’s decree, and He does what He wills.",
    meaningBn: "এটি আল্লাহর ফয়সালা, তিনি যা চান তা-ই করেন।",
    ...from("Sahih Muslim 2664", "muslim:2664"),
    note: "Say this instead of “if only I had …”.",
    noteBn: "“যদি এমন করতাম …” না বলে এটি বলুন।",
  },
  {
    id: "repaying-a-loan",
    title: "When you pay back a loan",
    titleBn: "ঋণ শোধ করার সময়",
    category: "Provision",
    arabic:
      "بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، إِنَّمَا جَزَاءُ السَّلَفِ الْحَمْدُ وَالْأَدَاءُ",
    transliteration:
      "Bārakallāhu laka fī ahlika wamālik, innamā jazāʾus-salafil-ḥamdu wal-adāʾ.",
    meaning:
      "May Allah bless you in your family and your wealth. The reward for a loan is thanks and repayment.",
    meaningBn:
      "আল্লাহ আপনার পরিবার ও সম্পদে বরকত দিন। ঋণের প্রতিদান হলো কৃতজ্ঞতা ও পরিশোধ।",
    ...from("Sunan an-Nasa’i 4683", "nasai:4683"),
  },
  {
    id: "sin-and-debt",
    title: "Refuge from sin and debt",
    titleBn: "গুনাহ ও ঋণ থেকে আশ্রয়",
    category: "Provision",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ",
    transliteration: "Allāhumma innī aʿūdhu bika minal-maʾthami wal-maghram.",
    meaning: "O Allah, I seek refuge in You from sin and from debt.",
    meaningBn: "হে আল্লাহ, আমি আপনার আশ্রয় চাই গুনাহ ও ঋণ থেকে।",
    ...from("Sahih al-Bukhari 832", "bukhari:832"),
    note: "Said at the end of the prayer, before the salam.",
    noteBn: "সালাতের শেষে সালামের আগে পড়া হয়।",
  },
  {
    id: "burden-of-debt",
    title: "Refuge from the burden of debt and enemies",
    titleBn: "ঋণের চাপ ও শত্রু থেকে আশ্রয়",
    category: "Provision",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ، وَغَلَبَةِ الْعَدُوِّ، وَشَمَاتَةِ الْأَعْدَاءِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika min ghalabatid-dayn, waghalabatil-ʿaduww, washamātatil-aʿdāʾ.",
    meaning:
      "O Allah, I seek refuge in You from being overcome by debt, from being overcome by enemies, and from the joy of enemies at my trouble.",
    meaningBn:
      "হে আল্লাহ, আমি আপনার আশ্রয় চাই ঋণের চাপ থেকে, শত্রুর প্রাবল্য থেকে এবং আমার বিপদে শত্রুর আনন্দ থেকে।",
    ...from("Sunan an-Nasa’i 5475", "nasai:5475"),
  },
  {
    id: "settle-our-debt",
    title: "Before sleep: settle our debts",
    titleBn: "ঘুমের আগে: আমাদের ঋণ শোধ করে দিন",
    category: "Provision",
    arabic:
      "اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ، وَأَغْنِنَا مِنَ الْفَقْرِ",
    transliteration:
      "Allāhumma antal-awwalu falaysa qablaka shayʾ, waʾantal-ākhiru falaysa baʿdaka shayʾ, waʾantaẓ-ẓāhiru falaysa fawqaka shayʾ, waʾantal-bāṭinu falaysa dūnaka shayʾ, iqḍi ʿannad-dayn, waʾaghninā minal-faqr.",
    meaning:
      "O Allah, You are the First, nothing is before You. You are the Last, nothing is after You. You are the Manifest, nothing is above You. You are the Hidden, nothing is nearer than You. Settle our debts for us, and free us from poverty.",
    meaningBn:
      "হে আল্লাহ, আপনিই প্রথম, আপনার আগে কিছু নেই। আপনিই শেষ, আপনার পরে কিছু নেই। আপনিই প্রকাশ্য, আপনার উপরে কিছু নেই। আপনিই গুপ্ত, আপনার চেয়ে কাছে কিছু নেই। আমাদের ঋণ শোধ করে দিন এবং আমাদের অভাব থেকে মুক্ত করুন।",
    ...from("Sahih Muslim 2713", "muslim:2713a"),
    note: "This is the end of a longer dua for lying down on the right side; the hadith has all of it.",
    noteBn: "ডান কাতে শোয়ার একটি দীর্ঘ দোয়ার শেষ অংশ; পুরোটা হাদিসে আছে।",
  },
  {
    id: "new-in-islam",
    title: "Four things to ask for",
    titleBn: "চারটি চাওয়া",
    category: "Guidance",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي",
    transliteration: "Allāhummaghfir lī warḥamnī wahdinī warzuqnī.",
    meaning:
      "O Allah, forgive me, have mercy on me, guide me and provide for me.",
    meaningBn:
      "হে আল্লাহ, আমাকে ক্ষমা করুন, আমার উপর দয়া করুন, আমাকে পথ দেখান এবং আমাকে রিজিক দিন।",
    ...from("Sahih Muslim 2697", "muslim:2697a"),
    note: "The Prophet ﷺ taught this to everyone who became Muslim.",
    noteBn: "কেউ মুসলিম হলে নবী ﷺ তাকে এটি শেখাতেন।",
  },
  {
    id: "sacrifice",
    title: "When slaughtering the sacrifice",
    titleBn: "কুরবানির পশু জবাইয়ের সময়",
    category: "Worship",
    arabic: "بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ",
    transliteration: "Bismillāhi wallāhu akbar.",
    meaning: "In the name of Allah, and Allah is the Greatest.",
    meaningBn: "আল্লাহর নামে, আল্লাহ সবচেয়ে মহান।",
    ...from("Sunan Abi Dawud 2810", "abudawud:2810"),
  },
  {
    id: "if-i-hurt-someone",
    title: "If you spoke badly to someone",
    titleBn: "কাউকে মন্দ কথা বলে ফেললে",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ فَأَيُّمَا مُؤْمِنٍ سَبَبْتُهُ فَاجْعَلْ ذَلِكَ لَهُ قُرْبَةً إِلَيْكَ يَوْمَ الْقِيَامَةِ",
    transliteration:
      "Allāhumma faʾayyumā muʾminin sababtuhū fajʿal dhālika lahū qurbatan ilayka yawmal-qiyāmah.",
    meaning:
      "O Allah, if I have spoken harshly to any believer, make it a means of drawing him near to You on the Day of Resurrection.",
    meaningBn:
      "হে আল্লাহ, আমি কোনো মুমিনকে মন্দ কথা বলে থাকলে কিয়ামতের দিন তা তার জন্য আপনার নৈকট্যের উপায় করে দিন।",
    ...from("Sahih al-Bukhari 6361", "bukhari:6361"),
    note: "Ask that person’s forgiveness too.",
    noteBn: "সেই মানুষটির কাছেও ক্ষমা চান।",
  },
  {
    id: "forgive-my-people",
    title: "Forgiving those who hurt you",
    titleBn: "যারা কষ্ট দিয়েছে তাদের জন্য",
    category: "Forgiveness",
    arabic: "اللَّهُمَّ اغْفِرْ لِقَوْمِي، فَإِنَّهُمْ لَا يَعْلَمُونَ",
    transliteration: "Allāhummaghfir liqawmī, faʾinnahum lā yaʿlamūn.",
    meaning: "O Allah, forgive my people, for they do not know.",
    meaningBn: "হে আল্লাহ, আমার সম্প্রদায়কে ক্ষমা করুন, কারণ তারা জানে না।",
    ...from("Sahih al-Bukhari 3477", "bukhari:3477"),
    note: "A prophet said this while wiping the blood from his face.",
    noteBn: "এক নবী মুখ থেকে রক্ত মুছতে মুছতে এটি বলেছিলেন।",
  },
  {
    id: "purify-my-soul",
    title: "Asking for a pure soul",
    titleBn: "পবিত্র অন্তর চাওয়া",
    category: "Guidance",
    arabic:
      "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا",
    transliteration:
      "Allāhumma āti nafsī taqwāhā, wazakkihā anta khayru man zakkāhā, anta waliyyuhā wamawlāhā.",
    meaning:
      "O Allah, give my soul its mindfulness of You and purify it; You are the best to purify it. You are its Guardian and its Master.",
    meaningBn:
      "হে আল্লাহ, আমার অন্তরকে তাকওয়া দিন এবং তাকে পবিত্র করুন; আপনিই সর্বোত্তম পবিত্রকারী। আপনিই তার অভিভাবক ও মালিক।",
    ...from("Sahih Muslim 2722", "muslim:2722"),
  },
  {
    id: "faith-in-doubt",
    title: "When doubts come to mind",
    titleBn: "মনে সন্দেহ এলে",
    category: "Guidance",
    arabic: "آمَنْتُ بِاللَّهِ",
    transliteration: "Āmantu billāh.",
    meaning: "I believe in Allah.",
    meaningBn: "আমি আল্লাহর উপর ঈমান এনেছি।",
    ...from("Sahih Muslim 134", "muslim:134a"),
  },
  {
    id: "a-home-tonight",
    title: "Thanks for food and shelter at night",
    titleBn: "রাতে খাবার ও আশ্রয়ের শোকর",
    category: "Gratitude",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ",
    transliteration:
      "Al-ḥamdu lillāhilladhī aṭʿamanā wasaqānā, wakafānā waʾāwānā, fakam mimman lā kāfiya lahū walā muʾwiy.",
    meaning:
      "Praise be to Allah, who fed us and gave us drink, took care of us and sheltered us. How many have no one to take care of them or shelter them!",
    meaningBn:
      "সব প্রশংসা আল্লাহর, যিনি আমাদের খাওয়ালেন ও পান করালেন, আমাদের প্রয়োজন মেটালেন ও আশ্রয় দিলেন। কত মানুষ আছে যাদের দেখার বা আশ্রয় দেওয়ার কেউ নেই!",
    ...from("Sahih Muslim 2715", "muslim:2715"),
  },
  {
    id: "thanks-for-waking",
    title: "Thanks for a healthy body on waking",
    titleBn: "ঘুম ভেঙে সুস্থতার শোকর",
    category: "Gratitude",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ",
    transliteration:
      "Al-ḥamdu lillāhilladhī ʿāfānī fī jasadī, waradda ʿalayya rūḥī, waʾadhina lī bidhikrih.",
    meaning:
      "Praise be to Allah, who kept my body well, returned my soul to me and let me remember Him.",
    meaningBn:
      "সব প্রশংসা আল্লাহর, যিনি আমার শরীর সুস্থ রেখেছেন, আমার রুহ ফিরিয়ে দিয়েছেন এবং আমাকে তাঁর স্মরণ করতে দিয়েছেন।",
    ...from("Jami‘ at-Tirmidhi 3401", "tirmidhi:3401"),
  },
  {
    id: "before-dawn-travelling",
    title: "Before dawn on a journey",
    titleBn: "সফরে ভোরের আগে",
    category: "Travel",
    arabic:
      "سَمَّعَ سَامِعٌ بِحَمْدِ اللَّهِ وَحُسْنِ بَلَائِهِ عَلَيْنَا، رَبَّنَا صَاحِبْنَا وَأَفْضِلْ عَلَيْنَا، عَائِذًا بِاللَّهِ مِنَ النَّارِ",
    transliteration:
      "Sammaʿa sāmiʿun biḥamdillāhi waḥusni balāʾihī ʿalaynā, rabbanā ṣāḥibnā waʾafḍil ʿalaynā, ʿāʾidhan billāhi minan-nār.",
    meaning:
      "Let whoever hears bear witness to our praise of Allah and His goodness to us. Our Lord, be our companion and be generous to us; we seek refuge in Allah from the Fire.",
    meaningBn:
      "যে শোনে সে সাক্ষী থাকুক, আমরা আল্লাহর প্রশংসা করছি এবং আমাদের উপর তাঁর অনুগ্রহ উত্তম। হে আমাদের রব, আমাদের সঙ্গী হোন এবং আমাদের উপর অনুগ্রহ করুন; আমরা আল্লাহর কাছে জাহান্নাম থেকে আশ্রয় চাই।",
    ...from("Sahih Muslim 2718", "muslim:2718"),
  },
  {
    id: "milk",
    title: "After drinking milk",
    titleBn: "দুধ পান করে",
    category: "Gratitude",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ",
    transliteration: "Allāhumma bārik lanā fīhi wazidnā minh.",
    meaning: "O Allah, bless it for us and give us more of it.",
    meaningBn: "হে আল্লাহ, এতে আমাদের বরকত দিন এবং আরও বাড়িয়ে দিন।",
    ...from("Jami‘ at-Tirmidhi 3455", "tirmidhi:3455"),
  },
  {
    id: "bless-this-food",
    title: "A blessing on your food",
    titleBn: "খাবারে বরকত চাওয়া",
    category: "Gratitude",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ",
    transliteration: "Allāhumma bārik lanā fīhi waʾaṭʿimnā khayran minh.",
    meaning: "O Allah, bless it for us and feed us better than it.",
    meaningBn: "হে আল্লাহ, এতে আমাদের বরকত দিন এবং এর চেয়ে ভালো খাওয়ান।",
    ...from("Jami‘ at-Tirmidhi 3455", "tirmidhi:3455"),
  },
  {
    id: "after-the-meal",
    title: "When the table is cleared",
    titleBn: "দস্তরখান তোলার সময়",
    category: "Gratitude",
    arabic:
      "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلَا مُوَدَّعٍ، وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا",
    transliteration:
      "Al-ḥamdu lillāhi ḥamdan kathīran ṭayyiban mubārakan fīh, ghayra makfiyy, walā muwaddaʿ, walā mustaghnan ʿanhu rabbanā.",
    meaning:
      "Praise be to Allah, much praise, good and blessed. We can never repay it, never leave it and never do without it, our Lord.",
    meaningBn:
      "সব প্রশংসা আল্লাহর, অনেক, উত্তম ও বরকতময় প্রশংসা। হে আমাদের রব, এর প্রতিদান দেওয়া যায় না, একে বিদায় দেওয়া যায় না, একে ছাড়া চলাও যায় না।",
    ...from("Sahih al-Bukhari 5458", "bukhari:5458"),
  },
  {
    id: "first-fruit",
    title: "The first fruit of the season",
    titleBn: "মৌসুমের প্রথম ফল",
    category: "Gratitude",
    arabic:
      "اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا، وَبَارِكْ لَنَا فِي مَدِينَتِنَا",
    transliteration:
      "Allāhumma bārik lanā fī thamarinā, wabārik lanā fī madīnatinā.",
    meaning: "O Allah, bless us in our fruit and bless us in our city.",
    meaningBn: "হে আল্লাহ, আমাদের ফলে বরকত দিন এবং আমাদের শহরে বরকত দিন।",
    ...from("Sahih Muslim 1373", "muslim:1373a"),
  },
  {
    id: "day-of-arafah",
    title: "The best dua: the day of Arafah",
    titleBn: "সেরা দোয়া: আরাফার দিন",
    category: "Worship",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku walahul-ḥamd, wahuwa ʿalā kulli shayʾin qadīr.",
    meaning:
      "There is no god but Allah, alone, without partner. His is the kingdom, His is the praise, and He is able to do all things.",
    meaningBn:
      "আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একা, তাঁর কোনো শরিক নেই। রাজত্ব তাঁর, প্রশংসা তাঁর এবং তিনি সব কিছু করতে সক্ষম।",
    ...from("Jami‘ at-Tirmidhi 3585", "tirmidhi:3585"),
    note: "Also said a hundred times on any day (Bukhari 6403).",
    noteBn: "যেকোনো দিন একশ বারও পড়া হয় (বুখারী ৬৪০৩)।",
  },
  {
    id: "two-light-words",
    title: "Two words, light to say and heavy on the scale",
    titleBn: "দুটি বাক্য, বলা সহজ, পাল্লায় ভারী",
    category: "Daily",
    arabic: "سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "Subḥānallāhil-ʿaẓīm, subḥānallāhi wabiḥamdih.",
    meaning:
      "Glory be to Allah, the Magnificent. Glory and praise be to Allah.",
    meaningBn: "মহান আল্লাহ পবিত্র। আল্লাহ পবিত্র, সব প্রশংসা তাঁর।",
    ...from("Sahih al-Bukhari 6406", "bukhari:6406"),
  },
  {
    id: "dearer-than-the-world",
    title: "Dearer than all the sun rises on",
    titleBn: "সূর্যের নিচের সব কিছুর চেয়ে প্রিয়",
    category: "Daily",
    arabic:
      "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
    transliteration:
      "Subḥānallāh, wal-ḥamdu lillāh, walā ilāha illallāh, wallāhu akbar.",
    meaning:
      "Glory be to Allah, praise be to Allah, there is no god but Allah, and Allah is the Greatest.",
    meaningBn:
      "আল্লাহ পবিত্র, সব প্রশংসা আল্লাহর, আল্লাহ ছাড়া কোনো উপাস্য নেই, আল্লাহ সবচেয়ে মহান।",
    ...from("Sahih Muslim 2695", "muslim:2695"),
  },
  {
    id: "treasure-of-paradise",
    title: "A treasure of Paradise",
    titleBn: "জান্নাতের গুপ্তধন",
    category: "Patience",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "Lā ḥawla walā quwwata illā billāh.",
    meaning: "There is no power and no strength except through Allah.",
    meaningBn: "আল্লাহ ছাড়া কোনো শক্তি ও সামর্থ্য নেই।",
    ...from("Sahih al-Bukhari 6409", "bukhari:6409"),
  },
  {
    id: "turning-to-allah",
    title: "Asking forgiveness and turning to Allah",
    titleBn: "ক্ষমা চাওয়া ও আল্লাহর দিকে ফেরা",
    category: "Forgiveness",
    arabic:
      "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ",
    transliteration:
      "Astaghfirullāhalladhī lā ilāha illā huwal-ḥayyal-qayyūma waʾatūbu ilayh.",
    meaning:
      "I ask forgiveness of Allah, besides whom there is no god, the Living, the Sustainer, and I turn to Him.",
    meaningBn:
      "আমি আল্লাহর কাছে ক্ষমা চাই, যিনি ছাড়া কোনো উপাস্য নেই, চিরঞ্জীব, সবকিছুর ধারক, এবং তাঁর দিকেই ফিরি।",
    ...from("Jami‘ at-Tirmidhi 3577", "tirmidhi:3577"),
  },
];
