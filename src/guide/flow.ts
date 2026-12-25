import { t } from "./words.ts";
import type { Bi } from "./words.ts";
import type { Hands, Pose, Who } from "./postures.ts";

/**
 * Every prayer step by step, for a person praying alone, in the way each of
 * the four Sunni schools teaches it. Differences come only from RULES.
 */
export type School = "hanafi" | "shafii" | "maliki" | "hanbali";
export type PrayerKey = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha" | "witr";
export const SCHOOLS: [School, Bi][] = [
  ["hanafi", t("Hanafi", "হানাফি")],
  ["shafii", t("Shafi‘i", "শাফেয়ি")],
  ["maliki", t("Maliki", "মালিকি")],
  ["hanbali", t("Hanbali", "হাম্বলি")],
];
export const PRAYERS: Record<PrayerKey, { name: Bi; fard: number }> = {
  fajr: { name: t("Fajr", "ফজর"), fard: 2 },
  dhuhr: { name: t("Dhuhr", "যোহর"), fard: 4 },
  asr: { name: t("Asr", "আসর"), fard: 4 },
  maghrib: { name: t("Maghrib", "মাগরিব"), fard: 3 },
  isha: { name: t("Isha", "ইশা"), fard: 4 },
  witr: { name: t("Witr", "বিতর"), fard: 0 },
};
export interface Step {
  pose: Pose;
  title: Bi;
  body: Bi;
  /** Keys of the words to say, in order. */
  say: string[];
  times?: number;
  rakah: number;
  hands?: Hands;
  ears?: boolean;
  low?: boolean;
}
interface Rules {
  /** Hands go up at more than the opening takbir. */
  raises: boolean;
  /** …and also when standing up from the first sitting. */
  raisesThird: boolean;
  ears: Record<Who, boolean>;
  hands: Record<Who, Hands>;
  opening: string | null;
  basmala: "quiet" | "aloud" | "none";
  amin: "quiet" | "aloud";
  tashahhud: string;
  /** Sitting on the floor: which sittings, by school. */
  low: "never" | "last" | "always";
  salams: 1 | 2;
  fajrQunut: "none" | "before" | "after";
}
export const RULES: Record<School, Rules> = {
  hanafi: {
    raises: false,
    raisesThird: false,
    ears: { man: true, woman: false },
    hands: { man: "navel", woman: "chest" },
    opening: "opening",
    basmala: "quiet",
    amin: "quiet",
    tashahhud: "tashahhud",
    low: "never",
    salams: 2,
    fajrQunut: "none",
  },
  shafii: {
    raises: true,
    raisesThird: true,
    ears: { man: true, woman: true },
    hands: { man: "belly", woman: "belly" },
    opening: "openingFace",
    basmala: "aloud",
    amin: "aloud",
    tashahhud: "tashahhudShafii",
    low: "last",
    salams: 2,
    fajrQunut: "after",
  },
  maliki: {
    raises: false,
    raisesThird: false,
    ears: { man: false, woman: false },
    hands: { man: "sides", woman: "sides" },
    opening: null,
    basmala: "none",
    amin: "quiet",
    tashahhud: "tashahhudMaliki",
    low: "always",
    salams: 1,
    fajrQunut: "before",
  },
  hanbali: {
    raises: true,
    raisesThird: false,
    ears: { man: false, woman: false },
    hands: { man: "navel", woman: "navel" },
    opening: "opening",
    basmala: "quiet",
    amin: "aloud",
    tashahhud: "tashahhud",
    low: "last",
    salams: 2,
    fajrQunut: "none",
  },
};

const HANDS_TEXT: Record<Hands, Bi> = {
  navel: t(
    "Right hand over left, below the navel.",
    "ডান হাত বাঁ হাতের ওপর, নাভির নিচে।",
  ),
  belly: t(
    "Right hand over left, above the navel and below the chest.",
    "ডান হাত বাঁ হাতের ওপর, নাভির ওপরে ও বুকের নিচে।",
  ),
  chest: t(
    "Right hand over left, on the chest.",
    "ডান হাত বাঁ হাতের ওপর, বুকে।",
  ),
  sides: t("Let your arms hang at your sides.", "দুই হাত পাশে ঝুলিয়ে রাখুন।"),
};
const add = (a: Bi, b: Bi): Bi => t(`${a.en} ${b.en}`, `${a.bn} ${b.bn}`);

