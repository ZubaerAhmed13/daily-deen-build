import { validateCoordinates } from "./location.ts";
export const KAABA = { latitude: 21.422487, longitude: 39.826206 };
/** Great-circle distance to the Kaaba in kilometres. */
export function kaabaDistance(place: {
  latitude: number;
  longitude: number;
}): number {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((KAABA.latitude - place.latitude) * rad) / 2) ** 2 +
    Math.cos(place.latitude * rad) *
      Math.cos(KAABA.latitude * rad) *
      Math.sin(((KAABA.longitude - place.longitude) * rad) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.min(1, Math.sqrt(a)));
}
/** Initial great-circle bearing, clockwise from true north. No sensor heading. */
export function qiblaBearing({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}): number | null {
  validateCoordinates(latitude, longitude);
  const rad = Math.PI / 180,
    lat = latitude * rad,
    target = KAABA.latitude * rad,
    delta = (KAABA.longitude - longitude) * rad;
  const y = Math.sin(delta) * Math.cos(target),
    x =
      Math.cos(lat) * Math.sin(target) -
      Math.sin(lat) * Math.cos(target) * Math.cos(delta);
  if (Math.hypot(x, y) < 1e-9) return null;
  return (Math.atan2(y, x) / rad + 360) % 360;
}
