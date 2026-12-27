import type { Reason } from "./additives.ts";

/**
 * The words on Japanese, Korean and Chinese packets. These languages are
 * written without spaces, or broken anywhere in a line, so whole pieces of
 * text are looked at and not single words. The lists follow the ones that
 * Muslims in Japan, Korea and China keep for shopping.
 */
export const ASIAN =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

interface Rule {
  reason: Reason;
  find: RegExp;
  /** The same ingredient says it is something else. */
  unless?: RegExp;
  code?: string;
}
const PLANT =
  /植物|大豆|パーム|ヤシ|なたね|菜種|ひまわり|棕榈|棕櫚|椰子|葵花|菜籽|식물|대두|팜|해바라기|유채|야자/;
const FISH = /魚|鱼|フィッシュ|어류|생선|피쉬|피시/;
const BIRD =
  /鶏|鳥|チキン|ターキー|七面鳥|鴨|牛|ビーフ|羊|ラム|馬|魚|ツナ|まぐろ|サーモン|鸡|雞|鸭|鱼|素食|植物|大豆|닭|치킨|칠면조|오리|쇠고기|소고기|비프|연어|참치|식물|콩/;
const RULES: Rule[] = [
  // Pigs. 河豚 is the puffer fish, 猪苓 a mushroom, 돼지감자 an artichoke.
  {
    reason: "pork",
    find: /(?<![河海江])豚(?:(?![不無无未])\p{Script=Han}){0,3}|[猪豬](?![苓籠笼])(?:(?![不無无未])\p{Script=Han}){0,3}|ポーク\p{Script=Katakana}*|とんこつ|トンコツ|とんかつ(?!ソース)|トンカツ(?!ソース)|[돼되][지자](?!감자)(?=고기|기름|뼈|껍|비계|지방|간|등|안심|갈비|[,(;]|$)(?:(?!무첨|불사|함유)\p{Script=Hangul})*|돈(?:육|지|골|피|분|장|족|혈|후지|전지|등심|안심|까스|가스|카츠|코츠)|돼지(?!감자)|삼겹살|족발|제육|포크(?=엑|추|본|시즈닝|커틀|분말|맛|스톡)/gu,
  },
  {
    reason: "pork",
    find: /ラード|ベーコン|生ハム|ハム(?!スター)|チャーシュー|叉焼|叉烧|叉燒|火腿|培根|腊肉|臘肉|(?<![샐말밀글])라드|베이컨|햄(?!프|스터)|하몽|프로슈토|판체타|스팸|(?<=[,(:])[행햅햠헴](?=[,(;])/gu,
    unless: BIRD,
  },
  {
    reason: "blood",
    find: /血(?:漿|浆|液|粉|豆腐)|[鴨鸭]血|血しょう|ブラッドソーセージ|선지|혈장|혈액|순대/gu,
  },
  // Drinks. Vinegar, yeast, hops and tartaric acid carry the same words.
  {
    reason: "alcohol",
    find: /[\p{Script=Han}\p{Script=Katakana}]*酒(?![石精花种種粕糟酵かカ母店家造蔵厂廠业業])|みりん(?!風)|ミリン(?!風)|味[醂淋](?!風)|米醂|(?:赤|白|ロゼ|スパークリング)?ワイン|ビール(?!酵母)|ウ[イィ]スキー|ブランデー|ラム酒|リキュール|ウォッカ|焼酎|シャンパン|シェリー|マルサラ|コニャック|白[兰蘭]地|威士忌|伏特加|香[槟檳]|미림|맛술|미술|요리술|청주(?!시)|소주|맥주(?!효모)|(?:레드|화이트)?와인|포도주|럼주|다크럼|화이트럼|위스키|브랜디|리큐[르어]|보드카|막걸리|탁주|약주|사케|정종|꼬냑|코냑|샴페인|매실주|과실주/gu,
    unless:
      /[酢醋]|ビネガー|酵母|ノンアルコール|無酒精|无酒精|風味|香料|フレーバー|식초|비니거|비네거|발사믹|효모|무알[코콜]|향료|향\b|색소/,
  },
  {
    reason: "spirit",
    code: "E1510",
    find: /酒精|酒[粕糟]|酒かす|酒種|エタノール|エチルアルコール|アルコール|みりん風|(?:発酵|醸造)調味[料液]|乙醇|(?<!제)주정(?!제)|알코올|알콜|에탄올/gu,
    unless:
      /[酢醋]|ノンアルコール|アルコール(?:0|ゼロ|フリー)|糖アルコール|無酒精|无酒精|식초|무알[코콜]|당알[코콜]/,
  },
  {
    reason: "insect",
    code: "E120",
    find: /コチニール(?:(?![不無无未])\p{Script=Han})*|カルミン(?:(?![不無无未])\p{Script=Han})*|胭脂[虫蟲][红紅]?|코치닐(?:(?!무첨|불사|함유)\p{Script=Hangul})*|카르민산?|카민산?/gu,
  },
  {
    reason: "insect",
    code: "E904",
    find: /シェラック|セラック|[虫蟲][胶膠]|紫[胶膠]|쉘락|셸락|셀락/gu,
  },
  {
    reason: "insect",
    find: /ラック色素|락색소|紫[胶膠]红|紫草茸/gu,
  },
  {
    reason: "gelatine",
    find: /(?:(?![不無无未])\p{Script=Han})*ゼラチン|コラーゲン\p{Script=Katakana}*|明[胶膠]|吉利[丁T]|[胶膠]原蛋白|젤라틴|콜라겐/gu,
    unless: new RegExp(`${FISH.source}|素食|할랄|ハラール|清真`),
  },
  {
    reason: "bone",
    find: /骨灰|骨リン酸|焼成骨|골분|골회/gu,
  },
  // Emulsifiers and shortening, unless their plant is named.
  {
    reason: "fat",
    code: "E471",
    find: /グリセリン(?:クエン酸|コハク酸|ジアセチル酒石酸|酢酸|乳酸)?脂肪酸エステル|モノグリセ(?:リド|ライド)|ジグリセ(?:リド|ライド)|[单單][^\p{L}]{0,2}[双雙]\p{Script=Han}{0,2}甘油(?:(?![不無无未])\p{Script=Han})*|[单單][硬脂](?:(?![不無无未])\p{Script=Han})*甘油(?:(?![不無无未])\p{Script=Han})*|脂肪酸甘油[酯脂]|글리세린지방산에스테르|모노글리세리드|디글리세리드/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E476",
    find: /ポリグリセリン\p{L}*エステル|聚甘油(?:(?![不無无未])\p{Script=Han})*[酯脂]|폴리글리세린(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E473",
    find: /ショ糖脂肪酸エステル|蔗糖脂肪酸[酯脂]|자당지방산에스테르/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E491",
    find: /ソルビタン\p{L}*エステル|[山失]梨醇酐(?:(?![不無无未])\p{Script=Han})*|소르비탄지방산에스테르/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E481",
    find: /ステアロイル乳酸\p{L}*|硬脂[酰醯]乳酸(?:(?![不無无未])\p{Script=Han})*|스테아릴젖산(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E422",
    find: /(?<!ポリ)グリセリン(?!\p{L}*エステル)|(?<![聚酸双雙单單硬脂])甘油(?![三二双雙单單酯])|(?<!폴리)글리세린(?!지방산)/gu,
    unless: PLANT,
  },
  {
    reason: "fat",
    code: "E570",
    find: /ステアリン酸\p{L}*|硬脂酸(?:(?![不無无未])\p{Script=Han})*|스테아린산(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
    unless: new RegExp(`${PLANT.source}|エステル|乳酸|甘油|에스테르`),
  },
  {
    reason: "fat",
    find: /乳化剤|乳化[剂劑]|유화제/gu,
    unless: new RegExp(
      `${PLANT.source}|レシチン|卵[由黄黃]|磷脂|레시틴|E\\d{3}`,
    ),
  },
  {
    reason: "fat",
    find: /ショートニング|起酥油|쇼트닝|(?:食用精製)?加工油脂|가공유지|動物性?(?:油脂|脂肪|油)|动物性?(?:油脂|脂肪|油)|동물성(?:유지|지방|기름)|牛脂|ヘット|鶏[油脂]|[鸡雞][油脂]|牛油(?!果)|(?<![\p{Script=Hangul}])우지|정제우지|계유/gu,
    unless: PLANT,
  },
  {
    reason: "hair",
    code: "E920",
    find: /(?:L-)?システイン\p{L}*|半?胱[氨胺]酸(?:(?![不無无未])\p{Script=Han})*|(?:L-)?시스테인(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
  },
  {
    reason: "meat",
    code: "E635",
    find: /5'?-?リボヌクレオ[チタ][ドイ]\p{L}*|リボヌクレオチド\p{L}*|呈味核[苷甘]酸(?:(?![不無无未])\p{Script=Han})*|리보뉴클레오[티타](?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
  },
  {
    reason: "meat",
    code: "E631",
    find: /(?:5'?-?)?イノシン酸\p{L}*|肌苷酸(?:(?![不無无未])\p{Script=Han})*|次黃嘌呤(?:(?![不無无未])\p{Script=Han})*|(?:5'?-?)?이노신산(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
  },
  {
    reason: "meat",
    code: "E627",
    find: /(?:5'?-?)?グアニル酸\p{L}*|[鸟鳥]苷酸(?:(?![不無无未])\p{Script=Han})*|鳥嘌呤(?:(?![不無无未])\p{Script=Han})*|(?:5'?-?)?구아닐산(?:(?!무첨|불사|함유)\p{Script=Hangul})*/gu,
  },
  {
    reason: "rennet",
    find: /レンネット|凝乳酶|[皱皺]胃酶|렌[넷닛]|레닛|응유효소/gu,
    unless: /微生物|植物|미생물|식물/,
  },
  // Meat is only as halal as its slaughter, which no list of contents shows.
  {
    reason: "meat",
    find: /[牛鶏鳥羊鴨馬鹿][肉骨]\p{L}{0,4}|(?:チキン|ビーフ|マトン|ターキー|ミート)\p{Script=Katakana}*|ラム肉|七面鳥|(?<![魚果])肉エキス|食肉|畜肉\p{L}{0,4}|[挽ひ]き?肉|鶏ガラ|ソーセージ|ウイン?ナー|サラミ|[鸡雞鸭鹅鵝][肉骨](?:(?![不無无未])\p{Script=Han})*|[鸡雞][精粉汁]|火[鸡雞]|香[肠腸]|[腊臘][肠腸]|午餐肉|肉[松鬆燥]|(?:쇠|소|닭|오리|양|말)고기\p{Script=Hangul}{0,4}|우육|계육|닭(?!의)\p{Script=Hangul}{0,3}|치킨\p{Script=Hangul}{0,3}|비프\p{Script=Hangul}{0,3}|칠면조|식육|사골\p{Script=Hangul}{0,3}|우골\p{Script=Hangul}{0,3}|소시지|소세지|살라미|페퍼로니|육수/gu,
    unless:
      /植物|大豆|素食|代替|ベジ|代[肉]|魚肉ソ|할랄|ハラール|清真|식물|콩고기/,
  },
  {
    reason: "cheese",
    find: /\p{Script=Katakana}*チーズ|奶酪|[干乾]酪|乳酪|起司|芝士|(?:(?!무첨|불사|함유)\p{Script=Hangul})*치즈/gu,
  },
  {
    reason: "flavour",
    find: /(?<![辛])香料|香精|フレーバー|합성향료|천연향료|(?<!신)향료/gu,
  },
  {
    reason: "lecithin",
    code: "E322",
    find: /レシチン|(?:卵)?磷脂|레시틴/gu,
    unless: PLANT,
  },
];
/** “Not used”, “0 %”: after the word in Japanese and Korean, before it in Chinese. */
const NOT_AFTER =
  /^[^,;(]{0,4}?(?:不使用|無添加|は?使用して(?:い|お)?り?ま?せん|を?含みません|フリー|0(?:\.0+)?%|무첨가|불?사용(?:안|하지)|없음|未添加)/u;
const NOT_BEFORE = /(?:不含|无|無|未添加|不添加|零|非|무)[^,;(]{0,3}$/u;
/** Sentences on what else the factory makes. */
const TRACES =
  /(?:本(?:製品|品|商品|工場|ライン)|この(?:製品|商品)|同じ|同一)[^;]*?(?:製造(?:工場|ライン|設備|施設)?(?:では)?|工場|ライン|設備)[^;]*(?:製造|生産|使用|扱)[^;]*|(?:본|이|동)제[품조][^;.]*?(?:같은|동일)[^;.]*|(?:같은|동일한?)(?:제조)?(?:시설|라인|공장)[^;.]*|(?:此|本|该|該)[^;,]{0,8}(?:生[产產]|加工|工厂|工廠|设备|設備)[^;]*|(?:可能|或)含有?[^;]*|혼입(?:가능|될)[^;.]*/gu;

/** One kind of comma, no blanks: how the rules above expect the text. */
export const asianText = (text: string) =>
  text
    .normalize("NFKC")
    .replace(/[\s\u200b]+/gu, (gap, at: number, whole: string) =>
      ASIAN.test(whole[at - 1] ?? "") ||
      ASIAN.test(whole[at + gap.length] ?? "")
        ? ""
        : " ",
    )
    .replace(/[、،・·•|/]/g, ",")
    .replace(/[。!！]/g, ";")
    .replace(/[【〔「『\[{]/g, "(")
    .replace(/[】〕」』\]}]/g, ")");

/** The ingredient around a word, with the bracket that explains it. */
function around(text: string, start: number, end: number): [number, number] {
  let from = start;
  while (from > 0 && !/[,;:(]/.test(text[from - 1])) from--;
  let to = end;
  let depth = 0;
  while (to < text.length && to - end <= 60) {
    if (text[to] === "(") depth++;
    else if (text[to] === ")") {
      if (!depth--) break;
    } else if (!depth && /[,;]/.test(text[to])) break;
    to++;
  }
  return [from, to];
}

export interface Found {
  reason: Reason;
  /** As the packet writes it. */
  word: string;
  code?: string;
}
export function readAsian(written: string): Found[] {
  const text = asianText(written).replace(TRACES, "");
  const found: Found[] = [];
  for (const { reason, find, unless, code } of RULES)
    for (const { 0: word, index } of text.matchAll(find)) {
      const [from, to] = around(text, index, index + word.length);
      const own = text.slice(from, to);
      if (
        !word ||
        unless?.test(own) ||
        NOT_AFTER.test(text.slice(index + word.length, to)) ||
        NOT_BEFORE.test(text.slice(from, index))
      )
        continue;
      if (!found.some((one) => one.word === word && one.reason === reason))
        found.push({ reason, word, code });
    }
  // “牛肉” inside “牛肉エキス” and pork told as meat once more are left out.
  return found.filter(
    ({ word, reason }) =>
      !found.some(
        (other) =>
          other.word !== word &&
          other.word.includes(word) &&
          (other.reason === reason || other.reason === "pork"),
      ),
  );
}
/** The headings under which the contents stand. */
export const ASIAN_LIST =
  /原材料|原料|配料|成[分份]|内容物|內容物|원재료|원료|원자재/;
