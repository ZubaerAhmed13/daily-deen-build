import { mend } from "./assess.ts";
import type { Word } from "./reader.ts";
import type { Ask, Tell } from "./reader-worker.ts";

export interface Label {
  text: string;
  /** How sure the reader is of the whole text, from 0 to 1. */
  sure: number;
  /** The same for the line it read worst. */
  weakest: number;
}
/** `loading` while the reader itself is still being fetched. */
export type Progress = (done: number, loading: boolean) => void;

interface Reader {
  read(picture: ImageData, progress: Progress): Promise<Word[][]>;
}
const EAST =
  /^Asia\/(?:Tokyo|Seoul|Taipei|Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Macau|Macao|Singapore)$/;
let reader: Promise<Reader> | null = null;
let news: Progress = () => {};

/** The reader comes from this app itself and works on the phone alone. */
function start(): Promise<Reader> {
  reader ??= new Promise<Reader>((resolve, reject) => {
    const worker = new Worker(new URL("./reader-worker.ts", import.meta.url), {
      type: "module",
    });
    const say = (message: Ask) => worker.postMessage(message);
    const waiting = new Map<
      number,
      { resolve(lines: Word[][]): void; reject(error: Error): void }
    >();
    let count = 0;
    const fail = (error: Error) => {
      reader = null;
      worker.terminate();
      reject(error);
      for (const one of waiting.values()) one.reject(error);
    };
    worker.onerror = ({ message }) => fail(Error(message));
    worker.onmessage = ({ data }: MessageEvent<Tell>) => {
      if ("job" in data) return;
      if ("loading" in data) news(data.loading, true);
      else if ("ready" in data)
        resolve({
          read: (picture, progress) =>
            new Promise((resolve, reject) => {
              news = progress;
              const id = ++count;
              waiting.set(id, { resolve, reject });
              const { data, width, height } = picture;
              say({ id, picture: { data, width, height } });
            }),
        });
      else if (!("id" in data)) fail(Error(data.failed));
      else if ("progress" in data) news(data.progress, false);
      else {
        const one = waiting.get(data.id);
        waiting.delete(data.id);
        if ("lines" in data) one?.resolve(data.lines);
        else one?.reject(Error(data.failed));
      }
    };
    say({
      base: new URL("./ocr/pp5/", document.baseURI).href,
      east: EAST.test(Intl.DateTimeFormat().resolvedOptions().timeZone),
    });
  });
  return reader;
}
/** Fetched while the packet is being aimed at, so that reading starts at once. */
export const prepare = () => void start().catch(() => {});
/** The same, but only when that needs no download. */
export async function wake(): Promise<void> {
  const kept = await caches.match(
    new URL("./ocr/pp5/quick.onnx", document.baseURI).href,
  );
  if (kept) prepare();
}

/** The words as text, and how far they can be trusted. */
export function toLabel(lines: Word[][]): Label {
  let sum = 0;
  let count = 0;
  let weakest = 1;
  for (const line of lines) {
    let [own, long] = [0, 0];
    for (const { text, sure } of line) {
      own += sure * text.length;
      long += text.length;
    }
    sum += own;
    count += long;
    // A stray mark at the edge is no line of the list.
    if (long > 11) weakest = Math.min(weakest, own / long);
  }
  const text = lines
    .map((line) => line.map(({ text }) => text).join(" "))
    .join("\n");
  return { text: mend(text), sure: count ? sum / count : 0, weakest };
}

export async function readLabel(
  canvas: HTMLCanvasElement,
  progress: Progress,
): Promise<Label> {
  news = progress;
  const picture = canvas
    .getContext("2d", { willReadFrequently: true })!
    .getImageData(0, 0, canvas.width, canvas.height);
  return toLabel(await (await start()).read(picture, progress));
}
