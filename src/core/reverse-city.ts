import { validateCoordinates } from "./location.ts";

// Photon / OpenStreetMap identifies a city from an authorized GPS reading.
// GPS coordinates are used only for the lookup, never as a user-facing label.
const clean = (value: unknown): string =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.trim().length <= 80 &&
  !/[°<>]/u.test(value) &&
  !/^[-+\d\s.,]+$/u.test(value)
    ? value.trim()
    : "";

export function parseReverseCity(data: unknown): string {
  if (
    !data ||
    typeof data !== "object" ||
    (data as { type?: unknown }).type !== "FeatureCollection" ||
    !Array.isArray((data as { features?: unknown }).features)
  )
    throw Error("The city lookup returned an invalid response.");

  const rows = (data as { features: unknown[] }).features.slice(0, 10);
  const countries = new Intl.DisplayNames(["en"], { type: "region" });
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const props = (row as { properties?: Record<string, unknown> }).properties;
    if (!props || typeof props !== "object") continue;
    const code =
      typeof props.countrycode === "string"
        ? props.countrycode.trim().toUpperCase()
        : "";
    if (!/^[A-Z]{2}$/.test(code)) continue;
    const country = clean(countries.of(code));
    if (!country) continue;
    const city =
      clean(props.city) ||
      clean(props.town) ||
      clean(props.village) ||
      clean(props.municipality) ||
      (props.osm_key === "place" &&
      ["city", "town", "village"].includes(String(props.osm_value))
        ? clean(props.name)
        : "");
    if (!city) continue;
    const region = clean(props.state);
    const name = [city, region, country]
      .filter((part, index, parts) => part && parts.indexOf(part) === index)
      .join(", ");
    if (name.length <= 120) return name;
  }
  throw Error("We could not identify the city. Choose it in Settings.");
}

export async function reverseCity(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<string> {
  validateCoordinates(latitude, longitude);
  signal.throwIfAborted();
  const url = new URL("https://photon.komoot.io/reverse");
  url.search = new URLSearchParams({
    lat: latitude.toFixed(5),
    lon: longitude.toFixed(5),
    lang: "en",
    limit: "5",
  }).toString();
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetcher(url, {
      signal: controller.signal,
      credentials: "omit",
      mode: "cors",
      redirect: "error",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok)
      throw Error("City lookup is unavailable. Choose a city in Settings.");
    if (Number(response.headers.get("content-length")) > 64000)
      throw Error("The city lookup response is too large.");
    if (!response.body) throw Error("The city lookup returned no results.");
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = "";
    let size = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 64000) throw Error("The city lookup response is too large.");
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
    } finally {
      await reader.cancel();
      reader.releaseLock();
    }
    controller.signal.throwIfAborted();
    return parseReverseCity(JSON.parse(text));
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", abort);
  }
}
