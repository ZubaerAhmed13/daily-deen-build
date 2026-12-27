import { additive } from "./additives.ts";
import type { Reason } from "./additives.ts";
import { ASIAN, ASIAN_LIST, readAsian } from "./asia.ts";

export type Level = "haram" | "doubt" | "note";
export interface Finding {
  level: Level;
  reason: Reason;
  /** The words on the packet, or the E-number and its name. */
  name: string;
  /** The words that were read, in plain letters, to point at them. */
  word?: string;
}
/**
 * “clear” only says that nothing haram was found in what is written. It never
 * means halal: that needs a halal mark on the packet.
 */
export type Verdict = "haram" | "doubt" | "halal" | "clear" | "unknown";
export interface Result {
  verdict: Verdict;
  findings: Finding[];
}

const LEVEL: Record<Reason, Level> = {
  pork: "haram",
  alcohol: "haram",
  blood: "haram",
  insect: "doubt",
  gelatine: "doubt",
  bone: "doubt",
  fat: "doubt",
  hair: "doubt",
  spirit: "doubt",
  meat: "doubt",
  rennet: "doubt",
  trace: "doubt",
  lecithin: "note",
  flavour: "note",
  cheese: "note",
  juice: "note",
};
/** Doubts that a vegetarian or vegan mark answers. */
const ANSWERED: Reason[] = ["fat", "rennet", "lecithin", "cheese", "juice"];
/** Doubts that a halal mark answers; pork, wine and blood stay a question. */
const HALAL_ANSWERS: Reason[] = [
  ...ANSWERED,
  "gelatine",
  "bone",
  "hair",
  "spirit",
  "meat",
  "insect",
  "flavour",
];

/** Lower case without accents, so one spelling serves for every packet. */
export const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss")
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/œ/g, "oe")
    .replace(/ł/g, "l")
    .replace(/ı/g, "i")
    .replace(/[_*]/g, "");

interface Rule {
  reason: Reason;
  /** Tested word by word on the whole list. */
  find: RegExp;
  /** The same ingredient, not the whole list, says it is something else. */
  unless?: RegExp;
  /** Shown as this E-number when the packet writes the name. */
  code?: string;
}
const PLANT =
  /pflanz|vegetab|vegetal|plant|soja|soya|\bsoy|sonnenblum|sunflower|tournesol|girasol|raps|colza|palm|kokos|coco|rizinus|bitkisel|roslinn|zonnebloem|\bvegan/;
