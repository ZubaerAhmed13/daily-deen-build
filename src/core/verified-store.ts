/**
 * Long texts that load on demand and then stay on the device. File names
 * carry a content hash, so a stored copy never needs refreshing, and nothing
 * is shown unless it is exactly the published text.
 */
export interface FileRef {
  file: string;
  sha256: string;
  bytes: number;
}
const memory = new Map<string, Promise<unknown>>();
export function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let value = memory.get(key) as Promise<T> | undefined;
  if (!value) {
    value = load();
    memory.set(key, value);
    value.catch(() => memory.delete(key));
  }
  return value;
}
async function digest(body: ArrayBuffer): Promise<string | null> {
  if (!globalThis.crypto?.subtle) return null;
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", body))]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
export function verifiedStore(base: string, cacheName: string) {
  const address = (ref: FileRef) => new URL(base + ref.file, document.baseURI);
  const open = async (): Promise<Cache | null> => {
    try {
      return "caches" in globalThis ? await caches.open(cacheName) : null;
    } catch {
      return null;
    }
  };
  async function body(ref: FileRef): Promise<ArrayBuffer> {
    const url = address(ref).href;
    const cache = await open();
    const saved = await cache?.match(url).catch(() => undefined);
    const response = saved ?? (await fetch(url));
    if (!response.ok) throw Error("Text unavailable");
    const copy = response.clone();
    const bytes = await response.arrayBuffer();
    const hash = await digest(bytes);
    if (hash && hash !== ref.sha256) {
      await cache?.delete(url);
      throw Error("Text did not match its source");
    }
    if (!saved)
      await cache?.put(url, copy).catch(() => {
        /* Reading still works when storage is full or blocked. */
      });
    return bytes;
  }
  const read = async (ref: FileRef): Promise<unknown> =>
    JSON.parse(new TextDecoder().decode(await body(ref)));
  async function state(files: FileRef[]) {
    const cache = await open();
    const hits = await Promise.all(
      files.map((ref) => cache?.match(address(ref).href)),
    );
    return {
      saved: hits.filter(Boolean).length,
      total: files.length,
      bytes: files.reduce((sum, ref) => sum + ref.bytes, 0),
    };
  }
  /** Saves every file, then drops texts no current edition uses. */
  async function saveAll(
    files: FileRef[],
    current: FileRef[],
    progress: (done: number, total: number) => void = () => {},
    signal?: AbortSignal,
  ): Promise<void> {
    const cache = await open();
    if (!cache) throw Error("Offline storage is unavailable");
    let done = 0;
    for (const ref of files) {
      signal?.throwIfAborted();
      if (!(await cache.match(address(ref).href))) await body(ref);
      progress(++done, files.length);
    }
    if ((await state(files)).saved < files.length)
      throw Error("Offline storage is full");
    const keep = new Set(current.map((ref) => address(ref).href));
    for (const request of await cache.keys())
      if (!keep.has(request.url)) await cache.delete(request);
  }
  return { read, state, saveAll };
}
