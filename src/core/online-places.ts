import { COUNTRY_CODES } from "./countries.ts";
import { validateLocation } from "./location.ts";
import { suggestTimeZone } from "./time-zone.ts";
import type { Location } from "./types.ts";
export type SearchKind = "city" | "postcode";
const postal = (s: string) =>
  s.normalize("NFKC").toUpperCase().replace(/[\s-]/g, "");
export function onlinePlaceUrl(
  query: string,
  country: string,
  kind: SearchKind,
): URL {
  const q = query.trim();
  if (q.length < 2 || q.length > 120)
    throw Error("Enter between 2 and 120 characters.");
  if (kind !== "city" && kind !== "postcode")
    throw Error("Choose city or postal code.");
  if (country && !COUNTRY_CODES.includes(country))
    throw Error("Choose a valid country.");
  if (kind === "postcode" && (!country || !/^[\p{L}\p{N} -]{2,16}$/u.test(q)))
    throw Error("Choose a country and enter a complete postal code.");
  const url = new URL("https://photon.komoot.io/api/");
  url.search = new URLSearchParams({
    q,
    limit: "8",
    lang: "en",
    osm_tag: kind === "postcode" ? "place:postcode" : "place",
    ...(country ? { countrycode: country } : {}),
  }).toString();
  return url;
}
const places = new Set([
  "city",
  "town",
  "village",
  "hamlet",
  "suburb",
  "neighbourhood",
  "quarter",
  "locality",
  "isolated_dwelling",
]);
export function parseOnlinePlaces(
  data: unknown,
  query: string,
  country: string,
  kind: SearchKind,
): Location[] {
  onlinePlaceUrl(query, country, kind);
  const collection = data as { type?: string; features?: unknown[] };
  if (
    !collection ||
    collection.type !== "FeatureCollection" ||
    !Array.isArray(collection.features)
  )
    throw Error("The search provider returned an unreadable response.");
  const result: Location[] = [],
    seen = new Set<string>();
  const label = (value: unknown, max = 80) =>
    typeof value === "string" && value.trim().length <= max ? value.trim() : "";
  for (const item of collection.features.slice(0, 40)) {
    try {
      const f = item as {
        geometry?: { type?: string; coordinates?: unknown[] };
        properties?: Record<string, unknown>;
      };
      const p = f.properties,
        c = f.geometry?.coordinates;
      if (
        !p ||
        f.geometry?.type !== "Point" ||
        !Array.isArray(c) ||
        c.length !== 2 ||
        c.some((n) => typeof n !== "number" || !Number.isFinite(n))
      )
        continue;
      const code = label(p.countrycode, 2).toUpperCase();
      if (!COUNTRY_CODES.includes(code) || (country && code !== country))
        continue;
      const name = label(p.name);
      if (!name) continue;
      if (
        kind === "postcode"
          ? p.osm_value !== "postcode" || postal(name) !== postal(query)
          : !places.has(String(p.osm_value))
      )
        continue;
      const locality =
        kind === "postcode"
          ? label(p.city) || label(p.town) || label(p.district)
          : "";
      const names = new Intl.DisplayNames(["en"], { type: "region" });
      const title = [name, locality, label(p.state, 60), names.of(code)]
        .filter((v, i, a) => v && a.indexOf(v) === i)
        .join(", ");
      const location = validateLocation({
        name: title.slice(0, 120),
        longitude: c[0],
        latitude: c[1],
        timeZone: suggestTimeZone(c[1] as number, c[0] as number),
      });
      const key = `${location.name}:${location.latitude}:${location.longitude}`;
      if (!seen.has(key)) {
        seen.add(key);
        result.push(location);
      }
      if (result.length === 8) break;
    } catch {
      /* Reject malformed features individually; never turn bad coordinates into a place. */
    }
  }
  return result;
}
export async function lookupOnlinePlaces(
  query: string,
  country: string,
  kind: SearchKind,
  signal: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<Location[]> {
  const url = onlinePlaceUrl(query, country, kind);
  signal.throwIfAborted();
  const controller = new AbortController(),
    abort = () => controller.abort(signal.reason),
    timer = setTimeout(
      () =>
        controller.abort(
          new DOMException("Search timed out. Try again.", "TimeoutError"),
        ),
      12000,
    );
  signal.addEventListener("abort", abort, { once: true });
  try {
    const response = await fetcher(url, {
      signal: controller.signal,
      mode: "cors",
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok)
      throw Error(
        response.status === 429
          ? "Search is busy. Wait a moment or use the offline list."
          : "Online search is unavailable. Use the offline list or try again.",
      );
    if (Number(response.headers.get("content-length")) > 100000)
      throw Error("The search response is too large.");
    if (!response.body) throw Error("The search response is empty.");
    const reader = response.body.getReader();
    let size = 0,
      raw = "";
    const decoder = new TextDecoder();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 100000) throw Error("The search response is too large.");
        raw += decoder.decode(value, { stream: true });
      }
      raw += decoder.decode();
    } finally {
      await reader.cancel();
      reader.releaseLock();
    }
    controller.signal.throwIfAborted();
    return parseOnlinePlaces(JSON.parse(raw), query, country, kind);
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}
