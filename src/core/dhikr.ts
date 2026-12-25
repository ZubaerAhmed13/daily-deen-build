import { hadithHref } from "../hadith/links.ts";
import type { HadithRef } from "../hadith/links.ts";

export const DHIKR_KEY = "islamic-companion.dhikr.v2";
export const LEGACY_DHIKR_KEY = "islamic-companion.dhikr.v1";
interface DhikrPhrase {
  label: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  source: { label: string; href: string } | null;
}
const muslim = (id: string) => ({
  label: `Sahih Muslim ${id}`,
  href: hadithHref(`muslim:${id}` as HadithRef),
});
const bukhari = (id: string) => ({
  label: `Sahih al-Bukhari ${id}`,
  href: hadithHref(`bukhari:${id}` as HadithRef),
});
export const PHRASES = {
  subhanallah: {
    label: "SubhanAllah",
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    source: muslim("2137a"),
  },
  alhamdulillah: {
    label: "Alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    meaning: "Praise be to Allah",
    source: muslim("2137a"),
  },
  allahuakbar: {
    label: "Allahu Akbar",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    source: muslim("2137a"),
  },
  tahlil: {
    label: "La ilaha illAllah",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    transliteration: "La ilaha illAllah",
    meaning: "There is no deity except Allah",
    source: muslim("2137a"),
  },
  istighfar: {
    label: "Astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek Allah’s forgiveness",
    source: muslim("2702a"),
  },
  tasbihpraise: {
    label: "SubhanAllahi wa bihamdihi",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah",
    source: bukhari("6406"),
  },
  tasbihgreat: {
    label: "SubhanAllahil ‘Azim",
    arabic: "سُبْحَانَ اللَّهِ الْعَظِيمِ",
    transliteration: "SubhanAllahil ‘Azim",
    meaning: "Glory be to Allah, the Magnificent",
    source: bukhari("6406"),
  },
  hawqala: {
    label: "La hawla wa la quwwata illa billah",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power or strength except through Allah",
    source: bukhari("6409"),
  },
  salawat: {
    label: "Salawat — Ibrahimiyyah",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    transliteration:
      "Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammadin kama sallayta ‘ala ali Ibrahima innaka Hamidun Majid. Allahumma barik ‘ala Muhammadin wa ‘ala ali Muhammadin kama barakta ‘ala ali Ibrahima innaka Hamidun Majid.",
    meaning:
      "O Allah, bestow Your favour and blessings on Muhammad and his family, as You did on Ibrahim’s family. You are Praiseworthy and Glorious.",
    source: bukhari("6357"),
  },
  combined: {
    label: "Tasbih, tahmid, tahlil & takbir",
    arabic:
      "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
    transliteration:
      "SubhanAllah, walhamdulillah, wa la ilaha illAllah, wallahu Akbar",
    meaning:
      "Glory and praise belong to Allah; there is no deity except Allah, and Allah is the Greatest",
    source: muslim("2137a"),
  },
  fulltahlil: {
    label: "La ilaha illAllah wahdahu…",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli shay’in qadir",
    meaning:
      "Allah alone is worthy of worship, without partner. Sovereignty and praise belong to Him, and He has power over everything",
    source: bukhari("6403"),
  },
  hasbunallah: {
    label: "HasbunAllahu wa ni‘mal wakeel",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    transliteration: "HasbunAllahu wa ni‘mal wakeel",
    meaning: "Allah is sufficient for us, and the best One to trust",
    source: {
      label: "Qur’an 3:173 — phrase within the verse",
      href: "#quran/3/173",
    },
  },
  yunus: {
    label: "La ilaha illa Anta subhanaka…",
    arabic:
      "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
    meaning:
      "There is no deity except You. Glory be to You; I have been among those who did wrong",
    source: {
      label: "Qur’an 21:87 — supplication within the verse",
      href: "#quran/21/87",
    },
  },
  custom: {
    label: "My dhikr",
    arabic: "",
    transliteration: "Your personal phrase",
    meaning: "Your personal phrase",
    source: null,
  },
} satisfies Record<string, DhikrPhrase>;
export type Phrase = keyof typeof PHRASES;
export interface DhikrState {
  version: 2;
  current: Phrase;
  target: number;
  custom: string;
  vibration: boolean;
  counts: Record<Phrase, number>;
}
export type DhikrCommand =
  | { type: "increment" | "undo" | "reset" }
  | { type: "select"; phrase: string }
  | { type: "target"; target: number }
  | { type: "custom"; label: string }
  | { type: "vibration"; enabled: boolean };
