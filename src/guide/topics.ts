import { hadithHref } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";
import { t } from "./words.ts";
import type { Bi } from "./words.ts";
import type { School } from "./flow.ts";
import type { Pose } from "./postures.ts";

/** Everything around the five prayers, each on one short page. */
export interface Part {
  title?: Bi;
  /** Short points, or numbered steps when the order matters. */
  items: Bi[];
  ordered?: boolean;
  say?: string[];
  schools?: Partial<Record<School, Bi>>;
  pose?: Pose;
}
export interface GuideTopic {
  title: Bi;
  icon: string;
  group: "start" | "prayers" | "life";
  parts: Part[];
  sources: [string, string][];
}
const s = (book: string, name: string, n: string): [string, string] => [
  `${name} ${n}`,
  hadithHref(`${book}:${n}` as HadithRef),
];
const bukhari = (n: string) => s("bukhari", "Sahih al-Bukhari", n);
const muslim = (n: string) => s("muslim", "Sahih Muslim", n);
const quran = (ref: string): [string, string] => [
  `Qur’an ${ref}`,
  `#quran/${ref.replace(":", "/")}`,
];

export const TOPICS: Record<string, GuideTopic> = {
  before: {
    title: t("Before you pray", "সালাতের আগে"),
    icon: "check",
    group: "start",
    parts: [
      {
        items: [
          t("The prayer’s time has begun.", "সালাতের ওয়াক্ত হয়েছে।"),
          t("You have wudu.", "আপনার ওজু আছে।"),
          t(
            "Your body, clothes and place are clean.",
            "শরীর, কাপড় ও জায়গা পবিত্র।",
          ),
          t(
            "Men cover at least from navel to knee, and the shoulders. Women cover everything but face and hands.",
            "পুরুষ অন্তত নাভি থেকে হাঁটু এবং কাঁধ ঢাকবেন। নারী মুখ ও হাত ছাড়া সব ঢাকবেন।",
          ),
          t("You face the Qibla.", "কিবলামুখী হয়েছেন।"),
          t(
            "You know in your heart which prayer it is.",
            "মনে জানেন কোন সালাত পড়ছেন।",
          ),
        ],
      },
    ],
    sources: [quran("4:103"), quran("5:6"), quran("2:144"), bukhari("359")],
  },
  breaks: {
    title: t("What breaks wudu and prayer", "যা ওজু ও সালাত ভাঙে"),
    icon: "ban",
    group: "start",
    parts: [
      {
        title: t("Wudu", "ওজু"),
        items: [
          t(
            "Going to the toilet, or passing wind.",
            "প্রস্রাব-পায়খানা বা বায়ু বের হলে।",
          ),
          t(
            "Deep sleep lying down, or fainting.",
            "শুয়ে গভীর ঘুম বা অজ্ঞান হলে।",
          ),
          t("A doubt alone does not break it.", "শুধু সন্দেহে ওজু ভাঙে না।"),
        ],
        schools: {
          hanafi: t(
            "Flowing blood and vomiting a mouthful also break it. Touching a woman does not.",
            "প্রবাহিত রক্ত ও মুখভরা বমিতেও ভাঙে। নারীকে স্পর্শে ভাঙে না।",
          ),
          shafii: t(
            "Skin contact between a man and a woman who could marry, and touching the private parts with the palm, also break it.",
            "বিয়ে বৈধ এমন নারী-পুরুষের ত্বকের স্পর্শ এবং হাতের তালু দিয়ে লজ্জাস্থান স্পর্শেও ভাঙে।",
          ),
          maliki: t(
            "Touching with desire, and a man touching his private part with the palm, also break it.",
            "কামভাবসহ স্পর্শ এবং তালু দিয়ে পুরুষের লজ্জাস্থান স্পর্শেও ভাঙে।",
          ),
          hanbali: t(
            "Touching with desire, touching the private parts, and eating camel meat also break it.",
            "কামভাবসহ স্পর্শ, লজ্জাস্থান স্পর্শ এবং উটের গোশত খেলেও ভাঙে।",
          ),
        },
      },
      {
        title: t("Prayer", "সালাত"),
        items: [
          t("Losing your wudu.", "ওজু চলে গেলে।"),
          t(
            "Talking on purpose, or laughing aloud.",
            "ইচ্ছা করে কথা বললে বা শব্দ করে হাসলে।",
          ),
          t("Eating or drinking.", "খেলে বা পান করলে।"),
          t(
            "Turning the chest away from the Qibla.",
            "বুক কিবলা থেকে ঘুরে গেলে।",
          ),
          t(
            "Many movements that are not part of the prayer.",
            "সালাতের বাইরের অনেক নড়াচড়া করলে।",
          ),
          t(
            "Leaving out a required part on purpose.",
            "ইচ্ছা করে কোনো ফরজ ছেড়ে দিলে।",
          ),
        ],
      },
    ],
    sources: [bukhari("135"), bukhari("137"), muslim("537a")],
  },
  ghusl: {
    title: t("Ghusl, the full bath", "ফরজ গোসল"),
    icon: "droplets",
    group: "start",
    parts: [
      {
        title: t("Needed after", "যখন ফরজ"),
        items: [
          t("Sexual intercourse, or ejaculation.", "সহবাস বা বীর্যপাত।"),
          t(
            "The end of menstruation or bleeding after birth.",
            "হায়েজ বা নিফাস শেষ হলে।",
          ),
        ],
      },
      {
        title: t("How", "যেভাবে"),
        ordered: true,
        pose: "wash-start",
        items: [
          t(
            "Intend ghusl and say Bismillah.",
            "গোসলের নিয়ত করে বিসমিল্লাহ বলুন।",
          ),
          t(
            "Wash your hands and private parts.",
            "হাত ও লজ্জাস্থান ধুয়ে নিন।",
          ),
          t(
            "Make wudu, with rinsing of mouth and nose.",
            "কুলি ও নাকে পানিসহ ওজু করুন।",
          ),
          t(
            "Pour water over your head 3 times, down to the roots.",
            "মাথায় ৩ বার পানি ঢালুন, চুলের গোড়া পর্যন্ত।",
          ),
          t(
            "Wash the right side, then the left, until no place is dry.",
            "ডান পাশ, পরে বাঁ পাশ ধুয়ে নিন; কোথাও যেন শুকনো না থাকে।",
          ),
        ],
      },
    ],
    sources: [quran("5:6"), bukhari("248"), bukhari("272")],
  },
  tayammum: {
    title: t("Tayammum, without water", "তায়াম্মুম, পানি ছাড়া"),
    icon: "globe",
    group: "start",
    parts: [
      {
        title: t("Allowed when", "যখন জায়েজ"),
        items: [
          t("There is no water.", "পানি না থাকলে।"),
          t(
            "Water would harm you or slow your healing.",
            "পানি ক্ষতি করলে বা সুস্থ হতে দেরি করালে।",
          ),
        ],
      },
      {
        title: t("How", "যেভাবে"),
        ordered: true,
        pose: "earth",
        items: [
          t("Intend it and say Bismillah.", "নিয়ত করে বিসমিল্লাহ বলুন।"),
          t(
            "Touch clean earth with both palms and blow off the dust.",
            "দুই তালু পবিত্র মাটিতে রাখুন ও ধুলা ঝেড়ে ফেলুন।",
          ),
          t("Wipe your face once.", "মুখ একবার মাসেহ করুন।"),
          t("Wipe your hands.", "দুই হাত মাসেহ করুন।"),
        ],
        schools: {
          hanafi: t(
            "Touch the earth a second time and wipe the arms up to and with the elbows.",
            "আবার মাটিতে হাত রেখে কনুইসহ দুই হাত মাসেহ করুন।",
          ),
          shafii: t(
            "Touch the earth a second time and wipe the arms up to and with the elbows. Make it new for each fard prayer.",
            "আবার মাটিতে হাত রেখে কনুইসহ দুই হাত মাসেহ করুন। প্রতি ফরজের জন্য নতুন করে করুন।",
          ),
          maliki: t(
            "The hands to the wrists are required; to the elbows is sunnah. Make it new for each fard prayer.",
            "কবজি পর্যন্ত ফরজ, কনুই পর্যন্ত সুন্নাহ। প্রতি ফরজের জন্য নতুন করে করুন।",
          ),
          hanbali: t(
            "One touch is enough for the face and the hands to the wrists.",
            "একবারেই মুখ ও কবজি পর্যন্ত হাত মাসেহ করলে চলে।",
          ),
        },
      },
    ],
    sources: [quran("5:6"), bukhari("338")],
  },
  jamaah: {
    title: t("Praying behind an imam", "ইমামের পেছনে সালাত"),
    icon: "users-round",
    group: "prayers",
    parts: [
      {
        items: [
          t(
            "Stand in a straight row with no gaps.",
            "ফাঁক না রেখে সোজা কাতারে দাঁড়ান।",
          ),
          t(
            "Intend to follow the imam and begin after his takbir.",
            "ইমামের অনুসরণের নিয়ত করে তাঁর তাকবিরের পর শুরু করুন।",
          ),
          t(
            "Move after the imam, never before him.",
            "ইমামের পরে নড়ুন, কখনো আগে নয়।",
          ),
          t(
            "When he says “Sami‘allāhu liman ḥamidah”, say “Rabbanā wa lakal-ḥamd”.",
            "তিনি “সামিআল্লাহু লিমান হামিদাহ” বললে আপনি “রাব্বানা ওয়া লাকাল হামদ” বলুন।",
          ),
        ],
        schools: {
          hanafi: t(
            "Do not recite behind the imam; listen or stay silent.",
            "ইমামের পেছনে কিরাত পড়বেন না; শুনুন বা চুপ থাকুন।",
          ),
          shafii: t(
            "Recite Al-Fatihah yourself in every rak‘ah.",
            "প্রতি রাকাতে নিজে সূরা ফাতিহা পড়ুন।",
          ),
          maliki: t(
            "Listen when he recites aloud; recite when he is quiet.",
            "তিনি জোরে পড়লে শুনুন; আস্তে পড়লে নিজে পড়ুন।",
          ),
          hanbali: t(
            "Listen when he recites aloud; recite when he is quiet.",
            "তিনি জোরে পড়লে শুনুন; আস্তে পড়লে নিজে পড়ুন।",
          ),
        },
      },
      {
        title: t("If you come late", "দেরিতে এলে"),
        items: [
          t(
            "Say takbir standing and join him where he is.",
            "দাঁড়িয়ে তাকবির বলে তিনি যেখানে আছেন সেখানে যোগ দিন।",
          ),
          t(
            "If you reach him in ruku, you have that rak‘ah.",
            "রুকুতে পেলে সেই রাকাত পেয়ে গেলেন।",
          ),
          t(
            "After his salam, stand up and pray what you missed.",
            "তাঁর সালামের পর উঠে বাকি রাকাত পড়ুন।",
          ),
        ],
      },
    ],
    sources: [
      bukhari("722"),
      bukhari("756"),
      bukhari("636"),
      ["Abu Dawud 893", hadithHref("abudawud:893")],
    ],
  },
  friday: {
    title: t("Jumu‘ah, Friday prayer", "জুমার সালাত"),
    icon: "landmark",
    group: "prayers",
    parts: [
      {
        ordered: true,
        items: [
          t(
            "Bathe, wear good clothes and come early.",
            "গোসল করে ভালো পোশাক পরে আগে আসুন।",
          ),
          t(
            "Pray 2 rak‘ahs when you enter the mosque.",
            "মসজিদে ঢুকে ২ রাকাত পড়ুন।",
          ),
          t(
            "Sit and listen to both parts of the sermon in silence.",
            "চুপ করে দুই খুতবা শুনুন।",
          ),
          t(
            "Pray 2 rak‘ahs behind the imam. He recites aloud.",
            "ইমামের পেছনে ২ রাকাত পড়ুন। তিনি জোরে পড়েন।",
          ),
          t(
            "Pray 4 or 2 sunnah rak‘ahs afterwards.",
            "পরে ৪ বা ২ রাকাত সুন্নাহ পড়ুন।",
          ),
        ],
      },
      {
        title: t("If you miss it", "জুমা না পেলে"),
        items: [
          t(
            "Pray the 4 rak‘ahs of Dhuhr instead.",
            "এর বদলে যোহরের ৪ রাকাত পড়ুন।",
          ),
          t(
            "If you catch one full rak‘ah with the imam, add one more.",
            "ইমামের সাথে এক রাকাত পেলে আরও এক রাকাত যোগ করুন।",
          ),
        ],
      },
    ],
    sources: [
      quran("62:9"),
      bukhari("877"),
      bukhari("934"),
      muslim("881a"),
      muslim("882a"),
    ],
  },
  eid: {
    title: t("Eid prayer", "ঈদের সালাত"),
    icon: "sparkles",
    group: "prayers",
    parts: [
      {
        items: [
          t(
            "2 rak‘ahs in congregation, after the sun has risen. No adhan and no iqamah.",
            "সূর্য ওঠার পর জামাতে ২ রাকাত। আযান ও ইকামত নেই।",
          ),
          t(
            "Extra takbirs are said, raising the hands.",
            "হাত তুলে অতিরিক্ত তাকবির বলা হয়।",
          ),
          t("The sermon comes after the prayer.", "খুতবা সালাতের পরে।"),
        ],
        schools: {
          hanafi: t(
            "3 extra takbirs in the first rak‘ah before reciting, and 3 in the second after reciting, before ruku. The prayer is wajib.",
            "প্রথম রাকাতে কিরাতের আগে ৩টি এবং দ্বিতীয় রাকাতে কিরাতের পরে, রুকুর আগে ৩টি অতিরিক্ত তাকবির। এই সালাত ওয়াজিব।",
          ),
          shafii: t(
            "7 extra takbirs in the first rak‘ah and 5 in the second, before reciting.",
            "প্রথম রাকাতে ৭টি ও দ্বিতীয় রাকাতে ৫টি অতিরিক্ত তাকবির, কিরাতের আগে।",
          ),
          maliki: t(
            "6 extra takbirs in the first rak‘ah and 5 in the second, before reciting. Hands are raised only at the first.",
            "প্রথম রাকাতে ৬টি ও দ্বিতীয় রাকাতে ৫টি অতিরিক্ত তাকবির, কিরাতের আগে। শুধু প্রথমবার হাত তোলা হয়।",
          ),
          hanbali: t(
            "6 extra takbirs in the first rak‘ah and 5 in the second, before reciting.",
            "প্রথম রাকাতে ৬টি ও দ্বিতীয় রাকাতে ৫টি অতিরিক্ত তাকবির, কিরাতের আগে।",
          ),
        },
        say: ["eidTakbir"],
      },
    ],
    sources: [
      bukhari("956"),
      bukhari("962"),
      ["Abu Dawud 1149", hadithHref("abudawud:1149")],
    ],
  },
  janazah: {
    title: t("Janazah, funeral prayer", "জানাজার সালাত"),
    icon: "hand-heart",
    group: "prayers",
    parts: [
      {
        items: [
          t(
            "It is prayed standing. There is no ruku and no sujud. Four takbirs:",
            "দাঁড়িয়ে পড়া হয়। রুকু ও সিজদা নেই। চার তাকবির:",
          ),
        ],
      },
      {
        ordered: true,
        pose: "fold",
        items: [
          t(
            "After the 1st takbir: praise of Allah or Al-Fatihah.",
            "১ম তাকবিরের পর: সানা বা সূরা ফাতিহা।",
          ),
          t("After the 2nd: Durud Ibrahim.", "২য় তাকবিরের পর: দরুদে ইবরাহিম।"),
          t(
            "After the 3rd: dua for the dead.",
            "৩য় তাকবিরের পর: মৃতের জন্য দোয়া।",
          ),
          t(
            "After the 4th: a short pause, then salam.",
            "৪র্থ তাকবিরের পর: একটু থেমে সালাম।",
          ),
        ],
        schools: {
          hanafi: t(
            "Say the opening praise after the 1st takbir. Raise the hands only at the first. Two salams.",
            "১ম তাকবিরের পর সানা পড়ুন। শুধু প্রথমবার হাত তুলুন। দুই সালাম।",
          ),
          shafii: t(
            "Al-Fatihah is required. Raise the hands at every takbir. Two salams.",
            "সূরা ফাতিহা ফরজ। প্রতি তাকবিরে হাত তুলুন। দুই সালাম।",
          ),
          maliki: t(
            "Praise and dua after each takbir. Raise the hands at the first. One salam.",
            "প্রতি তাকবিরের পর প্রশংসা ও দোয়া। প্রথমবার হাত তুলুন। এক সালাম।",
          ),
          hanbali: t(
            "Al-Fatihah is required. Raise the hands at every takbir. One salam to the right.",
            "সূরা ফাতিহা ফরজ। প্রতি তাকবিরে হাত তুলুন। ডানে এক সালাম।",
          ),
        },
        say: ["janazah"],
      },
    ],
    sources: [
      bukhari("1333"),
      bukhari("1335"),
      ["at-Tirmidhi 1024", hadithHref("tirmidhi:1024")],
    ],
  },
  extra: {
    title: t("Voluntary prayers", "নফল সালাত"),
    icon: "star",
    group: "prayers",
    parts: [
      {
        items: [
          t(
            "Tahajjud: in the last part of the night, 2 by 2.",
            "তাহাজ্জুদ: রাতের শেষ ভাগে, দুই দুই রাকাত।",
          ),
          t(
            "Duha: 2 to 8 rak‘ahs, from about 15 minutes after sunrise until just before midday.",
            "চাশত: ২ থেকে ৮ রাকাত, সূর্যোদয়ের প্রায় ১৫ মিনিট পর থেকে দ্বিপ্রহরের একটু আগে পর্যন্ত।",
          ),
          t(
            "Tarawih: every night of Ramadan after Isha.",
            "তারাবি: রমজানের প্রতি রাতে ইশার পর।",
          ),
          t(
            "Istikharah: 2 rak‘ahs and a dua when you must decide.",
            "ইস্তিখারা: সিদ্ধান্তের সময় ২ রাকাত ও দোয়া।",
          ),
          t(
            "Greeting the mosque: 2 rak‘ahs before you sit.",
            "তাহিয়্যাতুল মসজিদ: বসার আগে ২ রাকাত।",
          ),
        ],
      },
    ],
    sources: [
      bukhari("990"),
      bukhari("1145"),
      bukhari("1162"),
      bukhari("1163"),
      muslim("720"),
    ],
  },
  times: {
    title: t("When not to pray", "কখন সালাত নয়"),
    icon: "ban",
    group: "life",
    parts: [
      {
        title: t(
          "Three short times, no prayer",
          "তিনটি সংক্ষিপ্ত সময়, কোনো সালাত নয়",
        ),
        items: [
          t(
            "While the sun rises, until it is up (about 15 minutes).",
            "সূর্য ওঠার সময়, পুরো ওঠা পর্যন্ত (প্রায় ১৫ মিনিট)।",
          ),
          t(
            "When the sun is at its highest, just before Dhuhr.",
            "সূর্য ঠিক মাথার উপরে, যোহরের একটু আগে।",
          ),
          t(
            "While the sun turns yellow and sets. Today’s Asr may still be prayed.",
            "সূর্য হলুদ হয়ে ডোবার সময়। আজকের আসর তখনো পড়া যাবে।",
          ),
        ],
      },
      {
        title: t("No voluntary prayers", "নফল সালাত নয়"),
        items: [
          t("After Fajr until the sun is up.", "ফজরের পর সূর্য ওঠা পর্যন্ত।"),
          t("After Asr until Maghrib.", "আসরের পর মাগরিব পর্যন্ত।"),
        ],
        schools: {
          shafii: t(
            "A prayer with a reason, such as greeting the mosque or a missed prayer, is allowed at these times.",
            "কারণ আছে এমন সালাত, যেমন তাহিয়্যাতুল মসজিদ বা কাজা, এ সময়ে জায়েজ।",
          ),
          hanafi: t(
            "Missed fard prayers may be made up after Fajr and Asr, but not in the three short times.",
            "ফজর ও আসরের পর কাজা ফরজ পড়া যায়, তবে তিনটি সংক্ষিপ্ত সময়ে নয়।",
          ),
          maliki: t(
            "Missed fard prayers may be made up at any time.",
            "কাজা ফরজ যেকোনো সময় পড়া যায়।",
          ),
          hanbali: t(
            "Missed fard prayers may be made up at any time.",
            "কাজা ফরজ যেকোনো সময় পড়া যায়।",
          ),
        },
      },
    ],
    sources: [
      ["Sahih Muslim 831", "#hadith/10604"],
      bukhari("586"),
      bukhari("579"),
    ],
  },
  mistakes: {
    title: t("If you make a mistake", "ভুল হলে"),
    icon: "history",
    group: "life",
    parts: [
      {
        items: [
          t(
            "Unsure how many rak‘ahs? Go with the lower number and finish.",
            "কত রাকাত হলো সন্দেহ হলে কম সংখ্যাটি ধরে শেষ করুন।",
          ),
          t(
            "Forgot a required part, such as a ruku? That rak‘ah must be prayed again.",
            "রুকুর মতো কোনো ফরজ ভুলে গেলে সেই রাকাত আবার পড়তে হবে।",
          ),
          t(
            "Forgot the first sitting, or added something? Make two extra sujud for forgetfulness (sahw).",
            "প্রথম বৈঠক ভুলে গেলে বা কিছু বাড়তি করলে দুইটি সাহু সিজদা দিন।",
          ),
        ],
      },
      {
        title: t("Sujud for forgetfulness", "সাহু সিজদা"),
        pose: "sujud",
        items: [t("Two sujud, as in the prayer.", "সালাতের মতোই দুইটি সিজদা।")],
        schools: {
          hanafi: t(
            "After At-tahiyyat in the last sitting, say one salam to the right, make two sujud, then sit for At-tahiyyat, Durud and dua again and end with salam.",
            "শেষ বৈঠকে আত্তাহিয়্যাতুর পর ডানে এক সালাম দিয়ে দুই সিজদা দিন, তারপর আবার আত্তাহিয়্যাতু, দরুদ ও দোয়া পড়ে সালাম ফেরান।",
          ),
          shafii: t(
            "Make the two sujud just before the salam.",
            "সালামের ঠিক আগে দুই সিজদা দিন।",
          ),
          maliki: t(
            "Before the salam if you left something out; after it if you added something.",
            "কিছু বাদ পড়লে সালামের আগে, কিছু বাড়তি হলে সালামের পরে।",
          ),
          hanbali: t(
            "Usually before the salam; after it if you ended the prayer too early.",
            "সাধারণত সালামের আগে; ভুলে আগে সালাম ফেরালে পরে।",
          ),
        },
      },
    ],
    sources: [muslim("571a"), bukhari("1224"), bukhari("1227")],
  },
  missed: {
    title: t("Missed prayers", "কাজা সালাত"),
    icon: "clock",
    group: "life",
    parts: [
      {
        items: [
          t(
            "Pray it as soon as you wake up or remember.",
            "ঘুম ভাঙলে বা মনে পড়লেই পড়ে নিন।",
          ),
          t(
            "Pray it with the same number of rak‘ahs, in order.",
            "একই রাকাত সংখ্যায়, ধারাবাহিকভাবে পড়ুন।",
          ),
          t(
            "If you missed prayers for years, make them up bit by bit, for example one with every prayer.",
            "বহু বছরের কাজা থাকলে একটু একটু করে পড়ুন, যেমন প্রতি সালাতের সাথে একটি।",
          ),
          t(
            "Women do not make up prayers missed during menstruation or bleeding after birth.",
            "হায়েজ ও নিফাসের সময়ের সালাত নারীদের কাজা করতে হয় না।",
          ),
        ],
      },
    ],
    sources: [bukhari("597"), muslim("684a"), bukhari("321")],
  },
  travel: {
    title: t("On a journey", "সফরে"),
    icon: "map-pin",
    group: "life",
    parts: [
      {
        items: [
          t(
            "On a journey of about 80 km or more, pray Dhuhr, Asr and Isha as 2 rak‘ahs.",
            "প্রায় ৮০ কিমি বা বেশি সফরে যোহর, আসর ও ইশা ২ রাকাত পড়ুন।",
          ),
          t(
            "Fajr stays 2 and Maghrib stays 3.",
            "ফজর ২ ও মাগরিব ৩ রাকাতই থাকে।",
          ),
          t(
            "Behind a resident imam, pray the full number.",
            "মুকিম ইমামের পেছনে পূর্ণ রাকাত পড়ুন।",
          ),
        ],
        schools: {
          hanafi: t(
            "Shortening is required, as long as you stay fewer than 15 days in one place. Prayers are not joined except at Hajj.",
            "এক জায়গায় ১৫ দিনের কম থাকলে কসর ওয়াজিব। হজ ছাড়া দুই সালাত একত্র করা হয় না।",
          ),
          shafii: t(
            "Shortening is allowed for stays under 4 days. Dhuhr with Asr and Maghrib with Isha may be joined.",
            "৪ দিনের কম থাকলে কসর জায়েজ। যোহর-আসর ও মাগরিব-ইশা একত্র করা যায়।",
          ),
          maliki: t(
            "Shortening is a strong sunnah for stays under 4 days. Prayers may be joined when needed.",
            "৪ দিনের কম থাকলে কসর জোরালো সুন্নাহ। প্রয়োজনে একত্র করা যায়।",
          ),
          hanbali: t(
            "Shortening is best for stays up to 4 days. Prayers may be joined.",
            "৪ দিন পর্যন্ত থাকলে কসর উত্তম। একত্র করা যায়।",
          ),
        },
      },
    ],
    sources: [quran("4:101"), bukhari("1090"), bukhari("1112"), muslim("705a")],
  },
  ill: {
    title: t("When you are ill", "অসুস্থ হলে"),
    icon: "house",
    group: "life",
    parts: [
      {
        items: [
          t(
            "Stand if you can. If not, sit. If not, lie on your side.",
            "পারলে দাঁড়ান। না পারলে বসুন। তাও না পারলে কাত হয়ে শুয়ে পড়ুন।",
          ),
          t(
            "Bow with your head, and a little lower for sujud.",
            "মাথা দিয়ে ইশারায় রুকু করুন, সিজদার জন্য একটু বেশি নিচু করুন।",
          ),
          t(
            "If you cannot face the Qibla, face where you can.",
            "কিবলামুখী হতে না পারলে যেদিকে পারেন ফিরুন।",
          ),
          t(
            "If water harms you, make tayammum.",
            "পানি ক্ষতি করলে তায়াম্মুম করুন।",
          ),
        ],
      },
    ],
    sources: [bukhari("1117"), quran("2:286")],
  },
};

