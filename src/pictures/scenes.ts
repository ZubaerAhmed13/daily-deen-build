/**
 * The app's own small pictures, one for each subject a hadith or a dua can be
 * about. Things, places and light only: never people, faces or angels.
 * Every picture is 320 × 140 with its subject in the middle 140, so that the
 * same drawing works as a wide card and as a small square.
 */
export type Mood = "dawn" | "day" | "dusk" | "night";

const p = (d: string, fill: string, more = "") =>
  `<path d="${d}" fill="${fill}"${more}/>`;
const line = (d: string, stroke: string, width = 3, more = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const c = (x: number, y: number, r: number, fill: string, more = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`;
const e = (
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
  more = "",
) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${more}/>`;
const b = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  more = "",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${more}/>`;
const at = (x: number, y: number, body: string, scale = 1, turn = 0) =>
  `<g transform="translate(${x} ${y})${scale === 1 ? "" : ` scale(${scale})`}${turn ? ` rotate(${turn})` : ""}">${body}</g>`;
const flip = (body: string) =>
  `<g transform="translate(320 0) scale(-1 1)">${body}</g>`;
const fade = (n: number) => ` opacity="${n}"`;

const GREEN = "#1f6b57",
  LEAF = "#3f9a74",
  MINT = "#a9d9bd",
  GOLD = "#e5b04b",
  LIGHT = "#fff3d6",
  CREAM = "#fbf3e2",
  SAND = "#e8c58e",
  CLAY = "#c98b56",
  WOOD = "#8b5a3c",
  DARK = "#4c3226",
  CORAL = "#e0765a",
  ROSE = "#eba594",
  WATER = "#4fa6c4",
  PALE = "#cfe9f2",
  STONE = "#b9c0be",
  SLATE = "#6f7f86",
  INK = "#17384a",
  WHITE = "#fffdf7";

const SKIES: Record<Mood, [string, string, string, string, string]> = {
  // top, bottom, far hill, near hill, ground
  dawn: ["#f7c9a8", "#fdeed7", "#d9b7a0", "#8fb79c", "#5d9a7c"],
  day: ["#a8d8e4", "#eef7ea", "#a5cdb8", "#74b392", "#4d9674"],
  dusk: ["#6f5a8c", "#f5ae7c", "#8f6780", "#5f5a78", "#3f4f63"],
  night: ["#0f2740", "#2d5f73", "#1f4a5e", "#173d4e", "#102f3e"],
};
const star = (x: number, y: number, r = 1.4) =>
  c(x, y, r, "#fff6d8", fade(0.9));
const STARS = [
  [22, 20],
  [58, 38],
  [84, 14],
  [112, 30],
  [146, 12],
  [206, 16],
  [238, 34],
  [262, 12],
  [288, 42],
  [304, 20],
  [38, 58],
  [276, 62],
]
  .map(([x, y], n) => star(x, y, n % 3 ? 1.1 : 1.8))
  .join("");
const crescent = (x: number, y: number, r: number, fill = "#ffe9ae") =>
  p(
    `M${x + r * 0.5} ${y - r * 0.87}A${r} ${r} 0 1 0 ${x + r * 0.5} ${y + r * 0.87}A${r * 0.8} ${r * 0.8} 0 1 1 ${x + r * 0.5} ${y - r * 0.87}Z`,
    fill,
  );
const glow = (x: number, y: number, r: number, fill = "#fff0bd") =>
  c(x, y, r, fill, fade(0.22)) + c(x, y, r * 0.66, fill, fade(0.3));
const sun = (x: number, y: number, r: number, fill = "#ffd676") =>
  glow(x, y, r * 2.1) + c(x, y, r, fill);
const cloud = (x: number, y: number, s = 1, fill = "#fff", o = 0.85) =>
  at(
    x,
    y,
    `<g opacity="${o}">${c(0, 0, 11, fill)}${c(14, -6, 13, fill)}${c(30, 0, 10, fill)}${b(-10, -1, 49, 12, 6, fill)}</g>`,
    s,
  );
const rays = (
  x: number,
  y: number,
  r1: number,
  r2: number,
  n: number,
  fill = GOLD,
  w = 3,
) =>
  line(
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const on = (r: number) =>
        `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
      return `M${on(r1)}L${on(r2)}`;
    }).join(""),
    fill,
    w,
  );

/** Sky, sun or moon, and two rows of hills. */
function outdoors(mood: Mood, light = true): string {
  const [, , far, near, ground] = SKIES[mood];
  return (
    (mood === "night"
      ? STARS + (light ? crescent(262, 34, 14) : "")
      : light
        ? mood === "day"
          ? sun(264, 30, 13) + cloud(44, 34, 0.8)
          : mood === "dawn"
            ? sun(256, 74, 17) + cloud(52, 30, 0.7, "#fff", 0.6)
            : sun(62, 78, 17, "#ffcf82")
        : "") +
    p("M0 96Q50 70 110 90T220 84T320 78V140H0Z", far) +
    p("M0 108Q70 88 150 104T320 98V140H0Z", near) +
    p("M0 122Q90 110 180 120T320 116V140H0Z", ground)
  );
}
/** A quiet room: a wall, a floor and, if wanted, a window with the sky in it. */
function indoors(mood: Mood, window = true): string {
  const wall = {
    dawn: "#f6e2cb",
    day: "#e4efe4",
    dusk: "#e9cfc0",
    night: "#29495a",
  }[mood];
  const floor = {
    dawn: "#d7a983",
    day: "#c9b48d",
    dusk: "#a97a6b",
    night: "#1b3544",
  }[mood];
  const [top] = SKIES[mood];
  const frame = mood === "night" ? "#6c8791" : WHITE;
  const opening = (x: number) =>
    p(`M${x} 84V44Q${x} 22 ${x + 19} 14Q${x + 38} 22 ${x + 38} 44V84Z`, frame) +
    p(
      `M${x + 4} 80V45Q${x + 4} 27 ${x + 19} 20Q${x + 34} 27 ${x + 34} 45V80Z`,
      top,
    ) +
    (mood === "night"
      ? crescent(x + 18, 44, 8) + star(x + 27, 58) + star(x + 11, 66, 1)
      : c(x + 20, 52, 8, "#fff2c4", fade(0.9))) +
    line(`M${x + 19} 20V80M${x + 4} 54H${x + 34}`, frame, 2);
  return (
    b(0, 0, 320, 140, 0, wall) +
    b(0, 110, 320, 30, 0, floor) +
    b(0, 108, 320, 3, 0, frame, fade(0.5)) +
    (window ? opening(28) + opening(254) : "")
  );
}
const shadow = (x: number, y: number, w: number) =>
  e(x, y, w, 4.5, "#0b2230", fade(0.16));

const palm = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    p("M-3 0Q2 -28 -1 -52L4 -52Q8 -26 5 0Z", WOOD) +
      p("M1 -52Q-14 -66 -32 -54Q-16 -58 1 -48Z", GREEN) +
      p("M1 -52Q-10 -74 -28 -72Q-10 -66 2 -48Z", LEAF) +
      p("M1 -52Q16 -66 34 -54Q18 -58 1 -48Z", GREEN) +
      p("M1 -52Q12 -74 30 -72Q12 -66 0 -48Z", LEAF) +
      p("M1 -52Q-4 -72 4 -80Q8 -68 3 -48Z", LEAF) +
      c(-4, -47, 3.4, CLAY) +
      c(3, -45, 3.4, "#a9602f") +
      c(8, -48, 3.2, CLAY),
    s,
  );
const tree = (x: number, y: number, s = 1, crown = LEAF) =>
  at(
    x,
    y,
    p("M-5 0Q-2 -18 -3 -34H4Q3 -18 7 0Z", WOOD) +
      c(-14, -42, 15, GREEN) +
      c(14, -42, 16, GREEN) +
      c(0, -56, 19, crown) +
      c(-7, -40, 12, crown),
    s,
  );
const house = (x: number, y: number, s = 1, wall = CREAM, roof = CORAL) =>
  at(
    x,
    y,
    b(-24, -34, 48, 34, 2, wall) +
      p("M-30 -32L0 -56L30 -32Z", roof) +
      p("M-8 0V-15Q-8 -22 0 -24Q8 -22 8 -15V0Z", WOOD) +
      b(-19, -26, 8, 9, 1.5, "#ffd98a") +
      b(11, -26, 8, 9, 1.5, "#ffd98a"),
    s,
  );
const mosque = (x: number, y: number, s = 1, wall = CREAM, dome = GREEN) =>
  at(
    x,
    y,
    b(-60, -78, 11, 78, 1, wall) +
      b(-63, -56, 17, 4, 1, SAND) +
      p("M-60 -78Q-60 -88 -54.5 -96Q-49 -88 -49 -78Z", dome) +
      b(49, -78, 11, 78, 1, wall) +
      b(46, -56, 17, 4, 1, SAND) +
      p("M49 -78Q49 -88 54.5 -96Q60 -88 60 -78Z", dome) +
      b(-40, -36, 80, 36, 1, wall) +
      p("M-27 -36Q-32 -62 0 -76Q32 -62 27 -36Z", dome) +
      line("M0 -76V-84", GOLD, 2) +
      crescent(1, -88, 4, GOLD) +
      p("M-9 0V-17Q-9 -26 0 -30Q9 -26 9 -17V0Z", WOOD) +
      p("M-32 -8V-18Q-32 -24 -26 -27Q-20 -24 -20 -18V-8Z", "#ffd98a") +
      p("M20 -8V-18Q20 -24 26 -27Q32 -24 32 -18V-8Z", "#ffd98a"),
    s,
  );