export function defaultDhikr(): DhikrState {
  return {
    version: 2,
    current: "subhanallah",
    target: 33,
    custom: "My dhikr",
    vibration: false,
    counts: Object.fromEntries(
      Object.keys(PHRASES).map((k) => [k, 0]),
    ) as Record<Phrase, number>,
  };
}
function validate(input: unknown, legacy = false): DhikrState {
  const s = input as DhikrState;
  if (
    !s ||
    (input as { version: unknown }).version !== (legacy ? 1 : 2) ||
    !Object.hasOwn(PHRASES, s.current) ||
    !Number.isInteger(s.target) ||
    s.target < 1 ||
    s.target > 10000 ||
    typeof s.custom !== "string" ||
    !s.custom.trim() ||
    s.custom.length > 120 ||
    typeof s.vibration !== "boolean"
  )
    throw Error("Invalid dhikr preferences.");
  const counts = { ...s.counts };
  for (const k of Object.keys(PHRASES) as Phrase[]) {
    if (
      legacy &&
      !["subhanallah", "alhamdulillah", "allahuakbar", "custom"].includes(k) &&
      counts[k] === undefined
    )
      counts[k] = 0;
    if (
      !Number.isInteger(counts?.[k]) ||
      counts[k] < 0 ||
      counts[k] > 1_000_000
    )
      throw Error("Invalid dhikr count.");
  }
  return {
    version: 2,
    current: s.current,
    target: s.target,
    custom: s.custom.trim(),
    vibration: s.vibration,
    counts: Object.fromEntries(
      Object.keys(PHRASES).map((k) => [k, counts[k as Phrase]]),
    ) as Record<Phrase, number>,
  };
}
export function readDhikr(storage: Pick<Storage, "getItem">): {
  state: DhikrState;
  warning: string | null;
  unreadable?: boolean;
} {
  let raw: string | null;
  let legacy: string | null;
  try {
    raw = storage.getItem(DHIKR_KEY);
    legacy = raw === null ? storage.getItem(LEGACY_DHIKR_KEY) : null;
  } catch {
    return { state: defaultDhikr(), warning: "Dhikr storage is inaccessible." };
  }
  try {
    return {
      state:
        raw !== null
          ? validate(JSON.parse(raw))
          : legacy !== null
            ? validate(JSON.parse(legacy), true)
            : defaultDhikr(),
      warning: null,
    };
  } catch {
    return {
      state: defaultDhikr(),
      unreadable: true,
      warning:
        "Saved dhikr is unreadable. The original counts are protected. Export a backup and recover them in Settings.",
    };
  }
}
export function changeDhikr(
  input: DhikrState,
  command: DhikrCommand,
): DhikrState {
  const s = validate(input);
  if (command.type === "increment")
    s.counts[s.current] = Math.min(1_000_000, s.counts[s.current] + 1);
  else if (command.type === "undo")
    s.counts[s.current] = Math.max(0, s.counts[s.current] - 1);
  else if (command.type === "reset") s.counts[s.current] = 0;
  else if (command.type === "select") {
    if (!Object.hasOwn(PHRASES, command.phrase))
      throw Error("Choose a valid phrase.");
    s.current = command.phrase as Phrase;
  } else if (command.type === "target") s.target = command.target;
  else if (command.type === "custom") s.custom = command.label;
  else if (command.type === "vibration") s.vibration = command.enabled;
  return validate(s);
}
