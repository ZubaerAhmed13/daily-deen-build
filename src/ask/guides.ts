import type { Guide } from "./types.ts";

/**
 * What to do in the moments people ask about most. Short, in this app's own
 * words; `read` names the hadiths (by number) and ayahs each guide rests on.
 */
export const GUIDES: Guide[] = [
  {
    id: "visit-grave",
    group: "grief",
    picture: "grave:dawn",
    title: ["Visiting a grave", "কবর জিয়ারত"],
    words:
      "visit grave graveyard cemetery ziyarat ziyarah tomb go to grave of my father mother parents sister brother grandmother friend kobor kabar kobor ziyarat koborsthan qabar কবর জিয়ারত কবরস্থান কবরে যাব মায়ের কবর বাবার কবর বোনের কবর",
    first: [
      [
        "Go with a calm heart: to pray for them and to remember the Hereafter.",
        "শান্ত মনে যান: তাদের জন্য দোয়া করতে ও আখিরাত স্মরণ করতে।",
      ],
      [
        "Any day is fine. Dress simply and modestly; wudu is good but not required.",
        "যেকোনো দিন যাওয়া যায়। সাধারণ ও শালীন পোশাক পরুন; ওজু ভালো, তবে শর্ত নয়।",
      ],
    ],
    do: [
      [
        "Greet the people of the graves when you enter.",
        "ঢুকে কবরবাসীদের সালাম দিন।",
      ],
      [
        "Stand by the grave and pray for that person, in Arabic or your own language.",
        "কবরের পাশে দাঁড়িয়ে তার জন্য দোয়া করুন, আরবিতে বা নিজের ভাষায়।",
      ],
      [
        "Crying quietly is allowed. The Prophet ﷺ wept at his mother’s grave.",
        "নীরবে কাঁদায় দোষ নেই। নবী ﷺ তাঁর মায়ের কবরে কেঁদেছেন।",
      ],
    ],
    avoid: [
      ["Do not sit or step on graves.", "কবরের উপর বসবেন না, পা দেবেন না।"],
      [
        "Do not ask the dead for help. Ask only Allah.",
        "মৃতের কাছে সাহায্য চাইবেন না। শুধু আল্লাহর কাছে চান।",
      ],
      ["No wailing or tearing clothes.", "বিলাপ বা কাপড় ছেঁড়া নয়।"],
    ],
    after: [
      [
        "Give charity in their name and keep praying for them at home.",
        "তাদের নামে দান করুন এবং ঘরেও দোয়া চালিয়ে যান।",
      ],
    ],
    note: [
      [
        "Scholars differ about women visiting often and about reciting Qur’an at the grave. Follow the scholars you trust.",
        "নারীদের ঘন ঘন যাওয়া ও কবরে কুরআন পড়া নিয়ে আলেমদের মতভেদ আছে। আপনার নির্ভরযোগ্য আলেমকে অনুসরণ করুন।",
      ],
    ],
    say: [
      "visiting-graves",
      "all-the-graves",
      "one-person-who-died",
      "q:parents",
    ],
    read: [900103, 900104, 900105, 900057],
    next: ["help-the-dead", "grieving", "cannot-visit-grave"],
  },
  {
    id: "cannot-visit-grave",
    group: "grief",
    picture: "grave:night",
    title: ["Living far from the grave", "কবর থেকে দূরে থাকলে"],
    words:
      "far away abroad cannot visit grave another country pray from home for dead dure theke dua bidesh kobor dekhte parina দূরে থেকে দোয়া বিদেশ কবরে যেতে পারি না",
    first: [
      [
        "Your dua reaches them from anywhere. You do not need to be at the grave.",
        "আপনার দোয়া যেকোনো জায়গা থেকে পৌঁছায়। কবরের কাছে থাকা জরুরি নয়।",
      ],
    ],
    do: [
      [
        "Pray for them after your prayers, above all in sujud and at the end of the night.",
        "সালাতের পর তাদের জন্য দোয়া করুন, বিশেষ করে সিজদায় ও শেষ রাতে।",
      ],
      [
        "Give something in charity on their behalf, however small.",
        "তাদের পক্ষ থেকে কিছু দান করুন, অল্প হলেও।",
      ],
      [
        "Stay in touch with their family and friends.",
        "তাদের পরিবার ও বন্ধুদের সাথে যোগাযোগ রাখুন।",
      ],
    ],
    say: ["one-person-who-died", "q:forgive-parents", "q:believers"],
    read: [65566, 900089, 3236, 3493],
    next: ["help-the-dead", "grieving", "visit-grave"],
  },
  {
    id: "someone-dying",
    group: "grief",
    picture: "evening",
    title: ["Someone is dying", "কেউ মৃত্যুশয্যায়"],
    words:
      "dying last moments deathbed about to die hospice end of life mara jacche mrittu shojja sakarat মারা যাচ্ছে মৃত্যুশয্যা শেষ সময় সাকারাত",
    first: [
      [
        "Stay close, speak softly and keep the room calm. Doctors and nurses can ease the pain: ask them.",
        "কাছে থাকুন, নরম স্বরে কথা বলুন, ঘর শান্ত রাখুন। ব্যথা কমাতে ডাক্তার ও নার্সের সাহায্য নিন।",
      ],
    ],
    do: [
      [
        "Say “La ilaha illallah” gently beside them so they can say it too. Do not press them.",
        "পাশে আস্তে “লা ইলাহা ইল্লাল্লাহ” বলুন, যাতে তিনিও বলতে পারেন। চাপ দেবেন না।",
      ],
      [
        "Remind them of Allah’s mercy and of the good they did.",
        "আল্লাহর দয়া ও তাঁর ভালো কাজগুলোর কথা মনে করিয়ে দিন।",
      ],
      [
        "Ask about debts, trusts and wishes while they can still tell you.",
        "বলতে পারলে ঋণ, আমানত ও শেষ ইচ্ছা জেনে নিন।",
      ],
    ],
    avoid: [
      [
        "Say only good things: the angels say Amin.",
        "শুধু ভালো কথা বলুন: ফেরেশতারা আমিন বলেন।",
      ],
    ],
    say: ["asking-cure", "after-a-death", "closing-the-eyes"],
    read: [900094, 900095, 900092],
    next: ["someone-died", "be-patient", "will"],
  },
  {
    id: "someone-died",
    group: "grief",
    picture: "grave:dusk",
    title: ["Someone has just died", "এইমাত্র কেউ মারা গেছেন"],
    words:
      "died death passed away just died my father died my mother died my husband died what to do now inna lillahi mara geche mara gelen intekal mrittu মারা গেছেন ইন্তেকাল মৃত্যু কী করব বাবা মারা গেছে মা মারা গেছে",
    first: [
      [
        "Say the words of patience below. Tears are allowed.",
        "নিচের ধৈর্যের কথাগুলো বলুন। কান্নায় দোষ নেই।",
      ],
      [
        "A doctor must confirm the death first.",
        "প্রথমে ডাক্তারকে মৃত্যু নিশ্চিত করতে হবে।",
      ],
    ],
    do: [
      [
        "Close the eyes gently and cover the body.",
        "আলতো করে চোখ বন্ধ করুন ও শরীর ঢেকে দিন।",
      ],
      [
        "Call the family, then your mosque or a Muslim funeral service. They arrange washing, shroud, prayer and burial.",
        "পরিবারকে, তারপর মসজিদ বা মুসলিম দাফন সেবাকে জানান। তারা গোসল, কাফন, জানাজা ও দাফনের ব্যবস্থা করে।",
      ],
      [
        "Bury without unneeded delay. Find out about the person’s debts and pay them first.",
        "অকারণে দেরি না করে দাফন করুন। তার ঋণের খোঁজ নিন ও আগে শোধ করুন।",
      ],
    ],
    avoid: [
      [
        "No wailing, and no quarrel about property now.",
        "বিলাপ নয়, এখন সম্পত্তি নিয়ে ঝগড়াও নয়।",
      ],
    ],
    after: [
      [
        "Let others cook for you, and accept help.",
        "অন্যদের রান্না করা খাবার ও সাহায্য গ্রহণ করুন।",
      ],
    ],
    say: [
      "calamity",
      "after-a-death",
      "closing-the-eyes",
      "one-person-who-died",
    ],
    read: [900093, 3109, 900102, 900107],
    links: ["guide/janazah"],
    next: ["funeral", "grieving", "help-the-dead"],
  },
  {
    id: "funeral",
    group: "grief",
    picture: "rows",
    title: ["Going to a funeral", "জানাজায় যাওয়া"],
    words:
      "funeral janazah janaza prayer burial how to pray janazah attend dafon jan aza namaz জানাজা জানাযার নামাজ দাফন কাফন",
    first: [
      [
        "Make wudu. The prayer is short, standing only, with four takbirs.",
        "ওজু করুন। সালাতটি ছোট, শুধু দাঁড়িয়ে, চার তাকবিরে।",
      ],
    ],
    do: [
      [
        "Follow the imam and pray sincerely for the person.",
        "ইমামকে অনুসরণ করুন এবং মৃতের জন্য আন্তরিক দোয়া করুন।",
      ],
      [
        "Go on to the burial if you can: the reward is greater.",
        "পারলে দাফন পর্যন্ত থাকুন: সওয়াব আরও বেশি।",
      ],
      [
        "After the burial stay a moment and ask Allah to forgive them and keep them firm.",
        "দাফনের পর একটু থেমে তার ক্ষমা ও দৃঢ়তার জন্য দোয়া করুন।",
      ],
    ],
    avoid: [
      ["Do not speak of the person’s faults.", "মৃতের দোষের কথা বলবেন না।"],
    ],
    say: ["for-the-deceased", "one-person-who-died", "placing-in-the-grave"],
    read: [900096, 900097, 900100, 900019],
    links: ["guide/janazah"],
    next: ["give-condolence", "visit-grave", "someone-died"],
  },
  {
    id: "give-condolence",
    group: "grief",
    picture: "care",
    title: ["Comforting a grieving family", "শোকাহত পরিবারকে সান্ত্বনা"],
    words:
      "friend whose mother father died friend lost colleague lost condolence condolences comfort family what to say to someone who lost sorry for your loss taziyah shok janano shantona সান্ত্বনা শোক জানানো তাযিয়াত কী বলব",
    first: [
      [
        "Go, call or write. Being there matters more than perfect words.",
        "যান, ফোন করুন বা লিখুন। নিখুঁত কথার চেয়ে পাশে থাকা বেশি জরুরি।",
      ],
    ],
    do: [
      [
        "Bring food for the family, and help with children, calls and papers.",
        "পরিবারের জন্য খাবার নিন; শিশু, ফোন ও কাগজপত্রে সাহায্য করুন।",
      ],
      [
        "Say something good you remember about the person.",
        "মৃতের সম্পর্কে মনে থাকা কোনো ভালো কথা বলুন।",
      ],
    ],
    avoid: [
      [
        "Do not say “do not cry”, and do not stay too long.",
        "“কেঁদো না” বলবেন না, বেশি সময়ও থাকবেন না।",
      ],
    ],
    after: [
      [
        "Call again after some weeks, when it has become quiet.",
        "কয়েক সপ্তাহ পর আবার খোঁজ নিন, যখন সবাই চুপ হয়ে যায়।",
      ],
    ],
    say: ["condolence", "q:belongs-to-allah", "one-person-who-died"],
    read: [3290, 900101, 900092],
    next: ["funeral", "grieving", "help-the-dead"],
  },
  {
    id: "grieving",
    group: "grief",
    picture: "care",
    title: ["I miss someone who died", "প্রিয়জনকে খুব মনে পড়ে"],
    words:
      "miss my mother miss my father grief grieving sad because someone died loss mourning cannot stop crying mone pore khub kosto ma ke mone pore শোক খুব মনে পড়ে কান্না থামে না প্রিয়জন হারিয়ে",
    first: [
      [
        "Your sadness is not weak faith. The Prophet ﷺ wept for those he loved.",
        "আপনার কষ্ট দুর্বল ঈমান নয়। নবী ﷺ-ও প্রিয়জনদের জন্য কেঁদেছেন।",
      ],
    ],
    do: [
      [
        "Turn the longing into dua, each time you think of them.",
        "যখনই মনে পড়ে, সেই টানকে দোয়ায় বদলে দিন।",
      ],
      [
        "Talk to someone you trust. Eat, sleep and go outside.",
        "বিশ্বস্ত কারও সাথে কথা বলুন। খান, ঘুমান, বাইরে যান।",
      ],
      [
        "Do one good deed for them each week.",
        "প্রতি সপ্তাহে তাদের জন্য একটি ভালো কাজ করুন।",
      ],
    ],
    after: [
      [
        "If it stays very heavy for long, a doctor or counsellor can help. That is not against faith.",
        "অনেক দিন খুব ভারী লাগলে ডাক্তার বা কাউন্সেলরের সাহায্য নিন। এটি ঈমানের বিরুদ্ধে নয়।",
      ],
    ],
    say: [
      "calamity",
      "q:complain-to-allah",
      "one-person-who-died",
      "ever-living",
    ],
    read: [5026, 900102, 3162, 3295],
    next: ["help-the-dead", "visit-grave", "very-sad"],
  },
  {
    id: "help-the-dead",
    group: "grief",
    picture: "charity",
    title: [
      "What can I do for someone who has died?",
      "মৃতের জন্য কী করতে পারি?",
    ],
    words:
      "!dead dead father dead mother deceased baba ma do for dead parents after death sadaqah jariyah charity on behalf of dead reward reach isal e sawab isale sawab mrito babar jonno ki korbo মৃতের জন্য কী করব ইসালে সওয়াব সদকায়ে জারিয়া মা বাবার জন্য",
    first: [
      [
        "They can still gain: through your dua, lasting charity and the knowledge they left.",
        "তারা এখনো উপকার পায়: আপনার দোয়া, চলমান সদকা ও রেখে যাওয়া জ্ঞান থেকে।",
      ],
    ],
    do: [
      [
        "Pay their debts first: to people, and Zakat or Hajj they still owed.",
        "আগে তাদের ঋণ শোধ করুন: মানুষের, আর বাকি থাকা যাকাত বা হজের।",
      ],
      [
        "Give charity in their name. A well, a tree, a Qur’an or a school book goes on giving.",
        "তাদের নামে দান করুন। কূপ, গাছ, কুরআন বা বই চলতে থাকা সদকা।",
      ],
      [
        "Perform Umrah or Hajj for them, once you have done your own.",
        "নিজেরটা আদায় হলে তাদের পক্ষ থেকে উমরাহ বা হজ করুন।",
      ],
      [
        "Keep ties with their relatives and friends.",
        "তাদের আত্মীয় ও বন্ধুদের সাথে সম্পর্ক রাখুন।",
      ],
    ],
    avoid: [
      [
        "Avoid costly gatherings that burden the family.",
        "পরিবারের উপর বোঝা হয় এমন ব্যয়বহুল আয়োজন এড়িয়ে চলুন।",
      ],
    ],
    note: [
      [
        "Scholars differ about giving the reward of Qur’an recitation. Dua and charity are agreed on.",
        "কুরআন তিলাওয়াতের সওয়াব পৌঁছানো নিয়ে মতভেদ আছে। দোয়া ও দানে সবাই একমত।",
      ],
    ],
    say: ["one-person-who-died", "q:parents", "q:forgive-parents"],
    read: [65566, 900089, 900090, 900091, 3493],
    next: ["visit-grave", "cannot-visit-grave", "give-charity"],
  },
  {
    id: "after-death-customs",
    group: "grief",
    picture: "calendar",
    title: [
      "Third day, fortieth day and anniversaries",
      "তিন দিন, চল্লিশা ও মৃত্যুবার্ষিকী",
    ],
    words:
      "fortieth day 40 days chollisha kulkhani third day death anniversary milad mrittu barshiki চল্লিশা কুলখানি মৃত্যুবার্ষিকী তিন দিনের দিন মিলাদ",
    first: [
      [
        "The Prophet ﷺ set no special day for the dead. Pray for them on any day.",
        "নবী ﷺ মৃতের জন্য কোনো বিশেষ দিন ঠিক করেননি। যেকোনো দিন দোয়া করুন।",
      ],
    ],
    do: [
      [
        "Use the money to feed the poor or to pay the person’s debts.",
        "টাকাটা গরিবদের খাওয়াতে বা মৃতের ঋণ শোধে ব্যয় করুন।",
      ],
      [
        "Relatives and neighbours should cook for the family, not the other way round.",
        "আত্মীয় ও প্রতিবেশীরা শোকাহত পরিবারের জন্য রান্না করবেন, উল্টোটা নয়।",
      ],
    ],
    note: [
      [
        "Customs and opinions differ. Ask your imam, and keep peace in the family.",
        "রীতি ও মত ভিন্ন হয়। আপনার ইমামকে জিজ্ঞাসা করুন এবং পরিবারে শান্তি রাখুন।",
      ],
    ],
    say: ["one-person-who-died", "q:believers"],
    read: [900101, 65566],
    next: ["help-the-dead", "visit-grave", "family-conflict"],
    help: "imam",
  },
  {
    id: "child-died",
    group: "grief",
    picture: "gate",
    title: ["A child has died, or a miscarriage", "সন্তান হারানো বা গর্ভপাত"],
    words:
      "miscarriage lost my baby stillbirth child died baby died pregnancy loss baccha mara geche gorbhopat bacha nosto সন্তান মারা গেছে গর্ভপাত মৃত সন্তান বাচ্চা নষ্ট",
    first: [
      [
        "This is one of the hardest losses. Nothing you feel is wrong, and it is not your fault.",
        "এটি সবচেয়ে কঠিন কষ্টগুলোর একটি। আপনার অনুভূতিতে ভুল নেই, এটি আপনার দোষ নয়।",
      ],
      [
        "A mother should see a doctor or midwife, also for heavy bleeding, fever or strong pain.",
        "মায়ের ডাক্তার বা ধাত্রী দেখানো উচিত, বিশেষ করে বেশি রক্তপাত, জ্বর বা তীব্র ব্যথায়।",
      ],
    ],
    do: [
      [
        "Hold on to the promise: such a child waits for its parents at the gate of Paradise.",
        "প্রতিশ্রুতি আঁকড়ে ধরুন: এমন শিশু জান্নাতের দরজায় মা-বাবার অপেক্ষায় থাকে।",
      ],
      [
        "Ask your mosque early about washing, naming, prayer and burial. It depends on how far the pregnancy was.",
        "গোসল, নাম, জানাজা ও দাফন নিয়ে দ্রুত মসজিদে জিজ্ঞাসা করুন। এটি গর্ভের বয়সের উপর নির্ভর করে।",
      ],
      [
        "Grieve together. Fathers grieve too.",
        "একসাথে শোক করুন। বাবাও কষ্ট পান।",
      ],
    ],
    avoid: [
      [
        "Do not listen to anyone who blames you.",
        "কেউ দোষ দিলে তার কথা শুনবেন না।",
      ],
    ],
    say: ["calamity", "q:belongs-to-allah", "ever-living"],
    read: [900109, 900110, 3162],
    next: ["grieving", "very-sad", "want-children"],
    help: "imam",
  },
  {
    id: "widow-iddah",
    group: "grief",
    picture: "home:dusk",
    title: ["After a husband dies", "স্বামী মারা গেলে"],
    words:
      "iddah widow husband died waiting period mourning four months ten days bidhoba iddot swami mara geche ইদ্দত বিধবা স্বামী মারা গেছেন চার মাস দশ দিন",
    first: [
      [
        "The waiting period (iddah) is four months and ten days; for a pregnant woman, until the birth.",
        "ইদ্দত চার মাস দশ দিন; গর্ভবতী হলে সন্তান জন্ম পর্যন্ত।",
      ],
    ],
    do: [
      [
        "In this time she lives at home, goes out for what she needs, and does not remarry or adorn herself.",
        "এ সময় তিনি ঘরে থাকেন, প্রয়োজনে বের হন, বিয়ে বা সাজগোজ করেন না।",
      ],
      [
        "She has a fixed share of the inheritance. Nobody may keep it from her.",
        "উত্তরাধিকারে তাঁর নির্দিষ্ট অংশ আছে। কেউ তা আটকে রাখতে পারে না।",
      ],
      [
        "Family and neighbours: visit, help with papers and money.",
        "পরিবার ও প্রতিবেশীরা: খোঁজ নিন, কাগজপত্র ও টাকায় সাহায্য করুন।",
      ],
    ],
    say: ["calamity", "after-a-death", "allah-is-enough"],
    read: [6091, 6086, 3135, "2:234"],
    next: ["grieving", "inheritance", "lonely"],
    help: "imam",
  },
  {
    id: "inheritance",
    group: "grief",
    picture: "scales",
    title: ["Dividing an inheritance", "উত্তরাধিকার ভাগ করা"],
    words:
      "inheritance divide property after death shares of daughters sons brothers mirath warisi sompotti bhag uttoradhikar উত্তরাধিকার সম্পত্তি ভাগ ওয়ারিশ মিরাস",
    first: [
      [
        "The order is: burial, debts, the will (up to a third), then the shares.",
        "ক্রম হলো: দাফন, ঋণ, অসিয়ত (এক-তৃতীয়াংশ পর্যন্ত), তারপর ভাগ।",
      ],
    ],
    do: [
      [
        "Write down who is alive: husband or wife, parents, sons, daughters, siblings.",
        "কারা জীবিত আছেন লিখুন: স্বামী বা স্ত্রী, মা-বাবা, ছেলে, মেয়ে, ভাইবোন।",
      ],
      [
        "Take the list to an imam or scholar. The Qur’an sets the shares, and one person can change them all.",
        "তালিকাটি ইমাম বা আলেমের কাছে নিন। কুরআন ভাগ ঠিক করেছে, একজনের কারণে সব ভাগ বদলে যেতে পারে।",
      ],
      [
        "Check the law of your country too, with a notary or lawyer.",
        "নোটারি বা আইনজীবীর সাথে দেশের আইনও দেখে নিন।",
      ],
    ],
    avoid: [
      [
        "Do not leave out daughters or sisters. It is their right.",
        "মেয়ে বা বোনকে বাদ দেবেন না। এটি তাদের অধিকার।",
      ],
    ],
    read: [5887, "4:11", "4:12", 900107],
    next: ["will", "family-conflict", "debt"],
    help: "imam",
  },
  {
    id: "will",
    group: "grief",
    picture: "writing",
    title: ["Writing my will", "অসিয়ত লেখা"],
    words:
      "will testament wasiyyah write my will bequest osiyot অসিয়ত উইল লিখব",
    first: [
      [
        "A Muslim who has something to leave should not put this off.",
        "যার রেখে যাওয়ার মতো কিছু আছে, তার দেরি করা উচিত নয়।",
      ],
    ],
    do: [
      [
        "List your debts, what others owe you, and things people trusted you with.",
        "আপনার ঋণ, পাওনা ও আমানতের তালিকা করুন।",
      ],
      [
        "You may give up to one third to charity or to people who do not inherit.",
        "এক-তৃতীয়াংশ পর্যন্ত দান বা যারা উত্তরাধিকারী নন তাদের দিতে পারেন।",
      ],
      [
        "Write that you wish an Islamic burial, and who should be called.",
        "ইসলামি দাফন চান এবং কাকে জানাতে হবে, লিখে রাখুন।",
      ],
      [
        "Make it valid under the law where you live.",
        "আপনি যেখানে থাকেন সেখানকার আইনে তা বৈধ করুন।",
      ],
    ],
    read: [5831, 900089, "2:180"],
    next: ["inheritance", "debt", "someone-dying"],
    help: "law",
  },
  {
    id: "non-muslim-died",
    group: "grief",
    picture: "care",
    title: [
      "A relative who was not Muslim has died",
      "অমুসলিম আত্মীয় মারা গেছেন",
    ],
    words:
      "non muslim parent died christian grandmother funeral church attend non muslim funeral omuslim attiyo mara geche অমুসলিম আত্মীয় মারা গেছেন গির্জা",
    first: [
      [
        "You may grieve, comfort the family and help with the burial.",
        "আপনি শোক করতে পারেন, পরিবারকে সান্ত্বনা দিতে ও দাফনে সাহায্য করতে পারেন।",
      ],
    ],
    do: [
      [
        "The Prophet ﷺ stood up for the funeral of a Jew and said: “Is it not a soul?”",
        "নবী ﷺ এক ইহুদির লাশের জন্য দাঁড়িয়েছিলেন এবং বলেছিলেন: “সে কি একটি প্রাণ নয়?”",
      ],
      ["Be kind and speak well of them.", "সদয় হোন, তার ভালো কথা বলুন।"],
    ],
    avoid: [
      [
        "Do not join in the prayers of another religion.",
        "অন্য ধর্মের উপাসনায় অংশ নেবেন না।",
      ],
    ],
    note: [
      [
        "Ask an imam about praying for them and about attending the service.",
        "তার জন্য দোয়া ও অনুষ্ঠানে যাওয়া নিয়ে ইমামকে জিজ্ঞাসা করুন।",
      ],
    ],
    say: ["calamity", "bad-news"],
    read: [900111, 900125],
    next: ["grieving", "parents-not-muslim", "give-condolence"],
    help: "imam",
  },
  {
    id: "i-am-ill",
    group: "health",
    picture: "sick",
    title: ["I am ill", "আমি অসুস্থ"],
    words:
      "i am sick ill fever pain disease cancer diagnosis hospital osustho ami osustho jor rog অসুস্থ আমি জ্বর রোগ হাসপাতাল ক্যান্সার",
    first: [
      [
        "See a doctor and take your medicine: the Prophet ﷺ told us to seek treatment.",
        "ডাক্তার দেখান ও ওষুধ খান: নবী ﷺ চিকিৎসা নিতে বলেছেন।",
      ],
    ],
    do: [
      [
        "Recite Al-Fatihah and the last three surahs, blow into your hands and wipe over your body.",
        "সূরা ফাতিহা ও শেষ তিন সূরা পড়ে হাতে ফুঁ দিয়ে শরীরে মুছুন।",
      ],
      [
        "Pray as you can: standing, sitting or lying down.",
        "যেভাবে পারেন সালাত পড়ুন: দাঁড়িয়ে, বসে বা শুয়ে।",
      ],
      [
        "Every pain wipes away sins, and the good you used to do is still written for you.",
        "প্রতিটি কষ্ট গুনাহ মুছে দেয়, আর সুস্থ অবস্থার নেক আমল লেখা হতে থাকে।",
      ],
    ],
    avoid: [
      [
        "Do not stop a treatment without asking your doctor.",
        "ডাক্তারকে না জিজ্ঞাসা করে চিকিৎসা বন্ধ করবেন না।",
      ],
    ],
    say: ["body-pain", "q:healing", "asking-cure", "jibril-ruqyah"],
    read: [900116, 3701, 3553, 900118],
    links: ["guide/ill"],
    next: ["pray-when-ill", "cannot-fast", "operation"],
  },
  {
    id: "someone-ill",
    group: "health",
    picture: "sick",
    title: ["Someone I love is ill", "প্রিয়জন অসুস্থ"],
    words:
      "visit sick visiting ill someone is ill my mother is sick father in hospital friend is sick ma osustho rogi dekhte jawa অসুস্থকে দেখতে যাওয়া মা অসুস্থ বাবা হাসপাতালে রোগী",
    first: [
      [
        "Ask when a visit suits. Keep it short and hopeful.",
        "কখন গেলে সুবিধা হয় জেনে নিন। অল্প সময় থাকুন, আশা দিন।",
      ],
    ],
    do: [
      [
        "Sit close, ask how they are and pray for them seven times with the second dua.",
        "কাছে বসুন, খোঁজ নিন এবং দ্বিতীয় দোয়াটি সাতবার পড়ুন।",
      ],
      [
        "Ask what helps: food, a lift, someone to talk to.",
        "কী লাগবে জিজ্ঞাসা করুন: খাবার, যাতায়াত, কথা বলার মানুষ।",
      ],
    ],
    avoid: [
      [
        "Do not give medical advice or frightening stories.",
        "চিকিৎসার পরামর্শ বা ভয়ের গল্প নয়।",
      ],
    ],
    after: [
      [
        "Send a message later. Your dua from far away also helps.",
        "পরে খোঁজ নিন। দূর থেকে আপনার দোয়াও কাজে আসে।",
      ],
    ],
    say: ["visiting-sick", "asking-cure", "healing-loved-one", "jibril-ruqyah"],
    read: [900117, 6009, 6103, 900092],
    next: ["i-am-ill", "someone-dying", "care-for-parents"],
  },
  {
    id: "operation",
    group: "health",
    picture: "protection",
    title: ["An operation is coming", "সামনে অপারেশন"],
    words:
      "operation surgery anaesthetic before surgery operashon অপারেশন সার্জারি অস্ত্রোপচার",
    first: [
      [
        "Follow the hospital’s rules on eating, medicine and washing.",
        "খাওয়া, ওষুধ ও পরিষ্কার নিয়ে হাসপাতালের নিয়ম মানুন।",
      ],
    ],
    do: [
      [
        "Pray two rak‘ahs, ask forgiveness and leave it to Allah.",
        "দুই রাকাত সালাত পড়ুন, ক্ষমা চান এবং আল্লাহর উপর ছেড়ে দিন।",
      ],
      [
        "If you will be under anaesthetic at a prayer time, pray at the start of its time. Make up what you miss when you wake.",
        "সালাতের সময় অজ্ঞান থাকলে ওয়াক্তের শুরুতে পড়ে নিন। যা ছুটে যায় জ্ঞান ফিরলে কাজা করুন।",
      ],
      [
        "Tell someone about your debts and wishes. It calms the heart.",
        "কাউকে আপনার ঋণ ও ইচ্ছার কথা জানিয়ে রাখুন। মন হালকা হয়।",
      ],
    ],
    say: ["allah-is-enough", "body-pain", "treasure-of-paradise", "q:entrust"],
    read: [900151, 900115, 65088],
    links: ["guide/ill"],
    next: ["i-am-ill", "worried", "pray-when-ill"],
  },
  {
    id: "pray-when-ill",
    group: "health",
    picture: "prayer",
    title: ["How do I pray when I am ill?", "অসুস্থ অবস্থায় সালাত"],
    words:
      "pray sitting pray in bed cannot stand wheelchair pray while sick no wudu catheter bose namaz shuye namaz বসে নামাজ শুয়ে নামাজ অসুস্থ নামাজ দাঁড়াতে পারি না",
    first: [
      [
        "The prayer stays, but it becomes easier. Do what you can.",
        "সালাত বাদ যায় না, তবে সহজ হয়ে যায়। যা পারেন করুন।",
      ],
    ],
    do: [
      [
        "Stand if you can. If not, sit. If not, lie on your side and nod for ruku and sujud.",
        "পারলে দাঁড়ান, না হলে বসুন, তাও না হলে কাত হয়ে শুয়ে মাথার ইশারায় রুকু-সিজদা করুন।",
      ],
      [
        "If water harms you, make tayammum.",
        "পানি ক্ষতি করলে তায়াম্মুম করুন।",
      ],
      [
        "If each prayer is hard, many scholars allow joining Dhuhr with Asr and Maghrib with Isha.",
        "প্রতি ওয়াক্ত কঠিন হলে অনেক আলেম যোহর-আসর ও মাগরিব-ইশা একত্র করার অনুমতি দেন।",
      ],
    ],
    read: [10951, "2:286"],
    links: ["guide/ill", "guide/tayammum"],
    next: ["i-am-ill", "missed-prayer", "no-water"],
  },
  {
    id: "cannot-fast",
    group: "health",
    picture: "iftar",
    title: ["I cannot fast", "রোজা রাখতে পারছি না"],
    words:
      "cannot fast sick ramadan diabetes medicine pregnant breastfeeding fasting old age fidya roja rakhte pari na রোজা রাখতে পারি না ডায়াবেটিস ফিদিয়া গর্ভবতী রোজা",
    first: [
      [
        "Allah gave the ill and travellers leave not to fast. Ask your doctor before you fast with an illness or medicine.",
        "আল্লাহ অসুস্থ ও মুসাফিরকে রোজা না রাখার সুযোগ দিয়েছেন। অসুস্থ বা ওষুধ চললে আগে ডাক্তারকে জিজ্ঞাসা করুন।",
      ],
    ],
    do: [
      [
        "If you will get well: make up the days later, one for one.",
        "সুস্থ হওয়ার আশা থাকলে: পরে দিনে দিনে কাজা করুন।",
      ],
      [
        "If you never can: feed one poor person for each day (fidyah).",
        "কখনোই না পারলে: প্রতিদিনের বদলে একজন গরিবকে খাওয়ান (ফিদিয়া)।",
      ],
      [
        "You still share Ramadan: with Qur’an, dua, charity and iftar for others.",
        "তবু রমজানে আপনার অংশ আছে: কুরআন, দোয়া, দান ও অন্যকে ইফতার করানো।",
      ],
    ],
    avoid: [
      [
        "Do not put your health in danger.",
        "নিজের স্বাস্থ্য ঝুঁকিতে ফেলবেন না।",
      ],
    ],
    note: [
      [
        "For pregnant and breastfeeding women scholars differ between making up and fidyah.",
        "গর্ভবতী ও স্তন্যদানকারী মায়ের কাজা না ফিদিয়া, এ নিয়ে মতভেদ আছে।",
      ],
    ],
    read: ["2:184", "2:185", 6271],
    next: ["missed-fasts", "i-am-ill", "ramadan-soon"],
    help: "doctor",
  },
  {
    id: "evil-eye",
    group: "health",
    picture: "protection",
    title: ["Evil eye, jinn or black magic", "বদনজর, জিন বা জাদু"],
    words:
      "evil eye nazar bad eye jinn possessed black magic sihr ruqyah curse bod nojor jadu tona ruqya jin বদনজর নজর লাগা জিন জাদু টোনা রুকইয়া তাবিজ",
    first: [
      [
        "The evil eye is real, but Allah’s protection is stronger. Many troubles have ordinary causes: see a doctor too.",
        "বদনজর সত্য, কিন্তু আল্লাহর সুরক্ষা আরও শক্তিশালী। অনেক সমস্যার সাধারণ কারণ থাকে: ডাক্তারও দেখান।",
      ],
    ],
    do: [
      [
        "Recite Al-Fatihah, Ayat al-Kursi and the last three surahs, morning and evening, over yourself.",
        "সকাল-সন্ধ্যা সূরা ফাতিহা, আয়াতুল কুরসি ও শেষ তিন সূরা নিজের উপর পড়ুন।",
      ],
      [
        "You can do ruqyah yourself. You need no special person.",
        "রুকইয়া নিজেই করতে পারেন। বিশেষ কাউকে লাগে না।",
      ],
      [
        "When you like something in someone, say “May Allah bless it”.",
        "কারও কিছু ভালো লাগলে বলুন “আল্লাহ বরকত দিন”।",
      ],
    ],
    avoid: [
      [
        "No fortune tellers, no amulets, nobody who takes much money or asks for secret acts.",
        "গণক নয়, তাবিজ নয়, যে অনেক টাকা নেয় বা গোপন কাজ চায় তার কাছে নয়।",
      ],
    ],
    say: [
      "q:falaq",
      "q:nas",
      "nothing-harms",
      "jibril-ruqyah",
      "protect-children",
    ],
    read: [900120, 900121, 900123, 900119],
    links: ["adhkar"],
    next: ["fortune-teller", "nightmares", "worried"],
  },
  {
    id: "giving-birth",
    group: "health",
    picture: "child",
    title: ["Pregnant, or about to give birth", "গর্ভবতী বা প্রসবের সময়"],
    words:
      "pregnant pregnancy giving birth labour delivery expecting baby gorbhoboti prosob গর্ভবতী প্রসব সন্তান হবে ডেলিভারি",
    first: [
      [
        "Follow your midwife and doctor. There is no special surah that must be read.",
        "ধাত্রী ও ডাক্তারের কথা মানুন। বাধ্যতামূলক কোনো বিশেষ সূরা নেই।",
      ],
    ],
    do: [
      [
        "Pray for a healthy, righteous child in your own words.",
        "নিজের ভাষায় সুস্থ ও নেক সন্তানের জন্য দোয়া করুন।",
      ],
      [
        "After the birth, prayer and fasting pause while bleeding lasts. The prayers are not made up, the fasts are.",
        "জন্মের পর রক্ত থাকা পর্যন্ত সালাত ও রোজা বন্ধ। সালাতের কাজা নেই, রোজার আছে।",
      ],
      [
        "Fathers: be there, help, and thank her.",
        "বাবারা: পাশে থাকুন, সাহায্য করুন, তাঁকে ধন্যবাদ দিন।",
      ],
    ],
    say: [
      "q:righteous-child",
      "q:offspring",
      "distress",
      "q:distress",
      "allah-is-enough",
    ],
    read: ["31:14", "3:38", 900026],
    next: ["newborn", "cannot-fast", "worried"],
  },
  {
    id: "want-children",
    group: "health",
    picture: "child",
    title: ["We are waiting for a child", "সন্তানের অপেক্ষায়"],
    words:
      "cannot have children infertility no baby trying for baby childless bacha hocche na sontan hocche na নিঃসন্তান সন্তান হচ্ছে না বাচ্চা হয় না",
    first: [
      [
        "Zakariyya, peace be upon him, prayed for a child into old age. You are not forgotten.",
        "জাকারিয়া (আ.) বৃদ্ধ বয়স পর্যন্ত সন্তানের দোয়া করেছেন। আল্লাহ আপনাকে ভোলেননি।",
      ],
    ],
    do: [
      [
        "Pray often, ask forgiveness often, and see a doctor together: both husband and wife.",
        "বেশি দোয়া ও ইস্তিগফার করুন এবং স্বামী-স্ত্রী দুজনেই ডাক্তার দেখান।",
      ],
      [
        "Be gentle with each other. It is nobody’s fault.",
        "একে অপরের প্রতি নরম থাকুন। এটি কারও দোষ নয়।",
      ],
      [
        "Before a treatment, ask an imam which kinds are allowed.",
        "চিকিৎসার আগে ইমামকে জিজ্ঞাসা করুন কোন পদ্ধতি বৈধ।",
      ],
    ],
    say: ["q:not-alone", "q:offspring", "q:family"],
    read: ["42:49", "71:10", 900116],
    next: ["worried", "dua-not-answered", "child-died"],
    help: "imam",
  },
  {
    id: "care-for-parents",
    group: "health",
    picture: "parents",
    title: ["Caring for old parents", "বৃদ্ধ মা-বাবার সেবা"],
    words:
      "old parents elderly mother father care nursing home tired of caring dementia briddho ma baba seba বৃদ্ধ মা বাবা সেবা যত্ন বৃদ্ধাশ্রম",
    first: [
      [
        "The Qur’an says: do not say even “uff” to them. Caring for them is a way to Paradise.",
        "কুরআন বলে: তাদের “উফ” পর্যন্ত বোলো না। তাদের সেবা জান্নাতের পথ।",
      ],
    ],
    do: [
      [
        "Share the work with brothers and sisters, and take professional help when you need it.",
        "ভাইবোনদের সাথে কাজ ভাগ করুন, দরকারে পেশাদার সাহায্য নিন।",
      ],
      [
        "Sit with them, listen, let them decide what they still can.",
        "তাদের পাশে বসুন, শুনুন, যা পারেন তা নিজে ঠিক করতে দিন।",
      ],
      [
        "Rest yourself. Your body has a right over you too.",
        "নিজেও বিশ্রাম নিন। আপনার শরীরেরও হক আছে।",
      ],
    ],
    say: ["q:parents", "q:forgive-parents", "q:gratitude-family"],
    read: ["17:23", 3718, 900127, 900162],
    next: ["parents-angry", "someone-ill", "be-patient"],
  },
  {
    id: "very-sad",
    group: "heart",
    picture: "dua:night",
    title: ["I feel very sad", "খুব মন খারাপ"],
    words:
      "sad depressed depression crying unhappy broken heart empty mon kharap khub kosto koshto dukkho hotasha মন খারাপ দুঃখ হতাশা কষ্ট বিষণ্ণ কান্না",
    first: [
      [
        "Prophets were sad too. Ya‘qub, peace be upon him, wept for years, and Allah praised his patience.",
        "নবীরাও কষ্ট পেয়েছেন। ইয়াকুব (আ.) বহু বছর কেঁদেছেন, আর আল্লাহ তাঁর ধৈর্যের প্রশংসা করেছেন।",
      ],
    ],
    do: [
      [
        "Tell Allah exactly how you feel, in your own words, in sujud.",
        "সিজদায় নিজের ভাষায় আল্লাহকে মনের কথা খুলে বলুন।",
      ],
      [
        "Do one small thing now: wudu, a walk, a call to a friend.",
        "এখন একটি ছোট কাজ করুন: ওজু, একটু হাঁটা, বন্ধুকে ফোন।",
      ],
      [
        "Read a little Qur’an, for example surah Ad-Duha (93).",
        "একটু কুরআন পড়ুন, যেমন সূরা আদ-দুহা (৯৩)।",
      ],
    ],
    after: [
      [
        "If it lasts longer than two weeks, or you cannot eat, sleep or work, see a doctor. It is an illness like others and can be treated.",
        "দুই সপ্তাহের বেশি থাকলে বা খাওয়া, ঘুম, কাজ বন্ধ হলে ডাক্তার দেখান। এটিও অন্য রোগের মতো, চিকিৎসা আছে।",
      ],
    ],
    say: [
      "anxiety-relief",
      "q:complain-to-allah",
      "q:distress",
      "never-leave-me",
    ],
    read: [3701, 3298, "12:86", "94:5"],
    next: ["worried", "hopeless", "lonely"],
  },
  {
    id: "hopeless",
    group: "heart",
    picture: "light",
    title: ["I cannot go on", "আর পারছি না"],
    words:
      "suicide kill myself want to die end my life no hope hopeless give up cannot go on self harm hurt myself more jete chai attohotta bachte chai na atmohotta মরে যেতে চাই আত্মহত্যা বাঁচতে চাই না আর পারছি না আশা নেই",
    first: [
      [
        "Please do not stay alone with this now. Tell someone: a person near you, or one of the lines below.",
        "এখন একা থাকবেন না। কাউকে বলুন: কাছের কেউ, অথবা নিচের কোনো নম্বরে।",
      ],
    ],
    do: [
      [
        "If you could hurt yourself now, call the emergency number and move away from anything dangerous.",
        "এখনই নিজের ক্ষতি করে ফেলতে পারেন মনে হলে জরুরি নম্বরে ফোন করুন এবং বিপজ্জনক কিছু থেকে দূরে যান।",
      ],
      [
        "This feeling can pass, even if it does not feel so now. Get through the next hour, then the next.",
        "এই অনুভূতি কেটে যেতে পারে, এখন তা মনে না হলেও। শুধু পরের এক ঘণ্টা পার করুন, তারপর আরেক ঘণ্টা।",
      ],
      [
        "Allah says: do not despair of the mercy of Allah. You are not a bad Muslim for feeling this.",
        "আল্লাহ বলেন: আল্লাহর রহমত থেকে নিরাশ হয়ো না। এমন লাগলেই আপনি খারাপ মুসলিম নন।",
      ],
    ],
    after: [
      [
        "Then see a doctor or counsellor soon. Asking for help is right.",
        "এরপর দ্রুত ডাক্তার বা কাউন্সেলর দেখান। সাহায্য চাওয়া সঠিক কাজ।",
      ],
    ],
    say: ["never-leave-me", "ever-living", "q:distress"],
    read: ["39:53", "94:5"],
    next: ["very-sad", "lonely"],
    help: "crisis",
  },
  {
    id: "worried",
    group: "heart",
    picture: "dua",
    title: ["I am worried or anxious", "দুশ্চিন্তা হচ্ছে"],
    words:
      "worry worried anxiety anxious stress panic overthinking nervous tension duschinta chinta tenshon osthir দুশ্চিন্তা চিন্তা টেনশন অস্থির উদ্বেগ মানসিক চাপ",
    first: [
      [
        "Breathe out slowly a few times. Then say the first dua.",
        "কয়েকবার ধীরে শ্বাস ছাড়ুন। তারপর প্রথম দোয়াটি পড়ুন।",
      ],
    ],
    do: [
      [
        "Do what is in your hands, then leave the rest to Allah: tie the camel, then trust.",
        "আপনার হাতে যা আছে করুন, বাকিটা আল্লাহর উপর ছাড়ুন: উট বাঁধুন, তারপর ভরসা করুন।",
      ],
      [
        "Write the worry down. Can you do something today? Do it. If not, make dua and let it rest.",
        "চিন্তাটি লিখুন। আজ কিছু করা যায়? করুন। না হলে দোয়া করে রেখে দিন।",
      ],
      [
        "Keep the five prayers. They cut the day into small, calm pieces.",
        "পাঁচ সালাত ধরে রাখুন। এতে দিনটি ছোট ছোট শান্ত অংশে ভাগ হয়।",
      ],
    ],
    after: [
      [
        "If panic comes often, a doctor can help.",
        "বারবার প্যানিক হলে ডাক্তার সাহায্য করতে পারেন।",
      ],
    ],
    say: ["anxiety-relief", "distress", "allah-is-enough", "q:sufficient"],
    read: [900151, "13:28", "65:3", 4811],
    next: ["very-sad", "cannot-sleep", "big-decision"],
  },
  {
    id: "afraid",
    group: "heart",
    picture: "protection",
    title: ["I am afraid", "ভয় লাগছে"],
    words:
      "afraid fear scared frightened danger someone threatens me bhoy voy lagche ভয় লাগছে ভয় হুমকি আতঙ্ক",
    first: [
      [
        "If someone threatens you, tell people and call the police. Dua and action go together.",
        "কেউ হুমকি দিলে মানুষকে জানান ও পুলিশকে ফোন করুন। দোয়া ও পদক্ষেপ একসাথে চলে।",
      ],
    ],
    do: [
      [
        "Recite Ayat al-Kursi and the last two surahs.",
        "আয়াতুল কুরসি ও শেষ দুই সূরা পড়ুন।",
      ],
      [
        "Remember: nothing reaches you but what Allah has written.",
        "মনে রাখুন: আল্লাহ যা লিখেছেন তার বাইরে কিছু আপনাকে স্পর্শ করবে না।",
      ],
    ],
    say: [
      "allah-is-enough",
      "fearing-people",
      "nothing-harms",
      "new-place-protection",
    ],
    read: [4811, "9:51", 6093],
    next: ["worried", "nightmares", "violence-at-home"],
  },
  {
    id: "angry",
    group: "heart",
    picture: "anger",
    title: ["I am angry", "খুব রাগ হচ্ছে"],
    words:
      "!rag komanor upay angry anger rage temper lose control shouting rag khub rag uthe রাগ রেগে যাই মেজাজ রাগ কমানো",
    first: [
      [
        "Stop talking for a moment. Say the short dua.",
        "একটু থামুন, কথা বলবেন না। ছোট দোয়াটি পড়ুন।",
      ],
    ],
    do: [
      [
        "Sit down if you stand, lie down if you sit.",
        "দাঁড়িয়ে থাকলে বসুন, বসে থাকলে শুয়ে পড়ুন।",
      ],
      [
        "Leave the room, drink water, make wudu.",
        "ঘর থেকে বের হোন, পানি খান, ওজু করুন।",
      ],
      [
        "Decide and answer later, when you are calm.",
        "সিদ্ধান্ত ও উত্তর পরে দিন, শান্ত হয়ে।",
      ],
    ],
    avoid: [
      [
        "Never hit, insult or speak of divorce in anger.",
        "রাগের মাথায় কখনো মারবেন না, গালি বা তালাকের কথা বলবেন না।",
      ],
    ],
    after: [
      [
        "If you hurt someone, say sorry the same day.",
        "কাউকে কষ্ট দিলে সেদিনই ক্ষমা চান।",
      ],
    ],
    say: ["anger", "good-character"],
    read: [5351, 900163, 3287, 4709],
    next: ["hurt-someone", "spouse-conflict", "someone-hurt-me"],
  },
  {
    id: "lonely",
    group: "heart",
    picture: "home:night",
    title: ["I feel lonely", "খুব একা লাগে"],
    words:
      "lonely alone no friends nobody isolated eka lage ekaki bondhu nei একা লাগে একাকী বন্ধু নেই নিঃসঙ্গ",
    first: [
      [
        "Allah is nearer to you than you think, and He hears every whisper.",
        "আল্লাহ আপনার ভাবনার চেয়ে কাছে, তিনি প্রতিটি ফিসফিসও শোনেন।",
      ],
    ],
    do: [
      [
        "Go to the mosque for one prayer a day or on Friday. Greet the person beside you.",
        "দিনে এক ওয়াক্ত বা জুমায় মসজিদে যান। পাশের মানুষকে সালাম দিন।",
      ],
      [
        "Call one relative today. Keeping family ties is worship.",
        "আজ একজন আত্মীয়কে ফোন করুন। আত্মীয়তা রক্ষা ইবাদত।",
      ],
      [
        "Help someone: a neighbour, a food bank, a class. Friends come from doing things together.",
        "কাউকে সাহায্য করুন: প্রতিবেশী, সেবামূলক কাজ, ক্লাস। একসাথে কাজ করলেই বন্ধু হয়।",
      ],
    ],
    say: ["never-leave-me", "q:musa-need", "q:not-alone"],
    read: ["2:186", 5372, 900168],
    next: ["very-sad", "good-friends", "new-place-home"],
  },
  {
    id: "i-sinned",
    group: "heart",
    picture: "forgiveness",
    title: ["I have sinned", "গুনাহ করে ফেলেছি"],
    words:
      "maf koro mafi sin sinned guilty regret repent repentance tawbah how to repent big sin zina forgive me gunah tawba koreche গুনাহ তওবা পাপ অনুতপ্ত ক্ষমা চাই যিনা",
    first: [
      [
        "Allah is happier with your return than you are. No sin is too big for Him to forgive.",
        "আপনার ফিরে আসায় আল্লাহ আপনার চেয়েও বেশি খুশি। তাঁর ক্ষমার চেয়ে বড় কোনো গুনাহ নেই।",
      ],
    ],
    do: [
      [
        "Stop the sin, regret it, and decide not to go back.",
        "গুনাহ ছেড়ে দিন, অনুতপ্ত হোন, আর না করার সিদ্ধান্ত নিন।",
      ],
      [
        "Make wudu, pray two rak‘ahs and ask forgiveness.",
        "ওজু করে দুই রাকাত সালাত পড়ে ক্ষমা চান।",
      ],
      [
        "If you took something or hurt someone, give it back or put it right.",
        "কারও কিছু নিলে বা ক্ষতি করলে ফিরিয়ে দিন বা ঠিক করে দিন।",
      ],
    ],
    avoid: [
      [
        "Do not tell others about it. Allah has covered it.",
        "অন্যকে বলে বেড়াবেন না। আল্লাহ তা ঢেকে রেখেছেন।",
      ],
    ],
    after: [
      [
        "Follow it with a good deed. Good deeds wipe out bad ones.",
        "এরপর একটি ভালো কাজ করুন। ভালো কাজ মন্দ মুছে দেয়।",
      ],
    ],
    say: [
      "best-istighfar",
      "wronged-myself",
      "q:repentance",
      "turning-to-allah",
    ],
    read: [65063, 4313, 900157, "39:53", 3756],
    next: ["same-sin-again", "hurt-someone", "addiction"],
  },
  {
    id: "same-sin-again",
    group: "heart",
    picture: "forgiveness",
    title: ["I keep falling into the same sin", "বারবার একই গুনাহ"],
    words:
      "same sin again repeat sin cannot stop sin keep sinning porn masturbation habit bar bar gunah chharte parina বারবার গুনাহ ছাড়তে পারি না অভ্যাস",
    first: [
      [
        "Come back every single time. Shaytan wants you to give up; Allah wants you to return.",
        "প্রতিবার ফিরে আসুন। শয়তান চায় আপনি হাল ছাড়ুন; আল্লাহ চান আপনি ফিরুন।",
      ],
    ],
    do: [
      [
        "Find what leads to it: a time, a place, the phone, being alone. Change that one thing.",
        "কী থেকে শুরু হয় খুঁজুন: সময়, জায়গা, ফোন, একা থাকা। সেই একটি জিনিস বদলান।",
      ],
      [
        "Keep good company, and replace the habit with something else at once.",
        "ভালো সঙ্গ রাখুন এবং অভ্যাসটির জায়গায় সাথে সাথে অন্য কিছু করুন।",
      ],
      ["Never stop praying because of it.", "এর কারণে কখনো সালাত ছাড়বেন না।"],
    ],
    after: [
      [
        "If it has power over you, ask a counsellor for help.",
        "নিয়ন্ত্রণ হারালে কাউন্সেলরের সাহায্য নিন।",
      ],
    ],
    say: [
      "turn-our-hearts",
      "senses-and-heart",
      "wronged-myself",
      "turning-to-allah",
    ],
    read: [900156, 900159, 900157],
    next: ["i-sinned", "addiction", "look-away"],
  },
  {
    id: "doubts",
    group: "heart",
    picture: "light",
    title: ["I have doubts about my faith", "ঈমান নিয়ে সন্দেহ হয়"],
    words:
      "doubt doubts faith weak iman who created allah losing faith not sure about islam imaan durbol sondeho ঈমান দুর্বল সন্দেহ আল্লাহকে কে সৃষ্টি করেছে",
    first: [
      [
        "Being troubled by a doubt is itself a sign of faith, the Prophet ﷺ told his companions.",
        "সন্দেহ নিয়ে কষ্ট পাওয়াই ঈমানের চিহ্ন, নবী ﷺ সাহাবিদের বলেছেন।",
      ],
    ],
    do: [
      [
        "Say “I believe in Allah”, seek refuge in Him and turn to something else.",
        "বলুন “আমি আল্লাহর উপর ঈমান এনেছি”, আশ্রয় চান এবং অন্য কাজে মন দিন।",
      ],
      [
        "A real question deserves a real answer. Take it to someone with knowledge.",
        "সত্যিকারের প্রশ্নের সত্যিকারের উত্তর দরকার। জ্ঞানী কারও কাছে নিন।",
      ],
      [
        "Feed your faith: a page of Qur’an, one prayer with presence, good company.",
        "ঈমানকে খাবার দিন: এক পাতা কুরআন, মনোযোগের এক সালাত, ভালো সঙ্গ।",
      ],
    ],
    say: ["faith-in-doubt", "steadfast-heart", "q:hearts", "truth-in-doubt"],
    read: [65011, 900164, "50:16"],
    next: ["whispers", "focus-in-prayer", "imam-question"],
  },
  {
    id: "whispers",
    group: "heart",
    picture: "shadowy",
    title: ["Whispers: did I do it right?", "ওয়াসওয়াসা: ঠিকমতো হলো তো?"],
    words:
      "waswas waswasa obsessive ocd repeating wudu repeating prayer doubt in wudu did my wudu break again and again ওয়াসওয়াসা বারবার ওজু সন্দেহ শুচিবাই",
    first: [
      [
        "The rule is simple: a doubt does not cancel something you were sure of.",
        "নিয়ম সহজ: নিশ্চিত বিষয় সন্দেহে বাতিল হয় না।",
      ],
    ],
    do: [
      [
        "Had wudu and now unsure? You still have it.",
        "ওজু ছিল, এখন সন্দেহ? ওজু আছে।",
      ],
      [
        "Unsure how many rak‘ahs? Take the lower number, finish, and make two extra sujuds.",
        "কয় রাকাত হলো সন্দেহ? কম সংখ্যাটি ধরে শেষ করুন, তারপর দুটি অতিরিক্ত সিজদা দিন।",
      ],
    ],
    avoid: [
      [
        "Do not repeat wudu or the prayer again and again. Ignore the thought.",
        "বারবার ওজু বা সালাত পুনরায় করবেন না। চিন্তাটি উপেক্ষা করুন।",
      ],
    ],
    after: [
      [
        "If it takes hours of your day, it can be an illness called OCD, and it can be treated.",
        "দিনের অনেক সময় নিলে এটি ওসিডি নামের রোগ হতে পারে, এর চিকিৎসা আছে।",
      ],
    ],
    say: ["q:whispers", "q:nas", "q:falaq"],
    read: [3064, 11231, 65105],
    links: ["guide/mistakes", "guide/breaks"],
    next: ["mistake-in-prayer", "focus-in-prayer", "worried"],
  },
  {
    id: "jealous",
    group: "heart",
    picture: "world",
    title: ["I am jealous of others", "অন্যকে দেখে হিংসা হয়"],
    words:
      "jealous jealousy envy envious others have more compare social media hingsha hinsa হিংসা ঈর্ষা অন্যের বেশি তুলনা",
    first: [
      [
        "The feeling comes to everyone. What counts is what you do with it.",
        "অনুভূতিটি সবারই আসে। আসল কথা, আপনি তা নিয়ে কী করেন।",
      ],
    ],
    do: [
      [
        "Ask Allah to bless that person, even if your heart resists.",
        "মন না চাইলেও ঐ মানুষটির জন্য বরকতের দোয়া করুন।",
      ],
      [
        "Look at those who have less, and name three gifts of your own.",
        "যাদের কম আছে তাদের দেখুন এবং নিজের তিনটি নিয়ামতের নাম বলুন।",
      ],
    ],
    avoid: [
      [
        "Do not speak against them or wish that they lose it.",
        "তাদের বিরুদ্ধে বলবেন না, তারা হারাক তা চাইবেন না।",
      ],
    ],
    say: [
      "q:believers",
      "lasting-blessings",
      "q:gratitude-sulayman",
      "my-own-deeds",
    ],
    read: [900152, 900169, 4706, "4:32"],
    next: ["grateful", "evil-eye", "money-worries"],
  },
  {
    id: "why-me",
    group: "heart",
    picture: "mountain",
    title: ["Why is this happening to me?", "আমার সাথেই কেন এমন হয়?"],
    words:
      "why me why does allah test me punishment hardship test bad things happen unlucky keno amar sathe poriksha bipod কেন আমার সাথে পরীক্ষা বিপদ শাস্তি",
    first: [
      [
        "Hardship is not a sign that Allah hates you. Those nearest to Him were tested the most.",
        "বিপদ মানে আল্লাহ আপনাকে অপছন্দ করেন, তা নয়। তাঁর সবচেয়ে কাছের মানুষদের পরীক্ষা সবচেয়ে কঠিন ছিল।",
      ],
    ],
    do: [
      [
        "Say “This is Allah’s decree” instead of “if only I had …”.",
        "“যদি এমন করতাম …” না বলে বলুন “এটি আল্লাহর ফয়সালা”।",
      ],
      [
        "Look for one good that is still there, and one step you can take.",
        "এখনো আছে এমন একটি ভালো জিনিস ও নেওয়ার মতো একটি পদক্ষেপ খুঁজুন।",
      ],
    ],
    say: ["allah-decreed", "calamity", "q:mercy", "bad-news"],
    read: [900158, 3298, 5493, "2:286"],
    next: ["be-patient", "very-sad", "dua-not-answered"],
  },
  {
    id: "be-patient",
    group: "heart",
    picture: "mountain",
    title: ["How can I be patient?", "কীভাবে ধৈর্য ধরব?"],
    words:
      "patience patient sabr endure long hardship tired sobor dhoirjo ধৈর্য সবর ধরব ক্লান্ত",
    first: [
      [
        "Patience is not silence. You may cry, ask for help and change what can be changed.",
        "ধৈর্য মানে চুপ থাকা নয়। কাঁদতে, সাহায্য চাইতে ও যা বদলানো যায় বদলাতে পারেন।",
      ],
    ],
    do: [
      [
        "Take the day in five parts, from prayer to prayer.",
        "দিনটিকে পাঁচ ভাগে নিন, এক সালাত থেকে আরেক সালাত।",
      ],
      [
        "Remember what is promised: with hardship comes ease.",
        "প্রতিশ্রুতি মনে রাখুন: কষ্টের সাথেই স্বস্তি আছে।",
      ],
    ],
    say: ["q:patience", "ever-living", "treasure-of-paradise", "q:courage"],
    read: [3298, "2:153", "94:5", 3295],
    next: ["why-me", "very-sad", "worried"],
  },
  {
    id: "grateful",
    group: "heart",
    picture: "sprout",
    title: ["Something good has happened", "ভালো কিছু ঘটেছে"],
    words:
      "thank allah grateful good news happy success gratitude shukr alhamdulillah khushi shukria শুকরিয়া খুশি ভালো খবর সুখবর কৃতজ্ঞ",
    first: [
      ["Say alhamdulillah, and mean it.", "আলহামদুলিল্লাহ বলুন, মন থেকে।"],
    ],
    do: [
      [
        "Make a sujud of thanks: one sujud, then get up.",
        "শোকরের সিজদা করুন: একটি সিজদা, তারপর উঠে যান।",
      ],
      [
        "Share it: give something, invite someone, thank those who helped.",
        "ভাগ করে নিন: কিছু দান করুন, কাউকে দাওয়াত দিন, যারা সাহায্য করেছেন তাদের ধন্যবাদ দিন।",
      ],
    ],
    avoid: [["Do not show off or waste.", "লোক দেখানো বা অপচয় নয়।"]],
    say: [
      "good-news",
      "gratitude-and-worship",
      "q:gratitude-sulayman",
      "lasting-blessings",
    ],
    read: [900201, 66255, "14:7", 3298],
    next: ["jealous", "give-charity", "wedding"],
  },
  {
    id: "cannot-sleep",
    group: "heart",
    picture: "sleep",
    title: ["I cannot sleep", "ঘুম আসে না"],
    words:
      "cannot sleep insomnia sleepless before sleep dua ghum ashe na ঘুম আসে না অনিদ্রা ঘুমের দোয়া ঘুমানোর আগে",
    first: [
      [
        "Make wudu, dust the bed and lie on your right side.",
        "ওজু করুন, বিছানা ঝাড়ুন এবং ডান কাতে শোন।",
      ],
    ],
    do: [
      [
        "Recite Ayat al-Kursi and the last three surahs into your hands, and wipe over your body.",
        "আয়াতুল কুরসি ও শেষ তিন সূরা পড়ে হাতে ফুঁ দিয়ে শরীরে মুছুন।",
      ],
      [
        "Say subhanallah 33, alhamdulillah 33, Allahu akbar 34 times.",
        "সুবহানাল্লাহ ৩৩, আলহামদুলিল্লাহ ৩৩, আল্লাহু আকবার ৩৪ বার পড়ুন।",
      ],
      ["Put the phone away an hour before.", "এক ঘণ্টা আগে ফোন সরিয়ে রাখুন।"],
    ],
    say: ["lying-down", "last-words-at-night", "sleep", "settle-our-debt"],
    read: [900024, 65060, 900207],
    links: ["adhkar/sleep"],
    next: ["nightmares", "worried", "wake-for-fajr"],
  },
  {
    id: "nightmares",
    group: "heart",
    picture: "dream",
    title: ["I had a bad dream", "দুঃস্বপ্ন দেখেছি"],
    words:
      "nightmare bad dream dream meaning interpretation dream of dead kharap shopno dushwapno দুঃস্বপ্ন খারাপ স্বপ্ন স্বপ্নের অর্থ",
    first: [
      [
        "A bad dream is from Shaytan and does you no harm.",
        "খারাপ স্বপ্ন শয়তানের পক্ষ থেকে, তা আপনার ক্ষতি করে না।",
      ],
    ],
    do: [
      [
        "Blow lightly to your left three times, seek refuge in Allah and turn over.",
        "বাম দিকে তিনবার হালকা থুতু দেওয়ার মতো ফুঁ দিন, আল্লাহর আশ্রয় চান এবং পাশ ফিরুন।",
      ],
      ["Get up and pray, if you like.", "ইচ্ছা হলে উঠে সালাত পড়ুন।"],
    ],
    avoid: [
      [
        "Do not tell people about it, and do not look for a meaning.",
        "মানুষকে বলবেন না, অর্থও খুঁজবেন না।",
      ],
    ],
    after: [
      [
        "A good dream: thank Allah and tell only those who love you.",
        "ভালো স্বপ্ন হলে আল্লাহর শোকর করুন এবং শুধু আপনজনকে বলুন।",
      ],
    ],
    say: ["nightmare", "q:whispers", "q:falaq"],
    read: [3586, 900165, 900198],
    next: ["cannot-sleep", "afraid", "evil-eye"],
  },
  {
    id: "addiction",
    group: "heart",
    picture: "gate",
    title: ["I want to break an addiction", "নেশা ছাড়তে চাই"],
    words:
      "addiction addicted alcohol drugs smoking gambling quit stop drinking nesha mod cigarette juya নেশা মদ সিগারেট জুয়া ছাড়তে চাই মাদক",
    first: [
      [
        "Wanting to stop is already a step toward Allah. He comes to you faster.",
        "ছাড়তে চাওয়াই আল্লাহর দিকে এক কদম। তিনি আরও দ্রুত আপনার দিকে আসেন।",
      ],
    ],
    do: [
      [
        "Get help: a doctor or an addiction advice centre. With alcohol or strong drugs do not stop suddenly alone; it can be dangerous.",
        "সাহায্য নিন: ডাক্তার বা নেশামুক্তি কেন্দ্র। মদ বা কড়া মাদক একা হঠাৎ বন্ধ করবেন না; বিপজ্জনক হতে পারে।",
      ],
      [
        "Remove it from your home and stay away from the places and people tied to it.",
        "ঘর থেকে সরিয়ে ফেলুন এবং এর সাথে জড়িত জায়গা ও মানুষ থেকে দূরে থাকুন।",
      ],
      [
        "Keep praying, also after a bad day.",
        "খারাপ দিনের পরও সালাত চালিয়ে যান।",
      ],
    ],
    say: [
      "turn-our-hearts",
      "guidance-and-sufficiency",
      "weak-and-lazy",
      "wronged-myself",
    ],
    read: [900160, 2952, "5:90", 900156],
    next: ["same-sin-again", "i-sinned", "good-friends"],
    help: "doctor",
  },
  {
    id: "missed-prayer",
    group: "prayer",
    picture: "times",
    title: ["I missed a prayer", "সালাত ছুটে গেছে"],
    words:
      "missed prayer overslept forgot prayer make up qada late prayer namaz qaza kaza chute geche নামাজ কাজা ছুটে গেছে সালাত কাজা ঘুমিয়ে",
    first: [
      [
        "Pray it as soon as you wake up or remember.",
        "ঘুম ভাঙলে বা মনে পড়লেই পড়ে নিন।",
      ],
    ],
    do: [
      [
        "Pray it as it was: the same rak‘ahs, and in order if several were missed.",
        "যেমন ছিল তেমনই পড়ুন: একই রাকাত, কয়েকটি হলে ধারাবাহিকভাবে।",
      ],
      [
        "Then ask forgiveness if you missed it without a reason.",
        "বিনা কারণে ছুটে গেলে ক্ষমাও চান।",
      ],
    ],
    avoid: [
      [
        "Do not leave the next one too, out of guilt.",
        "অপরাধবোধে পরেরটিও ছেড়ে দেবেন না।",
      ],
    ],
    say: ["wronged-myself", "q:prayer"],
    read: [65088, 65088, 65088],
    links: ["guide/missed", "goals"],
    next: ["missed-years", "wake-for-fajr", "pray-at-work"],
  },
  {
    id: "missed-years",
    group: "prayer",
    picture: "calendar",
    title: ["I have not prayed for years", "বহু বছর সালাত পড়িনি"],
    words:
      "not prayed for years start praying again return to prayer qada umri many missed prayers onek bochor namaz porini abar shuru বহু বছর নামাজ পড়িনি আবার শুরু উমরি কাজা",
    first: [
      [
        "Welcome back. Start today with the next prayer, not with the past.",
        "স্বাগতম। আজ পরের সালাত দিয়ে শুরু করুন, অতীত দিয়ে নয়।",
      ],
    ],
    do: [
      [
        "First keep the five prayers of today. Add the sunnah later.",
        "আগে আজকের পাঁচ ওয়াক্ত ধরুন। সুন্নাহ পরে যোগ করুন।",
      ],
      [
        "Make up the old ones little by little, for example one with every prayer. The app can count them.",
        "পুরোনোগুলো অল্প অল্প করে পড়ুন, যেমন প্রতি সালাতের সাথে একটি। অ্যাপ হিসাব রাখতে পারে।",
      ],
    ],
    note: [
      [
        "Most scholars ask you to make them up; some say sincere repentance and many voluntary prayers.",
        "অধিকাংশ আলেম কাজা পড়তে বলেন; কেউ কেউ বলেন আন্তরিক তওবা ও বেশি নফল।",
      ],
    ],
    say: ["q:prayer", "help-me", "gratitude-and-worship", "turning-to-allah"],
    read: [900176, 65088, 900160],
    links: ["goals", "guide/missed"],
    next: ["learn-to-pray", "missed-prayer", "wake-for-fajr"],
  },
  {
    id: "learn-to-pray",
    group: "prayer",
    picture: "prayer",
    title: ["How do I pray?", "কীভাবে সালাত পড়ব?"],
    words:
      "!namaz !salah !নামাজ namaz pora salat how to pray learn prayer namaz salah steps beginner kivabe namaz porbo namaz shikha নামাজ শিখতে চাই কীভাবে নামাজ সালাত শেখা",
    first: [
      [
        "Learn it step by step here, with pictures and sound.",
        "এখানে ধাপে ধাপে শিখুন, ছবি ও শব্দসহ।",
      ],
    ],
    do: [
      [
        "Begin with wudu, then Al-Fatihah, then one whole prayer beside the app.",
        "ওজু দিয়ে শুরু করুন, তারপর ফাতিহা, তারপর অ্যাপ পাশে রেখে একটি পূর্ণ সালাত।",
      ],
      [
        "If you do not know the words yet, say “subhanallah, alhamdulillah, la ilaha illallah, Allahu akbar”.",
        "এখনো পড়া না জানলে বলুন “সুবহানাল্লাহ, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ, আল্লাহু আকবার”।",
      ],
      [
        "Pray beside others when you can. You learn fastest that way.",
        "সম্ভব হলে অন্যদের সাথে পড়ুন। এতে সবচেয়ে দ্রুত শেখা যায়।",
      ],
    ],
    read: [3185, 3059],
    links: ["guide", "guide/wudu", "guide/words"],
    next: ["new-muslim", "mistake-in-prayer", "read-quran"],
  },
  {
    id: "pray-at-work",
    group: "prayer",
    picture: "times",
    title: ["Praying at work or school", "কাজে বা স্কুলে সালাত"],
    words:
      "pray at work office school university class no place to pray boss break time jobs prayer office e namaz কাজে নামাজ অফিসে নামাজ স্কুলে জায়গা নেই",
    first: [
      [
        "A prayer takes about five to ten minutes. Look at the times the evening before.",
        "একটি সালাতে পাঁচ থেকে দশ মিনিট লাগে। আগের রাতে সময় দেখে রাখুন।",
      ],
    ],
    do: [
      [
        "Ask politely for a quiet corner in your break. Many places say yes.",
        "বিরতিতে একটি নিরিবিলি জায়গা ভদ্রভাবে চান। অনেক জায়গায় রাজি হয়।",
      ],
      [
        "Keep wudu from home; you can wipe over socks worn after wudu, if they meet the conditions of your school.",
        "ঘর থেকে ওজু করে যান; ওজুর পর পরা মোজায় মাসেহ করা যায়, আপনার মাজহাবের শর্ত মিললে।",
      ],
      [
        "Any clean place will do: an empty room, a corner, outside.",
        "যেকোনো পরিষ্কার জায়গা চলে: খালি ঘর, এক কোণ, বাইরে।",
      ],
    ],
    avoid: [
      [
        "Do not let the time pass without asking first.",
        "আগে না জিজ্ঞাসা করে সময় পার হতে দেবেন না।",
      ],
    ],
    note: [
      [
        "If there is truly no way, ask an imam about joining two prayers that day.",
        "সত্যিই উপায় না থাকলে সেদিন দুই ওয়াক্ত একত্র করা নিয়ে ইমামকে জিজ্ঞাসা করুন।",
      ],
    ],
    read: ["4:103", 4968, 900053],
    links: ["timetable", "qibla", "settings/reminders"],
    next: ["missed-prayer", "friday", "new-job"],
  },
  {
    id: "focus-in-prayer",
    group: "prayer",
    picture: "heart",
    title: ["I cannot focus in prayer", "সালাতে মন বসে না"],
    words:
      "focus concentration khushu mind wanders in prayer distracted namaze mon bose na মন বসে না খুশু মনোযোগ নামাজে",
    first: [
      [
        "It happens to everyone. Bring your mind back gently, as often as needed.",
        "সবারই হয়। যতবার দরকার, মন আলতো করে ফিরিয়ে আনুন।",
      ],
    ],
    do: [
      [
        "Finish hunger and the toilet first, silence the phone, choose a plain spot.",
        "আগে ক্ষুধা ও টয়লেট সারুন, ফোন চুপ করান, সাদামাটা জায়গা নিন।",
      ],
      [
        "Slow down. Pause after every movement.",
        "ধীরে পড়ুন। প্রতিটি অবস্থানের পর একটু থামুন।",
      ],
      [
        "Learn what the words mean, one line at a time.",
        "পড়াগুলোর অর্থ শিখুন, একবারে এক লাইন।",
      ],
      [
        "If a thought pulls at you, seek refuge in Allah from Shaytan.",
        "কোনো চিন্তা টানলে শয়তান থেকে আল্লাহর আশ্রয় চান।",
      ],
    ],
    say: ["gratitude-and-worship", "far-from-my-sins", "steadfast-heart"],
    read: [65105, 900184, "23:2"],
    links: ["guide/words"],
    next: ["whispers", "mistake-in-prayer", "learn-to-pray"],
  },
  {
    id: "wake-for-fajr",
    group: "prayer",
    picture: "adhan:dawn",
    title: ["I cannot wake up for Fajr", "ফজরে উঠতে পারি না"],
    words:
      "fajr wake up alarm morning prayer oversleep fojor uthte pari na ফজরে উঠতে পারি না ঘুম থেকে ওঠা অ্যালার্ম",
    first: [
      [
        "It starts the evening before: sleep earlier.",
        "শুরুটা আগের রাতে: তাড়াতাড়ি ঘুমান।",
      ],
    ],
    do: [
      [
        "Put the alarm across the room, and ask someone to call you.",
        "অ্যালার্ম ঘরের অন্য প্রান্তে রাখুন, কাউকে ডেকে দিতে বলুন।",
      ],
      [
        "Say your duas before sleep and mean to get up.",
        "ঘুমের আগে দোয়া পড়ুন ও ওঠার নিয়ত করুন।",
      ],
      [
        "When you wake: mention Allah, make wudu, pray. Each one unties a knot.",
        "উঠে আল্লাহর নাম নিন, ওজু করুন, সালাত পড়ুন। প্রতিটি একটি করে গিঁট খুলে দেয়।",
      ],
    ],
    after: [
      [
        "Overslept in spite of it? Pray as soon as you wake.",
        "তবু ঘুমিয়ে গেলে জাগামাত্র পড়ে নিন।",
      ],
    ],
    say: ["sleep", "wake", "after-fajr"],
    read: [3731, 900179, 900177],
    links: ["settings/reminders"],
    next: ["missed-prayer", "cannot-sleep", "tahajjud"],
  },
  {
    id: "late-to-prayer",
    group: "prayer",
    picture: "mosque",
    title: ["I came late to the congregation", "জামাতে দেরিতে পৌঁছেছি"],
    words:
      "late to mosque joined late imam already started missed rakah masbuk deri jamaat জামাতে দেরি মাসবুক রাকাত ছুটে গেছে",
    first: [["Walk calmly, do not run.", "শান্তভাবে হাঁটুন, দৌড়াবেন না।"]],
    do: [
      [
        "Say the takbir standing, then join the imam wherever he is.",
        "দাঁড়িয়ে তাকবির বলুন, তারপর ইমাম যে অবস্থায় আছেন তাতে যোগ দিন।",
      ],
      [
        "If you reach the ruku with him, that rak‘ah counts.",
        "তাঁর সাথে রুকু পেলে সেই রাকাত গণ্য হয়।",
      ],
      [
        "After his salam stand up and pray what you missed.",
        "তাঁর সালামের পর উঠে ছুটে যাওয়া অংশ পড়ুন।",
      ],
    ],
    read: [900031, 900014],
    links: ["guide/jamaah"],
    next: ["mistake-in-prayer", "friday", "missed-prayer"],
  },
  {
    id: "mistake-in-prayer",
    group: "prayer",
    picture: "record",
    title: ["I made a mistake in the prayer", "সালাতে ভুল হয়েছে"],
    words:
      "mistake in prayer forgot rakah sujud sahw how many rakah forgot surah added rakah namaze bhul sijda sahu নামাজে ভুল সাহু সিজদা রাকাত ভুলে গেছি",
    first: [
      [
        "Most mistakes are put right with two sujuds at the end (sujud as-sahw).",
        "বেশির ভাগ ভুল শেষে দুই সিজদায় (সাহু সিজদা) ঠিক হয়ে যায়।",
      ],
    ],
    do: [
      [
        "Unsure how many rak‘ahs? Take the lower number and add what is missing.",
        "কয় রাকাত সন্দেহ হলে কম সংখ্যা ধরে বাকিটা পূরণ করুন।",
      ],
      [
        "Forgot the first sitting? Go on, and make the two sujuds.",
        "প্রথম বৈঠক ভুলে গেলে চালিয়ে যান, শেষে দুই সিজদা দিন।",
      ],
      [
        "Left out a whole rak‘ah or a sujud? Add it when you remember, then the two sujuds.",
        "পুরো রাকাত বা সিজদা বাদ গেলে মনে পড়লে তা আদায় করুন, তারপর দুই সিজদা দিন।",
      ],
    ],
    note: [
      [
        "Whether the two sujuds come before or after the salam differs between the schools.",
        "দুই সিজদা সালামের আগে না পরে, তা মাজহাবভেদে ভিন্ন।",
      ],
    ],
    read: [11231, 3089, 11229],
    links: ["guide/mistakes"],
    next: ["whispers", "focus-in-prayer", "late-to-prayer"],
  },
  {
    id: "wudu-broke",
    group: "prayer",
    picture: "wudu",
    title: ["Has my wudu broken?", "ওজু কি ভেঙে গেছে?"],
    words:
      "wudu broken gas blood sleep touch bleeding vomit does wudu break oju venge geche oju bhanga ওজু ভেঙে গেছে ওজু ভাঙে রক্ত গ্যাস ঘুম",
    first: [
      [
        "It breaks with the toilet, passing wind, deep sleep and losing consciousness.",
        "টয়লেট, বায়ু বের হওয়া, গভীর ঘুম ও জ্ঞান হারালে ওজু ভাঙে।",
      ],
    ],
    do: [
      [
        "Only a doubt? Then you still have wudu.",
        "শুধু সন্দেহ? তাহলে ওজু আছে।",
      ],
      [
        "If it breaks during the prayer: stop, make wudu and pray again.",
        "সালাতের মধ্যে ভাঙলে: থামুন, ওজু করে আবার পড়ুন।",
      ],
    ],
    note: [
      [
        "Bleeding, touching the other sex and vomiting are judged differently by the schools.",
        "রক্ত, বিপরীত লিঙ্গকে স্পর্শ ও বমি নিয়ে মাজহাবে ভিন্ন মত আছে।",
      ],
    ],
    read: [3534, 3064],
    links: ["guide/breaks", "guide/wudu"],
    next: ["no-water", "whispers", "need-ghusl"],
  },
  {
    id: "no-water",
    group: "prayer",
    picture: "well",
    title: ["There is no water for wudu", "ওজুর পানি নেই"],
    words:
      "no water tayammum dust water harmful cold wudu without water pani nai tayammum পানি নেই তায়াম্মুম",
    first: [
      [
        "Make tayammum: clean earth takes the place of water.",
        "তায়াম্মুম করুন: পবিত্র মাটি পানির জায়গা নেয়।",
      ],
    ],
    do: [
      [
        "Intend it, say bismillah, touch clean earth or stone with both hands.",
        "নিয়ত করুন, বিসমিল্লাহ বলুন, দুই হাত পবিত্র মাটি বা পাথরে রাখুন।",
      ],
      ["Wipe your face, then your hands.", "মুখ, তারপর হাত মুছুন।"],
      [
        "It also takes the place of ghusl, and when water would harm you.",
        "এটি গোসলেরও বিকল্প, আর পানি ক্ষতি করলেও চলে।",
      ],
    ],
    read: [3461, "5:6"],
    links: ["guide/tayammum"],
    next: ["wudu-broke", "need-ghusl", "long-trip"],
  },
  {
    id: "need-ghusl",
    group: "prayer",
    picture: "bath",
    title: ["When and how do I take ghusl?", "গোসল কখন ও কীভাবে?"],
    words:
      "ghusl bath janabah after intercourse wet dream period finished how to take ghusl foroj gosol shopnodosh গোসল ফরজ গোসল স্বপ্নদোষ সহবাস",
    first: [
      [
        "It is needed after intimacy, after a release with desire (also in sleep), and when period or birth bleeding ends.",
        "সহবাসের পর, কামনাসহ বীর্যপাতের পর (ঘুমেও) এবং হায়েজ বা নিফাস শেষ হলে গোসল ফরজ।",
      ],
    ],
    do: [
      [
        "Intend it, wash away impurity and make wudu.",
        "নিয়ত করুন, নাপাকি ধুয়ে ওজু করুন।",
      ],
      [
        "Pour water over the head three times, then the whole body. Rinse mouth and nose.",
        "মাথায় তিনবার পানি ঢালুন, তারপর সারা শরীর। কুলি করুন ও নাকে পানি দিন।",
      ],
    ],
    avoid: [
      [
        "Until then no prayer, and do not touch or recite the Qur’an.",
        "তার আগে সালাত নয়, কুরআন স্পর্শ বা তিলাওয়াতও নয়।",
      ],
    ],
    read: [10032, 3316, "5:6"],
    links: ["guide/ghusl"],
    next: ["period", "wudu-broke", "no-water"],
  },
  {
    id: "period",
    group: "prayer",
    picture: "home",
    title: ["Prayer and fasting during a period", "হায়েজের সময় সালাত ও রোজা"],
    words:
      "period menstruation menses haid hayd pray during period fast during period mashik pirod হায়েজ মাসিক পিরিয়ড রোজা নামাজ",
    first: [
      [
        "No prayer and no fasting in these days. That is obedience too, and you miss no reward.",
        "এ দিনগুলোতে সালাত ও রোজা নেই। এটিও আনুগত্য, এতে সওয়াব হারায় না।",
      ],
    ],
    do: [
      [
        "Make dua, dhikr and durud, and listen to the Qur’an.",
        "দোয়া, যিকির ও দরুদ পড়ুন, কুরআন শুনুন।",
      ],
      [
        "When it ends: ghusl, then pray from that prayer on.",
        "শেষ হলে গোসল করে সেই ওয়াক্ত থেকে সালাত শুরু করুন।",
      ],
      [
        "Make up the fasts of Ramadan later, not the prayers.",
        "রমজানের রোজা পরে কাজা করুন, সালাত নয়।",
      ],
    ],
    note: [
      [
        "Reciting Qur’an from memory or an app in these days is judged differently. Bleeding outside the usual days: ask.",
        "এ সময় মুখস্থ বা অ্যাপ থেকে কুরআন পড়া নিয়ে মতভেদ আছে। নিয়মের বাইরে রক্ত হলে জিজ্ঞাসা করুন।",
      ],
    ],
    say: ["turning-to-allah", "two-light-words", "durud-ibrahim"],
    read: [900026, 3449, 900185],
    links: ["guide/ghusl", "goals"],
    next: ["missed-fasts", "need-ghusl", "giving-birth"],
  },
  {
    id: "friday",
    group: "prayer",
    picture: "friday",
    title: ["Friday prayer", "জুমার সালাত"],
    words:
      "friday jumuah jummah sermon khutbah miss friday prayer jumma namaz জুমা জুমার নামাজ খুতবা জুমা ছুটে গেছে",
    first: [
      [
        "Take a bath, wear clean clothes and scent, and go early.",
        "গোসল করুন, পরিষ্কার কাপড় ও সুগন্ধি পরুন, আগে যান।",
      ],
    ],
    do: [
      [
        "Listen to the sermon without talking or using the phone.",
        "কথা বা ফোন ছাড়া খুতবা শুনুন।",
      ],
      [
        "Send blessings on the Prophet ﷺ, and make dua in the last hour before Maghrib.",
        "নবী ﷺ-এর উপর দরুদ পড়ুন এবং মাগরিবের আগের শেষ সময়ে দোয়া করুন।",
      ],
    ],
    after: [
      [
        "Missed it? Pray Dhuhr, four rak‘ahs.",
        "ছুটে গেলে যোহর চার রাকাত পড়ুন।",
      ],
    ],
    note: [
      [
        "It is required of men; women may go. Travellers and the ill pray Dhuhr.",
        "পুরুষের জন্য ফরজ; নারীরা যেতে পারেন। মুসাফির ও অসুস্থ যোহর পড়েন।",
      ],
    ],
    say: ["durud-ibrahim", "enter-mosque"],
    read: [900186, 3107, 900002, 900003],
    links: ["guide/friday", "days/friday", "quran/18"],
    next: ["pray-at-work", "late-to-prayer", "dua-not-answered"],
  },
  {
    id: "tahajjud",
    group: "prayer",
    picture: "nightprayer",
    title: ["Praying at night (tahajjud)", "রাতের সালাত (তাহাজ্জুদ)"],
    words:
      "tahajjud night prayer last third of the night qiyam witr tahajjud namaz তাহাজ্জুদ রাতের নামাজ কিয়ামুল লাইল",
    first: [
      [
        "The best time is the last third of the night. Today’s page shows when it begins.",
        "সেরা সময় রাতের শেষ তৃতীয়াংশ। কখন শুরু, আজকের পাতায় আছে।",
      ],
    ],
    do: [
      [
        "Two rak‘ahs are enough to start. Pray two by two, then witr.",
        "শুরুর জন্য দুই রাকাতই যথেষ্ট। দুই দুই করে পড়ুন, শেষে বিতর।",
      ],
      [
        "Ask for what you need: Allah calls at that time “Who asks Me, so that I may give?”",
        "যা দরকার চান: তখন আল্লাহ বলেন “কে আমার কাছে চায়, আমি তাকে দেব?”",
      ],
      [
        "Afraid you will not wake? Pray witr before you sleep.",
        "উঠতে না পারার ভয় থাকলে ঘুমের আগেই বিতর পড়ুন।",
      ],
    ],
    say: [
      "tahajjud-opening",
      "truth-in-doubt",
      "light-everywhere",
      "qunut-witr",
    ],
    read: [10412, 900204, 11259],
    links: ["guide/extra"],
    next: ["wake-for-fajr", "dua-not-answered", "big-decision"],
  },
  {
    id: "big-decision",
    group: "prayer",
    picture: "path",
    title: ["I have to decide something", "সিদ্ধান্ত নিতে পারছি না"],
    words:
      "decision istikhara choose which one should i marry job choice confused istekhara siddhanto ইস্তিখারা সিদ্ধান্ত কোনটা বেছে নেব দ্বিধা",
    first: [
      [
        "Think it through and ask people who know. Then pray istikhara.",
        "ভালো করে ভাবুন ও জানা মানুষের পরামর্শ নিন। তারপর ইস্তিখারা করুন।",
      ],
    ],
    do: [
      [
        "Pray two rak‘ahs, then say the dua and name your matter.",
        "দুই রাকাত সালাত পড়ে দোয়াটি পড়ুন এবং বিষয়টির কথা বলুন।",
      ],
      [
        "Then take the next step. If it is good it becomes easy; if not, it is turned away.",
        "তারপর পরের পদক্ষেপ নিন। ভালো হলে সহজ হবে, না হলে সরে যাবে।",
      ],
    ],
    avoid: [
      [
        "You need not wait for a dream or a sign.",
        "স্বপ্ন বা ইশারার অপেক্ষা করার দরকার নেই।",
      ],
    ],
    say: [
      "istikhara",
      "guidance-and-sufficiency",
      "truth-in-doubt",
      "q:right-guidance",
    ],
    read: [3293, "3:159"],
    links: ["guide/extra"],
    next: ["want-to-marry", "new-job", "worried"],
  },
  {
    id: "dua-not-answered",
    group: "prayer",
    picture: "dua",
    title: ["Why is my dua not answered?", "দোয়া কবুল হয় না কেন?"],
    words:
      "dua not answered allah does not listen how to make dua accepted best time for dua dua kobul hoy na দোয়া কবুল হয় না দোয়ার সময় কীভাবে দোয়া",
    first: [
      [
        "No dua is lost. It is given now, kept for the Hereafter, or a harm is turned away.",
        "কোনো দোয়া হারায় না। এখনই দেওয়া হয়, আখিরাতের জন্য জমা থাকে, অথবা কোনো ক্ষতি সরিয়ে দেওয়া হয়।",
      ],
    ],
    do: [
      [
        "Begin with praise and durud, then ask, sure of the answer.",
        "প্রশংসা ও দরুদ দিয়ে শুরু করুন, তারপর বিশ্বাসের সাথে চান।",
      ],
      [
        "Use the good times: last third of the night, in sujud, between adhan and iqamah, when fasting, on a journey, on Friday.",
        "উত্তম সময় কাজে লাগান: রাতের শেষ তৃতীয়াংশ, সিজদা, আযান ও ইকামতের মাঝে, রোজায়, সফরে, জুমার দিনে।",
      ],
      [
        "Ask in your own language too. Ask for others as well.",
        "নিজের ভাষাতেও চান। অন্যদের জন্যও চান।",
      ],
    ],
    avoid: [
      [
        "Do not hurry and give up, and keep your food and income halal.",
        "তাড়াহুড়া করে ছেড়ে দেবেন না, খাবার ও আয় হালাল রাখুন।",
      ],
    ],
    say: ["q:distress", "for-all-of-us", "best-istighfar"],
    read: [3232, 5100, 900174, 5909, "2:186"],
    next: ["tahajjud", "be-patient", "halal-income"],
  },
  {
    id: "read-quran",
    group: "prayer",
    picture: "quran",
    title: ["I want to read the Qur’an", "কুরআন পড়তে চাই"],
    words:
      "learn quran cannot read arabic read quran start quran understand quran translation khatam quran porte parina কুরআন পড়তে পারি না আরবি শিখতে চাই কুরআন শেখা খতম",
    first: [
      [
        "Whoever reads with difficulty has two rewards.",
        "যে কষ্ট করে পড়ে তার জন্য দুই সওয়াব।",
      ],
    ],
    do: [
      [
        "Cannot read Arabic yet? Learn the letters with AlifBa, and meanwhile read the meaning and listen.",
        "আরবি পড়তে না পারলে আলিফবায় অক্ষর শিখুন, পাশাপাশি অর্থ পড়ুন ও শুনুন।",
      ],
      [
        "Little every day is better than much once a week. Set a small plan.",
        "সপ্তাহে একদিন বেশির চেয়ে প্রতিদিন অল্প ভালো। ছোট একটি পরিকল্পনা করুন।",
      ],
      [
        "Find a teacher or a class for the sounds.",
        "উচ্চারণের জন্য শিক্ষক বা ক্লাস খুঁজুন।",
      ],
    ],
    say: ["q:increase-knowledge", "q:ease", "teach-me"],
    read: [5913, 6275, 900034],
    links: ["quran", "alifba", "goals"],
    next: ["learn-to-pray", "teach-children", "exam"],
  },
  {
    id: "ramadan-soon",
    group: "worship",
    picture: "ramadan",
    title: ["Getting ready for Ramadan", "রমজানের প্রস্তুতি"],
    words:
      "prepare ramadan first time fasting how to fast suhoor iftar romjan prostuti roja kivabe রমজান প্রস্তুতি রোজা কীভাবে সেহরি ইফতার প্রথম রোজা",
    first: [
      [
        "Finish fasts you still owe from last year first.",
        "আগে গত বছরের বাকি রোজা শেষ করুন।",
      ],
    ],
    do: [
      [
        "Intend the fast at night. Eat suhoor before Fajr, even a little.",
        "রাতে রোজার নিয়ত করুন। ফজরের আগে অল্প হলেও সেহরি খান।",
      ],
      [
        "From Fajr to Maghrib: no food, drink or intimacy. Guard your tongue too.",
        "ফজর থেকে মাগরিব: খাবার, পানীয় ও সহবাস নয়। জিহ্বাকেও সংযত রাখুন।",
      ],
      [
        "Break the fast at once at Maghrib, with dates or water.",
        "মাগরিবে দেরি না করে খেজুর বা পানি দিয়ে ইফতার করুন।",
      ],
      [
        "Plan a little Qur’an and charity for every day.",
        "প্রতিদিনের জন্য অল্প কুরআন ও দান ঠিক করুন।",
      ],
    ],
    after: [
      [
        "With an illness or regular medicine, talk to your doctor weeks before.",
        "অসুস্থতা বা নিয়মিত ওষুধ থাকলে কয়েক সপ্তাহ আগে ডাক্তারের সাথে কথা বলুন।",
      ],
    ],
    say: ["new-moon", "breaking-fast", "iftar-at-hosts"],
    read: [4498, 900020, 4438, "2:183"],
    links: ["ramadan", "goals"],
    next: ["cannot-fast", "broke-my-fast", "laylatul-qadr"],
  },
  {
    id: "broke-my-fast",
    group: "worship",
    picture: "iftar",
    title: ["I ate or drank while fasting", "রোজায় খেয়ে ফেলেছি"],
    words:
      "ate while fasting forgot fasting broke fast accidentally drank water vomit injection toothbrush does it break the fast roja bhenge geche bhule kheyechi রোজা ভেঙে গেছে ভুলে খেয়ে ফেলেছি রোজা ভাঙে",
    first: [
      [
        "Forgot you were fasting? Your fast is valid. Stop eating and go on: Allah fed you.",
        "রোজার কথা ভুলে গিয়েছিলেন? রোজা ঠিক আছে। খাওয়া থামিয়ে চালিয়ে যান: আল্লাহই খাইয়েছেন।",
      ],
    ],
    do: [
      [
        "Broke it for a good reason, such as illness: make up one day.",
        "অসুস্থতার মতো সঙ্গত কারণে ভাঙলে: এক দিন কাজা করুন।",
      ],
      [
        "Broke it without a reason: repent, make up the day, and ask an imam about the expiation.",
        "বিনা কারণে ভাঙলে: তওবা করুন, এক দিন কাজা করুন এবং কাফফারা নিয়ে ইমামকে জিজ্ঞাসা করুন।",
      ],
      [
        "Brushing teeth, blood tests and swallowing saliva do not break it. Keep toothpaste out of the throat.",
        "দাঁত মাজা, রক্ত পরীক্ষা ও লালা গেলা রোজা ভাঙে না। টুথপেস্ট যেন গলায় না যায়।",
      ],
    ],
    note: [
      [
        "Injections, inhalers and drops are judged differently. Never skip medicine you need.",
        "ইনজেকশন, ইনহেলার ও ড্রপ নিয়ে মতভেদ আছে। দরকারি ওষুধ কখনো বাদ দেবেন না।",
      ],
    ],
    read: [4525, "2:187"],
    links: ["ramadan"],
    next: ["missed-fasts", "cannot-fast", "ramadan-soon"],
    help: "imam",
  },
  {
    id: "missed-fasts",
    group: "worship",
    picture: "calendar",
    title: ["Making up missed fasts", "কাজা রোজা"],
    words:
      "missed fasts make up ramadan days qada fasting owe fasts kaza roja কাজা রোজা রোজা বাকি রমজানের কাজা",
    first: [
      [
        "Make up one day for each day you missed, before the next Ramadan if you can.",
        "প্রতি ছুটে যাওয়া দিনের বদলে এক দিন, সম্ভব হলে পরের রমজানের আগে।",
      ],
    ],
    do: [
      [
        "The days need not follow each other. Short winter days are easy.",
        "দিনগুলো পরপর হতে হবে না। শীতের ছোট দিনে সহজ।",
      ],
      [
        "Do not know the number? Take a safe guess.",
        "সংখ্যা মনে না থাকলে সাবধানে বেশি ধরে হিসাব করুন।",
      ],
    ],
    avoid: [
      [
        "Do not fast on the two Eids or the three days after Eid al-Adha.",
        "দুই ঈদ ও ঈদুল আযহার পরের তিন দিন রোজা রাখবেন না।",
      ],
    ],
    read: [900188, "2:184", 3449],
    links: ["goals"],
    next: ["cannot-fast", "period", "voluntary-fasts"],
  },
  {
    id: "laylatul-qadr",
    group: "worship",
    picture: "nightprayer",
    title: [
      "The last ten nights and Laylatul Qadr",
      "শেষ দশ রাত ও লাইলাতুল কদর",
    ],
    words:
      "laylatul qadr night of power last ten nights itikaf shobe kodor shab e qadr শবে কদর লাইলাতুল কদর শেষ দশ রাত ইতিকাফ",
    first: [
      [
        "Look for it in the odd nights of the last ten. Every night begins at Maghrib.",
        "শেষ দশকের বেজোড় রাতে খুঁজুন। প্রতিটি রাত মাগরিব থেকে শুরু।",
      ],
    ],
    do: [
      [
        "Pray Isha and Fajr in congregation, and something in between.",
        "ইশা ও ফজর জামাতে পড়ুন, মাঝে কিছু নফল পড়ুন।",
      ],
      [
        "Read some Qur’an, ask forgiveness, give a little every night.",
        "কিছু কুরআন পড়ুন, ক্ষমা চান, প্রতি রাতে অল্প দান করুন।",
      ],
      ["Wake your family.", "পরিবারকে জাগান।"],
    ],
    say: ["laylat-al-qadr", "q:goodness", "best-istighfar"],
    read: [4202, 4540, 900190, 900043],
    links: ["days/tennights", "ramadan"],
    next: ["tahajjud", "dua-not-answered", "eid-day"],
  },
  {
    id: "eid-day",
    group: "worship",
    picture: "eid",
    title: ["What do I do on Eid?", "ঈদের দিন কী করব?"],
    words:
      "eid day eid prayer how to pray eid takbir eid mubarak eid namaz eider din ঈদের নামাজ ঈদের দিন তাকবির ঈদ",
    first: [
      [
        "Bathe, wear your best clothes and go to the prayer. Say the takbir on the way.",
        "গোসল করুন, সেরা কাপড় পরুন এবং ঈদগাহে যান। পথে তাকবির বলুন।",
      ],
    ],
    do: [
      [
        "Eid al-Fitr: give Zakat al-Fitr before the prayer and eat something first.",
        "ঈদুল ফিতর: সালাতের আগে ফিতরা দিন ও কিছু খেয়ে বের হোন।",
      ],
      [
        "Eid al-Adha: eat after the prayer, from the sacrifice if you have one.",
        "ঈদুল আযহা: সালাতের পর খান, কুরবানি থাকলে তার গোশত থেকে।",
      ],
      [
        "Greet, visit, make up with people, give the children joy.",
        "সালাম দিন, দেখা করুন, মনোমালিন্য মেটান, শিশুদের আনন্দ দিন।",
      ],
    ],
    avoid: [["No fasting on Eid.", "ঈদের দিন রোজা নয়।"]],
    say: ["q:acceptance", "good-news"],
    read: [900038, 900039, 900041, 4527],
    links: ["guide/eid", "days/fitr", "zakat"],
    next: ["qurbani", "zakat-fitr", "family-conflict"],
  },
  {
    id: "zakat-fitr",
    group: "worship",
    picture: "gold",
    title: ["Zakat al-Fitr (fitrana)", "ফিতরা"],
    words:
      "fitrana fitra zakat al fitr how much before eid fitra koto ফিতরা কত ফিতরা দেওয়া সদকাতুল ফিতর",
    first: [
      [
        "It is due for every member of the family, also babies, before the Eid prayer.",
        "পরিবারের প্রত্যেকের জন্য, শিশুর জন্যও, ঈদের সালাতের আগে দিতে হয়।",
      ],
    ],
    do: [
      [
        "One sa‘ of staple food each, about 2.5 to 3 kg, or its value where your scholars allow it.",
        "প্রত্যেকের জন্য এক সা‘ প্রধান খাদ্য, প্রায় ২.৫ থেকে ৩ কেজি, অথবা আপনার আলেমের মতে তার মূল্য।",
      ],
      [
        "Give it some days early so it reaches the poor by Eid.",
        "কয়েক দিন আগে দিন, যাতে ঈদের আগে গরিবের কাছে পৌঁছায়।",
      ],
    ],
    read: [4520],
    links: ["zakat"],
    next: ["eid-day", "zakat", "give-charity"],
  },
  {
    id: "zakat",
    group: "worship",
    picture: "zakat",
    title: ["Do I have to pay Zakat?", "আমার উপর কি যাকাত ফরজ?"],
    words:
      "zakat how much zakat nisab gold savings who gets zakat jakat zakat koto যাকাত যাকাত কত নিসাব সোনা জমানো টাকা",
    first: [
      [
        "Yes, if what you own beyond your needs stays above the nisab for a lunar year. The rate is 2.5%.",
        "হ্যাঁ, প্রয়োজনের অতিরিক্ত সম্পদ এক চান্দ্র বছর নিসাবের উপরে থাকলে। হার ২.৫%।",
      ],
    ],
    do: [
      [
        "Count cash, bank money, gold, silver, shares and goods for sale.",
        "নগদ, ব্যাংকের টাকা, সোনা, রুপা, শেয়ার ও বিক্রির পণ্য গণনা করুন।",
      ],
      [
        "Take off debts that are due now. The calculator does the sums.",
        "এখন দিতে হবে এমন ঋণ বাদ দিন। ক্যালকুলেটর হিসাব করে দেয়।",
      ],
      [
        "Give it to the poor, those in debt and the others named in the Qur’an; not to your parents, children or wife.",
        "গরিব, ঋণগ্রস্ত ও কুরআনে উল্লেখিত অন্যদের দিন; মা-বাবা, সন্তান বা স্ত্রীকে নয়।",
      ],
    ],
    note: [
      [
        "Gold jewellery you wear is judged differently by the schools.",
        "ব্যবহারের গয়না নিয়ে মাজহাবে মতভেদ আছে।",
      ],
    ],
    read: ["9:60", "2:110", 5512],
    links: ["zakat"],
    next: ["give-charity", "zakat-fitr", "debt"],
  },
  {
    id: "give-charity",
    group: "worship",
    picture: "charity",
    title: ["Giving charity", "দান-সদকা করা"],
    words:
      "charity sadaqah donate give money to poor help poor beggar dan sodka দান সদকা গরিবকে সাহায্য",
    first: [["Charity does not make wealth less.", "দানে সম্পদ কমে না।"]],
    do: [
      [
        "Begin with your own family and relatives in need: it counts twice.",
        "অভাবী পরিবার ও আত্মীয় দিয়ে শুরু করুন: এতে দ্বিগুণ সওয়াব।",
      ],
      [
        "A small, regular amount is best. No money? Help, a kind word, a smile are charity too.",
        "অল্প কিন্তু নিয়মিত সেরা। টাকা না থাকলে সাহায্য, ভালো কথা ও হাসিও সদকা।",
      ],
      [
        "Give quietly, and check that the organisation is honest.",
        "নীরবে দিন, আর সংস্থাটি বিশ্বস্ত কি না দেখে নিন।",
      ],
    ],
    avoid: [
      [
        "Never remind people of what you gave.",
        "যা দিয়েছেন তা কখনো মনে করিয়ে দেবেন না।",
      ],
    ],
    say: ["q:acceptance", "q:goodness"],
    read: [5512, 900154, 900140, "2:264"],
    links: ["zakat"],
    next: ["zakat", "help-the-dead", "money-worries"],
  },
  {
    id: "qurbani",
    group: "worship",
    picture: "sheep",
    title: ["The sacrifice (qurbani)", "কুরবানি"],
    words:
      "qurbani sacrifice udhiya animal slaughter eid al adha korbani hair nails কুরবানি কোরবানি পশু জবাই চুল নখ",
    first: [
      [
        "It is done after the Eid prayer and in the days after it, by those who can afford it.",
        "ঈদের সালাতের পর ও পরের দিনগুলোতে, যার সামর্থ্য আছে সে করে।",
      ],
    ],
    do: [
      [
        "One sheep or goat for a household, or a seventh of a cow or camel.",
        "এক পরিবারের জন্য একটি ভেড়া বা ছাগল, অথবা গরু বা উটের এক-সপ্তমাংশ।",
      ],
      [
        "In many countries it must be done in an approved slaughterhouse. You can also have it done where people need the meat.",
        "অনেক দেশে অনুমোদিত কসাইখানায় করতে হয়। যেখানে গোশতের দরকার বেশি, সেখানেও করাতে পারেন।",
      ],
      [
        "Eat, give to family and friends, give to the poor.",
        "নিজে খান, আত্মীয়-বন্ধুকে দিন, গরিবকে দিন।",
      ],
    ],
    note: [
      [
        "Hanafis hold it to be required for those who can; most others a strong sunnah.",
        "হানাফি মতে সামর্থ্যবানের জন্য ওয়াজিব; অন্য অধিকাংশের মতে জোরালো সুন্নাহ।",
      ],
    ],
    say: ["sacrifice", "q:acceptance"],
    read: [900202, "22:37"],
    links: ["days/adha", "guide/eid"],
    next: ["eid-day", "newborn", "voluntary-fasts"],
  },
  {
    id: "voluntary-fasts",
    group: "worship",
    picture: "calendar",
    title: ["Which days are good for fasting?", "কোন দিন নফল রোজা ভালো?"],
    words:
      "voluntary fasting monday thursday white days ashura arafah shawwal six days nofol roja নফল রোজা আশুরা আরাফা শাওয়াল সোমবার বৃহস্পতিবার আইয়ামে বীয",
    first: [
      [
        "Mondays and Thursdays, the 13th to 15th of the lunar month, Arafah, Ashura and six days of Shawwal.",
        "সোম ও বৃহস্পতিবার, চান্দ্র মাসের ১৩ থেকে ১৫, আরাফা, আশুরা ও শাওয়ালের ছয় দিন।",
      ],
    ],
    do: [
      ["The page Special days shows the dates.", "বিশেষ দিন পাতায় তারিখ আছে।"],
      [
        "You may break a voluntary fast if you need to.",
        "দরকার হলে নফল রোজা ভাঙা যায়।",
      ],
    ],
    avoid: [
      [
        "Do not fast on the Eids and the days of Tashreeq.",
        "দুই ঈদ ও আইয়ামে তাশরিকে রোজা নয়।",
      ],
    ],
    say: ["breaking-fast", "day-of-arafah"],
    read: [900048, 900050, 900046, 10108],
    links: ["days"],
    next: ["missed-fasts", "ramadan-soon", "qurbani"],
  },
  {
    id: "hajj",
    group: "worship",
    picture: "kaaba",
    title: ["I am going on Hajj", "হজে যাচ্ছি"],
    words:
      "hajj going to hajj makkah pilgrimage ihram arafat hojj হজ হজে যাচ্ছি মক্কা ইহরাম",
    first: [
      [
        "Pay your debts, ask people’s forgiveness, leave a will, and use only halal money.",
        "ঋণ শোধ করুন, মানুষের কাছে ক্ষমা চান, অসিয়ত রেখে যান এবং শুধু হালাল টাকা ব্যবহার করুন।",
      ],
    ],
    do: [
      [
        "Take a course with your group before you travel. The steps are easier when you have seen them.",
        "সফরের আগে দলের সাথে প্রশিক্ষণ নিন। ধাপগুলো আগে দেখলে সহজ হয়।",
      ],
      [
        "In ihram: no perfume, no cutting hair or nails, no quarrel, no intimacy.",
        "ইহরামে: সুগন্ধি নয়, চুল-নখ কাটা নয়, ঝগড়া নয়, সহবাস নয়।",
      ],
      [
        "On the day of Arafah make dua until sunset.",
        "আরাফার দিন সূর্যাস্ত পর্যন্ত দোয়া করুন।",
      ],
      [
        "Carry your medicine, water and the group’s phone number.",
        "ওষুধ, পানি ও দলের ফোন নম্বর সাথে রাখুন।",
      ],
    ],
    say: ["travel", "talbiyah", "day-of-arafah", "q:goodness"],
    read: [2758, 900191, 10622, "2:197"],
    links: ["days/arafah"],
    next: ["umrah", "long-trip", "will"],
  },
  {
    id: "umrah",
    group: "worship",
    picture: "kaaba:dawn",
    title: ["I am going on Umrah", "উমরাহ করতে যাচ্ছি"],
    words:
      "umrah umra steps tawaf sai how to do umrah omra ওমরাহ উমরাহ তাওয়াফ সাঈ",
    first: [
      [
        "Umrah has four parts: ihram, tawaf, sa‘i, and cutting the hair.",
        "উমরাহর চারটি অংশ: ইহরাম, তাওয়াফ, সাঈ ও চুল কাটা।",
      ],
    ],
    do: [
      [
        "Enter ihram before the miqat; in a plane be ready early.",
        "মিকাতের আগে ইহরাম বাঁধুন; বিমানে আগেই তৈরি থাকুন।",
      ],
      [
        "Seven rounds around the Kaaba with wudu, then two rak‘ahs.",
        "ওজুসহ কাবার চারপাশে সাত চক্কর, তারপর দুই রাকাত।",
      ],
      [
        "Seven walks between Safa and Marwa, then shorten or shave the hair.",
        "সাফা ও মারওয়ার মাঝে সাতবার চলা, তারপর চুল ছোট করুন বা মুণ্ডন করুন।",
      ],
      [
        "Between the last two corners of the Kaaba say “Rabbana atina fid-dunya hasanah …”.",
        "কাবার শেষ দুই কোণের মাঝে পড়ুন “রাব্বানা আতিনা ফিদ-দুনইয়া হাসানাহ …”।",
      ],
    ],
    say: ["talbiyah", "q:goodness", "enter-mosque"],
    read: [900191, 900192, 900076, "2:158"],
    next: ["hajj", "long-trip", "prayer-on-journey"],
  },
  {
    id: "long-trip",
    group: "travel",
    picture: "travel",
    title: ["I am going on a long trip", "দূরের সফরে যাচ্ছি"],
    words:
      "bhromon vromon dure jacchi long trip journey travel travelling vacation holiday road trip drive going abroad flight plane train sofor sofore jabo দূরে সফর যাত্রা ভ্রমণ বিদেশ যাব গাড়ি বিমান",
    first: [
      [
        "Say goodbye, pay what is due and leave people your number.",
        "বিদায় নিন, যা দেওয়ার আছে দিন এবং যোগাযোগের নম্বর রেখে যান।",
      ],
    ],
    do: [
      [
        "Say the travel dua when you set off. Say Allahu akbar going up, subhanallah going down.",
        "রওনা হয়ে সফরের দোয়া পড়ুন। উপরে উঠতে আল্লাহু আকবার, নামতে সুবহানাল্লাহ বলুন।",
      ],
      [
        "Go with others if you can, and choose one to lead.",
        "সম্ভব হলে সঙ্গী নিন এবং একজনকে নেতা বানান।",
      ],
      [
        "Look up prayer times and the Qibla there. The app follows your place.",
        "সেখানকার সালাতের সময় ও কিবলা দেখে নিন। অ্যাপ আপনার স্থান অনুসরণ করে।",
      ],
      [
        "Make much dua: the traveller’s dua is answered.",
        "বেশি দোয়া করুন: মুসাফিরের দোয়া কবুল হয়।",
      ],
    ],
    after: [
      [
        "Back home: the returning dua, and two rak‘ahs.",
        "ফিরে এসে ফেরার দোয়া ও দুই রাকাত সালাত।",
      ],
    ],
    say: [
      "travel",
      "farewell-traveller",
      "traveller-to-family",
      "new-place-protection",
      "easy-journey",
    ],
    read: [5970, 900195, 5909, 6206],
    links: ["guide/travel", "qibla"],
    next: ["prayer-on-journey", "fasting-on-journey", "coming-home"],
  },
  {
    id: "prayer-on-journey",
    group: "travel",
    picture: "horse",
    title: ["Praying on a journey", "সফরে সালাত"],
    words:
      "prayer travel shorten qasr combine prayers plane pray in airplane train car musafir kosor sofore namaz কসর সফরে নামাজ একত্র বিমানে নামাজ মুসাফির",
    first: [
      [
        "On a journey of about 80 km or more, Dhuhr, Asr and Isha become two rak‘ahs.",
        "প্রায় ৮০ কিমি বা বেশি সফরে যোহর, আসর ও ইশা দুই রাকাত হয়।",
      ],
    ],
    do: [
      [
        "Fajr stays two, Maghrib three. Behind a local imam pray the full number.",
        "ফজর দুই, মাগরিব তিন থাকে। স্থানীয় ইমামের পেছনে পুরো পড়ুন।",
      ],
      [
        "In a plane or train: stand if you can, otherwise sit. Face the Qibla at the start as well as you can.",
        "বিমান বা ট্রেনে: পারলে দাঁড়ান, না হলে বসুন। শুরুতে যথাসাধ্য কিবলামুখী হোন।",
      ],
    ],
    note: [
      [
        "How many days you may shorten, and whether you may join two prayers, depends on your school.",
        "কত দিন কসর করা যায় এবং দুই ওয়াক্ত একত্র করা যায় কি না, মাজহাবের উপর নির্ভর করে।",
      ],
    ],
    read: ["4:101", 900016, 900017],
    links: ["guide/travel", "qibla", "timetable"],
    next: ["long-trip", "fasting-on-journey", "no-water"],
  },
  {
    id: "fasting-on-journey",
    group: "travel",
    picture: "iftar",
    title: ["Fasting on a journey", "সফরে রোজা"],
    words:
      "fasting while travelling ramadan flight travel fast sofore roja সফরে রোজা ভ্রমণে রোজা",
    first: [
      [
        "You may fast or leave it and make it up later. Do what is easier for you.",
        "রোজা রাখতে পারেন, অথবা ছেড়ে পরে কাজা করতে পারেন। যেটা সহজ সেটাই করুন।",
      ],
    ],
    do: [
      [
        "In a plane, break your fast when you see the sun set from where you are.",
        "বিমানে আপনি যেখানে আছেন সেখান থেকে সূর্যাস্ত দেখে ইফতার করুন।",
      ],
    ],
    avoid: [
      [
        "Do not blame others for their choice.",
        "অন্যের সিদ্ধান্তকে দোষ দেবেন না।",
      ],
    ],
    say: ["breaking-fast", "travel"],
    read: [900189, 4503, "2:185"],
    links: ["ramadan"],
    next: ["prayer-on-journey", "missed-fasts", "long-trip"],
  },
  {
    id: "someone-leaves",
    group: "travel",
    picture: "parting",
    title: ["Someone is leaving on a trip", "কেউ সফরে যাচ্ছে"],
    words:
      "someone leaving goodbye son daughter going abroad farewell bidai bidesh jacche বিদায় কেউ বিদেশ যাচ্ছে ছেলে বিদেশে",
    first: [
      [
        "Say the farewell dua and ask them to pray for you too.",
        "বিদায়ের দোয়া পড়ুন এবং আপনার জন্যও দোয়া করতে বলুন।",
      ],
    ],
    do: [
      [
        "Go with them a part of the way, or call before they leave.",
        "কিছু পথ এগিয়ে দিন, অথবা রওনার আগে ফোন করুন।",
      ],
      [
        "Pray for them often while they are away.",
        "তারা দূরে থাকতে বেশি দোয়া করুন।",
      ],
    ],
    say: ["farewell-traveller", "traveller-to-family", "q:family"],
    read: [3058, 900065],
    next: ["long-trip", "lonely", "worried"],
  },
  {
    id: "coming-home",
    group: "travel",
    picture: "home:dusk",
    title: ["Coming home", "বাড়ি ফেরা"],
    words:
      "coming home return back from trip enter house bari fera ঘরে ঢোকা বাড়ি ফেরা ঘরে প্রবেশ",
    first: [
      [
        "Say bismillah and give salam when you enter, even if nobody is there.",
        "ঢোকার সময় বিসমিল্লাহ বলুন ও সালাম দিন, কেউ না থাকলেও।",
      ],
    ],
    do: [
      [
        "After a journey: pray two rak‘ahs, visit your parents, bring something small.",
        "সফর থেকে ফিরে দুই রাকাত পড়ুন, মা-বাবাকে দেখতে যান, ছোট কিছু নিয়ে যান।",
      ],
    ],
    say: ["returning-home", "good-news"],
    read: [3037, "24:61"],
    next: ["long-trip", "new-place-home", "cannot-sleep"],
  },
  {
    id: "new-place-home",
    group: "travel",
    picture: "bricks",
    title: ["Moving to a new home or city", "নতুন বাসা বা শহরে যাওয়া"],
    words:
      "new house moving new flat new city new country move house blessing notun basa notun bari bashay otha নতুন বাসা নতুন বাড়ি নতুন শহর গৃহপ্রবেশ",
    first: [
      [
        "There is no special ceremony. Enter with bismillah, salam and thanks.",
        "বিশেষ কোনো অনুষ্ঠান নেই। বিসমিল্লাহ, সালাম ও শোকর নিয়ে ঢুকুন।",
      ],
    ],
    do: [
      [
        "Recite surah Al-Baqarah in the home, over several days if you like.",
        "ঘরে সূরা বাকারা পড়ুন, চাইলে কয়েক দিনে।",
      ],
      [
        "Find the Qibla, the nearest mosque and halal shops.",
        "কিবলা, কাছের মসজিদ ও হালাল দোকান খুঁজে নিন।",
      ],
      [
        "Greet your neighbours and bring them something.",
        "প্রতিবেশীদের সালাম দিন ও কিছু নিয়ে যান।",
      ],
    ],
    say: [
      "q:blessed-arrival",
      "q:truthful-journey",
      "new-place-protection",
      "q:safe-place",
    ],
    read: [6208, 3037, 4965],
    links: ["qibla", "settings/location"],
    next: ["neighbours", "lonely", "halal-food"],
  },
  {
    id: "want-to-marry",
    group: "family",
    picture: "marriage",
    title: ["I want to get married", "বিয়ে করতে চাই"],
    words:
      "want to marry marriage find husband find wife proposal single biye korte chai patro patri বিয়ে করতে চাই পাত্র পাত্রী বিয়ের প্রস্তাব",
    first: [
      ["Look first at faith and character.", "আগে দ্বীন ও চরিত্র দেখুন।"],
    ],
    do: [
      [
        "Bring the family or guardian in early, and meet with someone else present.",
        "শুরু থেকেই পরিবার বা অভিভাবককে জানান, অন্য কারও উপস্থিতিতে দেখা করুন।",
      ],
      [
        "Ask the real questions: prayer, money, children, where to live.",
        "আসল প্রশ্নগুলো করুন: সালাত, টাকা, সন্তান, কোথায় থাকবেন।",
      ],
      [
        "Pray istikhara, and ask people who know the person.",
        "ইস্তিখারা করুন এবং যারা তাকে চেনে তাদের জিজ্ঞাসা করুন।",
      ],
    ],
    avoid: [
      [
        "Both must agree freely. Nobody may be forced.",
        "দুজনের স্বাধীন সম্মতি লাগবে। কাউকে জোর করা যাবে না।",
      ],
    ],
    say: ["q:musa-need", "q:family", "istikhara", "guidance-and-sufficiency"],
    read: [900130, 900132, 900131, "30:21"],
    next: ["wedding", "big-decision", "forced-marriage"],
  },
  {
    id: "wedding",
    group: "family",
    picture: "marriage",
    title: ["A wedding", "বিয়ের অনুষ্ঠান"],
    words:
      "wedding nikah married mahr walima congratulate couple biye bibaho বিয়ে নিকাহ মোহর ওয়ালিমা অভিনন্দন",
    first: [
      [
        "A nikah needs both to agree, witnesses, a mahr and, for most scholars, her guardian.",
        "নিকাহতে লাগে দুজনের সম্মতি, সাক্ষী, মোহর এবং অধিকাংশ আলেমের মতে মেয়ের অভিভাবক।",
      ],
    ],
    do: [
      [
        "Agree on the mahr and write it down. It belongs to her alone.",
        "মোহর ঠিক করে লিখে রাখুন। এটি শুধু তাঁরই।",
      ],
      ["Register the marriage with the state too.", "সরকারি নিবন্ধনও করুন।"],
      [
        "Keep it simple, and invite the poor as well.",
        "সাদামাটা রাখুন, গরিবদেরও দাওয়াত দিন।",
      ],
    ],
    avoid: [["No debts for show.", "দেখানোর জন্য ঋণ নয়।"]],
    say: ["newly-married", "husband-and-wife", "q:family"],
    read: [6032, 900133, 900009, "4:4"],
    next: ["want-to-marry", "spouse-conflict", "newborn"],
    help: "imam",
  },
  {
    id: "forced-marriage",
    group: "family",
    picture: "protection",
    title: ["I am being forced to marry", "জোর করে বিয়ে দিচ্ছে"],
    words:
      "forced marriage parents force me to marry do not want to marry him jor kore biye জোর করে বিয়ে অমতে বিয়ে চাই না",
    first: [
      [
        "Islam does not allow it. The Prophet ﷺ cancelled a marriage a woman had not agreed to.",
        "ইসলামে এর অনুমতি নেই। এক নারীর অমতে হওয়া বিয়ে নবী ﷺ বাতিল করেছিলেন।",
      ],
    ],
    do: [
      [
        "Say no clearly, and tell an adult you trust, a teacher or an imam.",
        "স্পষ্ট করে না বলুন এবং বিশ্বস্ত কোনো বড়, শিক্ষক বা ইমামকে জানান।",
      ],
      [
        "Afraid of being taken abroad or hurt? Call the police or a helpline before you travel.",
        "বিদেশে নিয়ে যাওয়া বা আঘাতের ভয় থাকলে সফরের আগেই পুলিশ বা হেল্পলাইনে ফোন করুন।",
      ],
      [
        "Keep your passport and a phone within your reach.",
        "পাসপোর্ট ও ফোন নিজের কাছে রাখুন।",
      ],
    ],
    say: ["fearing-people", "allah-is-enough", "q:musa-need"],
    read: [900129, 6088, "4:19"],
    next: ["violence-at-home", "parents-angry", "afraid"],
    help: "violence",
  },
  {
    id: "spouse-conflict",
    group: "family",
    picture: "home",
    title: ["We argue as husband and wife", "স্বামী-স্ত্রীর ঝগড়া"],
    words:
      "husband wife fight argue marriage problems unhappy marriage spouse swami stri jhogra songsar oshanti স্বামী স্ত্রী ঝগড়া সংসারে অশান্তি দাম্পত্য",
    first: [
      [
        "The best of you are the best to their families, the Prophet ﷺ said.",
        "নবী ﷺ বলেছেন: তোমাদের মধ্যে সেরা সে, যে পরিবারের কাছে সেরা।",
      ],
    ],
    do: [
      [
        "Talk when both are calm. One topic, no insults, no old stories.",
        "দুজনেই শান্ত হলে কথা বলুন। একটি বিষয়, গালি নয়, পুরোনো কথা নয়।",
      ],
      [
        "Say what you value in the other, and ask what would help.",
        "একে অপরের ভালো দিক বলুন এবং জিজ্ঞাসা করুন কী করলে ভালো হয়।",
      ],
      [
        "Stuck? Each side brings one fair person, or see a counsellor.",
        "আটকে গেলে দুই পক্ষ থেকে একজন করে ন্যায়বান মানুষ আনুন, অথবা কাউন্সেলর দেখান।",
      ],
    ],
    avoid: [
      [
        "Never hit, threaten or speak of divorce to win.",
        "জেতার জন্য কখনো মারা, হুমকি বা তালাকের কথা নয়।",
      ],
    ],
    say: ["q:family", "good-character", "anger"],
    read: [900135, 3071, 3049, "4:35"],
    next: ["divorce", "angry", "violence-at-home"],
  },
  {
    id: "divorce",
    group: "family",
    picture: "parting",
    title: ["Divorce", "তালাক"],
    words:
      "divorce talaq khula separate said talaq in anger three talaq talak তালাক খোলা রাগের মাথায় তালাক তিন তালাক বিচ্ছেদ",
    first: [
      [
        "Nobody can judge this from an app. Go to an imam or scholar soon, with both sides if possible.",
        "অ্যাপ থেকে এর ফয়সালা দেওয়া যায় না। দ্রুত ইমাম বা আলেমের কাছে যান, সম্ভব হলে দুজনেই।",
      ],
    ],
    do: [
      [
        "Write down exactly what was said, when, and how often.",
        "ঠিক কী বলা হয়েছে, কখন ও কতবার, লিখে রাখুন।",
      ],
      [
        "Until it is clear, stay calm and do not say it again.",
        "পরিষ্কার না হওয়া পর্যন্ত শান্ত থাকুন, কথাটি আর বলবেন না।",
      ],
      [
        "Children, money and papers: also ask a lawyer or family advice centre.",
        "সন্তান, টাকা ও কাগজপত্র নিয়ে আইনজীবী বা পারিবারিক পরামর্শকেন্দ্রেও জিজ্ঞাসা করুন।",
      ],
    ],
    avoid: [
      [
        "Do not use children as messengers.",
        "শিশুদের মাধ্যমে কথা চালাচালি নয়।",
      ],
    ],
    say: ["istikhara", "anxiety-relief", "allah-is-enough"],
    read: ["65:1", "2:229", "4:35"],
    next: ["spouse-conflict", "very-sad", "violence-at-home"],
    help: "imam",
  },
  {
    id: "violence-at-home",
    group: "family",
    picture: "protection",
    title: ["Someone at home hurts me", "ঘরে কেউ আমাকে আঘাত করে"],
    words:
      "abuse violence husband hits me beaten domestic violence father hits threatened swami mare mardhor nirjaton স্বামী মারে মারধর নির্যাতন ঘরে মারে গালি",
    first: [
      [
        "This is not your fault, and patience does not mean staying in danger.",
        "এটি আপনার দোষ নয়, আর ধৈর্য মানে বিপদে থাকা নয়।",
      ],
      ["In danger now? Call the police.", "এখন বিপদে? পুলিশকে ফোন করুন।"],
    ],
    do: [
      [
        "Tell someone you trust and agree on a word that means “help”.",
        "বিশ্বস্ত কাউকে জানান এবং “সাহায্য করো” বোঝায় এমন একটি শব্দ ঠিক করুন।",
      ],
      [
        "Keep papers, money, medicine and keys ready.",
        "কাগজপত্র, টাকা, ওষুধ ও চাবি তৈরি রাখুন।",
      ],
      [
        "A helpline speaks many languages and keeps it private.",
        "হেল্পলাইন অনেক ভাষায় কথা বলে এবং গোপন রাখে।",
      ],
    ],
    say: ["q:oppression", "fearing-people", "allah-is-enough"],
    read: ["4:19", 900135, 900129],
    next: ["afraid", "divorce", "forced-marriage"],
    help: "violence",
  },
  {
    id: "newborn",
    group: "family",
    picture: "child:dawn",
    title: ["A baby is born", "সন্তান জন্ম নিয়েছে"],
    words:
      "newborn baby born new baby adhan in ear name aqiqah what to do sontan jonmo nobojatok notun bacha নবজাতক সন্তান জন্ম কানে আজান নাম রাখা আকিকা",
    first: [
      [
        "Thank Allah, rest, and let mother and child be together.",
        "আল্লাহর শোকর করুন, বিশ্রাম নিন, মা ও শিশুকে একসাথে থাকতে দিন।",
      ],
    ],
    do: [
      [
        "Say the adhan softly near the baby. Many families do this; some scholars grade the hadith weak.",
        "শিশুর কাছে নরম স্বরে আযান দিন। অনেক পরিবার তা করে; কেউ কেউ হাদিসটিকে দুর্বল বলেছেন।",
      ],
      [
        "Give a good name, on the first or the seventh day.",
        "প্রথম বা সপ্তম দিনে সুন্দর নাম রাখুন।",
      ],
      [
        "Aqiqah on the seventh day or later: two sheep for a boy, one for a girl; one is also enough if that is what you can afford.",
        "সপ্তম দিন বা পরে আকিকা: ছেলের জন্য দুটি, মেয়ের জন্য একটি ভেড়া বা ছাগল; সামর্থ্য কম হলে একটিও চলে।",
      ],
    ],
    after: [
      [
        "Shave the hair if you like and give its weight in silver to the poor.",
        "চাইলে মাথা মুণ্ডন করে চুলের ওজনের রুপা গরিবকে দিন।",
      ],
    ],
    say: [
      "good-news",
      "protect-children",
      "child-blessings",
      "q:gratitude-family",
    ],
    read: [900137, 900136, 65978],
    next: ["choose-name", "giving-birth", "teach-children"],
  },
  {
    id: "choose-name",
    group: "family",
    picture: "writing",
    title: ["Choosing a name for the baby", "শিশুর নাম বাছাই"],
    words:
      "!name !নাম baby name muslim name name meaning boy girl names nam rakha islamic nam শিশুর নাম ইসলামি নাম নামের অর্থ",
    first: [
      [
        "A name should have a good meaning and be easy to carry.",
        "নামের অর্থ ভালো হোক এবং বহন করা সহজ হোক।",
      ],
    ],
    do: [
      [
        "Most loved by Allah are Abdullah and Abd ar-Rahman. Names of prophets and good people are fine too.",
        "আল্লাহর কাছে সবচেয়ে প্রিয় নাম আবদুল্লাহ ও আবদুর রহমান। নবী ও নেক মানুষের নামও ভালো।",
      ],
      [
        "With a name of Allah put “Abd” (servant of) before it, such as Abd al-Karim.",
        "আল্লাহর নামের আগে “আবদ” (বান্দা) দিন, যেমন আবদুল কারিম।",
      ],
      [
        "Check how it sounds in the country where the child grows up.",
        "শিশু যে দেশে বড় হবে সেখানে নামটি কেমন শোনায় দেখুন।",
      ],
    ],
    avoid: [
      [
        "No names with a bad meaning or that only fit Allah.",
        "খারাপ অর্থের বা শুধু আল্লাহর জন্য প্রযোজ্য নাম নয়।",
      ],
    ],
    say: ["child-blessings", "protect-children"],
    read: [65978, 900136],
    links: ["names"],
    next: ["newborn", "teach-children"],
  },
  {
    id: "teach-children",
    group: "family",
    picture: "knowledge",
    title: ["Teaching my children", "সন্তানকে শেখানো"],
    words:
      "son daughter child does not pray chele meye teach children kids islam children do not pray teenager prayer kid quran bacchader namaz shekhano সন্তানকে নামাজ বাচ্চাদের শেখানো কিশোর",
    first: [
      [
        "They copy what they see. Pray beside them.",
        "তারা যা দেখে তাই শেখে। তাদের পাশে সালাত পড়ুন।",
      ],
    ],
    do: [
      [
        "From about seven, invite them to every prayer, with praise and patience.",
        "সাত বছর থেকে প্রশংসা ও ধৈর্যের সাথে প্রতি সালাতে ডাকুন।",
      ],
      [
        "One short surah, one dua, one story at a time.",
        "একবারে একটি ছোট সূরা, একটি দোয়া, একটি গল্প।",
      ],
      [
        "With teenagers: listen first, explain the why, and let them ask everything.",
        "কিশোরদের কথা আগে শুনুন, কারণ বোঝান, সব প্রশ্ন করতে দিন।",
      ],
    ],
    avoid: [["Not with shame or fear.", "লজ্জা বা ভয় দেখিয়ে নয়।"]],
    say: ["q:prayer", "q:righteous-child", "protect-children", "q:family"],
    read: [900138, "31:17", "20:132"],
    links: ["guide", "alifba", "quran"],
    next: ["read-quran", "good-friends", "parents-angry"],
  },
  {
    id: "parents-angry",
    group: "family",
    picture: "parents",
    title: ["My parents are upset with me", "মা-বাবা আমার উপর রাগ"],
    words:
      "parents angry fight with parents mother upset father shouts disagree with parents ma baba rag মা বাবা রাগ মায়ের সাথে ঝগড়া বাবা কথা বলে না",
    first: [
      [
        "Speak softly, even when you disagree. Their right on you is great.",
        "একমত না হলেও নরম স্বরে বলুন। আপনার উপর তাদের হক অনেক বড়।",
      ],
    ],
    do: [
      [
        "Go to them first. A kiss on the hand or forehead says more than words.",
        "আগে আপনিই যান। হাতে বা কপালে চুমু অনেক কথার চেয়ে বেশি বলে।",
      ],
      [
        "Explain calmly what you need, or ask a relative they respect to help.",
        "আপনার প্রয়োজন শান্তভাবে বোঝান, অথবা তারা মানেন এমন আত্মীয়ের সাহায্য নিন।",
      ],
    ],
    note: [
      [
        "You need not obey in something Allah has forbidden, but stay kind.",
        "আল্লাহ যা নিষেধ করেছেন তাতে মানতে হবে না, তবে সদয় থাকুন।",
      ],
    ],
    say: ["q:parents", "q:forgive-parents", "good-character", "q:ease"],
    read: [900126, 900128, "31:15", "17:23"],
    next: ["family-conflict", "care-for-parents", "forced-marriage"],
  },
  {
    id: "parents-not-muslim",
    group: "family",
    picture: "parents:dawn",
    title: ["My parents are not Muslim", "আমার মা-বাবা মুসলিম নন"],
    words:
      "non muslim parents convert family christian parents visiting family christmas omuslim ma baba অমুসলিম মা বাবা বড়দিন পরিবার মুসলিম নয়",
    first: [
      [
        "Stay close and good to them. The Qur’an and the Prophet ﷺ ask for it.",
        "তাদের কাছে ও প্রতি ভালো থাকুন। কুরআন ও নবী ﷺ তা চান।",
      ],
    ],
    do: [
      [
        "Help, visit, call. Your character tells them more than a debate.",
        "সাহায্য করুন, দেখা করুন, ফোন করুন। তর্কের চেয়ে আপনার চরিত্র বেশি বলে।",
      ],
      [
        "On their feasts you can be with the family without joining in worship, pork or alcohol.",
        "তাদের উৎসবে উপাসনা, শূকর বা মদে অংশ না নিয়ে পরিবারের সাথে থাকা যায়।",
      ],
      [
        "Pray that Allah guides them.",
        "আল্লাহ তাদের হিদায়াত দিন, এই দোয়া করুন।",
      ],
    ],
    note: [
      [
        "How to greet on such days is judged differently. Ask an imam who knows your country.",
        "এমন দিনে শুভেচ্ছা জানানো নিয়ে মতভেদ আছে। আপনার দেশ চেনেন এমন ইমামকে জিজ্ঞাসা করুন।",
      ],
    ],
    say: ["guidance-and-sufficiency", "q:ease", "help-me"],
    read: [900125, "31:15", "60:8"],
    next: ["new-muslim", "non-muslim-died", "non-muslim-friends"],
  },
  {
    id: "family-conflict",
    group: "family",
    picture: "greeting",
    title: ["A quarrel in the family", "পরিবারে মনোমালিন্য"],
    words:
      "family quarrel relatives not talking cut ties brother sister dispute in laws kinship attiyo jhogra kotha bondho আত্মীয় ঝগড়া কথা বন্ধ ভাই বোন সম্পর্ক ছিন্ন শাশুড়ি",
    first: [
      [
        "More than three days of silence is not allowed. The better one gives salam first.",
        "তিন দিনের বেশি কথা বন্ধ রাখা বৈধ নয়। যে আগে সালাম দেয় সে-ই উত্তম।",
      ],
    ],
    do: [
      [
        "Send a short message today: salam, how are you?",
        "আজই ছোট একটি বার্তা দিন: সালাম, কেমন আছেন?",
      ],
      [
        "Keep ties even with those who cut them. That is what it really means.",
        "যে সম্পর্ক ছিন্ন করে তার সাথেও রাখুন। এটাই আসল সম্পর্ক রক্ষা।",
      ],
      [
        "You can keep a safe distance from someone who harms you, and still wish them well.",
        "যে ক্ষতি করে তার থেকে নিরাপদ দূরত্ব রেখেও তার ভালো চাইতে পারেন।",
      ],
    ],
    say: ["q:believers", "q:musa-brother", "turn-our-hearts"],
    read: [900169, 3854, 900141, 5372],
    next: ["someone-hurt-me", "hurt-someone", "inheritance"],
  },
  {
    id: "neighbours",
    group: "family",
    picture: "neighbour",
    title: ["My neighbours", "আমার প্রতিবেশী"],
    words:
      "neighbour neighbor noisy neighbour bad neighbour problem protibeshi প্রতিবেশী সমস্যা",
    first: [
      [
        "Jibril spoke of the neighbour so often that the Prophet ﷺ thought he would be given a share of the inheritance.",
        "জিবরাইল (আ.) প্রতিবেশীর কথা এত বলেছেন যে নবী ﷺ ভেবেছিলেন তাকে উত্তরাধিকারী করা হবে।",
      ],
    ],
    do: [
      [
        "Greet them, share food, offer help. It makes no difference what they believe.",
        "সালাম দিন, খাবার ভাগ করুন, সাহায্য করুন। তাদের ধর্ম যাই হোক।",
      ],
      [
        "Trouble? Talk first, kindly and in person. Then the landlord or a mediator.",
        "সমস্যা হলে আগে সামনাসামনি ভদ্রভাবে বলুন। তারপর বাড়িওয়ালা বা মধ্যস্থতাকারী।",
      ],
    ],
    avoid: [
      [
        "Do not let them suffer from your noise, rubbish or car.",
        "আপনার শব্দ, ময়লা বা গাড়িতে তাদের কষ্ট দেবেন না।",
      ],
    ],
    say: ["good-character", "q:believers"],
    read: [4965, 5336, 900206],
    next: ["new-place-home", "non-muslim-friends", "someone-hurt-me"],
  },
  {
    id: "debt",
    group: "money",
    picture: "contract",
    title: ["I am in debt", "ঋণে আছি"],
    words:
      "debt loan owe money cannot pay back bills credit rin dena taka shodh korte parchi na ঋণ দেনা টাকা শোধ করতে পারছি না ধার",
    first: [
      [
        "Whoever borrows and truly wants to repay, Allah helps him, the Prophet ﷺ said.",
        "নবী ﷺ বলেছেন: যে সত্যিই শোধ করতে চায়, আল্লাহ তাকে সাহায্য করেন।",
      ],
    ],
    do: [
      [
        "List every debt, talk to each lender early, and offer a small fixed amount.",
        "সব ঋণের তালিকা করুন, আগেভাগে পাওনাদারের সাথে কথা বলুন এবং ছোট নির্দিষ্ট অঙ্ক দিন।",
      ],
      [
        "Write it down, with witnesses if you can.",
        "লিখে রাখুন, সম্ভব হলে সাক্ষীসহ।",
      ],
      [
        "A free debt advice office can help. If you truly cannot pay, you may receive Zakat.",
        "বিনামূল্যে ঋণ-পরামর্শকেন্দ্র সাহায্য করতে পারে। সত্যিই না পারলে যাকাতও নিতে পারেন।",
      ],
    ],
    avoid: [
      [
        "Do not hide, and do not take a new loan with interest for the old one.",
        "লুকাবেন না, পুরোনো ঋণের জন্য নতুন সুদি ঋণ নেবেন না।",
      ],
    ],
    say: ["debt", "burden-of-debt", "settle-our-debt", "sin-and-debt"],
    read: [900142, 900200, "2:282", "9:60"],
    next: ["money-worries", "interest", "repaid-loan"],
  },
  {
    id: "someone-owes-me",
    group: "money",
    picture: "contract",
    title: ["Someone owes me money", "কেউ আমার টাকা দেয় না"],
    words:
      "someone owes me lent money not paying back get my money back paona taka ferot dey na পাওনা টাকা ফেরত দেয় না ধার দিয়েছি",
    first: [
      [
        "Ask kindly and in private. You have the right to ask.",
        "একান্তে ভদ্রভাবে চান। চাওয়ার অধিকার আপনার আছে।",
      ],
    ],
    do: [
      [
        "If they truly cannot pay, give them time, or let a part go. The reward is Allah’s shade.",
        "সত্যিই না পারলে সময় দিন, অথবা কিছু মাফ করুন। প্রতিদান আল্লাহর ছায়া।",
      ],
      [
        "If they can and will not: a reminder in writing, then a mediator or the law.",
        "সামর্থ্য থাকতেও না দিলে: লিখিতভাবে মনে করান, তারপর মধ্যস্থতাকারী বা আইন।",
      ],
    ],
    avoid: [
      ["Do not take interest for the delay.", "দেরির জন্য সুদ নেবেন না।"],
    ],
    say: ["q:sufficient", "bad-news"],
    read: [900143, 6141, "2:280"],
    next: ["debt", "someone-hurt-me", "interest"],
  },
  {
    id: "repaid-loan",
    group: "money",
    picture: "greeting",
    title: ["Paying back a loan", "ঋণ শোধ করা"],
    words: "repay loan paying back thank lender rin shodh ঋণ শোধ ধার ফেরত",
    first: [
      [
        "Pay on time, or before you are asked.",
        "সময়মতো দিন, অথবা চাওয়ার আগেই।",
      ],
    ],
    do: [
      [
        "Thank them and pray for them. You may add a gift if it was not agreed before.",
        "ধন্যবাদ দিন ও দোয়া করুন। আগে শর্ত না থাকলে উপহার দিতে পারেন।",
      ],
      ["Ask for a short written receipt.", "ছোট একটি লিখিত রসিদ নিন।"],
    ],
    say: ["repaying-a-loan", "thanking-someone"],
    read: [900145, 3628],
    next: ["debt", "someone-owes-me", "grateful"],
  },
  {
    id: "money-worries",
    group: "money",
    picture: "market",
    title: ["I do not have enough money", "টাকার অভাব"],
    words:
      "poor no money poverty money problems rizq provision income low taka nai ovab rijik টাকা নেই অভাব রিজিক সংসার চলে না গরিব",
    first: [
      [
        "Your provision is written, and looking for it is worship.",
        "আপনার রিজিক নির্ধারিত, আর তা খোঁজা ইবাদত।",
      ],
    ],
    do: [
      [
        "Note what comes in and goes out for one month, and cut one thing.",
        "এক মাস আয়-ব্যয় লিখুন, একটি খরচ কমান।",
      ],
      [
        "Ask about the support you are entitled to, and tell your mosque. There is no shame in it.",
        "আপনার প্রাপ্য সহায়তার খোঁজ নিন এবং মসজিদে জানান। এতে লজ্জা নেই।",
      ],
      [
        "Ask forgiveness often, keep family ties and give a little.",
        "বেশি ইস্তিগফার করুন, আত্মীয়তা রাখুন, অল্প দান করুন।",
      ],
    ],
    say: [
      "guidance-and-sufficiency",
      "q:musa-need",
      "poverty-and-injustice",
      "faith-life-hereafter",
    ],
    read: [5372, "65:3", "71:10", 3852],
    next: ["lost-job", "debt", "halal-income"],
  },
  {
    id: "lost-job",
    group: "money",
    picture: "gate",
    title: ["I lost my job, or cannot find one", "চাকরি নেই বা চলে গেছে"],
    words:
      "!চাকরি !job lost job unemployed fired find job no job searching job cv chakri nai chakri chole geche চাকরি নেই চাকরি চলে গেছে বেকার চাকরি খুঁজছি",
    first: [
      [
        "Losing work is a test, not your worth.",
        "কাজ হারানো একটি পরীক্ষা, আপনার মূল্যের মাপ নয়।",
      ],
    ],
    do: [
      [
        "Register as unemployed at once, and ask what help you can get.",
        "সাথে সাথে বেকার হিসেবে নিবন্ধন করুন এবং কী সাহায্য আছে জিজ্ঞাসা করুন।",
      ],
      [
        "Treat the search like work: fixed hours, a few good applications a day.",
        "খোঁজাকে কাজের মতো নিন: নির্দিষ্ট সময়, দিনে কয়েকটি ভালো আবেদন।",
      ],
      [
        "Tell people you are looking. Many jobs are never advertised.",
        "মানুষকে জানান আপনি কাজ খুঁজছেন। অনেক চাকরির বিজ্ঞাপন হয় না।",
      ],
    ],
    say: [
      "q:musa-need",
      "guidance-and-sufficiency",
      "anxiety-relief",
      "q:entrust",
    ],
    read: [3752, "28:24", 900151],
    next: ["job-interview", "money-worries", "be-patient"],
  },
  {
    id: "job-interview",
    group: "money",
    picture: "speech",
    title: ["A job interview", "চাকরির ইন্টারভিউ"],
    words:
      "job interview meeting presentation speech nervous before talk interview dua চাকরির ইন্টারভিউ সাক্ষাৎকার প্রেজেন্টেশন ভাইভা",
    first: [
      [
        "Prepare well, then say Musa’s dua for clear speech before you go in.",
        "ভালো প্রস্তুতি নিন, তারপর ঢোকার আগে মুসা (আ.)-এর স্পষ্ট কথার দোয়া পড়ুন।",
      ],
    ],
    do: [
      [
        "Know three things you did well, and practise saying them aloud.",
        "নিজের তিনটি ভালো কাজ জেনে রাখুন এবং জোরে বলার অভ্যাস করুন।",
      ],
      [
        "Be early, greet warmly, tell the truth.",
        "আগে পৌঁছান, আন্তরিকভাবে সালাম দিন, সত্য বলুন।",
      ],
      [
        "Refused? Say “This is Allah’s decree”, and send the next one.",
        "না হলে বলুন “এটি আল্লাহর ফয়সালা”, এবং পরেরটি পাঠান।",
      ],
    ],
    say: ["q:ease", "leaving-home", "allah-is-enough", "weak-and-lazy"],
    read: [5493, "20:25", 5504],
    next: ["lost-job", "new-job", "exam"],
  },
  {
    id: "new-job",
    group: "money",
    picture: "sprout",
    title: ["A new job or business", "নতুন চাকরি বা ব্যবসা"],
    words:
      "new job new business start business shop opening first day work notun chakri bebsha নতুন চাকরি ব্যবসা শুরু দোকান খোলা",
    first: [
      [
        "Thank Allah, and begin with an honest intention: to earn halal and to serve.",
        "আল্লাহর শোকর করুন এবং সৎ নিয়তে শুরু করুন: হালাল আয় ও মানুষের সেবা।",
      ],
    ],
    do: [
      [
        "Read the contract. Is the work itself allowed? Can you pray there?",
        "চুক্তি পড়ুন। কাজটি কি বৈধ? সেখানে কি সালাত পড়া যায়?",
      ],
      [
        "In trade: point out the faults, weigh fairly, keep your word.",
        "ব্যবসায়: ত্রুটি জানান, ঠিকমতো মাপুন, কথা রাখুন।",
      ],
      ["Pay workers on time.", "কর্মীদের সময়মতো মজুরি দিন।"],
    ],
    say: ["good-news", "q:truthful-journey", "guidance-and-sufficiency"],
    read: [900148, 900149, 900144, 3752],
    next: ["pray-at-work", "halal-income", "zakat"],
  },
  {
    id: "halal-income",
    group: "money",
    picture: "scales",
    title: ["Is my income halal?", "আমার আয় কি হালাল?"],
    words:
      "halal income haram job work in bank alcohol restaurant casino selling haram money halal chakri haram taka হালাল আয় হারাম চাকরি ব্যাংকের চাকরি মদ বিক্রি",
    first: [
      [
        "If the work itself is forbidden, such as selling alcohol or gambling, look for another one.",
        "কাজটিই নিষিদ্ধ হলে, যেমন মদ বিক্রি বা জুয়া, অন্য কাজ খুঁজুন।",
      ],
    ],
    do: [
      [
        "Start looking while you still work there, so your family does not suffer.",
        "সেখানে থাকতেই নতুন কাজ খুঁজুন, যাতে পরিবার কষ্ট না পায়।",
      ],
      [
        "Haram money you still have: give it away to be rid of it, without expecting reward.",
        "হাতে থাকা হারাম টাকা: সওয়াবের আশা ছাড়া দিয়ে দিন।",
      ],
    ],
    note: [
      [
        "Mixed jobs, such as a supermarket or a bank, are judged case by case. Ask someone who knows your work.",
        "সুপারমার্কেট বা ব্যাংকের মতো মিশ্র কাজের হুকুম অবস্থাভেদে আলাদা। আপনার কাজ বোঝেন এমন আলেমকে জিজ্ঞাসা করুন।",
      ],
    ],
    say: ["guidance-and-sufficiency", "q:sufficient", "turning-to-allah"],
    read: [900147, 3752, "2:168"],
    next: ["interest", "new-job", "lost-job"],
    help: "imam",
  },
  {
    id: "interest",
    group: "money",
    picture: "gold",
    title: ["Interest, loans and mortgages", "সুদ, লোন ও বাড়ি কেনা"],
    words:
      "interest riba mortgage bank loan house loan credit card savings interest sud shud bank loan সুদ ব্যাংক লোন বাড়ি কেনা ক্রেডিট কার্ড",
    first: [
      [
        "Taking and paying interest is forbidden in the Qur’an.",
        "কুরআনে সুদ নেওয়া ও দেওয়া নিষেধ।",
      ],
    ],
    do: [
      [
        "Pay cards in full each month, and choose accounts without interest.",
        "প্রতি মাসে কার্ডের পুরো টাকা দিন, সুদবিহীন হিসাব নিন।",
      ],
      [
        "Interest the bank already gave you: give it away, do not keep it.",
        "ব্যাংক যে সুদ দিয়েছে তা দিয়ে দিন, রাখবেন না।",
      ],
      [
        "Look for Islamic finance, a family loan or renting before you sign.",
        "সই করার আগে ইসলামি অর্থায়ন, পারিবারিক ঋণ বা ভাড়ার কথা ভাবুন।",
      ],
    ],
    note: [
      [
        "Buying a home in countries without Islamic finance is debated. Take your numbers to a scholar.",
        "ইসলামি অর্থায়ন নেই এমন দেশে বাড়ি কেনা নিয়ে মতভেদ আছে। হিসাবসহ আলেমের কাছে যান।",
      ],
    ],
    say: ["sin-and-debt", "guidance-and-sufficiency"],
    read: ["2:275", 5889],
    next: ["debt", "halal-income", "money-worries"],
    help: "imam",
  },
  {
    id: "exam",
    group: "money",
    picture: "knowledge",
    title: ["I have an exam", "সামনে পরীক্ষা"],
    words:
      "exam test study studying school university memory forget what i learned porikkha pora mone thake na পরীক্ষা পড়াশোনা পড়া মনে থাকে না ভাইভা",
    first: [
      [
        "Study is worship when it is for good. Plan, then trust.",
        "ভালোর জন্য হলে পড়াশোনা ইবাদত। পরিকল্পনা করুন, তারপর ভরসা করুন।",
      ],
    ],
    do: [
      [
        "Study in short blocks, test yourself, and explain it aloud.",
        "ছোট ছোট ভাগে পড়ুন, নিজেকে পরীক্ষা করুন, জোরে বুঝিয়ে বলুন।",
      ],
      [
        "Pray on time during exam days, sleep enough, eat something.",
        "পরীক্ষার দিনেও সময়মতো সালাত পড়ুন, যথেষ্ট ঘুমান, কিছু খান।",
      ],
      [
        "Before you begin: bismillah and the dua. Stuck? Go to the next question and come back.",
        "শুরুর আগে বিসমিল্লাহ ও দোয়া। আটকে গেলে পরের প্রশ্নে যান, পরে ফিরুন।",
      ],
    ],
    avoid: [
      [
        "No cheating. A blessed little is better.",
        "নকল নয়। অল্প কিন্তু বরকতময় ভালো।",
      ],
    ],
    after: [
      [
        "Whatever the result: alhamdulillah, and the next step.",
        "ফল যাই হোক: আলহামদুলিল্লাহ, তারপর পরের পদক্ষেপ।",
      ],
    ],
    say: ["q:increase-knowledge", "q:ease", "teach-me", "anxiety-relief"],
    read: [6267, "20:114", 900149],
    next: ["worried", "job-interview", "read-quran"],
  },
  {
    id: "lost-something",
    group: "money",
    picture: "path",
    title: ["I lost something", "কিছু হারিয়ে গেছে"],
    words:
      "lost phone lost wallet lost keys stolen theft find lost thing found something hariye geche churi হারিয়ে গেছে চুরি মোবাইল মানিব্যাগ চাবি কুড়িয়ে পেয়েছি",
    first: [
      [
        "Say the words for a loss, then search calmly: where did you last have it?",
        "ক্ষতির দোয়াটি পড়ুন, তারপর শান্তভাবে খুঁজুন: শেষ কোথায় ছিল?",
      ],
    ],
    do: [
      [
        "Block cards and phone, and report a theft to the police.",
        "কার্ড ও ফোন বন্ধ করুন, চুরি হলে পুলিশকে জানান।",
      ],
      ["Ask at the lost property office.", "হারানো জিনিসের অফিসে খোঁজ নিন।"],
    ],
    after: [
      [
        "Found something that is not yours? Announce it and keep it safe for the owner.",
        "অন্যের কিছু পেলে জানান দিন এবং মালিকের জন্য যত্নে রাখুন।",
      ],
    ],
    say: ["calamity", "allah-decreed", "q:distress"],
    read: [6048, 65772, 5493],
    next: ["be-patient", "money-worries", "why-me"],
  },
  {
    id: "hurt-someone",
    group: "people",
    picture: "speech",
    title: ["I hurt someone", "কাউকে কষ্ট দিয়েছি"],
    words:
      "friend i insulted hurt someone apologise said something bad insulted wronged ask forgiveness from person kosto diyechi khoma chawa কষ্ট দিয়েছি ক্ষমা চাইব গালি দিয়েছি অন্যায় করেছি",
    first: [
      [
        "Allah forgives what is between you and Him. What is between people must be settled with them.",
        "আপনার ও আল্লাহর মাঝের বিষয় আল্লাহ ক্ষমা করেন। মানুষের বিষয় মানুষের সাথেই মেটাতে হয়।",
      ],
    ],
    do: [
      [
        "Say it plainly: “I was wrong. I am sorry.” No “but”.",
        "সোজা বলুন: “আমি ভুল করেছি। ক্ষমা চাই।” কোনো “কিন্তু” নয়।",
      ],
      [
        "Give back what you took and repair the harm.",
        "যা নিয়েছেন ফিরিয়ে দিন, ক্ষতি পুষিয়ে দিন।",
      ],
      [
        "If they need time, give it, and pray for them.",
        "তাদের সময় লাগলে দিন এবং তাদের জন্য দোয়া করুন।",
      ],
    ],
    say: ["if-i-hurt-someone", "wronged-myself", "good-character"],
    read: [900203, 900025, 3853],
    next: ["backbiting", "someone-hurt-me", "i-sinned"],
  },
  {
    id: "someone-hurt-me",
    group: "people",
    picture: "heart",
    title: ["Someone hurt me", "কেউ আমাকে কষ্ট দিয়েছে"],
    words:
      "insulted cannot forgive forgiving someone hurt me betrayed forgive someone wronged unfair treated badly revenge kosto diyeche khoma korte parina কষ্ট দিয়েছে ক্ষমা করতে পারি না বিশ্বাসঘাতকতা অন্যায় প্রতিশোধ",
    first: [
      [
        "You may ask for your right. Forgiving is higher, and it frees your heart.",
        "নিজের অধিকার চাইতে পারেন। ক্ষমা আরও উঁচু, আর তা আপনার মন হালকা করে।",
      ],
    ],
    do: [
      [
        "Tell Allah about it first. The dua of someone wronged has no barrier before it.",
        "আগে আল্লাহকে বলুন। মজলুমের দোয়ার সামনে কোনো বাধা নেই।",
      ],
      [
        "When calm, tell the person what hurt you.",
        "শান্ত হয়ে মানুষটিকে বলুন কী কষ্ট দিয়েছে।",
      ],
      [
        "Forgiving does not mean letting it happen again. Set a clear limit.",
        "ক্ষমা মানে আবার হতে দেওয়া নয়। স্পষ্ট সীমা টানুন।",
      ],
    ],
    avoid: [
      ["Do not repay a wrong with a wrong.", "অন্যায়ের বদলে অন্যায় নয়।"],
    ],
    say: ["forgive-my-people", "q:believers", "help-me", "q:sufficient"],
    read: [3594, 5512, "42:40", "24:22"],
    next: ["angry", "family-conflict", "violence-at-home"],
  },
  {
    id: "backbiting",
    group: "people",
    picture: "speech",
    title: ["Gossip and backbiting", "গিবত ও পরনিন্দা"],
    words:
      "gossip backbiting talk behind back rumour ghibah gibot poronindha গিবত পরনিন্দা গুজব",
    first: [
      [
        "Backbiting is to say something true about someone that they would dislike.",
        "গিবত হলো কারও সম্পর্কে এমন সত্য কথা বলা, যা সে অপছন্দ করবে।",
      ],
    ],
    do: [
      [
        "Change the subject, say something good about the person, or leave.",
        "প্রসঙ্গ বদলান, মানুষটির ভালো কিছু বলুন, অথবা উঠে যান।",
      ],
      [
        "Did it yourself? Repent, pray for them, and speak well of them where you spoke badly.",
        "নিজে করে ফেললে তওবা করুন, তার জন্য দোয়া করুন এবং যেখানে মন্দ বলেছেন সেখানে ভালো বলুন।",
      ],
    ],
    note: [
      [
        "Speaking up about real harm, to stop it or to get help, is allowed.",
        "সত্যিকারের ক্ষতি থামাতে বা সাহায্য পেতে বলা বৈধ।",
      ],
    ],
    say: ["end-of-gathering", "if-i-hurt-someone", "senses-and-heart"],
    read: [5326, "49:12", 5437],
    next: ["hurt-someone", "good-friends", "i-sinned"],
  },
  {
    id: "broke-promise",
    group: "people",
    picture: "record",
    title: ["I broke an oath or a promise", "কসম বা কথা রাখতে পারিনি"],
    words:
      "broke oath swear by allah vow promise broken kaffarah kosom bhenge manot কসম ভেঙেছি মানত ওয়াদা ভঙ্গ কাফফারা",
    first: [
      [
        "A broken oath by Allah has an expiation: feed or clothe ten poor people; if you cannot, fast three days.",
        "আল্লাহর নামে কসম ভাঙলে কাফফারা: দশজন গরিবকে খাবার বা কাপড়; না পারলে তিন দিন রোজা।",
      ],
    ],
    do: [
      [
        "A vow (nadhr) to do something good must be kept. If you cannot, ask an imam.",
        "ভালো কাজের মানত পূরণ করতে হয়। না পারলে ইমামকে জিজ্ঞাসা করুন।",
      ],
      [
        "A promise to a person: tell them early, say sorry and make it good.",
        "মানুষকে দেওয়া কথা: আগেই জানান, ক্ষমা চান ও পুষিয়ে দিন।",
      ],
    ],
    avoid: [
      [
        "Swear only by Allah, and rarely.",
        "শুধু আল্লাহর নামে কসম করুন, তাও কম।",
      ],
    ],
    say: ["turning-to-allah", "wronged-myself"],
    read: ["5:89", 3359, 64675],
    next: ["hurt-someone", "i-sinned", "give-charity"],
    help: "imam",
  },
  {
    id: "good-friends",
    group: "people",
    picture: "perfume",
    title: ["Finding good friends", "ভালো বন্ধু পাওয়া"],
    words:
      "friends bad friends bad company peer pressure find muslim friends bondhu kharap songo ভালো বন্ধু খারাপ সঙ্গ বন্ধু নেই",
    first: [
      [
        "A good friend is like someone who carries musk: you always gain something.",
        "ভালো বন্ধু মেশকওয়ালার মতো: কিছু না কিছু সবসময় পান।",
      ],
    ],
    do: [
      [
        "Join something regular: a mosque circle, sport, a course, volunteering.",
        "নিয়মিত কিছুতে যোগ দিন: মসজিদের হালকা, খেলা, কোর্স, সেবামূলক কাজ।",
      ],
      [
        "Be the friend you look for: ask, listen, turn up.",
        "যেমন বন্ধু চান তেমন হোন: খোঁজ নিন, শুনুন, পাশে থাকুন।",
      ],
      [
        "With friends who pull you down, keep kind but shorten the time.",
        "যারা নিচে টানে তাদের সাথে সদয় থাকুন, তবে সময় কমান।",
      ],
    ],
    say: ["loving-allah", "q:wisdom", "turn-our-hearts"],
    read: [3127, 3122, 900166],
    next: ["lonely", "same-sin-again", "backbiting"],
  },
  {
    id: "non-muslim-friends",
    group: "people",
    picture: "greeting",
    title: ["Friends of other faiths", "অন্য ধর্মের বন্ধু ও সহকর্মী"],
    words:
      "non muslim friends colleagues christmas party birthday invitation shake hands celebrate omuslim bondhu অমুসলিম বন্ধু সহকর্মী বড়দিন দাওয়াত জন্মদিন",
    first: [
      [
        "Be fair, warm and honest. The Qur’an praises kindness to those who live with you in peace.",
        "ন্যায়পরায়ণ, আন্তরিক ও সৎ হোন। যারা শান্তিতে থাকে তাদের সাথে সদ্ব্যবহারকে কুরআন সমর্থন করে।",
      ],
    ],
    do: [
      [
        "Accept and give invitations and gifts. Say simply what you do not eat or drink.",
        "দাওয়াত ও উপহার নিন ও দিন। কী খান না বা পান করেন না সহজভাবে বলুন।",
      ],
      [
        "Answer questions about Islam in few words. “I do not know, I will ask” is a good answer.",
        "ইসলাম নিয়ে প্রশ্নের উত্তর অল্প কথায় দিন। “জানি না, জেনে বলব” ভালো উত্তর।",
      ],
    ],
    note: [
      [
        "Taking part in religious celebrations is not allowed; greetings on such days are debated.",
        "ধর্মীয় অনুষ্ঠানে অংশ নেওয়া বৈধ নয়; শুভেচ্ছা জানানো নিয়ে মতভেদ আছে।",
      ],
    ],
    say: ["good-character", "q:ease"],
    read: ["60:8", 900173, 900155],
    next: ["neighbours", "halal-food", "mocked"],
  },
  {
    id: "mocked",
    group: "people",
    picture: "protection",
    title: ["I am mocked for being Muslim", "মুসলিম বলে কটূক্তি করে"],
    words:
      "make fun laugh at me mocked bullied racism discrimination hijab insulted islamophobia bully kotukti boishommo কটূক্তি বৈষম্য বুলিং হিজাব নিয়ে কথা",
    first: [
      [
        "The prophets were mocked too. It says nothing about your worth.",
        "নবীদেরও উপহাস করা হয়েছে। এতে আপনার মূল্য কমে না।",
      ],
    ],
    do: [
      [
        "Stay calm, stay with others, and leave if it feels unsafe.",
        "শান্ত থাকুন, অন্যদের সাথে থাকুন, নিরাপদ না লাগলে সরে যান।",
      ],
      [
        "Write down what happened and tell the school, your employer or the police.",
        "কী হয়েছে লিখে রাখুন এবং স্কুল, কর্মস্থল বা পুলিশকে জানান।",
      ],
      [
        "There are advice centres against discrimination. They cost nothing.",
        "বৈষম্যবিরোধী পরামর্শকেন্দ্র আছে। এতে খরচ নেই।",
      ],
    ],
    say: ["allah-is-enough", "q:courage", "fearing-people"],
    read: ["15:97", "41:34", 6093],
    next: ["afraid", "lonely", "non-muslim-friends"],
  },
  {
    id: "look-away",
    group: "people",
    picture: "heart:dusk",
    title: ["Protecting my eyes online", "অনলাইনে চোখের হেফাজত"],
    words:
      "lower gaze porn internet social media girls boys looking haram online chokh hefajot চোখের হেফাজত পর্ন ইন্টারনেট সোশ্যাল মিডিয়া",
    first: [
      [
        "The first look is not held against you. Look away, and do not take the second.",
        "প্রথম দৃষ্টির জন্য দোষ নেই। চোখ ফিরিয়ে নিন, দ্বিতীয়বার তাকাবেন না।",
      ],
    ],
    do: [
      [
        "No phone in bed or bathroom. Use a filter, and unfollow what pulls you.",
        "বিছানা বা বাথরুমে ফোন নয়। ফিল্টার ব্যবহার করুন, যা টানে তা আনফলো করুন।",
      ],
      [
        "Fast now and then, move your body, and be among people.",
        "মাঝে মাঝে রোজা রাখুন, শরীরচর্চা করুন, মানুষের মাঝে থাকুন।",
      ],
    ],
    say: ["senses-and-heart", "q:sound-heart", "wronged-myself"],
    read: [8902, "24:30", 900131],
    next: ["same-sin-again", "addiction", "want-to-marry"],
  },
  {
    id: "guests",
    group: "people",
    picture: "guest",
    title: ["Guests and invitations", "মেহমান ও দাওয়াত"],
    words:
      "guest visitors invitation invited to eat host dinner what to say to host mehman dawat মেহমান দাওয়াত অতিথি খাওয়ার পর দোয়া",
    first: [
      [
        "Honouring a guest is part of faith.",
        "মেহমানকে সম্মান করা ঈমানের অংশ।",
      ],
    ],
    do: [
      [
        "As a host: be cheerful, serve what you have, do not overspend.",
        "আপ্যায়নকারী হলে: হাসিমুখে থাকুন, যা আছে দিন, বাড়াবাড়ি নয়।",
      ],
      [
        "As a guest: arrive on time, eat with your right hand, pray for the host, and leave in good time.",
        "মেহমান হলে: সময়মতো যান, ডান হাতে খান, মেজবানের জন্য দোয়া করুন, সময়মতো ফিরুন।",
      ],
    ],
    say: ["for-your-host", "iftar-at-hosts", "bless-this-food"],
    read: [5437, 900061, 58120],
    next: ["non-muslim-friends", "halal-food", "neighbours"],
  },
  {
    id: "halal-food",
    group: "daily",
    picture: "food",
    title: ["Is this food halal?", "খাবারটি কি হালাল?"],
    words:
      "halal food eat out restaurant gelatine ingredients meat christian meat e number halal na haram khabar হালাল খাবার রেস্টুরেন্ট জেলাটিন মাংস খাওয়া যাবে",
    first: [
      [
        "Everything is allowed except what is forbidden: pork, blood, animals not slaughtered properly, alcohol.",
        "নিষিদ্ধ ছাড়া সবই হালাল: শূকর, রক্ত, ঠিকমতো জবাই না করা পশু ও মদ।",
      ],
    ],
    do: [
      [
        "Read the ingredients: gelatine, animal fat, alcohol, some E-numbers.",
        "উপাদান পড়ুন: জেলাটিন, পশুর চর্বি, অ্যালকোহল, কিছু ই-নম্বর।",
      ],
      [
        "When unsure, choose fish, eggs, vegetables or something certified.",
        "সন্দেহ হলে মাছ, ডিম, সবজি বা সার্টিফায়েড কিছু নিন।",
      ],
      [
        "Forced by hunger or illness? Then what is needed is allowed.",
        "ক্ষুধা বা অসুস্থতায় বাধ্য হলে প্রয়োজনমতো বৈধ।",
      ],
    ],
    note: [
      [
        "Meat slaughtered by Jews and Christians is judged differently today. Follow your scholars.",
        "আজকের ইহুদি-খ্রিস্টানদের জবাই করা মাংস নিয়ে মতভেদ আছে। আপনার আলেমকে অনুসরণ করুন।",
      ],
    ],
    read: ["5:3", "5:5", 64653],
    links: ["halal"],
    next: ["guests", "at-mistake-ate", "new-muslim"],
  },
  {
    id: "at-mistake-ate",
    group: "daily",
    picture: "mirror",
    title: ["I ate something haram by mistake", "ভুলে হারাম খেয়ে ফেলেছি"],
    words:
      "ate haram by mistake ate pork accidentally drank alcohol by mistake bhule haram kheyechi ভুলে হারাম খেয়েছি শূকর খেয়ে ফেলেছি ভুল করে",
    first: [
      [
        "A mistake is not held against you. You did not know.",
        "ভুলের জন্য ধরা হয় না। আপনি জানতেন না।",
      ],
    ],
    do: [
      [
        "Stop when you notice, rinse your mouth, and ask forgiveness.",
        "টের পেলে থামুন, কুলি করুন ও ক্ষমা চান।",
      ],
      [
        "Your prayers and faith are not lost. Check more carefully next time.",
        "আপনার সালাত ও ঈমান নষ্ট হয়নি। পরেরবার ভালো করে দেখুন।",
      ],
    ],
    say: ["turning-to-allah", "q:mercy"],
    read: ["2:286", "33:5"],
    links: ["halal"],
    next: ["halal-food", "whispers", "i-sinned"],
  },
  {
    id: "storm",
    group: "daily",
    picture: "rain",
    title: ["Storm, earthquake or disaster", "ঝড়, ভূমিকম্প বা দুর্যোগ"],
    words:
      "storm thunder lightning earthquake flood fire disaster heavy rain jhor bhumikompo bonna ঝড় বজ্রপাত ভূমিকম্প বন্যা দুর্যোগ আগুন",
    first: [
      [
        "Get to safety first and follow the warnings.",
        "আগে নিরাপদ জায়গায় যান এবং সতর্কবার্তা মানুন।",
      ],
    ],
    do: [
      [
        "Remember Allah, ask forgiveness, and pray when you can.",
        "আল্লাহকে স্মরণ করুন, ক্ষমা চান, সুযোগ হলে সালাত পড়ুন।",
      ],
      [
        "Then look after neighbours, the old and those alone.",
        "তারপর প্রতিবেশী, বৃদ্ধ ও একা মানুষদের খোঁজ নিন।",
      ],
    ],
    after: [
      [
        "Give or help where people lost their homes.",
        "যারা ঘর হারিয়েছে তাদের দান বা সাহায্য করুন।",
      ],
    ],
    say: ["strong-wind", "too-much-rain", "sudden-death", "distress"],
    read: [3101, 4971, "2:155"],
    next: ["afraid", "give-charity", "be-patient"],
  },
  {
    id: "fortune-teller",
    group: "daily",
    picture: "signs",
    title: ["Horoscopes, amulets and luck", "রাশিফল, তাবিজ ও কুলক্ষণ"],
    words:
      "horoscope fortune teller amulet tabij taweez bad luck superstition palm reading rashifol রাশিফল গণক তাবিজ কুলক্ষণ ভাগ্য জ্যোতিষী",
    first: [
      [
        "Only Allah knows the unseen. No star, stone or number brings luck.",
        "শুধু আল্লাহই গায়েব জানেন। কোনো তারা, পাথর বা সংখ্যা ভাগ্য আনে না।",
      ],
    ],
    do: [
      [
        "For protection use the words of the Qur’an and the Prophet’s ﷺ duas, morning and evening.",
        "সুরক্ষার জন্য কুরআন ও নবী ﷺ-এর দোয়া সকাল-সন্ধ্যা পড়ুন।",
      ],
      [
        "For a decision: think, ask people, pray istikhara.",
        "সিদ্ধান্তের জন্য: ভাবুন, পরামর্শ নিন, ইস্তিখারা করুন।",
      ],
    ],
    avoid: [
      [
        "Do not go to fortune tellers, not even for fun.",
        "গণকের কাছে যাবেন না, মজা করেও নয়।",
      ],
    ],
    note: [
      [
        "Amulets with only Qur’an in them are debated; many scholars advise against them.",
        "শুধু কুরআন লেখা তাবিজ নিয়ে মতভেদ আছে; অনেক আলেম নিরুৎসাহিত করেন।",
      ],
    ],
    say: ["nothing-harms", "q:falaq", "q:nas", "istikhara"],
    read: ["27:65", 3422, 900121],
    links: ["adhkar"],
    next: ["evil-eye", "big-decision", "worried"],
  },
  {
    id: "animals",
    group: "daily",
    picture: "care",
    title: ["Dogs, cats and other animals", "কুকুর, বিড়াল ও অন্যান্য প্রাণী"],
    words:
      "dog cat pet animal keep a dog is dog haram pet died kukur biral posha কুকুর বিড়াল পোষা প্রাণী",
    first: [
      [
        "Kindness to every living thing has a reward.",
        "প্রতিটি প্রাণীর প্রতি দয়ায় সওয়াব আছে।",
      ],
    ],
    do: [
      [
        "Cats are clean and welcome in the home. Give them food and water.",
        "বিড়াল পবিত্র, ঘরে রাখা যায়। খাবার ও পানি দিন।",
      ],
      [
        "A dog may be kept for work, guarding or as an assistance dog. As a pet in the house most scholars advise against it.",
        "কাজ, পাহারা বা সহায়তার জন্য কুকুর রাখা যায়। ঘরে শখে রাখাকে অধিকাংশ আলেম নিরুৎসাহিত করেন।",
      ],
    ],
    avoid: [
      ["Never hurt or neglect an animal.", "কোনো প্রাণীকে কষ্ট বা অবহেলা নয়।"],
    ],
    note: [
      [
        "Its saliva must be washed off before prayer in most schools.",
        "অধিকাংশ মাজহাবে সালাতের আগে এর লালা ধুয়ে ফেলতে হয়।",
      ],
    ],
    read: [10100, 2994, 3143],
    next: ["halal-food", "neighbours", "give-charity"],
  },
  {
    id: "clothing",
    group: "daily",
    picture: "clothes",
    title: ["What should I wear?", "কী পোশাক পরব?"],
    words:
      "!hijab !হিজাব hijab clothes dress modest awrah headscarf start wearing hijab men gold silk beard porda hijab poshak হিজাব পর্দা পোশাক দাড়ি শালীন",
    first: [
      [
        "Modesty is for men and women: loose clothes that cover, without showing off.",
        "শালীনতা নারী-পুরুষ উভয়ের: ঢিলা ও ঢাকা পোশাক, লোক দেখানো ছাড়া।",
      ],
    ],
    do: [
      [
        "Women cover all but face and hands before men who are not close family. Men cover at least from navel to knee.",
        "নারী নিকটাত্মীয় নন এমন পুরুষের সামনে মুখ ও হাত ছাড়া সব ঢাকেন। পুরুষ অন্তত নাভি থেকে হাঁটু ঢাকেন।",
      ],
      [
        "Starting hijab? Take steps you can keep, and find a friend who supports you.",
        "হিজাব শুরু করছেন? ধরে রাখার মতো পদক্ষেপ নিন, পাশে থাকে এমন বন্ধু খুঁজুন।",
      ],
    ],
    avoid: [["Men do not wear gold or silk.", "পুরুষ সোনা বা রেশম পরেন না।"]],
    note: [
      [
        "Covering the face is required by some scholars; most do not require it.",
        "মুখ ঢাকাকে কোনো কোনো আলেম জরুরি বলেন; অধিকাংশ বলেন না।",
      ],
    ],
    say: ["new-clothes", "senses-and-heart"],
    read: [900167, "24:31", "7:26"],
    next: ["mocked", "look-away", "new-muslim"],
  },
  {
    id: "start-of-day",
    group: "daily",
    picture: "morning",
    title: ["Starting the day well", "দিনটি ভালোভাবে শুরু করা"],
    words:
      "!morning !সকালের morning routine start day morning dua productive lazy barakah in time sokal er dua sokale সকালের দোয়া দিন শুরু অলসতা বরকত",
    first: [
      [
        "Fajr, a few minutes of adhkar, then the hardest task first.",
        "ফজর, কয়েক মিনিট যিকির, তারপর সবচেয়ে কঠিন কাজটি আগে।",
      ],
    ],
    do: [
      [
        "Set three aims for the day, not ten.",
        "দিনের জন্য তিনটি লক্ষ্য ঠিক করুন, দশটি নয়।",
      ],
      [
        "Duha: two rak‘ahs once the sun is up.",
        "চাশত: সূর্য ওঠার পর দুই রাকাত।",
      ],
    ],
    say: [
      "wake",
      "morning-trust",
      "nothing-harms",
      "weak-and-lazy",
      "leaving-home",
    ],
    read: [900054, 5493],
    links: ["adhkar/morning", "goals"],
    next: ["wake-for-fajr", "cannot-sleep", "grateful"],
  },
  {
    id: "become-muslim",
    group: "new",
    picture: "light",
    title: ["I want to become a Muslim", "মুসলিম হতে চাই"],
    words:
      "become muslim convert revert shahada how to convert say shahada islam grohon মুসলিম হতে চাই ইসলাম গ্রহণ শাহাদা কালিমা",
    first: [
      [
        "Say it with belief: “Ashhadu an la ilaha illallah, wa ashhadu anna Muhammadan rasulullah.” Then you are a Muslim.",
        "বিশ্বাস নিয়ে বলুন: “আশহাদু আল্লা ইলাহা ইল্লাল্লাহ, ওয়া আশহাদু আন্না মুহাম্মাদান রাসুলুল্লাহ।” তাহলেই আপনি মুসলিম।",
      ],
    ],
    do: [
      [
        "It means: I testify that none deserves worship but Allah, and that Muhammad is the Messenger of Allah.",
        "অর্থ: আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ আল্লাহর রাসুল।",
      ],
      [
        "Take a bath, and visit a mosque so others can welcome you and give you a paper if you need one.",
        "গোসল করুন এবং মসজিদে যান, যাতে অন্যরা স্বাগত জানাতে ও দরকারে সনদ দিতে পারে।",
      ],
      ["Everything before it is forgiven.", "আগের সব গুনাহ ক্ষমা হয়ে যায়।"],
    ],
    avoid: [
      [
        "You need not be perfect first, and you need not change your name.",
        "আগে নিখুঁত হতে হবে না, নামও বদলাতে হবে না।",
      ],
    ],
    say: ["after-wudu", "new-in-islam", "q:straight-path"],
    read: [3446, 65000, "39:53"],
    next: ["new-muslim", "learn-to-pray", "parents-not-muslim"],
  },
  {
    id: "new-muslim",
    group: "new",
    picture: "path:dawn",
    title: [
      "I am new to Islam: where do I start?",
      "নতুন মুসলিম: কোথা থেকে শুরু করব?",
    ],
    words:
      "new muslim revert first steps beginner what to learn first notun muslim নতুন মুসলিম কোথা থেকে শুরু প্রথমে কী শিখব",
    first: [
      [
        "Step by step. The deeds Allah loves most are small and regular.",
        "ধাপে ধাপে। আল্লাহর কাছে সবচেয়ে প্রিয় আমল ছোট কিন্তু নিয়মিত।",
      ],
    ],
    do: [
      [
        "First the prayer: wudu, Al-Fatihah, then one prayer a day until all five.",
        "প্রথমে সালাত: ওজু, ফাতিহা, তারপর দিনে এক ওয়াক্ত থেকে পাঁচ ওয়াক্ত।",
      ],
      [
        "Then food and drink, Ramadan, and Zakat when it applies to you.",
        "তারপর খাবার-পানীয়, রমজান এবং প্রযোজ্য হলে যাকাত।",
      ],
      [
        "Find one person you can ask anything.",
        "এমন একজন মানুষ খুঁজুন যাকে সব জিজ্ঞাসা করা যায়।",
      ],
    ],
    avoid: [
      [
        "Do not take on everything at once, and do not leave your family.",
        "সব একসাথে নেবেন না, পরিবারকেও ছাড়বেন না।",
      ],
    ],
    say: ["new-in-islam", "help-me", "pleased-with-allah", "q:hearts"],
    read: [5795, 65000, 900034],
    links: ["guide", "quran", "alifba"],
    next: ["learn-to-pray", "parents-not-muslim", "halal-food"],
  },
  {
    id: "imam-question",
    group: "new",
    picture: "leader",
    title: ["I need to ask an imam", "ইমামকে জিজ্ঞাসা করতে চাই"],
    words:
      "ask imam scholar fatwa where to find imam question islamic ruling alem imam ke jiggasa ইমাম আলেম ফতোয়া মাসআলা জিজ্ঞাসা",
    first: [
      [
        "For divorce, inheritance, marriage contracts and difficult cases, speak to a person, not an app.",
        "তালাক, উত্তরাধিকার, বিয়ের চুক্তি ও জটিল বিষয়ে মানুষের সাথে কথা বলুন, অ্যাপের সাথে নয়।",
      ],
    ],
    do: [
      [
        "Write your question in a few clear sentences, with dates and what was said.",
        "প্রশ্নটি কয়েকটি পরিষ্কার বাক্যে লিখুন, তারিখ ও যা বলা হয়েছে তাসহ।",
      ],
      [
        "Ask which school he follows, and whether scholars differ.",
        "তিনি কোন মাজহাব অনুসরণ করেন এবং মতভেদ আছে কি না জিজ্ঞাসা করুন।",
      ],
    ],
    avoid: [
      [
        "Do not ask many until one gives the answer you like.",
        "পছন্দের উত্তর না পাওয়া পর্যন্ত অনেককে জিজ্ঞাসা করবেন না।",
      ],
    ],
    read: ["16:43"],
    links: ["imam"],
    next: ["divorce", "inheritance", "doubts"],
  },
];
