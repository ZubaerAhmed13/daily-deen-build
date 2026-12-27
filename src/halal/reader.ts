/**
 * Reads printed words in a picture. PaddleOCR networks find the lines and read
 * them: a small one reads them all, a careful one looks again at those the
 * small one was not sure of. This file does the plain geometry around them, so
 * it needs neither a page nor a canvas.
 */
export interface Picture {
  data: Uint8ClampedArray | Uint8Array;
  width: number;
  height: number;
}
/** Runs one network on a 1×3×height×width block. */
export type Net = (
  input: Float32Array,
  height: number,
  width: number,
) => Promise<{ data: Float32Array; dims: readonly number[] }>;

export interface Word {
  text: string;
  /** How sure the reader is, from 0 to 1. */
  sure: number;
}
/** One line of print, straightened, as numbers for a network. */
export interface Strip {
  data: Float32Array<ArrayBuffer>;
  width: number;
}
/** Reads lines, in the order they are given; `done` after each of them. */
export type Spell = (strips: Strip[], done?: () => void) => Promise<Word[]>;
export interface Nets {
  find: Net;
  quick: Spell;
  careful: Spell;
  /** Networks for other scripts, asked when the letters make no sense. */
  foreign?: () => Promise<Spell[]>;
}
/** A turned rectangle; `angle` is the way its words run, in radians. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  angle: number;
  /** How far the middle of the line leaves the straight, along −1 to 1. */
  bend?: number[];
}

type Point = [number, number];
const LONG = 1088;
export const HEIGHT = 48;
/**
 * Looks for lines in two halves at once. Both see a band around the cut, so a
 * line there is whole in each of them; the map is put together at the cut.
 */
export const halved =
  (upper: Net, lower: Net): Net =>
  async (data, height, width) => {
    const cut = Math.round(height / 64) * 32;
    const [end, start] = [cut + 32, cut - 32];
    if (height < 512) return upper(data, height, width);
    const plane = height * width;
    const part = (from: number, to: number) => {
      const size = (to - from) * width;
      const out = new Float32Array(size * 3);
      for (let c = 0; c < 3; c++) {
        const at = c * plane + from * width;
        out.set(data.subarray(at, at + size), c * size);
      }
      return out;
    };
    // The lower half goes first: it is read elsewhere, while this one waits.
    const below = lower(part(start, height), height - start, width);
    const above = await upper(part(0, end), end, width);
    const map = new Float32Array(plane);
    map.set(above.data.subarray(0, cut * width));
    map.set((await below).data.subarray((cut - start) * width), cut * width);
    return { data: map, dims: [1, 1, height, width] };
  };

/** Below this the careful network looks at a line again … */
const CERTAIN = 0.95;
/** Below this for the clearest lines, they may be in another script. */
const FOREIGN = 0.9;
/** … as long as those lines together are no longer than this. */
const AGAIN = 6000;

/** Half the size by averaging, so that small steps do not skip any ink. */
function half({ data, width, height }: Picture): Picture {
  const w = Math.max(1, width >> 1);
  const h = Math.max(1, height >> 1);
  const out = new Uint8ClampedArray(w * h * 4);
  const right = width > 1 ? 4 : 0;
  const below = height > 1 ? width * 4 : 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const from = (y * 2 * width + x * 2) * 4;
      const to = (y * w + x) * 4;
      for (let c = 0; c < 3; c++)
        out[to + c] =
          (data[from + c] +
            data[from + right + c] +
            data[from + below + c] +
            data[from + right + below + c] +
            2) >>
          2;
    }
  return { data: out, width: w, height: h };
}
/** The picture turned back by a quarter (1) or three quarters (3). */
function upright({ data, width, height }: Picture, turn: number): Picture {
  const from = new Uint32Array(new Uint8ClampedArray(data).buffer);
  const out = new Uint32Array(from.length);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const [u, v] = turn === 1 ? [y, width - 1 - x] : [height - 1 - y, x];
      out[v * height + u] = from[y * width + x];
    }
  return {
    data: new Uint8ClampedArray(out.buffer),
    width: height,
    height: width,
  };
}
const smaller = (picture: Picture): Picture[] => {
  const all = [picture];
  while (Math.min(all.at(-1)!.width, all.at(-1)!.height) > 64)
    all.push(half(all.at(-1)!));
  return all;
};