export function buildPrayer(
  prayer: PrayerKey,
  school: School,
  who: Who,
): Step[] {
  const rules = RULES[school];
  const steps: Step[] = [];
  const witr = prayer === "witr";
  const count = witr ? (school === "hanafi" ? 3 : 1) : PRAYERS[prayer].fard;
  const hands = rules.hands[who];
  const ears = rules.ears[who];
  const loud = prayer === "fajr" || prayer === "maghrib" || prayer === "isha";
  const name = PRAYERS[prayer].name;
  let rakah = 1;
  const step = (
    pose: Pose,
    title: Bi,
    body: Bi,
    say: string[] = [],
    more: Partial<Step> = {},
  ) => steps.push({ pose, title, body, say, rakah, hands, ears, ...more });
  const goes = t(
    "Say Allāhu akbar as you go down.",
    "নামতে নামতে আল্লাহু আকবার বলুন।",
  );
  const comes = t(
    "Say Allāhu akbar as you come up.",
    "উঠতে উঠতে আল্লাহু আকবার বলুন।",
  );
  const lift = t(
    ears
      ? "Raise your hands to your ears."
      : "Raise your hands to your shoulders.",
    ears ? "দুই হাত কান পর্যন্ত তুলুন।" : "দুই হাত কাঁধ পর্যন্ত তুলুন।",
  );

  step(
    "stand",
    t("Stand and intend", "দাঁড়ান ও নিয়ত করুন"),
    add(
      t("Face the Qibla.", "কিবলামুখী হোন।"),
      witr
        ? school === "hanafi"
          ? t(
              "In your heart, intend 3 rak‘ahs of Witr.",
              "মনে মনে ৩ রাকাত বিতরের নিয়ত করুন।",
            )
          : t(
              "First pray 2 rak‘ahs and end them with salam. Then intend 1 rak‘ah of Witr.",
              "আগে ২ রাকাত পড়ে সালাম ফেরান। তারপর ১ রাকাত বিতরের নিয়ত করুন।",
            )
        : t(
            `In your heart, intend the ${count} fard rak‘ahs of ${name.en}.`,
            `মনে মনে ${name.bn} সালাতের ${bnNumber(count)} রাকাত ফরজের নিয়ত করুন।`,
          ),
    ),
  );
  step("raise", t("Begin", "শুরু করুন"), lift, ["takbir"]);

  for (rakah = 1; rakah <= count; rakah++) {
    const first = rakah === 1;
    const surah = rakah <= 2 || witr;
    if (first)
      step(
        "fold",
        t("Fold your hands", "হাত বাঁধুন"),
        rules.opening
          ? add(HANDS_TEXT[hands], t("Say this quietly.", "আস্তে পড়ুন।"))
          : HANDS_TEXT[hands],
        rules.opening ? [rules.opening] : [],
      );
    if (first && hands === "sides" && !rules.opening)
      steps[steps.length - 1].title = t("Lower your arms", "হাত নামান");
    const voice =
      loud && surah && !witr
        ? t(
            who === "man"
              ? "You may recite aloud here."
              : "Recite so that only you can hear.",
            who === "man"
              ? "এখানে জোরে পড়তে পারেন।"
              : "শুধু নিজে শোনেন এমনভাবে পড়ুন।",
          )
        : t("Recite quietly.", "আস্তে পড়ুন।");
    const amin =
      loud && surah && !witr && rules.amin === "aloud" && who === "man"
        ? t("Say Amin aloud as well.", "আমিনও জোরে বলুন।")
        : null;
    const heard = amin ? add(voice, amin) : voice;
    const words = [
      ...(first && rules.basmala !== "none" ? ["refuge"] : []),
      rules.basmala === "none" ? "fatihaOnly" : "fatiha",
      "ameen",
    ];
    step(
      "fold",
      t("Recite Al-Fatihah", "সূরা ফাতিহা পড়ুন"),
      rules.basmala === "none"
        ? add(
            t(
              "In this school you start without Bismillah.",
              "এই মাযহাবে বিসমিল্লাহ ছাড়া শুরু করা হয়।",
            ),
            heard,
          )
        : school === "hanafi" && rakah > 2 && !witr
          ? add(
              t(
                "Al-Fatihah is recommended here, not required.",
                "এখানে ফাতিহা উত্তম, আবশ্যক নয়।",
              ),
              heard,
            )
          : heard,
      words,
    );
    if (surah)
      step(
        "fold",
        t("Recite another surah", "আরেকটি সূরা পড়ুন"),
        t(
          "Any surah, or a few verses. A short one is enough.",
          "যেকোনো সূরা বা কয়েকটি আয়াত। ছোট হলেও চলবে।",
        ),
        [rakah === 1 ? "kawthar" : "ikhlas"],
      );
    if (witr && school === "hanafi" && rakah === 3) {
      step("raise", t("Takbir before Qunut", "কুনুতের আগে তাকবির"), lift, [
        "takbir",
      ]);
      step(
        "fold",
        t("Dua Qunut", "দোয়া কুনুত"),
        add(HANDS_TEXT[hands], t("Say it quietly.", "আস্তে পড়ুন।")),
        ["qunutHanafi"],
      );
    }
    if (prayer === "fajr" && rakah === 2 && rules.fajrQunut === "before")
      step(
        "fold",
        t("Qunut", "কুনুত"),
        t("Before you bow, say this quietly.", "রুকুর আগে আস্তে এটি পড়ুন।"),
        ["qunutHanafi"],
      );
    if (rules.raises)
      step(
        "raise",
        t("Takbir for ruku", "রুকুর তাকবির"),
        add(lift, t("Then bow.", "তারপর রুকুতে যান।")),
        ["takbir"],
      );
    step(
      "bow",
      t("Bow (ruku)", "রুকু"),
      add(
        rules.raises
          ? t("Hands on your knees, back straight.", "হাঁটুতে হাত, পিঠ সোজা।")
          : add(
              goes,
              t(
                "Hands on your knees, back straight.",
                "হাঁটুতে হাত, পিঠ সোজা।",
              ),
            ),
        t("Stay still.", "স্থির থাকুন।"),
      ),
      ["ruku"],
      { times: 3 },
    );
    step(
      rules.raises ? "raise" : "upright",
      t("Stand up straight", "সোজা দাঁড়ান"),
      rules.raises
        ? add(lift, t("Then let your arms down.", "তারপর হাত নামান।"))
        : t(
            "Stand until every joint is at rest.",
            "প্রতিটি অঙ্গ স্থির হওয়া পর্যন্ত দাঁড়ান।",
          ),
      ["rise", "praise"],
    );
    if (
      (prayer === "fajr" && rakah === 2 && rules.fajrQunut === "after") ||
      (witr && (school === "shafii" || school === "hanbali"))
    )
      step(
        "qunut",
        t("Qunut", "কুনুত"),
        witr && school === "shafii"
          ? t(
              "In the second half of Ramadan, raise your hands and say this.",
              "রমজানের দ্বিতীয় অর্ধেকে হাত তুলে এটি পড়ুন।",
            )
          : t(
              "Raise your hands and make this dua.",
              "হাত তুলে এই দোয়া পড়ুন।",
            ),
        ["qunut"],
      );
    const down =
      school === "maliki"
        ? t(
            "Hands reach the floor before the knees.",
            "হাঁটুর আগে হাত মাটিতে রাখুন।",
          )
        : t(
            "Knees reach the floor before the hands.",
            "হাতের আগে হাঁটু মাটিতে রাখুন।",
          );
    const arms =
      who === "man"
        ? t(
            "Forehead, nose, palms, knees and toes touch the floor. Keep your elbows up.",
            "কপাল, নাক, হাতের তালু, হাঁটু ও পায়ের আঙুল মাটিতে রাখুন। কনুই তুলে রাখুন।",
          )
        : t(
            "Forehead, nose, palms, knees and toes touch the floor. Keep close to the ground.",
            "কপাল, নাক, হাতের তালু, হাঁটু ও পায়ের আঙুল মাটিতে রাখুন। শরীর গুটিয়ে রাখুন।",
          );
    step(
      "sujud",
      t("First sujud", "প্রথম সিজদা"),
      add(add(goes, down), arms),
      ["sujud"],
      { times: 3 },
    );
    step(
      "between",
      t("Sit up", "উঠে বসুন"),
      add(comes, t("Sit still for a moment.", "একটু স্থির হয়ে বসুন।")),
      ["between"],
      { low: rules.low === "always" },
    );
    step("sujud", t("Second sujud", "দ্বিতীয় সিজদা"), goes, ["sujud"], {
      times: 3,
    });
    const last = rakah === count;
    if (last || (rakah === 2 && count > 2)) {
      const low =
        who === "woman" && school === "hanafi"
          ? true
          : rules.low === "always" ||
            (rules.low === "last" &&
              last &&
              // The Hanbali school sits this way only after two sittings.
              (school === "shafii" || count > 2));
      const finger =
        school === "hanafi"
          ? t(
              "Raise your right index finger at “lā ilāha” and lower it at “illallāh”.",
              "“লা ইলাহা” বলার সময় ডান শাহাদাত আঙুল তুলুন, “ইল্লাল্লাহ”-তে নামান।",
            )
          : school === "shafii"
            ? t(
                "Raise your right index finger at “illallāh” and keep it up.",
                "“ইল্লাল্লাহ” বলার সময় ডান শাহাদাত আঙুল তুলে রাখুন।",
              )
            : school === "maliki"
              ? t(
                  "Move your right index finger gently from side to side.",
                  "ডান শাহাদাত আঙুল আলতো করে ডানে-বাঁয়ে নাড়ুন।",
                )
              : t(
                  "Point with your right index finger when you say Allah’s name.",
                  "আল্লাহর নাম বলার সময় ডান শাহাদাত আঙুল দিয়ে ইশারা করুন।",
                );
      const seat = low
        ? t(
            "Sit on the floor with your left foot under your right leg.",
            "বাঁ পা ডান পায়ের নিচ দিয়ে বের করে মাটিতে বসুন।",
          )
        : t(
            "Sit on your left foot with the right foot upright.",
            "বাঁ পায়ের ওপর বসুন, ডান পা খাড়া রাখুন।",
          );
      step(
        "finger",
        last
          ? t("Last sitting: At-tahiyyat", "শেষ বৈঠক: আত্তাহিয়্যাতু")
          : t("First sitting: At-tahiyyat", "প্রথম বৈঠক: আত্তাহিয়্যাতু"),
        add(seat, finger),
        [rules.tashahhud],
        { low },
      );
      if (last) {
        step(
          "sit",
          t("Durud Ibrahim", "দরুদে ইবরাহিম"),
          t("Stay sitting.", "বসে থাকুন।"),
          ["salawat"],
          { low },
        );
        step(
          "sit",
          t("Dua before salam", "সালামের আগের দোয়া"),
          t("Say one or more of these.", "এর এক বা একাধিক পড়ুন।"),
          ["beforeSalam", "wronged", "dua"],
          { low },
        );
      } else
        step(
          rules.raisesThird ? "raise" : "stand",
          t("Stand for rak‘ah 3", "তৃতীয় রাকাতে দাঁড়ান"),
          rules.raisesThird ? add(comes, lift) : comes,
          [],
          { rakah: 3 },
        );
    } else if (rakah < count)
      step(
        "stand",
        t(`Stand for rak‘ah ${rakah + 1}`, `${bn(rakah + 1)} রাকাতে দাঁড়ান`),
        comes,
        [],
        { rakah: rakah + 1 },
      );
  }
  rakah = count;
  step(
    "salamRight",
    rules.salams === 1
      ? t("Salam", "সালাম")
      : t("Salam to the right", "ডানে সালাম"),
    rules.salams === 1
      ? t(
          "Say it once, starting ahead and turning a little to the right.",
          "একবার বলুন, সামনে শুরু করে একটু ডানে মুখ ফেরান।",
        )
      : t("Turn your head to the right.", "ডানে মুখ ফেরান।"),
    [rules.salams === 1 ? "salamShort" : "salam"],
  );
  if (rules.salams === 2)
    step(
      "salamLeft",
      t("Salam to the left", "বাঁয়ে সালাম"),
      t(
        "Turn your head to the left. Your prayer is complete.",
        "বাঁয়ে মুখ ফেরান। আপনার সালাত পূর্ণ হলো।",
      ),
      ["salam"],
    );
  step(
    "sit",
    t("After the prayer", "সালাতের পরে"),
    t("Stay seated and remember Allah.", "বসে আল্লাহর যিকির করুন।"),
    ["after"],
  );
  return steps;
}
const bnNumber = (n: number) => n.toLocaleString("bn");
const bn = (n: number) => ["", "প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ"][n];

