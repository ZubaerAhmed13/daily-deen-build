import type { Location } from "./types.ts";

/** Where the user prays, shared with the pages that load on their own. */
export const place: {
  location: Location | null;
  maghrib: Date | null;
  /** The prayer whose time it is, or the next one. */
  prayer: string;
} = { location: null, maghrib: null, prayer: "fajr" };
