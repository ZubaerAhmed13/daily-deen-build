import type { School } from "./flow.ts";
import type { Who } from "./postures.ts";

export const SCHOOL_KEY = "islamic-companion.school.v1";
const WHO_KEY = "islamic-companion.guide-who.v1";
const SCHOOL_IDS: School[] = ["hanafi", "shafii", "maliki", "hanbali"];
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* The choice still holds until the page is closed. */
  }
};
let session: { school?: School; who?: Who } = {};
export const readSchool = (): School =>
  session.school ??
  SCHOOL_IDS.find((id) => id === read(SCHOOL_KEY)) ??
  "hanafi";
export const readWho = (): Who =>
  session.who ?? (read(WHO_KEY) === "woman" ? "woman" : "man");
export function choose(next: { school?: School; who?: Who }): void {
  session = { ...session, ...next };
  if (next.school) write(SCHOOL_KEY, next.school);
  if (next.who) write(WHO_KEY, next.who);
}
