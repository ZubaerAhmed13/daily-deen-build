/**
 * E-numbers whose source or making matters to a Muslim. The doubtful ones
 * follow the food additive listing of Muis, the Islamic council of Singapore.
 */
export type Reason =
  | "pork"
  | "alcohol"
  | "blood"
  | "insect"
  | "gelatine"
  | "bone"
  | "fat"
  | "hair"
  | "spirit"
  | "meat"
  | "rennet"
  | "lecithin"
  | "flavour"
  | "cheese"
  | "juice"
  | "trace";
const FAT: Record<number, string> = {
  422: "Glycerol",
  430: "Polyoxyethylene stearate",
  431: "Polyoxyethylene stearate",
  432: "Polysorbate 20",
  433: "Polysorbate 80",
  434: "Polysorbate 40",
  435: "Polysorbate 60",
  436: "Polysorbate 65",
  470: "Salts of fatty acids",
  471: "Mono- and diglycerides",
  472: "Esters of mono- and diglycerides",
  473: "Sucrose esters of fatty acids",
  474: "Sucroglycerides",
  475: "Polyglycerol esters",
  476: "Polyglycerol polyricinoleate",
  477: "Propylene glycol esters",
  479: "Heated soya oil with glycerides",
  481: "Sodium stearoyl lactylate",
  482: "Calcium stearoyl lactylate",
  483: "Stearyl tartrate",
  491: "Sorbitan monostearate",
  492: "Sorbitan tristearate",
  493: "Sorbitan monolaurate",
  494: "Sorbitan monooleate",
  495: "Sorbitan monopalmitate",
  570: "Fatty acids",
  572: "Magnesium stearate",
  1518: "Triacetin",
};
const OTHER: Record<number, [string, Reason]> = {
  120: ["Carmine", "insect"],
  904: ["Shellac", "insect"],
  428: ["Gelatine", "gelatine"],
  441: ["Gelatine", "gelatine"],
  542: ["Bone phosphate", "bone"],
  627: ["Disodium guanylate", "meat"],
  631: ["Disodium inosinate", "meat"],
  635: ["Disodium ribonucleotides", "meat"],
  920: ["L-cysteine", "hair"],
  921: ["L-cystine", "hair"],
  1510: ["Ethanol", "spirit"],
  322: ["Lecithins", "lecithin"],
};
/** Additives from minerals, plants, microbes or the laboratory, by name. */
const PLAIN =
  "100 Curcumin|101 Riboflavin|102 Tartrazine|104 Quinoline yellow|110 Sunset yellow|122 Azorubine|123 Amaranth|124 Ponceau 4R|127 Erythrosine|129 Allura red|131 Patent blue|132 Indigotine|133 Brilliant blue|140 Chlorophylls|141 Copper chlorophylls|142 Green S|150 Caramel|151 Brilliant black|153 Vegetable carbon|155 Brown HT|160 Carotenes|161 Lutein|162 Beetroot red|163 Anthocyanins|170 Calcium carbonate|171 Titanium dioxide|172 Iron oxides|173 Aluminium|174 Silver|175 Gold|200 Sorbic acid|202 Potassium sorbate|203 Calcium sorbate|210 Benzoic acid|211 Sodium benzoate|212 Potassium benzoate|213 Calcium benzoate|214 Ethyl p-hydroxybenzoate|218 Methyl p-hydroxybenzoate|220 Sulphur dioxide|221 Sodium sulphite|222 Sodium bisulphite|223 Sodium metabisulphite|224 Potassium metabisulphite|226 Calcium sulphite|227 Calcium bisulphite|228 Potassium bisulphite|234 Nisin|235 Natamycin|239 Hexamethylene tetramine|242 Dimethyl dicarbonate|249 Potassium nitrite|250 Sodium nitrite|251 Sodium nitrate|252 Potassium nitrate|260 Acetic acid|261 Potassium acetate|262 Sodium acetates|263 Calcium acetate|270 Lactic acid|280 Propionic acid|281 Sodium propionate|282 Calcium propionate|283 Potassium propionate|284 Boric acid|285 Sodium tetraborate|290 Carbon dioxide|296 Malic acid|297 Fumaric acid|300 Ascorbic acid|301 Sodium ascorbate|302 Calcium ascorbate|304 Ascorbyl palmitate|306 Vitamin E extract|307 Alpha-tocopherol|308 Gamma-tocopherol|309 Delta-tocopherol|310 Propyl gallate|315 Erythorbic acid|316 Sodium erythorbate|319 TBHQ|320 BHA|321 BHT|325 Sodium lactate|326 Potassium lactate|327 Calcium lactate|330 Citric acid|331 Sodium citrates|332 Potassium citrates|333 Calcium citrates|334 Tartaric acid|335 Sodium tartrates|336 Potassium tartrates|337 Sodium potassium tartrate|338 Phosphoric acid|339 Sodium phosphates|340 Potassium phosphates|341 Calcium phosphates|343 Magnesium phosphates|350 Sodium malates|351 Potassium malate|352 Calcium malates|353 Metatartaric acid|354 Calcium tartrate|355 Adipic acid|356 Sodium adipate|357 Potassium adipate|363 Succinic acid|380 Triammonium citrate|385 Calcium disodium EDTA|392 Rosemary extract|400 Alginic acid|401 Sodium alginate|402 Potassium alginate|403 Ammonium alginate|404 Calcium alginate|405 Propylene glycol alginate|406 Agar|407 Carrageenan|410 Locust bean gum|412 Guar gum|413 Tragacanth|414 Gum arabic|415 Xanthan gum|416 Karaya gum|417 Tara gum|418 Gellan gum|420 Sorbitol|421 Mannitol|425 Konjac|426 Soybean hemicellulose|427 Cassia gum|440 Pectins|442 Ammonium phosphatides|444 Sucrose acetate isobutyrate|445 Glycerol esters of wood rosin|450 Diphosphates|451 Triphosphates|452 Polyphosphates|459 Beta-cyclodextrin|460 Cellulose|461 Methyl cellulose|462 Ethyl cellulose|463 Hydroxypropyl cellulose|464 Hydroxypropyl methyl cellulose|465 Ethyl methyl cellulose|466 Cellulose gum|468 Cross-linked cellulose gum|469 Hydrolysed cellulose gum|499 Plant sterols|500 Sodium carbonates|501 Potassium carbonates|503 Ammonium carbonates|504 Magnesium carbonates|507 Hydrochloric acid|508 Potassium chloride|509 Calcium chloride|511 Magnesium chloride|512 Stannous chloride|513 Sulphuric acid|514 Sodium sulphates|515 Potassium sulphates|516 Calcium sulphate|517 Ammonium sulphate|520 Aluminium sulphate|524 Sodium hydroxide|525 Potassium hydroxide|526 Calcium hydroxide|527 Ammonium hydroxide|528 Magnesium hydroxide|529 Calcium oxide|530 Magnesium oxide|535 Sodium ferrocyanide|536 Potassium ferrocyanide|538 Calcium ferrocyanide|541 Sodium aluminium phosphate|551 Silicon dioxide|552 Calcium silicate|553 Magnesium silicate|554 Sodium aluminium silicate|555 Potassium aluminium silicate|574 Gluconic acid|575 Glucono-delta-lactone|576 Sodium gluconate|577 Potassium gluconate|578 Calcium gluconate|579 Ferrous gluconate|585 Ferrous lactate|620 Glutamic acid|621 Monosodium glutamate|622 Monopotassium glutamate|623 Calcium diglutamate|624 Monoammonium glutamate|625 Magnesium diglutamate|640 Glycine|641 L-leucine|901 Beeswax|902 Candelilla wax|903 Carnauba wax|905 Microcrystalline wax|914 Oxidised polyethylene wax|927 Carbamide|938 Argon|939 Helium|941 Nitrogen|942 Nitrous oxide|948 Oxygen|949 Hydrogen|950 Acesulfame K|951 Aspartame|952 Cyclamate|953 Isomalt|954 Saccharin|955 Sucralose|957 Thaumatin|959 Neohesperidine|960 Steviol glycosides|961 Neotame|962 Aspartame-acesulfame salt|964 Polyglycitol syrup|965 Maltitol|966 Lactitol|967 Xylitol|968 Erythritol|969 Advantame|999 Quillaia extract|1103 Invertase|1105 Lysozyme|1200 Polydextrose|1201 Polyvinylpyrrolidone|1202 Polyvinylpolypyrrolidone|1204 Pullulan|1400 Dextrin|1404 Oxidised starch|1410 Modified starch|1412 Modified starch|1413 Modified starch|1414 Modified starch|1420 Modified starch|1422 Modified starch|1440 Modified starch|1442 Modified starch|1450 Modified starch|1451 Modified starch|1452 Modified starch|1505 Triethyl citrate|1517 Glyceryl diacetate|1519 Benzyl alcohol|1520 Propylene glycol|1521 Polyethylene glycol";

export interface Additive {
  code: string;
  name: string;
  /** Why it needs a look; null when nothing speaks against it. */
  reason: Reason | null;
}
/** “E471”, “e 472e” and “471” alike; null when it is no E-number at all. */
export function additive(text: string): Additive | null {
  const found = /^e?[\s-]*(\d{3,4})\s*([a-j]?)(?:\s*\(?[ivx]+\)?)?$/i.exec(
    text.trim(),
  );
  if (!found) return null;
  const number = Number(found[1]);
  const code = `E${number}${found[2].toLowerCase()}`;
  if (FAT[number]) return { code, name: FAT[number], reason: "fat" };
  if (OTHER[number])
    return { code, name: OTHER[number][0], reason: OTHER[number][1] };
  const plain = PLAIN.split("|").find((item) => item.startsWith(number + " "));
  return plain
    ? { code, name: plain.slice(String(number).length + 1), reason: null }
    : null;
}
