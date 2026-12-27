import * as ort from "onnxruntime-web/wasm";
import { HEIGHT, halved, read, spell } from "./reader.ts";
import type { Net, Nets, Picture, Spell, Strip, Word } from "./reader.ts";

/** Beside the page, so nothing is asked of another server. */
export type Ask =
  | { base: string; helper?: "finds" | "reads"; east?: boolean }
  | { id: number; picture: Picture }
  | { job: number; work: Work };
type Work = Strip[] | { data: Float32Array; height: number; width: number };
type Done = Word[] | { data: Float32Array; dims: readonly number[] };
export type Tell =
  | { loading: number }
  | { ready: true }
  | { failed: string }
  | { id: number; progress: number }
  | { id: number; lines: { text: string; sure: number }[][] }
  | { id: number; failed: string }
  | { job: number; done?: Done };

const tell = (message: Tell) => postMessage(message);
const STORE = "daily-deen-reader-pp5";
/** Kept on the phone after the first time, so that it also works offline. */
async function file(url: string, came: (bytes: number) => void = () => {}) {
  const store = await caches.open(STORE).catch(() => null);
  const kept = await store?.match(url).catch(() => undefined);
  if (kept) return new Uint8Array(await kept.arrayBuffer());
  const response = await fetch(url);
  if (!response.ok || !response.body) throw Error("Reader file missing");
  const parts: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  const stream = response.body.getReader();
  for (;;) {
    const { done, value } = await stream.read();
    if (done) break;
    parts.push(value);
    size += value.length;
    came(value.length);
  }
  const whole = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    whole.set(part, at);
    at += part.length;
  }
  await store?.put(url, new Response(whole)).catch(() => {});
  return whole;
}

const net = async (model: Uint8Array): Promise<Net> => {
  const session = await ort.InferenceSession.create(model);
  const [input] = session.inputNames;
  const [output] = session.outputNames;
  return async (data, height, width) => {
    const block = new ort.Tensor("float32", data, [1, 3, height, width]);
    const result = (await session.run({ [input]: block }))[output];
    return { data: result.data as Float32Array, dims: result.dims };
  };
};
const speller = async (
  model: Uint8Array,
  letters: Uint8Array,
): Promise<Spell> => {
  const run = await net(model);
  const list = new TextDecoder().decode(letters).trimEnd().split("\n");
  return async (strips, done) => {
    const words: Word[] = [];
    for (const { data, width } of strips) {
      const { data: seen, dims } = await run(data, HEIGHT, width);
      words.push(spell(seen, dims[1], dims[2], list));
      done?.();
    }
    return words;
  };
};
const blank = (height: number, width: number) =>
  new Float32Array(3 * height * width);
/** The first run of a network is several times slower; it is done here. */
const warm = (run: Spell) =>
  run([
    { data: blank(HEIGHT, 320), width: 320 },
    { data: blank(HEIGHT, 960), width: 960 },
  ]);

/**
 * More hands, each on a processor of its own. Threads would need headers that
 * the Android app's browser does not know.
 */
interface Helper {
  finds: boolean;
  give(work: Work): Promise<Done>;
}
const helpers: Helper[] = [];
function hire(base: string) {
  const { hardwareConcurrency: cores = 2, deviceMemory: memory = 4 } =
    navigator as Navigator & { deviceMemory?: number };
  const count = memory < 3 || cores < 3 ? 0 : cores < 6 ? 1 : 2;
  for (let i = 0; i < count; i++) {
    const worker = new Worker(self.location.href, { type: "module" });
    const waiting = new Map<
      number,
      { resolve(done: Done): void; reject(error: Error): void }
    >();
    let job = 0;
    const helper: Helper = {
      finds: !i,
      give: (work) =>
        new Promise((resolve, reject) => {
          waiting.set(++job, { resolve, reject });
          worker.postMessage({ job, work } satisfies Ask);
        }),
    };
    const leave = () => {
      worker.terminate();
      if (helpers.includes(helper)) helpers.splice(helpers.indexOf(helper), 1);
      for (const one of waiting.values()) one.reject(Error("Helper left"));
      waiting.clear();
    };
    worker.onerror = leave;
    worker.onmessage = ({ data }: MessageEvent<Tell>) => {
      if ("ready" in data) helpers.push(helper);
      else if ("failed" in data) leave();
      else if ("job" in data) {
        const one = waiting.get(data.job);
        waiting.delete(data.job);
        if (data.done) one?.resolve(data.done);
        else one?.reject(Error("Helper failed"));
      }
    };
    worker.postMessage({
      base,
      helper: i ? "reads" : "finds",
    } satisfies Ask);
  }
}
/** Two halves at once, where a helper can take the other half. */
const both = (own: Net): Net =>
  halved(own, async (data, height, width) => {
    const helper = helpers.find(({ finds }) => finds);
    try {
      if (helper)
        return (await helper.give({ data, height, width })) as Awaited<
          ReturnType<Net>
        >;
    } catch {
      // Then it is done here.
    }
    return own(data, height, width);
  });
