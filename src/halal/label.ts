import { createWorker, OEM } from "tesseract.js";
import { mend } from "./assess.ts";

export interface Label {
  text: string;
  /** How sure the reader is, from 0 to 100. */
  sure: number;
}
let reader: ReturnType<typeof createWorker> | null = null;
let news: (done: number) => void = () => {};

/** The reader comes from this app itself and stays on the phone. */
const start = () =>
  (reader ??= createWorker(["deu", "eng"], OEM.LSTM_ONLY, {
    workerPath: new URL("./ocr/7.0.0/worker.min.js", document.baseURI).href,
    corePath: new URL(
      "./ocr/7.0.0/tesseract-core-simd-lstm.wasm.js",
      document.baseURI,
    ).href,
    langPath: new URL("./ocr/7.0.0", document.baseURI).href,
    workerBlobURL: false,
    logger: ({ status, progress }) =>
      news(status === "recognizing text" ? 0.3 + progress * 0.7 : 0.1),
  }).catch((error) => {
    reader = null;
    throw error;
  }));
/** Fetched while the packet is being aimed at, so that reading starts at once. */
export const prepare = () => void start().catch(() => {});

/** Grey with full contrast, which helps dull or shaded packets. */
function clearer(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  const context = copy.getContext("2d")!;
  context.drawImage(canvas, 0, 0);
  const image = context.getImageData(0, 0, copy.width, copy.height);
  const { data } = image;
  const count = new Uint32Array(256);
  for (let i = 0; i < data.length; i += 4) {
    const grey = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
    data[i] = grey;
    count[grey]++;
  }
  const edge = (copy.width * copy.height) / 50;
  let low = 0,
    high = 255;
  for (let sum = 0; low < 254 && (sum += count[low]) < edge; ) low++;
  for (let sum = 0; high > low + 1 && (sum += count[high]) < edge; ) high--;
  for (let i = 0; i < data.length; i += 4)
    data[i] =
      data[i + 1] =
      data[i + 2] =
        ((data[i] - low) * 255) / (high - low);
  context.putImageData(image, 0, 0);
  return copy;
}

/** Reads the words in a picture, twice where the first look was unsure. */
export async function readLabel(
  canvas: HTMLCanvasElement,
  progress: (done: number) => void,
): Promise<Label> {
  news = progress;
  const worker = await start();
  const read = async (picture: HTMLCanvasElement): Promise<Label> => {
    const { data } = await worker.recognize(picture);
    return { text: mend(data.text), sure: data.confidence };
  };
  const first = await read(canvas);
  if (first.sure >= 88) return first;
  const second = await read(clearer(canvas));
  return second.sure > first.sure ? second : first;
}
