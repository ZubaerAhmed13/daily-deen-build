import { L, getLanguage } from "./language.ts";
import { CalculationMethod } from "adhan";
import type { Method } from "./types.ts";
import { validDate } from "./dates.ts";
// Parameters and provenance: docs/calculation-methods.md. A factory prevents
// saved minute adjustments from leaking between requests or methods.
export function methodParameters(method: Method, date: string) {
  validDate(date);
  const factories = {
    MWL: CalculationMethod.MuslimWorldLeague,
    Karachi: CalculationMethod.Karachi,
    Egyptian: CalculationMethod.Egyptian,
    ISNA: CalculationMethod.NorthAmerica,
    Moonsighting: CalculationMethod.MoonsightingCommittee,
    UmmAlQura: CalculationMethod.UmmAlQura,
    Singapore: CalculationMethod.Singapore,
    Turkey: CalculationMethod.Turkey,
    UAE: CalculationMethod.Dubai,
    Qatar: CalculationMethod.Qatar,
    Kuwait: CalculationMethod.Kuwait,
  };
  if (
    method === "France" ||
    method === "Russia" ||
    method === "JAKIM" ||
    method === "Kemenag"
  ) {
    const angles = {
      France: [12, 12],
      Russia: [16, 15],
      JAKIM: [18, 18],
      Kemenag: [20, 18],
    }[method];
    const p = CalculationMethod.Other();
    p.fajrAngle = angles[0];
    p.ishaAngle = angles[1];
    return p;
  }
  const p = factories[method]();
  if (method === "UmmAlQura") {
    const calendar = new Intl.DateTimeFormat(
      "en-u-ca-islamic-umalqura-nu-latn",
      { month: "numeric", timeZone: "UTC" },
    );
    if (calendar.resolvedOptions().calendar !== "islamic-umalqura")
      throw Error(
        "This browser cannot determine Umm al-Qura Ramadan dates. Use an imported timetable.",
      );
    const month = Number(
      calendar
        .formatToParts(new Date(`${date}T12:00Z`))
        .find((x) => x.type === "month")?.value,
    );
    p.ishaInterval = month === 9 ? 120 : 90;
  }
  return p;
}
export function methodDescription(method: Method): string {
  if (getLanguage() === "bn") {
    const bn: Record<Method, string> = {
      MWL: "ফজর ১৮° · ইশা ১৭° · যোহরে ১ মিনিট যোগ।",
      Karachi: "ফজর ১৮° · ইশা ১৮° · যোহরে ১ মিনিট যোগ।",
      Egyptian: "ফজর ১৯.৫° · ইশা ১৭.৫° · যোহরে ১ মিনিট যোগ।",
      ISNA: "ফজর ১৫° · ইশা ১৫° · যোহরে ১ মিনিট যোগ।",
      UmmAlQura: "ফজর ১৮.৫°। ইশা মাগরিবের ৯০ মিনিট পর; রমজানে ১২০ মিনিট পর।",
      France: "ইউওআইএফ পদ্ধতিতে ফজর ১২° · ইশা ১২°।",
      Singapore:
        "ফজর ২০° · ইশা ১৮° · যোহরে ১ মিনিট যোগ; পরের পূর্ণ মিনিটে সময় ধরা হয়।",
      Turkey:
        "ফজর ১৮° · ইশা ১৭°। আযান লাইব্রেরির দিয়ানেতের আনুমানিক পদ্ধতি: সূর্যোদয় −৭, যোহর +৫, আসর +৪, মাগরিব +৭ মিনিট। এটি দিয়ানেতের প্রকাশিত সময়সূচি নয়।",
      JAKIM: "ফজর ১৮° · ইশা ১৮°। সরকারি সময়সূচি আলাদা হতে পারে।",
      Kemenag: "ফজর ২০° · ইশা ১৮°। সরকারি সময়সূচি আলাদা হতে পারে।",
      UAE: "ফজর ১৮.২° · ইশা ১৮.২°। দুবাই/আমিরাতের আনুমানিক পদ্ধতি: সূর্যোদয় −৩, যোহর +৩, আসর +৩, মাগরিব +৩ মিনিট। এটি আওকাফের সরকারি প্রকাশিত সময়সূচি নয়।",
      Qatar: "ফজর ১৮° · ইশা মাগরিবের ৯০ মিনিট পর।",
      Kuwait: "কুয়েত পদ্ধতিতে ফজর ১৮° · ইশা ১৭.৫°।",
      Russia: "রাশিয়ার কাউন্সিল পদ্ধতিতে ফজর ১৬° · ইশা ১৫°।",
      Moonsighting:
        "মুনসাইটিং কমিটির মৌসুমভিত্তিক নিয়ম · যোহর +৫, মাগরিব +৩ মিনিট।",
    };
    return bn[method];
  }

  const descriptions: Record<Method, string> = {
    MWL: "Fajr 18° · Isha 17° · Dhuhr +1 min.",
    Karachi: "Fajr 18° · Isha 18° · Dhuhr +1 min.",
    Egyptian: "Fajr 19.5° · Isha 17.5° · Dhuhr +1 min.",
    ISNA: "Fajr 15° · Isha 15° · Dhuhr +1 min.",
    UmmAlQura:
      "Fajr 18.5° · Isha 90 min after Maghrib, 120 min during Ramadan.",
    France: "Fajr 12° · Isha 12° (UOIF convention).",
    Singapore:
      "Fajr 20° · Isha 18° · Dhuhr +1 min; rounded up to the next minute.",
    Turkey:
      "Fajr 18° · Isha 17°. Adhan Diyanet approximation: Sunrise −7, Dhuhr +5, Asr +4, Maghrib +7 min. This is not Diyanet’s official published timetable.",
    JAKIM: "Fajr 18° · Isha 18°. Official zone timetables can differ.",
    Kemenag: "Fajr 20° · Isha 18°. Official regional timetables can differ.",
    UAE: "Fajr 18.2° · Isha 18.2°. Adhan Dubai/UAE approximation: Sunrise −3, Dhuhr +3, Asr +3, Maghrib +3 min. This is not the official AWQAF published timetable.",
    Qatar: "Fajr 18° · Isha 90 min after Maghrib.",
    Kuwait: "Fajr 18° · Isha 17.5° (Kuwait convention).",
    Russia: "Fajr 16° · Isha 15° (Russian council convention).",
    Moonsighting:
      "Seasonal Moonsighting Committee twilight rules · Dhuhr +5, Maghrib +3 min.",
  };
  return descriptions[method];
}
