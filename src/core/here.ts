import type { Location } from "./types.ts";

/** The city around a reading of the device's position. */
export async function placeHere(
  position: GeolocationPosition,
): Promise<Location> {
  const { latitude, longitude, accuracy } = position.coords;
  if (
    !Number.isFinite(accuracy) ||
    accuracy < 0 ||
    accuracy > 5000 ||
    !Number.isFinite(position.timestamp) ||
    Date.now() - position.timestamp > 120000 ||
    position.timestamp - Date.now() > 60000
  )
    throw Error(
      "A fresh, more precise location reading is needed. Try again or choose a place.",
    );
  const [{ suggestTimeZone }, { reverseCity }] = await Promise.all([
    import("./time-zone.ts"),
    import("./reverse-city.ts"),
  ]);
  const name = await reverseCity(
    latitude,
    longitude,
    new AbortController().signal,
  );
  return {
    name,
    latitude,
    longitude,
    timeZone: suggestTimeZone(latitude, longitude),
  };
}
