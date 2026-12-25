/**
 * Original drawings of each position, made of simple shapes. Figures have no
 * faces. Facing right is facing the Qibla in the side views.
 */
export type Who = "man" | "woman";
export type Hands = "navel" | "belly" | "chest" | "sides";
export type Pose =
  | "stand"
  | "raise"
  | "fold"
  | "bow"
  | "upright"
  | "sujud"
  | "between"
  | "sit"
  | "sitLast"
  | "finger"
  | "salamRight"
  | "salamLeft"
  | "qunut"
  | "wash-start"
  | "wash-hands"
  | "wash-mouth"
  | "wash-nose"
  | "wash-face"
  | "wash-arms"
  | "wash-head"
  | "wash-feet"
  | "wash-end"
  | "earth";
interface Look {
  who: Who;
  hands?: Hands;
  /** Hands to the ears, or only to the shoulders. */
  ears?: boolean;
  /** Sit on the floor with the left foot out to the right (tawarruk). */
  low?: boolean;
}

const cloth = "var(--g-cloth)";
const fold = "var(--g-fold)";
const skin = "var(--g-skin)";
const cap = "var(--g-cap)";
const water = "var(--g-water)";

const limb = (path: string, width = 15, color = cloth) =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand = (x: number, y: number, r = 6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${skin}"/>`;
const shape = (path: string, color = cloth) =>
  `<path d="${path}" fill="${color}"/>`;
const crease = (path: string) =>
  `<path d="${path}" fill="none" stroke="${fold}" stroke-width="2.5" stroke-linecap="round"/>`;
const mat = (from = 18, to = 182) =>
  `<rect x="${from}" y="179" width="${to - from}" height="7" rx="3.5" fill="var(--g-mat)"/>`;

/** Head seen from the front. */
function headFront(x: number, y: number, who: Who, turn = 0): string {
  const dx = turn * 5;
  if (who === "woman")
    return (
      shape(
        `M${x} ${y - 19}C${x + 17} ${y - 19} ${x + 19} ${y - 4} ${x + 18} ${y + 8}C${x + 19} ${y + 22} ${x + 30} ${y + 30} ${x + 31} ${y + 44}C${x + 14} ${y + 52} ${x - 14} ${y + 52} ${x - 31} ${y + 44}C${x - 30} ${y + 30} ${x - 19} ${y + 22} ${x - 18} ${y + 8}C${x - 19} ${y - 4} ${x - 17} ${y - 19} ${x} ${y - 19}Z`,
        cap,
      ) +
      `<ellipse cx="${x + dx}" cy="${y}" rx="${turn ? 9 : 10.5}" ry="13" fill="${skin}"/>`
    );
  return (
    `<rect x="${x - 6}" y="${y + 8}" width="12" height="14" rx="5" fill="${skin}"/>` +
    `<ellipse cx="${x + dx / 2}" cy="${y}" rx="13" ry="15" fill="${skin}"/>` +
    shape(
      `M${x - 14 + dx / 2} ${y - 4}C${x - 15 + dx / 2} ${y - 20} ${x + 15 + dx / 2} ${y - 20} ${x + 14 + dx / 2} ${y - 4}Z`,
      cap,
    )
  );
}
/** Head seen from the side; `tilt` in degrees, 0 looks to the right. */
function headSide(x: number, y: number, tilt: number, who: Who): string {
  const inner =
    who === "woman"
      ? shape(
          "M2 -18C-14 -20 -21 -8 -19 5C-18 16 -25 22 -27 32C-14 38 4 32 10 20C6 14 8 8 9 2C13 -4 12 -16 2 -18Z",
          cap,
        ) +
        `<path d="M4 -12C13 -11 15 -3 13 4C11 12 5 14 1 12C-2 4 -2 -6 4 -12Z" fill="${skin}"/>`
      : `<ellipse cx="0" cy="0" rx="13.5" ry="14.5" fill="${skin}"/>` +
        `<path d="M12 0q5 3 0 6Z" fill="${skin}"/>` +
        shape("M-14 -2C-16 -20 14 -21 13.5 -5Z", cap);
  return `<g transform="translate(${x} ${y}) rotate(${tilt})">${inner}</g>`;
}

function front(look: Look, arms: string, over = false): string {
  const robe =
    look.who === "woman"
      ? shape("M80 64C88 58 112 58 120 64L134 172C120 178 80 178 66 172Z")
      : shape("M79 62C88 56 112 56 121 62L128 168C116 173 84 173 72 168Z");
  return (
    mat(46, 154) +
    `<ellipse cx="88" cy="176" rx="10" ry="5" fill="${skin}"/><ellipse cx="112" cy="176" rx="10" ry="5" fill="${skin}"/>` +
    robe +
    crease("M100 118V166") +
    // Hands held high lie over the scarf, not under it.
    (look.who === "woman" && over
      ? headFront(100, 38, look.who) + arms
      : arms + headFront(100, 38, look.who))
  );
}
const both = (path: string, x: number, y: number, over = cloth) =>
  limb(path, 14, over) +
  `<g transform="matrix(-1 0 0 1 200 0)">${limb(path, 14, over)}${hand(x, y)}</g>` +
  hand(x, y);

function folded(hands: Hands): string {
  if (hands === "sides") return both("M82 70Q71 96 73 122", 73, 130);
  const y = { navel: 116, belly: 102, chest: 86 }[hands];
  const elbow = y + (hands === "chest" ? 8 : -6);
  const arm = (flip: boolean) =>
    limb(
      flip
        ? `M118 70Q134 ${elbow - 6} 126 ${elbow}L104 ${y}`
        : `M82 70Q66 ${elbow - 6} 74 ${elbow}L96 ${y}`,
      14,
    );
  // The right hand rests on the left.
  return (
    arm(true) +
    `<path d="M82 ${y}H104" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>` +
    arm(false) +
    `<path d="M97 ${y - 1}H112" stroke="${skin}" stroke-width="11" stroke-linecap="round"/>`
  );
}
/** Sitting seen from the front, for the closing salam. */
function sitFront(look: Look, turn: number): string {
  const arrow = turn > 0 ? "M124 20q14 4 15 18" : "M76 20q-14 4-15 18";
  const tip = turn > 0 ? "M133 33l6 6 5-7" : "M67 33l-6 6-5-7";
  return (
    mat(36, 164) +
    shape("M58 178C48 160 62 142 82 140H118C138 142 152 160 142 178Z") +
    crease("M76 176C80 164 90 160 100 160S120 164 124 176") +
    shape("M80 74C88 68 112 68 120 74L124 146H76Z") +
    both("M82 82Q68 108 74 128L80 142", 80, 150) +
    headFront(100, 50, look.who, turn) +
    `<path d="${arrow}" fill="none" stroke="var(--g-cap)" stroke-width="4" stroke-linecap="round"/><path d="${tip}" fill="none" stroke="var(--g-cap)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}
/** Sitting seen from the side. */
function sitSide(look: Look, finger: boolean, busy = false): string {
  const low = !!look.low;
  const hip = low ? 164 : 152;
  const top = hip - 58;
  return (
    mat(24, 176) +
    (low
      ? // The left foot comes out beneath the right leg.
        `<path d="M112 174H138" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>`
      : "") +
    // The right foot stands on its toes behind.
    `<path d="M${low ? 58 : 60} 158Q54 168 62 175H74" fill="none" stroke="${skin}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` +
    limb(`M76 ${hip}L132 168`, 26) +
    limb("M132 170H82", 18) +
    shape(
      `M66 ${hip + 14}C58 ${hip - 20} 66 ${top + 6} 82 ${top - 2}C96 ${top - 6} 104 ${top + 6} 104 ${top + 20}L100 ${hip + 14}Z`,
    ) +
    limb(
      `M88 ${top + 14}Q96 ${top + 36} 104 ${hip - 16}L124 ${hip - 6}`,
      13,
      fold,
    ) +
    (finger
      ? `<path d="M126 ${hip - 6}h9" stroke="${skin}" stroke-width="11" stroke-linecap="round"/><path d="M135 ${hip - 8}l13 -5" stroke="${skin}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="${hip - 10}" r="17" fill="none" stroke="var(--g-cap)" stroke-width="3" stroke-dasharray="5 5"/>`
      : `<path d="M126 ${hip - 6}h12" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>`) +
    headSide(90, top - 20, busy ? 6 : 14, look.who)
  );
}

function bow(look: Look): string {
  // A woman bows a little less in most teaching; both keep the back even.
  const lift = look.who === "woman" ? 8 : 0;
  return (
    mat() +
    `<path d="M70 175H86" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>` +
    shape(
      `M58 104C60 92 74 88 88 90L136 ${92 - lift}C148 ${93 - lift} 150 ${112 - lift} 138 ${116 - lift}L98 124L92 170C82 174 70 174 62 170Z`,
    ) +
    crease("M80 126L78 164") +
    limb(`M132 ${106 - lift}L112 128L94 140`, 13, fold) +
    hand(91, 142) +
    headSide(158, 102 - lift, 62, look.who)
  );
}
function sujud(look: Look): string {
  const woman = look.who === "woman";
  // Men keep the arms off the floor and the belly off the thighs.
  return (
    mat(14, 190) +
    `<path d="M44 164Q38 172 46 176" fill="none" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>` +
    limb("M50 168H92", 18) +
    limb(woman ? "M66 146L98 166" : "M72 122L94 164", 26) +
    shape(
      woman
        ? "M54 152C52 130 72 126 92 134L136 152C142 160 138 170 128 170L70 166Z"
        : "M58 128C58 106 78 102 94 112L138 142C146 150 142 164 130 164L78 146Z",
    ) +
    limb(
      woman ? "M124 156L138 172L160 174" : "M124 146L140 160L162 173",
      12,
      fold,
    ) +
    hand(166, 174) +
    headSide(150, woman ? 160 : 158, 88, look.who)
  );
}

const drop = (x: number, y: number, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9C5 -2 7 1 7 5A7 7 0 0 1 -7 5C-7 1 -5 -2 0 -9Z" fill="${water}"/>`;
const tap = `<path d="M150 34H112a10 10 0 0 0 -10 10v12" fill="none" stroke="var(--g-cap)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M134 32V18M122 16h24" stroke="var(--g-cap)" stroke-width="8" stroke-linecap="round"/>`;
/** A bust with the washed part shown in blue. */
function bust(mark: string, who: Who): string {
  const y = 86;
  return (
    shape("M48 184C48 150 72 138 100 138S152 150 152 184Z") +
    (who === "woman"
      ? shape(
          `M100 ${y - 44}C138 ${y - 44} 142 ${y - 8} 139 ${y + 18}C140 ${y + 46} 156 ${y + 58} 156 ${y + 76}C130 ${y + 86} 70 ${y + 86} 44 ${y + 76}C44 ${y + 58} 60 ${y + 46} 61 ${y + 18}C58 ${y - 8} 62 ${y - 44} 100 ${y - 44}Z`,
          "var(--g-hair)",
        )
      : `<rect x="86" y="${y + 24}" width="28" height="34" rx="12" fill="${skin}"/><circle cx="66" cy="${y + 4}" r="8" fill="${skin}"/><circle cx="134" cy="${y + 4}" r="8" fill="${skin}"/>`) +
    `<ellipse cx="100" cy="${y}" rx="${who === "woman" ? 29 : 34}" ry="${who === "woman" ? 36 : 40}" fill="${skin}"/>` +
    (who === "man"
      ? shape(
          `M65 ${y - 6}C62 ${y - 48} 138 ${y - 48} 135 ${y - 6}C126 ${y - 24} 74 ${y - 24} 65 ${y - 6}Z`,
          "var(--g-hair)",
        )
      : "") +
    mark
  );
}
const wash: Record<string, (who: Who) => string> = {
  start: () =>
    tap +
    drop(102, 82, 1.5) +
    drop(102, 112, 1.1) +
    `<path d="M48 138H152C150 166 130 180 100 180S50 166 48 138Z" fill="${cloth}"/><path d="M58 142H142" stroke="${water}" stroke-width="7" stroke-linecap="round"/>`,
  hands: () =>
    tap +
    drop(102, 80, 1.2) +
    `<path d="M20 148L62 132" stroke="${cloth}" stroke-width="30"/><path d="M180 148L138 132" stroke="${cloth}" stroke-width="30"/><path d="M62 130C76 116 92 110 112 112L122 120L98 128C112 128 124 130 128 136C120 150 92 156 64 144Z" fill="${skin}"/><path d="M138 130C126 118 112 114 100 118L112 126C118 134 122 142 134 146Z" fill="${skin}" opacity=".82"/><path d="M84 122Q100 112 116 120" fill="none" stroke="${water}" stroke-width="5" stroke-linecap="round"/>` +
    drop(80, 170) +
    drop(116, 172, 0.8),
  mouth: (who) =>
    bust(
      `<ellipse cx="100" cy="107" rx="12" ry="7" fill="${water}"/>${drop(82, 128, 0.8)}${drop(100, 134, 1)}${drop(118, 128, 0.8)}`,
      who,
    ),
  nose: (who) =>
    bust(
      `<path d="M100 76L108 96Q100 102 92 96Z" fill="${water}"/>${drop(90, 116, 0.7)}${drop(110, 116, 0.7)}`,
      who,
    ),
  face: (who) =>
    bust(
      `<ellipse cx="100" cy="88" rx="${who === "woman" ? 27 : 32}" ry="${who === "woman" ? 33 : 35}" fill="${water}" opacity=".62"/>${drop(60, 60)}${drop(142, 64, 0.8)}${drop(100, 140, 0.9)}`,
      who,
    ),
  arms: () =>
    `<path d="M14 70L60 88" stroke="${cloth}" stroke-width="40" stroke-linecap="round"/><path d="M58 86L104 112L150 88" fill="none" stroke="${skin}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="M148 90L166 74M152 88L176 82M154 90L176 96M150 94L168 108" stroke="${skin}" stroke-width="9" stroke-linecap="round"/><path d="M96 108L104 112L150 88" fill="none" stroke="${water}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>` +
    drop(100, 146, 1.1) +
    drop(126, 134, 0.9) +
    drop(82, 134, 0.7) +
    `<path d="M104 60V42M95 50l9 -10 9 10" fill="none" stroke="var(--g-cap)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  head: (who) =>
    bust(
      `<path d="M66 72C66 34 134 34 134 72" fill="none" stroke="${water}" stroke-width="13" stroke-linecap="round" opacity=".85"/><circle cx="65" cy="90" r="7" fill="${water}"/><circle cx="135" cy="90" r="7" fill="${water}"/><path d="M84 22H116M108 14l9 8 -9 8" fill="none" stroke="var(--g-cap)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      who,
    ),
  feet: () =>
    `<path d="M66 20V92" stroke="${cloth}" stroke-width="44"/><path d="M66 84V128C66 134 70 138 78 138H128" fill="none" stroke="${skin}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 112V128C66 134 70 138 78 138H128" fill="none" stroke="${water}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/><path d="M132 128v3M140 131v3M147 135v2" stroke="${fold}" stroke-width="3" stroke-linecap="round"/>` +
    drop(60, 176, 0.9) +
    drop(92, 178, 1.1) +
    drop(122, 176, 0.8),
  end: () =>
    `<circle cx="100" cy="100" r="58" fill="${cloth}"/><path d="M72 102L92 122L130 80" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>` +
    drop(38, 48) +
    drop(164, 56, 1.2) +
    drop(156, 164, 0.9),
};

export function drawing(pose: Pose, look: Look): string {
  const { who } = look;
  let inner = "";
  if (pose.startsWith("wash-")) inner = wash[pose.slice(5)](who);
  else if (pose === "earth")
    inner =
      `<path d="M20 164C50 146 80 156 104 150S160 146 182 162V184H20Z" fill="var(--g-cap)"/>` +
      `<path d="M58 70L78 118" stroke="${cloth}" stroke-width="28" stroke-linecap="round"/><path d="M142 70L122 118" stroke="${cloth}" stroke-width="28" stroke-linecap="round"/><path d="M80 122L86 142M120 122L114 142" stroke="${skin}" stroke-width="20" stroke-linecap="round"/>`;
  else if (pose === "stand") inner = front(look, folded("sides"));
  else if (pose === "upright") inner = front(look, folded("sides"));
  else if (pose === "raise")
    inner = front(
      look,
      look.ears
        ? both("M82 70Q58 92 66 66L72 50", 74, 42)
        : both("M82 72Q54 100 62 80L68 72", 70, 64),
    );
  else if (pose === "fold")
    inner = front(look, folded(look.hands ?? "belly"), look.hands === "chest");
  else if (pose === "qunut")
    inner = front(
      look,
      both("M82 72Q64 112 78 106L90 92", 92, 86) +
        `<path d="M84 84Q92 92 100 88Q108 92 116 84" fill="none" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>`,
      true,
    );
  else if (pose === "bow") inner = bow(look);
  else if (pose === "sujud") inner = sujud(look);
  else if (pose === "between")
    inner = sitSide({ ...look, low: false }, false, true);
  else if (pose === "sit") inner = sitSide(look, false);
  else if (pose === "sitLast") inner = sitSide(look, false);
  else if (pose === "finger") inner = sitSide(look, true);
  else inner = sitFront(look, pose === "salamRight" ? -1 : 1);
  return `<svg class="g-pose" viewBox="0 0 200 200" aria-hidden="true">${inner}</svg>`;
}