const lantern = (x: number, y: number, s = 1, body = GOLD) =>
  at(
    x,
    y,
    glow(0, 14, 24, "#ffd98a") +
      line("M0 -14V-4", WOOD, 1.6) +
      p("M-7 2Q0 -10 7 2Z", body) +
      p("M-9 3H9L12 24H-12Z", "#ffe7a6") +
      line("M-9 3L-12 24M-3 3L-4 24M3 3L4 24M9 3L12 24", body, 1.8) +
      b(-13, 23, 26, 5, 2, body) +
      p("M0 9Q5 15 0 20Q-5 15 0 9Z", CORAL),
    s,
  );
const coin = (x: number, y: number, r = 8) =>
  c(x, y, r, "#c98a2a") +
  c(x, y - 1.4, r, GOLD) +
  c(x, y - 1.4, r * 0.6, "#f4cf7d");
const coins = (x: number, y: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const h = y - i * 5;
    return e(x, h, 12, 4.5, "#c98a2a") + e(x, h - 2, 12, 4.5, GOLD);
  }).join("");
const hand = (fill = "#d9a27a") =>
  // An open palm seen from the side, fingers to the right.
  p(
    "M-46 6Q-20 -2 -4 0L30 -5Q38 -6 38 -1Q38 3 30 4L12 7L34 6Q41 6 41 10Q41 14 34 14L-2 18Q-18 21 -46 22Z",
    fill,
  ) + p("M-62 2L-44 4V25L-62 28Z", GREEN);
const palms = (x: number, y: number, s = 1) => {
  // Two raised hands, open like a cup, little fingers together.
  const half = (skin: string, shade: string, sleeve: string) =>
    p("M-13 26H15L17 52H-17Z", sleeve) +
    line("M12 4L10 -21M4 0L2 -29M-5 1L-8 -28M-13 5L-17 -21", skin, 8.4) +
    line("M-15 20Q-27 12 -29 -2", skin, 8.4) +
    p("M-17 4Q0 -5 16 4Q18 20 13 30H-11Q-20 20 -17 4Z", skin) +
    line("M-8 20Q2 14 10 17", shade, 1.8);
  return at(
    x,
    y,
    at(-19, 4, half("#d9a27a", "#b97f58", GREEN), 1, -9) +
      `<g transform="translate(19 4) rotate(9) scale(-1 1)">${half("#d9a27a", "#b97f58", "#185545")}</g>`,
    s,
  );
};
const book = (x: number, y: number, s = 1, cover = GREEN) =>
  at(
    x,
    y,
    p("M-46 6Q-22 -4 0 8Q22 -4 46 6V12Q22 3 0 15Q-22 3 -46 12Z", cover) +
      p("M-43 2Q-20 -10 0 4V11Q-20 -1 -43 8Z", CREAM) +
      p("M43 2Q20 -10 0 4V11Q20 -1 43 8Z", WHITE) +
      p("M-43 -26Q-20 -37 0 -24V6Q-20 -7 -43 4Z", WHITE) +
      p("M43 -26Q20 -37 0 -24V6Q20 -7 43 4Z", CREAM) +
      line(
        "M-37 -20Q-20 -27 -6 -19M-37 -13Q-20 -20 -6 -12M-37 -6Q-20 -13 -6 -5M37 -20Q20 -27 6 -19M37 -13Q20 -20 6 -12M37 -6Q20 -13 6 -5",
        "#9bb3a6",
        1.8,
      ),
    s,
  );
const jug = (x: number, y: number, s = 1, fill = CLAY) =>
  at(
    x,
    y,
    p(
      "M-11 -44H11L8 -32Q24 -20 20 -4Q17 6 0 6Q-17 6 -20 -4Q-24 -20 -8 -32Z",
      fill,
    ) +
      p("M-13 -48H13V-43H-13Z", "#a9683a") +
      line("M10 -40Q28 -40 22 -18", "#a9683a", 4) +
      line("M-17 -14Q0 -8 17 -14", "#f0c493", 2),
    s,
  );
const drop = (x: number, y: number, s = 1, fill = WATER) =>
  at(
    x,
    y,
    p("M0 -10Q8 1 8 6A8 8 0 0 1 -8 6Q-8 1 0 -10Z", fill) +
      c(-3, 6, 2, "#fff", fade(0.6)),
    s,
  );
const flame = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    p(
      "M0 0Q-24 -2 -20 -26Q-14 -20 -11 -24Q-14 -44 4 -58Q4 -44 14 -36Q24 -26 20 -12Q16 0 0 0Z",
      CORAL,
    ) +
      p(
        "M0 0Q-14 -2 -12 -16Q-6 -14 -4 -20Q-2 -32 5 -36Q6 -26 11 -20Q16 -4 0 0Z",
        "#ffb74e",
      ) +
      p("M0 0Q-7 -2 -5 -10Q0 -10 2 -18Q9 -8 5 -2Z", "#ffe59b"),
    s,
  );
const heart = (x: number, y: number, s = 1, fill = CORAL) =>
  at(
    x,
    y,
    p(
      "M0 26Q-34 4 -28 -14Q-22 -30 -6 -22Q-1 -19 0 -13Q1 -19 6 -22Q22 -30 28 -14Q34 4 0 26Z",
      fill,
    ) +
      p(
        "M-20 -12Q-17 -20 -9 -18",
        "none",
        ` stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"`,
      ),
    s,
  );
const scroll = (x: number, y: number, s = 1, lines = true) =>
  at(
    x,
    y,
    b(-26, -36, 52, 72, 3, CREAM) +
      b(-31, -41, 62, 10, 5, SAND) +
      b(-31, 31, 62, 10, 5, SAND) +
      (lines
        ? line("M-17 -20H17M-17 -10H17M-17 0H17M-17 10H6", "#a58f6a", 2.2)
        : ""),
    s,
  );
const tent = (x: number, y: number, s = 1, fill = CREAM) =>
  at(
    x,
    y,
    p("M-34 0L0 -38L34 0Z", fill) +
      p("M0 -38L34 0H18Z", "#0b2230", fade(0.1)) +
      p("M-8 0L0 -26L8 0Z", WOOD),
    s,
  );
const camel = (x: number, y: number, s = 1, fill = CLAY) =>
  at(
    x,
    y,
    p(
      "M-26 0V-20Q-30 -30 -18 -33Q-12 -34 -9 -40Q-4 -48 2 -40Q6 -33 13 -33Q20 -34 23 -44L25 -52Q27 -58 34 -57L42 -54Q43 -50 37 -50L32 -49Q30 -34 23 -26Q20 -22 20 0H15L13 -18Q0 -14 -14 -18L-19 0Z",
      fill,
    ) +
      line("M-27 -24Q-33 -20 -31 -12", fill, 2) +
      p("M-12 -36Q-4 -50 5 -36L8 -26Q-3 -22 -14 -27Z", CORAL) +
      line("M-11 -30Q-3 -26 6 -30", GOLD, 2),
    s,
  );
const bird = (x: number, y: number, s = 1, fill = INK) =>
  at(x, y, line("M-10 -4Q-5 -9 0 -1Q5 -9 10 -4", fill, 2.4), s);
const sprout = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    line("M0 0Q-1 -12 0 -24", GREEN, 3) +
      p("M0 -20Q-16 -20 -19 -34Q-3 -34 0 -20Z", LEAF) +
      p("M0 -24Q3 -40 20 -40Q17 -24 0 -24Z", "#5fb98a"),
    s,
  );
const kaaba = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    p("M-34 0V-56L-6 -64V8Z", "#20262b") +
      p("M-6 8V-64L36 -56V0Z", "#2e363c") +
      p("M-34 -40L-6 -46V-38L-34 -33Z", GOLD) +
      p("M-6 -46L36 -40V-33L-6 -38Z", "#f2cb74") +
      p("M12 -2V-24L23 -22V-3.5Z", GOLD),
    s,
  );
const beads = (x: number, y: number, s = 1, fill = CLAY) =>
  at(
    x,
    y,
    Array.from({ length: 21 }, (_, i) => {
      const a = (i / 21) * Math.PI * 2 - Math.PI / 2 + 0.15;
      return c(
        +(Math.cos(a) * 34).toFixed(1),
        +(Math.sin(a) * 24 - 10).toFixed(1),
        4.6,
        i % 7 ? fill : GOLD,
      );
    }).join("") +
      line("M0 16V26", WOOD, 2) +
      c(0, 20, 4, GOLD) +
      p("M-4 26H4L6 42H-6Z", GREEN),
    s,
  );
const mat = (x: number, y: number, s = 1, fill = GREEN) =>
  at(
    x,
    y,
    p("M-26 -34H26L38 34H-38Z", fill) +
      p(
        "M-21 -30H21L31 30H-31Z",
        "none",
        ` stroke="${GOLD}" stroke-width="2"`,
      ) +
      p("M-19 24L-13 -10Q-10 -21 0 -26Q10 -21 13 -10L19 24Z", "#3b8a72") +
      line("M0 -14V-4M-4 -4Q0 6 4 -4Z", GOLD, 2) +
      line(
        "M-38 34V39M-30 34V39M-22 34V39M-14 34V39M-6 34V39M2 34V39M10 34V39M18 34V39M26 34V39M34 34V39",
        CREAM,
        2,
      ),
    s,
  );