/**
 * A patch of the picture as numbers for a network. `at` tells where in the
 * picture each point of the patch lies; colours come as blue, green, red.
 */
function patch(
  sizes: Picture[],
  width: number,
  height: number,
  step: number,
  at: (x: number, y: number) => Point,
  shift: readonly number[],
  spread: readonly number[],
): Float32Array<ArrayBuffer> {
  let level = 0;
  while (level < sizes.length - 1 && step / 2 ** level >= 2) level++;
  const { data, width: W, height: H } = sizes[level];
  const scale = 2 ** level;
  const plane = width * height;
  const out = new Float32Array(plane * 3);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const [px, py] = at(x + 0.5, y + 0.5);
      const u = Math.min(W - 1, Math.max(0, px / scale - 0.5));
      const v = Math.min(H - 1, Math.max(0, py / scale - 0.5));
      const u0 = u | 0;
      const v0 = v | 0;
      const fu = u - u0;
      const fv = v - v0;
      const a = (v0 * W + u0) * 4;
      const b = u0 < W - 1 ? a + 4 : a;
      const down = v0 < H - 1 ? W * 4 : 0;
      for (let c = 0; c < 3; c++) {
        const s = 2 - c;
        const value =
          (data[a + s] * (1 - fu) + data[b + s] * fu) * (1 - fv) +
          (data[a + down + s] * (1 - fu) + data[b + down + s] * fu) * fv;
        out[c * plane + y * width + x] = (value / 255 - shift[c]) / spread[c];
      }
    }
  return out;
}

const cross = (o: Point, a: Point, b: Point) =>
  (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
/** The outline around points that come sorted by x, then y. */
function hull(points: Point[]): Point[] {
  const chain = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length > 1 && cross(out.at(-2)!, out.at(-1)!, p) <= 0)
        out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...chain(points), ...chain(points.slice().reverse())];
}
/** The smallest turned rectangle around an outline. */
export function around(points: Point[]): Box {
  const edge = hull(
    points.slice().sort(([ax, ay], [bx, by]) => ax - bx || ay - by),
  );
  let best: Box | null = null;
  for (let i = 0; i < edge.length; i++) {
    const [ax, ay] = edge[i];
    const [bx, by] = edge[(i + 1) % edge.length];
    let angle = Math.atan2(by - ay, bx - ax);
    // Between −45° and 45°, so that width stays width.
    while (angle > Math.PI / 4) angle -= Math.PI / 2;
    while (angle <= -Math.PI / 4) angle += Math.PI / 2;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    let [l, r, t, b] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const [x, y] of edge) {
      const u = x * c + y * s;
      const v = y * c - x * s;
      l = Math.min(l, u);
      r = Math.max(r, u);
      t = Math.min(t, v);
      b = Math.max(b, v);
    }
    const [w, h] = [r - l, b - t];
    if (best && w * h >= best.w * best.h) continue;
    const [u, v] = [(l + r) / 2, (t + b) / 2];
    best = { x: u * c - v * s, y: u * s + v * c, w, h, angle };
  }
  const [x, y] = points[0];
  return best ?? { x, y, w: 0, h: 0, angle: 0 };
}

/** The curve (1, t, t², t³) that lies closest to some points. */
export function curve(points: Point[], degree: number): number[] {
  const n = degree + 1;
  const rows = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (const [t, v] of points)
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) rows[i][j] += t ** (i + j);
      rows[i][n] += v * t ** i;
    }
  for (let i = 0; i < n; i++) {
    let top = i;
    for (let j = i + 1; j < n; j++)
      if (Math.abs(rows[j][i]) > Math.abs(rows[top][i])) top = j;
    [rows[i], rows[top]] = [rows[top], rows[i]];
    if (Math.abs(rows[i][i]) < 1e-9) return [0];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const by = rows[j][i] / rows[i][i];
      for (let k = i; k <= n; k++) rows[j][k] -= by * rows[i][k];
    }
  }
  return rows.map((row, i) => row[n] / row[i]);
}
const along = (bend: number[] | undefined, t: number) =>
  bend ? bend.reduceRight((sum, one) => sum * t + one, 0) : 0;

