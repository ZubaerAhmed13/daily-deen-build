import type { Schedule } from "../core/types.ts";
import { L } from "../core/language.ts";
import { esc } from "./shared.ts";

/** What suits this part of the day, from one prayer to the next. */
export type Moment = "morning" | "prayer" | "kahf" | "evening" | "sleep";
export function momentOf(
  now: Date,
  events: Schedule["events"],
  friday: boolean,
): Moment {
  const past = (id: string) => {
    const at = events.find((event) => event.id === id)?.at;
    return !!at && at <= now;
  };
  if (past("isha") || !past("fajr")) return "sleep";
  if (past("asr")) return "evening";
  if (past("dhuhr")) return friday ? "kahf" : "prayer";
  return "morning";
}
const MOMENTS: Record<
  Moment,
  { title: [string, string]; href: string; scene: string }
> = {
  morning: {
    title: ["Morning adhkar", "সকালের যিকির"],
    href: "adhkar/morning",
    scene: "morning",
  },
  prayer: {
    title: ["After prayer", "সালাতের পর"],
    href: "adhkar/prayer",
    scene: "dhikr",
  },
  kahf: {
    title: ["Surah Al-Kahf", "সূরা আল-কাহফ"],
    href: "quran/18/1",
    scene: "cave",
  },
  evening: {
    title: ["Evening adhkar", "সন্ধ্যার যিকির"],
    href: "adhkar/evening",
    scene: "evening",
  },
  sleep: {
    title: ["Before sleep", "ঘুমের আগে"],
    href: "adhkar/sleep",
    scene: "sleep",
  },
};
/** The picture is drawn into `data-scene` once the page itself is up. */
export const sceneSlot = (scene = "") =>
  `<span class="day-picture" data-scene="${scene}" aria-hidden="true"></span>`;
/** The one filled button of the row belongs to the first tile. */
export function momentTile(moment: Moment, first: boolean): string {
  const { title, href, scene } = MOMENTS[moment];
  return `<a class="card now-tile" href="#${href}" data-moment="${moment}">${sceneSlot(scene)}<strong>${esc(L(...title))}</strong><small>${moment === "kahf" ? L("For Friday", "জুমার দিনের জন্য") : L("Short duas", "ছোট ছোট দোয়া")}</small><span class="button ${first ? "primary" : "secondary"}">${moment === "kahf" ? L("Read", "পড়ুন") : L("Start", "শুরু করুন")}</span></a>`;
}
