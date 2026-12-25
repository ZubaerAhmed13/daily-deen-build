/**
 * Two small drawings for the head of a surah: the Kaaba for one revealed in
 * Makkah, the mosque with its dome for one revealed in Madinah. Drawn for this
 * app; every colour comes from the page.
 */
const arches = (from: number, to: number, y: number, step = 13) =>
  Array.from({ length: Math.floor((to - from) / step) }, (_, i) => {
    const x = from + i * step + 2.5;
    return `<path d="M${x} ${y}v-9a4 4 0 0 1 8 0v9z"/>`;
  }).join("");
const minaret = (x: number, top: number) =>
  `<g class="sc-c"><path d="M${x - 4} 104V${top + 26}h8v${78 - top}z"/><path d="M${x - 6} ${top + 26}h12v-4h-12z"/><path d="M${x - 3} ${top + 22}v-10h6v10z"/></g><path class="sc-a" d="M${x - 4} ${top + 12}q4-3 4-9 0 6 4 9z"/>`;
const ground = `<path class="sc-b" d="M0 104h190v8H0z"/>`;
const MAKKAH = `${minaret(34, 20)}${minaret(164, 30)}<path class="sc-b" d="M0 74h190v30H0z"/><g class="sc-d">${arches(0, 190, 101)}</g><path class="sc-h" d="M76 50h50v54H76z"/><path class="sc-a" d="M76 60h50v5H76z"/><path class="sc-a" d="M106 78h11v26h-11z"/>${ground}`;
const MADINAH = `${minaret(24, 26)}${minaret(170, 14)}<path class="sc-b" d="M0 80h190v24H0z"/><g class="sc-d">${arches(0, 190, 101)}</g><path class="sc-c" d="M66 80V66h58v14z"/><path class="sc-k" d="M68 66q-4-30 27-36 31 6 27 36z"/><path class="sc-a" d="M95 30v-9M91.5 17a4.5 4.5 0 1 0 6 5.5 3.5 3.5 0 1 1-6-5.5z"/>${ground}`;
export const scene = (meccan: boolean): string =>
  `<svg class="scene" viewBox="0 0 190 112" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path class="sc-s" d="M30 34a9 9 0 0 1 17-3 7 7 0 0 1 12 3zM128 24a8 8 0 0 1 15-3 7 7 0 0 1 11 3z"/>${meccan ? MAKKAH : MADINAH}</svg>`;
/** An eight-pointed star around a number. */
export const star = (label: string): string =>
  `<span class="star-number"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 2.500 27.700 8.300h8v8L41.500 22l-5.800 5.700v8h-8L22 41.500l-5.700-5.800h-8v-8L2.500 22l5.800-5.700v-8h8z"/></svg><b>${label}</b></span>`;
