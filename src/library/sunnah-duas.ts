import type { DuaCategory } from "./duas.ts";
import { HADITH_IDS } from "../hadith/links.ts";
import { EVERYDAY_SUNNAH_DUAS } from "./sunnah-duas-everyday.ts";
import { LIFE_SUNNAH_DUAS } from "./sunnah-duas-life.ts";
import { MORE_SUNNAH_DUAS } from "./sunnah-duas-more.ts";

/**
 * Short daily supplications, with wordings verified against the specific
 * linked reports. These are not Qur'an verses and have no
 * Qur'an audio button. English meanings are brief explanations, not
 * copied hadith translations. No unsourced repetitions or rewards.
 */
export interface SunnahDua {
  id: string;
  title: string;
  titleBn: string;
  category: DuaCategory;
  arabic: string;
  transliteration: string;
  meaning: string;
  meaningBn: string;
  source: string;
  note?: string;
  noteBn?: string;
  /** The report in the app’s own Hadith library. */
  hadith: number;
}

export const SUNNAH_DUAS: SunnahDua[] = [
  {
    id: "sleep",
    title: "Before sleeping",
    titleBn: "ঘুমানোর আগে",
    category: "Daily",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allāhumma amūtu wa aḥyā.",
    meaning: "In Your name, O Allah, I die and I live.",
    meaningBn: "হে আল্লাহ, আপনার নামেই আমি মৃত্যুবরণ করি এবং বেঁচে থাকি।",
    source: "Sahih al-Bukhari 6324",
    hadith: HADITH_IDS["bukhari:6324"],
  },
  {
    id: "wake",
    title: "After waking up",
    titleBn: "ঘুম থেকে ওঠার পর",
    category: "Daily",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Al-ḥamdu lillāhi alladhī aḥyānā baʿda mā amātanā wa ilayhi an-nushūr.",
    meaning:
      "Praise belongs to Allah, who gave us life after sleep, and to Him is the resurrection.",
    meaningBn:
      "সব প্রশংসা আল্লাহর, যিনি ঘুমের পর আমাদের জীবন দিয়েছেন; তাঁর কাছেই পুনরুত্থান।",
    source: "Sahih al-Bukhari 6324",
    hadith: HADITH_IDS["bukhari:6324"],
  },
  {
    id: "leaving-home",
    title: "Leaving home",
    titleBn: "ঘর থেকে বের হওয়ার সময়",
    category: "Daily",
    arabic:
      "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration:
      "Bismillāhi tawakkaltu ʿalā Allāh, lā ḥawla wa lā quwwata illā billāh.",
    meaning:
      "In Allah's name. I trust Him; no strength or power exists except through Him.",
    meaningBn:
      "আল্লাহর নামে। আমি তাঁর ওপর ভরসা করি; সব শক্তি ও সামর্থ্য তাঁরই সাহায্যে।",
    source: "Sunan Abi Dawud 5095 (graded Sahih by al-Albani)",
    hadith: HADITH_IDS["abudawud:5095"],
  },
  {
    id: "before-food",
    title: "Before eating — remember Allah",
    titleBn: "খাবার শুরুর আগে আল্লাহর নাম",
    category: "Daily",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillāh.",
    meaning: "In the name of Allah.",
    meaningBn: "আল্লাহর নামে।",
    source: "Sahih al-Bukhari 5376",
    hadith: HADITH_IDS["bukhari:5376"],
    note: "The hadith instructs mentioning Allah's name before eating; this is the short wording commonly used.",
    noteBn:
      "হাদিসে খাওয়ার আগে আল্লাহর নাম নিতে বলা হয়েছে; এটি প্রচলিত সংক্ষিপ্ত রূপ।",
  },
  {
    id: "restroom-entry",
    title: "Before entering the restroom",
    titleBn: "টয়লেটে প্রবেশের আগে",
    category: "Daily",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika mina al-khubuthi wa al-khabāʾith.",
    meaning: "O Allah, I seek Your protection from evil beings.",
    meaningBn:
      "হে আল্লাহ, আমি আপনার কাছে অপবিত্র ও অনিষ্টকারী সত্তা থেকে আশ্রয় চাই।",
    source: "Sahih al-Bukhari 142",
    hadith: HADITH_IDS["bukhari:142"],
  },
  {
    id: "restroom-exit",
    title: "After leaving the restroom",
    titleBn: "টয়লেট থেকে বের হওয়ার পর",
    category: "Daily",
    arabic: "غُفْرَانَكَ",
    transliteration: "Ghufrānak.",
    meaning: "I seek Your forgiveness.",
    meaningBn: "আমি আপনার ক্ষমা চাই।",
    source: "Sunan Abi Dawud 30 (graded Sahih by al-Albani)",
    hadith: HADITH_IDS["abudawud:30"],
  },
  {
    id: "enter-mosque",
    title: "Entering the mosque",
    titleBn: "মসজিদে প্রবেশের সময়",
    category: "Worship",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration: "Allāhumma iftaḥ lī abwāba raḥmatik.",
    meaning: "O Allah, open for me the doors of Your mercy.",
    meaningBn: "হে আল্লাহ, আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।",
    source: "Sahih Muslim 713a",
    hadith: HADITH_IDS["muslim:713a"],
  },
  {
    id: "leave-mosque",
    title: "Leaving the mosque",
    titleBn: "মসজিদ থেকে বের হওয়ার সময়",
    category: "Worship",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    transliteration: "Allāhumma innī asʾaluka min faḍlik.",
    meaning: "O Allah, I ask You for Your bounty.",
    meaningBn: "হে আল্লাহ, আমি আপনার অনুগ্রহ প্রার্থনা করছি।",
    source: "Sahih Muslim 713a",
    hadith: HADITH_IDS["muslim:713a"],
  },
  {
    id: "best-istighfar",
    title: "Sayyidul Istighfar — seeking forgiveness",
    titleBn: "সাইয়িদুল ইস্তিগফার — ক্ষমা প্রার্থনা",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allāhumma anta rabbī, lā ilāha illā anta, khalaqtanī wa anā ʿabduka, wa anā ʿalā ʿahdika wa waʿdika mā istaṭaʿtu. Aʿūdhu bika min sharri mā ṣanaʿtu; abūʾu laka biniʿmatika ʿalayya wa abūʾu laka bidhanbī; faghfir lī fa-innahu lā yaghfiru adh-dhunūba illā anta.",
    meaning:
      "O Allah, You are my Lord and Creator. I acknowledge Your blessings, admit my sins, seek refuge from my wrong actions, and ask Your forgiveness, for only You forgive sins.",
    meaningBn:
      "হে আল্লাহ, আপনি আমার রব ও স্রষ্টা। আমি আপনার নিয়ামত স্বীকার করি, নিজের পাপ স্বীকার করি, মন্দ কাজ থেকে আশ্রয় চাই এবং আপনার ক্ষমা প্রার্থনা করি।",
    source: "Sahih al-Bukhari 6306",
    hadith: HADITH_IDS["bukhari:6306"],
    note: "The hadith mentions saying this by day or by night with conviction. Read the full report for its context.",
    noteBn:
      "হাদিসে দিনে বা রাতে দৃঢ় বিশ্বাসের সঙ্গে এটি পড়ার কথা আছে। প্রেক্ষাপট জানতে পূর্ণ বর্ণনা পড়ুন।",
  },
  {
    id: "morning-trust",
    title: "Morning remembrance",
    titleBn: "সকালের যিকির ও ভরসা",
    category: "Daily",
    arabic:
      "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allāhumma bika aṣbaḥnā wa bika amsaynā, wa bika naḥyā wa bika namūtu, wa ilayka an-nushūr.",
    meaning:
      "O Allah, through You we reach morning and evening, live and die; to You is the resurrection.",
    meaningBn:
      "হে আল্লাহ, আপনারই সাহায্যে আমরা সকাল ও সন্ধ্যায় পৌঁছি, বাঁচি ও মৃত্যুবরণ করি; আপনার কাছেই পুনরুত্থান।",
    source: "Sunan Abi Dawud 5068 (graded Sahih by al-Albani)",
    hadith: HADITH_IDS["abudawud:5068"],
  },
  {
    id: "ask-for-guidance",
    title: "Guidance and uprightness",
    titleBn: "হেদায়েত ও সঠিক পথে অটল থাকা",
    category: "Guidance",
    arabic: "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي",
    transliteration: "Allāhumma ihdinī wa saddidnī.",
    meaning: "O Allah, guide me and keep me on the right course.",
    meaningBn: "হে আল্লাহ, আমাকে সঠিক পথ দেখান এবং আমাকে সঠিক পথে অবিচল রাখুন।",
    source: "Sahih Muslim 2725a",
    hadith: HADITH_IDS["muslim:2725a"],
  },
  {
    id: "new-place-protection",
    title: "Protection at a stopping place",
    titleBn: "নতুন স্থানে অবস্থানের সময় সুরক্ষা",
    category: "Protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "Aʿūdhu bikalimāti llāhi at-tāmmāti min sharri mā khalaq.",
    meaning:
      "I seek refuge in Allah’s perfect words from the evil of what He created.",
    meaningBn:
      "আল্লাহ যা সৃষ্টি করেছেন তার অনিষ্ট থেকে আমি তাঁর পরিপূর্ণ বাণীতে আশ্রয় চাই।",
    source: "Sahih Muslim 2708a",
    hadith: HADITH_IDS["muslim:2708a"],
    note: "Reported for when settling or stopping at a place.",
    noteBn: "কোনো স্থানে অবতরণ বা অবস্থানের সময়ের জন্য বর্ণিত।",
  },
  {
    id: "repentance-in-gathering",
    title: "Asking forgiveness and repentance",
    titleBn: "ক্ষমা ও তাওবা প্রার্থনা",
    category: "Forgiveness",
    arabic:
      "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    transliteration:
      "Rabbi ighfir lī wa tub ʿalayya, innaka anta at-tawwābu ar-raḥīm.",
    meaning:
      "My Lord, forgive me and accept my repentance. You are the Accepter of repentance, the Merciful.",
    meaningBn:
      "হে আমার রব, আমাকে ক্ষমা করুন ও আমার তাওবা কবুল করুন। নিশ্চয়ই আপনি তাওবা কবুলকারী, পরম দয়ালু।",
    source: "Sunan Abi Dawud 1516 (graded Sahih by al-Albani)",
    hadith: HADITH_IDS["abudawud:1516"],
  },
  {
    id: "gratitude-and-worship",
    title: "Help me remember and thank You",
    titleBn: "যিকির, কৃতজ্ঞতা ও সুন্দর ইবাদতের জন্য",
    category: "Gratitude",
    arabic:
      "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allāhumma aʿinnī ʿalā dhikrika wa shukrika wa ḥusni ʿibādatik.",
    meaning: "O Allah, help me remember You, thank You, and worship You well.",
    meaningBn:
      "হে আল্লাহ, আপনার যিকির, কৃতজ্ঞতা আদায় এবং সুন্দরভাবে ইবাদত করতে আমাকে সাহায্য করুন।",
    source: "Sunan Abi Dawud 1522 (graded Sahih by al-Albani)",
    hadith: HADITH_IDS["abudawud:1522"],
    note: "The report recommends this supplication after the prescribed prayer.",
    noteBn: "হাদিসে ফরজ সালাতের পর এই দোয়া পড়তে বলা হয়েছে।",
  },
  {
    id: "anxiety-relief",
    title: "Relief from worry and hardship",
    titleBn: "দুশ্চিন্তা ও কষ্ট থেকে আশ্রয়",
    category: "Patience",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika mina al-hammi wa al-ḥazani, wa al-ʿajzi wa al-kasali, wa al-jubni wa al-bukhli, wa ḍalaʿi ad-dayni wa ghalabati ar-rijāl.",
    meaning:
      "O Allah, protect me from anxiety, sadness, helplessness, laziness, cowardice, stinginess, heavy debt, and oppression by others.",
    meaningBn:
      "হে আল্লাহ, দুশ্চিন্তা, দুঃখ, অক্ষমতা, অলসতা, ভীরুতা, কৃপণতা, ঋণের ভার এবং মানুষের অত্যাচার থেকে আশ্রয় চাই।",
    source: "Sahih al-Bukhari 6369",
    hadith: HADITH_IDS["bukhari:6369"],
  },
  {
    id: "healing-loved-one",
    title: "Healing for a loved one",
    titleBn: "প্রিয়জনের সুস্থতার জন্য",
    category: "Family",
    arabic:
      "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ اشْفِهِ وَأَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا",
    transliteration:
      "Allāhumma rabba an-nāsi, adhhibi al-baʾsa, ishfihi wa anta ash-shāfī, lā shifāʾa illā shifāʾuka, shifāʾan lā yughādiru saqaman.",
    meaning:
      "O Allah, Lord of people, remove the illness and heal this person. You alone give healing that leaves no sickness.",
    meaningBn:
      "হে আল্লাহ, মানুষের রব, অসুস্থতা দূর করুন ও তাঁকে সুস্থ করুন। আপনিই আরোগ্যদাতা; আপনার আরোগ্য যেন কোনো অসুস্থতা অবশিষ্ট না রাখে।",
    source: "Sahih al-Bukhari 5743",
    hadith: HADITH_IDS["bukhari:5743"],
    note: "The report describes a supplication made for an ill family member; this wording uses a masculine pronoun.",
    noteBn:
      "পরিবারের অসুস্থ সদস্যের জন্য করা দোয়া; এখানে পুরুষবাচক সর্বনাম ব্যবহার হয়েছে।",
  },
  {
    id: "after-adhan",
    title: "Supplication after the Adhan",
    titleBn: "আজানের পরের দোয়া",
    category: "Worship",
    arabic:
      "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    transliteration:
      "Allāhumma rabba hādhihi ad-daʿwati at-tāmmati wa aṣ-ṣalāti al-qāʾimati, āti Muḥammadan al-wasīlata wa al-faḍīlata, wabʿathhu maqāman maḥmūdan alladhī waʿadtah.",
    meaning:
      "O Allah, Lord of this complete call and the prayer being established, grant Muhammad the highest rank and honour, and raise him to the praised station You promised him.",
    meaningBn:
      "হে আল্লাহ, এই পরিপূর্ণ আহ্বান ও প্রতিষ্ঠিতব্য সালাতের রব, মুহাম্মদ (সা.)-কে ওসিলা ও মর্যাদা দিন এবং তাঁকে প্রতিশ্রুত প্রশংসিত স্থানে অধিষ্ঠিত করুন।",
    source: "Sahih al-Bukhari 614",
    hadith: HADITH_IDS["bukhari:614"],
  },
  {
    id: "guidance-and-sufficiency",
    title: "Guidance, dignity and sufficiency",
    titleBn: "হেদায়েত, তাকওয়া ও অভাবমুক্তির জন্য",
    category: "Provision",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    transliteration:
      "Allāhumma innī asʾaluka al-hudā wa at-tuqā wa al-ʿafāfa wa al-ghinā.",
    meaning:
      "O Allah, grant me guidance, mindfulness of You, chastity, and freedom from want.",
    meaningBn:
      "হে আল্লাহ, আমাকে হেদায়েত, তাকওয়া, পবিত্রতা এবং অভাবমুক্তি দান করুন।",
    source: "Sahih Muslim 2721a",
    hadith: HADITH_IDS["muslim:2721a"],
  },
  {
    id: "easy-journey",
    title: "For an easier journey",
    titleBn: "সফর সহজ হওয়ার জন্য",
    category: "Travel",
    arabic:
      "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ",
    transliteration:
      "Allāhumma hawwin ʿalaynā safaranā hādhā waṭwi ʿannā buʿdah.",
    meaning: "O Allah, make this journey easy for us and shorten its distance.",
    meaningBn:
      "হে আল্লাহ, আমাদের এই সফর সহজ করে দিন এবং এর দূরত্ব আমাদের জন্য সংক্ষিপ্ত করে দিন।",
    source: "Sahih Muslim 1342",
    hadith: HADITH_IDS["muslim:1342"],
    note: "This is an excerpt from the longer travel supplication in the report.",
    noteBn: "এটি হাদিসে বর্ণিত দীর্ঘ সফরের দোয়ার একটি অংশ।",
  },
  ...MORE_SUNNAH_DUAS,
  ...EVERYDAY_SUNNAH_DUAS,
  ...LIFE_SUNNAH_DUAS,
];

