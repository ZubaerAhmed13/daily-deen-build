/**
 * Writes vowelled Arabic in English letters, on the device.
 *
 * It follows the vowel marks that are in the text: joined words, the silent
 * alif, the article before "sun letters", nunation and the stop at the end of
 * a line. It is a reading aid; the Arabic and a teacher come first.
 */
const LETTERS: Record<string, string> = {
  ب: "b",
  ت: "t",
  ث: "th",
  ج: "j",
  ح: "ḥ",
  خ: "kh",
  د: "d",
  ذ: "dh",
  ر: "r",
  ز: "z",
  س: "s",
  ش: "sh",
  ص: "ṣ",
  ض: "ḍ",
  ط: "ṭ",
  ظ: "ẓ",
  ع: "ʿ",
  غ: "gh",
  ف: "f",
  ق: "q",
  ك: "k",
  ل: "l",
  م: "m",
  ن: "n",
  ه: "h",
};
const SUN = new Set("تثدذرزسشصضطظلن");
const FATHA = "\u064e";
const KASRA = "\u0650";
const DAMMA = "\u064f";
const SUKUN = "\u0652";
const SHADDA = "\u0651";
const DAGGER = "\u0670";
const VOWEL: Record<string, string> = {
  [FATHA]: "a",
  [KASRA]: "i",
  [DAMMA]: "u",
};
const TANWIN: Record<string, string> = {
  "\u064b": "a",
  "\u064d": "i",
  "\u064c": "u",
};
const LONG: Record<string, string> = { a: "ā", i: "ī", u: "ū", e: "ē" };
/** The letters that open some surahs are read by name. */
const OPENING: Record<string, string> = {
  الم: "alif lām mīm",
  المص: "alif lām mīm ṣād",
  الر: "alif lām rā",
  المر: "alif lām mīm rā",
  كهيعص: "kāf hā yā ʿayn ṣād",
  طه: "ṭā hā",
  طسم: "ṭā sīn mīm",
  طس: "ṭā sīn",
  يس: "yā sīn",
  ص: "ṣād",
  حم: "ḥā mīm",
  عسق: "ʿayn sīn qāf",
  ق: "qāf",
  ن: "nūn",
};
/** Common words whose long vowel or marks modern texts leave out. */
const SPELLING: [RegExp, string][] = [
  [/ﷺ/g, "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ"],
  [/(^|[\sوف«"(])رضي الله عنهما/g, "$1رَضِيَ اللَّهُ عَنْهُمَا"],
  [/(^|[\sوف«"(])رضي الله عنهم/g, "$1رَضِيَ اللَّهُ عَنْهُمْ"],
  [/(^|[\sوف«"(])رضي الله عنها/g, "$1رَضِيَ اللَّهُ عَنْهَا"],
  [/(^|[\sوف«"(])رضي الله عنه/g, "$1رَضِيَ اللَّهُ عَنْهُ"],
  [/هَـ?ذ/g, "هَٰذ"],
  [/ذَلِك/g, "ذَٰلِك"],
  [/(^|[\s«"(]|وَ)لَكِن/g, "$1لَٰكِن"],
  [/إِلَه/g, "إِلَٰه"],
  [/رَّحْمَن/g, "رَّحْمَٰن"],
  [/أُولَئِك/g, "أُلَٰئِك"],
  [/أُولَٰئِك/g, "أُلَٰئِك"],
  [/هَؤُلَ/g, "هَٰؤُلَ"],
  [/سَّمَوَات/g, "سَّمَٰوَات"],
  [/سَمَوَات/g, "سَمَٰوَات"],
  // The waw that ends "ʿAmr" is only written.
  [/عَمْر([\u064b-\u0650]?)و(?![\u0621-\u065f])/g, "عَمْر$1"],
];

interface Unit {
  letter: string;
  marks: string;
}
interface Sound {
  c: string;
  v: string;
  long: boolean;
  /** The "n" of nunation, or "m" where it is read so. */
  nun: string;
  /** Written without any mark: it may melt into the next word. */
  bare: boolean;
}
interface Word {
  /** The vowel used only when speech starts at this word. */
  wasl: string;
  sounds: Sound[];
  /** Index of the first sound after an article, or -1. */
  article: number;
  tehMarbuta: boolean;
  /** A shadda on the first letter: the previous word's end melts into it. */
  melts: boolean;
  name: string;
  tail: string;
}

/** Places in the Qur’an where a reader may, or should, stop. */
const STOPS = /[\u06d6-\u06d8\u06da]/;
const isLetter = (ch: string) =>
  /[\u0621-\u063a\u0641-\u064a\u0671\u066e]/.test(ch);
const isMark = (ch: string) =>
  /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/.test(ch);

function units(word: string): Unit[] {
  const result: Unit[] = [];
  for (const ch of word) {
    if (ch === "\u0640") continue;
    // A hamza written above the line is a letter of its own.
    if (ch === "\u0654" || ch === "\u0655") {
      result.push({ letter: "ء", marks: "" });
    } else if (ch === "\u06e8") result.push({ letter: "ن", marks: SUKUN });
    else if (isLetter(ch)) result.push({ letter: ch, marks: "" });
    else if (result.length) result.at(-1)!.marks += ch;
  }
  return result;
}
const plain = (list: Unit[]) => list.map(({ letter }) => letter).join("");

function read(source: string): Word {
  const tail = source.match(/[^\u0610-\u06ed]+$/)?.[0] ?? "";
  const list = units(source.replace(/[\u06d6-\u06db\u06de\u06e9]/g, ""));
  const word: Word = {
    wasl: "",
    sounds: [],
    article: -1,
    tehMarbuta: false,
    melts: false,
    name: "",
    tail,
  };
  const letters = plain(list);
  if (
    OPENING[letters] &&
    !list.some(({ marks }) => /[\u064b-\u0650]/.test(marks))
  ) {
    word.name = OPENING[letters];
    return word;
  }
  // "Allah" is written without its long vowel.
  const allah = /^([وفبكتأء]?)([اٱ]?)لله(م?)$/.exec(letters.replace("آ", "ا"));
  const lastLam = allah ? letters.lastIndexOf("ل") : -1;
  const { sounds } = word;
  const last = () => sounds.at(-1);
  const push = (c: string, marks: string, doubled = false): Sound => {
    const vowel = [...marks].find((mark) => VOWEL[mark]);
    const tanwin = [...marks].find((mark) => TANWIN[mark]);
    if (doubled) sounds.push({ c, v: "", long: false, nun: "", bare: false });
    const sound: Sound = {
      c,
      v: vowel ? VOWEL[vowel] : tanwin ? TANWIN[tanwin] : "",
      long: false,
      nun: tanwin ? (/[\u06e2\u06ed]/.test(marks) ? "m" : "n") : "",
      bare: !/[\u064b-\u0652]/.test(marks),
    };
    if (marks.includes(DAGGER)) {
      sound.v = "a";
      sound.long = true;
    }
    if (/[\u06e5]/.test(marks) && sound.v === "u") sound.long = true;
    if (/[\u06e6\u06e7]/.test(marks) && sound.v === "i") sound.long = true;
    sounds.push(sound);
    return sound;
  };
  /** The article: its lam is silent before a doubled sun letter. */
  const article = (at: number): number => {
    const lam = list[at];
    const next = list[at + 1];
    if (lam?.letter !== "ل" || !next || /[\u064e-\u0650]/.test(lam.marks))
      return 0;
    if (lam.marks.includes(SHADDA)) return 0;
    const doubled = next.marks.includes(SHADDA);
    if (SUN.has(next.letter)) return doubled ? 1 : 0;
    return 1;
  };
  for (let i = 0; i < list.length; i++) {
    const { letter, marks } = list[i];
    const next = list[i + 1];
    const before = last();
    if (marks.includes("\u06df")) continue;
    const vowelled = /[\u064b-\u0650]/.test(marks);
    const doubled = marks.includes(SHADDA);
    const wasl =
      letter === "ٱ" ||
      (letter === "ا" &&
        !vowelled &&
        !marks.includes(DAGGER) &&
        (i === 0 ||
          // After a joined "wa", "fa", "bi" …, never a long vowel.
          (i <= 2 &&
            !!next &&
            (next.marks.includes(SUKUN) ||
              (next.letter === "ل" &&
                !/[\u064b-\u0651]/.test(next.marks) &&
                (!!list[i + 2]?.marks.includes(SHADDA) ||
                  // "والـ" with the lam's own mark left out.
                  (i > 0 && !next.marks && list.length > i + 3))) ||
              (before?.v !== "a" && !!before?.v)))));
    if (wasl) {
      const skip = article(i + 1);
      if (!sounds.length) {
        // In "ittaqū" the doubled letter is itself the third.
        const third = next?.marks.includes(SHADDA) ? next : list[i + 2];
        const irregular = /^.(سم|بن|مرأ|مرؤ|ثن|مشوا|قضوا|بنوا|ئتو)/.test(
          letters.slice(i),
        );
        word.wasl =
          skip || next?.letter === "ل"
            ? SUN.has(list[i + 2]?.letter ?? "") &&
              !skip &&
              !next?.marks.includes(SHADDA) &&
              !allah
              ? "i"
              : "a"
            : third?.marks.includes(DAMMA) && !irregular
              ? "u"
              : "i";
      }
      if (skip && !allah) {
        const sun = list[i + 2];
        // "ar-raḥmān": the doubled letter takes the lam's place.
        if (SUN.has(sun.letter) && sun.marks.includes(SHADDA))
          push(LETTERS[sun.letter], SUKUN);
        else push("l", SUKUN);
        word.article = sounds.length;
        list[i + 2] = { ...sun, marks: sun.marks.replace(SHADDA, "") };
        i++;
      } else if (allah && next?.letter === "ل" && !/[\u0651]/.test(next.marks))
        i++;
      continue;
    }
    switch (letter) {
      case "ا":
        if (!before) {
          push("", marks || FATHA);
          break;
        }
        if (vowelled || doubled) {
          push("ʾ", marks, doubled);
          break;
        }
        if (before.nun || marks.includes("\u06e0")) break;
        // The alif after a plural "ū" is only written.
        if (before.v === "u" && before.long && !next) break;
        if (before.v === "a") before.long = true;
        else if (!before.v && before.bare) {
          before.v = "a";
          before.long = true;
        }
        break;
      case "آ":
        push(sounds.length ? "ʾ" : "", FATHA).long = true;
        break;
      case "ء":
      case "أ":
      case "إ":
      case "ؤ":
      case "ئ": {
        const own =
          !vowelled && !marks.includes(SUKUN) && !next?.marks ? "" : marks;
        const sound = push("ʾ", own, doubled);
        if (!own && letter === "إ") sound.v = "i";
        else if (!own && letter === "أ" && sounds.length === 1) sound.v = "a";
        break;
      }
      case "و":
      case "ي":
      case "ى": {
        const [vowel, glide] = letter === "و" ? ["u", "w"] : ["i", "y"];
        // A waw or ya that only carries a long "ā".
        if (marks.includes(DAGGER) && !vowelled && !doubled) {
          if (before) {
            before.v ||= "a";
            before.long = true;
          }
          break;
        }
        if (!vowelled && !doubled && before && !before.nun) {
          if (before.v === vowel) {
            // "iyy" written with a sukun stays long.
            before.long = true;
            break;
          }
          if (
            letter === "ى" &&
            !marks.includes(SUKUN) &&
            (before.v === "a" || !before.v)
          ) {
            before.v = "a";
            before.long = true;
            break;
          }
          if (!before.v && before.bare && !marks.includes(SUKUN)) {
            before.v = vowel;
            before.long = true;
            break;
          }
        }
        if (before?.nun && !marks) break;
        if (!i && doubled) word.melts = true;
        push(glide, marks || SUKUN, doubled && !!i);
        break;
      }
      case "ة":
        push("t", marks);
        word.tehMarbuta = true;
        break;
      default: {
        let c = LETTERS[letter];
        if (!c) break;
        if (letter === "ص" && marks.includes("\u06dc")) c = "s";
        if (letter === "ن" && /[\u06e2\u06ed]/.test(marks) && !vowelled)
          c = "m";
        if (!i && doubled) word.melts = true;
        // "lil-muttaqīn": the article after "li".
        if (
          letter === "ل" &&
          !vowelled &&
          !doubled &&
          before?.c === "l" &&
          before.v === "i" &&
          sounds.length <= 2 &&
          !allah &&
          next &&
          article(i)
        ) {
          if (SUN.has(next.letter)) {
            push(LETTERS[next.letter], SUKUN);
            list[i + 1] = { ...next, marks: next.marks.replace(SHADDA, "") };
          } else push("l", SUKUN);
          word.article = sounds.length;
          break;
        }
        const sound = push(c, marks, doubled && !(!i && word.melts));
        if (i === lastLam) {
          if (!doubled && sounds.length < 2)
            sounds.unshift({ ...sound, v: "" });
          sound.v = "a";
          sound.long = true;
        }
        if (marks.includes("\u06ea")) sound.v = "e";
      }
    }
  }
  return word;
}

const spell = (word: Word, from = 0): string =>
  word.sounds
    .slice(from)
    .map(
      ({ c, v, long, nun }, index) =>
        (index + from === word.article ? "-" : "") +
        // A hamza that opens a word is simply its vowel.
        (c === "ʾ" && (index + from === 0 || index + from === word.article)
          ? ""
          : c) +
        (long ? LONG[v] : v) +
        nun,
    )
    .join("");

/** How a word sounds when speech stops after it. */
function stopped(word: Word): Word {
  const sounds = word.sounds.map((sound) => ({ ...sound }));
  const end = sounds.at(-1);
  if (!end || sounds.length < 2) return word;
  const before = sounds.at(-2)!;
  if (word.tehMarbuta) {
    if (end.c === "t") {
      end.c = "h";
      end.v = end.nun = "";
    }
  } else if (end.nun) {
    const open = end.v === "a";
    end.nun = "";
    if (open) end.long = true;
    else end.v = "";
  } else if (end.long) {
    // "-hū" and "-hī" of joined speech end in a plain "h".
    if (end.c === "h" && end.v !== "a" && !before.long && before.v)
      Object.assign(end, { v: "", long: false });
  } else if (!(sounds.length === 2 && /^[wy]$/.test(end.c))) end.v = "";
  return { ...word, sounds };
}

export interface PronounceOptions {
  /** Each word alone, as in a word list; used to check the reading. */
  separate?: boolean;
}
export function pronounce(
  arabic: string,
  options: PronounceOptions = {},
): string {
  // Not normalised: a maddah above an alif must stay apart from "آ".
  let text = arabic;
  for (const [pattern, spelling] of SPELLING)
    text = text.replace(pattern, spelling);
  text = text
    .replace(/([\u06d6-\u06db])\s*/g, "$1 ")
    // A hamza seated on a plain stroke keeps the vowel written on that stroke.
    .replace(/\u0640\u06e7([\u0650\u0651]+)/g, "ي$1")
    .replace(/\u0640([\u064b-\u0652\u0670]*)([\u0654\u0655])/g, "ء$1");
  // The Qur'an marks a long "-hū" and "-hī"; modern spelling leaves it out.
  const modern = !text.includes("ٱ");
  const words: { lead: string; word: Word }[] = [];
  for (const token of text.split(/\s+/)) {
    if (!token) continue;
    const lead = token.match(/^[^\u0610-\u06ed\u0621-\u064a]+/)?.[0] ?? "";
    const rest = token.slice(lead.length);
    if (![...rest].some(isLetter)) {
      // A pause sign or dash that stands alone belongs to the word before it.
      const sign = [...token].filter((ch) => !isMark(ch)).join("");
      if (!words.length) continue;
      if (sign) words.at(-1)!.word.tail += " " + sign;
      else if (STOPS.test(token)) words.at(-1)!.word.tail += ",";
      continue;
    }
    words.push({ lead, word: read(rest) });
  }
  if (options.separate)
    return words
      .map(({ word }) => word.name || word.wasl + spell(word))
      .join(" ");
  let out = "";
  let started = false;
  words.forEach(({ lead, word }, index) => {
    const next = words[index + 1];
    const stop =
      !next || /[.:؛;؟?!»)\]،,\u2026]/.test(word.tail) || !!next.lead;
    if (word.name) {
      out += (out ? " " : "") + lead + word.name + word.tail;
      started = false;
      return;
    }
    const tail = word.sounds.at(-1);
    const previous = word.sounds.at(-2);
    if (
      modern &&
      tail?.c === "h" &&
      /[iu]/.test(tail.v) &&
      !tail.nun &&
      previous?.v &&
      !previous.long &&
      word.sounds.length > 1 &&
      !/^all/.test(spell(word))
    )
      tail.long = true;
    let shape = stop ? stopped(word) : word;
    // The next word's melted first letter, or its silent alif, changes the end.
    const end = shape.sounds.at(-1);
    let glue = " ";
    if (!stop && end?.nun && next && spell(next.word).startsWith("bn"))
      shape = {
        ...shape,
        // "ʿAmru bnu …": a name loses its "n" before "son of".
        sounds: shape.sounds.map((sound, at, all) =>
          at === all.length - 1 ? { ...sound, nun: "" } : sound,
        ),
      };
    else if (!stop && end && next) {
      const following = next.word;
      if (following.wasl) {
        const sounds = shape.sounds.map((sound) => ({ ...sound }));
        const tip = sounds.at(-1)!;
        if (tip.nun) tip.nun = "ni";
        else if (tip.v) tip.long = false;
        else if (!tip.v) tip.v = "i";
        shape = { ...shape, sounds };
        glue = "";
      } else if (following.melts && following.sounds[0]) {
        const sounds = shape.sounds.map((sound) => ({ ...sound }));
        const tip = sounds.at(-1)!;
        const c = following.sounds[0].c;
        if (tip.nun) tip.nun = c;
        else if (tip.bare && !tip.v) tip.c = c;
        shape = { ...shape, sounds };
        if (tip.nun || !tip.v) glue = "-";
      }
    }
    const joined = started && !!word.wasl && !lead;
    out +=
      (started && !joined && !out.endsWith("-")
        ? out.endsWith(" ")
          ? ""
          : " "
        : "") +
      lead +
      (joined ? "" : word.wasl) +
      spell(shape).replace(/^bn$/, "bin") +
      word.tail;
    if (glue === "-") out += "-";
    started = !stop || !next ? true : true;
    if (stop && next) {
      out += " ";
      started = false;
    }
  });
  return polish(out);
}
const SIGNS: Record<string, string> = {
  "،": ",",
  "؛": ";",
  "؟": "?",
  "«": "“",
  "»": "”",
};
function polish(text: string): string {
  return text
    .replace(/[،؛؟«»]/g, (sign) => SIGNS[sign])
    .replace(/\u200c/g, "")
    .replace(/\s+/g, " ")
    .replace(/ ([,.;:?!”)\]])/g, "$1")
    .replace(/,([.;:?!])/g, "$1")
    .trim()
    .replace(
      /(^|[.?!:]\s*“?|“)([a-zāīūḥṣḍṭẓ])/g,
      (_, lead, letter) => lead + letter.toLocaleUpperCase("en"),
    )
    .replace(/(^|\s)allāh/g, "$1Allāh");
}

/** How much of a text carries the vowel marks this reading needs. */
export function vowelled(arabic: string): number {
  const words = arabic.split(/\s+/).filter((word) => [...word].some(isLetter));
  if (!words.length) return 0;
  const marked = words.filter(
    (word) =>
      /[\u064b-\u0652\u0670]/.test(word) ||
      word.replace(/[^\u0621-\u064a]/g, "").length < 2,
  );
  return marked.length / words.length;
}

const EASY: [RegExp, string][] = [
  [/[ḏ]/g, "dh"],
  [/[ġ]/g, "gh"],
  [/ā/g, "aa"],
  [/ī/g, "ee"],
  [/ū/g, "oo"],
  [/Ā/g, "Aa"],
  [/Ī/g, "Ee"],
  [/Ū/g, "Oo"],
  [/ē/g, "ay"],
  [/ḥ/g, "h"],
  [/ṣ/g, "s"],
  [/ḍ/g, "d"],
  [/ṭ/g, "t"],
  [/ẓ/g, "z"],
  [/Ḥ/g, "H"],
  [/Ṣ/g, "S"],
  [/Ḍ/g, "D"],
  [/Ṭ/g, "T"],
  [/Ẓ/g, "Z"],
  [/(^|[\s“(-])[ʿʾ]/g, "$1"],
  [/[ʿʾ]/g, "’"],
];
/** The same reading in everyday English letters: ā → aa, ī → ee, ū → oo. */
export const easyLetters = (latin: string): string => {
  const text = EASY.reduce(
    (value, [pattern, letters]) => value.replace(pattern, letters),
    latin,
  );
  return text.replace(/^[a-z]/, (letter) => letter.toUpperCase());
};
