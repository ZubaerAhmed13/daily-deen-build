import { GUIDES } from "./guides.ts";
import type { Guide } from "./types.ts";

/**
 * Finds the guide behind a question. It runs on the device and only compares
 * words: people write the same thing in English, in Bangla, in Bangla with
 * Latin letters, with endings and with typing mistakes.
 */
const STOP = new Set(
  (
    "a an the of to in on at for from by with about is am are was were be been being do does did done have has had " +
    "i im ive my me mine we our us you your he his him she her they them their it its this that these those there here " +
    "what whats which who whom how why when where should shall can could would will may might must need want like get got go going gone " +
    "and or but if then than so as not no dont please help tell say said know some any one someone something way much many very really just now today " +
    "islam islamic dua " +
    "pore porbo porte pori " +
    "ami amar amake amader apni tumi ki kivabe kibhabe koro korbo korte kora hobe hoy hoyeche ache achi jabo jete theke jonno er e o ar ba na nai kono ekta ekjon chai lagbe keno kokhon kothay bolo bolte pari parbo " +
    "আমি আমার আমাকে আমাদের আপনি আপনার তুমি তোমার কি কী কীভাবে কিভাবে কেন কখন কোথায় কোন কোনো একটা একটি একজন এর এই সেই ও এবং আর বা না নাই নেই করব করবো করতে করা কর হবে হয় হয়েছে আছে আছি যাব যাবো যেতে থেকে জন্য চাই লাগবে বলুন বলব পারি পারব দোয়া ইসলাম ইসলামে পড়ব পড়ি পড়তে"
  )
    .normalize("NFC")
    .split(" "),
);
/** One spelling for the many ways the same sound is written. */
function fold(word: string): string {
  let text = word.normalize("NFD").toLowerCase();
  if (/[\u0980-\u09ff]/.test(text)) {
    text = text
      .replace(/[\u09bc\u200c\u200d\u0981]/g, "")
      .replace(/ী/g, "ি")
      .replace(/ূ/g, "ু")
      .replace(/[শষ]/g, "স")
      .replace(/ণ/g, "ন")
      .replace(/য/g, "জ")
      .replace(/ঙ/g, "ং");
    for (const end of [
      "গুলোর",
      "গুলো",
      "দের",
      "টার",
      "টি",
      "টা",
      "য়ের",
      "জের",
      "ের",
      "কে",
      "তে",
      "জে",
      "র",
      "ে",
    ])
      if (text.endsWith(end) && text.length - end.length >= 3)
        return text.slice(0, -end.length);
    return text;
  }
  text = text.replace(/[^a-z0-9]/g, "");
  if (text.length > 4)
    text = text
      .replace(/(ies)$/, "y")
      .replace(/(ing|ed|es|s|ly)$/, (end) =>
        text.length - end.length >= 3 ? "" : end,
      );
  return text
    .replace(/ph/g, "f")
    .replace(/bh|v/g, "b")
    .replace(/z|jh/g, "j")
    .replace(/kh|q|ck/g, "k")
    .replace(/sh/g, "s")
    .replace(/th/g, "t")
    .replace(/dh/g, "d")
    .replace(/gh/g, "g")
    .replace(/oo|ou/g, "u")
    .replace(/ee|ea|ii/g, "i")
    .replace(/(.)\1+/g, "$1")
    .replace(/(?<=..)[eo]$/, "");
}
export const tokens = (text: string): string[] =>
  text
    .normalize("NFC")
    .split(/[^\p{L}\p{M}\p{N}'’]+/u)
    .map((word) =>
      word
        .toLowerCase()
        .replace(/['’]s?$/, "")
        .replace(/['’]/g, ""),
    )
    .filter((word) => !STOP.has(word))
    .map(fold)
    .filter((word) => word.length > 1);

/** At most one letter wrong, missing, added or swapped. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return (
    x.slice(1) === y.slice(1) ||
    x.slice(1) === y ||
    x === y.slice(1) ||
    (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
  );
}
/** Someone in danger comes before every other reading of the words. */
const DANGER =
  /suicid|kill(ing)? (my|him|her)self|(want|wish)\w* (to die|to be dead|i was dead)|end(ing)? (my|his|her) life|(hurt|harm|cut)(ting)? myself|don.?t want to live|(mor[ei]|mara) jete chai|mort[ei] chai|bach?te chai ?na|at+[ao]?m?oh?ot+a|মরে যেতে|মরতে চাই|আত্মহত্যা|বাঁচতে চাই না|জীবন শেষ/i;
interface Entry {
  guide: Guide;
  titles: string[][];
  weights: Map<string, number>;
}
let index: { entries: Entry[]; rare: Map<string, number> } | null = null;
function build() {
  const entries = GUIDES.map((guide) => {
    const weights = new Map<string, number>();
    const add = (text: string, weight: number) => {
      for (const word of tokens(text))
        weights.set(word, Math.max(weights.get(word) ?? 0, weight));
    };
    for (const part of [guide.first, guide.do])
      for (const lines of part ?? []) add(lines.join(" "), 0.25);
    add(guide.words, 1);
    // Marked words belong to this guide more than to any other.
    add((guide.words.match(/!\S+/g) ?? []).join(" "), 1.3);
    add(guide.title.join(" "), 1.15);
    return { guide, weights, titles: guide.title.map(tokens) };
  });
  const rare = new Map<string, number>();
  for (const { weights } of entries)
    for (const [word, weight] of weights)
      if (weight >= 1) rare.set(word, (rare.get(word) ?? 0) + 1);
  for (const [word, count] of rare)
    rare.set(word, Math.log(1 + entries.length / count));
  return (index = { entries, rare });
}
export interface Match {
  guide: Guide;
  score: number;
}
/**
 * The guides that fit, best first. `sure` is false when much of the question
 * was not understood, so that the page can say so instead of guessing.
 */
export function findGuides(question: string): {
  sure: boolean;
  matches: Match[];
} {
  if (DANGER.test(question))
    return {
      sure: true,
      matches: [{ guide: guideById("hopeless")!, score: 2 }],
    };
  const { entries, rare } = index ?? build();
  const words = [...new Set(tokens(question))];
  if (!words.length) return { sure: false, matches: [] };
  const all = [...rare.keys()];
  /** The known words a typed word can stand for, and how closely. */
  const meant = words.map((word) => {
    if (rare.has(word)) return new Map([[word, 1]]);
    const close = new Map<string, number>();
    for (const known of all) {
      const least = Math.min(word.length, known.length);
      if (least >= 4 && (known.startsWith(word) || word.startsWith(known)))
        close.set(known, 0.85);
      else if (least >= 4 && word[0] === known[0] && near(word, known))
        close.set(known, 0.75);
    }
    return close;
  });
  const usual = Math.log(1 + entries.length / 2);
  const worth = meant.map((close) =>
    close.size
      ? Math.max(...[...close.keys()].map((k) => rare.get(k)!))
      : usual,
  );
  const total = worth.reduce((sum, value) => sum + value, 0);
  const matches = entries
    .map(({ guide, weights, titles }) => {
      let score = 0;
      for (const close of meant) {
        let best = 0;
        for (const [known, how] of close)
          best = Math.max(
            best,
            (weights.get(known) ?? 0) * how * rare.get(known)!,
          );
        score += best;
      }
      // Between equals, the one whose title says the same and little more.
      const said = titles.map(
        (title) =>
          title.filter((word) => meant.some((close) => close.has(word)))
            .length / (title.length || 1),
      );
      return { guide, score: score / total + 0.12 * Math.max(...said) };
    })
    .filter(({ score }) => score > 0.12)
    .sort((a, b) => b.score - a.score);
  const top = matches[0]?.score ?? 0;
  return {
    sure: top >= 0.545,
    matches: matches.filter(({ score }) => score >= top * 0.45).slice(0, 6),
  };
}
export const guideById = (id: string) => GUIDES.find((item) => item.id === id);