/** Straightens a box whose words run along a bent packet. */
function follow(box: Box, spots: number[], width: number): Box {
  if (box.w < box.h * 1.5) return box;
  const [c, s] = [Math.cos(box.angle), Math.sin(box.angle)];
  const bins = Math.max(4, Math.min(64, Math.round(box.w / 4)));
  const edges = Array.from({ length: bins }, () => [Infinity, -Infinity]);
  for (const at of spots) {
    const x = (at % width) + 0.5 - box.x;
    const y = Math.floor(at / width) + 0.5 - box.y;
    const bin = Math.floor(((x * c + y * s) / box.w + 0.5) * bins);
    const edge = edges[Math.min(bins - 1, Math.max(0, bin))];
    const v = y * c - x * s;
    if (v < edge[0]) edge[0] = v;
    if (v > edge[1]) edge[1] = v;
  }
  const middle: Point[] = [];
  const tall: number[] = [];
  edges.forEach(([top, bottom], i) => {
    if (top > bottom || !i || i === bins - 1) return;
    middle.push([((i + 0.5) / bins) * 2 - 1, (top + bottom) / 2]);
    tall.push(bottom - top + 1);
  });
  if (middle.length < 4) return box;
  tall.sort((a, b) => a - b);
  const bend = curve(middle, box.w > box.h * 6 && middle.length > 8 ? 3 : 1);
  return { ...box, h: Math.min(box.h, tall[tall.length >> 1]), bend };
}

/** Words as boxes, from the map of how likely each spot belongs to one. */
export function boxes(
  map: ArrayLike<number>,
  width: number,
  height: number,
): Box[] {
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  const found: Box[] = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || map[start] <= 0.3) continue;
    let count = 0;
    let sum = 0;
    const spots: number[] = [];
    const rows = new Map<number, [number, number]>();
    seen[start] = 1;
    stack.push(start);
    while (stack.length) {
      const at = stack.pop()!;
      const x = at % width;
      const y = (at - x) / width;
      count++;
      sum += map[at];
      spots.push(at);
      const row = rows.get(y);
      if (!row) rows.set(y, [x, x]);
      else if (x < row[0]) row[0] = x;
      else if (x > row[1]) row[1] = x;
      for (let dy = -1; dy < 2; dy++)
        for (let dx = -1; dx < 2; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const next = ny * width + nx;
          if (seen[next] || map[next] <= 0.3) continue;
          seen[next] = 1;
          stack.push(next);
        }
    }
    if (count < 12 || sum / count < 0.5) continue;
    const points: Point[] = [];
    for (const [y, [l, r]] of rows)
      points.push([l, y], [r + 1, y], [l, y + 1], [r + 1, y + 1]);
    const box = follow(around(points), spots, width);
    if (Math.min(box.w, box.h) < 3) continue;
    // The network marks the core of a word; this gives the edges back.
    const more = (box.w * box.h * 1.6) / (2 * (box.w + box.h));
    found.push({ ...box, w: box.w + 2 * more, h: box.h + 2 * more });
  }
  return found;
}

/**
 * Puts words in reading order: words into lines along their own slant, lines
 * into blocks, so that two columns do not run into each other.
 */