/** Rak‘ahs through the day: sunnah before, fard, sunnah after. */
export const RAKAHS: Record<
  School,
  [prayer: string, before: string, fard: number, after: string][]
> = {
  hanafi: [
    ["fajr", "2", 2, ""],
    ["dhuhr", "4", 4, "2"],
    ["asr", "(4)", 4, ""],
    ["maghrib", "", 3, "2"],
    ["isha", "(4)", 4, "2"],
    ["witr", "", 3, ""],
  ],
  shafii: [
    ["fajr", "2", 2, ""],
    ["dhuhr", "2", 4, "2"],
    ["asr", "(4)", 4, ""],
    ["maghrib", "(2)", 3, "2"],
    ["isha", "(2)", 4, "2"],
    ["witr", "2", 1, ""],
  ],
  maliki: [
    ["fajr", "2", 2, ""],
    ["dhuhr", "(4)", 4, "(4)"],
    ["asr", "(4)", 4, ""],
    ["maghrib", "", 3, "(2)"],
    ["isha", "", 4, "(2)"],
    ["witr", "2", 1, ""],
  ],
  hanbali: [
    ["fajr", "2", 2, ""],
    ["dhuhr", "2", 4, "2"],
    ["asr", "(4)", 4, ""],
    ["maghrib", "", 3, "2"],
    ["isha", "", 4, "2"],
    ["witr", "2", 1, ""],
  ],
};
