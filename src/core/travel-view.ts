import type { Location } from "./types.ts";
export function placeBase(base: string, documentUrl: string): string {
  return new URL(base, documentUrl).href;
}
export function sameLocation(a: Location, b: Location): boolean {
  return (
    a.latitude === b.latitude &&
    a.longitude === b.longitude &&
    a.timeZone === b.timeZone
  );
}
export class TravelDraft {
  active = false;
  edit() {
    this.active = true;
  }
  navigate() {
    this.active = false;
  }
}
