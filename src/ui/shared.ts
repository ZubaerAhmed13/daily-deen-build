import { lucideActions } from "./lucide-actions.ts";
import { lucideCommon } from "./lucide-common.ts";
import { lucideLearn } from "./lucide-learning.ts";
import { lucideNavigation } from "./lucide-navigation.ts";
import { lucidePlayer } from "./lucide-player.ts";

export function esc(value: unknown): string {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
/** Original Lucide SVG primitives, bundled locally for offline use. */
const glyphs: Record<string, string> = {
  ...lucidePlayer,
  ...lucideNavigation,
  ...lucideCommon,
  ...lucideLearn,
  ...lucideActions,
};

/** Legacy icon aliases keep existing screens compatible while replacing custom drawings. */
const aliases: Record<string, string> = {
  book: "book-open",
  print: "printer",
  heart: "hand-heart",
  moon: "moon-star",
  calendar: "calendar-days",
  pin: "map-pin",
  mosque: "landmark",
  prayer: "hand-heart",
  letters: "languages",
  beads: "orbit",
  stars: "star",
  scroll: "scroll-text",
  people: "users-round",
  arrow: "arrow-right",
  home: "house",
  library: "library-big",
  quran: "book-open",
  duas: "hand-heart",
  dhikr: "orbit",
  guide: "book-heart",
};

export function icon(name: string): string {
  const officialName = aliases[name] ?? name;
  const paths = glyphs[officialName];
  if (!paths) throw new Error(`Unknown Lucide icon: ${name}`);
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-icon="${officialName}" aria-hidden="true">${paths}</svg>`;
}