export function buildWudu(school: School): Step[] {
  const three = school === "maliki" || school === "hanbali";
  const w = (pose: string, title: Bi, body: Bi, say: string[] = []): Step => ({
    pose: ("wash-" + pose) as Pose,
    title,
    body,
    say,
    rakah: 0,
  });
  return [
    w(
      "start",
      t("Begin", "শুরু করুন"),
      t(
        "Intend wudu in your heart and say Bismillah.",
        "মনে মনে ওজুর নিয়ত করুন এবং বিসমিল্লাহ বলুন।",
      ),
      ["bismillah"],
    ),
    w(
      "hands",
      t("Wash your hands", "দুই হাত ধুয়ে নিন"),
      t(
        "Up to the wrists, 3 times, also between the fingers.",
        "কবজি পর্যন্ত, ৩ বার, আঙুলের ফাঁকেও।",
      ),
    ),
    w(
      "mouth",
      t("Rinse your mouth", "কুলি করুন"),
      t("3 times. More gently when you fast.", "৩ বার। রোজায় আরও সাবধানে।"),
    ),
    w(
      "nose",
      t("Rinse your nose", "নাকে পানি দিন"),
      t(
        "Draw water in lightly and blow it out with the left hand, 3 times.",
        "আলতো করে পানি টেনে বাঁ হাতে পরিষ্কার করুন, ৩ বার।",
      ),
    ),
    w(
      "face",
      t("Wash your face", "মুখ ধুয়ে নিন"),
      t(
        "From the hairline to the chin and from ear to ear, 3 times.",
        "চুলের গোড়া থেকে থুতনি, এক কান থেকে অন্য কান, ৩ বার।",
      ),
    ),
    w(
      "arms",
      t("Wash your arms", "দুই হাত কনুইসহ ধুয়ে নিন"),
      t(
        "From the fingertips to above the elbow, right then left, 3 times.",
        "আঙুলের মাথা থেকে কনুইসহ, আগে ডান পরে বাঁ, ৩ বার।",
      ),
    ),
    w(
      "head",
      t("Wipe your head and ears", "মাথা ও কান মাসেহ করুন"),
      three
        ? t(
            "Once, with wet hands, over the whole head. Then wipe the ears.",
            "ভেজা হাতে পুরো মাথা একবার। তারপর কান মাসেহ করুন।",
          )
        : school === "hanafi"
          ? t(
              "Once, with wet hands. At least a quarter of the head is required; the whole head is sunnah. Then the ears.",
              "ভেজা হাতে একবার। অন্তত চার ভাগের এক ভাগ ফরজ, পুরো মাথা সুন্নাহ। তারপর কান।",
            )
          : t(
              "With wet hands. Part of the head is required; the whole head is sunnah. Then the ears.",
              "ভেজা হাতে। মাথার কিছু অংশ ফরজ, পুরো মাথা সুন্নাহ। তারপর কান।",
            ),
    ),
    w(
      "feet",
      t("Wash your feet", "দুই পা ধুয়ে নিন"),
      t(
        "Up to and over the ankles, between the toes, right then left, 3 times.",
        "টাখনুসহ, আঙুলের ফাঁকে, আগে ডান পরে বাঁ, ৩ বার।",
      ),
    ),
    w(
      "end",
      t("Finish", "শেষ করুন"),
      t(
        "Make sure no place stayed dry. Then say this.",
        "কোনো জায়গা শুকনো রইল কি না দেখুন। তারপর এটি পড়ুন।",
      ),
      ["afterWudu"],
    ),
  ];
}
