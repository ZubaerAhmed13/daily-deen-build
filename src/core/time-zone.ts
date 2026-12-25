import tzlookup from "tz-lookup";
import { validateCoordinates } from "./location.ts";

export function suggestTimeZone(latitude: number, longitude: number): string {
  validateCoordinates(latitude, longitude);
  return tzlookup(latitude, longitude);
}