const bowl = (x: number, y: number, s = 1, fill = CORAL) =>
  at(
    x,
    y,
    p("M-28 -14H28Q26 10 0 10Q-26 10 -28 -14Z", fill) + e(0, -14, 28, 7, CREAM),
    s,
  );
const dates = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    e(0, 0, 32, 9, WHITE) +
      e(0, -1.5, 26, 6, "#e3ded0") +
      [
        [-14, -5, 20],
        [0, -7, -10],
        [13, -5, 15],
        [-6, -13, -20],
        [8, -14, 12],
      ]
        .map(([a, d, t]) =>
          at(
            a,
            d,
            e(0, 0, 8.5, 5, "#7a3f22") + e(-2, -1.5, 3.5, 1.3, "#b4713f"),
            1,
            t,
          ),
        )
        .join(""),
    s,
  );
const shield = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    p("M0 -42Q18 -32 34 -32Q36 10 0 34Q-36 10 -34 -32Q-18 -32 0 -42Z", GREEN) +
      p("M0 -34Q14 -26 27 -26Q28 6 0 25Z", LEAF) +
      p("M0 -34Q-14 -26 -27 -26Q-28 6 0 25Z", "#2b7d64") +
      at(
        0,
        -6,
        p(
          "M0 -13L3.8 -4.5L13 -3.6L6 2.5L8.2 11.5L0 6.7L-8.2 11.5L-6 2.5L-13 -3.6L-3.8 -4.5Z",
          GOLD,
        ),
      ),
    s,
  );
const doorway = (x: number, y: number, s = 1, open = true) =>
  at(
    x,
    y,
    p("M-30 0V-52Q-30 -78 0 -92Q30 -78 30 -52V0Z", SAND) +
      p("M-23 0V-51Q-23 -72 0 -83Q23 -72 23 -51V0Z", open ? "#fff0bd" : WOOD) +
      (open
        ? p("M-23 0V-51Q-23 -64 -14 -73L-10 6Z", WOOD) +
          p("M23 0V-51Q23 -64 14 -73L10 6Z", "#754a30") +
          p("M-10 6L-34 26H34L10 6L0 0Z", "#fff0bd", fade(0.5))
        : line("M0 -83V0", DARK, 2) +
          c(-5, -34, 2.5, GOLD) +
          c(5, -34, 2.5, GOLD)),
    s,
  );
const sheep = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    line("M-13 -4V8M-5 -2V8M7 -2V8M14 -4V8", DARK, 4) +
      [
        [-16, -14, 9],
        [-8, -21, 10],
        [4, -22, 10],
        [14, -16, 9],
        [0, -11, 12],
        [-11, -9, 8],
        [11, -9, 8],
      ]
        .map(([a, d, r]) => c(a, d, r, WHITE))
        .join("") +
      e(23, -21, 7, 8.5, DARK) +
      p("M17 -27Q10 -28 9 -22Q14 -20 18 -23Z", DARK) +
      c(25, -22, 1.2, WHITE),
    s,
  );
const bubble = (x: number, y: number, s = 1, fill = WHITE, body = "") =>
  at(
    x,
    y,
    b(-34, -26, 68, 42, 16, fill) + p("M-16 12L-20 28L0 14Z", fill) + body,
    s,
  );
const ring = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    `<circle cx="0" cy="0" r="17" fill="none" stroke="#c98a2a" stroke-width="7"/><circle cx="0" cy="-1" r="17" fill="none" stroke="${GOLD}" stroke-width="4.5"/>`,
    s,
  );
const mountain =
  p("M60 122L128 40L158 78L186 30L262 122Z", SLATE) +
  p("M186 30L262 122H200L206 84L190 72Z", "#5a6a72") +
  p("M186 30L205 53L193 60L184 52L172 58Z", WHITE) +
  p("M128 40L143 59L131 63L122 56L114 57Z", WHITE);

