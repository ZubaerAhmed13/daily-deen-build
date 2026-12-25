import { HADITH_PICTURES } from "./hadith-pictures.ts";
import { picture } from "./scenes.ts";
import type { Mood } from "./scenes.ts";

const pictures = new Map<number, string>();
for (const [scene, steps] of Object.entries(HADITH_PICTURES)) {
  let id = 0;
  for (const step of steps.split(" "))
    pictures.set((id += parseInt(step, 36)), scene);
}
/** What a hadith's picture shows, such as "mosque". */
export const hadithScene = (id: number): string => pictures.get(id) ?? "light";
/** A picture by its name, with a time of day after a colon if it needs one. */
export function pictureOf(name: string): string {
  const [scene, mood] = name.split(":");
  return picture(scene, mood as Mood | undefined);
}
/** The wide picture at the top of a card. */
export const banner = (name: string): string =>
  `<div class="picture-banner" data-picture="${name}">${pictureOf(name)}</div>`;
/** The small square beside a title. */
export const thumb = (name: string): string =>
  `<span class="picture-thumb" data-picture="${name}">${pictureOf(name)}</span>`;
