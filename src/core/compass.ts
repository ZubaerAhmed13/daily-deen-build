import { magvar, magneticField } from "magvar";
import { validateCoordinates } from "./location.ts";
export type NorthReference =
  | "auto"
  | "unconfirmed"
  | "true"
  | "magnetic"
  | "manual";
export interface OrientationInput {
  alpha: number | null;
  beta: number | null;
  gamma: number | null;
  absolute: boolean;
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}
export interface HeadingReading {
  heading: number;
  absolute: boolean;
  accuracy: number | null;
  source: "webkit" | "absolute" | "relative";
}
export function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}
export function turnAngle(target: number, heading: number): number {
  return ((target - heading + 540) % 360) - 180;
}
/**
 * A small release margin prevents the aligned badge from flickering as a sensor
 * oscillates around five degrees. A new alignment needs steady readings;
 * an existing one is immediately lost when the latest angle exceeds 7 degrees
 * or the sensor reports poor accuracy. All angles are deviations from Qibla.
 */
export function isQiblaAligned(
  filteredTurn: number,
  latestTurn: number,
  steadyReadings: number,
  accuracy: number | null,
  wasAligned: boolean,
): boolean {
  if (
    !Number.isFinite(filteredTurn) ||
    !Number.isFinite(latestTurn) ||
    !Number.isFinite(steadyReadings) ||
    (accuracy !== null &&
      (!Number.isFinite(accuracy) || accuracy < 0 || accuracy > 12))
  )
    return false;
  const limit = wasAligned ? 7 : 5;
  return (
    (wasAligned || steadyReadings >= 2) &&
    Math.abs(filteredTurn) <= limit &&
    Math.abs(latestTurn) <= limit
  );
}

/**
 * The middle one of the latest readings: one wild value, as phones report near
 * metal, moves nothing, while a real turn passes with the next reading.
 */
export function middleHeading(headings: number[]): number {
  let best = headings[0],
    least = Infinity;
  for (const heading of headings) {
    const away = headings.reduce(
      (sum, other) => sum + Math.abs(turnAngle(other, heading)),
      0,
    );
    if (away < least) [best, least] = [heading, away];
  }
  return best;
}
/** Smoothing by time, so slow and fast sensors feel the same. */
export const followFactor = (elapsed: number) =>
  Math.min(1, Math.max(0.22, 1 - Math.exp(-elapsed / 90)));

export function circularMean(angles: number[]): number {
  if (!angles.length) throw Error("No heading readings.");
  const r = Math.PI / 180;
  return normalizeAngle(
    Math.atan2(
      angles.reduce((n, a) => n + Math.sin(a * r), 0),
      angles.reduce((n, a) => n + Math.cos(a * r), 0),
    ) / r,
  );
}
const radians = Math.PI / 180;

export function isLevelEnough(beta: number, gamma: number): boolean {
  return (
    Number.isFinite(beta) &&
    Number.isFinite(gamma) &&
    Math.abs(beta) <= 90 &&
    Math.abs(gamma) <= 90 &&
    Math.cos(beta * radians) * Math.cos(gamma * radians) >=
      Math.cos(50 * radians)
  );
}

/** Horizontal projection of the display's top edge in the W3C ZXY frame. */
function projectedHeading(
  alpha: number,
  beta: number,
  gamma: number,
  screenAngle: number,
): number {
  const b = beta * radians,
    g = gamma * radians,
    screen = screenAngle * radians;
  const x = Math.cos(g) * Math.sin(screen);
  const y =
    Math.sin(b) * Math.sin(g) * Math.sin(screen) +
    Math.cos(b) * Math.cos(screen);
  return normalizeAngle(Math.atan2(x, y) / radians - alpha);
}

export function readHeading(
  event: OrientationInput,
  screenAngle = 0,
): HeadingReading | null {
  if (
    event.beta === null ||
    event.gamma === null ||
    !isLevelEnough(event.beta, event.gamma)
  )
    return null;
  if (Number.isFinite(event.webkitCompassHeading)) {
    if (event.webkitCompassHeading! < 0 || event.webkitCompassHeading! > 360)
      return null;
    if (
      event.webkitCompassAccuracy !== undefined &&
      (!Number.isFinite(event.webkitCompassAccuracy) ||
        event.webkitCompassAccuracy < 0 ||
        event.webkitCompassAccuracy > 25)
    )
      return null;
    return {
      heading: normalizeAngle(
        event.webkitCompassHeading! +
          projectedHeading(0, event.beta, event.gamma, screenAngle),
      ),
      absolute: true,
      accuracy: event.webkitCompassAccuracy ?? null,
      source: "webkit",
    };
  }
  if (event.alpha === null || !Number.isFinite(event.alpha)) return null;
  return {
    heading: projectedHeading(
      event.alpha,
      event.beta,
      event.gamma,
      screenAngle,
    ),
    absolute: event.absolute,
    accuracy: null,
    source: event.absolute ? "absolute" : "relative",
  };
}
export function resolveHeading(
  reading: HeadingReading,
  reference: NorthReference,
  manualOffset: number | null,
  declination: number | null,
): number | null {
  if (reference === "auto")
    reference = reading.absolute ? "magnetic" : "unconfirmed";
  if (reference === "manual")
    return manualOffset !== null
      ? normalizeAngle(reading.heading + manualOffset)
      : null;
  if (!reading.absolute) return null;
  if (reference === "true") return reading.heading;
  if (reference === "magnetic" && declination !== null)
    return normalizeAngle(reading.heading + declination);
  return null;
}
export function magneticDeclination(
  location: { latitude: number; longitude: number },
  date: Date,
): number | null {
  validateCoordinates(location.latitude, location.longitude);
  if (!Number.isFinite(date.getTime()) || date.getUTCFullYear() < 2025)
    return null;
  // The field map (WMM2025) is made for 2025–2029 and drifts slowly after that.
  // Its yearly change is followed to 2035 and then held, so the compass keeps
  // working on a phone that is never updated.
  const when = Math.min(
    2025 + (date.getTime() - Date.UTC(2025, 0, 1)) / (365.25 * 864e5),
    2035,
  );
  const field = magneticField(location.latitude, location.longitude, 0, when);
  // WMM declination is not useful near the magnetic poles (horizontal field < 6000 nT).
  if (!Number.isFinite(field.h) || field.h < 6000) return null;
  const value = magvar(location.latitude, location.longitude, 0, when);
  return Number.isFinite(value) ? value : null;
}

export function screenRotation(
  modern: number | undefined,
  legacy: number | undefined,
): number {
  return normalizeAngle(
    Number.isFinite(modern) ? modern! : Number.isFinite(legacy) ? legacy! : 0,
  );
}
