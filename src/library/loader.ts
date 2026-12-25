import { getLanguage } from "../core/language.ts";
import { loadBangla } from "./bangla.ts";
import { parseCorpus } from "./corpus.ts";
import { applyEnglish, readEnglish } from "./easy-english.ts";
import type { Corpus } from "./corpus.ts";
// Pinned to the reviewed generated file; also checked by source-preservation tests.
const CORPUS_SHA256 =
  "01d2985253ca3836b92a25d164d09bc76f6d146308406576249f449af1dc1a73";
let cached: Corpus | null = null;
const translate = (corpus: Corpus, signal: AbortSignal) =>
  getLanguage() === "bn"
    ? loadBangla(corpus, signal)
    : applyEnglish(corpus, readEnglish(localStorage));
export async function loadCorpus(signal: AbortSignal): Promise<Corpus> {
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  if (cached) {
    await translate(cached, signal);
    return cached;
  }
  const request = new AbortController(),
    abort = () => request.abort();
  signal.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(() => request.abort(), 15000);
  try {
    const response = await fetch(
      new URL("content/quran.json", document.baseURI),
      { signal: request.signal, cache: "no-cache" },
    );
    if (!response.ok)
      throw Error(
        "The reading library could not be loaded. Reconnect and retry.",
      );
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 4000000 || !crypto.subtle)
      throw Error(
        "The reading library needs a secure, supported browser (HTTPS or localhost).",
      );
    const hash = Array.from(
      new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
      (b) => b.toString(16).padStart(2, "0"),
    ).join("");
    if (hash !== CORPUS_SHA256)
      throw Error(
        "The reading library is incomplete or damaged. Reconnect and retry.",
      );
    const corpus = parseCorpus(
      JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)),
    );
    if (request.signal.aborted)
      throw new DOMException("Cancelled", "AbortError");
    await translate(corpus, request.signal);
    cached = corpus;
    return corpus;
  } catch (error) {
    if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
    if (request.signal.aborted)
      throw Error(
        "The reading library took too long to load. Reconnect and retry.",
      );
    throw error;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}
