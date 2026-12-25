import type { Location } from "./types.ts";
export function validateCoordinates(latitude: number, longitude: number): void {
  if (
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90 ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180
  )
    throw Error(
      "Latitude must be between −90 and 90; longitude between −180 and 180.",
    );
}
export function validateLocation(input: unknown): Location {
  if (!input || typeof input !== "object") throw Error("Location is missing.");
  const value = input as Location;
  validateCoordinates(value.latitude, value.longitude);
  if (
    typeof value.name !== "string" ||
    !value.name.trim() ||
    value.name.length > 120
  )
    throw Error("Enter a location name of 1–120 characters.");
  if (typeof value.timeZone !== "string" || !value.timeZone.includes("/"))
    throw Error("Choose a named timezone, such as Europe/Berlin.");
  try {
    new Intl.DateTimeFormat("en", { timeZone: value.timeZone }).format();
  } catch {
    throw Error("Choose a valid IANA timezone.");
  }
  return {
    name: value.name.trim(),
    latitude: value.latitude,
    longitude: value.longitude,
    timeZone: value.timeZone,
  };
}
