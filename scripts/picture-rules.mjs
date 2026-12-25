/** Words that call for a picture, with their weight, matched as whole words. */
export const RULES = {
  adhan: [
    [
      "adh?an|adhān|athan|muezzin|mu'adh?dhins?|call(?:s|ed|ing)? (?:to|for) (?:the )?prayer|iq[aā]mah?|bil[aā]l",
      2,
    ],
  ],
  friday: [
    ["friday|jumu'?ah|khutbah|sermon", 2],
    ["pulpit|minbar", 1.6],
  ],
  eclipse: [["eclipse[sd]?|kusuf", 5]],
  nightprayer: [
    [
      "night prayer|pray(?:s|ed|ing)? (?:at|in|during) (?:the )?night|qiy[aā]m|tahajjud|witr|tar[aā]w[iī]h|last third of the night|stand(?:s|ing)? (?:at|in) (?:the )?night|voluntary night",
      3,
    ],
  ],
  rows: [
    [
      "rows?|congregation(?:al)?|im[aā]m|behind (?:him|the)|lead(?:s|ing)? the prayer|led (?:us|them|the people)",
      1.7,
    ],
  ],
  mosque: [["mosques?|masjid|quba", 2]],
  times: [
    [
      "prayer times?|times? of (?:the )?prayers?|noon|zuhr|dhuhr|'?asr|afternoon prayer|maghrib|'?ish[aā]'?|on time|delay(?:s|ed|ing)? the prayer|sunset",
      1.3,
    ],
    ["fajr|dawn prayer|zenith", 1.4],
  ],
  prayer: [
    [
      "pray(?:s|ed|ing)?|prayers?|sal[aā]h|rak'?ahs?|prostrat(?:e|es|ed|ing|ions?)|bow(?:s|ed|ing)?|tashahhud|tasl[iī]m|takb[iī]r|qunut|sutrah|qiblah",
      1,
    ],
  ],
  wudu: [
    ["ablution|wud[uū]'?|wipe[sd]? (?:over )?his head|rins(?:e|es|ed|ing)", 2],
  ],
  bath: [
    [
      "gh?usl|bath(?:e|es|ed|ing)?|junub|ritual(?:ly)? impur(?:e|ity)|major impurity|janabah|semen|wash(?:es|ed|ing)?|purif(?:y|ied|ies|ication)|urin(?:e|ate|ated|ating)|impurity|impurities|relieve[sd]? (?:himself|oneself|themselves)|answer(?:s|ing)? the call of nature|defecat\\w+|tayammum|toilet|istinja'?|stones",
      1.4,
    ],
  ],
  siwak: [["siw[aā]k|miswak|tooth-?stick", 5]],
  shoes: [["leather socks?|khuff\\w*|shoes?|sandals?|socks", 2.6]],
  calendar: [
    [
      "menses|menstruat\\w+|menstrual|istih[aā]dah|post-?partum|waiting period|'?iddah",
      3,
    ],
  ],
  quran: [
    [
      "qur'?[aā]n|s[uū]rah|s[uū]rat|verses?|recit(?:e|es|ed|er|ers|ing|ation)|f[aā]tihah|baqarah|ikhl[aā]s|kursi|mu'?awwidhat\\w*|revealed",
      1.5,
    ],
  ],
  knowledge: [
    [
      "knowledge|scholars?|learn(?:s|ed|ing)?|teach(?:es|ing|er)?|taught|student|understanding of (?:the )?religion|ignoran(?:t|ce)",
      1.8,
    ],
  ],
  writing: [
    [
      "wr[io]te|written|writing|sunnah|innovat\\w+|hadiths?|narrat(?:e|es|ing) from me|lies? (?:about|against|on) me",
      1.5,
    ],
  ],
  one: [
    [
      "oneness|taw[hḥ][iī]d|associat(?:e|es|ing|ed)|polytheis\\w+|shirk|none (?:has the right|is worthy)|no god but|worship(?:s|ed|ing)? (?:none|allah)|lord of the worlds|greatest name|names and attributes|ninety-nine",
      1.7,
    ],
    ["testif(?:y|ies|ied)|testimony of faith|islam is built", 1.5],
  ],
  light: [
    [
      "angels?|gabriel|jibr[iī]l|light|intention|sincer(?:e|ity|ely)|throne|descends?",
      1.3,
    ],
  ],
  cave: [["cave|hira|revelation|the three men", 2.4]],
  madinah: [
    ["madinah|medina|ans[aā]r|ab[uū] bakr|emigrat\\w+|hijrah", 0.9],
    ["seal of the prophets|my nation|generation", 1.2],
  ],
  letter: [
    [
      "letters? to|a letter|envoys?|messengers? to|heraclius|caesar|chosroes|sent a letter",
      2.2,
    ],
  ],
  ramadan: [
    [
      "ramad[aā]n|laylat|night of (?:decree|qadr)|crescent|new moon|i'?tik[aā]f",
      2.6,
    ],
  ],
  iftar: [
    [
      "fast(?:s|ed|ing)?|break(?:s|ing)? (?:his|the|their|your) fast|iftar|suh[uū]r|pre-dawn meal|suhoor",
      2.4,
    ],
  ],
  eid: [
    ["'?[iī]d|eid|'?ashura|festivals?", 2.4],
    ["udhiyah|adha|sacrificial animal", 1.2],
  ],
  kaaba: [
    [
      "ka'?bah|taw[aā]f|circumambulat\\w+|black stone|sacred house|sa'y|as-?saf[aā]|marwah|zamzam|makkah|mecca",
      2.3,
    ],
  ],
  hajj: [
    [
      "hajj|pilgrim(?:s|age)?|'?umrah|ihr[aā]m|'?arafah?|'?arafat|min[aā]|muzdalifah|jamrah?|jam[aā]r\\w*|talbiyah|muhrim|hady",
      2.5,
    ],
  ],
  charity: [
    [
      "charit(?:y|ies|able)|sadaqah|alms|spend(?:s|ing)?|spent|generous|generosity|giv(?:e|es|ing) (?:in charity|to the poor)|donat\\w+|the poor|needy|upper hand|gifts?|mis(?:er|erly|erliness)|stingy|stinginess",
      2,
    ],
  ],
  zakat: [["zak[aā]h?t?|nis[aā]b|sa'?s? of|wasqs?|one-tenth", 2.6]],
  scales: [
    [
      "scales?|balance|justice|injustice|unjust\\w*|oppress\\w*|judg(?:e|es|ed|ing|ment)|ruling between|witness(?:es)?|retaliation|retribution|blood money|punish(?:ment|ed)|hadd|lash(?:es)?|flog\\w*|theft|thief|st(?:o|ea)le?|adulter\\w+|major sins?|stoned",
      1.5,
    ],
  ],
  market: [
    [
      "markets?|s(?:e|o)ld|sell(?:s|er|ing)?|buy(?:s|er|ing)?|bought|trad(?:e|er|ing|ers)|merchants?|transactions?|sales?|cheat(?:s|ed|ing)?|deceiv\\w+|bargain|auction|price",
      2,
    ],
  ],
  contract: [
    [
      "debts?|debtor|creditor|loans?|usury|riba|contracts?|stipulat\\w+|mortgag\\w+|inherit\\w*|bequ\\w+|his will|a will|endow\\w*|owe[sd]?|guarant\\w+|partners?|lease|covenant|oaths?|vows?|sw(?:ear|ore|earing|orn)|expiation",
      1.5,
    ],
  ],
  gold: [["gold|silver|silk|rings?|brocade|jewel\\w*", 2.2]],
  food: [
    [
      "eat(?:s|ing|en)?|ate|food|meals?|hungry|hunger|dish|bread|feed(?:s|ing)?|fed|lick|garlic|onions?|right hand|vinegar|satiated|fill(?:ed)? his stomach",
      1.6,
    ],
  ],
  drink: [
    [
      "drink(?:s|ing)?|drank|drunk while|milk|vessels?|pots?|water-?skin|cup",
      1.7,
    ],
  ],
  wine: [
    [
      "wine|intoxicants?|intoxicat\\w+|khamr|alcohol|liquor|drunk(?:ard|en|ards)?|nab[iī]dh",
      4,
    ],
  ],
  honey: [
    [
      "medicines?|medical|cure[sd]?|remed(?:y|ies)|honey|black seed|cupping|treatment|disease|plague|leprosy|leper|evil eye|ruqyah|contagio\\w+|'?ajwah",
      2.4,
    ],
  ],
  sick: [
    [
      "sick(?:ness)?|ill(?:ness)?|fever|patient|pain|visit(?:s|ed|ing)? the sick|wheezing|fatigue",
      2,
    ],
  ],
  grave: [
    [
      "graves?|buried|bur(?:y|ial)|funerals?|dead|deceased|shroud\\w*|died|dies|dying|death|wail\\w*|mourn\\w*|cemetery|bier|corpse",
      1.8,
    ],
  ],
  judgement: [
    [
      "day of (?:judge?ment|resurrection|reckoning)|resurrect\\w+|hereafter|brought to account|intercession|reckon\\w*|gather(?:ed)? (?:barefoot|on)|bridge over|sirat|the basin",
      1.7,
    ],
  ],
  signs: [
    [
      "the hour|dajj[aā]l|antichrist|gog and magog|sun rises from|tribulations?|trials|ya'?j[uū]j|son of mary|mahdi|killing increases|turmoil|earthquakes?",
      2.4,
    ],
  ],
  paradise: [["paradise|jannah|garden|rivers", 1.5]],
  fire: [["hell(?:fire)?|the fire|fire|jahannam", 1.4]],
  hourglass: [
    [
      "youth|old age|blessings? (?:in )?which many|free time|lifespan|life span|leisure|advanced in age|long life",
      1.3,
    ],
  ],
  decree: [
    [
      "decree[sd]?|predestin\\w+|preordain\\w+|destiny|fate|the pen|pens|omens?|forty days|soothsay\\w+|fortune-?tell\\w*|astrolog\\w+|stars",
      2.2,
    ],
  ],
  shade: [["shades?|shaded|trees?|traveler|wayfarer|stranger", 1.5]],
  world: [
    [
      "world(?:ly)?|wealth|rich(?:es|ness)?|luxury|dinar|dirham|competing|greed\\w*|ascetic\\w*|poverty|env(?:y|ied|ious)|contentment|sufficien\\w+",
      1.5,
    ],
  ],
  heart: [
    [
      "hearts?|love(?:s|d)?|faith|piety|righteousness|mercy|merciful|compassion\\w*|modesty|shyness|haya'?|gentle(?:ness)?|kind(?:ness)?|believer",
      1.1,
    ],
  ],
  speech: [
    [
      "tongue|speech|speak(?:s|ing)?|spoke|talk(?:s|ed|ing)?|words?|silent|silence|backbit\\w+|slander\\w*|gossip|tale-?bear\\w*|curs(?:e|es|ed|ing)|insult\\w*|abus\\w+|obscen\\w*|truthful\\w*|truth|lie[sd]?|lying|liar|secret|advice|sincere counsel|poet\\w*|call(?:s|ed)? his brother|swearing at|revil\\w+|suspicion",
      1.6,
    ],
  ],
  greeting: [
    [
      "greet(?:s|ed|ing|ings)?|salute[sd]?|peace be upon you|shak(?:e|es|ing) hands|handshake|brothers?|brotherhood|meet(?:s|ing)?|smil\\w+|cheerful|companion(?:ship)?|friends?|reconcil\\w+|abandon his brother|forsake|sneez\\w+|allegiance|pledge[sd]?|muslim is the brother",
      1.5,
    ],
  ],
  anger: [["anger|angry|do not get angry|furious|strong man|wrestl\\w+", 3]],
  mountain: [
    [
      "mountains?|uhud|patien(?:ce|t in)|steadfast\\w*|perseverance|firm(?:ness)?|hardships?|afflict(?:ed|ion|ions)|calamit(?:y|ies)|tested",
      1.9,
    ],
  ],
  gate: [
    [
      "gates?|doors?|permission|enter(?:s|ing)? (?:upon|the house)|houses without|knock\\w*|peep\\w*",
      1.7,
    ],
  ],
  bricks: [
    [
      "bricks?|building|structure|unity|one body|build(?:s|t|ing)?|jama'?ah|united|division|split",
      1.9,
    ],
  ],
  mirror: [
    [
      "mirror|pictures?|images?|portraits?|image-makers|beautiful|beauty|arrogan\\w+|pride|proud|show(?:ing)? off|ostentation|appearances?|hypocri(?:sy|te|tes)",
      2,
    ],
  ],
  path: [
    [
      "path|roads?|remov(?:e|es|ing) (?:a |the )?harm|streets?|straight path|ease|make things easy|easy|religion is easy|extrem\\w+|guidance|guide[sd]?|moderation",
      1.6,
    ],
  ],
  home: [
    [
      "house(?:hold)?|homes?|family|famil(?:y|ies)|wife|wives|husbands?|spouse|household chores",
      1.3,
    ],
  ],
  parents: [
    [
      "parents?|mothers?|fathers?|kinship|kindred|relatives|undutiful\\w*|maternal|paternal",
      1.9,
    ],
  ],
  child: [
    [
      "child(?:ren)?|babies|baby|boys?|girls?|daughters?|sons?|newborn|'?aq[iī]qah|infants?|breast-?fe(?:e)?d\\w*|breastfeeding|suckl\\w+|foster|orphans?|womb|kiss(?:ed|es)?|fetus",
      1.4,
    ],
  ],
  marriage: [
    [
      "marr(?:y|ied|ies|iage|iages)|wedding|bride|dowry|mahr|walimah|betroth\\w+|virgin|guardian|nik[aā]h|propos(?:e|al)|sexual intercourse|co-?wives|coitus",
      2.3,
    ],
  ],
  parting: [
    [
      "divorc\\w+|khul'?|zih[aā]r|li'?[aā]n|separat(?:e|ed|ion)|allegations? of adultery",
      3.2,
    ],
  ],
  neighbour: [["neighb\\w+", 4]],
  guest: [["guests?|hospitality|host|invit(?:e|es|ed|ation|ations)", 2.2]],
  care: [
    [
      "orphans?|widows?|servants?|slave[- ](?:girl|boy|woman)|bondsm[ae]n|bondwoman|free(?:s|ing)? (?:a )?slave|emancipat\\w+|manumi\\w+|help(?:s|ing|ed)?|reliev(?:e|es|ing)|merciful to|shows? mercy|take care|trusts?|shepherd|responsib\\w+",
      1.6,
    ],
  ],
  travel: [
    [
      "travel(?:s|ed|ing|er|ers|ling|ler)?|journeys?|camels?|she-camel|desert|riding|caravan|bedouin",
      1.6,
    ],
  ],
  ship: [["ships?|the sea|boat|ocean|seawater|whale", 3.2]],
  horse: [["horses?|mare|archery|arrows?|racing|race[sd]?", 2.6]],
  camp: [
    [
      "jih[aā]d|battles?|fight(?:s|ing)?|fought|army|armies|expeditions?|war|spoils|booty|martyrs?|martyrdom|military|enemy|enemies|captives?|swords?|armor|conquest|conquered|badr|khaybar|hunayn|ta'?if|khandaq|trench|troops|in the (?:way|cause) of allah",
      1.7,
    ],
  ],
  protection: [
    [
      "refuge|protect(?:s|ed|ion|ing)?|safety|well-being|harm(?:ed|s)?|evil of",
      1.8,
    ],
  ],
  shadowy: [
    [
      "devils?|satans?|shayt[aā]n|jinn?|magic(?:ian)?|sorcer\\w+|whispers?|spell|temptations?|evil spirits?",
      2.3,
    ],
  ],
  rain: [["rain(?:s|ed|ing|fall)?|drought|clouds?|istisq[aā]'?", 3]],
  wind: [["the winds?|storm|thunder|lightning|gale", 3]],
  morning: [["morning|daybreak|dawn|sunrise|duha|forenoon|early hours", 1.5]],
  evening: [["evening|nightfall", 1.7]],
  sleep: [
    [
      "sleep(?:s|ing)?|slept|bed|wak(?:e|es|ing|ed)|woke|lie down|lying down|night's sleep|mattress",
      1.8,
    ],
  ],
  dream: [["dreams?|visions?", 4]],
  clothes: [
    [
      "cloth(?:es|ing)?|garments?|robes?|shirts?|lower garment|trousers|turban|dress(?:ed|es)?|wear(?:s|ing)?|wore|cloak|isb[aā]l|white clothes|hij[aā]b|veils?|'?awrah",
      1.9,
    ],
  ],
  perfume: [
    ["perfumes?|musk|scent|fragrance|incense|aloeswood|odou?r|smell", 2.2],
  ],
  grooming: [
    [
      "hair|beards?|mustaches?|moustaches?|nails|armpit|pubic|circumcision|shav(?:e|es|ed|ing)|dye[sd]?|comb(?:s|ed|ing)?|wigs?|tattoo\\w*|fitrah|kohl|henna",
      2.1,
    ],
  ],
  sheep: [
    [
      "sheep|goats?|ewes?|slaughter\\w*|sacrific\\w+|cattle|cows?|animals?|livestock|hunt(?:s|ed|ing)?|trained dog|udhiyah|lizard|donkeys?|mules?|rabbits?|dogs?|cats?|flock|birds of prey|beasts",
      1.9,
    ],
  ],
  well: [["(?:a|the) well|wells|thirst\\w*|bucket|water|irrigat\\w+", 1.3]],
  birds: [
    [
      "birds?|trust in allah|rely upon|reliance|tawakkul|pigeons?|doves?|rooster|hoopoe",
      2.3,
    ],
  ],
  bee: [["bees?|ants?|a fly|flies|insects?|locusts?", 2.6]],
  palm: [["palm trees?|date-? ?palms?|dates", 1.6]],
  sprout: [
    [
      "plant(?:s|ed|ing)?|seeds?|crops?|land|grow(?:s|n)?|cultivat\\w+|soil|sharecropp\\w+|fruits?|barley|wheat|good deeds?|ten good deeds|multipl\\w+",
      1.3,
    ],
  ],
  dhikr: [
    [
      "remember(?:s|ing|ance)?|dhikr|glor(?:y|ify|ified|ifying)|subh[aā]n\\w*|praise(?:s|d)? be|alhamdulill\\w+|all[aā]hu akbar|la il[aā]ha|exalt\\w+|tasb[iī]h|tahl[iī]l|two words|hundred times|seeking blessings upon",
      2,
    ],
  ],
  dua: [
    [
      "supplicat\\w+|invo(?:ke|kes|ked|king|cation|cations)|du'?[aā]'?|o allah|my lord|call(?:s|ing)? upon|ask(?:s|ing)? allah|raise[sd]? (?:his )?hands",
      1.8,
    ],
  ],
  forgiveness: [
    [
      "forg[ia]v(?:e|es|en|eness|ing)|repent\\w*|sins?|pardon\\w*|expiat\\w+|erase[sd]?|turn(?:s|ed)? to allah|istighf[aā]r",
      1.7,
    ],
  ],
  record: [
    [
      "deeds?|record(?:ed|s)?|actions?|obligations?|obligatory|prohibit\\w+|lawful|unlawful|hal[aā]l|har[aā]m|commands?|forbade|forbidden|branches|pillars?|best of",
      1,
    ],
  ],
  leader: [
    [
      "rulers?|leaders?|leadership|commander|governors?|authority|caliph\\w*|am[iī]r|caliphate|obey(?:s|ed|ing)? (?:the|your|his) (?:ruler|leader|commander)|in charge|appoint\\w*|king(?:s|dom)?|obedience",
      2.3,
    ],
  ],
  drum: [
    [
      "music\\w*|songs?|sing(?:s|ing|ers?)?|tambourine|duff|instruments?|dice|entertain\\w*",
      3,
    ],
  ],
};
/** What a topic is usually about, for texts whose own words say too little. */
export const TOPIC_PICTURES = {
  1: "quran",
  2: "writing",
  3: "one",
  4: "record",
  5: "heart",
  6: "path",
  7: "madinah",
  8: "cave",
  9: "quran",
  10: "quran",
  12: "quran",
  56: "writing",
  57: "writing",
  59: "one",
  60: "light",
  62: "light",
  63: "judgement",
  64: "decree",
  65: "heart",
  66: "madinah",
  67: "madinah",
  68: "greeting",
  75: "light",
  76: "shadowy",
  80: "mountain",
  81: "madinah",
  83: "grave",
  84: "signs",
  85: "judgement",
  86: "decree",
  87: "decree",
  97: "one",
  98: "mirror",
  100: "writing",
  101: "madinah",
  106: "madinah",
  105: "madinah",
  122: "market",
  124: "home",
  125: "honey",
  126: "food",
  127: "scales",
  128: "scales",
  129: "scales",
  133: "wudu",
  134: "prayer",
  135: "grave",
  136: "zakat",
  137: "iftar",
  138: "hajj",
  139: "camp",
  145: "contract",
  146: "contract",
  164: "charity",
  165: "charity",
  166: "contract",
  167: "care",
  169: "contract",
  174: "contract",
  191: "marriage",
  192: "parting",
  194: "parting",
  195: "parting",
  196: "parting",
  197: "parting",
  198: "calendar",
  199: "child",
  200: "child",
  201: "home",
  202: "clothes",
  205: "home",
  206: "child",
  207: "honey",
  208: "honey",
  211: "honey",
  213: "sheep",
  215: "sheep",
  216: "sheep",
  218: "wine",
  219: "scales",
  226: "wine",
  227: "scales",
  270: "knowledge",
  271: "one",
  272: "quran",
  273: "parents",
  274: "parents",
  276: "madinah",
  275: "madinah",
  278: "dhikr",
  279: "dua",
  284: "knowledge",
  285: "quran",
  286: "greeting",
  287: "speech",
  290: "food",
  291: "path",
  292: "travel",
  293: "sleep",
  294: "dream",
  295: "gate",
  296: "greeting",
  297: "sick",
  298: "clothes",
  268: "dhikr",
  301: "morning",
  303: "home",
  305: "gate",
  306: "mosque",
  307: "mountain",
  309: "dua",
  311: "dua",
  312: "dua",
  313: "dua",
  315: "heart",
  316: "world",
  317: "heart",
  318: "forgiveness",
  319: "world",
  320: "heart",
  321: "forgiveness",
  323: "grave",
  324: "paradise",
  326: "path",
  327: "leader",
  338: "light",
  341: "sheep",
  351: "leader",
  352: "leader",
  353: "leader",
  354: "leader",
  367: "madinah",
  368: "cave",
};
/** Chosen by hand. */
export const FIXED = {
  3395: "path",
  3409: "path",
  3461: "wudu",
  3715: "heart",
  4309: "heart",
  4316: "food",
  4714: "scales",
  4723: "food",
  4944: "nightprayer",
  5212: "dhikr",
  5333: "speech",
  5353: "mirror",
  5497: "heart",
  5863: "marriage",
  5888: "gate",
  5927: "path",
  5931: "mirror",
  6259: "dhikr",
  6262: "knowledge",
  8345: "judgement",
  10950: "quran",
  11000: "madinah",
  65010: "rain",
  65017: "path",
  65085: "bath",
  65100: "prayer",
  66210: "greeting",
  3007: "dhikr",
  3303: "leader",
  3010: "speech",
  3030: "wudu",
  3143: "bath",
};