const FISH = /fisch|fish|poisson|\bvis|pesce|pescad|balik|\bryb/;
const RULES: Rule[] = [
  // Pigs. “Butterschmalz” is ghee, “Rinderspeck” beef, “jambon de dinde” turkey.
  {
    reason: "pork",
    find: /\b(?:\p{L}*schwein\p{L}*|\p{L}*speck|\p{L}*schmalz|\p{L}*schinken\p{L}*|pork\p{L}*|bacon\p{L}*|ham|gammon|lard|lardons?|swine|porc|porcine?|jambon|saindoux|varkens?\p{L}*|spek|reuzel|suin[oaie]|maiale|strutto|pancetta|prosciutto|guanciale|lardo|cerdo|jamon|tocino|panceta|porco|toucinho|banha|domuz\p{L}*|wieprz\p{L}*|smalec|boczek|svinek\p{L}*|svine\p{L}*|flaskkott)\b/gu,
    unless:
      /butterschmalz|ganseschmalz|entenschmalz|pflanzenschmalz|zwiebelschmalz|meerschwein|rind|beef|boeuf|pute|truthahn|turkey|dinde|volaille|geflugel|hahnchen|huhn|chicken|poulet|lamm|\blamb|tacchino|pavo|\bpollo|bresaola|vegan|vegetar|pflanz|plant|hamburg/,
  },
  {
    reason: "blood",
    find: /\b(?:blut|blutplasma\p{L}*|blutwurst|blutpulver|blood|sang|bloed|bloedplasma|sangue|sangre|krew)\b/gu,
    unless: /orange|naranja|arancia|sanguin/,
  },
  // Drinks. Vinegar, yeast and grapes carry the same words and are fine.
  {
    reason: "alcohol",
    find: /\b(?:(?!\p{L}*schwein)\p{L}*wein|wines?|vins?|wijn|vino|vinho|sarap\p{L}*|wino|\p{L}*bier|beers?|birra|cerveza|cerveja|piwo|rum|rhum|whiske?y|vodka|wodka|votka|\p{L}*likor|liqueurs?|liquore|licor|\p{L}*brandy|cognac|weinbrand|armagnac|grappa|kirschwasser|tequila|sherry|marsala|amaretto|champagner|champagne|sekt|prosecco|sake|mirin|branntwein|schnaps|obstler|calvados|cidre|absinth\p{L}*|bourbon|vermouth|wermut)\b/gu,
    unless:
      /essig|vinegar|vinaigre|azijn|aceto|vinagre|sirke|\bocet|\beddik|traube|grape|raisin|\buva|druif|druiven|hefe|yeast|levure|lievito|levadura|\bgist\b|saure|\bacid|stein|ginger|root|alkoholfrei|entalkoholisiert|alcohol[ -]?free|non[ -]?alcoholic|sans alcool|aroma|arome|flavou?r|essen[zc]/,
  },
  {
    reason: "spirit",
    code: "E1510",
    find: /\b(?:\p{L}*alkohol|alcohol|alcool|alcol|alkol|ethanol|etanol|\p{L}*spiritus|entalkoholisiert\p{L}*)\b/gu,
    unless:
      /alkoholfrei|alcohol[ -]?free|sans alcool|senza alcol|sin alcohol|ohne alkohol|zucker|sugar|sucre|cetyl|stearyl|mehrwertig|polyol|essig|vinegar|vinaigre/,
  },
  // Insects. E124, E122 and E132 borrow the names but are synthetic.
  {
    reason: "insect",
    code: "E120",
    find: /\b(?:karmin\p{L}*|carmin|carmine|carminic|\p{L}*cochenille|cochineal|cochinilla|cocciniglia|koszenil\p{L}*)\b/gu,
    unless: /indigo|cochenillerot|rot a|red a|rouge a|ponceau|4r|azorubin/,
  },
  {
    reason: "insect",
    code: "E904",
    find: /\b(?:schellack|shellac|gomme[ -]laque|gommalacca|goma laca|schellak|szelak)\b/gu,
  },
  {
    reason: "gelatine",
    find: /\b\p{L}*(?:gelatine?\p{L}{0,2}|gelatyna|jelatin\p{L}*|zelatyna)\b/gu,
    unless: new RegExp(`${FISH.source}|vegan|pflanz|agar|halal`),
  },
  {
    reason: "fat",
    code: "E471",
    find: /\b(?:mono[ -]*(?:und|and|et|en|e|y|i|og|ve)?[ -]*di[ -]?(?:glycerid|gliceri|glicery)\p{L}*|\p{L}*(?:mono|di)gl[iy]cer[iy]d\p{L}*)\b/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E422",
    find: /\b(?:glycerin|glycerine|glycerol|gliserin|glicerina|glicerol|glycerolum)\b/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E476",
    find: /\b(?:pgpr|poly?glycer\p{L}*[ -]?poly?ri[cz]inole\p{L}*)\b/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E481",
    find: /\b\p{L}*stearoyl\p{L}*\b/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E491",
    find: /\bsorbitan\p{L}*\b/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E570",
    find: /\b(?:stearinsaure|stearic|stearique|\p{L}*stearat|stearate|speisefettsauren?)\b/gu,
    unless: new RegExp(`${PLANT.source}|glycerid|glicerid`),
  },
  {
    reason: "fat",
    find: /\b(?:tierisch\p{L}* (?:\p{L}+ )?fett\p{L}*|animal fats?|graisses? animales?|dierlijk vet|rindertalg|talg|tallow|suif|hayvansal yag\p{L}*)\b/gu,
  },
  {
    reason: "hair",
    code: "E920",
    find: /\b(?:l[ -])?cyst(?:ein|eine|in|ine)\b/gu,
    unless: /pflanz|ferment|synthet|vegan/,
  },
  {
    reason: "meat",
    code: "E631",
    find: /\b\p{L}*inosinat\p{L}*\b/gu,
    unless: PLANT,
  },
  {
    reason: "meat",
    code: "E627",
    find: /\b\p{L}*guanylat\p{L}*\b/gu,
    unless: PLANT,
  },
  {
    reason: "meat",
    code: "E635",
    find: /\b\p{L}*ribonu[kc]leotid\p{L}*\b/gu,
    unless: PLANT,
  },
  {
    reason: "rennet",
    find: /\b(?:lab|kalberlab|naturlab|\p{L}*rennet|presure|stremsel|caglio|cuajo|podpuszczka|lablos\p{L}*|pepsin)\b/gu,
    unless: /mikrob|microb|vegetar|pflanz|vegetal|\bplant|coagul\p{L}* microb/u,
  },
  // Meat is only as halal as its slaughter, which no list of contents shows.
  {
    reason: "meat",
    find: /\b(?:rind|rinder\p{L}*|rindfleisch\p{L}*|\p{L}*fleisch|kalbs?\p{L}*|hahnchen\p{L}*|huhn|huhner\p{L}*|geflugel\p{L}*|puten?\p{L}*|truthahn\p{L}*|enten?|entenfleisch|ganse\p{L}*|lamm\p{L}*|beef|veal|chicken|poultry|turkey|lamb|mutton|duck|meat|boeuf|veau|poulet|dinde|volaille|canard|agneau|mouton|viandes?|rundvlees|rund|kip|kippen\p{L}*|kalkoen|vlees|lamsvlees|manzo|bovin[oae]|vitello|pollo|tacchino|agnello|carne|carni|vacuno|ternera|pavo|cordero|sigir|dana|tavuk|hindi|kuzu|wolowin\p{L}*|kurczak\p{L}*|indyk\p{L}*|\p{L}*wurst|\p{L}*salami|salame|mortadella|chorizo|sucuk|merguez|\p{L}*leber)\b/gu,
    unless:
      /\beier|\bei\b|huhnerei|entenei|\begg|oeuf|\buov|huevo|yumurta|\beieren|frucht|kokos|coconut|coco\b|tomat|ersatz|alternativ|substitut|vegan|vegetar|pflanz|\bplant|fisch|fish|krebs|krabbe|muschel|milch|milk|\blait|latte|leche|halal|helal|from turkey|gelatin/,
  },
  // Said for completeness: it is in half of all foods and not on the packet.
  {
    reason: "flavour",
    find: /\b(?:\p{L}*aromen|\p{L}*aroma|flavou?rings?|flavou?rs?|aromes?|aromi|aromas|aroma's|vanilleextrakt|vanilla extract|extrait de vanille)\b/gu,
  },
  {
    reason: "lecithin",
    code: "E322",
    find: /\b\p{L}*le[cz]ithine?\p{L}{0,2}\b/gu,
    unless: PLANT,
  },
  {
    reason: "cheese",
    find: /\b(?:\p{L}*kase|\p{L}*cheese|fromages?|kaas|formaggi?o?|queso|peynir\p{L}*|\p{L}*parmesan|parmigiano|mozzarella|gouda|emmentaler|cheddar)\b/gu,
    unless: /mikrob|microb|vegan|vegetar|frischkase/,
  },
];
const NEGATED =
  /\b(?:ohne|keine?\p{L}*|frei von|sans|without|free (?:from|of)|does not contain|contains no|senza|sin|zonder|bez|icermez|uden|utan)\b[^,;.]*$/u;
const TRACES =
  /(?:kann|konnen)\s(?:\p{L}+\s){0,2}?(?:spuren|enthalten)[^.]*|(?:may|can) (?:also )?contain[^.]*|spuren von[^.]*|traces?(?: eventuelles| of| de)[^.]*|peut contenir[^.]*|kan sporen[^.]*|puo contenere[^.]*|puede contener[^.]*|eser miktarda[^.]*/gu;

/**
 * Australia, New Zealand and Hong Kong print the numbers without the E, after
 * the class: “Emulsifiers (471, 322)”, “Colour 120”, “乳化劑(471)”.
 */
const NUMBERED =
  /((?:emulsifiers?|colou?rs?|flavou?r enhancers?|humectants?|stabili[sz]ers?|thickeners?|glazing agents?|gelling agents?|anti-?caking agents?|raising agents?|acidity regulators?|food acids?|preservatives?|antioxidants?|sweeteners?|mineral salts?|vegetable gums?|flour treatment agents?|firming agents?|improvers?|bleaching agents?|foaming agents?|[剤剂劑料]|유화제|색소)\s*[(:\[]?\s*(?:ins\s*)?)((?:\d{3,4}[a-j]?(?:\s?\([ivx]+\))?(?:\s?\([^)\d]{0,24}\))?(?:\s*(?:,|;|、|&|\band\b|\bor\b)\s*)?)+)/giu;
const numbered = (text: string) =>
  text.replace(
    NUMBERED,
    (_, name: string, numbers: string) =>
      name + numbers.replace(/\b(\d{3,4}[a-j]?)\b/gi, "e$1"),
  );

/** The one ingredient around a word, with the brackets that belong to it. */
function around(text: string, start: number, end: number): [number, number] {
  let from = start;
  while (from > 0 && !/[,;:([.•\n]/.test(text[from - 1])) from--;
  let to = end,
    depth = 0;
  // A bracket longer than a remark is a list of its own.
  while (to < text.length && to - end <= 90) {
    const sign = text[to];
    if (/[([]/.test(sign)) depth++;
    else if (/[)\]]/.test(sign)) {
      if (!depth) break;
      depth--;
    } else if (!depth && /^(?:[,;•\n]|\.(?:\s|$))/.test(text.slice(to, to + 2)))
      break;
    to++;
  }
  return [from, to];
}

interface Reading {
  findings: Finding[];
  /** E-numbers that were read, also those the packet explains. */
  codes: Set<string>;
}
export function readIngredients(written: string): Reading {
  const text = numbered(plain(written)).replace(TRACES, " ");
  const findings: Finding[] = [];
  const codes = new Set<string>();
  const seen = new Set<string>();
  const add = (reason: Reason, name: string, word: string) => {
    const key = `${reason}:${plain(name)}`;
    if (seen.has(key)) return;
    seen.add(key);
    findings.push({ level: LEVEL[reason], reason, name, word });
  };
  for (const found of text.matchAll(
    /\be[ -]?(\d{3,4})[ ]?([a-j]?)\b(?:\s?\(?[ivx]+\)?)?/g,
  )) {
    const item = additive(found[1] + found[2]);
    if (!item) continue;
    codes.add(item.code);
    if (!item.reason) continue;
    const [from, to] = around(text, found.index, found.index + found[0].length);
    const own = text.slice(from, to);
    if (["fat", "lecithin", "meat"].includes(item.reason) && PLANT.test(own))
      continue;
    if (item.reason === "gelatine" && FISH.test(own)) continue;
    add(item.reason, `${item.code} · ${item.name}`, found[0]);
  }
  for (const { reason, find, unless, code } of RULES)
    for (const found of text.matchAll(find)) {
      const [from, to] = around(
        text,
        found.index,
        found.index + found[0].length,
      );
      const own = text.slice(from, to);
      if (NEGATED.test(text.slice(from, found.index))) continue;
      const item = code ? additive(code) : null;
      if (item) codes.add(item.code);
      // The database gives gelatine a number of its own.
      if (reason === "gelatine") codes.add("E428").add("E441");
      if (unless?.test(own)) continue;
      if (item) {
        // The packet's own number, such as E472e, is more exact.
        const base = item.code.slice(0, 4);
        if (
          findings.some(
            (one) =>
              one.reason === reason &&
              (one.name.startsWith(base) ||
                own.includes(one.name.split(" ")[0].toLowerCase())),
          )
        )
          continue;
        add(reason, `${item.code} · ${item.name}`, found[0]);
      } else add(reason, wordAt(written, found[0]) ?? found[0], found[0]);
    }
  if (ASIAN.test(written))
    for (const { reason, word, code } of readAsian(written)) {
      const item = code ? additive(code) : null;
      if (item) codes.add(item.code);
      if (reason === "gelatine") codes.add("E428").add("E441");
      add(reason, item ? `${item.code} · ${item.name}` : word, word);
    }
  // Pork gelatine is told once, as pork.
  const pork = findings.some(({ reason }) => reason === "pork");
  return {
    findings: findings.filter(
      ({ reason, name }) =>
        !(
          pork &&
          (reason === "gelatine" || reason === "meat") &&
          /schwein|pork|porc|varken|suin|cerdo|domuz|wieprz|schinken|豚|猪|豬|돼지/.test(
            plain(name),
          )
        ),
    ),
    codes,
  };
}
/** The word as the packet writes it, with its capitals and accents. */
function wordAt(written: string, word: string): string | null {
  for (const part of written.split(/[^\p{L}\p{M}'’-]+/u))
    if (plain(part) === word) return part.replace(/^_|_$/g, "");
  return null;
}

export interface Product {
  code: string;
  name: string;
  brand: string;
  /** Address of a small photo of the packet, or nothing. */
  picture: string;
  /** The list of contents in the packet's own language. */
  ingredients: string;
  language: string;
  /** Open Food Facts’ own keys, such as “en:pork”. */
  tags: string[];
  additives: string[];
  labels: string[];
  categories: string[];
  /** Per cent, where known. */
  alcohol: number | null;
  /** The list comes from this person's own photo, in whatever language. */
  own?: boolean;
  /** From a government list instead of Open Food Facts. */
  list?: "us" | "kr";
}
/** Languages whose words the rules above know. */
const KNOWN = [
  "de",
  "en",
  "fr",
  "nl",
  "it",
  "es",
  "tr",
  "pl",
  "da",
  "sv",
  "pt",
  "ja",
  "ko",
  "zh",
];
const NAMED_DRINK =
  /^en:(?:alcoholic-beverages|wines|red-wines|white-wines|sparkling-wines|beers|hard-liquors|spirits|liqueurs|ciders|whiskys|vodkas|rums|champagnes)$/;

export function assessProduct(product: Product): Result {
  const tagText = product.tags
    .map((tag) => tag.replace(/^\w\w:/, "").replace(/-/g, " "))
    .join(", ");
  const text = product.ingredients.trim();
  const reads = text && (product.own || KNOWN.includes(product.language));
  const { findings, codes } = readIngredients(reads ? text : tagText || text);
  const add = (reason: Reason, name: string) => {
    if (!findings.some((one) => one.reason === reason && one.name === name))
      findings.push({ level: LEVEL[reason], reason, name });
  };
  for (const tag of product.additives) {
    const item = additive(tag.replace(/^\w\w:/, ""));
    if (
      item?.reason &&
      !codes.has(item.code) &&
      !codes.has(item.code.slice(0, 4))
    )
      add(item.reason, `${item.code} · ${item.name}`);
  }
  const category = (name: RegExp) =>
    product.categories.some((c) => name.test(c));
  const free =
    category(/non-alcoholic-(?:beer|wine)|alcohol-free|dealcoholi[sz]ed/) ||
    product.labels.some((label) => /alcohol-free|without-alcohol/.test(label));
  const percent = product.alcohol ?? 0;
  if (percent >= 1.2 || (category(NAMED_DRINK) && !free && percent !== 0.5))
    add("alcohol", percent ? `${percent}%` : product.name);
  else if (percent > 0 || (free && category(NAMED_DRINK)))
    add("trace", percent ? `${percent}%` : product.name);
  if (category(/^en:(?:pork|hams|bacons?|lardons|pork-.*|.*-pork)$/))
    if (
      !findings.some(({ reason }) => reason === "pork") &&
      !category(/turkey|poultry|chicken|beef|halal/)
    )
      add("pork", product.name);
  if (
    category(/^en:(?:meats|meats-and-their-products|poultries|sausages)$/) &&
    !category(/meat-(?:alternatives|analogues)|vegetarian|vegan/) &&
    !findings.some(({ reason }) => ["pork", "meat"].includes(reason))
  )
    add("meat", product.name);
  if (category(/^en:(?:apple-juices|clear-.*juices|grape-juices)$/))
    add("juice", product.name);

  const marked = (name: RegExp) =>
    product.labels.some(
      (label) => name.test(label) && !/non-|not-/.test(label),
    );
  const halal = marked(/halal|helal/);
  const answered: Reason[] = [
    ...(halal ? HALAL_ANSWERS : []),
    ...(marked(/vegan|vegetarian|vegetarisch/) ? ANSWERED : []),
    ...(marked(/vegan/) ? (["insect", "hair", "bone"] as Reason[]) : []),
  ];
  const left = findings.filter(({ reason }) => !answered.includes(reason));
  // In a language that is not read here, only what the database itself has
  // recognised counts, and “nothing found” only if that is all of it.
  const enough =
    !!reads ||
    (product.tags.length > 0 && product.tags.every((tag) => /^en:/.test(tag)));
  return {
    verdict: decide(left, halal, enough),
    findings: sorted(left),
  };
}
const sorted = (findings: Finding[]) => {
  const order: Level[] = ["haram", "doubt", "note"];
  return findings.sort(
    (a, b) => order.indexOf(a.level) - order.indexOf(b.level),
  );
};
function decide(findings: Finding[], halal: boolean, enough: boolean): Verdict {
  const has = (level: Level) => findings.some((one) => one.level === level);
  // A halal mark beside wine or pork: one of the two entries must be wrong.
  if (has("haram")) return halal ? "doubt" : "haram";
  if (halal) return "halal";
  if (has("doubt")) return "doubt";
  return enough ? "clear" : "unknown";
}
export function assessText(text: string): Result {
  const { findings } = readIngredients(text);
  return { verdict: decide(findings, false, true), findings: sorted(findings) };
}

/** The list cut where a finding stands, so the page can point at it. */
export function marked(
  text: string,
  findings: Finding[],
): { text: string; level: Level | null }[] {
  const levels = new Map<string, Level>();
  const pieces: string[] = [];
  for (const { word = "", level } of findings)
    if (ASIAN.test(word)) {
      levels.set(word, level);
      // On the packet the word may be broken by a blank.
      pieces.push(
        [...word]
          .map((sign) => sign.replace(/[^\p{L}\d]/u, "\\$&"))
          .join("\\s*"),
      );
    }
  if (pieces.length) {
    const other = findings.filter(({ word = "" }) => !ASIAN.test(word));
    return text
      .split(
        new RegExp(
          `(${pieces.sort((a, b) => b.length - a.length).join("|")})`,
          "u",
        ),
      )
      .flatMap((part, i) =>
        i % 2
          ? [
              {
                text: part,
                level: levels.get(part.replace(/\s/g, "")) ?? null,
              },
            ]
          : marked(part, other),
      );
  }
  for (const { word = "", level } of findings)
    // An E-number is one piece; of several words each long one counts.
    for (const part of /^e[ -]?\d/.test(word)
      ? [word.replace(/[^a-z\d]/g, "")]
      : word.split(/[^\p{L}]+/u).filter((one) => one.length > 2))
      levels.set(part, level);
  const parts: { text: string; level: Level | null }[] = [];
  for (const part of text.split(
    /(\bE[ -]?\d{3,4}[a-j]?\b|\b\d{3,4}[a-j]?\b|[\p{L}\p{M}]+)/iu,
  )) {
    const key = plain(part).replace(/[ -]/g, "");
    const level =
      levels.get(/^\d{3,4}[a-j]?$/.test(key) ? `e${key}` : key) ?? null;
    const last = parts.at(-1);
    if (last && last.level === level) last.text += part;
    else if (part) parts.push({ text: part, level });
  }
  return parts;
}

/** Words that must not be missed because one letter was read wrongly. */
const KEY =
  "gelatine schweinefleisch schweinegelatine schweinefett schweineschmalz schweineschwarte karmin carmine cochenille schellack shellac alkohol alcohol ethanol weinbrand branntwein diglyceride diglyceriden diglycerides glycerin glycerine cystein cysteine pancetta prosciutto saindoux porcine rinderfett".split(
    " ",
  );
function oneOff(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  let end = 0;
  while (
    end < Math.min(a.length, b.length) - start &&
    a.at(-1 - end) === b.at(-1 - end)
  )
    end++;
  return Math.max(a.length, b.length) - start - end <= 1;
}
const HEADINGS =
  "zutaten ingredients ingredient ingredienser ingredienti ingredientes ingredienten icindekiler skladniki inhaltsstoffe".split(
    " ",
  );
/** Whether a list of contents was photographed at all, or something else. */
export const isList = (text: string) =>
  ASIAN_LIST.test(text.replace(/\s/g, "")) ||
  plain(text)
    .split(/[^\p{L}\d]+/u)
    .some(
      (word) =>
        word.length > 5 && HEADINGS.some((heading) => oneOff(word, heading)),
    );
/** Text from a photo: lines joined and single wrong letters put right. */
export const mend = (text: string) =>
  text
    .replace(/(\p{L})[-¬]\s*\n\s*(\p{Ll})/gu, "$1$2")
    .replace(
      /(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー、,])\s*\n\s*(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー])/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .replace(/[\p{L}\p{M}\d|]{6,}/gu, (word) => {
      const letters = plain(word);
      if (KEY.includes(letters)) return word;
      // “rn” and “m” look alike.
      const other = letters.replace(/rn/g, "m");
      return KEY.find((key) => key === other || oneOff(letters, key)) ?? word;
    })
    .trim();