/** Shares the lines out, the longest first, to whoever has least to read. */
const together =
  (own: Spell): Spell =>
  async (strips, done) => {
    const helping = helpers.slice();
    if (!helping.length || strips.length < 2) return own(strips, done);
    const shares = [own, ...helping].map(() => ({
      wide: 0,
      list: [] as number[],
    }));
    for (const i of strips
      .map((_, i) => i)
      .sort((a, b) => strips[b].width - strips[a].width)) {
      const share = shares.reduce((a, b) => (b.wide < a.wide ? b : a));
      share.list.push(i);
      share.wide += strips[i].width + 60;
    }
    const words: Word[] = [];
    await Promise.all(
      // The helpers get theirs first: reading here holds everything else up.
      [...shares.entries()].reverse().map(async ([hand, { list }]) => {
        const part = list.map((i) => strips[i]);
        const seen = await (hand
          ? helping[hand - 1]
              .give(part)
              .then((done) => done as Word[])
              .catch(() => own(part))
          : own(part, done));
        list.forEach((i, at) => (words[i] = seen[at]));
        if (hand) list.forEach(() => done?.());
      }),
    );
    return words;
  };

/** What the first photo needs; the careful network may come a little later. */
const NEEDED = 22_040_000;
async function load(
  base: string,
  helper?: "finds" | "reads",
  east = false,
): Promise<Nets> {
  let came = 0;
  const get = (name: string) =>
    file(base + name, (bytes) => {
      came += bytes;
      if (!helper) tell({ loading: Math.min(1, came / NEEDED) });
    });
  const [wasm, letters, quick, find] = await Promise.all([
    get("ort-wasm-simd-threaded.wasm"),
    get("quick.txt"),
    get("quick.onnx"),
    helper === "reads" ? null : get("find.onnx"),
  ]);
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmBinary = wasm.buffer;
  ort.env.wasm.wasmPaths = { mjs: base + "ort-wasm-simd-threaded.mjs" };
  const own = await speller(quick, letters);
  await warm(own);
  const nobody = () => Promise.reject(Error("Not for a helper"));
  if (!find) return { find: nobody, quick: own, careful: nobody };
  if (!helper) hire(base);
  const finder = await net(find);
  await finder(blank(544, 1088), 544, 1088);
  if (helper) return { find: finder, quick: own, careful: nobody };
  let careful: Promise<Spell> | null = null;
  const fetchCareful = () =>
    (careful ??= Promise.all([
      file(base + "spell.onnx"),
      file(base + "letters.txt"),
    ])
      .then(([model, letters]) => speller(model, letters))
      .catch((error: unknown) => {
        careful = null;
        throw error;
      }));
  // Chinese and Japanese, then Korean: fetched when such a packet is met, or
  // at once where they are sold.
  let foreign: Promise<Spell[]> | null = null;
  const fetchForeign = () =>
    (foreign ??= Promise.all(
      ["eastern", "korean"].map(async (name) => {
        const [model, letters] = await Promise.all([
          file(`${base}${name}.onnx`),
          file(`${base}${name}.txt`),
        ]);
        return speller(model, letters);
      }),
    ).catch((error: unknown) => {
      foreign = null;
      throw error;
    }));
  setTimeout(() => {
    void fetchCareful().catch(() => {});
    if (east) void fetchForeign().catch(() => {});
  });
  return {
    find: both(finder),
    quick: together(own),
    careful: async (strips) => (await fetchCareful())(strips),
    foreign: fetchForeign,
  };
}

let nets: Promise<Nets>;
onmessage = async ({ data }: MessageEvent<Ask>) => {
  if ("base" in data) {
    nets = load(data.base, data.helper, data.east);
    nets.then(
      () => tell({ ready: true }),
      (error) => tell({ failed: String(error) }),
    );
    return;
  }
  if ("job" in data) {
    const { job, work } = data;
    const done = await nets
      .then<Done>(({ find, quick }) =>
        Array.isArray(work)
          ? quick(work)
          : find(work.data, work.height, work.width),
      )
      .catch(() => undefined);
    tell({ job, done });
    return;
  }
  const { id, picture } = data;
  try {
    const { lines } = await read(picture, await nets, (progress) =>
      tell({ id, progress }),
    );
    tell({ id, lines });
  } catch (error) {
    tell({ id, failed: String(error) });
  }
};
