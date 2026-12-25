import { L } from "./language.ts";
import { validateCoordinates } from "./location.ts";
import type { Location } from "./types.ts";
export const TRAVEL_KEY = "islamic-companion.travel.v1";
export function readTravel(storage: Pick<Storage, "getItem">): boolean {
  try {
    const value = storage.getItem(TRAVEL_KEY);
    return value === null || value === "true";
  } catch {
    return false;
  }
}
export function saveTravel(
  storage: Pick<Storage, "setItem">,
  enabled: boolean,
): string | null {
  try {
    storage.setItem(TRAVEL_KEY, String(enabled));
    return null;
  } catch {
    return `Travel mode is ${enabled ? "on" : "off"} for this session only. This browser could not save your choice; reopening may restore the previous setting.`;
  }
}
export interface TravelStatus {
  phase: "off" | "waiting" | "checking" | "updated" | "error" | "permission";
  detail: string;
  checkedAt?: number;
  accuracy?: number;
}
interface Reading {
  coords: { latitude: number; longitude: number; accuracy: number };
  timestamp: number;
}
interface Ports {
  now: () => number;
  canRefresh: () => boolean;
  permission: () => Promise<string>;
  locate: () => Promise<Reading>;
  reverseCity?: (
    latitude: number,
    longitude: number,
    signal: AbortSignal,
  ) => Promise<string>;
  propose: (location: Location, accuracy: number) => boolean | void;
  status: (status: TravelStatus) => void;
}
export class TravelController {
  private ports: Ports;
  private enabled = false;
  private generation = 0;
  private pending = false;
  private cityLookup: AbortController | null = null;
  private attemptedAt = -Infinity;
  constructor(ports: Ports) {
    this.ports = ports;
  }
  invalidate() {
    this.cityLookup?.abort();
    this.cityLookup = null;
    this.generation++;
    if (this.pending) {
      this.attemptedAt = -Infinity;
      this.ports.status({
        phase: "waiting",
        detail:
          "Saved location in use. The location check was interrupted; refresh to try again.",
      });
    }
    this.pending = false;
  }
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.invalidate();
    this.attemptedAt = -Infinity;
    this.ports.status({
      phase: enabled ? "waiting" : "off",
      detail: enabled
        ? "Saved location in use. Travel mode checks while this page is visible; updates pause in Settings."
        : "Travel mode is off. Your saved location stays selected.",
    });
  }
  async refresh(explicit = false, once = false): Promise<void> {
    const p = this.ports;
    if (
      (!this.enabled && !once) ||
      !p.canRefresh() ||
      this.pending ||
      (!explicit && p.now() - this.attemptedAt < 60000)
    )
      return;
    this.pending = true;
    this.attemptedAt = p.now();
    const token = ++this.generation;
    const current = () =>
      (this.enabled || once) && token === this.generation && p.canRefresh();
    try {
      if (!explicit) {
        let permission = "unknown";
        try {
          permission = await p.permission();
        } catch {
          /* No automatic permission prompt on unsupported browsers. */
        }
        if (!current()) return;
        if (permission !== "granted") {
          p.status({
            phase: "permission",
            detail:
              "Saved location in use. Tap Start compass on the Qibla page to allow a location check, or choose a place in Settings.",
          });
          return;
        }
      }
      if (!current()) return;
      p.status({
        phase: "checking",
        detail:
          "Checking your location… Saved location remains in use until a fresh reading arrives.",
      });
      const reading = await p.locate();
      if (!current()) return;
      const { latitude, longitude, accuracy } = reading.coords;
      validateCoordinates(latitude, longitude);
      if (
        !Number.isFinite(reading.timestamp) ||
        p.now() - reading.timestamp > 120000 ||
        reading.timestamp - p.now() > 60000
      )
        throw Error("The device returned an old location.");
      if (!Number.isFinite(accuracy) || accuracy < 0 || accuracy > 5000)
        throw Error("The location reading was too approximate (over 5 km).");
      const { suggestTimeZone } = await import("./time-zone.ts");
      if (!current()) return;
      const timeZone = suggestTimeZone(latitude, longitude);
      const cityLookup = new AbortController();
      this.cityLookup = cityLookup;
      const cityName = await (
        p.reverseCity ??
        (async (lat, lon, signal) => {
          const { reverseCity } = await import("./reverse-city.ts");
          signal.throwIfAborted();
          return reverseCity(lat, lon, signal);
        })
      )(latitude, longitude, cityLookup.signal);
      if (!current()) return;
      const changed = p.propose(
        { name: cityName, latitude, longitude, timeZone },
        accuracy,
      );
      p.status({
        phase: "updated",
        checkedAt: reading.timestamp,
        detail:
          changed === false
            ? L(
                "Location checked. Your saved city stays selected.",
                "অবস্থান যাচাই হয়েছে। সংরক্ষিত শহরই ব্যবহার করা হচ্ছে।",
              )
            : L(
                `New city found: ${cityName}. Confirm to use it.`,
                `নতুন শহর পাওয়া গেছে: ${cityName}। ব্যবহার করতে নিশ্চিত করুন।`,
              ),
      });
    } catch (error) {
      if (!current()) return;
      const code = (error as { code?: number })?.code;
      p.status({
        phase: "error",
        detail: `Saved location in use. ${code === 1 ? "Location permission was denied." : code === 3 ? "The location check timed out." : error instanceof Error ? error.message : "Your location could not be found."} Stop and start the compass to retry, or use my location in Settings.`,
      });
    } finally {
      if (token === this.generation) {
        this.pending = false;
        this.cityLookup = null;
      }
    }
  }
}
