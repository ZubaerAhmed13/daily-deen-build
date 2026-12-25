export const EVENT_IDS = [
  "fajr",
  "sunrise",
  "dhuhr",
  "asr",
  "maghrib",
  "isha",
] as const;
export type EventId = (typeof EVENT_IDS)[number];
export interface Location {
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
}
export type Method = keyof typeof METHODS;
export interface Settings {
  location: Location;
  method: Method;
  asr: "standard" | "hanafi";
  highLatitude: "seventh" | "middle" | "angle";
  mode: "calculated" | "published";
  adjustments: Record<EventId, number>;
}
export interface PrayerEvent {
  id: EventId;
  at: Date | null;
  isPrayer: boolean;
}
export interface Schedule {
  date: string;
  events: PrayerEvent[];
  source: string;
}
export interface TimetableRow extends Record<EventId, string> {
  date: string;
}
export interface Timetable {
  version: 1;
  source: { name: string; url: string; kind?: "manual" };
  location: Location;
  days: TimetableRow[];
}
export const LABELS: Record<EventId, string> = {
  fajr: "Fajr",
  sunrise: "Sunrise",
  dhuhr: "Dhuhr",
  asr: "Asr",
  maghrib: "Maghrib",
  isha: "Isha",
};
export const METHODS = {
  MWL: "Muslim World League",
  Karachi: "University of Islamic Sciences, Karachi",
  Egyptian: "Egyptian General Authority of Survey",
  ISNA: "Islamic Society of North America (ISNA)",
  UmmAlQura: "Umm Al-Qura Committee — Makkah",
  France: "Union Organisation Islamique de France (UOIF)",
  Singapore: "Majlis Ugama Islam Singapura (MUIS)",
  Turkey: "Diyanet İşleri Başkanlığı, Turkey",
  JAKIM: "Jabatan Kemajuan Islam Malaysia (JAKIM)",
  Kemenag: "SIHAT / KEMENAG — Kementerian Agama RI",
  UAE: "General Authority of Islamic Affairs and Endowments (AWQAF), UAE",
  Qatar: "Qatar Calendar House",
  Kuwait: "Ministry of Endowments and Islamic Affairs, Kuwait",
  Russia: "Russia Mufties Council",
  Moonsighting: "Moonsighting Committee",
};
