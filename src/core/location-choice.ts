import type { Location } from "./types.ts";
import { validateLocation } from "./location.ts";

interface Candidate {
  location: Location;
  accuracy: number;
}

const normalized = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

function identity(name: string) {
  const parts = name.split(",").map(normalized).filter(Boolean);
  return {
    city: parts[0] ?? "",
    country: parts.length >= 2 ? parts[parts.length - 1] : "",
    region: parts.length >= 3 ? parts.slice(1, -1).join(" ") : "",
  };
}

function distanceMeters(a: Location, b: Location): number {
  const r = Math.PI / 180;
  const dLatitude = (b.latitude - a.latitude) * r;
  const dLongitude = (b.longitude - a.longitude) * r;
  return (
    6371000 *
    2 *
    Math.asin(
      Math.min(
        1,
        Math.sqrt(
          Math.sin(dLatitude / 2) ** 2 +
            Math.cos(a.latitude * r) *
              Math.cos(b.latitude * r) *
              Math.sin(dLongitude / 2) ** 2,
        ),
      ),
    )
  );
}

/**
 * Region labels from geocoders are not stable (state name, district, or
 * translated name). Treat nearby same-name municipalities as the same city,
 * but never hide a distant relocation merely because a region was omitted.
 * These are deliberately conservative distance guards, not city boundaries.
 */
export function sameCity(a: Location, b: Location): boolean {
  const left = identity(a.name);
  const right = identity(b.name);
  if (
    !left.city ||
    !left.country ||
    left.city !== right.city ||
    left.country !== right.country
  )
    return false;
  const limit =
    left.region && right.region
      ? left.region === right.region
        ? 200000
        : 30000
      : 100000;
  return distanceMeters(a, b) <= limit;
}

function samePlace(a: Location, b: Location, accuracy: number): boolean {
  if (sameCity(a, b)) return true;
  // Older manually named locations may have no country; preserve their
  // near-identical reading behavior without ignoring a named city change.
  if (normalized(a.name) !== normalized(b.name) || a.timeZone !== b.timeZone)
    return false;
  return distanceMeters(a, b) <= Math.max(500, accuracy);
}

export class LocationChoice {
  private current: () => Location;
  private confirmed: () => boolean;
  private candidate: Candidate | null = null;
  private dismissed: Candidate | null = null;
  private dismissedFor: string | null = null;

  private currentKey(): string {
    const location = this.current();
    return `${normalized(location.name)}|${location.timeZone}`;
  }

  constructor(current: () => Location, confirmed: () => boolean = () => true) {
    this.current = current;
    this.confirmed = confirmed;
  }

  get pending(): Candidate | null {
    return this.candidate
      ? {
          location: { ...this.candidate.location },
          accuracy: this.candidate.accuracy,
        }
      : null;
  }

  propose(input: Location, accuracy: number): boolean {
    // Dismissing a city should not silently suppress it after the user
    // manually changes their saved city or time zone.
    if (this.dismissedFor && this.dismissedFor !== this.currentKey()) {
      this.dismissed = null;
      this.dismissedFor = null;
    }
    const location = validateLocation(input);
    if (!Number.isFinite(accuracy) || accuracy < 0 || accuracy > 5000)
      throw Error("Location accuracy is insufficient.");
    if (
      (this.confirmed() && samePlace(this.current(), location, accuracy)) ||
      (this.dismissed &&
        samePlace(
          this.dismissed.location,
          location,
          Math.max(accuracy, this.dismissed.accuracy),
        ))
    ) {
      this.candidate = null;
      return false;
    }
    if (
      this.candidate &&
      samePlace(this.candidate.location, location, accuracy)
    )
      return true;
    this.candidate = { location, accuracy };
    return true;
  }

  accept(): Location | null {
    const result = this.candidate?.location ?? null;
    this.candidate = null;
    this.dismissed = null;
    this.dismissedFor = null;
    return result ? { ...result } : null;
  }

  reject() {
    this.dismissed = this.candidate;
    this.dismissedFor = this.candidate ? this.currentKey() : null;
    this.candidate = null;
  }

  invalidate() {
    this.candidate = null;
  }
}
