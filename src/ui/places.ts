/**
 * Going back returns to the very spot that was left, on every page: the same
 * scroll position, the same cards open, the same list as long as it was.
 * Going on to a new page starts at its top.
 */
interface Spot {
  y: number;
  /** The link that was followed and how far down the screen it stood. */
  link?: [href: string, top: number];
  /** Which <details> were open, by their position on the page. */
  open?: number[];
  /** Whatever a page wants back, such as the length of its list. */
  notes?: Record<string, string>;
}
const KEY = "islamic-companion.places.v1";
const here = () => location.hash.replace(/^#/, "") || "today";
const main = () => document.querySelector<HTMLElement>("#main");
const calm: ScrollToOptions = { behavior: "instant" };

let trail: string[] = [here()];
let spots = new Map<string, Spot>();
let y = 0;
let link: Spot["link"];
let back = false;
let stop: () => void = () => {};

/** True while a page is shown again that was left for one of its links. */
export const isReturning = (): boolean => back;
/** Keeps a detail of the page that is open now. */
export function note(name: string, value: string): void {
  const path = here();
  const spot = spots.get(path) ?? { y: 0 };
  spots.set(path, { ...spot, notes: { ...spot.notes, [name]: value } });
}
/** The detail, if the page is being returned to. */
export const noted = (name: string): string | undefined =>
  back ? spots.get(here())?.notes?.[name] : undefined;

const openCards = () =>
  [...(main()?.querySelectorAll("details") ?? [])].flatMap((item, index) =>
    item.open ? [index] : [],
  );
function keep(path: string) {
  spots.set(path, { ...spots.get(path), y, link, open: openCards() });
}

/** Puts the page back where it was, and holds it there while it still loads. */
function restore(spot: Spot): void {
  const page = main();
  if (!page) return;
  const until = performance.now() + 4000;
  let timer = 0,
    opened = false;
  const place = () => {
    const cards = page.querySelectorAll("details");
    if (!opened && spot.open && cards.length > Math.max(-1, ...spot.open)) {
      opened = true;
      cards.forEach((card, index) => {
        const open = spot.open!.includes(index);
        if (card.open !== open && !card.closest("[data-fresh-cards]"))
          card.open = open;
      });
    }
    // The same link can stand on a page twice: the nearer one was followed.
    const goal = spot.link
      ? [
          ...page.querySelectorAll<HTMLElement>(
            `a[href="${CSS.escape(spot.link[0])}"]`,
          ),
        ]
          .filter((item) => item.getClientRects().length)
          .map(
            (item) =>
              scrollY + item.getBoundingClientRect().top - spot.link![1],
          )
          .sort((a, b) => Math.abs(a - spot.y) - Math.abs(b - spot.y))[0]
      : undefined;
    if (Math.abs(scrollY - (goal ?? spot.y)) > 1)
      scrollTo({ top: goal ?? spot.y, ...calm });
  };
  const again = () => {
    if (performance.now() > until) return end();
    cancelAnimationFrame(timer);
    timer = requestAnimationFrame(place);
  };
  const size = new ResizeObserver(again);
  const change = new MutationObserver(again);
  const control = new AbortController();
  function end() {
    size.disconnect();
    change.disconnect();
    control.abort();
    cancelAnimationFrame(timer);
    clearTimeout(limit);
    back = false;
  }
  const limit = setTimeout(end, 4000);
  // The moment the reader moves, the page is theirs.
  for (const type of ["touchstart", "wheel", "keydown", "pointerdown"])
    addEventListener(type, end, {
      signal: control.signal,
      passive: true,
      capture: true,
    });
  size.observe(page);
  change.observe(page, { childList: true, subtree: true });
  stop = end;
  place();
  again();
}

/** Called just before another page replaces the one that is open. */
export function leave(from: string): void {
  stop();
  keep(from);
  const to = here();
  const at = trail.lastIndexOf(to);
  back = at >= 0 && to !== from;
  if (back) trail = trail.slice(0, at + 1);
  else {
    spots.delete(to);
    trail = [...trail, to].slice(-40);
  }
}
/** Called when the new page is in place. */
export function arrive(): void {
  link = undefined;
  const spot = spots.get(here());
  if (back && spot) restore(spot);
  else {
    back = false;
    scrollTo({ top: 0, ...calm });
  }
  y = scrollY;
}
/** Draws the same page again without losing the place on it. */
export function holding(draw: () => void): void {
  const spot: Spot = { y, open: openCards() };
  draw();
  if (spot.y > 0) restore(spot);
}

export function mountPlaces(): void {
  history.scrollRestoration = "manual";
  addEventListener("scroll", () => (y = scrollY), { passive: true });
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element;
      const anchor = target.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href")!;
      y = scrollY;
      link = main()?.contains(anchor)
        ? [href, anchor.getBoundingClientRect().top]
        : undefined;
      // The tab of the page that is open leads to its top.
      if (href === "#" + here() && !main()?.contains(anchor)) {
        stop();
        scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }
    },
    { capture: true },
  );
  // A reload, or the phone closing the app for a while, keeps the place too.
  addEventListener("pagehide", () => {
    keep(here());
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ trail, spots: [...spots] }));
    } catch {
      /* Then the page starts at its top. */
    }
  });
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (saved?.trail.at(-1) === here()) {
      trail = saved.trail;
      spots = new Map(saved.spots);
      back = true;
    }
  } catch {
    /* Nothing to go back to. */
  }
}
