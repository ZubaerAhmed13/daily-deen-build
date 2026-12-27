import type { OwnHadith } from "./more-data.ts";

/**
 * Hadiths for the moments people ask about most: death and graves, illness,
 * family, money, mistakes and travel. Same sources and rules as more-data.ts.
 */
export const LIFE_HADITHS: OwnHadith[] = [
  {
    id: 900089,
    ref: "bukhari:2756",
    topics: [499, 511],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2756", "বুখারী ২৭৫৬ বর্ণনা করেছেন"],
    title: ["Charity for a mother who has died", "মৃত মায়ের পক্ষ থেকে দান"],
    text: [
      "Ibn Abbas reported that the mother of Sa‘d ibn Ubadah died while he was away. He said: “Messenger of Allah, my mother died while I was away from her. Will it benefit her if I give something in charity for her?” He said: “Yes.” Sa‘d said: “Then I make you my witness that my garden, al-Mikhraf, is a charity on her behalf.”",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, সাদ ইবনে উবাদা (রা.) দূরে থাকা অবস্থায় তাঁর মা মারা যান। তিনি বললেন: “ইয়া রাসুলাল্লাহ, আমি দূরে থাকতে আমার মা মারা গেছেন। আমি তাঁর পক্ষ থেকে কিছু দান করলে কি তাঁর উপকার হবে?” তিনি বললেন: “হ্যাঁ।” সাদ বললেন: “তাহলে আপনাকে সাক্ষী রাখছি, আমার মিখরাফ বাগানটি তাঁর পক্ষ থেকে সদকা।”",
    ],
    arabic:
      "ابْنُ عَبَّاسٍ رضي الله عنهما أَنَّ سَعْدَ بْنَ عُبَادَةَ رضي الله عنه تُوُفِّيَتْ أُمُّهُ وَهْوَ غَائِبٌ عَنْهَا، فَقَالَ يَا رَسُولَ اللَّهِ إِنَّ أُمِّي تُوُفِّيَتْ وَأَنَا غَائِبٌ عَنْهَا، أَيَنْفَعُهَا شَيْءٌ إِنْ تَصَدَّقْتُ بِهِ عَنْهَا قَالَ: «نَعَمْ». قَالَ فَإِنِّي أُشْهِدُكَ أَنَّ حَائِطِي الْمِخْرَافَ صَدَقَةٌ عَلَيْهَا.",
  },
  {
    id: 900090,
    ref: "bukhari:1388",
    topics: [499, 511],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1388", "বুখারী ১৩৮৮ বর্ণনা করেছেন"],
    title: ["When a parent dies suddenly", "মা-বাবা হঠাৎ মারা গেলে"],
    text: [
      "Aishah reported that a man said to the Prophet ﷺ: “My mother died suddenly, and I think that if she had been able to speak she would have given charity. Will she have a reward if I give charity for her?” He said: “Yes.”",
      "আয়েশা (রা.) থেকে বর্ণিত, এক ব্যক্তি নবী ﷺ-কে বললেন: “আমার মা হঠাৎ মারা গেছেন। আমার মনে হয়, কথা বলতে পারলে তিনি দান করতেন। আমি তাঁর পক্ষ থেকে দান করলে কি তিনি সওয়াব পাবেন?” তিনি বললেন: “হ্যাঁ।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها. أَنَّ رَجُلًا، قَالَ لِلنَّبِيِّ صلى الله عليه وسلم إِنَّ أُمِّي افْتُلِتَتْ نَفْسُهَا، وَأَظُنُّهَا لَوْ تَكَلَّمَتْ تَصَدَّقَتْ، فَهَلْ لَهَا أَجْرٌ إِنْ تَصَدَّقْتُ عَنْهَا قَالَ: «نَعَمْ».",
  },
  {
    id: 900091,
    ref: "muslim:1149a",
    topics: [499, 517, 138],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1149", "মুসলিম ১১৪৯ বর্ণনা করেছেন"],
    title: [
      "Fasting and Hajj owed by a mother who died",
      "মৃত মায়ের বাকি রোজা ও হজ",
    ],
    text: [
      "Buraydah reported: While I was sitting with the Messenger of Allah ﷺ, a woman came and said: “I gave my mother a slave girl as charity, and now my mother has died.” He said: “Your reward is certain, and inheritance has given her back to you.” She said: “Messenger of Allah, she owed a month of fasting. Shall I fast for her?” He said: “Fast for her.” She said: “She never performed Hajj. Shall I perform it for her?” He said: “Perform Hajj for her.”",
      "বুরাইদা (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-এর কাছে বসে ছিলাম, তখন এক নারী এসে বললেন: “আমি আমার মাকে একটি দাসী দান করেছিলাম, এখন মা মারা গেছেন।” তিনি বললেন: “তোমার সওয়াব নিশ্চিত, আর উত্তরাধিকার তাকে তোমার কাছে ফিরিয়ে দিয়েছে।” তিনি বললেন: “ইয়া রাসুলাল্লাহ, তাঁর এক মাসের রোজা বাকি ছিল। আমি কি তাঁর পক্ষ থেকে রাখব?” তিনি বললেন: “তাঁর পক্ষ থেকে রাখো।” তিনি বললেন: “তিনি কখনো হজ করেননি। আমি কি তাঁর পক্ষ থেকে হজ করব?” তিনি বললেন: “তাঁর পক্ষ থেকে হজ করো।”",
    ],
    arabic:
      "بَيْنَا أَنَا جَالِسٌ، عِنْدَ رَسُولِ اللَّهِ صلى الله عليه وسلم إِذْ أَتَتْهُ امْرَأَةٌ فَقَالَتْ إِنِّي تَصَدَّقْتُ عَلَى أُمِّي بِجَارِيَةٍ وَإِنَّهَا مَاتَتْ قَالَ فَقَالَ: «وَجَبَ أَجْرُكِ وَرَدَّهَا عَلَيْكِ الْمِيرَاثُ». قَالَتْ يَا رَسُولَ اللَّهِ إِنَّهُ كَانَ عَلَيْهَا صَوْمُ شَهْرٍ أَفَأَصُومُ عَنْهَا قَالَ: «صُومِي عَنْهَا». قَالَتْ إِنَّهَا لَمْ تَحُجَّ قَطُّ أَفَأَحُجُّ عَنْهَا قَالَ: «حُجِّي عَنْهَا».",
    note: [
      "Scholars differ about fasting on behalf of someone who has died: some allow the family to fast, others say to feed one poor person for each day. Ask your imam.",
      "মৃতের পক্ষ থেকে রোজা রাখা নিয়ে আলেমদের মতভেদ আছে: কেউ বলেন পরিবার রোজা রাখতে পারে, কেউ বলেন প্রতিদিনের বদলে একজন গরিবকে খাওয়াতে হবে। আপনার ইমামকে জিজ্ঞাসা করুন।",
    ],
  },
  {
    id: 900092,
    ref: "muslim:919a",
    topics: [492, 297, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 919", "মুসলিম ৯১৯ বর্ণনা করেছেন"],
    title: [
      "Say only good beside the ill and the dead",
      "অসুস্থ ও মৃতের পাশে শুধু ভালো কথা",
    ],
    text: [
      "Umm Salamah reported that the Messenger of Allah ﷺ said: “When you visit someone who is ill or has died, say good things, for the angels say Amin to what you say.” She said: When Abu Salamah died I went to the Prophet ﷺ and said: “Messenger of Allah, Abu Salamah has died.” He said: “Say: O Allah, forgive me and him, and give me a good outcome after him.” I said it, and Allah gave me someone better for me than him: Muhammad ﷺ.",
      "উম্মে সালামা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “অসুস্থ বা মৃত ব্যক্তির কাছে গেলে ভালো কথা বলো, কারণ তোমরা যা বলো ফেরেশতারা তাতে আমিন বলেন।” তিনি বলেন: আবু সালামা মারা গেলে আমি নবী ﷺ-এর কাছে গিয়ে বললাম: “ইয়া রাসুলাল্লাহ, আবু সালামা মারা গেছেন।” তিনি বললেন: “বলো: হে আল্লাহ, আমাকে ও তাঁকে ক্ষমা করুন এবং তাঁর পরে আমাকে উত্তম পরিণাম দিন।” আমি তা বললাম, আর আল্লাহ আমাকে তাঁর চেয়ে উত্তম একজন দিলেন: মুহাম্মদ ﷺ।",
    ],
    arabic:
      "عَنْ أُمِّ سَلَمَةَ، قَالَتْ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «إِذَا حَضَرْتُمُ الْمَرِيضَ أَوِ الْمَيِّتَ فَقُولُوا خَيْرًا فَإِنَّ الْمَلَائِكَةَ يُؤَمِّنُونَ عَلَى مَا تَقُولُونَ». قَالَتْ فَلَمَّا مَاتَ أَبُو سَلَمَةَ أَتَيْتُ النَّبِيَّ صلى الله عليه وسلم فَقُلْتُ يَا رَسُولَ اللَّهِ إِنَّ أَبَا سَلَمَةَ قَدْ مَاتَ قَالَ: «قُولِي اللَّهُمَّ اغْفِرْ لِي وَلَهُ وَأَعْقِبْنِي مِنْهُ عُقْبَى حَسَنَةً». قَالَتْ فَقُلْتُ فَأَعْقَبَنِي اللَّهُ مَنْ هُوَ خَيْرٌ لِي مِنْهُ مُحَمَّدًا صلى الله عليه وسلم.",
  },
  {
    id: 900093,
    ref: "muslim:920a",
    topics: [492, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 920", "মুসলিম ৯২০ বর্ণনা করেছেন"],
    title: ["Closing the eyes of someone who has died", "মৃতের চোখ বন্ধ করা"],
    text: [
      "Umm Salamah reported: The Messenger of Allah ﷺ came to Abu Salamah when his eyes had become fixed. He closed them and said: “When the soul is taken, the eyes follow it.” Some of his family cried out, so he said: “Ask only for good for yourselves, for the angels say Amin to what you say.” Then he said: “O Allah, forgive Abu Salamah, raise his rank among the rightly guided, and take care of those he leaves behind. Forgive us and him, Lord of the worlds. Make his grave wide for him and fill it with light.”",
      "উম্মে সালামা (রা.) বলেন: রাসুলুল্লাহ ﷺ আবু সালামার কাছে এলেন, তখন তাঁর চোখ স্থির হয়ে গিয়েছিল। তিনি তা বন্ধ করে দিয়ে বললেন: “রুহ কবজ করা হলে চোখ তার অনুসরণ করে।” পরিবারের কেউ কেউ চিৎকার করে উঠলে তিনি বললেন: “নিজেদের জন্য শুধু ভালোই চাও, কারণ তোমরা যা বলো ফেরেশতারা তাতে আমিন বলেন।” তারপর বললেন: “হে আল্লাহ, আবু সালামাকে ক্ষমা করুন, হিদায়াতপ্রাপ্তদের মধ্যে তাঁর মর্যাদা বাড়িয়ে দিন এবং তিনি যাদের রেখে গেছেন তাদের দেখাশোনা করুন। হে বিশ্বজগতের রব, আমাদের ও তাঁকে ক্ষমা করুন। তাঁর কবর প্রশস্ত করুন এবং তাতে আলো দিন।”",
    ],
    arabic:
      "عَنْ أُمِّ سَلَمَةَ، قَالَتْ دَخَلَ رَسُولُ اللَّهِ صلى الله عليه وسلم عَلَى أَبِي سَلَمَةَ وَقَدْ شَقَّ بَصَرُهُ فَأَغْمَضَهُ ثُمَّ قَالَ: «إِنَّ الرُّوحَ إِذَا قُبِضَ تَبِعَهُ الْبَصَرُ». فَضَجَّ نَاسٌ مِنْ أَهْلِهِ فَقَالَ: «لَا تَدْعُوا عَلَى أَنْفُسِكُمْ إِلَّا بِخَيْرٍ فَإِنَّ الْمَلَائِكَةَ يُؤَمِّنُونَ عَلَى مَا تَقُولُونَ». ثُمَّ قَالَ: «اللَّهُمَّ اغْفِرْ لأَبِي سَلَمَةَ وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ الْعَالَمِينَ وَافْسَحْ لَهُ فِي قَبْرِهِ. وَنَوِّرْ لَهُ فِيهِ».",
  },
  {
    id: 900094,
    ref: "muslim:916a",
    topics: [492],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 916", "মুসলিম ৯১৬ বর্ণনা করেছেন"],
    title: [
      "Say the words of faith gently to the dying",
      "মৃত্যুপথযাত্রীকে কালিমা মনে করিয়ে দেওয়া",
    ],
    text: [
      "Abu Sa‘id al-Khudri reported that the Messenger of Allah ﷺ said: “Prompt those of you who are dying to say: There is no god but Allah.”",
      "আবু সাইদ খুদরি (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের মৃত্যুপথযাত্রীদের ‘লা ইলাহা ইল্লাল্লাহ’ বলতে মনে করিয়ে দাও।”",
    ],
    arabic:
      "أَبَا سَعِيدٍ الْخُدْرِيَّ، يَقُولُ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «لَقِّنُوا مَوْتَاكُمْ لَا إِلَهَ إِلَّا اللَّهُ».",
  },
  {
    id: 900095,
    ref: "abudawud:3116",
    topics: [492],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3116", "আবু দাউদ ৩১১৬ বর্ণনা করেছেন"],
    title: ["Whose last words are the words of faith", "যার শেষ কথা কালিমা"],
    text: [
      "Mu‘adh ibn Jabal reported that the Messenger of Allah ﷺ said: “Whoever’s last words are ‘There is no god but Allah’ will enter Paradise.”",
      "মুয়াজ ইবনে জাবাল (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যার শেষ কথা হবে ‘লা ইলাহা ইল্লাল্লাহ’, সে জান্নাতে যাবে।”",
    ],
    arabic:
      "عَنْ مُعَاذِ بْنِ جَبَلٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «مَنْ كَانَ آخِرُ كَلَامِهِ لَا إِلَهَ إِلَّا اللَّهُ دَخَلَ الْجَنَّةَ».",
  },
  {
    id: 900096,
    ref: "muslim:947",
    topics: [495],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 947", "মুসলিম ৯৪৭ বর্ণনা করেছেন"],
    title: [
      "A hundred people praying for one who died",
      "জানাজায় একশ জনের সুপারিশ",
    ],
    text: [
      "Aishah reported that the Prophet ﷺ said: “No one dies and is prayed over by a group of Muslims that reaches a hundred, all of them interceding for him, but their intercession for him is accepted.”",
      "আয়েশা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “কোনো মৃত ব্যক্তির জানাজা যদি একশ জন মুসলিম পড়ে এবং সবাই তার জন্য সুপারিশ করে, তবে তার ব্যাপারে তাদের সুপারিশ কবুল করা হয়।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «مَا مِنْ مَيِّتٍ يُصَلِّي عَلَيْهِ أُمَّةٌ مِنَ الْمُسْلِمِينَ يَبْلُغُونَ مِائَةً كُلُّهُمْ يَشْفَعُونَ لَهُ إِلَّا شُفِّعُوا فِيهِ».",
  },
  {
    id: 900097,
    ref: "abudawud:3199",
    topics: [495, 311],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3199", "আবু দাউদ ৩১৯৯ বর্ণনা করেছেন"],
    title: [
      "Pray sincerely for the one who has died",
      "মৃতের জন্য আন্তরিক দোয়া",
    ],
    text: [
      "Abu Hurayrah reported: I heard the Messenger of Allah ﷺ say: “When you pray over someone who has died, make sincere dua for him.”",
      "আবু হুরায়রা (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “তোমরা মৃতের জানাজা পড়লে তার জন্য আন্তরিকভাবে দোয়া করো।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «إِذَا صَلَّيْتُمْ عَلَى الْمَيِّتِ فَأَخْلِصُوا لَهُ الدُّعَاءَ».",
  },
  {
    id: 900098,
    ref: "muslim:963b",
    topics: [495, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 963", "মুসলিম ৯৬৩ বর্ণনা করেছেন"],
    title: ["The dua for one person who has died", "একজন মৃতের জন্য দোয়া"],
    text: [
      "Awf ibn Malik reported: The Messenger of Allah ﷺ prayed a funeral prayer, and I memorised from his dua: “O Allah, forgive him and have mercy on him, keep him safe and pardon him. Honour his arrival and make his entrance wide. Wash him with water, snow and hail, and cleanse him of mistakes as You cleanse a white garment of dirt. Give him a home better than his home, a family better than his family and a spouse better than his spouse. Let him enter Paradise, and protect him from the punishment of the grave”, or he said “the punishment of the Fire.” Awf said: I even wished that I were that dead man.",
      "আওফ ইবনে মালিক (রা.) বলেন: রাসুলুল্লাহ ﷺ এক জানাজা পড়লেন, আমি তাঁর দোয়া থেকে মুখস্থ করলাম: “হে আল্লাহ, তাঁকে ক্ষমা করুন, রহম করুন, নিরাপদে রাখুন ও মাফ করে দিন। তাঁকে সম্মানের সাথে গ্রহণ করুন, তাঁর প্রবেশস্থল প্রশস্ত করুন। তাঁকে পানি, বরফ ও শিলা দিয়ে ধুয়ে দিন এবং ভুলত্রুটি থেকে এমন পরিষ্কার করুন, যেমন সাদা কাপড় ময়লা থেকে পরিষ্কার করেন। তাঁকে তাঁর ঘরের চেয়ে উত্তম ঘর, পরিবারের চেয়ে উত্তম পরিবার ও সঙ্গীর চেয়ে উত্তম সঙ্গী দিন। তাঁকে জান্নাতে নিন এবং কবরের আজাব থেকে রক্ষা করুন”, অথবা বলেছেন “জাহান্নামের আজাব থেকে।” আওফ বলেন: আমার এমনও ইচ্ছা হলো, যদি আমিই সেই মৃত ব্যক্তি হতাম!",
    ],
    arabic:
      "عَوْفَ بْنَ مَالِكٍ، يَقُولُ صَلَّى رَسُولُ اللَّهِ صلى الله عليه وسلم عَلَى جَنَازَةٍ فَحَفِظْتُ مِنْ دُعَائِهِ وَهُوَ يَقُولُ: «اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الأَبْيَضَ مِنَ الدَّنَسِ وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ وَأَدْخِلْهُ الْجَنَّةَ وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ أَوْ مِنْ عَذَابِ النَّارِ». قَالَ حَتَّى تَمَنَّيْتُ أَنْ أَكُونَ أَنَا ذَلِكَ الْمَيِّتَ.",
  },
  {
    id: 900099,
    ref: "abudawud:3213",
    topics: [496, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3213", "আবু দাউদ ৩২১৩ বর্ণনা করেছেন"],
    title: [
      "What to say when laying someone in the grave",
      "কবরে রাখার সময় যা বলবেন",
    ],
    text: [
      "Ibn Umar reported that when the Prophet ﷺ placed someone in the grave he would say: “In the name of Allah, and upon the way of the Messenger of Allah ﷺ.”",
      "ইবনে উমর (রা.) থেকে বর্ণিত, নবী ﷺ মৃতকে কবরে রাখার সময় বলতেন: “আল্লাহর নামে এবং রাসুলুল্লাহ ﷺ-এর সুন্নাহ অনুযায়ী।”",
    ],
    arabic:
      "عَنِ ابْنِ عُمَرَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ إِذَا وَضَعَ الْمَيِّتَ فِي الْقَبْرِ قَالَ: «بِسْمِ اللَّهِ وَعَلَى سُنَّةِ رَسُولِ اللَّهِ صلى الله عليه وسلم».",
  },
  {
    id: 900100,
    ref: "abudawud:3221",
    topics: [496, 499],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3221", "আবু দাউদ ৩২২১ বর্ণনা করেছেন"],
    title: ["Stay and pray after the burial", "দাফনের পর থেমে দোয়া করুন"],
    text: [
      "Uthman ibn Affan reported that when the Prophet ﷺ had finished burying someone, he would stand by the grave and say: “Ask forgiveness for your brother and ask that he be made firm, for he is being questioned now.”",
      "উসমান ইবনে আফফান (রা.) থেকে বর্ণিত, নবী ﷺ কাউকে দাফন শেষে কবরের পাশে দাঁড়িয়ে বলতেন: “তোমাদের ভাইয়ের জন্য ক্ষমা চাও এবং তার দৃঢ়তার জন্য দোয়া করো, কারণ এখন তাকে প্রশ্ন করা হচ্ছে।”",
    ],
    arabic:
      "عَنْ عُثْمَانَ بْنِ عَفَّانَ، قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا فَرَغَ مِنْ دَفْنِ الْمَيِّتِ وَقَفَ عَلَيْهِ فَقَالَ: «اسْتَغْفِرُوا لأَخِيكُمْ وَسَلُوا لَهُ التَّثْبِيتَ فَإِنَّهُ الآنَ يُسْأَلُ».",
  },
  {
    id: 900101,
    ref: "abudawud:3132",
    topics: [497, 290],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 3132", "আবু দাউদ ৩১৩২ বর্ণনা করেছেন"],
    title: [
      "Cook for the family of the one who died",
      "মৃতের পরিবারের জন্য খাবার",
    ],
    text: [
      "Abdullah ibn Ja‘far reported that the Messenger of Allah ﷺ said: “Prepare food for the family of Ja‘far, for something has come upon them that keeps them occupied.”",
      "আবদুল্লাহ ইবনে জাফর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “জাফরের পরিবারের জন্য খাবার তৈরি করো, কারণ তাদের উপর এমন কিছু এসেছে যা তাদের ব্যস্ত করে রেখেছে।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ جَعْفَرٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «اصْنَعُوا لآلِ جَعْفَرٍ طَعَامًا فَإِنَّهُ قَدْ أَتَاهُمْ أَمْرٌ شَغَلَهُمْ».",
  },
  {
    id: 900102,
    ref: "bukhari:1304",
    topics: [492, 497],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1304", "বুখারী ১৩০৪ বর্ণনা করেছেন"],
    title: ["Tears are allowed", "চোখের পানিতে দোষ নেই"],
    text: [
      "Abdullah ibn Umar reported: Sa‘d ibn Ubadah fell ill, and the Prophet ﷺ came to visit him with Abd ar-Rahman ibn Awf, Sa‘d ibn Abi Waqqas and Abdullah ibn Mas‘ud. He found him surrounded by his family and asked: “Has he passed away?” They said: “No, Messenger of Allah.” The Prophet ﷺ wept, and when the people saw him weep they wept too. He said: “Listen: Allah does not punish for the tears of the eye or the sadness of the heart. He punishes or shows mercy because of this”, and he pointed to his tongue. “And the dead person suffers because of his family’s wailing over him.”",
      "আবদুল্লাহ ইবনে উমর (রা.) বলেন: সাদ ইবনে উবাদা অসুস্থ হলে নবী ﷺ আবদুর রহমান ইবনে আওফ, সাদ ইবনে আবি ওয়াক্কাস ও আবদুল্লাহ ইবনে মাসউদকে নিয়ে তাঁকে দেখতে এলেন। তিনি তাঁকে পরিবার-পরিবেষ্টিত অবস্থায় পেয়ে জিজ্ঞাসা করলেন: “তিনি কি চলে গেছেন?” তাঁরা বললেন: “না, ইয়া রাসুলাল্লাহ।” নবী ﷺ কাঁদলেন, তাঁকে কাঁদতে দেখে অন্যরাও কাঁদলেন। তিনি বললেন: “শোনো: আল্লাহ চোখের পানি বা অন্তরের দুঃখের জন্য শাস্তি দেন না। তিনি শাস্তি দেন বা দয়া করেন এটির কারণে”, বলে তিনি জিহ্বার দিকে ইশারা করলেন। “আর পরিবারের বিলাপের কারণে মৃতের কষ্ট হয়।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رضي الله عنهما قَالَ اشْتَكَى سَعْدُ بْنُ عُبَادَةَ شَكْوَى لَهُ فَأَتَاهُ النَّبِيُّ صلى الله عليه وسلم يَعُودُهُ مَعَ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ وَسَعْدِ بْنِ أَبِي وَقَّاصٍ وَعَبْدِ اللَّهِ بْنِ مَسْعُودٍ رضي الله عنهم فَلَمَّا دَخَلَ عَلَيْهِ فَوَجَدَهُ فِي غَاشِيَةِ أَهْلِهِ فَقَالَ: «قَدْ قَضَى». قَالُوا لَا يَا رَسُولَ اللَّهِ. فَبَكَى النَّبِيُّ صلى الله عليه وسلم فَلَمَّا رَأَى الْقَوْمُ بُكَاءَ النَّبِيِّ صلى الله عليه وسلم بَكَوْا فَقَالَ: «أَلَا تَسْمَعُونَ إِنَّ اللَّهَ لَا يُعَذِّبُ بِدَمْعِ الْعَيْنِ، وَلَا بِحُزْنِ الْقَلْبِ، وَلَكِنْ يُعَذِّبُ بِهَذَا وَأَشَارَ إِلَى لِسَانِهِ أَوْ يَرْحَمُ وَإِنَّ الْمَيِّتَ يُعَذَّبُ بِبُكَاءِ أَهْلِهِ عَلَيْهِ».",
  },
  {
    id: 900103,
    ref: "muslim:976b",
    topics: [498],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 976", "মুসলিম ৯৭৬ বর্ণনা করেছেন"],
    title: [
      "The Prophet ﷺ visited his mother’s grave",
      "নবী ﷺ তাঁর মায়ের কবর জিয়ারত করেছেন",
    ],
    text: [
      "Abu Hurayrah reported: The Prophet ﷺ visited the grave of his mother. He wept, and made those around him weep. He said: “I asked my Lord to let me ask forgiveness for her, and I was not permitted. I asked to visit her grave, and I was permitted. So visit the graves, for they remind you of death.”",
      "আবু হুরায়রা (রা.) বলেন: নবী ﷺ তাঁর মায়ের কবর জিয়ারত করলেন। তিনি কাঁদলেন এবং আশপাশের সবাইকে কাঁদালেন। তিনি বললেন: “আমি আমার রবের কাছে তাঁর জন্য ক্ষমা চাওয়ার অনুমতি চেয়েছিলাম, অনুমতি পাইনি। তাঁর কবর জিয়ারতের অনুমতি চেয়েছি, পেয়েছি। তাই তোমরা কবর জিয়ারত করো, তা মৃত্যুকে মনে করিয়ে দেয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ زَارَ النَّبِيُّ صلى الله عليه وسلم قَبْرَ أُمِّهِ فَبَكَى وَأَبْكَى مَنْ حَوْلَهُ فَقَالَ: «اسْتَأْذَنْتُ رَبِّي فِي أَنْ أَسْتَغْفِرَ لَهَا فَلَمْ يُؤْذَنْ لِي وَاسْتَأْذَنْتُهُ فِي أَنْ أَزُورَ قَبْرَهَا فَأُذِنَ لِي فَزُورُوا الْقُبُورَ فَإِنَّهَا تُذَكِّرُ الْمَوْتَ».",
  },
  {
    id: 900104,
    ref: "muslim:977a",
    topics: [498],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 977", "মুসলিম ৯৭৭ বর্ণনা করেছেন"],
    title: ["Visit the graves", "কবর জিয়ারত করো"],
    text: [
      "Buraydah reported that the Messenger of Allah ﷺ said: “I had forbidden you to visit graves; now visit them. I had forbidden you to keep the meat of the sacrifice longer than three days; now keep it as long as you like. And I had forbidden you to make fruit drinks except in waterskins; now drink from any vessel, but do not drink anything that intoxicates.”",
      "বুরাইদা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “আমি তোমাদের কবর জিয়ারত করতে নিষেধ করেছিলাম; এখন জিয়ারত করো। তিন দিনের বেশি কুরবানির গোশত রাখতে নিষেধ করেছিলাম; এখন যত দিন ইচ্ছা রাখো। আর চামড়ার মশক ছাড়া ফলের পানীয় বানাতে নিষেধ করেছিলাম; এখন যেকোনো পাত্রে পান করো, তবে নেশার কিছু পান কোরো না।”",
    ],
    arabic:
      "عَنْ أَبِيهِ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «نَهَيْتُكُمْ عَنْ زِيَارَةِ الْقُبُورِ فَزُورُوهَا وَنَهَيْتُكُمْ عَنْ لُحُومِ الأَضَاحِيِّ فَوْقَ ثَلَاثٍ فَأَمْسِكُوا مَا بَدَا لَكُمْ وَنَهَيْتُكُمْ عَنِ النَّبِيذِ إِلَّا فِي سِقَاءٍ فَاشْرَبُوا فِي الأَسْقِيَةِ كُلِّهَا وَلَا تَشْرَبُوا مُسْكِرًا».",
  },
  {
    id: 900105,
    ref: "muslim:971",
    topics: [498],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 971", "মুসলিম ৯৭১ বর্ণনা করেছেন"],
    title: ["Do not sit on a grave", "কবরের উপর বসবেন না"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “It would be better for one of you to sit on a live coal that burns through his clothes to his skin than to sit on a grave.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “কবরের উপর বসার চেয়ে তোমাদের কারও জ্বলন্ত কয়লার উপর বসা উত্তম, যা তার কাপড় পুড়িয়ে চামড়া পর্যন্ত পৌঁছে যায়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «لأَنْ يَجْلِسَ أَحَدُكُمْ عَلَى جَمْرَةٍ فَتُحْرِقَ ثِيَابَهُ فَتَخْلُصَ إِلَى جِلْدِهِ خَيْرٌ لَهُ مِنْ أَنْ يَجْلِسَ عَلَى قَبْرٍ».",
  },
  {
    id: 900106,
    ref: "muslim:970a",
    topics: [498, 496],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 970", "মুসলিম ৯৭০ বর্ণনা করেছেন"],
    title: [
      "No plastering or building on graves",
      "কবর পাকা করা ও তার উপর নির্মাণ নিষেধ",
    ],
    text: [
      "Jabir reported that the Messenger of Allah ﷺ forbade plastering a grave, sitting on it and building over it.",
      "জাবির (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ কবর পাকা করতে, তার উপর বসতে এবং তার উপর কিছু নির্মাণ করতে নিষেধ করেছেন।",
    ],
    arabic:
      "عَنْ جَابِرٍ، قَالَ نَهَى رَسُولُ اللَّهِ صلى الله عليه وسلم أَنْ يُجَصَّصَ الْقَبْرُ وَأَنْ يُقْعَدَ عَلَيْهِ وَأَنْ يُبْنَى عَلَيْهِ.",
  },
  {
    id: 900107,
    ref: "tirmidhi:1078",
    topics: [492, 146],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1078", "তিরমিযী ১০৭৮ বর্ণনা করেছেন"],
    title: ["Pay the debts of the one who has died", "মৃতের ঋণ শোধ করুন"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “The soul of a believer is held back by his debt until it is paid for him.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “মুমিনের রুহ তার ঋণের কারণে আটকে থাকে, যতক্ষণ না তা শোধ করা হয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «نَفْسُ الْمُؤْمِنِ مُعَلَّقَةٌ بِدَيْنِهِ حَتَّى يُقْضَى عَنْهُ».",
  },
  {
    id: 900108,
    ref: "muslim:1630",
    topics: [499, 511, 166],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1630", "মুসলিম ১৬৩০ বর্ণনা করেছেন"],
    title: [
      "Giving for a father who left no will",
      "অসিয়ত না করে যাওয়া বাবার জন্য দান",
    ],
    text: [
      "Abu Hurayrah reported that a man said to the Prophet ﷺ: “My father died and left wealth, but he made no will. Will it make up for him if I give charity on his behalf?” He said: “Yes.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, এক ব্যক্তি নবী ﷺ-কে বললেন: “আমার বাবা সম্পদ রেখে মারা গেছেন, কিন্তু অসিয়ত করেননি। আমি তাঁর পক্ষ থেকে দান করলে কি তা তাঁর জন্য কাফফারা হবে?” তিনি বললেন: “হ্যাঁ।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَجُلًا، قَالَ لِلنَّبِيِّ صلى الله عليه وسلم إِنَّ أَبِي مَاتَ وَتَرَكَ مَالًا وَلَمْ يُوصِ فَهَلْ يُكَفِّرُ عَنْهُ أَنْ أَتَصَدَّقَ عَنْهُ قَالَ: «نَعَمْ».",
  },
  {
    id: 900109,
    ref: "nasai:1870",
    topics: [497, 280],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by An-Nasa’i 1870", "নাসাঈ ১৮৭০ বর্ণনা করেছেন"],
    title: [
      "A child waiting at the gate of Paradise",
      "জান্নাতের দরজায় অপেক্ষায় থাকা শিশু",
    ],
    text: [
      "Qurrah reported that a man came to the Prophet ﷺ with his son. The Prophet ﷺ asked him: “Do you love him?” He said: “May Allah love you as I love him.” Then the child died. The Prophet ﷺ noticed that the man was missing and asked about him. He told him: “Would it not make you happy that whichever gate of Paradise you come to, you find him there, running to open it for you?”",
      "কুররা (রা.) থেকে বর্ণিত, এক ব্যক্তি তাঁর ছেলেকে নিয়ে নবী ﷺ-এর কাছে এলেন। নবী ﷺ জিজ্ঞাসা করলেন: “তুমি কি তাকে ভালোবাসো?” তিনি বললেন: “আমি তাকে যেমন ভালোবাসি, আল্লাহ আপনাকে তেমন ভালোবাসুন।” এরপর শিশুটি মারা গেল। নবী ﷺ লোকটিকে না দেখে তাঁর খোঁজ নিলেন এবং বললেন: “তুমি কি এতে খুশি হবে না যে, জান্নাতের যে দরজাতেই যাবে, সেখানে তাকে পাবে, তোমার জন্য দরজা খুলতে দৌড়ে আসছে?”",
    ],
    arabic:
      "عَنْ أَبِيهِ، رضي الله عنه أَنَّ رَجُلًا، أَتَى النَّبِيَّ صلى الله عليه وسلم وَمَعَهُ ابْنٌ لَهُ فَقَالَ لَهُ: «أَتُحِبُّهُ». فَقَالَ أَحَبَّكَ اللَّهُ كَمَا أُحِبُّهُ. فَمَاتَ فَفَقَدَهُ فَسَأَلَ عَنْهُ فَقَالَ: «مَا يَسُرُّكَ أَنْ لَا تَأْتِيَ بَابًا مِنْ أَبْوَابِ الْجَنَّةِ إِلَّا وَجَدْتَهُ عِنْدَهُ يَسْعَى يَفْتَحُ لَكَ».",
  },
  {
    id: 900110,
    ref: "bukhari:1249",
    topics: [497, 280],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1249", "বুখারী ১২৪৯ বর্ণনা করেছেন"],
    title: ["Parents who lose their children", "যে মা-বাবা সন্তান হারান"],
    text: [
      "Abu Sa‘id reported that the women said to the Prophet ﷺ: “Set aside a day for us.” So he taught them, and said: “Any woman who loses three of her children, they will be a shield for her from the Fire.” A woman asked: “And two?” He said: “And two.”",
      "আবু সাইদ (রা.) থেকে বর্ণিত, নারীরা নবী ﷺ-কে বললেন: “আমাদের জন্য একটি দিন ঠিক করুন।” তিনি তাঁদের উপদেশ দিলেন এবং বললেন: “যে নারীর তিনটি সন্তান মারা যায়, তারা তার জন্য জাহান্নাম থেকে আড়াল হবে।” এক নারী বললেন: “আর দুটি হলে?” তিনি বললেন: “দুটি হলেও।”",
    ],
    arabic:
      "عَنْ أَبِي سَعِيدٍ، رضي الله عنه أَنَّ النِّسَاءَ، قُلْنَ لِلنَّبِيِّ صلى الله عليه وسلم اجْعَلْ لَنَا يَوْمًا. فَوَعَظَهُنَّ، وَقَالَ: «أَيُّمَا امْرَأَةٍ مَاتَ لَهَا ثَلَاثَةٌ مِنَ الْوَلَدِ كَانُوا حِجَابًا مِنَ النَّارِ». قَالَتِ امْرَأَةٌ وَاثْنَانِ. قَالَ: «وَاثْنَانِ».",
  },
  {
    id: 900111,
    ref: "bukhari:1312",
    topics: [496, 282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1312", "বুখারী ১৩১২ বর্ণনা করেছেন"],
    title: ["Respect for every funeral", "প্রতিটি জানাজার প্রতি সম্মান"],
    text: [
      "Abd ar-Rahman ibn Abi Layla said: Sahl ibn Hunayf and Qays ibn Sa‘d were sitting at al-Qadisiyyah when a funeral passed by, and they stood up. They were told that it was one of the non-Muslims of that land. They said: A funeral passed by the Prophet ﷺ and he stood up. He was told: “It is the funeral of a Jew.” He said: “Is it not a soul?”",
      "আবদুর রহমান ইবনে আবি লায়লা বলেন: সাহল ইবনে হুনাইফ ও কায়স ইবনে সাদ (রা.) কাদিসিয়ায় বসে ছিলেন। তাঁদের পাশ দিয়ে একটি লাশ নেওয়া হলে তাঁরা দাঁড়িয়ে গেলেন। তাঁদের বলা হলো, ইনি এ এলাকার একজন অমুসলিম। তাঁরা বললেন: নবী ﷺ-এর পাশ দিয়ে একটি লাশ নেওয়া হলে তিনি দাঁড়িয়েছিলেন। তাঁকে বলা হলো: “এটি এক ইহুদির লাশ।” তিনি বললেন: “সে কি একটি প্রাণ নয়?”",
    ],
    arabic:
      "كَانَ سَهْلُ بْنُ حُنَيْفٍ وَقَيْسُ بْنُ سَعْدٍ قَاعِدَيْنِ بِالْقَادِسِيَّةِ، فَمَرُّوا عَلَيْهِمَا بِجَنَازَةٍ فَقَامَا. فَقِيلَ لَهُمَا إِنَّهَا مِنْ أَهْلِ الأَرْضِ، أَىْ مِنْ أَهْلِ الذِّمَّةِ فَقَالَا إِنَّ النَّبِيَّ صلى الله عليه وسلم مَرَّتْ بِهِ جَنَازَةٌ فَقَامَ فَقِيلَ لَهُ إِنَّهَا جَنَازَةُ يَهُودِيٍّ. فَقَالَ: «أَلَيْسَتْ نَفْسًا».",
  },
  {
    id: 900112,
    ref: "abudawud:1552",
    topics: [313, 492],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 1552", "আবু দাউদ ১৫৫২ বর্ণনা করেছেন"],
    title: [
      "Refuge from a sudden, hard death",
      "আকস্মিক ও কঠিন মৃত্যু থেকে আশ্রয়",
    ],
    text: [
      "Abu al-Yasar reported that the Messenger of Allah ﷺ used to pray: “O Allah, I seek refuge in You from being crushed, and from falling from a height. I seek refuge in You from drowning, burning and extreme old age. I seek refuge in You from Satan leading me astray at death, from dying while turning away from Your path, and from dying of a poisonous sting.”",
      "আবুল ইয়াসার (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ দোয়া করতেন: “হে আল্লাহ, আমি আপনার আশ্রয় চাই চাপা পড়া থেকে, উপর থেকে পড়ে যাওয়া থেকে। আশ্রয় চাই ডুবে যাওয়া, পুড়ে যাওয়া ও চরম বার্ধক্য থেকে। আশ্রয় চাই মৃত্যুর সময় শয়তান আমাকে বিভ্রান্ত করা থেকে, আপনার পথ থেকে পিঠ ফিরিয়ে মারা যাওয়া থেকে এবং বিষাক্ত দংশনে মারা যাওয়া থেকে।”",
    ],
    arabic:
      "عَنْ أَبِي الْيَسَرِ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ يَدْعُو: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدْمِ وَأَعُوذُ بِكَ مِنَ التَّرَدِّي وَأَعُوذُ بِكَ مِنَ الْغَرَقِ وَالْحَرَقِ وَالْهَرَمِ وَأَعُوذُ بِكَ أَنْ يَتَخَبَّطَنِي الشَّيْطَانُ عِنْدَ الْمَوْتِ وَأَعُوذُ بِكَ أَنْ أَمُوتَ فِي سَبِيلِكَ مُدْبِرًا وَأَعُوذُ بِكَ أَنْ أَمُوتَ لَدِيغًا».",
  },
  {
    id: 900113,
    ref: "bukhari:5653",
    topics: [280, 297],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5653", "বুখারী ৫৬৫৩ বর্ণনা করেছেন"],
    title: ["Patience when losing one’s sight", "দৃষ্টিশক্তি হারিয়ে ধৈর্য"],
    text: [
      "Anas ibn Malik reported: I heard the Prophet ﷺ say: “Allah said: When I test My servant in his two beloved ones and he is patient, I give him Paradise in return for them.” He meant the eyes.",
      "আনাস ইবনে মালিক (রা.) বলেন: আমি নবী ﷺ-কে বলতে শুনেছি: “আল্লাহ বলেছেন: আমি যখন আমার বান্দাকে তার প্রিয় দুটি জিনিস দিয়ে পরীক্ষা করি আর সে ধৈর্য ধরে, তার বদলে আমি তাকে জান্নাত দিই।” তিনি চোখ দুটির কথা বুঝিয়েছেন।",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه قَالَ سَمِعْتُ النَّبِيَّ صلى الله عليه وسلم يَقُولُ: «إِنَّ اللَّهَ قَالَ إِذَا ابْتَلَيْتُ عَبْدِي بِحَبِيبَتَيْهِ فَصَبَرَ عَوَّضْتُهُ مِنْهُمَا الْجَنَّةَ».",
  },
  {
    id: 900114,
    ref: "bukhari:5678",
    topics: [207],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5678", "বুখারী ৫৬৭৮ বর্ণনা করেছেন"],
    title: ["Every illness has a cure", "প্রতিটি রোগের আরোগ্য আছে"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “Allah has not sent down any illness without sending down a cure for it.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “আল্লাহ এমন কোনো রোগ দেননি, যার আরোগ্য দেননি।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً».",
  },
  {
    id: 900115,
    ref: "muslim:2204",
    topics: [207, 208],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2204", "মুসলিম ২২০৪ বর্ণনা করেছেন"],
    title: [
      "The right medicine heals by Allah’s leave",
      "সঠিক ওষুধে আল্লাহর ইচ্ছায় আরোগ্য",
    ],
    text: [
      "Jabir reported that the Messenger of Allah ﷺ said: “Every illness has a medicine. When the medicine that fits the illness is found, it is healed by the permission of Allah, Mighty and Majestic.”",
      "জাবির (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “প্রতিটি রোগের ওষুধ আছে। রোগের সঠিক ওষুধ পাওয়া গেলে মহান আল্লাহর অনুমতিতে সুস্থতা আসে।”",
    ],
    arabic:
      "عَنْ جَابِرٍ، عَنْ رَسُولِ اللَّهِ صلى الله عليه وسلم أَنَّهُ قَالَ: «لِكُلِّ دَاءٍ دَوَاءٌ فَإِذَا أُصِيبَ دَوَاءُ الدَّاءِ بَرَأَ بِإِذْنِ اللَّهِ عَزَّ وَجَلَّ».",
  },
  {
    id: 900116,
    ref: "tirmidhi:2038",
    topics: [207, 208],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 2038", "তিরমিযী ২০৩৮ বর্ণনা করেছেন"],
    title: ["Seek treatment", "চিকিৎসা নাও"],
    text: [
      "Usamah ibn Sharik reported: Some desert Arabs asked: “Messenger of Allah, should we not seek treatment?” He said: “Yes, servants of Allah, seek treatment, for Allah has not made any illness without making a cure for it”, or he said “a medicine”, “except for one illness.” They asked: “Messenger of Allah, what is it?” He said: “Old age.”",
      "উসামা ইবনে শারিক (রা.) বলেন: কয়েকজন বেদুইন জিজ্ঞাসা করলেন: “ইয়া রাসুলাল্লাহ, আমরা কি চিকিৎসা নেব না?” তিনি বললেন: “হ্যাঁ, আল্লাহর বান্দারা, চিকিৎসা নাও, কারণ আল্লাহ এমন কোনো রোগ দেননি যার আরোগ্য রাখেননি”, অথবা বলেছেন “ওষুধ”, “একটি রোগ ছাড়া।” তাঁরা জিজ্ঞাসা করলেন: “ইয়া রাসুলাল্লাহ, সেটি কী?” তিনি বললেন: “বার্ধক্য।”",
    ],
    arabic:
      "عَنْ أُسَامَةَ بْنِ شَرِيكٍ، قَالَ قَالَتِ الأَعْرَابُ يَا رَسُولَ اللَّهِ أَلَا نَتَدَاوَى قَالَ: «نَعَمْ يَا عِبَادَ اللَّهِ تَدَاوَوْا فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ شِفَاءً أَوْ قَالَ دَوَاءً إِلَّا دَاءً وَاحِدًا». قَالُوا يَا رَسُولَ اللَّهِ وَمَا هُوَ قَالَ: «الْهَرَمُ».",
  },
  {
    id: 900117,
    ref: "muslim:2568a",
    topics: [297],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2568", "মুসলিম ২৫৬৮ বর্ণনা করেছেন"],
    title: ["Visiting the ill", "অসুস্থকে দেখতে যাওয়া"],
    text: [
      "Thawban reported that the Messenger of Allah ﷺ said: “Whoever visits someone who is ill is in an orchard of Paradise until he returns.”",
      "সাওবান (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে অসুস্থকে দেখতে যায়, ফিরে আসা পর্যন্ত সে জান্নাতের বাগানে থাকে।”",
    ],
    arabic:
      "عَنْ ثَوْبَانَ، قَالَ أَبُو الرَّبِيعِ رَفَعَهُ إِلَى النَّبِيِّ صلى الله عليه وسلم وَفِي حَدِيثِ سَعِيدٍ قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «عَائِدُ الْمَرِيضِ فِي مَخْرَفَةِ الْجَنَّةِ حَتَّى يَرْجِعَ».",
  },
  {
    id: 900118,
    ref: "bukhari:5735",
    topics: [211, 207],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5735", "বুখারী ৫৭৩৫ বর্ণনা করেছেন"],
    title: [
      "Reciting the surahs of refuge when ill",
      "অসুস্থ হলে আশ্রয়ের সূরা পড়া",
    ],
    text: [
      "Aishah reported that during the illness in which he died, the Prophet ﷺ used to recite the surahs of refuge and blow over himself. When he became too weak, I recited them over him and wiped him with his own hand, for its blessing. The narrator asked az-Zuhri how he used to blow. He said: He would blow into his hands and then wipe his face with them.",
      "আয়েশা (রা.) থেকে বর্ণিত, নবী ﷺ যে অসুস্থতায় ইন্তেকাল করেন তাতে আশ্রয়ের সূরাগুলো পড়ে নিজের উপর ফুঁ দিতেন। তিনি বেশি দুর্বল হয়ে পড়লে আমি সেগুলো পড়ে তাঁর উপর ফুঁ দিতাম এবং বরকতের জন্য তাঁরই হাত দিয়ে তাঁকে মুছে দিতাম। বর্ণনাকারী যুহরিকে জিজ্ঞাসা করলেন, কীভাবে ফুঁ দিতেন? তিনি বললেন: দুই হাতে ফুঁ দিতেন, তারপর তা দিয়ে মুখ মুছতেন।",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ يَنْفُثُ عَلَى نَفْسِهِ فِي الْمَرَضِ الَّذِي مَاتَ فِيهِ بِالْمُعَوِّذَاتِ، فَلَمَّا ثَقُلَ كُنْتُ أَنْفِثُ عَلَيْهِ بِهِنَّ، وَأَمْسَحُ بِيَدِ نَفْسِهِ لِبَرَكَتِهَا. فَسَأَلْتُ الزُّهْرِيَّ كَيْفَ يَنْفِثُ قَالَ كَانَ يَنْفِثُ عَلَى يَدَيْهِ، ثُمَّ يَمْسَحُ بِهِمَا وَجْهَهُ.",
  },
  {
    id: 900119,
    ref: "bukhari:5738",
    topics: [211],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5738", "বুখারী ৫৭৩৮ বর্ণনা করেছেন"],
    title: ["Ruqyah for the evil eye", "বদনজরের জন্য রুকইয়া"],
    text: [
      "Aishah reported: The Messenger of Allah ﷺ told me, or he told people, to use ruqyah for the evil eye.",
      "আয়েশা (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে, অথবা লোকদের, বদনজরের জন্য রুকইয়া করতে বলেছেন।",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتْ أَمَرَنِي رَسُولُ اللَّهِ صلى الله عليه وسلم أَوْ أَمَرَ أَنْ يُسْتَرْقَى مِنَ الْعَيْنِ.",
  },
  {
    id: 900120,
    ref: "muslim:2188",
    topics: [211],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2188", "মুসলিম ২১৮৮ বর্ণনা করেছেন"],
    title: ["The evil eye is real", "বদনজর সত্য"],
    text: [
      "Ibn Abbas reported that the Prophet ﷺ said: “The evil eye is real. If anything could overtake the divine decree, the evil eye would overtake it. And if you are asked to wash for someone, then wash.”",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “বদনজর সত্য। কোনো কিছু যদি তাকদিরকে অতিক্রম করতে পারত, তবে বদনজর তা করত। আর তোমাদের কাউকে গোসলের পানি দিতে বলা হলে গোসল করে দাও।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «الْعَيْنُ حَقٌّ وَلَوْ كَانَ شَيْءٌ سَابَقَ الْقَدَرَ سَبَقَتْهُ الْعَيْنُ وَإِذَا اسْتُغْسِلْتُمْ فَاغْسِلُوا».",
  },
  {
    id: 900121,
    ref: "muslim:2200",
    topics: [211, 97],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2200", "মুসলিম ২২০০ বর্ণনা করেছেন"],
    title: [
      "Ruqyah is allowed when it holds no shirk",
      "শিরক না থাকলে রুকইয়ায় দোষ নেই",
    ],
    text: [
      "Awf ibn Malik al-Ashja‘i reported: We used to treat with ruqyah before Islam, so we asked: “Messenger of Allah, what do you think of it?” He said: “Show me your ruqyahs. There is no harm in ruqyah as long as it holds no shirk.”",
      "আওফ ইবনে মালিক আশজায়ি (রা.) বলেন: আমরা জাহেলি যুগে ঝাড়ফুঁক করতাম। তাই জিজ্ঞাসা করলাম: “ইয়া রাসুলাল্লাহ, এ ব্যাপারে আপনি কী বলেন?” তিনি বললেন: “তোমাদের ঝাড়ফুঁকের কথাগুলো আমাকে দেখাও। তাতে শিরক না থাকলে দোষ নেই।”",
    ],
    arabic:
      "عَنْ عَوْفِ بْنِ مَالِكٍ الأَشْجَعِيِّ، قَالَ كُنَّا نَرْقِي فِي الْجَاهِلِيَّةِ فَقُلْنَا يَا رَسُولَ اللَّهِ كَيْفَ تَرَى فِي ذَلِكَ فَقَالَ: «اعْرِضُوا عَلَىَّ رُقَاكُمْ لَا بَأْسَ بِالرُّقَى مَا لَمْ يَكُنْ فِيهِ شِرْكٌ».",
  },
  {
    id: 900122,
    ref: "muslim:2199a",
    topics: [211, 282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2199", "মুসলিম ২১৯৯ বর্ণনা করেছেন"],
    title: ["Help your brother where you can", "যেখানে পারো ভাইয়ের উপকার করো"],
    text: [
      "Jabir ibn Abdullah said: The Prophet ﷺ allowed the clan of Amr to use ruqyah for a snake bite. Jabir also said: A scorpion stung one of us while we were sitting with the Messenger of Allah ﷺ. A man asked: “Messenger of Allah, shall I recite over him?” He said: “Whoever of you can help his brother should do so.”",
      "জাবির ইবনে আবদুল্লাহ (রা.) বলেন: নবী ﷺ আমর গোত্রকে সাপের দংশনে ঝাড়ফুঁকের অনুমতি দিয়েছেন। জাবির আরও বলেন: আমরা রাসুলুল্লাহ ﷺ-এর সাথে বসে ছিলাম, আমাদের একজনকে বিচ্ছু দংশন করল। এক ব্যক্তি বললেন: “ইয়া রাসুলাল্লাহ, আমি কি তাকে ঝাড়ফুঁক করব?” তিনি বললেন: “তোমাদের যে তার ভাইয়ের উপকার করতে পারে, সে যেন করে।”",
    ],
    arabic:
      "جَابِرَ بْنَ عَبْدِ اللَّهِ، يَقُولُ أَرْخَصَ النَّبِيُّ صلى الله عليه وسلم فِي رُقْيَةِ الْحَيَّةِ لِبَنِي عَمْرٍو. قَالَ أَبُو الزُّبَيْرِ وَسَمِعْتُ جَابِرَ بْنَ عَبْدِ اللَّهِ، يَقُولُ لَدَغَتْ رَجُلًا مِنَّا عَقْرَبٌ وَنَحْنُ جُلُوسٌ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم. فَقَالَ رَجُلٌ يَا رَسُولَ اللَّهِ أَرْقِي قَالَ: «مَنِ اسْتَطَاعَ مِنْكُمْ أَنْ يَنْفَعَ أَخَاهُ فَلْيَفْعَلْ».",
  },
  {
    id: 900123,
    ref: "ibnmajah:3509",
    topics: [211, 283],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 3509", "ইবনে মাজাহ ৩৫০৯ বর্ণনা করেছেন"],
    title: [
      "Pray for a blessing when something pleases you",
      "কিছু ভালো লাগলে বরকতের দোয়া করুন",
    ],
    text: [
      "Abu Umamah ibn Sahl said: Amir ibn Rabi‘ah passed by Sahl ibn Hunayf while he was washing and said: “I have never seen anything like today, not even the skin of a girl who is kept from the sun.” At once Sahl fell to the ground. He was brought to the Prophet ﷺ, who asked: “Whom do you suspect?” They said: “Amir ibn Rabi‘ah.” He said: “Why does one of you kill his brother? When you see something in your brother that pleases you, pray for a blessing on him.” Then he called for water and told Amir to make wudu, washing his face, his arms to the elbows, his knees and inside his lower garment, and told him to pour the water over Sahl.",
      "আবু উমামা ইবনে সাহল বলেন: সাহল ইবনে হুনাইফ গোসল করছিলেন, আমির ইবনে রাবিয়া তাঁর পাশ দিয়ে যেতে যেতে বললেন: “আজকের মতো আর দেখিনি, পর্দায় থাকা মেয়ের চামড়াও এমন নয়।” সাথে সাথে সাহল মাটিতে পড়ে গেলেন। তাঁকে নবী ﷺ-এর কাছে আনা হলে তিনি বললেন: “তোমরা কাকে সন্দেহ করো?” তাঁরা বললেন: “আমির ইবনে রাবিয়াকে।” তিনি বললেন: “তোমাদের কেউ কেন তার ভাইকে হত্যা করে? ভাইয়ের মধ্যে ভালো লাগার কিছু দেখলে তার জন্য বরকতের দোয়া করো।” তারপর পানি আনিয়ে আমিরকে ওজু করতে বললেন; তিনি মুখ, কনুই পর্যন্ত হাত, হাঁটু ও লুঙ্গির ভেতরের অংশ ধুলেন। এরপর সেই পানি সাহলের উপর ঢালতে বললেন।",
    ],
    arabic:
      "مَرَّ عَامِرُ بْنُ رَبِيعَةَ بِسَهْلِ بْنِ حُنَيْفٍ وَهُوَ يَغْتَسِلُ فَقَالَ لَمْ أَرَ كَالْيَوْمِ وَلَا جِلْدَ مُخَبَّأَةٍ. فَمَا لَبِثَ أَنْ لُبِطَ بِهِ فَأُتِيَ بِهِ النَّبِيَّ صلى الله عليه وسلم فَقِيلَ لَهُ أَدْرِكْ سَهْلًا صَرِيعًا. قَالَ: «مَنْ تَتَّهِمُونَ بِهِ». قَالُوا عَامِرَ بْنَ رَبِيعَةَ. قَالَ: «عَلَامَ يَقْتُلُ أَحَدُكُمْ أَخَاهُ إِذَا رَأَى أَحَدُكُمْ مِنْ أَخِيهِ مَا يُعْجِبُهُ فَلْيَدْعُ لَهُ بِالْبَرَكَةِ». ثُمَّ دَعَا بِمَاءٍ فَأَمَرَ عَامِرًا أَنْ يَتَوَضَّأَ فَيَغْسِلَ وَجْهَهُ وَيَدَيْهِ إِلَى الْمِرْفَقَيْنِ وَرُكْبَتَيْهِ وَدَاخِلَةَ إِزَارِهِ وَأَمَرَهُ أَنْ يَصُبَّ عَلَيْهِ.",
  },
  {
    id: 900124,
    ref: "bukhari:5671",
    topics: [492, 280, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5671", "বুখারী ৫৬৭১ বর্ণনা করেছেন"],
    title: [
      "When life is hard, do not wish for death",
      "জীবন কঠিন হলে মৃত্যু চাইবেন না",
    ],
    text: [
      "Anas ibn Malik reported that the Prophet ﷺ said: “None of you should wish for death because of a harm that has touched him. If he must say something, let him say: O Allah, keep me alive as long as life is good for me, and take me when that is good for me.”",
      "আনাস ইবনে মালিক (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “কোনো কষ্টের কারণে তোমাদের কেউ যেন মৃত্যু কামনা না করে। কিছু বলতেই হলে সে যেন বলে: হে আল্লাহ, যতদিন জীবন আমার জন্য ভালো ততদিন আমাকে বাঁচিয়ে রাখুন, আর যখন মৃত্যু আমার জন্য ভালো তখন আমাকে নিয়ে নিন।”",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه قَالَ النَّبِيُّ صلى الله عليه وسلم: «لَا يَتَمَنَّيَنَّ أَحَدُكُمُ الْمَوْتَ مِنْ ضُرٍّ أَصَابَهُ، فَإِنْ كَانَ لَا بُدَّ فَاعِلًا فَلْيَقُلِ اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي».",
    note: [
      "If you are thinking of ending your life, please tell someone now: a person near you, a crisis line or the emergency number.",
      "নিজের জীবন শেষ করার কথা মাথায় এলে এখনই কাউকে বলুন: কাছের কেউ, সংকট সহায়তা লাইন বা জরুরি নম্বর।",
    ],
  },
  {
    id: 900125,
    ref: "bukhari:2620",
    topics: [273, 274],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2620", "বুখারী ২৬২০ বর্ণনা করেছেন"],
    title: [
      "Stay close to a mother who is not Muslim",
      "অমুসলিম মায়ের সাথেও সুসম্পর্ক",
    ],
    text: [
      "Asma, the daughter of Abu Bakr, reported: My mother came to me in the time of the Messenger of Allah ﷺ, while she still worshipped idols. I asked the Messenger of Allah ﷺ: “My mother has come and hopes for something from me. Shall I keep ties with her?” He said: “Yes, keep ties with your mother.”",
      "আবু বকর (রা.)-এর মেয়ে আসমা (রা.) বলেন: রাসুলুল্লাহ ﷺ-এর যুগে আমার মা আমার কাছে এলেন, তখন তিনি মুশরিক। আমি রাসুলুল্লাহ ﷺ-কে জিজ্ঞাসা করলাম: “আমার মা এসেছেন, তিনি আমার কাছে কিছু আশা করেন। আমি কি তাঁর সাথে সম্পর্ক রাখব?” তিনি বললেন: “হ্যাঁ, তোমার মায়ের সাথে সম্পর্ক রাখো।”",
    ],
    arabic:
      "عَنْ أَسْمَاءَ بِنْتِ أَبِي بَكْرٍ رضي الله عنهما قَالَتْ قَدِمَتْ عَلَىَّ أُمِّي وَهْيَ مُشْرِكَةٌ، فِي عَهْدِ رَسُولِ اللَّهِ صلى الله عليه وسلم، فَاسْتَفْتَيْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم قُلْتُ إِنَّ أُمِّي قَدِمَتْ وَهْيَ رَاغِبَةٌ، أَفَأَصِلُ أُمِّي قَالَ: «نَعَمْ صِلِي أُمَّكِ».",
  },
  {
    id: 900126,
    ref: "tirmidhi:1899",
    topics: [273],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1899", "তিরমিযী ১৮৯৯ বর্ণনা করেছেন"],
    title: [
      "Allah’s pleasure lies in a parent’s pleasure",
      "বাবার সন্তুষ্টিতে আল্লাহর সন্তুষ্টি",
    ],
    text: [
      "Abdullah ibn Amr reported that the Prophet ﷺ said: “The Lord’s pleasure is in the father’s pleasure, and the Lord’s anger is in the father’s anger.”",
      "আবদুল্লাহ ইবনে আমর (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “রবের সন্তুষ্টি বাবার সন্তুষ্টিতে, আর রবের অসন্তুষ্টি বাবার অসন্তুষ্টিতে।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ عَمْرٍو، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «رِضَا الرَّبِّ فِي رِضَا الْوَالِدِ وَسَخَطُ الرَّبِّ فِي سَخَطِ الْوَالِدِ».",
    note: [
      "At-Tirmidhi notes that some narrate this as the words of Abdullah ibn Amr himself.",
      "ইমাম তিরমিযী উল্লেখ করেছেন, কেউ কেউ এটি আবদুল্লাহ ইবনে আমরের নিজের কথা হিসেবে বর্ণনা করেছেন।",
    ],
  },
  {
    id: 900127,
    ref: "tirmidhi:1900",
    topics: [273],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1900", "তিরমিযী ১৯০০ বর্ণনা করেছেন"],
    title: [
      "A father is the middle gate of Paradise",
      "বাবা জান্নাতের মধ্যবর্তী দরজা",
    ],
    text: [
      "Abu ad-Darda reported: I heard the Messenger of Allah ﷺ say: “A father is the middle gate of Paradise. So lose that gate or keep it, as you wish.”",
      "আবু দারদা (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “বাবা জান্নাতের মধ্যবর্তী দরজা। এখন তুমি চাইলে সেই দরজা হারাও, চাইলে রক্ষা করো।”",
    ],
    arabic:
      "سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «الْوَالِدُ أَوْسَطُ أَبْوَابِ الْجَنَّةِ فَإِنْ شِئْتَ فَأَضِعْ ذَلِكَ الْبَابَ أَوِ احْفَظْهُ».",
  },
  {
    id: 900128,
    ref: "nasai:3104",
    topics: [273],
    level: "s",
    grade: [
      "Good and authentic (graded by al-Albani)",
      "হাসান সহিহ (আলবানির মতে)",
    ],
    by: ["Narrated by An-Nasa’i 3104", "নাসাঈ ৩১০৪ বর্ণনা করেছেন"],
    title: ["Paradise is at your mother’s feet", "মায়ের পায়ের কাছে জান্নাত"],
    text: [
      "Mu‘awiyah ibn Jahimah reported that Jahimah came to the Prophet ﷺ and said: “Messenger of Allah, I want to go out and fight, and I have come to ask your advice.” He asked: “Do you have a mother?” He said: “Yes.” He said: “Then stay with her, for Paradise is beneath her feet.”",
      "মুআবিয়া ইবনে জাহিমা থেকে বর্ণিত, জাহিমা (রা.) নবী ﷺ-এর কাছে এসে বললেন: “ইয়া রাসুলাল্লাহ, আমি যুদ্ধে যেতে চাই, আপনার পরামর্শ নিতে এসেছি।” তিনি জিজ্ঞাসা করলেন: “তোমার কি মা আছেন?” তিনি বললেন: “হ্যাঁ।” তিনি বললেন: “তবে তাঁর কাছেই থাকো, কারণ জান্নাত তাঁর পায়ের নিচে।”",
    ],
    arabic:
      "عَنْ مُعَاوِيَةَ بْنِ جَاهِمَةَ السُّلَمِيِّ، أَنَّ جَاهِمَةَ، جَاءَ إِلَى النَّبِيِّ صلى الله عليه وسلم فَقَالَ يَا رَسُولَ اللَّهِ أَرَدْتُ أَنْ أَغْزُوَ وَقَدْ جِئْتُ أَسْتَشِيرُكَ. فَقَالَ: «هَلْ لَكَ مِنْ أُمٍّ». قَالَ نَعَمْ. قَالَ: «فَالْزَمْهَا فَإِنَّ الْجَنَّةَ تَحْتَ رِجْلَيْهَا».",
  },
  {
    id: 900129,
    ref: "bukhari:5138",
    topics: [191, 205],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5138", "বুখারী ৫১৩৮ বর্ণনা করেছেন"],
    title: ["No marriage against a woman’s will", "নারীর অমতে বিয়ে নয়"],
    text: [
      "Khansa bint Khidam al-Ansariyyah reported that her father married her off when she had been married before, and she disliked it. She went to the Messenger of Allah ﷺ, and he cancelled that marriage.",
      "খানসা বিনতে খিদাম আনসারিয়া (রা.) থেকে বর্ণিত, তাঁর আগে বিয়ে হয়েছিল; তাঁর বাবা তাঁকে আবার বিয়ে দিলেন, কিন্তু তিনি তা অপছন্দ করলেন। তিনি রাসুলুল্লাহ ﷺ-এর কাছে গেলে তিনি সেই বিয়ে বাতিল করে দিলেন।",
    ],
    arabic:
      "عَنْ خَنْسَاءَ بِنْتِ خِذَامٍ الأَنْصَارِيَّةِ، أَنَّ أَبَاهَا، زَوَّجَهَا وَهْيَ ثَيِّبٌ، فَكَرِهَتْ ذَلِكَ فَأَتَتْ رَسُولَ اللَّهِ صلى الله عليه وسلم فَرَدَّ نِكَاحَهُ.",
  },
  {
    id: 900130,
    ref: "bukhari:5090",
    topics: [191],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5090", "বুখারী ৫০৯০ বর্ণনা করেছেন"],
    title: ["Choose the one with faith", "দ্বীনদারকে বেছে নাও"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “A woman is married for four things: her wealth, her family, her beauty and her faith. Choose the one with faith, and you will do well.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “চারটি কারণে নারীকে বিয়ে করা হয়: তার সম্পদ, বংশ, সৌন্দর্য ও দ্বীন। তুমি দ্বীনদারকে বেছে নাও, সফল হবে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ لِمَالِهَا وَلِحَسَبِهَا وَجَمَالِهَا وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ».",
  },
  {
    id: 900131,
    ref: "bukhari:5065",
    topics: [191],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5065", "বুখারী ৫০৬৫ বর্ণনা করেছেন"],
    title: ["Marriage for the young who are able", "সামর্থ্যবান তরুণদের বিয়ে"],
    text: [
      "Abdullah ibn Mas‘ud reported: The Prophet ﷺ said to us: “Young people, whoever of you is able to marry should marry. And whoever is not able should fast, for it is a protection for him.”",
      "আবদুল্লাহ ইবনে মাসউদ (রা.) বলেন: নবী ﷺ আমাদের বললেন: “হে তরুণেরা, তোমাদের যার বিয়ের সামর্থ্য আছে সে যেন বিয়ে করে। আর যার সামর্থ্য নেই সে যেন রোজা রাখে, তা তার জন্য সুরক্ষা।”",
    ],
    arabic:
      "قَالَ لَنَا النَّبِيُّ صلى الله عليه وسلم: «يَا مَعْشَرَ الشَّبَابِ مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ».",
  },
  {
    id: 900132,
    ref: "tirmidhi:1084",
    topics: [191, 282],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 1084", "তিরমিযী ১০৮৪ বর্ণনা করেছেন"],
    title: [
      "Accept a man of good faith and character",
      "দ্বীন ও চরিত্রে ভালো পাত্র",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When someone whose faith and character please you asks to marry into your family, let him marry. If you do not, there will be trouble on earth and widespread corruption.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যার দ্বীন ও চরিত্রে তোমরা সন্তুষ্ট, সে বিয়ের প্রস্তাব দিলে বিয়ে দাও। না দিলে পৃথিবীতে ফিতনা ও ব্যাপক বিশৃঙ্খলা হবে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «إِذَا خَطَبَ إِلَيْكُمْ مَنْ تَرْضَوْنَ دِينَهُ وَخُلُقَهُ فَزَوِّجُوهُ إِلَّا تَفْعَلُوا تَكُنْ فِتْنَةٌ فِي الأَرْضِ وَفَسَادٌ عَرِيضٌ».",
  },
  {
    id: 900133,
    ref: "tirmidhi:1101",
    topics: [191],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1101", "তিরমিযী ১১০১ বর্ণনা করেছেন"],
    title: ["Marriage needs a guardian", "বিয়েতে অভিভাবক লাগে"],
    text: [
      "Abu Musa reported that the Messenger of Allah ﷺ said: “There is no marriage without a guardian.”",
      "আবু মুসা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “অভিভাবক ছাড়া বিয়ে নেই।”",
    ],
    arabic:
      "عَنْ أَبِي مُوسَى، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «لَا نِكَاحَ إِلَّا بِوَلِيٍّ».",
    note: [
      "The Hanafi school understands this differently for an adult woman. Ask your imam before a marriage.",
      "প্রাপ্তবয়স্ক নারীর ক্ষেত্রে হানাফি মাজহাবের ব্যাখ্যা ভিন্ন। বিয়ের আগে আপনার ইমামকে জিজ্ঞাসা করুন।",
    ],
  },
  {
    id: 900134,
    ref: "ibnmajah:1846",
    topics: [191],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 1846", "ইবনে মাজাহ ১৮৪৬ বর্ণনা করেছেন"],
    title: ["Marriage is my sunnah", "বিয়ে আমার সুন্নাহ"],
    text: [
      "Aishah reported that the Messenger of Allah ﷺ said: “Marriage is part of my sunnah, and whoever does not follow my sunnah is not of me. Marry, for I will be proud of your number before the other nations. Whoever has the means should marry, and whoever does not should fast, for fasting is a protection for him.”",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “বিয়ে আমার সুন্নাহ, আর যে আমার সুন্নাহ অনুসরণ করে না সে আমার নয়। তোমরা বিয়ে করো, কারণ আমি অন্য উম্মতদের সামনে তোমাদের সংখ্যা নিয়ে গর্ব করব। যার সামর্থ্য আছে সে যেন বিয়ে করে, আর যার নেই সে যেন রোজা রাখে, কারণ রোজা তার জন্য সুরক্ষা।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «النِّكَاحُ مِنْ سُنَّتِي فَمَنْ لَمْ يَعْمَلْ بِسُنَّتِي فَلَيْسَ مِنِّي وَتَزَوَّجُوا فَإِنِّي مُكَاثِرٌ بِكُمُ الأُمَمَ وَمَنْ كَانَ ذَا طَوْلٍ فَلْيَنْكِحْ وَمَنْ لَمْ يَجِدْ فَعَلَيْهِ بِالصِّيَامِ فَإِنَّ الصَّوْمَ لَهُ وِجَاءٌ».",
  },
  {
    id: 900135,
    ref: "tirmidhi:3895",
    topics: [191, 282],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3895", "তিরমিযী ৩৮৯৫ বর্ণনা করেছেন"],
    title: [
      "The best of you are the best to their families",
      "পরিবারের কাছে যে সেরা, সে-ই সেরা",
    ],
    text: [
      "Aishah reported that the Messenger of Allah ﷺ said: “The best of you are those who are best to their families, and I am the best of you to my family. And when your companion dies, leave him be.”",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের মধ্যে সেরা সে, যে তার পরিবারের কাছে সেরা; আর আমি আমার পরিবারের কাছে তোমাদের মধ্যে সেরা। আর তোমাদের সঙ্গী মারা গেলে তাকে ছেড়ে দাও।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ وَأَنَا خَيْرُكُمْ لأَهْلِي وَإِذَا مَاتَ صَاحِبُكُمْ فَدَعُوهُ».",
    note: [
      "“Leave him be” means: do not speak of his faults.",
      "“তাকে ছেড়ে দাও” অর্থ: তার দোষের কথা বোলো না।",
    ],
  },
  {
    id: 900136,
    ref: "bukhari:5467",
    topics: [206],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5467", "বুখারী ৫৪৬৭ বর্ণনা করেছেন"],
    title: [
      "Naming a newborn and praying for him",
      "নবজাতকের নাম রাখা ও দোয়া",
    ],
    text: [
      "Abu Musa reported: A son was born to me and I brought him to the Prophet ﷺ. He named him Ibrahim, softened a date and rubbed it on his palate, prayed for a blessing on him and gave him back to me. He was Abu Musa’s eldest child.",
      "আবু মুসা (রা.) বলেন: আমার এক ছেলে হলে তাকে নবী ﷺ-এর কাছে নিয়ে গেলাম। তিনি তার নাম রাখলেন ইবরাহিম, একটি খেজুর চিবিয়ে নরম করে তার তালুতে লাগালেন, তার বরকতের জন্য দোয়া করলেন এবং আমাকে ফিরিয়ে দিলেন। সে ছিল আবু মুসার বড় সন্তান।",
    ],
    arabic:
      "عَنْ أَبِي مُوسَى رضي الله عنه قَالَ وُلِدَ لِي غُلَامٌ، فَأَتَيْتُ بِهِ النَّبِيَّ صلى الله عليه وسلم فَسَمَّاهُ إِبْرَاهِيمَ، فَحَنَّكَهُ بِتَمْرَةٍ، وَدَعَا لَهُ بِالْبَرَكَةِ وَدَفَعَهُ إِلَىَّ، وَكَانَ أَكْبَرَ وَلَدِ أَبِي مُوسَى.",
  },
  {
    id: 900137,
    ref: "nasai:4220",
    topics: [206],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by An-Nasa’i 4220", "নাসাঈ ৪২২০ বর্ণনা করেছেন"],
    title: [
      "The seventh day: aqiqah, hair and name",
      "সপ্তম দিন: আকিকা, চুল ও নাম",
    ],
    text: [
      "Samurah ibn Jundub reported that the Messenger of Allah ﷺ said: “Every child is held in pledge by its aqiqah. It is slaughtered for the child on the seventh day, the head is shaved and the child is named.”",
      "সামুরা ইবনে জুনদুব (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “প্রতিটি শিশু তার আকিকার বিনিময়ে বন্ধক থাকে। সপ্তম দিনে তার পক্ষ থেকে জবাই করা হবে, মাথা মুণ্ডন করা হবে এবং নাম রাখা হবে।”",
    ],
    arabic:
      "عَنْ سَمُرَةَ بْنِ جُنْدُبٍ، عَنْ رَسُولِ اللَّهِ صلى الله عليه وسلم قَالَ: «كُلُّ غُلَامٍ رَهِينٌ بِعَقِيقَتِهِ تُذْبَحُ عَنْهُ يَوْمَ سَابِعِهِ وَيُحْلَقُ رَأْسُهُ وَيُسَمَّى».",
  },
  {
    id: 900138,
    ref: "bukhari:5998",
    topics: [280, 282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5998", "বুখারী ৫৯৯৮ বর্ণনা করেছেন"],
    title: ["Kiss your children", "সন্তানকে চুমু দাও"],
    text: [
      "Aishah reported: A desert Arab came to the Prophet ﷺ and said: “You kiss your children? We do not kiss them.” The Prophet ﷺ said: “What can I do for you if Allah has taken mercy out of your heart?”",
      "আয়েশা (রা.) বলেন: এক বেদুইন নবী ﷺ-এর কাছে এসে বলল: “আপনারা শিশুদের চুমু দেন? আমরা তো দিই না।” নবী ﷺ বললেন: “আল্লাহ তোমার অন্তর থেকে দয়া তুলে নিলে আমি তোমার জন্য কী করতে পারি?”",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتْ جَاءَ أَعْرَابِيٌّ إِلَى النَّبِيِّ صلى الله عليه وسلم فَقَالَ تُقَبِّلُونَ الصِّبْيَانَ فَمَا نُقَبِّلُهُمْ. فَقَالَ النَّبِيُّ صلى الله عليه وسلم: «أَوَ أَمْلِكُ لَكَ أَنْ نَزَعَ اللَّهُ مِنْ قَلْبِكَ الرَّحْمَةَ».",
  },
  {
    id: 900139,
    ref: "bukhari:6005",
    topics: [277, 282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6005", "বুখারী ৬০০৫ বর্ণনা করেছেন"],
    title: ["Caring for an orphan", "এতিমের দেখাশোনা"],
    text: [
      "Sahl ibn Sa‘d reported that the Prophet ﷺ said: “I and the one who looks after an orphan will be like this in Paradise”, and he showed his index and middle fingers.",
      "সাহল ইবনে সাদ (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “আমি ও এতিমের দেখাশোনাকারী জান্নাতে এভাবে থাকব”, বলে তিনি তর্জনী ও মধ্যমা আঙুল দেখালেন।",
    ],
    arabic:
      "سَهْلَ بْنَ سَعْدٍ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «أَنَا وَكَافِلُ الْيَتِيمِ، فِي الْجَنَّةِ هَكَذَا». وَقَالَ بِإِصْبَعَيْهِ السَّبَّابَةِ وَالْوُسْطَى.",
  },
  {
    id: 900140,
    ref: "bukhari:5351",
    topics: [201, 511],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5351", "বুখারী ৫৩৫১ বর্ণনা করেছেন"],
    title: ["Spending on your family is charity", "পরিবারের জন্য খরচও সদকা"],
    text: [
      "Abu Mas‘ud al-Ansari was asked: “From the Prophet?” He said: From the Prophet ﷺ, who said: “When a Muslim spends on his family, hoping for Allah’s reward, it is a charity for him.”",
      "আবু মাসউদ আনসারি (রা.)-কে জিজ্ঞাসা করা হলো: “এটি কি নবীর কথা?” তিনি বললেন: নবী ﷺ-এর কথা, তিনি বলেছেন: “কোনো মুসলিম সওয়াবের আশায় পরিবারের জন্য খরচ করলে তা তার জন্য সদকা।”",
    ],
    arabic:
      "عَنْ أَبِي مَسْعُودٍ الأَنْصَارِيِّ، فَقُلْتُ عَنِ النَّبِيِّ فَقَالَ عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «إِذَا أَنْفَقَ الْمُسْلِمُ نَفَقَةً عَلَى أَهْلِهِ وَهْوَ يَحْتَسِبُهَا، كَانَتْ لَهُ صَدَقَةً».",
  },
  {
    id: 900141,
    ref: "muslim:2555a",
    topics: [274],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2555", "মুসলিম ২৫৫৫ বর্ণনা করেছেন"],
    title: ["Family ties hang from the Throne", "আত্মীয়তার বন্ধন আরশে ঝুলন্ত"],
    text: [
      "Aishah reported that the Messenger of Allah ﷺ said: “The bond of family hangs from the Throne and says: Whoever keeps me, Allah will keep ties with him, and whoever cuts me, Allah will cut him off.”",
      "আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “আত্মীয়তার বন্ধন আরশের সাথে ঝুলে আছে এবং বলে: যে আমাকে রক্ষা করে আল্লাহ তার সাথে সম্পর্ক রাখবেন, আর যে আমাকে ছিন্ন করে আল্লাহ তাকে ছিন্ন করবেন।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «الرَّحِمُ مُعَلَّقَةٌ بِالْعَرْشِ تَقُولُ مَنْ وَصَلَنِي وَصَلَهُ اللَّهُ وَمَنْ قَطَعَنِي قَطَعَهُ اللَّهُ».",
  },
  {
    id: 900142,
    ref: "bukhari:2387",
    topics: [146],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2387", "বুখারী ২৩৮৭ বর্ণনা করেছেন"],
    title: ["Borrowing with the wish to repay", "শোধ করার ইচ্ছায় ঋণ নেওয়া"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “Whoever takes people’s money wishing to repay it, Allah will repay it for him. And whoever takes it wishing to waste it, Allah will ruin him.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “যে শোধ করার ইচ্ছায় মানুষের সম্পদ নেয়, আল্লাহ তার পক্ষ থেকে শোধ করে দেন। আর যে নষ্ট করার ইচ্ছায় নেয়, আল্লাহ তাকে ধ্বংস করেন।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ، وَمَنْ أَخَذَ يُرِيدُ إِتْلَافَهَا أَتْلَفَهُ اللَّهُ».",
  },
  {
    id: 900143,
    ref: "ibnmajah:2419",
    topics: [146, 277],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 2419", "ইবনে মাজাহ ২৪১৯ বর্ণনা করেছেন"],
    title: ["Give time to someone who cannot pay", "অভাবী ঋণীকে সময় দিন"],
    text: [
      "Abu al-Yasar, the companion of the Prophet ﷺ, reported that the Messenger of Allah ﷺ said: “Whoever would like Allah to shade him with His shade should give time to someone in difficulty, or let him off part of the debt.”",
      "নবী ﷺ-এর সাহাবি আবুল ইয়াসার (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে চায় আল্লাহ তাকে তাঁর ছায়ায় স্থান দিন, সে যেন অভাবী ঋণীকে সময় দেয় অথবা কিছু মাফ করে দেয়।”",
    ],
    arabic:
      "عَنْ أَبِي الْيَسَرِ، صَاحِبِ النَّبِيِّ صلى الله عليه وسلم قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «مَنْ أَحَبَّ أَنْ يُظِلَّهُ اللَّهُ فِي ظِلِّهِ فَلْيُنْظِرْ مُعْسِرًا أَوْ لِيَضَعْ لَهُ».",
  },
  {
    id: 900144,
    ref: "ibnmajah:2443",
    topics: [155],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by Ibn Majah 2443", "ইবনে মাজাহ ২৪৪৩ বর্ণনা করেছেন"],
    title: ["Pay the worker at once", "শ্রমিকের মজুরি সাথে সাথে দাও"],
    text: [
      "Abdullah ibn Umar reported that the Messenger of Allah ﷺ said: “Give the worker his wage before his sweat dries.”",
      "আবদুল্লাহ ইবনে উমর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “শ্রমিকের ঘাম শুকানোর আগেই তার মজুরি দাও।”",
    ],
    arabic:
      "عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «أَعْطُوا الأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ».",
  },
  {
    id: 900145,
    ref: "nasai:4683",
    topics: [146, 308],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by An-Nasa’i 4683", "নাসাঈ ৪৬৮৩ বর্ণনা করেছেন"],
    title: ["Thank the one who lent to you", "ঋণদাতাকে ধন্যবাদ ও দোয়া"],
    text: [
      "Abdullah ibn Abi Rabi‘ah reported: The Prophet ﷺ borrowed forty thousand from me. When money came to him he paid me back and said: “May Allah bless you in your family and your wealth. The reward for a loan is thanks and repayment.”",
      "আবদুল্লাহ ইবনে আবি রাবিয়া (রা.) বলেন: নবী ﷺ আমার কাছ থেকে চল্লিশ হাজার ঋণ নিয়েছিলেন। তাঁর কাছে সম্পদ এলে তিনি আমাকে শোধ করে বললেন: “আল্লাহ আপনার পরিবার ও সম্পদে বরকত দিন। ঋণের প্রতিদান হলো কৃতজ্ঞতা ও পরিশোধ।”",
    ],
    arabic:
      "اسْتَقْرَضَ مِنِّي النَّبِيُّ صلى الله عليه وسلم أَرْبَعِينَ أَلْفًا فَجَاءَهُ مَالٌ فَدَفَعَهُ إِلَىَّ وَقَالَ: «بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ إِنَّمَا جَزَاءُ السَّلَفِ الْحَمْدُ وَالأَدَاءُ».",
  },
  {
    id: 900146,
    ref: "tirmidhi:2465",
    topics: [316, 319],
    level: "s",
    grade: [
      "Authentic (graded by al-Albani); some scholars grade its chain weak",
      "সহিহ (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 2465", "তিরমিযী ২৪৬৫ বর্ণনা করেছেন"],
    title: [
      "Make the Hereafter your main concern",
      "আখিরাতকে প্রধান চিন্তা বানাও",
    ],
    text: [
      "Anas ibn Malik reported that the Messenger of Allah ﷺ said: “Whoever’s concern is the Hereafter, Allah puts richness in his heart, brings his affairs together, and the world comes to him in spite of itself. Whoever’s concern is this world, Allah puts poverty before his eyes and scatters his affairs, and nothing of the world comes to him but what was decreed for him.”",
      "আনাস ইবনে মালিক (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যার চিন্তা আখিরাত, আল্লাহ তার অন্তরে সচ্ছলতা দেন, তার সব কাজ গুছিয়ে দেন এবং দুনিয়া অনিচ্ছা সত্ত্বেও তার কাছে আসে। আর যার চিন্তা দুনিয়া, আল্লাহ তার চোখের সামনে অভাব রেখে দেন, তার সব কাজ এলোমেলো করে দেন এবং তার জন্য যা নির্ধারিত তার বেশি দুনিয়া সে পায় না।”",
    ],
    arabic:
      "عَنْ أَنَسِ بْنِ مَالِكٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «مَنْ كَانَتِ الآخِرَةُ هَمَّهُ جَعَلَ اللَّهُ غِنَاهُ فِي قَلْبِهِ وَجَمَعَ لَهُ شَمْلَهُ وَأَتَتْهُ الدُّنْيَا وَهِيَ رَاغِمَةٌ وَمَنْ كَانَتِ الدُّنْيَا هَمَّهُ جَعَلَ اللَّهُ فَقْرَهُ بَيْنَ عَيْنَيْهِ وَفَرَّقَ عَلَيْهِ شَمْلَهَ وَلَمْ يَأْتِهِ مِنَ الدُّنْيَا إِلَّا مَا قُدِّرَ لَهُ».",
  },
  {
    id: 900147,
    ref: "bukhari:2083",
    topics: [140, 283],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2083", "বুখারী ২০৮৩ বর্ণনা করেছেন"],
    title: [
      "Care where your money comes from",
      "টাকা কোথা থেকে আসছে, খেয়াল রাখুন",
    ],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “A time will come upon people when a man will not care how he got his money, whether from halal or from haram.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “মানুষের উপর এমন এক সময় আসবে, যখন কেউ পরোয়া করবে না সে সম্পদ কীভাবে পেল, হালাল থেকে না হারাম থেকে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «لَيَأْتِيَنَّ عَلَى النَّاسِ زَمَانٌ لَا يُبَالِي الْمَرْءُ بِمَا أَخَذَ الْمَالَ، أَمِنْ حَلَالٍ أَمْ مِنْ حَرَامٍ».",
  },
  {
    id: 900148,
    ref: "bukhari:2079",
    topics: [140],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2079", "বুখারী ২০৭৯ বর্ণনা করেছেন"],
    title: ["Honest trade is blessed", "সৎ ব্যবসায় বরকত"],
    text: [
      "Hakim ibn Hizam reported that the Messenger of Allah ﷺ said: “Buyer and seller may change their minds until they part. If they speak the truth and point out any defect, their trade is blessed. If they hide it and lie, the blessing of their trade is wiped out.”",
      "হাকিম ইবনে হিজাম (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “আলাদা হওয়ার আগ পর্যন্ত ক্রেতা ও বিক্রেতা মত বদলাতে পারে। তারা সত্য বললে ও ত্রুটি জানিয়ে দিলে তাদের বেচাকেনায় বরকত হয়। আর গোপন করলে ও মিথ্যা বললে বরকত মুছে যায়।”",
    ],
    arabic:
      "حَكِيمِ بْنِ حِزَامٍ رضي الله عنه قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا أَوْ قَالَ حَتَّى يَتَفَرَّقَا فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا».",
  },
  {
    id: 900149,
    ref: "tirmidhi:1315",
    topics: [140, 283],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1315", "তিরমিযী ১৩১৫ বর্ণনা করেছেন"],
    title: ["Whoever cheats is not one of us", "যে ঠকায় সে আমাদের নয়"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ passed by a heap of grain and put his hand into it, and his fingers felt that it was wet. He asked: “Owner of the grain, what is this?” He said: “Rain fell on it, Messenger of Allah.” He said: “Why did you not put it on top, so that people could see it?” Then he said: “Whoever cheats is not one of us.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ শস্যের এক স্তূপের পাশ দিয়ে যেতে যেতে তাতে হাত ঢোকালেন, আঙুলে ভেজা লাগল। তিনি জিজ্ঞাসা করলেন: “হে শস্যের মালিক, এটা কী?” সে বলল: “বৃষ্টিতে ভিজেছে, ইয়া রাসুলাল্লাহ।” তিনি বললেন: “তুমি এটা উপরে রাখলে না কেন, যাতে মানুষ দেখতে পায়?” তারপর বললেন: “যে ঠকায় সে আমাদের নয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم مَرَّ عَلَى صُبْرَةٍ مِنْ طَعَامٍ فَأَدْخَلَ يَدَهُ فِيهَا فَنَالَتْ أَصَابِعُهُ بَلَلًا فَقَالَ: «يَا صَاحِبَ الطَّعَامِ مَا هَذَا». قَالَ أَصَابَتْهُ السَّمَاءُ يَا رَسُولَ اللَّهِ. قَالَ: «أَفَلَا جَعَلْتَهُ فَوْقَ الطَّعَامِ حَتَّى يَرَاهُ النَّاسُ». ثُمَّ قَالَ: «مَنْ غَشَّ فَلَيْسَ مِنَّا».",
  },
  {
    id: 900150,
    ref: "tirmidhi:1264",
    topics: [282, 148],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 1264", "তিরমিযী ১২৬৪ বর্ণনা করেছেন"],
    title: ["Give back what you were trusted with", "আমানত ফিরিয়ে দাও"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “Give back what you were trusted with to the one who trusted you, and do not betray the one who betrayed you.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “যে তোমার কাছে আমানত রেখেছে তাকে তা ফিরিয়ে দাও, আর যে তোমার সাথে বিশ্বাসঘাতকতা করেছে তার সাথে বিশ্বাসঘাতকতা কোরো না।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم: «أَدِّ الأَمَانَةَ إِلَى مَنِ ائْتَمَنَكَ وَلَا تَخُنْ مَنْ خَانَكَ».",
  },
  {
    id: 900151,
    ref: "tirmidhi:2517",
    topics: [314],
    level: "h",
    grade: [
      "Good (graded by al-Albani); at-Tirmidhi calls its chain uncommon",
      "হাসান (আলবানির মতে); ইমাম তিরমিযীর মতে এর সনদ বিরল",
    ],
    by: ["Narrated by At-Tirmidhi 2517", "তিরমিযী ২৫১৭ বর্ণনা করেছেন"],
    title: ["Tie your camel and trust in Allah", "উট বাঁধো, তারপর ভরসা করো"],
    text: [
      "Anas ibn Malik reported that a man said: “Messenger of Allah, shall I tie my camel and trust in Allah, or leave it loose and trust in Allah?” He said: “Tie it, and trust in Allah.”",
      "আনাস ইবনে মালিক (রা.) বলেন, এক ব্যক্তি জিজ্ঞাসা করল: “ইয়া রাসুলাল্লাহ, আমি কি উট বেঁধে আল্লাহর উপর ভরসা করব, নাকি ছেড়ে দিয়ে ভরসা করব?” তিনি বললেন: “বাঁধো, তারপর ভরসা করো।”",
    ],
    arabic:
      "سَمِعْتُ أَنَسَ بْنَ مَالِكٍ، يَقُولُ قَالَ رَجُلٌ يَا رَسُولَ اللَّهِ أَعْقِلُهَا وَأَتَوَكَّلُ أَوْ أُطْلِقُهَا وَأَتَوَكَّلُ قَالَ: «اعْقِلْهَا وَتَوَكَّلْ».",
  },
  {
    id: 900152,
    ref: "muslim:2963a",
    topics: [316, 320],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2963", "মুসলিম ২৯৬৩ বর্ণনা করেছেন"],
    title: ["When you see someone who has more", "কারও বেশি আছে দেখলে"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When one of you looks at someone who was given more in wealth and looks, let him look at someone who has less, whom he himself was given more than.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ সম্পদ ও চেহারায় তার চেয়ে এগিয়ে থাকা কাউকে দেখলে সে যেন এমন কারও দিকেও তাকায়, যে তার চেয়ে কম পেয়েছে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «إِذَا نَظَرَ أَحَدُكُمْ إِلَى مَنْ فُضِّلَ عَلَيْهِ فِي الْمَالِ وَالْخَلْقِ فَلْيَنْظُرْ إِلَى مَنْ هُوَ أَسْفَلَ مِنْهُ مِمَّنْ فُضِّلَ عَلَيْهِ».",
  },
  {
    id: 900153,
    ref: "muslim:2958a",
    topics: [316, 511],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2958", "মুসলিম ২৯৫৮ বর্ণনা করেছেন"],
    title: ["What is really yours", "আসলে কোনটা তোমার"],
    text: [
      "Abdullah ibn ash-Shikhkhir reported: I came to the Prophet ﷺ while he was reciting “Competing for more has distracted you.” He said: “The son of Adam says: My wealth, my wealth! But is anything yours, son of Adam, except what you ate and finished, what you wore and wore out, or what you gave in charity and sent ahead?”",
      "আবদুল্লাহ ইবনে শিখখির (রা.) বলেন: আমি নবী ﷺ-এর কাছে এলাম, তিনি তখন পড়ছিলেন “প্রাচুর্যের প্রতিযোগিতা তোমাদের ভুলিয়ে রেখেছে।” তিনি বললেন: “আদম সন্তান বলে: আমার সম্পদ, আমার সম্পদ! হে আদম সন্তান, তোমার কি আছে তা ছাড়া, যা তুমি খেয়ে শেষ করেছ, পরে পুরোনো করেছ অথবা দান করে আগে পাঠিয়েছ?”",
    ],
    arabic:
      "أَتَيْتُ النَّبِيَّ صلى الله عليه وسلم وَهُوَ يَقْرَأُ أَلْهَاكُمُ التَّكَاثُرُ قَالَ: «يَقُولُ ابْنُ آدَمَ مَالِي مَالِي قَالَ وَهَلْ لَكَ يَا ابْنَ آدَمَ مِنْ مَالِكَ إِلَّا مَا أَكَلْتَ فَأَفْنَيْتَ أَوْ لَبِسْتَ فَأَبْلَيْتَ أَوْ تَصَدَّقْتَ فَأَمْضَيْتَ».",
  },
  {
    id: 900154,
    ref: "bukhari:1445",
    topics: [511, 277],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1445", "বুখারী ১৪৪৫ বর্ণনা করেছেন"],
    title: ["Everyone can give charity", "সবাই সদকা করতে পারে"],
    text: [
      "Abu Musa reported that the Prophet ﷺ said: “Every Muslim must give charity.” They asked: “Prophet of Allah, and whoever has nothing?” He said: “Let him work with his hands, benefit himself and give charity.” They asked: “And if he cannot?” He said: “Let him help someone in need who is in distress.” They asked: “And if he cannot?” He said: “Let him do good and hold back from evil, for that is a charity for him.”",
      "আবু মুসা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “প্রত্যেক মুসলিমের সদকা করা উচিত।” তাঁরা জিজ্ঞাসা করলেন: “হে আল্লাহর নবী, যার কিছু নেই?” তিনি বললেন: “সে নিজের হাতে কাজ করে নিজের উপকার করবে ও সদকা করবে।” তাঁরা বললেন: “তা না পারলে?” তিনি বললেন: “বিপদগ্রস্ত অভাবীকে সাহায্য করবে।” তাঁরা বললেন: “তাও না পারলে?” তিনি বললেন: “ভালো কাজ করবে ও মন্দ থেকে বিরত থাকবে, সেটাই তার জন্য সদকা।”",
    ],
    arabic:
      "عَنْ جَدِّهِ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «عَلَى كُلِّ مُسْلِمٍ صَدَقَةٌ». فَقَالُوا يَا نَبِيَّ اللَّهِ فَمَنْ لَمْ يَجِدْ قَالَ: «يَعْمَلُ بِيَدِهِ فَيَنْفَعُ نَفْسَهُ وَيَتَصَدَّقُ». قَالُوا فَإِنْ لَمْ يَجِدْ قَالَ: «يُعِينُ ذَا الْحَاجَةِ الْمَلْهُوفَ». قَالُوا فَإِنْ لَمْ يَجِدْ. قَالَ: «فَلْيَعْمَلْ بِالْمَعْرُوفِ، وَلْيُمْسِكْ عَنِ الشَّرِّ فَإِنَّهَا لَهُ صَدَقَةٌ».",
  },
  {
    id: 900155,
    ref: "bukhari:2585",
    topics: [165],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2585", "বুখারী ২৫৮৫ বর্ণনা করেছেন"],
    title: [
      "Accept gifts and give in return",
      "উপহার গ্রহণ করুন, প্রতিদান দিন",
    ],
    text: [
      "Aishah reported: The Messenger of Allah ﷺ used to accept gifts and give something in return.",
      "আয়েশা (রা.) বলেন: রাসুলুল্লাহ ﷺ উপহার গ্রহণ করতেন এবং তার প্রতিদান দিতেন।",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتْ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَقْبَلُ الْهَدِيَّةَ وَيُثِيبُ عَلَيْهَا.",
  },
  {
    id: 900156,
    ref: "bukhari:7507",
    topics: [321, 72],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 7507", "বুখারী ৭৫০৭ বর্ণনা করেছেন"],
    title: ["When you fall into the same sin again", "বারবার একই গুনাহ হলে"],
    text: [
      "Abu Hurayrah reported: I heard the Prophet ﷺ say: “A servant committed a sin and said: My Lord, I have sinned, so forgive me. His Lord said: Does My servant know that he has a Lord who forgives sins and punishes for them? I have forgiven My servant. Then he stayed as long as Allah willed, then sinned again and said: My Lord, I have sinned again, so forgive it. He said: Does My servant know that he has a Lord who forgives sins and punishes for them? I have forgiven My servant. Then he stayed as long as Allah willed, then sinned again and said: My Lord, I have sinned again, so forgive me. He said: Does My servant know that he has a Lord who forgives sins and punishes for them? I have forgiven My servant”, three times, “so let him do as he wishes.”",
      "আবু হুরায়রা (রা.) বলেন: আমি নবী ﷺ-কে বলতে শুনেছি: “এক বান্দা গুনাহ করে বলল: হে আমার রব, আমি গুনাহ করেছি, আমাকে ক্ষমা করুন। তার রব বললেন: আমার বান্দা কি জানে তার একজন রব আছেন, যিনি গুনাহ ক্ষমা করেন ও তার জন্য ধরেন? আমি আমার বান্দাকে ক্ষমা করলাম। তারপর আল্লাহ যতদিন চাইলেন সে থাকল, এরপর আবার গুনাহ করে বলল: হে আমার রব, আমি আবার গুনাহ করেছি, তা ক্ষমা করুন। তিনি বললেন: আমার বান্দা কি জানে তার একজন রব আছেন, যিনি গুনাহ ক্ষমা করেন ও তার জন্য ধরেন? আমি আমার বান্দাকে ক্ষমা করলাম। তারপর আল্লাহ যতদিন চাইলেন সে থাকল, এরপর আবার গুনাহ করে বলল: হে আমার রব, আমি আবার গুনাহ করেছি, আমাকে ক্ষমা করুন। তিনি বললেন: আমার বান্দা কি জানে তার একজন রব আছেন, যিনি গুনাহ ক্ষমা করেন ও তার জন্য ধরেন? আমি আমার বান্দাকে ক্ষমা করলাম”, তিনবার, “এখন সে যা চায় করুক।”",
    ],
    arabic:
      "سَمِعْتُ أَبَا هُرَيْرَةَ، قَالَ سَمِعْتُ النَّبِيَّ صلى الله عليه وسلم قَالَ: «إِنَّ عَبْدًا أَصَابَ ذَنْبًا وَرُبَّمَا قَالَ أَذْنَبَ ذَنْبًا فَقَالَ رَبِّ أَذْنَبْتُ وَرُبَّمَا قَالَ أَصَبْتُ فَاغْفِرْ لِي فَقَالَ رَبُّهُ أَعَلِمَ عَبْدِي أَنَّ لَهُ رَبًّا يَغْفِرُ الذَّنْبَ وَيَأْخُذُ بِهِ غَفَرْتُ لِعَبْدِي. ثُمَّ مَكَثَ مَا شَاءَ اللَّهُ، ثُمَّ أَصَابَ ذَنْبًا أَوْ أَذْنَبَ ذَنْبًا، فَقَالَ رَبِّ أَذْنَبْتُ أَوْ أَصَبْتُ آخَرَ فَاغْفِرْهُ. فَقَالَ أَعَلِمَ عَبْدِي أَنَّ لَهُ رَبًّا يَغْفِرُ الذَّنْبَ وَيَأْخُذُ بِهِ غَفَرْتُ لِعَبْدِي، ثُمَّ مَكَثَ مَا شَاءَ اللَّهُ ثُمَّ أَذْنَبَ ذَنْبًا وَرُبَّمَا قَالَ أَصَابَ ذَنْبًا قَالَ قَالَ رَبِّ أَصَبْتُ أَوْ أَذْنَبْتُ آخَرَ فَاغْفِرْهُ لِي. فَقَالَ أَعَلِمَ عَبْدِي أَنَّ لَهُ رَبًّا يَغْفِرُ الذَّنْبَ وَيَأْخُذُ بِهِ غَفَرْتُ لِعَبْدِي ثَلَاثًا فَلْيَعْمَلْ مَا شَاءَ».",
    note: [
      "Scholars explain: as long as he truly repents each time, Allah forgives him. It is not permission to sin.",
      "আলেমরা ব্যাখ্যা করেন: প্রতিবার সত্যিকার তওবা করলে আল্লাহ ক্ষমা করেন। এটি গুনাহের অনুমতি নয়।",
    ],
  },
  {
    id: 900157,
    ref: "tirmidhi:2499",
    topics: [321],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 2499", "তিরমিযী ২৪৯৯ বর্ণনা করেছেন"],
    title: ["The best of those who make mistakes", "ভুলকারীদের মধ্যে সেরা"],
    text: [
      "Anas reported that the Prophet ﷺ said: “Every son of Adam makes mistakes, and the best of those who make mistakes are those who repent.”",
      "আনাস (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “প্রত্যেক আদম সন্তান ভুল করে, আর ভুলকারীদের মধ্যে সেরা তারা, যারা তওবা করে।”",
    ],
    arabic:
      "عَنْ أَنَسٍ، أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ: «كُلُّ ابْنِ آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ».",
  },
  {
    id: 900158,
    ref: "tirmidhi:2398",
    topics: [280, 87],
    level: "s",
    grade: [
      "Good and authentic (graded by al-Albani)",
      "হাসান সহিহ (আলবানির মতে)",
    ],
    by: ["Narrated by At-Tirmidhi 2398", "তিরমিযী ২৩৯৮ বর্ণনা করেছেন"],
    title: ["Who is tested the most", "কাদের পরীক্ষা সবচেয়ে কঠিন"],
    text: [
      "Sa‘d reported: I asked: “Messenger of Allah, who among people is tested the hardest?” He said: “The prophets, then those nearest to them, and so on. A man is tested according to his faith. If his faith is firm, his test is harder; if his faith is weak, he is tested according to it. Trials stay with a servant until they leave him walking on the earth without a single sin.”",
      "সাদ (রা.) বলেন: আমি জিজ্ঞাসা করলাম: “ইয়া রাসুলাল্লাহ, কোন মানুষের পরীক্ষা সবচেয়ে কঠিন?” তিনি বললেন: “নবীদের, তারপর যারা তাঁদের কাছাকাছি, এভাবে। মানুষকে তার দ্বীন অনুযায়ী পরীক্ষা করা হয়। দ্বীন মজবুত হলে পরীক্ষা কঠিন হয়; দ্বীনে দুর্বলতা থাকলে সেই অনুযায়ী পরীক্ষা হয়। বান্দার উপর বিপদ আসতেই থাকে, শেষে সে পৃথিবীতে এমনভাবে চলে যে তার কোনো গুনাহ থাকে না।”",
    ],
    arabic:
      "قُلْتُ يَا رَسُولَ اللَّهِ أَيُّ النَّاسِ أَشَدُّ بَلَاءً قَالَ: «الأَنْبِيَاءُ ثُمَّ الأَمْثَلُ فَالأَمْثَلُ فَيُبْتَلَى الرَّجُلُ عَلَى حَسَبِ دِينِهِ فَإِنْ كَانَ دِينُهُ صُلْبًا اشْتَدَّ بَلَاؤُهُ وَإِنْ كَانَ فِي دِينِهِ رِقَّةٌ ابْتُلِيَ عَلَى حَسَبِ دِينِهِ فَمَا يَبْرَحُ الْبَلَاءُ بِالْعَبْدِ حَتَّى يَتْرُكَهُ يَمْشِي عَلَى الأَرْضِ مَا عَلَيْهِ خَطِيئَةٌ».",
  },
  {
    id: 900159,
    ref: "muslim:2748",
    topics: [321, 72],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2748", "মুসলিম ২৭৪৮ বর্ণনা করেছেন"],
    title: ["Allah loves to forgive", "আল্লাহ ক্ষমা করতে ভালোবাসেন"],
    text: [
      "When death came near to Abu Ayyub he said: I had kept from you something I heard from the Messenger of Allah ﷺ. I heard the Messenger of Allah ﷺ say: “If you did not sin, Allah would create a people who sin, and He would forgive them.”",
      "আবু আইয়ুব (রা.)-এর মৃত্যু কাছে এলে তিনি বললেন: রাসুলুল্লাহ ﷺ থেকে শোনা একটি কথা আমি তোমাদের কাছে গোপন রেখেছিলাম। আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “তোমরা গুনাহ না করলে আল্লাহ এমন এক জাতি সৃষ্টি করতেন যারা গুনাহ করত, আর তিনি তাদের ক্ষমা করতেন।”",
    ],
    arabic:
      "عَنْ أَبِي أَيُّوبَ، أَنَّهُ قَالَ حِينَ حَضَرَتْهُ الْوَفَاةُ كُنْتُ كَتَمْتُ عَنْكُمْ شَيْئًا سَمِعْتُهُ مِنْ رَسُولِ اللَّهِ صلى الله عليه وسلم سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «لَوْلَا أَنَّكُمْ تُذْنِبُونَ لَخَلَقَ اللَّهُ خَلْقًا يُذْنِبُونَ يَغْفِرُ لَهُمْ».",
  },
  {
    id: 900160,
    ref: "muslim:2687a",
    topics: [321, 277, 72],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2687", "মুসলিম ২৬৮৭ বর্ণনা করেছেন"],
    title: [
      "Take one step and Allah comes nearer",
      "এক কদম এগোলে আল্লাহ আরও কাছে আসেন",
    ],
    text: [
      "Abu Dharr reported that the Messenger of Allah ﷺ said: “Allah, Mighty and Majestic, says: Whoever comes with a good deed has ten like it, and I add more. Whoever comes with a bad deed, its return is one bad deed like it, or I forgive. Whoever comes near to Me by a hand’s span, I come near to him by an arm’s length; whoever comes near to Me by an arm’s length, I come near to him by two; and whoever comes to Me walking, I come to him running. Whoever meets Me with sins that fill the earth, but joins no partner to Me, I meet him with forgiveness to match.”",
      "আবু জর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “মহান আল্লাহ বলেন: যে একটি নেক কাজ নিয়ে আসে তার জন্য দশ গুণ, আর আমি আরও বাড়িয়ে দিই। যে একটি মন্দ কাজ নিয়ে আসে তার প্রতিফল একটিই, অথবা আমি ক্ষমা করি। যে এক বিঘত আমার কাছে আসে, আমি এক হাত তার কাছে আসি; যে এক হাত আসে, আমি দুই হাত আসি; আর যে হেঁটে আসে, আমি দৌড়ে আসি। যে পৃথিবীভরা গুনাহ নিয়ে আমার সাথে দেখা করে, কিন্তু আমার সাথে কাউকে শরিক করে না, আমি ততটাই ক্ষমা নিয়ে তার সাথে দেখা করি।”",
    ],
    arabic:
      "عَنْ أَبِي ذَرٍّ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «يَقُولُ اللَّهُ عَزَّ وَجَلَّ مَنْ جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا وَأَزِيدُ وَمَنْ جَاءَ بِالسَّيِّئَةِ فَجَزَاؤُهُ سَيِّئَةٌ مِثْلُهَا أَوْ أَغْفِرُ وَمَنْ تَقَرَّبَ مِنِّي شِبْرًا تَقَرَّبْتُ مِنْهُ ذِرَاعًا وَمَنْ تَقَرَّبَ مِنِّي ذِرَاعًا تَقَرَّبْتُ مِنْهُ بَاعًا وَمَنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً وَمَنْ لَقِيَنِي بِقُرَابِ الأَرْضِ خَطِيئَةً لَا يُشْرِكُ بِي شَيْئًا لَقِيتُهُ بِمِثْلِهَا مَغْفِرَةً».",
  },
  {
    id: 900161,
    ref: "bukhari:5063",
    topics: [266, 473],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5063", "বুখারী ৫০৬৩ বর্ণনা করেছেন"],
    title: [
      "Balance: pray and rest, fast and eat",
      "ভারসাম্য: ইবাদত ও বিশ্রাম",
    ],
    text: [
      "Anas ibn Malik said: Three men came to the houses of the Prophet’s wives to ask about his worship. When they were told, they seemed to think it little, and said: “What are we compared to the Prophet ﷺ? His past and later mistakes have been forgiven.” One said: “I will pray all night, always.” Another said: “I will fast every day and never stop.” Another said: “I will keep away from women and never marry.” Then the Messenger of Allah ﷺ came and said: “Are you the ones who said this and that? By Allah, I fear Allah more than any of you and am more mindful of Him, yet I fast and I eat, I pray and I sleep, and I marry women. Whoever turns away from my sunnah is not of me.”",
      "আনাস ইবনে মালিক (রা.) বলেন: তিন ব্যক্তি নবীর স্ত্রীদের ঘরে এসে তাঁর ইবাদত সম্পর্কে জিজ্ঞাসা করলেন। জানানো হলে তাঁরা যেন তা কম মনে করলেন এবং বললেন: “নবী ﷺ-এর সাথে আমাদের কী তুলনা? তাঁর আগের ও পরের সব ভুল ক্ষমা করা হয়েছে।” একজন বললেন: “আমি সবসময় সারা রাত সালাত পড়ব।” আরেকজন বললেন: “আমি প্রতিদিন রোজা রাখব, কখনো ছাড়ব না।” আরেকজন বললেন: “আমি নারীদের থেকে দূরে থাকব, কখনো বিয়ে করব না।” তখন রাসুলুল্লাহ ﷺ এসে বললেন: “তোমরাই কি এমন এমন বলেছ? আল্লাহর কসম, আমি তোমাদের চেয়ে আল্লাহকে বেশি ভয় করি ও বেশি তাকওয়া রাখি, তবু আমি রোজা রাখি ও খাই, সালাত পড়ি ও ঘুমাই এবং বিয়েও করি। যে আমার সুন্নাহ থেকে মুখ ফেরায় সে আমার নয়।”",
    ],
    arabic:
      "سَمِعَ أَنَسَ بْنَ مَالِكٍ رضي الله عنه يَقُولُ جَاءَ ثَلَاثَةُ رَهْطٍ إِلَى بُيُوتِ أَزْوَاجِ النَّبِيِّ صلى الله عليه وسلم يَسْأَلُونَ عَنْ عِبَادَةِ النَّبِيِّ صلى الله عليه وسلم فَلَمَّا أُخْبِرُوا كَأَنَّهُمْ تَقَالُّوهَا فَقَالُوا وَأَيْنَ نَحْنُ مِنَ النَّبِيِّ صلى الله عليه وسلم قَدْ غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ وَمَا تَأَخَّرَ. قَالَ أَحَدُهُمْ أَمَّا أَنَا فَإِنِّي أُصَلِّي اللَّيْلَ أَبَدًا. وَقَالَ آخَرُ أَنَا أَصُومُ الدَّهْرَ وَلَا أُفْطِرُ. وَقَالَ آخَرُ أَنَا أَعْتَزِلُ النِّسَاءَ فَلَا أَتَزَوَّجُ أَبَدًا. فَجَاءَ رَسُولُ اللَّهِ صلى الله عليه وسلم فَقَالَ: «أَنْتُمُ الَّذِينَ قُلْتُمْ كَذَا وَكَذَا أَمَا وَاللَّهِ إِنِّي لأَخْشَاكُمْ لِلَّهِ وَأَتْقَاكُمْ لَهُ، لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي».",
  },
  {
    id: 900162,
    ref: "bukhari:5199",
    topics: [266, 484],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 5199", "বুখারী ৫১৯৯ বর্ণনা করেছেন"],
    title: ["Your body has a right over you", "তোমার শরীরেরও হক আছে"],
    text: [
      "Abdullah ibn Amr ibn al-As reported that the Messenger of Allah ﷺ said: “Abdullah, have I not been told that you fast all day and stand in prayer all night?” I said: “Yes, Messenger of Allah.” He said: “Do not do that. Fast and break your fast, pray and sleep, for your body has a right over you, your eye has a right over you, and your wife has a right over you.”",
      "আবদুল্লাহ ইবনে আমর ইবনুল আস (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বললেন: “আবদুল্লাহ, আমাকে কি জানানো হয়নি যে তুমি সারা দিন রোজা রাখো আর সারা রাত সালাতে দাঁড়াও?” আমি বললাম: “হ্যাঁ, ইয়া রাসুলাল্লাহ।” তিনি বললেন: “তা কোরো না। রোজা রাখো ও ছাড়ো, সালাত পড়ো ও ঘুমাও, কারণ তোমার উপর তোমার শরীরের হক আছে, তোমার চোখের হক আছে এবং তোমার স্ত্রীর হক আছে।”",
    ],
    arabic:
      "حَدَّثَنِي عَبْدُ اللَّهِ بْنُ عَمْرِو بْنِ الْعَاصِ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «يَا عَبْدَ اللَّهِ أَلَمْ أُخْبَرْ أَنَّكَ تَصُومُ النَّهَارَ وَتَقُومُ اللَّيْلَ». قُلْتُ بَلَى يَا رَسُولَ اللَّهِ. قَالَ: «فَلَا تَفْعَلْ، صُمْ وَأَفْطِرْ، وَقُمْ وَنَمْ، فَإِنَّ لِجَسَدِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِعَيْنِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا».",
  },
  {
    id: 900163,
    ref: "abudawud:4782",
    topics: [283, 267],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 4782", "আবু দাউদ ৪৭৮২ বর্ণনা করেছেন"],
    title: ["Sit down when you are angry", "রাগ হলে বসে পড়ুন"],
    text: [
      "Abu Dharr reported that the Messenger of Allah ﷺ said to us: “When one of you becomes angry while standing, let him sit down. If the anger leaves him, good; if not, let him lie down.”",
      "আবু জর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ আমাদের বলেছেন: “তোমাদের কেউ দাঁড়ানো অবস্থায় রেগে গেলে সে যেন বসে পড়ে। রাগ চলে গেলে ভালো, না গেলে যেন শুয়ে পড়ে।”",
    ],
    arabic:
      "عَنْ أَبِي ذَرٍّ، قَالَ إِنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ لَنَا: «إِذَا غَضِبَ أَحَدُكُمْ وَهُوَ قَائِمٌ فَلْيَجْلِسْ فَإِنْ ذَهَبَ عَنْهُ الْغَضَبُ وَإِلَّا فَلْيَضْطَجِعْ».",
  },
  {
    id: 900164,
    ref: "muslim:134a",
    topics: [59, 280],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 134", "মুসলিম ১৩৪ বর্ণনা করেছেন"],
    title: [
      "When doubts about Allah come to mind",
      "মনে আল্লাহ সম্পর্কে সন্দেহ এলে",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “People will keep asking one another until it is said: Allah created the creation, so who created Allah? Whoever finds anything of this should say: I believe in Allah.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “মানুষ একে অপরকে প্রশ্ন করতেই থাকবে, শেষে বলা হবে: আল্লাহ সৃষ্টি জগৎ সৃষ্টি করেছেন, তাহলে আল্লাহকে কে সৃষ্টি করেছে? যার মনে এমন কিছু আসে সে যেন বলে: আমি আল্লাহর উপর ঈমান এনেছি।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «لَا يَزَالُ النَّاسُ يَتَسَاءَلُونَ حَتَّى يُقَالَ هَذَا خَلَقَ اللَّهُ الْخَلْقَ فَمَنْ خَلَقَ اللَّهَ فَمَنْ وَجَدَ مِنْ ذَلِكَ شَيْئًا فَلْيَقُلْ آمَنْتُ بِاللَّهِ».",
  },
  {
    id: 900165,
    ref: "muslim:2263a",
    topics: [294],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2263", "মুসলিম ২২৬৩ বর্ণনা করেছেন"],
    title: ["Three kinds of dreams", "তিন ধরনের স্বপ্ন"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “When the time draws near, the dream of a Muslim will hardly be false. The truest of you in dreams are the truest in speech. A Muslim’s dream is one of forty-five parts of prophethood. Dreams are of three kinds: a good dream is glad news from Allah, a sad dream is from Satan, and a dream can come from what a person tells himself. If one of you sees something he dislikes, let him get up and pray, and not tell people about it.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “সময় কাছে এলে মুসলিমের স্বপ্ন প্রায় মিথ্যা হবে না। তোমাদের যার কথা সবচেয়ে সত্য, তার স্বপ্নও সবচেয়ে সত্য। মুসলিমের স্বপ্ন নবুয়তের পঁয়তাল্লিশ ভাগের এক ভাগ। স্বপ্ন তিন ধরনের: ভালো স্বপ্ন আল্লাহর পক্ষ থেকে সুসংবাদ, কষ্টের স্বপ্ন শয়তানের পক্ষ থেকে, আর কিছু স্বপ্ন মানুষের মনের কথা থেকে। কেউ অপছন্দের কিছু দেখলে সে যেন উঠে সালাত পড়ে এবং তা মানুষকে না বলে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «إِذَا اقْتَرَبَ الزَّمَانُ لَمْ تَكَدْ رُؤْيَا الْمُسْلِمِ تَكْذِبُ وَأَصْدَقُكُمْ رُؤْيَا أَصْدَقُكُمْ حَدِيثًا وَرُؤْيَا الْمُسْلِمِ جُزْءٌ مِنْ خَمْسٍ وَأَرْبَعِينَ جُزْءًا مِنَ النُّبُوَّةِ وَالرُّؤْيَا ثَلَاثَةٌ فَرُؤْيَا الصَّالِحَةِ بُشْرَى مِنَ اللَّهِ وَرُؤْيَا تَحْزِينٌ مِنَ الشَّيْطَانِ وَرُؤْيَا مِمَّا يُحَدِّثُ الْمَرْءُ نَفْسَهُ فَإِنْ رَأَى أَحَدُكُمْ مَا يَكْرَهُ فَلْيَقُمْ فَلْيُصَلِّ وَلَا يُحَدِّثْ بِهَا النَّاسَ».",
  },
  {
    id: 900166,
    ref: "abudawud:4681",
    topics: [314, 92],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 4681", "আবু দাউদ ৪৬৮১ বর্ণনা করেছেন"],
    title: ["Loving and giving for Allah", "আল্লাহর জন্য ভালোবাসা ও দেওয়া"],
    text: [
      "Abu Umamah reported that the Messenger of Allah ﷺ said: “Whoever loves for Allah, dislikes for Allah, gives for Allah and holds back for Allah has completed his faith.”",
      "আবু উমামা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে আল্লাহর জন্য ভালোবাসে, আল্লাহর জন্য অপছন্দ করে, আল্লাহর জন্য দেয় ও আল্লাহর জন্য বিরত থাকে, সে ঈমান পূর্ণ করেছে।”",
    ],
    arabic:
      "عَنْ أَبِي أُمَامَةَ، عَنْ رَسُولِ اللَّهِ صلى الله عليه وسلم أَنَّهُ قَالَ: «مَنْ أَحَبَّ لِلَّهِ وَأَبْغَضَ لِلَّهِ وَأَعْطَى لِلَّهِ وَمَنَعَ لِلَّهِ فَقَدِ اسْتَكْمَلَ الإِيمَانَ».",
  },
  {
    id: 900167,
    ref: "bukhari:6117",
    topics: [282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6117", "বুখারী ৬১১৭ বর্ণনা করেছেন"],
    title: ["Modesty brings only good", "লজ্জাশীলতা শুধু কল্যাণই আনে"],
    text: [
      "Imran ibn Husayn reported that the Prophet ﷺ said: “Modesty brings nothing but good.”",
      "ইমরান ইবনে হুসাইন (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “লজ্জাশীলতা শুধু কল্যাণই আনে।”",
    ],
    arabic:
      "سَمِعْتُ عِمْرَانَ بْنَ حُصَيْنٍ، قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم: «الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ».",
  },
  {
    id: 900168,
    ref: "muslim:2585",
    topics: [282],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2585", "মুসলিম ২৫৮৫ বর্ণনা করেছেন"],
    title: ["Believers hold one another up", "মুমিনরা একে অপরকে শক্ত করে"],
    text: [
      "Abu Musa reported that the Messenger of Allah ﷺ said: “A believer to another believer is like a building whose parts hold each other up.”",
      "আবু মুসা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “এক মুমিন আরেক মুমিনের জন্য একটি ভবনের মতো, যার এক অংশ অন্য অংশকে শক্ত করে ধরে রাখে।”",
    ],
    arabic:
      "عَنْ أَبِي مُوسَى، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا».",
  },
  {
    id: 900169,
    ref: "bukhari:6065",
    topics: [283, 282, 112],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6065", "বুখারী ৬০৬৫ বর্ণনা করেছেন"],
    title: [
      "No hatred, no envy, no long silence",
      "ঘৃণা, হিংসা ও দীর্ঘ কথা বন্ধ নয়",
    ],
    text: [
      "Anas ibn Malik reported that the Messenger of Allah ﷺ said: “Do not hate one another, do not envy one another and do not turn your backs on one another. Be servants of Allah and brothers. It is not allowed for a Muslim to stay away from his brother for more than three days.”",
      "আনাস ইবনে মালিক (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “একে অপরকে ঘৃণা কোরো না, হিংসা কোরো না, পিঠ ফিরিয়ে নিও না। আল্লাহর বান্দা ও ভাই ভাই হয়ে থাকো। তিন দিনের বেশি ভাইকে ছেড়ে থাকা কোনো মুসলিমের জন্য বৈধ নয়।”",
    ],
    arabic:
      "حَدَّثَنِي أَنَسُ بْنُ مَالِكٍ رضي الله عنه أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «لَا تَبَاغَضُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا، وَلَا يَحِلُّ لِمُسْلِمٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلَاثَةِ أَيَّامٍ».",
  },
  {
    id: 900170,
    ref: "abudawud:5004",
    topics: [283],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 5004", "আবু দাউদ ৫০০৪ বর্ণনা করেছেন"],
    title: [
      "Do not frighten one another, even in jest",
      "মজা করেও ভয় দেখাবেন না",
    ],
    text: [
      "The companions of Muhammad ﷺ reported that they were travelling with the Prophet ﷺ. One of them fell asleep, and another went and took a rope he had with him, and he was startled. The Messenger of Allah ﷺ said: “It is not allowed for a Muslim to frighten a Muslim.”",
      "মুহাম্মদ ﷺ-এর সাহাবিরা বলেন, তাঁরা নবী ﷺ-এর সাথে সফরে ছিলেন। তাঁদের একজন ঘুমিয়ে পড়লে অন্য একজন গিয়ে তাঁর কাছে থাকা দড়ি নিলেন, এতে তিনি ভয় পেয়ে উঠলেন। রাসুলুল্লাহ ﷺ বললেন: “কোনো মুসলিমকে ভয় দেখানো কোনো মুসলিমের জন্য বৈধ নয়।”",
    ],
    arabic:
      "حَدَّثَنَا أَصْحَابُ، مُحَمَّدٍ صلى الله عليه وسلم أَنَّهُمْ كَانُوا يَسِيرُونَ مَعَ النَّبِيِّ صلى الله عليه وسلم فَنَامَ رَجُلٌ مِنْهُمْ فَانْطَلَقَ بَعْضُهُمْ إِلَى حَبْلٍ مَعَهُ فَأَخَذَهُ فَفَزِعَ فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «لَا يَحِلُّ لِمُسْلِمٍ أَنْ يُرَوِّعَ مُسْلِمًا».",
  },
  {
    id: 900171,
    ref: "ibnmajah:3681",
    topics: [277, 291],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 3681", "ইবনে মাজাহ ৩৬৮১ বর্ণনা করেছেন"],
    title: ["Remove what harms from the road", "পথ থেকে কষ্টের জিনিস সরাও"],
    text: [
      "Abu Barzah al-Aslami reported: I said: “Messenger of Allah, tell me a deed that will benefit me.” He said: “Remove what harms from the path of the Muslims.”",
      "আবু বারজা আসলামি (রা.) বলেন: আমি বললাম: “ইয়া রাসুলাল্লাহ, আমাকে এমন একটি কাজ বলুন যা আমার উপকারে আসবে।” তিনি বললেন: “মুসলিমদের পথ থেকে কষ্টদায়ক জিনিস সরিয়ে দাও।”",
    ],
    arabic:
      "عَنْ أَبِي بَرْزَةَ الأَسْلَمِيِّ، قَالَ قُلْتُ يَا رَسُولَ اللَّهِ دُلَّنِي عَلَى عَمَلٍ أَنْتَفِعُ بِهِ. قَالَ: «اعْزِلِ الأَذَى عَنْ طَرِيقِ الْمُسْلِمِينَ».",
  },
  {
    id: 900172,
    ref: "bukhari:3303",
    topics: [308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 3303", "বুখারী ৩৩০৩ বর্ণনা করেছেন"],
    title: ["When a cock crows or a donkey brays", "মোরগ বা গাধার ডাক শুনলে"],
    text: [
      "Abu Hurayrah reported that the Prophet ﷺ said: “When you hear the crowing of cocks, ask Allah for His favour, for they have seen an angel. And when you hear the braying of a donkey, seek refuge in Allah from Satan, for it has seen a devil.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “মোরগের ডাক শুনলে আল্লাহর অনুগ্রহ চাও, কারণ সে ফেরেশতা দেখেছে। আর গাধার ডাক শুনলে শয়তান থেকে আল্লাহর আশ্রয় চাও, কারণ সে শয়তান দেখেছে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ: «إِذَا سَمِعْتُمْ صِيَاحَ الدِّيَكَةِ فَاسْأَلُوا اللَّهَ مِنْ فَضْلِهِ، فَإِنَّهَا رَأَتْ مَلَكًا، وَإِذَا سَمِعْتُمْ نَهِيقَ الْحِمَارِ فَتَعَوَّذُوا بِاللَّهِ مِنَ الشَّيْطَانِ، فَإِنَّهُ رَأَى شَيْطَانًا».",
  },
  {
    id: 900173,
    ref: "bukhari:6258",
    topics: [286],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6258", "বুখারী ৬২৫৮ বর্ণনা করেছেন"],
    title: [
      "Answering the greeting of Jews and Christians",
      "ইহুদি ও খ্রিস্টানের সালামের জবাব",
    ],
    text: [
      "Anas ibn Malik reported that the Prophet ﷺ said: “When the People of the Book greet you, say: And upon you.”",
      "আনাস ইবনে মালিক (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “আহলে কিতাব তোমাদের সালাম দিলে বলো: ওয়া আলাইকুম।”",
    ],
    arabic:
      "حَدَّثَنَا أَنَسُ بْنُ مَالِكٍ رضي الله عنه قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم: «إِذَا سَلَّمَ عَلَيْكُمْ أَهْلُ الْكِتَابِ فَقُولُوا وَعَلَيْكُمْ».",
  },
  {
    id: 900174,
    ref: "tirmidhi:3479",
    topics: [311, 312],
    level: "h",
    grade: [
      "Good (graded by al-Albani); some scholars grade its chain weak",
      "হাসান (আলবানির মতে); কোনো কোনো আলেম এর সনদকে দুর্বল বলেছেন",
    ],
    by: ["Narrated by At-Tirmidhi 3479", "তিরমিযী ৩৪৭৯ বর্ণনা করেছেন"],
    title: ["Pray sure of the answer", "উত্তরের বিশ্বাস নিয়ে দোয়া"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Call upon Allah while you are certain of the answer, and know that Allah does not answer a dua from a careless, distracted heart.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “কবুল হওয়ার দৃঢ় বিশ্বাস নিয়ে আল্লাহর কাছে দোয়া করো, আর জেনে রাখো, অমনোযোগী ও উদাসীন অন্তরের দোয়া আল্লাহ কবুল করেন না।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «ادْعُوا اللَّهَ وَأَنْتُمْ مُوقِنُونَ بِالإِجَابَةِ وَاعْلَمُوا أَنَّ اللَّهَ لَا يَسْتَجِيبُ دُعَاءً مِنْ قَلْبٍ غَافِلٍ لَاهٍ».",
  },
  {
    id: 900175,
    ref: "tirmidhi:3505",
    topics: [307, 312],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3505", "তিরমিযী ৩৫০৫ বর্ণনা করেছেন"],
    title: ["The dua of Yunus is answered", "ইউনুস (আ.)-এর দোয়া কবুল হয়"],
    text: [
      "Sa‘d reported that the Messenger of Allah ﷺ said: “The dua of Dhun-Nun, when he called from the belly of the fish: There is no god but You, glory be to You, I was one of the wrongdoers. No Muslim ever makes dua with it for anything but Allah answers him.”",
      "সাদ (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “মাছের পেটে থাকা অবস্থায় যুন-নুন যে দোয়া করেছিলেন: আপনি ছাড়া কোনো উপাস্য নেই, আপনি পবিত্র, নিশ্চয়ই আমি অপরাধীদের একজন ছিলাম। কোনো মুসলিম যেকোনো বিষয়ে এ দোয়া করলে আল্লাহ তা কবুল করেন।”",
    ],
    arabic:
      "عَنْ سَعْدٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «دَعْوَةُ ذِي النُّونِ إِذْ دَعَا وَهُوَ فِي بَطْنِ الْحُوتِ لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ. فَإِنَّهُ لَمْ يَدْعُ بِهَا رَجُلٌ مُسْلِمٌ فِي شَيْءٍ قَطُّ إِلَّا اسْتَجَابَ اللَّهُ لَهُ».",
  },
  {
    id: 900176,
    ref: "abudawud:425",
    topics: [456, 457],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 425", "আবু দাউদ ৪২৫ বর্ণনা করেছেন"],
    title: [
      "A promise for those who keep the five prayers",
      "পাঁচ সালাত রক্ষাকারীর জন্য অঙ্গীকার",
    ],
    text: [
      "Ubadah ibn as-Samit said: I heard the Messenger of Allah ﷺ say: “Allah has made five prayers obligatory. Whoever makes wudu for them well, prays them at their times, and completes their bowing and their humility has a promise from Allah that He will forgive him. Whoever does not has no promise from Allah: if He wishes He forgives him, and if He wishes He punishes him.”",
      "উবাদা ইবনে সামিত (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “আল্লাহ পাঁচ সালাত ফরজ করেছেন। যে ভালোভাবে ওজু করে, সময়মতো পড়ে এবং রুকু ও বিনয় পূর্ণ করে, তার জন্য আল্লাহর অঙ্গীকার আছে যে তিনি তাকে ক্ষমা করবেন। আর যে তা করে না তার জন্য আল্লাহর কোনো অঙ্গীকার নেই: চাইলে ক্ষমা করবেন, চাইলে শাস্তি দেবেন।”",
    ],
    arabic:
      "سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «خَمْسُ صَلَوَاتٍ افْتَرَضَهُنَّ اللَّهُ تَعَالَى مَنْ أَحْسَنَ وُضُوءَهُنَّ وَصَلَّاهُنَّ لِوَقْتِهِنَّ وَأَتَمَّ رُكُوعَهُنَّ وَخُشُوعَهُنَّ كَانَ لَهُ عَلَى اللَّهِ عَهْدٌ أَنْ يَغْفِرَ لَهُ وَمَنْ لَمْ يَفْعَلْ فَلَيْسَ لَهُ عَلَى اللَّهِ عَهْدٌ إِنْ شَاءَ غَفَرَ لَهُ وَإِنْ شَاءَ عَذَّبَهُ».",
  },
  {
    id: 900177,
    ref: "muslim:656a",
    topics: [469, 457],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 656", "মুসলিম ৬৫৬ বর্ণনা করেছেন"],
    title: ["Isha and Fajr in congregation", "জামাতে ইশা ও ফজর"],
    text: [
      "Uthman ibn Affan reported: I heard the Messenger of Allah ﷺ say: “Whoever prays Isha in congregation, it is as if he stood in prayer half the night. And whoever prays Fajr in congregation, it is as if he prayed the whole night.”",
      "উসমান ইবনে আফফান (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “যে জামাতে ইশা পড়ে, সে যেন অর্ধেক রাত সালাতে দাঁড়াল। আর যে জামাতে ফজর পড়ে, সে যেন সারা রাত সালাত পড়ল।”",
    ],
    arabic:
      "سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «مَنْ صَلَّى الْعِشَاءَ فِي جَمَاعَةٍ فَكَأَنَّمَا قَامَ نِصْفَ اللَّيْلِ وَمَنْ صَلَّى الصُّبْحَ فِي جَمَاعَةٍ فَكَأَنَّمَا صَلَّى اللَّيْلَ كُلَّهُ».",
  },
  {
    id: 900178,
    ref: "muslim:666",
    topics: [469, 457],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 666", "মুসলিম ৬৬৬ বর্ণনা করেছেন"],
    title: ["Every step to the mosque counts", "মসজিদের পথে প্রতিটি কদম"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Whoever purifies himself at home, then walks to one of the houses of Allah to pray one of the prayers Allah has made obligatory, of his two steps one removes a sin and the other raises him a rank.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “যে নিজের ঘরে পবিত্রতা অর্জন করে আল্লাহর কোনো ফরজ আদায়ের জন্য আল্লাহর কোনো ঘরের দিকে হেঁটে যায়, তার এক কদমে একটি গুনাহ মুছে যায় আর অন্য কদমে একটি মর্যাদা বাড়ে।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «مَنْ تَطَهَّرَ فِي بَيْتِهِ ثُمَّ مَشَى إِلَى بَيْتٍ مِنْ بُيُوتِ اللَّهِ لِيَقْضِيَ فَرِيضَةً مِنْ فَرَائِضِ اللَّهِ كَانَتْ خَطْوَتَاهُ إِحْدَاهُمَا تَحُطُّ خَطِيئَةً وَالأُخْرَى تَرْفَعُ دَرَجَةً».",
  },
  {
    id: 900179,
    ref: "muslim:725a",
    topics: [483],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 725", "মুসলিম ৭২৫ বর্ণনা করেছেন"],
    title: ["The two rak‘ahs of Fajr", "ফজরের দুই রাকাত সুন্নাহ"],
    text: [
      "Aishah reported that the Prophet ﷺ said: “The two rak‘ahs of Fajr are better than the world and all that is in it.”",
      "আয়েশা (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “ফজরের দুই রাকাত দুনিয়া ও তার মধ্যে যা আছে সব কিছুর চেয়ে উত্তম।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا».",
  },
  {
    id: 900180,
    ref: "muslim:728a",
    topics: [483],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 728", "মুসলিম ৭২৮ বর্ণনা করেছেন"],
    title: [
      "A house in Paradise for twelve rak‘ahs",
      "বারো রাকাতের বিনিময়ে জান্নাতে ঘর",
    ],
    text: [
      "Umm Habibah reported: I heard the Messenger of Allah ﷺ say: “Whoever prays twelve rak‘ahs in a day and night, a house will be built for him in Paradise in return for them.”",
      "উম্মে হাবিবা (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “যে দিন-রাতে বারো রাকাত সালাত পড়ে, তার বিনিময়ে জান্নাতে তার জন্য একটি ঘর বানানো হয়।”",
    ],
    arabic:
      "سَمِعْتُ أُمَّ حَبِيبَةَ تَقُولُ سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ».",
    note: [
      "These are the voluntary prayers that go with the five daily prayers.",
      "এগুলো পাঁচ ওয়াক্তের সাথের সুন্নাহ সালাত।",
    ],
  },
  {
    id: 900181,
    ref: "muslim:233a",
    topics: [457, 477],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 233", "মুসলিম ২৩৩ বর্ণনা করেছেন"],
    title: [
      "From prayer to prayer, mistakes are wiped away",
      "এক সালাত থেকে আরেক সালাত, গুনাহ মাফ",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “The five prayers, and one Friday to the next, wipe out what is between them, as long as major sins are not committed.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “পাঁচ সালাত এবং এক জুমা থেকে আরেক জুমা তার মাঝখানের গুনাহ মুছে দেয়, যদি কবিরা গুনাহ না করা হয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «الصَّلَاةُ الْخَمْسُ وَالْجُمُعَةُ إِلَى الْجُمُعَةِ كَفَّارَةٌ لِمَا بَيْنَهُنَّ مَا لَمْ تُغْشَ الْكَبَائِرُ».",
  },
  {
    id: 900182,
    ref: "muslim:756a",
    topics: [463, 484],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 756", "মুসলিম ৭৫৬ বর্ণনা করেছেন"],
    title: ["The best prayer is long standing", "দীর্ঘ কিয়ামের সালাত উত্তম"],
    text: [
      "Jabir reported that the Messenger of Allah ﷺ said: “The best prayer is the one with long, humble standing.”",
      "জাবির (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “সর্বোত্তম সালাত হলো দীর্ঘ সময় বিনয়ের সাথে দাঁড়ানো।”",
    ],
    arabic:
      "عَنْ جَابِرٍ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «أَفْضَلُ الصَّلَاةِ طُولُ الْقُنُوتِ».",
  },
  {
    id: 900183,
    ref: "muslim:777a",
    topics: [473],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 777", "মুসলিম ৭৭৭ বর্ণনা করেছেন"],
    title: ["Pray some of your prayers at home", "কিছু সালাত ঘরে পড়ো"],
    text: [
      "Ibn Umar reported that the Prophet ﷺ said: “Pray some of your prayers in your homes, and do not turn them into graves.”",
      "ইবনে উমর (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “তোমাদের কিছু সালাত ঘরে পড়ো, ঘরকে কবর বানিও না।”",
    ],
    arabic:
      "عَنِ ابْنِ، عُمَرَ عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «اجْعَلُوا مِنْ صَلَاتِكُمْ فِي بُيُوتِكُمْ وَلَا تَتَّخِذُوهَا قُبُورًا».",
  },
  {
    id: 900184,
    ref: "muslim:560a",
    topics: [466, 467],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 560", "মুসলিম ৫৬০ বর্ণনা করেছেন"],
    title: [
      "Not while food is served or nature calls",
      "খাবার সামনে বা প্রাকৃতিক চাপ নিয়ে সালাত নয়",
    ],
    text: [
      "Aishah reported: I heard the Messenger of Allah ﷺ say: “There is no prayer when food is served, nor while a person is holding back the need to relieve himself.”",
      "আয়েশা (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-কে বলতে শুনেছি: “খাবার সামনে থাকা অবস্থায় সালাত নেই, প্রস্রাব-পায়খানার চাপ নিয়েও নেই।”",
    ],
    arabic:
      "سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ: «لَا صَلَاةَ بِحَضْرَةِ الطَّعَامِ وَلَا وَهُوَ يُدَافِعُهُ الأَخْبَثَانِ».",
  },
  {
    id: 900185,
    ref: "muslim:298a",
    topics: [440, 205],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 298", "মুসলিম ২৯৮ বর্ণনা করেছেন"],
    title: [
      "A woman’s period does not make her unclean to others",
      "হায়েজে নারী অপবিত্র হয়ে যান না",
    ],
    text: [
      "Aishah reported: The Messenger of Allah ﷺ said to me: “Pass me the prayer mat from the mosque.” I said: “I am in my period.” He said: “Your period is not in your hand.”",
      "আয়েশা (রা.) বলেন: রাসুলুল্লাহ ﷺ আমাকে বললেন: “মসজিদ থেকে জায়নামাজটি আমাকে দাও।” আমি বললাম: “আমার হায়েজ চলছে।” তিনি বললেন: “তোমার হায়েজ তোমার হাতে নেই।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ قَالَ لِي رَسُولُ اللَّهِ صلى الله عليه وسلم: «نَاوِلِينِي الْخُمْرَةَ مِنَ الْمَسْجِدِ». قَالَتْ فَقُلْتُ إِنِّي حَائِضٌ. فَقَالَ: «إِنَّ حَيْضَتَكِ لَيْسَتْ فِي يَدِكِ».",
  },
  {
    id: 900186,
    ref: "bukhari:883",
    topics: [480, 477],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 883", "বুখারী ৮৮৩ বর্ণনা করেছেন"],
    title: ["Getting ready for Jumu‘ah", "জুমার প্রস্তুতি"],
    text: [
      "Salman al-Farisi reported that the Prophet ﷺ said: “If a man bathes on Friday, purifies himself as well as he can, uses his oil or some perfume from his home, then goes out and does not push between two people, then prays what is written for him, then listens quietly when the imam speaks, he is forgiven what is between that Friday and the next.”",
      "সালমান ফারসি (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “কেউ জুমার দিন গোসল করে, যথাসাধ্য পবিত্র হয়, তেল মাখে বা ঘরের সুগন্ধি লাগায়, তারপর বের হয়ে দুজনের মাঝখানে ঠেলে না ঢোকে, তার জন্য যা নির্ধারিত তা পড়ে, তারপর ইমাম কথা বললে চুপ করে শোনে, তার এই জুমা থেকে পরের জুমার মধ্যের গুনাহ মাফ করা হয়।”",
    ],
    arabic:
      "عَنْ سَلْمَانَ الْفَارِسِيِّ، قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم: «لَا يَغْتَسِلُ رَجُلٌ يَوْمَ الْجُمُعَةِ، وَيَتَطَهَّرُ مَا اسْتَطَاعَ مِنْ طُهْرٍ، وَيَدَّهِنُ مِنْ دُهْنِهِ، أَوْ يَمَسُّ مِنْ طِيبِ بَيْتِهِ ثُمَّ يَخْرُجُ، فَلَا يُفَرِّقُ بَيْنَ اثْنَيْنِ، ثُمَّ يُصَلِّي مَا كُتِبَ لَهُ، ثُمَّ يُنْصِتُ إِذَا تَكَلَّمَ الإِمَامُ، إِلَّا غُفِرَ لَهُ مَا بَيْنَهُ وَبَيْنَ الْجُمُعَةِ الأُخْرَى».",
  },
  {
    id: 900187,
    ref: "muslim:648a",
    topics: [458, 469],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 648", "মুসলিম ৬৪৮ বর্ণনা করেছেন"],
    title: [
      "Pray on time, even if others delay",
      "অন্যরা দেরি করলেও সময়মতো সালাত",
    ],
    text: [
      "Abu Dharr reported: The Messenger of Allah said to me: “What will you do when rulers over you delay the prayer beyond its time, or let the prayer die beyond its time?” I said: “What do you tell me to do?” He said: “Pray at its time. If you then catch the prayer with them, pray it too; it will be an extra prayer for you.”",
      "আবু জর (রা.) বলেন: রাসুলুল্লাহ আমাকে বললেন: “তোমার উপর যখন এমন শাসক হবে যারা সালাত সময়ের পরে পিছিয়ে দেবে বা সময় পার করে দেবে, তখন তুমি কী করবে?” আমি বললাম: “আপনি আমাকে কী করতে বলেন?” তিনি বললেন: “সময়মতো সালাত পড়ে নাও। তারপর তাদের সাথে পেলে আবার পড়ো; তা তোমার জন্য নফল হবে।”",
    ],
    arabic:
      "عَنْ أَبِي ذَرٍّ، قَالَ قَالَ لِي رَسُولُ اللَّهِ: «كَيْفَ أَنْتَ إِذَا كَانَتْ عَلَيْكَ أُمَرَاءُ يُؤَخِّرُونَ الصَّلَاةَ عَنْ وَقْتِهَا أَوْ يُمِيتُونَ الصَّلَاةَ عَنْ وَقْتِهَا». قَالَ قُلْتُ فَمَا تَأْمُرُنِي قَالَ: «صَلِّ الصَّلَاةَ لِوَقْتِهَا فَإِنْ أَدْرَكْتَهَا مَعَهُمْ فَصَلِّ فَإِنَّهَا لَكَ نَافِلَةٌ».",
  },
  {
    id: 900188,
    ref: "bukhari:1950",
    topics: [517, 205],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1950", "বুখারী ১৯৫০ বর্ণনা করেছেন"],
    title: ["Making up missed fasts later", "কাজা রোজা পরে রাখা"],
    text: [
      "Aishah said: I would have days of Ramadan to make up, and I could not make them up except in Sha‘ban. Yahya said: That was because she was busy with the Prophet ﷺ.",
      "আয়েশা (রা.) বলেন: আমার উপর রমজানের কাজা রোজা থাকত, শাবান মাস ছাড়া তা রাখতে পারতাম না। ইয়াহইয়া বলেন: নবী ﷺ-এর সেবায় ব্যস্ত থাকার কারণে।",
    ],
    arabic:
      "سَمِعْتُ عَائِشَةَ رضي الله عنها تَقُولُ كَانَ يَكُونُ عَلَىَّ الصَّوْمُ مِنْ رَمَضَانَ، فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلَّا فِي شَعْبَانَ.",
  },
  {
    id: 900189,
    ref: "muslim:1116a",
    topics: [518, 292],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1116", "মুসলিম ১১১৬ বর্ণনা করেছেন"],
    title: ["Fasting or not on a journey", "সফরে রোজা রাখা বা না রাখা"],
    text: [
      "Abu Sa‘id al-Khudri reported: We went out with the Messenger of Allah ﷺ when sixteen days of Ramadan had passed. Some of us fasted and some did not. Those who fasted did not blame those who did not, nor did those who did not fast blame those who did.",
      "আবু সাইদ খুদরি (রা.) বলেন: রমজানের ষোলো দিন পার হলে আমরা রাসুলুল্লাহ ﷺ-এর সাথে বের হলাম। আমাদের কেউ রোজা রাখলেন, কেউ রাখলেন না। রোজাদার বেরোজাদারকে দোষ দেননি, বেরোজাদারও রোজাদারকে দোষ দেননি।",
    ],
    arabic:
      "عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ، رضي الله عنه قَالَ غَزَوْنَا مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم لِسِتَّ عَشْرَةَ مَضَتْ مِنْ رَمَضَانَ فَمِنَّا مَنْ صَامَ وَمِنَّا مَنْ أَفْطَرَ فَلَمْ يَعِبِ الصَّائِمُ عَلَى الْمُفْطِرِ وَلَا الْمُفْطِرُ عَلَى الصَّائِمِ.",
  },
  {
    id: 900190,
    ref: "bukhari:2024",
    topics: [514, 484],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2024", "বুখারী ২০২৪ বর্ণনা করেছেন"],
    title: ["The last ten nights of Ramadan", "রমজানের শেষ দশ রাত"],
    text: [
      "Aishah reported: When the last ten nights began, the Prophet ﷺ would work hard in worship, stay awake at night and wake his family.",
      "আয়েশা (রা.) বলেন: শেষ দশ রাত শুরু হলে নবী ﷺ ইবাদতে কোমর বেঁধে নামতেন, রাত জাগতেন এবং পরিবারকে জাগিয়ে দিতেন।",
    ],
    arabic:
      "عَنْ عَائِشَةَ رضي الله عنها قَالَتْ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ، وَأَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ.",
  },
  {
    id: 900191,
    ref: "bukhari:1773",
    topics: [138],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1773", "বুখারী ১৭৭৩ বর্ণনা করেছেন"],
    title: ["From one Umrah to the next", "এক উমরাহ থেকে আরেক উমরাহ"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “One Umrah to the next wipes out what is between them, and an accepted Hajj has no reward but Paradise.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “এক উমরাহ থেকে আরেক উমরাহ তার মাঝখানের গুনাহ মুছে দেয়, আর কবুল হজের প্রতিদান জান্নাত ছাড়া কিছু নয়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ».",
  },
  {
    id: 900192,
    ref: "bukhari:1782",
    topics: [138, 514],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1782", "বুখারী ১৭৮২ বর্ণনা করেছেন"],
    title: ["Umrah in Ramadan", "রমজানে উমরাহ"],
    text: [
      "Ibn Abbas reported that the Messenger of Allah ﷺ said to a woman of the Ansar, whose name the narrator forgot: “What kept you from performing Hajj with us?” She said: “We had a camel, but the father of so-and-so and his son rode it”, meaning her husband and her son, “and he left one that we use to carry water.” He said: “When Ramadan comes, perform Umrah in it, for an Umrah in Ramadan is like a Hajj”, or something like it.",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ আনসারের এক নারীকে বললেন, বর্ণনাকারী যাঁর নাম ভুলে গেছেন: “আমাদের সাথে হজ করতে তোমাকে কী বাধা দিল?” তিনি বললেন: “আমাদের একটি উট ছিল, তাতে অমুকের বাবা ও তার ছেলে চড়ে গেছেন”, অর্থাৎ তাঁর স্বামী ও ছেলে, “আর পানি তোলার একটি উট রেখে গেছেন।” তিনি বললেন: “রমজান এলে তাতে উমরাহ কোরো, কারণ রমজানের উমরাহ হজের মতো”, অথবা এমন কিছু বললেন।",
    ],
    arabic:
      "سَمِعْتُ ابْنَ عَبَّاسٍ رضي الله عنهما يُخْبِرُنَا يَقُولُ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم لاِمْرَأَةٍ مِنَ الأَنْصَارِ سَمَّاهَا ابْنُ عَبَّاسٍ، فَنَسِيتُ اسْمَهَا: «مَا مَنَعَكِ أَنْ تَحُجِّي مَعَنَا». قَالَتْ كَانَ لَنَا نَاضِحٌ فَرَكِبَهُ أَبُو فُلَانٍ وَابْنُهُ لِزَوْجِهَا وَابْنِهَا وَتَرَكَ نَاضِحًا نَنْضَحُ عَلَيْهِ قَالَ: «فَإِذَا كَانَ رَمَضَانُ اعْتَمِرِي فِيهِ فَإِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ». أَوْ نَحْوًا مِمَّا قَالَ.",
  },
  {
    id: 900193,
    ref: "muslim:1336a",
    topics: [138, 206],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1336", "মুসলিম ১৩৩৬ বর্ণনা করেছেন"],
    title: ["Taking a child on Hajj", "শিশুকে হজে নেওয়া"],
    text: [
      "Ibn Abbas reported that the Prophet ﷺ met some riders at ar-Rawha and asked: “Who are these people?” They said: “Muslims. And who are you?” He said: “The Messenger of Allah.” A woman lifted up a child to him and asked: “Is there a Hajj for this one?” He said: “Yes, and a reward for you.”",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, নবী ﷺ রাওহায় একদল আরোহীর সাথে দেখা হলে জিজ্ঞাসা করলেন: “তোমরা কারা?” তাঁরা বললেন: “মুসলিম। আপনি কে?” তিনি বললেন: “আল্লাহর রাসুল।” এক নারী একটি শিশুকে তুলে ধরে জিজ্ঞাসা করলেন: “এর জন্যও কি হজ আছে?” তিনি বললেন: “হ্যাঁ, আর তোমার জন্য সওয়াব।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، عَنِ النَّبِيِّ صلى الله عليه وسلم لَقِيَ رَكْبًا بِالرَّوْحَاءِ فَقَالَ: «مَنِ الْقَوْمُ». قَالُوا الْمُسْلِمُونَ. فَقَالُوا مَنْ أَنْتَ قَالَ: «رَسُولُ اللَّهِ». فَرَفَعَتْ إِلَيْهِ امْرَأَةٌ صَبِيًّا فَقَالَتْ أَلِهَذَا حَجٌّ قَالَ: «نَعَمْ وَلَكِ أَجْرٌ».",
  },
  {
    id: 900194,
    ref: "bukhari:1862",
    topics: [292, 205],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1862", "বুখারী ১৮৬২ বর্ণনা করেছেন"],
    title: ["A woman travels with close family", "নারীর সফরে মাহরাম"],
    text: [
      "Ibn Abbas reported that the Prophet ﷺ said: “A woman should not travel except with a mahram, and no man should enter upon her unless a mahram is with her.” A man said: “Messenger of Allah, I want to go out with such-and-such an army, and my wife wants to perform Hajj.” He said: “Go with her.”",
      "ইবনে আব্বাস (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “মাহরাম ছাড়া নারী যেন সফর না করে, আর মাহরাম সাথে না থাকলে কোনো পুরুষ যেন তার কাছে না যায়।” এক ব্যক্তি বললেন: “ইয়া রাসুলাল্লাহ, আমি অমুক বাহিনীতে যেতে চাই, আর আমার স্ত্রী হজ করতে চান।” তিনি বললেন: “তার সাথে যাও।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم: «لَا تُسَافِرِ الْمَرْأَةُ إِلَّا مَعَ ذِي مَحْرَمٍ، وَلَا يَدْخُلُ عَلَيْهَا رَجُلٌ إِلَّا وَمَعَهَا مَحْرَمٌ». فَقَالَ رَجُلٌ يَا رَسُولَ اللَّهِ إِنِّي أُرِيدُ أَنْ أَخْرُجَ فِي جَيْشِ كَذَا وَكَذَا، وَامْرَأَتِي تُرِيدُ الْحَجَّ. فَقَالَ: «اخْرُجْ مَعَهَا».",
    note: [
      "A mahram is a husband or a man she can never marry, such as her father, brother or son. Some scholars allow a safe journey in trusted company; ask your imam.",
      "মাহরাম হলেন স্বামী বা এমন পুরুষ যাঁর সাথে কখনো বিয়ে হতে পারে না, যেমন বাবা, ভাই বা ছেলে। কোনো কোনো আলেম নির্ভরযোগ্য সঙ্গীদের সাথে নিরাপদ সফরের অনুমতি দেন; আপনার ইমামকে জিজ্ঞাসা করুন।",
    ],
  },
  {
    id: 900195,
    ref: "bukhari:2998",
    topics: [292],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 2998", "বুখারী ২৯৯৮ বর্ণনা করেছেন"],
    title: ["Do not travel alone at night", "রাতে একা সফর নয়"],
    text: [
      "Ibn Umar reported that the Prophet ﷺ said: “If people knew what I know about being alone, no rider would travel alone at night.”",
      "ইবনে উমর (রা.) থেকে বর্ণিত, নবী ﷺ বলেছেন: “একা থাকার ব্যাপারে আমি যা জানি মানুষ তা জানলে কোনো আরোহী রাতে একা সফর করত না।”",
    ],
    arabic:
      "عَنِ ابْنِ عُمَرَ، عَنِ النَّبِيِّ صلى الله عليه وسلم قَالَ: «لَوْ يَعْلَمُ النَّاسُ مَا فِي الْوَحْدَةِ مَا أَعْلَمُ مَا سَارَ رَاكِبٌ بِلَيْلٍ وَحْدَهُ».",
  },
  {
    id: 900196,
    ref: "muslim:2718",
    topics: [292, 308],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2718", "মুসলিম ২৭১৮ বর্ণনা করেছেন"],
    title: ["Before dawn on a journey", "সফরে ভোরের আগে"],
    text: [
      "Abu Hurayrah reported that when the Prophet ﷺ was on a journey and dawn was near, he would say: “Let whoever hears bear witness to our praise of Allah and His goodness to us. Our Lord, be our companion and be generous to us; we seek refuge in Allah from the Fire.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী ﷺ সফরে থাকলে ভোর কাছে এলে বলতেন: “যে শোনে সে সাক্ষী থাকুক, আমরা আল্লাহর প্রশংসা করছি এবং আমাদের উপর তাঁর অনুগ্রহ উত্তম। হে আমাদের রব, আমাদের সঙ্গী হোন এবং আমাদের উপর অনুগ্রহ করুন; আমরা আল্লাহর কাছে জাহান্নাম থেকে আশ্রয় চাই।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم كَانَ إِذَا كَانَ فِي سَفَرٍ وَأَسْحَرَ يَقُولُ: «سَمَّعَ سَامِعٌ بِحَمْدِ اللَّهِ وَحُسْنِ بَلَائِهِ عَلَيْنَا رَبَّنَا صَاحِبْنَا وَأَفْضِلْ عَلَيْنَا عَائِذًا بِاللَّهِ مِنَ النَّارِ».",
  },
  {
    id: 900197,
    ref: "muslim:2697a",
    topics: [313, 338],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 2697", "মুসলিম ২৬৯৭ বর্ণনা করেছেন"],
    title: [
      "What a new Muslim was taught to pray",
      "নতুন মুসলিমকে শেখানো দোয়া",
    ],
    text: [
      "Tariq al-Ashja‘i reported: The Messenger of Allah ﷺ used to teach whoever became Muslim to say: “O Allah, forgive me, have mercy on me, guide me and provide for me.”",
      "তারিক আশজায়ি (রা.) বলেন: কেউ মুসলিম হলে রাসুলুল্লাহ ﷺ তাকে বলতে শেখাতেন: “হে আল্লাহ, আমাকে ক্ষমা করুন, আমার উপর দয়া করুন, আমাকে পথ দেখান এবং আমাকে রিজিক দিন।”",
    ],
    arabic:
      "كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُعَلِّمُ مَنْ أَسْلَمَ يَقُولُ: «اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي».",
  },
  {
    id: 900198,
    ref: "tirmidhi:3528",
    topics: [307, 293],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3528", "তিরমিযী ৩৫২৮ বর্ণনা করেছেন"],
    title: ["When fear wakes you at night", "রাতে ভয়ে ঘুম ভাঙলে"],
    text: [
      "Abdullah ibn Amr reported that the Messenger of Allah ﷺ said: “When one of you is frightened in his sleep, let him say: I seek refuge in the perfect words of Allah from His anger and His punishment, from the evil of His servants, and from the whispers of the devils and from their coming to me. Then it will not harm him.”",
      "আবদুল্লাহ ইবনে আমর (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ ঘুমের মধ্যে ভয় পেলে সে যেন বলে: আমি আল্লাহর পূর্ণ বাণীর আশ্রয় চাই তাঁর রাগ ও শাস্তি থেকে, তাঁর বান্দাদের অনিষ্ট থেকে, শয়তানদের কুমন্ত্রণা থেকে এবং তাদের আমার কাছে আসা থেকে। তাহলে তা তার ক্ষতি করবে না।”",
    ],
    arabic:
      "عَنْ جَدِّهِ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «إِذَا فَزِعَ أَحَدُكُمْ فِي النَّوْمِ فَلْيَقُلْ أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ. فَإِنَّهَا لَنْ تَضُرَّهُ».",
  },
  {
    id: 900199,
    ref: "tirmidhi:3455",
    topics: [290, 308],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3455", "তিরমিযী ৩৪৫৫ বর্ণনা করেছেন"],
    title: ["The dua for food and for milk", "খাবার ও দুধের দোয়া"],
    text: [
      "Ibn Abbas reported: Khalid ibn al-Walid and I went with the Messenger of Allah ﷺ to Maymunah, and she brought us a vessel of milk. The Messenger of Allah ﷺ drank while I was on his right and Khalid on his left. He said to me: “The drink is yours, but if you wish you can let Khalid go first.” I said: “I would not let anyone go before me in what you have left.” Then the Messenger of Allah ﷺ said: “Whoever Allah gives food should say: O Allah, bless it for us and feed us better than it. And whoever Allah gives milk to drink should say: O Allah, bless it for us and give us more of it.”",
      "ইবনে আব্বাস (রা.) বলেন: আমি ও খালিদ ইবনে ওয়ালিদ রাসুলুল্লাহ ﷺ-এর সাথে মাইমুনার কাছে গেলাম, তিনি একপাত্র দুধ আনলেন। রাসুলুল্লাহ ﷺ পান করলেন, আমি তাঁর ডানে আর খালিদ বামে। তিনি আমাকে বললেন: “এখন তোমার পালা, তবে চাইলে খালিদকে আগে দিতে পারো।” আমি বললাম: “আপনার রেখে দেওয়া অংশে আমি কাউকে আগে দেব না।” তারপর রাসুলুল্লাহ ﷺ বললেন: “আল্লাহ যাকে খাবার দেন সে যেন বলে: হে আল্লাহ, এতে আমাদের বরকত দিন এবং এর চেয়ে ভালো খাওয়ান। আর আল্লাহ যাকে দুধ পান করান সে যেন বলে: হে আল্লাহ, এতে আমাদের বরকত দিন এবং আরও বাড়িয়ে দিন।”",
    ],
    arabic:
      "عَنِ ابْنِ عَبَّاسٍ، قَالَ دَخَلْتُ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم أَنَا وَخَالِدُ بْنُ الْوَلِيدِ عَلَى مَيْمُونَةَ فَجَاءَتْنَا بِإِنَاءٍ مِنْ لَبَنٍ فَشَرِبَ رَسُولُ اللَّهِ صلى الله عليه وسلم وَأَنَا عَلَى يَمِينِهِ وَخَالِدٌ عَلَى شِمَالِهِ فَقَالَ لِي: «الشَّرْبَةُ لَكَ فَإِنْ شِئْتَ آثَرْتَ بِهَا خَالِدًا». فَقُلْتُ مَا كُنْتُ أُوثِرُ عَلَى سُؤْرِكَ أَحَدًا. ثُمَّ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «مَنْ أَطْعَمَهُ اللَّهُ الطَّعَامَ فَلْيَقُلِ اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ. وَمَنْ سَقَاهُ اللَّهُ لَبَنًا فَلْيَقُلِ اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ».",
  },
  {
    id: 900200,
    ref: "bukhari:832",
    topics: [313, 465, 146],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 832", "বুখারী ৮৩২ বর্ণনা করেছেন"],
    title: ["Refuge from sin and debt", "গুনাহ ও ঋণ থেকে আশ্রয়"],
    text: [
      "Aishah, the wife of the Prophet ﷺ, reported that the Messenger of Allah ﷺ used to pray in his prayer: “O Allah, I seek refuge in You from the punishment of the grave, from the trial of the False Messiah, and from the trials of life and death. O Allah, I seek refuge in You from sin and debt.” Someone said to him: “How often you seek refuge from debt!” He said: “When a man is in debt he speaks and lies, and he promises and breaks it.”",
      "নবী ﷺ-এর স্ত্রী আয়েশা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ সালাতে দোয়া করতেন: “হে আল্লাহ, আমি আপনার আশ্রয় চাই কবরের আজাব থেকে, মসিহ দাজ্জালের ফিতনা থেকে এবং জীবন ও মৃত্যুর ফিতনা থেকে। হে আল্লাহ, আমি আপনার আশ্রয় চাই গুনাহ ও ঋণ থেকে।” একজন তাঁকে বলল: “আপনি ঋণ থেকে কত বেশি আশ্রয় চান!” তিনি বললেন: “মানুষ ঋণগ্রস্ত হলে কথা বললে মিথ্যা বলে, আর ওয়াদা করলে ভঙ্গ করে।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، زَوْجِ النَّبِيِّ صلى الله عليه وسلم أَخْبَرَتْهُ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ يَدْعُو فِي الصَّلَاةِ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَفِتْنَةِ الْمَمَاتِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ». فَقَالَ لَهُ قَائِلٌ مَا أَكْثَرَ مَا تَسْتَعِيذُ مِنَ الْمَغْرَمِ فَقَالَ: «إِنَّ الرَّجُلَ إِذَا غَرِمَ حَدَّثَ فَكَذَبَ، وَوَعَدَ فَأَخْلَفَ».",
  },
  {
    id: 900201,
    ref: "ibnmajah:3803",
    topics: [299, 308],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by Ibn Majah 3803", "ইবনে মাজাহ ৩৮০৩ বর্ণনা করেছেন"],
    title: ["For good news and for bad", "ভালো খবরে ও খারাপ খবরে"],
    text: [
      "Aishah reported: When the Messenger of Allah ﷺ saw something he loved he would say: “Praise be to Allah, by whose favour good things are completed.” And when he saw something he disliked he would say: “Praise be to Allah in every situation.”",
      "আয়েশা (রা.) বলেন: রাসুলুল্লাহ ﷺ পছন্দের কিছু দেখলে বলতেন: “সব প্রশংসা আল্লাহর, যাঁর অনুগ্রহে ভালো কাজ সম্পন্ন হয়।” আর অপছন্দের কিছু দেখলে বলতেন: “সব অবস্থায় প্রশংসা আল্লাহর।”",
    ],
    arabic:
      "عَنْ عَائِشَةَ، قَالَتْ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا رَأَى مَا يُحِبُّ قَالَ: «الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ». وَإِذَا رَأَى مَا يَكْرَهُ قَالَ: «الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ».",
  },
  {
    id: 900202,
    ref: "abudawud:2810",
    topics: [215, 486],
    level: "s",
    grade: ["Authentic (graded by al-Albani)", "সহিহ (আলবানির মতে)"],
    by: ["Narrated by Abu Dawud 2810", "আবু দাউদ ২৮১০ বর্ণনা করেছেন"],
    title: [
      "What to say when slaughtering the sacrifice",
      "কুরবানির সময় যা বলবেন",
    ],
    text: [
      "Jabir ibn Abdullah reported: I was with the Messenger of Allah ﷺ at the prayer ground on Eid al-Adha. When he finished his sermon he came down from his pulpit. A ram was brought to him, and the Messenger of Allah ﷺ slaughtered it with his own hand and said: “In the name of Allah, and Allah is the Greatest. This is from me and from those of my people who have not sacrificed.”",
      "জাবির ইবনে আবদুল্লাহ (রা.) বলেন: আমি রাসুলুল্লাহ ﷺ-এর সাথে ঈদুল আযহায় ঈদগাহে ছিলাম। খুতবা শেষে তিনি মিম্বর থেকে নামলেন। একটি ভেড়া আনা হলো, রাসুলুল্লাহ ﷺ নিজ হাতে তা জবাই করলেন এবং বললেন: “আল্লাহর নামে, আল্লাহ সবচেয়ে মহান। এটি আমার পক্ষ থেকে এবং আমার উম্মতের যারা কুরবানি করেনি তাদের পক্ষ থেকে।”",
    ],
    arabic:
      "عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ، قَالَ شَهِدْتُ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم الأَضْحَى بِالْمُصَلَّى فَلَمَّا قَضَى خُطْبَتَهُ نَزَلَ مِنْ مِنْبَرِهِ وَأُتِيَ بِكَبْشٍ فَذَبَحَهُ رَسُولُ اللَّهِ صلى الله عليه وسلم بِيَدِهِ وَقَالَ: «بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ هَذَا عَنِّي وَعَمَّنْ لَمْ يُضَحِّ مِنْ أُمَّتِي».",
  },
  {
    id: 900203,
    ref: "bukhari:6361",
    topics: [313, 283],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6361", "বুখারী ৬৩৬১ বর্ণনা করেছেন"],
    title: ["If you spoke badly to someone", "কাউকে মন্দ কথা বলে ফেললে"],
    text: [
      "Abu Hurayrah reported that he heard the Prophet ﷺ say: “O Allah, if I have spoken harshly to any believer, make it a means of drawing him near to You on the Day of Resurrection.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, তিনি নবী ﷺ-কে বলতে শুনেছেন: “হে আল্লাহ, আমি কোনো মুমিনকে মন্দ কথা বলে থাকলে কিয়ামতের দিন তা তার জন্য আপনার নৈকট্যের উপায় করে দিন।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه أَنَّهُ سَمِعَ النَّبِيَّ صلى الله عليه وسلم يَقُولُ: «اللَّهُمَّ فَأَيُّمَا مُؤْمِنٍ سَبَبْتُهُ فَاجْعَلْ ذَلِكَ لَهُ قُرْبَةً إِلَيْكَ يَوْمَ الْقِيَامَةِ».",
  },
  {
    id: 900204,
    ref: "bukhari:1120",
    topics: [484, 465, 313],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 1120", "বুখারী ১১২০ বর্ণনা করেছেন"],
    title: ["The opening dua of tahajjud", "তাহাজ্জুদের শুরুর দোয়া"],
    text: [
      "Ibn Abbas reported that when the Prophet ﷺ rose at night for tahajjud he would say: “O Allah, praise is Yours. You uphold the heavens and the earth and all within them. Praise is Yours; to You belongs the kingdom of the heavens and the earth and all within them. Praise is Yours; You are the light of the heavens and the earth. Praise is Yours; You are the Truth, Your promise is true, meeting You is true, Your word is true, Paradise is true, the Fire is true, the prophets are true, Muhammad ﷺ is true and the Hour is true. O Allah, to You I have submitted, in You I believe, on You I rely, to You I turn, with Your help I argue and to You I bring my case. Forgive me what I have done before and what I will do, what I hid and what I showed. You bring forward and You put back. There is no god but You”, or “no god other than You.”",
      "ইবনে আব্বাস (রা.) বলেন, নবী ﷺ রাতে তাহাজ্জুদে দাঁড়ালে বলতেন: “হে আল্লাহ, সব প্রশংসা আপনার। আপনি আসমান, জমিন ও তার মধ্যে যা আছে সবকিছুর রক্ষক। সব প্রশংসা আপনার; আসমান, জমিন ও তার মধ্যে যা আছে সবকিছুর রাজত্ব আপনার। সব প্রশংসা আপনার; আপনি আসমান ও জমিনের নূর। সব প্রশংসা আপনার; আপনি সত্য, আপনার ওয়াদা সত্য, আপনার সাক্ষাৎ সত্য, আপনার কথা সত্য, জান্নাত সত্য, জাহান্নাম সত্য, নবীগণ সত্য, মুহাম্মদ ﷺ সত্য এবং কিয়ামত সত্য। হে আল্লাহ, আপনার কাছেই আত্মসমর্পণ করেছি, আপনার উপর ঈমান এনেছি, আপনার উপর ভরসা করেছি, আপনার দিকে ফিরেছি, আপনার সাহায্যেই তর্ক করি এবং আপনার কাছেই বিচার চাই। আমার আগের ও পরের, গোপন ও প্রকাশ্য সব গুনাহ ক্ষমা করুন। আপনিই এগিয়ে দেন, আপনিই পিছিয়ে দেন। আপনি ছাড়া কোনো উপাস্য নেই”, অথবা “আপনি ব্যতীত কোনো উপাস্য নেই।”",
    ],
    arabic:
      "سَمِعَ ابْنَ عَبَّاسٍ رضي الله عنهما قَالَ كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا قَامَ مِنَ اللَّيْلِ يَتَهَجَّدُ قَالَ: «اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ وَلَكَ الْحَمْدُ، لَكَ مُلْكُ السَّمَوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَوَاتِ وَالأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَقَوْلُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالنَّبِيُّونَ حَقٌّ، وَمُحَمَّدٌ صلى الله عليه وسلم حَقٌّ، وَالسَّاعَةُ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ أَوْ لَا إِلَهَ غَيْرُكَ».",
  },
  {
    id: 900205,
    ref: "bukhari:6365",
    topics: [313, 307],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Bukhari 6365", "বুখারী ৬৩৬৫ বর্ণনা করেছেন"],
    title: [
      "Refuge from fear, meanness and frail old age",
      "কৃপণতা, ভীরুতা ও অসহায় বার্ধক্য থেকে আশ্রয়",
    ],
    text: [
      "Mus‘ab said: Sa‘d used to tell us to say five things, and he mentioned that the Prophet ﷺ used to tell people to say them: “O Allah, I seek refuge in You from meanness, I seek refuge in You from cowardice, I seek refuge in You from being returned to the frailest age, I seek refuge in You from the trial of this world”, meaning the trial of the Dajjal, “and I seek refuge in You from the punishment of the grave.”",
      "মুসআব বলেন: সাদ (রা.) পাঁচটি কথা বলতে বলতেন এবং উল্লেখ করতেন যে নবী ﷺ এগুলো বলতে বলতেন: “হে আল্লাহ, আমি আপনার আশ্রয় চাই কৃপণতা থেকে, আশ্রয় চাই ভীরুতা থেকে, আশ্রয় চাই চরম বার্ধক্যে ফিরিয়ে দেওয়া থেকে, আশ্রয় চাই দুনিয়ার ফিতনা থেকে”, অর্থাৎ দাজ্জালের ফিতনা, “এবং আশ্রয় চাই কবরের আজাব থেকে।”",
    ],
    arabic:
      "كَانَ سَعْدٌ يَأْمُرُ بِخَمْسٍ وَيَذْكُرُهُنَّ عَنِ النَّبِيِّ صلى الله عليه وسلم أَنَّهُ كَانَ يَأْمُرُ بِهِنَّ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا يَعْنِي فِتْنَةَ الدَّجَّالِ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ».",
  },
  {
    id: 900206,
    ref: "nasai:5502",
    topics: [313, 150],
    level: "s",
    grade: [
      "Good and authentic (graded by al-Albani)",
      "হাসান সহিহ (আলবানির মতে)",
    ],
    by: ["Narrated by An-Nasa’i 5502", "নাসাঈ ৫৫০২ বর্ণনা করেছেন"],
    title: ["Refuge from a bad neighbour", "মন্দ প্রতিবেশী থেকে আশ্রয়"],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “Seek refuge in Allah from a bad neighbour where you live, for a neighbour in the desert moves away from you.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “স্থায়ী বাসস্থানের মন্দ প্রতিবেশী থেকে আল্লাহর আশ্রয় চাও, কারণ মরুভূমির প্রতিবেশী তোমার কাছ থেকে সরে যায়।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «تَعَوَّذُوا بِاللَّهِ مِنْ جَارِ السَّوْءِ فِي دَارِ الْمُقَامِ فَإِنَّ جَارَ الْبَادِيَةِ يَتَحَوَّلُ عَنْكَ».",
  },
  {
    id: 900207,
    ref: "tirmidhi:3401",
    topics: [293, 308],
    level: "h",
    grade: ["Good (graded by al-Albani)", "হাসান (আলবানির মতে)"],
    by: ["Narrated by At-Tirmidhi 3401", "তিরমিযী ৩৪০১ বর্ণনা করেছেন"],
    title: [
      "Dust off the bed, and thank Allah on waking",
      "বিছানা ঝাড়া ও ঘুম ভাঙলে শোকর",
    ],
    text: [
      "Abu Hurayrah reported that the Messenger of Allah ﷺ said: “When one of you gets up from his bed and then returns to it, let him dust it three times with the edge of his garment, for he does not know what came onto it after him. When he lies down let him say: In Your name, my Lord, I lay down my side and by You I raise it. If You keep my soul, have mercy on it, and if You send it back, protect it as You protect Your righteous servants. And when he wakes up let him say: Praise be to Allah, who kept my body well, returned my soul to me and let me remember Him.”",
      "আবু হুরায়রা (রা.) থেকে বর্ণিত, রাসুলুল্লাহ ﷺ বলেছেন: “তোমাদের কেউ বিছানা থেকে উঠে আবার ফিরে এলে কাপড়ের কিনারা দিয়ে তা তিনবার ঝেড়ে নিক, কারণ সে জানে না তার পরে সেখানে কী এসেছে। শোয়ার সময় বলুক: হে আমার রব, আপনার নামে আমার পার্শ্ব রাখলাম এবং আপনার সাহায্যেই উঠাব। আপনি আমার প্রাণ রেখে দিলে তার উপর দয়া করুন, আর ফিরিয়ে দিলে সেভাবে রক্ষা করুন যেভাবে আপনার নেক বান্দাদের রক্ষা করেন। আর ঘুম থেকে উঠলে বলুক: সব প্রশংসা আল্লাহর, যিনি আমার শরীর সুস্থ রেখেছেন, আমার রুহ ফিরিয়ে দিয়েছেন এবং আমাকে তাঁর স্মরণ করতে দিয়েছেন।”",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، رضي اللَّهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «إِذَا قَامَ أَحَدُكُمْ عَنْ فِرَاشِهِ ثُمَّ رَجَعَ إِلَيْهِ فَلْيَنْفُضْهُ بِصَنِفَةِ إِزَارِهِ ثَلَاثَ مَرَّاتٍ فَإِنَّهُ لَا يَدْرِي مَا خَلَفَهُ عَلَيْهِ بَعْدَهُ فَإِذَا اضْطَجَعَ فَلْيَقُلْ بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ. فَإِذَا اسْتَيْقَظَ فَلْيَقُلِ الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي وَرَدَّ عَلَىَّ رُوحِي وَأَذِنَ لِي بِذِكْرِهِ».",
  },
  {
    id: 900208,
    ref: "muslim:1373a",
    topics: [308, 290],
    level: "s",
    grade: ["Authentic", "সহিহ"],
    by: ["Narrated by Muslim 1373", "মুসলিম ১৩৭৩ বর্ণনা করেছেন"],
    title: ["The first fruit of the season", "মৌসুমের প্রথম ফল"],
    text: [
      "Abu Hurayrah said: When people saw the first fruit of the season they brought it to the Prophet ﷺ. When the Messenger of Allah ﷺ took it he would say: “O Allah, bless us in our fruit, bless us in our city, bless us in our sa‘ and bless us in our mudd. O Allah, Ibrahim was Your servant, Your close friend and Your prophet, and I am Your servant and Your prophet. He prayed to You for Makkah, and I pray to You for Madinah the like of what he prayed for Makkah, and as much again with it.” Then he would call the youngest child of his and give him that fruit.",
      "আবু হুরায়রা (রা.) বলেন: মানুষ মৌসুমের প্রথম ফল দেখলে নবী ﷺ-এর কাছে নিয়ে আসত। রাসুলুল্লাহ ﷺ তা হাতে নিয়ে বলতেন: “হে আল্লাহ, আমাদের ফলে বরকত দিন, আমাদের শহরে বরকত দিন, আমাদের সা‘তে বরকত দিন এবং আমাদের মুদে বরকত দিন। হে আল্লাহ, ইবরাহিম আপনার বান্দা, আপনার বন্ধু ও আপনার নবী, আর আমি আপনার বান্দা ও নবী। তিনি আপনার কাছে মক্কার জন্য দোয়া করেছেন, আর আমি মদিনার জন্য দোয়া করছি, মক্কার জন্য তিনি যেমন করেছেন তেমন এবং তার সাথে আরও ততটা।” তারপর তিনি তাঁর সবচেয়ে ছোট শিশুকে ডেকে সেই ফল দিতেন।",
    ],
    arabic:
      "عَنْ أَبِي هُرَيْرَةَ، أَنَّهُ قَالَ كَانَ النَّاسُ إِذَا رَأَوْا أَوَّلَ الثَّمَرِ جَاءُوا بِهِ إِلَى النَّبِيِّ صلى الله عليه وسلم فَإِذَا أَخَذَهُ رَسُولُ اللَّهِ صلى الله عليه وسلم قَالَ: «اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا وَبَارِكْ لَنَا فِي مَدِينَتِنَا وَبَارِكْ لَنَا فِي صَاعِنَا وَبَارِكْ لَنَا فِي مُدِّنَا اللَّهُمَّ إِنَّ إِبْرَاهِيمَ عَبْدُكَ وَخَلِيلُكَ وَنَبِيُّكَ وَإِنِّي عَبْدُكَ وَنَبِيُّكَ وَإِنَّهُ دَعَاكَ لِمَكَّةَ وَإِنِّي أَدْعُوكَ لِلْمَدِينَةِ بِمِثْلِ مَا دَعَاكَ لِمَكَّةَ وَمِثْلِهِ مَعَهُ». قَالَ ثُمَّ يَدْعُو أَصْغَرَ وَلِيدٍ لَهُ فَيُعْطِيهِ ذَلِكَ الثَّمَرَ.",
    note: [
      "A sa‘ and a mudd are old measures for grain and dates.",
      "সা‘ ও মুদ শস্য ও খেজুর মাপার পুরোনো পরিমাপ।",
    ],
  },
];