export function inOrder<T extends Box>(words: T[]): T[][] {
  const wide = words
    .filter(({ w, h }) => w > h * 2)
    .map(({ angle }) => angle)
    .sort((a, b) => a - b);
  const slant = wide[wide.length >> 1] ?? 0;
  const lean = ({ w, h, angle }: Box) => (w > h * 2 ? angle : slant);
  const next = new Map<T, T>();
  const taken = new Set<T>();
  const pairs: { from: T; to: T; far: number }[] = [];
  for (const from of words)
    for (const to of words) {
      if (from === to) continue;
      const angle = (lean(from) + lean(to)) / 2;
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const [dx, dy] = [to.x - from.x, to.y - from.y];
      const forth = dx * c + dy * s;
      const off = Math.abs(dy * c - dx * s);
      const tall = Math.min(from.h, to.h);
      const gap = forth - (from.w + to.w) / 2;
      if (forth <= 0 || off > tall * 0.45 || gap > tall * 2.5) continue;
      if (gap < -tall || Math.max(from.h, to.h) > tall * 2.2) continue;
      pairs.push({ from, to, far: Math.max(0, gap) + off * 2 });
    }
  pairs.sort((a, b) => a.far - b.far);
  for (const { from, to } of pairs)
    if (!next.has(from) && !taken.has(to)) {
      next.set(from, to);
      taken.add(to);
    }
  const lines = words
    .filter((word) => !taken.has(word))
    .map((word) => {
      const line = [word];
      for (let at = next.get(word); at; at = next.get(at)) line.push(at);
      return line;
    });
  const [c, s] = [Math.cos(slant), Math.sin(slant)];
  const spans = lines.map((line) => {
    const u = line.map(({ x, y }) => x * c + y * s);
    return {
      line,
      l: Math.min(...line.map((word, i) => u[i] - word.w / 2)),
      r: Math.max(...line.map((word, i) => u[i] + word.w / 2)),
      y: line.reduce((sum, { x, y }) => sum + y * c - x * s, 0) / line.length,
      h: line.reduce((sum, { h }) => sum + h, 0) / line.length,
      block: -1,
    };
  });
  spans.sort((a, b) => a.y - b.y);
  // A line joins the block of the nearest line above that it lies under.
  const tops: { y: number; l: number }[] = [];
  spans.forEach((span, i) => {
    for (let j = i - 1; j >= 0; j--) {
      const above = spans[j];
      if (span.y - above.y > Math.max(span.h, above.h) * 2.2) continue;
      const shared = Math.min(span.r, above.r) - Math.max(span.l, above.l);
      if (shared > Math.min(span.r - span.l, above.r - above.l) * 0.3) {
        span.block = above.block;
        break;
      }
    }
    if (span.block < 0) span.block = tops.push({ y: span.y, l: span.l }) - 1;
  });
  spans.sort((a, b) => a.block - b.block || a.y - b.y);
  return spans.map(({ line }) => line);
}

/** The letters a network saw, with repeated and empty steps left out. */
export function spell(
  data: Float32Array,
  steps: number,
  kinds: number,
  letters: string[],
): Word {
  let text = "";
  let sum = 0;
  let count = 0;
  let last = 0;
  for (let t = 0; t < steps; t++) {
    let best = 0;
    for (let k = 1; k < kinds; k++)
      if (data[t * kinds + k] > data[t * kinds + best]) best = k;
    if (best && best !== last) {
      text += letters[best - 1] ?? " ";
      sum += data[t * kinds + best];
      count++;
    }
    last = best;
  }
  return { text: text.trim(), sure: count ? sum / count : 0 };
}

