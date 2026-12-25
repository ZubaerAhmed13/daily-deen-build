import { createPlaceIndex, searchPlaces } from "../core/places.ts";
let index: Promise<ReturnType<typeof createPlaceIndex>> | undefined;
self.onmessage = async (
  event: MessageEvent<{
    id: number;
    query: string;
    base: string;
    country?: string;
  }>,
) => {
  const { id, query, base, country } = event.data;
  try {
    index ??= fetch(`${base}places/cities.json`).then(async (response) => {
      if (!response.ok) throw Error("City list unavailable");
      return createPlaceIndex(await response.json());
    });
    self.postMessage({ id, places: searchPlaces(await index, query, country) });
  } catch {
    index = undefined;
    self.postMessage({
      id,
      error:
        "The city list could not be loaded. Use my location or enter coordinates instead.",
    });
  }
};