/** Local-only favourite state, independent of Qur'an verse bookmarks. */
export const SUNNAH_SAVED_KEY = "islamic-companion.sunnah-duas-saved.v1";
const ids = new Set(SUNNAH_DUAS.map((item) => item.id));

export function readSunnahSaved(storage: Pick<Storage, "getItem">): {
  ids: string[];
  warning: string | null;
  locked: boolean;
} {
  try {
    const raw = storage.getItem(SUNNAH_SAVED_KEY);
    if (raw === null) return { ids: [], warning: null, locked: false };
    const data: unknown = JSON.parse(raw);
    if (
      !data ||
      typeof data !== "object" ||
      (data as { version?: unknown }).version !== 1 ||
      !Array.isArray((data as { ids?: unknown }).ids)
    )
      throw Error("Invalid saved Sunnah dues");
    const saved = (data as { ids: unknown[] }).ids;
    if (
      saved.length > SUNNAH_DUAS.length ||
      saved.some((id) => typeof id !== "string" || !ids.has(id)) ||
      new Set(saved).size !== saved.length
    )
      throw Error("Invalid saved dua ids");
    return { ids: saved as string[], warning: null, locked: false };
  } catch {
    return {
      ids: [],
      warning:
        "Saved Sunnah duas could not be read. The original is protected; do not overwrite it before recovering your data.",
      locked: true,
    };
  }
}
export function toggleSunnahSaved(
  storage: Pick<Storage, "getItem" | "setItem">,
  id: string,
): { ids: string[]; warning: string | null; locked: boolean } {
  const state = readSunnahSaved(storage);
  if (state.locked || !ids.has(id)) return state;
  const next = state.ids.includes(id)
    ? state.ids.filter((item) => item !== id)
    : [...state.ids, id];
  try {
    storage.setItem(
      SUNNAH_SAVED_KEY,
      JSON.stringify({ version: 1, ids: next }),
    );
    return { ids: next, warning: null, locked: false };
  } catch {
    return {
      ...state,
      warning:
        "This browser could not save your Sunnah dua. Your existing saved items are unchanged.",
    };
  }
}