type Scene = (mood: Mood) => string;
/** [picture, the time of day it is usually shown in] */
export const SCENES: Record<string, [Scene, Mood]> = {
  // Prayer
  mosque: [(m) => outdoors(m) + mosque(160, 122), "dawn"],
  adhan: [
    (m) =>
      outdoors(m) +
      at(
        160,
        124,
        b(-10, -86, 20, 86, 1, CREAM) +
          b(-15, -66, 30, 6, 2, SAND) +
          b(-15, -34, 30, 5, 2, SAND) +
          p("M-10 -86Q-11 -98 0 -108Q11 -98 10 -86Z", GREEN) +
          p("M-4 -70V-78Q0 -84 4 -78V-70Z", WOOD) +
          line("M0 -108V-113", GOLD, 2),
      ) +
      line(
        "M184 34Q194 44 184 54M194 26Q210 44 194 62M136 34Q126 44 136 54M126 26Q110 44 126 62",
        GOLD,
        3.5,
      ),
    "dawn",
  ],
  prayer: [(m) => indoors(m) + mat(160, 84, 1.35), "day"],
  rows: [
    (m) =>
      indoors(m, false) +
      p("M118 78V44Q118 18 160 6Q202 18 202 44V78Z", GREEN) +
      p("M128 78V47Q128 26 160 15Q192 26 192 47V78Z", "#fff0bd") +
      lantern(160, 34, 0.8) +
      [66, 113, 160, 207, 254].map((x) => mat(x, 106, 0.6)).join("") +
      [20, 300].map((x) => mat(x, 106, 0.6)).join(""),
    "day",
  ],
  nightprayer: [
    () =>
      indoors("night") +
      p("M130 84V40Q130 16 160 6Q190 16 190 40V84Z", "#6c8791") +
      p("M135 80V41Q135 21 160 12Q185 21 185 41V80Z", "#0f2740") +
      crescent(162, 42, 12) +
      star(146, 30) +
      star(176, 62) +
      star(149, 66, 1) +
      p("M135 80H185L212 128H108Z", "#ffe9ae", fade(0.12)) +
      mat(160, 110, 0.85),
    "night",
  ],
  friday: [
    (m) =>
      indoors(m) +
      at(
        160,
        118,
        p("M-52 0H34V-54H22L-52 0Z", WOOD) +
          p("M-52 0H-40V-9H-27V-18H-14V-28H-1V-37H12V-46H34V0Z", "#a8714a") +
          b(14, -92, 5, 46, 1, WOOD) +
          b(36, -92, 5, 92, 1, WOOD) +
          p("M10 -90Q10 -104 27.5 -112Q45 -104 45 -90Z", GREEN) +
          line("M27.5 -112V-117", GOLD, 2) +
          line("M-50 -14L14 -62", GOLD, 3),
      ),
    "day",
  ],
  eclipse: [
    () =>
      b(0, 0, 320, 140, 0, "#1b2436") +
      STARS +
      glow(160, 58, 52, "#ffcf82") +
      c(160, 58, 31, "#ffd676") +
      c(163, 57, 29, "#141b2b") +
      p("M0 118Q80 100 170 114T320 108V140H0Z", "#0e1626"),
    "night",
  ],
  times: [
    (m) =>
      outdoors(m, false) +
      line("M92 104Q160 -22 228 104", LIGHT, 2.5, ` stroke-dasharray="1 8"`) +
      c(92, 104, 7, "#f2a27c") +
      c(118, 62, 7, "#ffd676") +
      sun(160, 42, 12) +
      c(202, 62, 7, "#ffb74e") +
      c(228, 104, 7, CORAL) +
      mosque(160, 126, 0.55),
    "day",
  ],
  wudu: [
    (m) =>
      indoors(m) +
      at(140, 48, jug(0, 0, 0.95), 1, 42) +
      line("M168 58Q172 78 170 100", WATER, 7) +
      line("M170 58Q176 78 174 100", PALE, 2.5) +
      p("M124 98H220Q216 126 172 126Q128 126 124 98Z", "#d5dedb") +
      e(172, 99, 48, 9, WATER) +
      e(172, 98, 26, 4, PALE) +
      drop(196, 82, 0.6) +
      drop(148, 84, 0.5),
    "day",
  ],
  bath: [
    (m) =>
      indoors(m) +
      at(
        160,
        116,
        p("M-34 -50H34L28 0H-28Z", WOOD) +
          p(
            "M-32 -36H32M-30 -14H30",
            "none",
            ` stroke="${GOLD}" stroke-width="4"`,
          ) +
          e(0, -50, 34, 8, WATER) +
          e(0, -51, 20, 4, PALE) +
          line("M-34 -52Q0 -98 34 -52", DARK, 3),
      ) +
      drop(112, 74, 0.9) +
      drop(212, 66, 1.1) +
      c(204, 100, 6, "#fff", fade(0.7)) +
      c(216, 94, 4, "#fff", fade(0.7)) +
      c(110, 102, 5, "#fff", fade(0.7)),
    "day",
  ],
  siwak: [
    (m) =>
      outdoors(m) +
      at(
        160,
        78,
        b(-62, -6, 108, 13, 6, WOOD) +
          b(-62, -6, 108, 5, 3, "#a8714a") +
          line("M46 -4L62 -11M46 -1L65 -4M46 2L65 4M46 5L62 11", SAND, 3) +
          p("M-30 -6Q-36 -28 -16 -34Q-12 -16 -30 -6Z", LEAF) +
          p("M-6 -6Q-2 -26 16 -26Q14 -10 -6 -6Z", "#5fb98a"),
        1,
        -16,
      ),
    "day",
  ],
  shoes: [
    (m) =>
      indoors(m) +
      at(
        122,
        118,
        p("M-14 -48H10V-20Q34 -18 38 0H-14Z", WOOD) +
          b(-16, 0, 56, 5, 2, DARK) +
          line("M-14 -40H10", GOLD, 2.5),
        1,
      ) +
      at(
        180,
        112,
        p("M-14 -48H10V-20Q34 -18 38 0H-14Z", "#a8714a") +
          b(-16, 0, 56, 5, 2, DARK) +
          line("M-14 -40H10", GOLD, 2.5),
        1,
      ),
    "day",
  ],
  // Qur'an, knowledge, faith
  quran: [
    (m) =>
      indoors(m) +
      glow(160, 58, 62) +
      p("M122 122L176 74L186 82L134 126Z", WOOD) +
      p("M198 122L144 74L134 82L186 126Z", "#a8714a") +
      book(160, 74, 1.35),
    "dawn",
  ],
  knowledge: [
    (m) =>
      indoors(m) +
      b(112, 100, 78, 14, 3, GREEN) +
      b(116, 103, 70, 8, 1, CREAM) +
      b(118, 86, 70, 14, 3, CORAL) +
      b(122, 89, 62, 8, 1, CREAM) +
      b(114, 72, 72, 14, 3, GOLD) +
      b(118, 75, 64, 8, 1, CREAM) +
      lantern(212, 84, 1.05) +
      book(150, 58, 0.62),
    "dusk",
  ],
  writing: [
    (m) =>
      indoors(m) +
      at(
        148,
        74,
        b(-40, -28, 80, 62, 3, CREAM) +
          line("M-30 -16H28M-30 -5H28M-30 6H20M-30 17H4", "#a58f6a", 2.5),
        1,
        -5,
      ) +
      at(
        196,
        60,
        p("M-28 44L-20 30L22 -30Q34 -34 30 -20L-14 34Z", GREEN) +
          p("M-28 44L-20 30L-14 34Z", DARK) +
          line("M-14 26L26 -28", MINT, 1.5),
        1,
      ) +
      b(208, 92, 26, 22, 5, INK) +
      b(213, 86, 16, 8, 2, SLATE),
    "day",
  ],
  one: [
    () =>
      b(0, 0, 320, 140, 0, "#12394a") +
      STARS +
      [64, 46, 28]
        .map((r, i) => c(160, 70, r, "#ffe3a0", fade(0.1 + i * 0.1)))
        .join("") +
      at(
        160,
        70,
        p("M-20 -20H20V20H-20Z", GOLD) +
          `<g transform="rotate(45)">${p("M-20 -20H20V20H-20Z", "#f4cf7d")}</g>` +
          c(0, 0, 13, LIGHT),
      ) +
      rays(160, 70, 36, 48, 16, "#f4cf7d", 2.5),
    "night",
  ],
  light: [
    () =>
      b(0, 0, 320, 140, 0, "#17445a") +
      STARS +
      p("M148 0H172L236 140H84Z", "#fff0bd", fade(0.16)) +
      p("M153 0H167L206 140H114Z", "#fff0bd", fade(0.26)) +
      c(160, 10, 14, "#fff6d8") +
      p("M0 122Q90 106 170 118T320 112V140H0Z", "#0f3040") +
      e(160, 122, 54, 8, "#fff0bd", fade(0.35)) +
      star(128, 58, 2.2) +
      star(192, 72, 2.2) +
      star(142, 92, 1.8) +
      star(180, 40, 1.8),
    "night",
  ],
  cave: [
    () =>
      b(0, 0, 320, 140, 0, "#17324a") +
      STARS +
      crescent(66, 36, 12) +
      p(
        "M36 140Q70 74 110 60Q134 20 176 26Q222 34 236 76Q270 90 292 140Z",
        "#5b5149",
      ) +
      p("M176 26Q222 34 236 76Q270 90 292 140H210Q224 84 176 26Z", "#483f39") +
      glow(164, 100, 44, "#ffd98a") +
      p("M136 128V100Q138 74 164 70Q192 76 192 102V128Z", "#ffe3a0") +
      p("M148 128V104Q150 88 164 85Q180 88 180 106V128Z", "#fff6d8"),
    "night",
  ],
  madinah: [
    (m) =>
      outdoors(m) +
      palm(82, 124, 0.8) +
      palm(246, 122, 0.7) +
      b(110, 84, 100, 40, 1, CREAM) +
      p("M134 84Q130 58 160 46Q190 58 186 84Z", GREEN) +
      line("M160 46V38", GOLD, 2) +
      crescent(161, 34, 4, GOLD) +
      [120, 142, 164, 186]
        .map((x) =>
          p(
            `M${x} 124V104Q${x} 96 ${x + 7} 92Q${x + 14} 96 ${x + 14} 104V124Z`,
            "#d8b887",
          ),
        )
        .join("") +
      b(216, 44, 10, 80, 1, CREAM) +
      p("M216 44Q216 34 221 27Q226 34 226 44Z", GREEN),
    "dawn",
  ],
  letter: [
    (m) =>
      indoors(m) +
      at(
        160,
        72,
        b(-48, -30, 96, 62, 5, CREAM) +
          p("M-48 -28L0 8L48 -28V-30H-48Z", SAND) +
          line("M-46 30L-14 2M46 30L14 2", "#d6bd92", 2.5) +
          c(0, 6, 11, CORAL) +
          c(0, 6, 7, "#c45f45"),
        1,
        -6,
      ),
    "day",
  ],
  // Fasting, Hajj, charity
  ramadan: [
    () =>
      b(0, 0, 320, 140, 0, "#143a4d") +
      STARS +
      crescent(156, 62, 40) +
      lantern(182, 58, 1.3) +
      line("M182 0V44", GOLD, 1.5) +
      lantern(70, 48, 0.8) +
      line("M70 0V38", GOLD, 1.5) +
      lantern(258, 38, 0.8) +
      line("M258 0V28", GOLD, 1.5) +
      p("M0 128Q80 116 170 124T320 120V140H0Z", "#0d2a39"),
    "night",
  ],
  iftar: [
    (m) =>
      indoors(m) +
      b(60, 104, 200, 9, 4, WOOD) +
      dates(142, 98, 1.15) +
      at(
        200,
        104,
        p("M-15 -42H15L11 0H-11Z", PALE, fade(0.9)) +
          p("M-13.5 -32H13.5L11 0H-11Z", WATER, fade(0.75)) +
          line("M-9 -26L-7 -6", "#fff", 2, fade(0.7)),
      ),
    "dusk",
  ],
  eid: [
    (m) =>
      outdoors(m) +
      line("M0 18Q80 46 160 26T320 18", WOOD, 2) +
      [
        [28, 27, CORAL],
        [70, 36, GOLD],
        [112, 35, GREEN],
        [154, 28, CORAL],
        [196, 21, GOLD],
        [238, 18, GREEN],
        [282, 17, CORAL],
      ]
        .map(([x, y, f]) =>
          p(`M${+x - 9} ${y}H${+x + 9}L${x} ${+y + 18}Z`, String(f)),
        )
        .join("") +
      mosque(160, 124, 0.72) +
      at(
        98,
        116,
        b(-14, -20, 28, 22, 2, CORAL) +
          b(-3, -20, 6, 22, 0, GOLD) +
          line("M0 -20Q-12 -32 -10 -22M0 -20Q12 -32 10 -22", GOLD, 3),
      ),
    "day",
  ],
  kaaba: [
    (m) =>
      outdoors(m, false) +
      (m === "night" ? "" : sun(160, 40, 18)) +
      p("M0 112H320V140H0Z", "#e9e2d2") +
      e(160, 122, 118, 14, "#d6ccb6") +
      kaaba(158, 116, 1.2),
    "day",
  ],
  hajj: [
    (m) =>
      outdoors(m) +
      p("M120 104Q146 66 172 62Q206 66 230 104Z", "#c2a98a") +
      b(169, 44, 6, 22, 2, WHITE) +
      tent(94, 126, 0.75, WHITE) +
      tent(142, 128, 0.85, WHITE) +
      tent(194, 126, 0.8, WHITE) +
      tent(240, 126, 0.7, WHITE),
    "day",
  ],
  charity: [
    (m) =>
      outdoors(m) +
      at(170, 98, hand("#c68a62"), 1.1) +
      flip(at(150, 34, hand("#d9a27a"), 0.95, 10)) +
      coin(152, 66, 8) +
      coin(172, 74, 8) +
      coin(162, 86, 8),
    "day",
  ],
  zakat: [
    (m) =>
      outdoors(m) +
      at(
        132,
        122,
        p("M-28 0Q-36 -34 -14 -44H14Q36 -34 28 0Z", SAND) +
          p("M-16 -44Q0 -36 16 -44L12 -54Q0 -48 -12 -54Z", CLAY) +
          line("M-14 -45H14", WOOD, 3) +
          e(0, -52, 11, 4, GOLD),
      ) +
      coins(190, 118, 6) +
      coins(214, 122, 3) +
      sprout(176, 122, 0.9),
    "day",
  ],
  // Right and wrong, trade
  scales: [
    (m) =>
      indoors(m) +
      b(156, 34, 8, 78, 3, GOLD) +
      p("M132 116Q160 100 188 116Z", "#c98a2a") +
      line("M106 46Q160 34 214 40", GOLD, 5) +
      c(160, 36, 7, "#f4cf7d") +
      line(
        "M106 46L90 80M106 46L122 80M214 40L198 74M214 40L230 74",
        WOOD,
        1.8,
      ) +
      p("M86 80H126Q122 96 106 96Q90 96 86 80Z", GOLD) +
      p("M194 74H234Q230 90 214 90Q198 90 194 74Z", GOLD) +
      heart(106, 70, 0.4) +
      coins(214, 74, 2),
    "day",
  ],
  market: [
    (m) =>
      outdoors(m) +
      b(100, 58, 5, 66, 1, WOOD) +
      b(215, 58, 5, 66, 1, WOOD) +
      p("M92 58L102 30H218L228 58Z", CREAM) +
      [102, 131, 160, 189]
        .map((x) => p(`M${x} 30H${x + 14.5}L${x + 16} 58H${x - 3}Z`, CORAL))
        .join("") +
      p(
        "M92 58Q101 70 109 58Q118 70 126 58Q135 70 143 58Q152 70 160 58Q169 70 177 58Q186 70 194 58Q203 70 211 58Q220 70 228 58Z",
        CREAM,
      ) +
      b(102, 96, 116, 28, 2, WOOD) +
      [114, 126, 138].map((x, i) => c(x, 91 - (i % 2) * 3, 7, CORAL)).join("") +
      [156, 168].map((x) => c(x, 91, 7, GOLD)).join("") +
      [184, 195, 206].map((x, i) => c(x, 91 - (i % 2) * 3, 7, LEAF)).join(""),
    "day",
  ],
  contract: [
    (m) =>
      indoors(m) +
      scroll(146, 66, 1.05) +
      c(164, 92, 9, CORAL) +
      c(164, 92, 5, "#c45f45") +
      coins(206, 112, 5) +
      coins(230, 114, 2),
    "day",
  ],
  gold: [
    (m) =>
      indoors(m) +
      p("M96 118Q104 82 160 84Q216 82 224 118Z", GREEN) +
      p("M96 118Q120 98 160 104Q200 98 224 118Z", "#2b7d64") +
      ring(140, 66, 1.05) +
      ring(180, 74, 1.05) +
      at(
        140,
        48,
        p("M-9 0L-5 -8H5L9 0L0 10Z", PALE) + p("M-5 -8L0 0L5 -8Z", "#fff"),
      ) +
      rays(160, 34, 6, 12, 8, GOLD, 2),
    "dusk",
  ],
  // Food and drink
  scan: [
    (m) =>
      indoors(m) +
      b(56, 112, 208, 9, 4, WOOD) +
      b(126, 38, 68, 74, 8, GREEN) +
      p("M126 46Q126 38 134 38H186Q194 38 194 46V58H126Z", LEAF) +
      b(135, 66, 50, 34, 4, WHITE) +
      [140, 145, 149, 155, 159, 164, 170, 174, 179]
        .map((x, i) => b(x, 71, i % 3 ? 1.6 : 3, 24, 0.5, INK))
        .join("") +
      line(
        "M112 44V32Q112 26 118 26H130M190 26H202Q208 26 208 32V44M208 96V108Q208 114 202 114H190M130 114H118Q112 114 112 108V96",
        GOLD,
        4,
      ),
    "day",
  ],
  food: [
    (m) =>
      indoors(m) +
      b(56, 106, 208, 9, 4, WOOD) +
      bowl(150, 98, 1.15, GREEN) +
      line(
        "M136 68Q130 60 137 52M150 66Q144 56 151 48M164 68Q158 60 165 52",
        "#fff",
        3,
        fade(0.7),
      ) +
      at(
        214,
        100,
        e(0, 0, 24, 9, CLAY) +
          e(0, -4, 24, 9, SAND) +
          line("M-10 -6L-4 -2M2 -8L8 -4M12 -6L16 -3", CLAY, 2),
      ) +
      at(
        98,
        100,
        p("M-8 -26H8L6 6H-6Z", PALE) + p("M-7 -16H7L6 6H-6Z", WATER, fade(0.7)),
      ),
    "day",
  ],
  drink: [
    (m) =>
      indoors(m) +
      b(66, 108, 188, 8, 4, WOOD) +
      jug(134, 102, 1.3, GREEN) +
      at(
        196,
        108,
        p("M-18 -52H18L13 0H-13Z", PALE, fade(0.95)) +
          p("M-16 -36H16L13 0H-13Z", WATER, fade(0.8)) +
          line("M-10 -30L-8 -8", "#fff", 2.5, fade(0.7)),
      ),
    "day",
  ],
  wine: [
    (m) =>
      outdoors(m, false) +
      at(146, 98, jug(0, 0, 1.15, SLATE), 1, -78) +
      line("M188 96Q204 100 206 116", "#7c3049", 8) +
      e(210, 121, 34, 6, "#7c3049") +
      line("M106 34L128 56M128 34L106 56", CORAL, 6),
    "dusk",
  ],
  honey: [
    (m) =>
      indoors(m) +
      b(66, 108, 188, 8, 4, WOOD) +
      at(
        142,
        108,
        b(-26, -46, 52, 46, 9, GOLD) +
          b(-26, -46, 52, 14, 7, "#f4cf7d") +
          b(-22, -58, 44, 13, 4, WOOD) +
          b(-18, -30, 36, 18, 3, CREAM) +
          at(0, -20, p("M-6 -4H6L9 0L6 4H-6L-9 0Z", "#c98a2a")),
      ) +
      at(
        200,
        104,
        p("M-20 -18H20Q18 4 0 4Q-18 4 -20 -18Z", CREAM) +
          e(0, -18, 20, 5, DARK) +
          [-10, -2, 7, 12]
            .map((x, i) => c(x, -19 + (i % 2) * 2, 2, INK))
            .join(""),
      ) +
      line("M222 58L206 84", WOOD, 4) +
      at(214, 40, sprout(0, 20, 0.8)),
    "day",
  ],
  // The end and what comes after
  grave: [
    (m) =>
      outdoors(m) +
      [
        [128, 124, 1.1],
        [198, 120, 0.9],
      ]
        .map(([x, y, k]) =>
          at(
            x,
            y,
            p("M-34 4Q-30 -14 0 -15Q32 -14 36 4Z", CLAY) +
              p("M-34 4Q-28 -8 0 -9Q30 -8 36 4Z", WOOD, fade(0.45)) +
              p("M-33 4V-20Q-28 -29 -21 -20V4Z", STONE) +
              p("M27 4V-14Q32 -21 37 -14V4Z", STONE) +
              line(
                "M-6 -14Q-8 -20 -12 -22M2 -15Q3 -22 7 -25M12 -13Q15 -18 19 -19",
                LEAF,
                2.6,
              ),
            k,
          ),
        )
        .join("") +
      at(72, 122, p("M0 0Q-15 -20 0 -72Q15 -20 0 0Z", GREEN)) +
      at(250, 120, p("M0 0Q-13 -18 0 -62Q13 -18 0 0Z", GREEN)),
    "dawn",
  ],
  judgement: [
    () =>
      b(0, 0, 320, 140, 0, "#b5543c") +
      b(0, 0, 320, 70, 0, "#d97a4a", fade(0.6)) +
      glow(160, 54, 78, "#ffd98a") +
      c(160, 54, 36, "#ffe59b") +
      p("M0 104H320V140H0Z", "#6d3527") +
      line(
        "M160 104L148 118L166 126L156 140M148 118L112 126L92 140M166 126L206 122L236 140M60 104L74 118L52 140M262 104L252 116L280 128",
        "#3f1c14",
        3,
      ),
    "dusk",
  ],
  signs: [
    () =>
      b(0, 0, 320, 140, 0, "#3a2f4d") +
      b(0, 60, 320, 80, 0, "#c8674a", fade(0.45)) +
      sun(160, 92, 26, "#ff9a52") +
      cloud(66, 34, 1.2, "#5b4b6d", 1) +
      cloud(210, 28, 1.3, "#5b4b6d", 1) +
      p("M118 38L104 60H114L106 80L128 54H117L126 38Z", "#ffe59b") +
      p("M0 112Q90 98 180 110T320 104V140H0Z", "#241b30"),
    "dusk",
  ],
  paradise: [
    (m) =>
      outdoors(m) +
      p(
        "M150 124Q172 112 156 100Q146 92 160 84L172 84Q160 94 172 101Q194 114 182 124L190 140H140Z",
        WATER,
      ) +
      p(
        "M160 128Q176 114 164 102",
        "none",
        ` stroke="${PALE}" stroke-width="3" stroke-linecap="round"`,
      ) +
      tree(104, 124, 0.95) +
      tree(222, 122, 1) +
      [
        [92, 74],
        [112, 80],
        [210, 72],
        [232, 78],
        [222, 60],
      ]
        .map(([x, y]) => c(x, y, 4, CORAL))
        .join("") +
      p(
        "M130 90V56Q130 26 160 12Q190 26 190 56V90H182V57Q182 34 160 22Q138 34 138 57V90Z",
        GOLD,
      ) +
      [
        [128, 128],
        [118, 134],
        [204, 130],
        [214, 134],
      ]
        .map(([x, y]) => c(x, y, 3.5, ROSE) + c(x, y, 1.5, GOLD))
        .join(""),
    "day",
  ],
  fire: [
    () =>
      b(0, 0, 320, 140, 0, "#2b1620") +
      glow(160, 96, 96, "#ff8a4c") +
      flame(108, 126, 1) +
      flame(212, 126, 1) +
      flame(160, 128, 1.7) +
      p("M0 118Q60 104 110 120T230 120T320 112V140H0Z", "#1a0d14"),
    "night",
  ],
  hourglass: [
    (m) =>
      indoors(m) +
      at(
        160,
        66,
        p(
          "M-24 -42H24Q24 -14 5 0Q24 14 24 42H-24Q-24 14 -5 0Q-24 -14 -24 -42Z",
          PALE,
          fade(0.9),
        ) +
          p("M-18 -22H18Q14 -10 2 -2H-2Q-14 -10 -18 -22Z", GOLD) +
          p("M-22 40Q-16 20 0 20Q16 20 22 40Z", GOLD) +
          line("M0 0V22", GOLD, 2.5) +
          b(-32, -50, 64, 9, 4, WOOD) +
          b(-32, 41, 64, 9, 4, WOOD),
      ),
    "dusk",
  ],
  decree: [
    () =>
      b(0, 0, 320, 140, 0, "#152f49") +
      STARS +
      line("M96 44L126 28L158 48L194 32L228 50", "#f4cf7d", 1.5, fade(0.8)) +
      [
        [96, 44],
        [126, 28],
        [158, 48],
        [194, 32],
        [228, 50],
      ]
        .map(([x, y]) => c(x, y, 3.5, "#fff6d8"))
        .join("") +
      book(150, 108, 0.95, GREEN) +
      at(
        196,
        80,
        p("M-24 38L-17 26L18 -26Q28 -30 25 -18L-12 29Z", GOLD) +
          p("M-24 38L-17 26L-12 29Z", DARK),
      ),
    "night",
  ],
  shade: [
    (m) =>
      outdoors(m) +
      e(168, 124, 58, 7, "#0b2230", fade(0.2)) +
      tree(160, 124, 1.5) +
      p("M196 124Q198 114 210 114Q222 114 224 124Z", STONE),
    "day",
  ],
  world: [
    (m) =>
      outdoors(m, false) +
      coins(118, 122, 7) +
      coins(142, 124, 4) +
      at(
        196,
        122,
        line("M0 0Q4 -22 -4 -40Q-10 -52 -22 -50", "#8a8a5c", 3.5) +
          c(-24, -48, 9, "#c9a07c") +
          c(-30, -42, 5, "#b58a68") +
          p("M2 -16Q16 -18 20 -6Q8 -4 2 -16Z", "#9b9a62") +
          p("M-34 -4Q-28 -10 -24 -2Q-30 2 -34 -4Z", "#c9a07c"),
      ) +
      sun(238, 78, 14, "#ffcf82"),
    "dusk",
  ],
  // The heart and good character
  heart: [
    (m) =>
      outdoors(m, false) +
      glow(160, 66, 66) +
      heart(160, 66, 1.55) +
      rays(160, 62, 58, 68, 14, LIGHT, 3),
    "dawn",
  ],
  speech: [
    (m) =>
      outdoors(m) +
      bubble(136, 56, 1.1, WHITE, line("M-18 -12H18M-18 -2H8", "#9bb3a6", 4)) +
      flip(
        bubble(
          128,
          86,
          0.9,
          GOLD,
          [-14, 0, 14].map((x) => c(x, -5, 4, WHITE)).join(""),
        ),
      ),
    "day",
  ],
  greeting: [
    (m) =>
      outdoors(m) +
      p(
        "M70 58L134 66L150 60Q160 56 166 62L200 90Q206 96 200 101Q196 104 190 100Q192 108 185 110Q180 111 176 106Q176 113 169 113Q165 113 161 108Q159 114 153 112L122 92L70 88Z",
        "#d9a27a",
      ) +
      p(
        "M250 58L188 66L166 60Q154 58 146 74Q144 80 152 80Q160 78 164 72L200 100L212 92L250 88Z",
        "#b97b53",
      ) +
      p("M52 52H80V94H52Z", GREEN) +
      p("M268 52H240V94H268Z", INK),
    "day",
  ],
  anger: [
    (m) =>
      outdoors(m, false) +
      flame(136, 118, 1.3) +
      cloud(182, 36, 1.25, "#e7f3f5", 1) +
      drop(182, 66, 0.9) +
      drop(200, 78, 1.1) +
      drop(214, 62, 0.8) +
      drop(188, 96, 0.8),
    "dusk",
  ],
  mountain: [
    (m) =>
      outdoors(m) +
      mountain +
      p("M0 126Q90 116 180 124T320 120V140H0Z", SKIES[m][4]),
    "dawn",
  ],
  gate: [
    (m) => outdoors(m, false) + glow(160, 70, 70) + doorway(160, 114, 1.05),
    "dawn",
  ],
  bricks: [
    (m) =>
      outdoors(m) +
      [0, 1, 2, 3, 4]
        .map((row) =>
          [0, 1, 2, 3, 4]
            .map((col) => {
              const x = 92 + col * 28 + (row % 2) * 14;
              return row === 4 && col > 1
                ? ""
                : b(
                    x,
                    112 - row * 15,
                    26,
                    13,
                    2,
                    (row + col) % 3 ? CLAY : "#d99c68",
                  );
            })
            .join(""),
        )
        .join("") +
      at(186, 40, b(-13, -7, 26, 13, 2, GOLD), 1, -10),
    "day",
  ],
  mirror: [
    (m) =>
      indoors(m) +
      at(
        160,
        58,
        e(0, 0, 37, 44, GOLD) +
          e(0, 0, 30, 37, PALE) +
          p("M-20 14L12 -28L22 -20L-10 26Z", "#fff", fade(0.6)) +
          b(-5, 42, 10, 22, 3, GOLD) +
          e(0, 64, 26, 5, "#c98a2a"),
      ),
    "day",
  ],
  path: [
    (m) =>
      outdoors(m) +
      p(
        "M118 140Q176 124 146 110Q126 100 160 92L170 92Q152 100 172 109Q214 124 196 140Z",
        SAND,
      ) +
      e(178, 122, 13, 7, SLATE) +
      e(175, 119, 9, 4, STONE) +
      at(
        120,
        116,
        b(-3, -48, 6, 48, 1, WOOD) +
          p("M-22 -48H20L30 -39L20 -30H-22Z", CREAM) +
          line("M-12 -39H14M8 -44L14 -39L8 -34", GREEN, 2.5),
      ),
    "day",
  ],
  // Home and people
  home: [
    (m) =>
      outdoors(m) +
      tree(94, 122, 0.7) +
      house(162, 124, 1.5) +
      heart(162, 24, 0.35),
    "day",
  ],
  parents: [
    (m) =>
      outdoors(m) +
      p("M60 96Q160 104 262 78L262 86Q160 114 60 104Z", WOOD) +
      p("M214 88Q222 66 244 66Q240 84 214 88Z", LEAF) +
      p("M108 86H188Q184 112 148 112Q112 112 108 86Z", "#a8714a") +
      line("M112 92Q148 104 184 92M116 100Q148 110 180 100", SAND, 2.5) +
      [
        [130, 80],
        [148, 78],
        [166, 80],
      ]
        .map(
          ([x, y]) =>
            c(x, y, 8, GOLD) +
            p(`M${x - 4} ${y - 6}L${x} ${y - 14}L${x + 4} ${y - 6}Z`, CORAL) +
            c(x + 3, y - 1, 1.3, INK),
        )
        .join("") +
      at(
        190,
        48,
        p(
          "M0 0Q-26 -18 -46 2Q-24 4 -14 12Q4 26 22 8L34 4L22 0Q12 -12 0 0Z",
          WATER,
        ) +
          p("M-14 4Q-18 -26 10 -34Q8 -12 4 4Z", "#3b8aa8") +
          c(16, 3, 1.6, INK),
      ),
    "day",
  ],
  child: [
    (m) =>
      indoors(m) +
      p("M110 74H210Q208 110 160 110Q112 110 110 74Z", "#a8714a") +
      p("M114 74Q118 56 160 58Q202 56 206 74Z", CREAM) +
      p("M182 74V38Q208 40 212 74Z", ROSE) +
      line(
        "M138 106L130 120M182 106L190 120M108 116Q160 132 212 116",
        WOOD,
        5,
      ) +
      line("M150 0V22M136 22H164", WOOD, 2) +
      crescent(136, 36, 7, GOLD) +
      c(164, 34, 5, CORAL),
    "dusk",
  ],
  marriage: [
    (m) =>
      outdoors(m, false) +
      glow(160, 66, 64) +
      ring(144, 70, 1.6) +
      ring(178, 70, 1.6) +
      [
        [104, 98],
        [216, 98],
        [160, 114],
      ]
        .map(
          ([x, y]) =>
            [0, 72, 144, 216, 288]
              .map((t) => at(x, y, e(0, -8, 5, 7, ROSE), 1, t))
              .join("") + c(x, y, 4.5, GOLD),
        )
        .join("") +
      p("M118 104Q136 98 146 108Q130 114 118 104Z", LEAF) +
      p("M202 104Q184 98 174 108Q190 114 202 104Z", LEAF),
    "dawn",
  ],
  parting: [
    (m) =>
      outdoors(m) +
      p(
        "M148 140Q152 118 122 102L98 92H110L134 98Q154 106 160 116Q166 106 186 98L210 92H222L198 102Q168 118 172 140Z",
        SAND,
      ) +
      house(96, 92, 0.56) +
      house(224, 92, 0.56, CREAM, GREEN) +
      at(
        160,
        106,
        b(-2.5, -40, 5, 40, 1, WOOD) +
          p("M2 -40H24L30 -34L24 -28H2Z", CREAM) +
          p("M-2 -30H-24L-30 -24L-24 -18H-2Z", CREAM),
      ),
    "dusk",
  ],
  neighbour: [
    (m) =>
      outdoors(m) +
      house(118, 122, 1.05) +
      house(202, 122, 1.05, CREAM, GREEN) +
      heart(160, 58, 0.5) +
      line("M146 120Q160 114 174 120", SAND, 7),
    "day",
  ],
  guest: [
    (m) =>
      indoors(m, false) +
      doorway(214, 112, 0.95) +
      b(70, 100, 92, 7, 3, WOOD) +
      b(80, 106, 6, 18, 1, WOOD) +
      b(146, 106, 6, 18, 1, WOOD) +
      at(
        116,
        98,
        p("M-20 -8Q-24 -34 0 -36Q24 -34 20 -8Q18 2 0 2Q-18 2 -20 -8Z", GREEN) +
          line("M20 -22Q32 -26 34 -36", GREEN, 5) +
          line("M-20 -26Q-34 -24 -24 -8", GREEN, 4) +
          b(-5, -42, 10, 7, 3, GOLD),
      ) +
      line("M150 58Q144 50 151 42", "#fff", 3, fade(0.7)),
    "dusk",
  ],
  care: [
    (m) =>
      outdoors(m, false) +
      glow(160, 64, 62) +
      at(166, 100, hand("#c68a62"), 1.4) +
      sprout(176, 100, 1.3) +
      e(176, 101, 17, 5, DARK),
    "day",
  ],
  // Travel, nature, animals
  travel: [
    (m) =>
      outdoors(m, m !== "day") +
      (m === "day" ? sun(160, 34, 15) : "") +
      p("M0 116Q80 96 170 112T320 104V140H0Z", SAND) +
      p("M0 128Q100 114 200 126T320 122V140H0Z", "#d9ac70") +
      camel(130, 122, 1.05) +
      camel(206, 118, 0.8, "#b57a48"),
    "dusk",
  ],
  ship: [
    (m) =>
      b(0, 78, 320, 62, 0, "#3b8aa8") +
      (m === "night" ? STARS + crescent(262, 34, 14) : sun(252, 40, 14)) +
      p("M112 92H212L198 116H126Z", WOOD) +
      b(158, 26, 4, 66, 1, DARK) +
      p("M164 30Q206 44 200 84H164Z", CREAM) +
      p("M156 40Q128 54 124 84H156Z", "#efdcb8") +
      p(
        "M0 108Q20 100 40 108T80 108T120 108T160 108T200 108T240 108T280 108T320 108V140H0Z",
        WATER,
      ) +
      p(
        "M0 122Q20 114 40 122T80 122T120 122T160 122T200 122T240 122T280 122T320 122V140H0Z",
        "#2f7f9d",
      ),
    "day",
  ],
  horse: [
    (m) =>
      outdoors(m) +
      at(
        158,
        122,
        p(
          "M-44 0L-38 -26Q-48 -44 -30 -52Q-4 -56 14 -52Q22 -70 34 -82L38 -92L43 -84Q58 -76 62 -62Q58 -54 50 -58L42 -58Q38 -42 32 -34Q30 -26 32 0H24L20 -24Q0 -20 -20 -26L-28 -18L-34 0Z",
          WOOD,
        ) +
          p("M14 -52Q18 -76 36 -88Q28 -66 26 -50Z", DARK) +
          p("M-34 -48Q-60 -48 -58 -14Q-48 -24 -40 -30Z", DARK) +
          p("M-16 -55Q-2 -60 10 -54L8 -40Q-4 -36 -16 -42Z", GREEN) +
          line("M-15 -44Q-4 -39 8 -43", GOLD, 2.5) +
          c(47, -71, 1.7, WHITE),
      ),
    "dawn",
  ],
  camp: [
    (m) =>
      outdoors(m) +
      tent(120, 124, 1.05, SAND) +
      tent(206, 122, 1, CREAM) +
      b(160, 34, 4, 90, 1, WOOD) +
      p("M164 36Q184 28 204 38V66Q184 56 164 64Z", GREEN) +
      c(182, 49, 6, GOLD),
    "dusk",
  ],
  sick: [
    (m) =>
      indoors(m) +
      b(94, 84, 124, 22, 5, WHITE) +
      b(88, 50, 7, 72, 2, WOOD) +
      b(218, 72, 7, 50, 2, WOOD) +
      b(92, 104, 128, 7, 2, WOOD) +
      b(98, 72, 34, 16, 7, CREAM) +
      p("M136 82Q178 68 218 82V104H136Z", LEAF) +
      line("M150 80V104M170 77V104M190 77V104", MINT, 2) +
      at(244, 110, b(-12, -28, 24, 28, 2, WOOD) + drop(0, -36, 0.6, CORAL)),
    "dawn",
  ],
  protection: [
    (m) => outdoors(m) + glow(160, 72, 62) + shield(160, 76, 1.35),
    "dusk",
  ],
  shadowy: [
    () =>
      b(0, 0, 320, 140, 0, "#201c33") +
      STARS +
      [
        [88, 104, 26],
        [118, 92, 22],
        [206, 92, 24],
        [238, 104, 26],
      ]
        .map(([x, y, r]) => c(x, y, r, "#38304f"))
        .join("") +
      line(
        "M86 70Q74 56 88 46Q98 38 88 26M236 72Q250 58 236 46Q226 38 238 24",
        "#4c4268",
        7,
      ) +
      glow(160, 80, 50, "#ffe9ae") +
      lantern(160, 62, 1.5) +
      b(0, 120, 320, 20, 0, "#15122a"),
    "night",
  ],
  rain: [
    (m) =>
      outdoors(m, false) +
      cloud(134, 42, 1.7, "#dfe9ec", 1) +
      cloud(206, 34, 1.2, "#c5d5da", 1) +
      line(
        "M126 66L120 80M146 68L140 84M166 66L160 80M186 66L180 82M206 62L200 76M136 88L131 100M158 90L153 102M178 90L173 102M198 86L193 98",
        WATER,
        3,
      ) +
      sprout(128, 126, 0.7) +
      sprout(160, 128, 0.85) +
      sprout(192, 126, 0.7),
    "day",
  ],
  wind: [
    (m) =>
      outdoors(m, false) +
      cloud(76, 32, 1.2, "#8ba0ac", 1) +
      cloud(218, 28, 1.3, "#8ba0ac", 1) +
      at(
        160,
        126,
        p("M-5 0Q-6 -24 6 -44H12Q4 -20 7 0Z", WOOD) +
          p(
            "M4 -40Q10 -70 58 -66Q84 -58 74 -44Q52 -26 22 -34Q8 -34 4 -40Z",
            GREEN,
          ) +
          p("M10 -46Q26 -64 62 -58Q46 -40 10 -46Z", LEAF),
      ) +
      line(
        "M78 66H128Q142 64 138 54Q132 46 126 54M92 82H142M70 98H116Q126 98 124 106",
        "#fff",
        3.5,
        fade(0.85),
      ) +
      p("M196 24L184 46H194L186 66L208 40H197L206 24Z", "#ffe59b"),
    "dusk",
  ],
  morning: [
    () =>
      outdoors("dawn", false) +
      sun(160, 86, 30) +
      rays(160, 86, 44, 60, 20, "#ffd98a", 3.5) +
      p("M0 108Q70 88 150 104T320 98V140H0Z", "#8fb79c") +
      p("M0 122Q90 110 180 120T320 116V140H0Z", "#5d9a7c") +
      bird(108, 46) +
      bird(128, 34, 0.8) +
      bird(218, 42, 0.9),
    "dawn",
  ],
  evening: [
    () =>
      outdoors("dusk", false) +
      sun(160, 94, 26, "#ffcf82") +
      p("M0 108Q70 92 150 106T320 100V140H0Z", "#5f5a78") +
      p("M0 122Q90 112 180 121T320 116V140H0Z", "#3f4f63") +
      mosque(160, 124, 0.5, "#e8d5c3") +
      star(104, 26) +
      star(206, 18) +
      star(228, 40, 1.1) +
      crescent(120, 30, 8),
    "dusk",
  ],
  sleep: [
    () =>
      indoors("night") +
      p("M132 60V28Q132 12 160 4Q188 12 188 28V60Z", "#6c8791") +
      p("M137 56V29Q137 17 160 10Q183 17 183 29V56Z", "#0f2740") +
      crescent(161, 34, 11) +
      star(147, 24, 1.1) +
      star(174, 46, 1.1) +
      b(96, 92, 128, 22, 5, CREAM) +
      b(92, 66, 7, 60, 2, WOOD) +
      b(222, 80, 7, 46, 2, WOOD) +
      b(102, 80, 36, 16, 7, WHITE) +
      p("M142 90Q184 78 222 90V114H142Z", WATER) +
      line("M150 100Q184 90 218 100", PALE, 2),
    "night",
  ],
  dream: [
    () =>
      b(0, 0, 320, 140, 0, "#28315c") +
      STARS +
      glow(160, 58, 58, "#ffe9ae") +
      crescent(160, 56, 32) +
      cloud(110, 100, 1.5, "#8f9bd0", 1) +
      cloud(186, 104, 1.4, "#a9b3df", 1) +
      cloud(140, 112, 1.7, "#c5cdec", 1),
    "night",
  ],
  clothes: [
    (m) =>
      indoors(m) +
      line("M160 26Q160 16 167 16Q174 17 172 24", SLATE, 3) +
      line("M124 42L160 27L196 42", SLATE, 4) +
      p(
        "M140 38Q160 50 180 38L208 62L198 78L184 66L190 124H130L136 66L122 78L112 62Z",
        WHITE,
      ) +
      p("M180 38L208 62L198 78L184 66L190 124H172Z", "#e8e4d8") +
      line("M160 47V74", GOLD, 2) +
      line("M150 42Q160 50 170 42", GOLD, 2.5),
    "day",
  ],
  perfume: [
    (m) =>
      indoors(m) +
      glow(160, 60, 54) +
      at(
        160,
        112,
        p(
          "M-24 -44Q-30 -44 -30 -36V-8Q-30 0 -22 0H22Q30 0 30 -8V-36Q30 -44 24 -44Z",
          ROSE,
        ) +
          p(
            "M-26 -22H26V-8Q26 -4 21 -4H-21Q-26 -4 -26 -8Z",
            CORAL,
            fade(0.75),
          ) +
          b(-8, -56, 16, 13, 2, GOLD) +
          c(0, -64, 9, "#f4cf7d") +
          line("M-20 -36V-12", "#fff", 3, fade(0.6)),
      ) +
      line(
        "M190 44Q202 36 196 26M206 52Q220 46 218 34M130 44Q118 36 124 26",
        GOLD,
        3,
        fade(0.8),
      ),
    "dusk",
  ],
  grooming: [
    (m) =>
      indoors(m) +
      b(100, 40, 96, 16, 5, WOOD) +
      Array.from({ length: 12 }, (_, i) =>
        b(103 + i * 7.7, 54, 4, 28, 1.5, "#a8714a"),
      ).join("") +
      at(
        178,
        98,
        `<circle cx="-26" cy="10" r="8" fill="none" stroke="${CORAL}" stroke-width="5"/><circle cx="-26" cy="-10" r="8" fill="none" stroke="${CORAL}" stroke-width="5"/>` +
          p("M-20 6L36 -14Q42 -14 38 -9L-16 11Z", STONE) +
          p("M-20 -6L36 14Q42 14 38 9L-16 -11Z", SLATE) +
          c(2, 0, 2.5, GOLD),
      ),
    "day",
  ],
  sheep: [
    (m) => outdoors(m) + sheep(132, 118, 1.25) + sheep(202, 118, 0.9),
    "day",
  ],
  well: [
    (m) =>
      outdoors(m) +
      b(118, 46, 6, 54, 1, WOOD) +
      b(196, 46, 6, 54, 1, WOOD) +
      p("M106 50L160 24L214 50Z", CORAL) +
      b(116, 54, 88, 6, 3, DARK) +
      line("M160 58V78", SAND, 2) +
      p("M149 78H171L167 94H153Z", GOLD) +
      p("M112 98H208V126H112Z", STONE) +
      e(160, 98, 48, 8, SLATE) +
      line(
        "M112 112H208M136 98V112M172 98V112M154 112V126M190 112V126M124 112V126",
        "#98a3a1",
        2,
      ),
    "day",
  ],
  birds: [
    (m) =>
      outdoors(m) +
      at(
        148,
        62,
        p(
          "M0 0Q-30 -30 -62 -14Q-34 -4 -22 10Q0 30 26 8L42 2L26 -4Q12 -16 0 0Z",
          WHITE,
        ) +
          p("M-16 2Q-14 -36 24 -46Q20 -16 8 4Z", "#d7e4e6") +
          c(20, 0, 2, INK) +
          p("M38 0L50 3L38 6Z", GOLD),
      ) +
      bird(224, 38, 1.1) +
      bird(244, 54, 0.9) +
      bird(212, 62, 0.8),
    "dawn",
  ],
  bee: [
    (m) =>
      outdoors(m, false) +
      [
        [176, 82],
        [205, 82],
        [190.5, 57],
        [219.5, 57],
        [161.5, 107],
        [190.5, 107],
        [219.5, 107],
      ]
        .map(([x, y]) =>
          at(
            x,
            y,
            p("M0 -16L14 -8V8L0 16L-14 8V-8Z", GOLD) +
              p("M0 -11L9.6 -5.5V5.5L0 11L-9.6 5.5V-5.5Z", "#f7d98d"),
          ),
        )
        .join("") +
      at(
        124,
        62,
        e(-4, -14, 9, 14, "#fff", ` opacity=".8" transform="rotate(-24)"`) +
          e(10, -14, 8, 13, "#fff", ` opacity=".8" transform="rotate(16)"`) +
          e(0, 2, 22, 14, GOLD) +
          p(
            "M-8 -11Q-12 2 -8 15L-2 16Q-6 2 -2 -12ZM6 -11Q2 2 6 15L12 13Q9 2 12 -9Z",
            INK,
          ) +
          c(20, 0, 7, INK) +
          line("M24 -5Q30 -12 34 -10", INK, 2),
      ),
    "day",
  ],
  palm: [
    (m) =>
      outdoors(m) +
      e(160, 126, 62, 6, WATER) +
      palm(142, 126, 1.25) +
      palm(196, 124, 0.85),
    "day",
  ],
  sprout: [
    (m) => outdoors(m) + e(160, 122, 46, 9, DARK) + sprout(160, 120, 2),
    "dawn",
  ],
  // Remembrance
  dhikr: [(m) => indoors(m) + glow(160, 66, 62) + beads(160, 66, 1.35), "dawn"],
  dua: [
    (m) =>
      outdoors(m, false) +
      (m === "night" ? STARS : "") +
      glow(160, 44, 66) +
      rays(160, 34, 14, 26, 12, "#ffe3a0", 3) +
      c(160, 34, 7, LIGHT) +
      palms(160, 94, 1.12),
    "dusk",
  ],
  forgiveness: [
    (m) =>
      outdoors(m, false) +
      glow(160, 58, 72) +
      doorway(160, 106, 0.8) +
      palms(160, 116, 0.62),
    "dawn",
  ],
  record: [
    (m) =>
      indoors(m) +
      scroll(160, 68, 1.25, false) +
      [44, 62, 80]
        .map(
          (y) =>
            line(`M138 ${y}L143 ${y + 5}L152 ${y - 5}`, LEAF, 4) +
            line(`M160 ${y}H184`, "#a58f6a", 3),
        )
        .join("") +
      "",
    "day",
  ],
  leader: [
    (m) =>
      outdoors(m) +
      b(104, 66, 112, 58, 1, SAND) +
      [104, 120, 136, 152, 168, 184, 200]
        .map((x) => b(x, 58, 10, 10, 1, SAND))
        .join("") +
      b(92, 46, 26, 78, 1, CLAY) +
      b(202, 46, 26, 78, 1, CLAY) +
      [90, 100, 110, 200, 210, 220]
        .map((x) => b(x, 39, 8, 9, 1, CLAY))
        .join("") +
      p("M146 124V98Q146 86 160 80Q174 86 174 98V124Z", DARK) +
      p("M100 66V60Q105 54 110 60V66ZM210 66V60Q215 54 220 60V66Z", DARK) +
      line("M160 58V24", WOOD, 3) +
      p("M161 25Q174 19 188 27V43Q174 36 161 42Z", GREEN),
    "day",
  ],
  calendar: [
    (m) =>
      indoors(m) +
      b(114, 28, 92, 82, 8, WHITE) +
      p("M114 48V36Q114 28 122 28H198Q206 28 206 36V48Z", GREEN) +
      line("M134 22V34M186 22V34", SLATE, 5) +
      [0, 1, 2]
        .map((r) =>
          [0, 1, 2, 3, 4]
            .map((col) =>
              c(
                128 + col * 16,
                62 + r * 17,
                5,
                r === 1 && col > 0 && col < 4 ? CORAL : "#dcd8c9",
              ),
            )
            .join(""),
        )
        .join(""),
    "day",
  ],
  drum: [
    (m) =>
      indoors(m) +
      at(
        160,
        92,
        p("M-36 -26V14Q0 30 36 14V-26Z", CORAL) +
          e(0, -26, 36, 11, CREAM) +
          line("M-36 -20L-18 22L0 -14L18 22L36 -20", GOLD, 2.5),
      ),
    "dusk",
  ],
};
export type SceneName = keyof typeof SCENES;

let made = 0;
/** One picture as inline SVG. It is decoration: the text says it all. */
export function picture(name: string, mood?: Mood): string {
  const [scene, usual] = SCENES[name] ?? SCENES.light;
  const time = mood ?? usual;
  const [top, bottom] = SKIES[time];
  const id = `sky${++made}`;
  return `<svg class="picture" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="320" height="140" fill="url(#${id})"/>${scene(time)}</svg>`;
}
