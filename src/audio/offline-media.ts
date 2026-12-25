import { SURAH_COUNTS } from "../library/counts.ts";
import type { ReciterId } from "./catalog.ts";

const MAX_AUDIO_BYTES = 35 * 1024 * 1024;
const FOLDER = "offline-audio/";
const RECITER = "alafasy" as const;
export function offlineAudioCacheName(scopePath: string): string {
  return "islamic-companion:personal-audio:" + encodeURIComponent(scopePath);
}
export function offlineAudioPath(chapter: number, reciter: ReciterId): string {
  if (
    !Number.isInteger(chapter) ||
    chapter < 1 ||
    chapter > SURAH_COUNTS.length ||
    reciter !== RECITER
  )
    throw Error(
      "Offline downloads currently support only Alafasy and existing surahs.",
    );
  return `${FOLDER}${reciter}/${String(chapter).padStart(3, "0")}.mp3`;
}
export function originalAudioDownloadUrl(
  chapter: number,
  reciter: ReciterId,
): string {
  offlineAudioPath(chapter, reciter);
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${chapter}.mp3`;
}
const scope = () => new URL(import.meta.env.BASE_URL, document.baseURI);
const address = (chapter: number, reciter: ReciterId) =>
  new URL(offlineAudioPath(chapter, reciter), scope()).href;
const store = () => caches.open(offlineAudioCacheName(scope().pathname));
export async function listOfflineAudio(): Promise<Set<string>> {
  if (!("caches" in window)) return new Set();
  const cache = await store();
  const keys = await cache.keys();
  const found = new Set<string>();
  for (const key of keys) {
    const match = /\/offline-audio\/(alafasy)\/(\d{3})\.mp3$/.exec(
      new URL(key.url).pathname,
    );
    if (match) {
      const chapter = Number(match[2]);
      if (chapter > 0 && chapter <= 114) found.add(`${match[1]}:${chapter}`);
    }
  }
  return found;
}
/**
 * Read a recitation in bounded chunks. Content-Length is only a hint:
 * an incorrect or missing header must never let a provider response exhaust
 * the browser's memory before we can enforce the offline-storage limit.
 */
export async function readBoundedAudio(
  response: Response,
  signal?: AbortSignal,
  maxBytes = MAX_AUDIO_BYTES,
): Promise<ArrayBuffer> {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1024)
    throw Error("Invalid audio size limit.");
  const reader = response.body?.getReader();
  if (!reader) throw Error("This browser cannot stream the recording safely.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      signal?.throwIfAborted();
      const { done, value } = await reader.read();
      signal?.throwIfAborted();
      if (done) break;
      if (value.byteLength > maxBytes - size) {
        // Await cancellation so the provider connection is released before
        // this reader is unlocked; never buffer an oversized response.
        try {
          await reader.cancel();
        } catch {
          // Preserve the useful size-limit error if transport cancellation fails.
        }
        throw Error("This recording is too large for offline storage.");
      }
      size += value.byteLength;
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  if (size < 1024)
    throw Error(
      "Recording size is invalid or exceeds the 35 MB per-surah limit.",
    );
  signal?.throwIfAborted();
  const bytes = new Uint8Array(new ArrayBuffer(size));
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes.buffer;
}

export async function downloadOfflineAudio(
  chapter: number,
  reciter: ReciterId,
  signal?: AbortSignal,
): Promise<number> {
  const url = originalAudioDownloadUrl(chapter, reciter);
  if (
    !("caches" in window) ||
    !("serviceWorker" in navigator) ||
    !navigator.serviceWorker.controller
  )
    throw Error(
      "Offline audio needs the installed offline app to finish preparing. Open Settings → Offline first.",
    );
  const response = await fetch(url, {
    mode: "cors",
    cache: "no-store",
    signal,
  });
  if (!response.ok || response.type === "opaque" || response.redirected)
    throw Error(
      "This recording could not be downloaded. The audio provider may be unavailable.",
    );
  const length = Number(response.headers.get("content-length") ?? "0");
  if (length > MAX_AUDIO_BYTES)
    throw Error("This recording is too large for offline storage.");
  const bytes = await readBoundedAudio(response, signal);
  if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
  const cache = await store();
  // The app owns only this explicitly downloaded recording. The verified offline
  // release and other websites' Cache Storage are never modified.
  await cache.put(
    address(chapter, reciter),
    new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(bytes.byteLength),
      },
    }),
  );
  document.dispatchEvent(
    new CustomEvent("offline-media-updated", {
      detail: { chapter, reciter, saved: true },
    }),
  );
  return bytes.byteLength;
}
export async function removeOfflineAudio(
  chapter: number,
  reciter: ReciterId,
): Promise<boolean> {
  const cache = await store();
  const removed = await cache.delete(address(chapter, reciter));
  document.dispatchEvent(
    new CustomEvent("offline-media-updated", {
      detail: { chapter, reciter, saved: false },
    }),
  );
  return removed;
}
export function offlineAudioUrl(chapter: number, reciter: ReciterId): string {
  return address(chapter, reciter);
}