export async function read(
  picture: Picture,
  nets: Nets,
  progress: (done: number) => void = () => {},
  turned = false,
): Promise<{ lines: Word[][] }> {
  const sizes = smaller(picture);
  const scale = Math.min(1, LONG / Math.max(picture.width, picture.height));
  const fit = (side: number) =>
    Math.max(32, Math.round((side * scale) / 32) * 32);
  const [w, h] = [fit(picture.width), fit(picture.height)];
  const [sx, sy] = [picture.width / w, picture.height / h];
  const { data } = await nets.find(
    patch(
      sizes,
      w,
      h,
      Math.max(sx, sy),
      (x, y) => [x * sx, y * sy],
      [0.485, 0.456, 0.406],
      [0.229, 0.224, 0.225],
    ),
    h,
    w,
  );
  progress(0.4);
  const all: Box[] = boxes(data, w, h).map((box) => ({
    ...box,
    x: box.x * sx,
    y: box.y * sy,
    w: box.w * sx,
    h: box.h * sy,
    bend: box.bend?.map((one) => one * sy),
  }));

  /** Cuts out one box; with `part` only a piece from its middle, to try it. */
  const strip = (box: Box, turn: number, part = false): Strip => {
    const side = turn % 2 === 1;
    const [long, bh] = side ? [box.h, box.w] : [box.w, box.h];
    const bw = part ? Math.min(long, bh * 7) : long;
    const angle = box.angle + (turn * Math.PI) / 2;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const flip = turn === 2 ? -1 : 1;
    const step = bh / HEIGHT;
    const width = Math.min(3200, Math.max(24, Math.ceil(bw / step)));
    const across = bw / width;
    const data = patch(
      sizes,
      width,
      HEIGHT,
      step,
      (x, y) => {
        const u = x * across - bw / 2;
        const v =
          y * step -
          bh / 2 +
          // Only words read along the box itself can follow its bend.
          (side ? 0 : flip * along(box.bend, (flip * 2 * u) / box.w));
        return [box.x + u * c - v * s, box.y + u * s + v * c];
      },
      [0.5, 0.5, 0.5],
      [0.5, 0.5, 0.5],
    );
    return { data, width };
  };
  const readAll = (turn: number, spell = nets.quick) => {
    let count = 0;
    return spell(
      all.map((box) => strip(box, turn)),
      () => progress(0.4 + (0.5 * ++count) / all.length),
    );
  };

  // A packet held sideways or upside down is read the right way round. Most
  // are held well, so everything is read upright first and only then doubted.
  const area = (list: Box[]) => list.reduce((sum, { w, h }) => sum + w * h, 0);
  const tall = area(all.filter(({ w, h }) => h > w * 1.5));
  const flat = area(all.filter(({ w, h }) => w > h * 1.5));
  const sample = all
    .map((box, i) => ({ box, i }))
    .sort((a, b) => b.box.w * b.box.h - a.box.w * a.box.h)
    .slice(0, 5);
  const standing = tall <= flat || turned;
  // A speck on its own says less than a line.
  const weights = sample.map(({ box: { w, h } }) =>
    Math.min(7, Math.max(w, h) / Math.min(w, h)),
  );
  const mean = (words: Word[]) =>
    words.reduce((sum, { sure }, i) => sum + sure * weights[i], 0) /
    weights.reduce((sum, one) => sum + one, 0);
  let first: Word[] | null = null;
  let turn = 0;
  let best = 0;
  for (const way of sample.length ? (standing ? [0, 2] : [1, 3, 0]) : []) {
    let tried: Word[];
    if (!way && standing) {
      first = await readAll(0);
      tried = sample.map(({ i }) => first![i]);
    } else
      tried = await nets.quick(sample.map(({ box }) => strip(box, way, true)));
    const sure = mean(tried);
    if (sure > best) [turn, best] = [way, sure];
    if (best > 0.85) break;
  }
  // Another script: whoever is surest of a few lines reads them all.
  let other: Spell | null = null;
  // Signs it does not know may also leave nearly nothing: Latin print has
  // about two letters to a square of its height.
  const letters = (first ?? []).reduce(
    (sum, { text }) => sum + (text.match(/[\p{L}\d]/gu)?.length ?? 0),
    0,
  );
  const squares = all.reduce((sum, { w, h }) => sum + w / h, 0);
  const strange = best < FOREIGN || (first && letters < squares * 0.6);
  if (strange && sample.length && nets.foreign) {
    const ways = standing ? [0, 2] : [1, 3, 0];
    const least = letters < squares * 0.6 ? 0 : best;
    for (const spell of await nets.foreign().catch(() => []))
      for (const way of ways) {
        const tried = await spell(
          sample.map(({ box }) => strip(box, way, true)),
        );
        const sure = mean(tried);
        const known = tried.some(({ text }) => /\p{L}{2}/u.test(text));
        if (known && sure > Math.max(0.85, other ? best : least + 0.04))
          [other, turn, best] = [spell, way, sure];
        if (sure > 0.93) break;
      }
  }
  // Lying on its side it is turned first, so that bent lines can be followed.
  if (turn % 2) return read(upright(picture, turn), nets, progress, true);
  const words =
    other || turn || !first ? await readAll(turn, other ?? nets.quick) : first;

  // The lines it was not sure of, longest first: most of a list is there.
  let room = AGAIN;
  const again = words
    .map((word, i) => ({ word, i, wide: (all[i].w / all[i].h) * HEIGHT }))
    .filter(({ word }) => word.sure < CERTAIN && word.text.length > 2)
    .sort((a, b) => b.word.text.length - a.word.text.length)
    .filter(({ wide }) => (room -= wide) > 0);
  if (again.length && !other) {
    progress(0.9);
    const better = await nets.careful(
      again.map(({ i }) => strip(all[i], turn)),
    );
    again.forEach(({ i, word }, at) => {
      if (better[at].sure > word.sure - 0.05) words[i] = better[at];
    });
  }
  progress(1);
  const way = turn ? -1 : 1;
  const placed = all
    .map((box, i) => ({
      ...box,
      x: box.x * way,
      y: box.y * way,
      word: words[i],
    }))
    .filter(({ word }) => word.text && word.sure >= 0.3);
  return { lines: inOrder(placed).map((line) => line.map(({ word }) => word)) };
}
