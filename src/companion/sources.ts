import { getLanguage } from "../core/language.ts";

const NAMES: [RegExp, string][] = [
  [/Sahih al-Bukhari/g, "সহিহ বুখারি"],
  [/Sahih Muslim/g, "সহিহ মুসলিম"],
  [/Jami‘ at-Tirmidhi/g, "জামে তিরমিযি"],
  [/Sunan Abi Dawud/g, "সুনানে আবু দাউদ"],
  [/Abu Dawud/g, "আবু দাউদ"],
  [/at-Tirmidhi/g, "তিরমিযি"],
  [/an-Nasa’i( \(as-Sunan al-Kubra\))?/g, "নাসাঈ"],
  [/Ibn Majah/g, "ইবনে মাজাহ"],
  [/Qur’an/g, "কুরআন"],
  [/Ahmad/g, "আহমাদ"],
  [/; wording also in/g, "; পাঠ"],
  [/Muwatta Malik, from Umar/g, "মুয়াত্তা মালিক, উমর (রা.) থেকে"],
  [/Muwatta Malik/g, "মুয়াত্তা মালিক"],
  [/Reported from Umar.*$/, "উমর (রা.) থেকে বর্ণিত"],
  [/Reported from Ibn Masʿud.*$/, "ইবনে মাসউদ (রা.) থেকে বর্ণিত"],
  [/ and /g, " ও "],
  [/\(graded Sahih by al-Albani\)/g, "(আলবানি: সহিহ)"],
];
/** Hadith collections by their familiar Bangla names. */
export const sourceName = (source: string) =>
  getLanguage() === "bn"
    ? NAMES.reduce(
        (text, [name, bn]) => text.replace(name, bn),
        source,
      ).replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)])
    : source;
