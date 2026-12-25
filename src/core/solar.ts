import { CalculationMethod, Coordinates, PrayerTimes } from "adhan";
import type { Location } from "./types.ts";
import { validateLocation } from "./location.ts";
import { validDate, dateKey, addDays } from "./dates.ts";
export interface SolarDay {
  sunrise: Date | null;
  sunset: Date | null;
  daylightMinutes: number | null;
}
export function solarDay(date: string, input: Location): SolarDay {
  validDate(date);
  const location = validateLocation(input),
    coordinates = new Coordinates(location.latitude, location.longitude);
  const calculate = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return new PrayerTimes(
      coordinates,
      new Date(y, m - 1, d, 12),
      CalculationMethod.Other(),
    );
  };
  let key = date,
    times = calculate(key);
  for (let n = 0; n < 3; n++) {
    if (!Number.isFinite(times.dhuhr.getTime()))
      return { sunrise: null, sunset: null, daylightMinutes: null };
    const transit = dateKey(times.dhuhr, location.timeZone);
    if (transit === date) break;
    key = addDays(key, transit > date ? -1 : 1);
    times = calculate(key);
  }
  if (
    !Number.isFinite(times.dhuhr.getTime()) ||
    dateKey(times.dhuhr, location.timeZone) !== date
  )
    throw Error(
      "The solar day does not match this timezone. Check your location.",
    );
  const sunrise = Number.isFinite(times.sunrise.getTime())
      ? times.sunrise
      : null,
    sunset = Number.isFinite(times.sunset.getTime()) ? times.sunset : null;
  const minutes =
    sunrise && sunset ? (sunset.getTime() - sunrise.getTime()) / 60000 : null;
  return {
    sunrise,
    sunset,
    daylightMinutes:
      minutes !== null && minutes > 0 && minutes <= 24 * 60
        ? Math.round(minutes)
        : null,
  };
}
