export type Two = [en: string, bn: string];
export type Group =
  | "grief"
  | "health"
  | "heart"
  | "prayer"
  | "worship"
  | "travel"
  | "family"
  | "money"
  | "people"
  | "daily"
  | "new";
export interface Guide {
  id: string;
  group: Group;
  picture: string;
  title: Two;
  /** Other ways people ask for it, in English, Bangla and Latin letters. */
  words: string;
  first?: Two[];
  do?: Two[];
  avoid?: Two[];
  after?: Two[];
  /** Where scholars differ. */
  note?: Two[];
  /** Ids of duas; those from the Qur’an begin with "q:". */
  say?: string[];
  /** Hadith numbers and ayahs. */
  read?: (number | string)[];
  links?: string[];
  next?: string[];
  help?: string;
}
export const GROUPS: Record<Group, { title: Two; picture: string }> = {
  grief: { title: ["When someone dies", "কেউ মারা গেলে"], picture: "grave" },
  health: { title: ["Illness", "অসুস্থতা"], picture: "sick" },
  heart: { title: ["How you feel", "মনের অবস্থা"], picture: "heart" },
  prayer: { title: ["Prayer", "সালাত"], picture: "prayer" },
  worship: {
    title: ["Fasting, giving, Hajj", "রোজা, দান, হজ"],
    picture: "kaaba",
  },
  travel: { title: ["Travel", "সফর"], picture: "travel" },
  family: { title: ["Family", "পরিবার"], picture: "home" },
  money: { title: ["Money and work", "টাকা ও কাজ"], picture: "market" },
  people: { title: ["Other people", "মানুষের সাথে"], picture: "greeting" },
  daily: { title: ["Every day", "প্রতিদিন"], picture: "morning" },
  new: { title: ["New to Islam", "ইসলামে নতুন"], picture: "light" },
};
