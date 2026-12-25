/**
 * The moon, worked out on the device. Positions follow the shortened series in
 * Meeus, "Astronomical Algorithms"; whether a new crescent can be seen with the
 * naked eye follows B. D. Yallop, NAO Technical Note 69 (1997).
 */
const RAD = Math.PI / 180;
const DAY = 86_400_000;
const sin = (degrees: number) => Math.sin(degrees * RAD);
const cos = (degrees: number) => Math.cos(degrees * RAD);
const turn = (degrees: number) => ((degrees % 360) + 360) % 360;
/** Days from 2000-01-01 12:00 TT; the clock difference is about 70 seconds. */
const days = (time: number) => time / DAY - 10957.5 + 70 / 86400;

interface Place {
  longitude: number;
  latitude: number;
  distance: number;
}
function sun(d: number): Place {
  const g = 357.52911 + 0.98560028 * d;
  const l = 280.46646 + 0.98564736 * d;
  return {
    longitude: turn(
      l +
        1.914602 * sin(g) +
        0.019993 * sin(2 * g) +
        0.000289 * sin(3 * g) -
        0.00569,
    ),
    latitude: 0,
    distance: 149_598_000 * (1.00014 - 0.01671 * cos(g) - 0.00014 * cos(2 * g)),
  };
}
// D, M (sun), M' (moon), F, longitude ×1e-6°, distance ×1e-3 km
const LONG: [number, number, number, number, number, number][] = [
  [0, 0, 1, 0, 6288774, -20905355],
  [2, 0, -1, 0, 1274027, -3699111],
  [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925],
  [0, 1, 0, 0, -185116, 48888],
  [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158],
  [2, -1, -1, 0, 57066, -152138],
  [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586],
  [0, 1, -1, 0, -40923, -129620],
  [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755],
  [2, 0, 0, -2, 15327, 10321],
  [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661],
  [4, 0, -1, 0, 10675, -34782],
  [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636],
  [2, 1, -1, 0, -7888, 24208],
  [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379],
  [1, 1, 0, 0, 4987, -16675],
  [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445],
  [4, 0, 0, 0, 3861, -11650],
  [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003],
  [2, -1, -2, 0, 2390, 10056],
  [1, 0, 1, 0, -2348, 6322],
  [2, -2, 0, 0, 2236, -9884],
];
const LAT: [number, number, number, number, number][] = [
  [0, 0, 0, 1, 5128122],
  [0, 0, 1, 1, 280602],
  [0, 0, 1, -1, 277693],
  [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271],
  [2, 0, 0, 1, 32573],
  [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266],
  [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216],
  [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200],
  [2, 1, 0, -1, -3359],
];
function moon(d: number): Place {
  const t = d / 36525;
  const l = 218.3164477 + 481267.88123421 * t;
  const D = 297.8501921 + 445267.1114034 * t;
  const M = 357.5291092 + 35999.0502909 * t;
  const N = 134.9633964 + 477198.8675055 * t;
  const F = 93.272095 + 483202.0175233 * t;
  const E = 1 - 0.002516 * t;
  let longitude = 3958 * sin(119.75 + 131.849 * t) + 1962 * sin(l - F);
  let distance = 0;
  for (const [a, b, c, f, x, r] of LONG) {
    const angle = a * D + b * M + c * N + f * F;
    const scale = E ** Math.abs(b);
    longitude += x * scale * sin(angle);
    distance += r * scale * cos(angle);
  }
  let latitude = -2235 * sin(l);
  for (const [a, b, c, f, x] of LAT)
    latitude += x * E ** Math.abs(b) * sin(a * D + b * M + c * N + f * F);
  return {
    longitude: turn(l + longitude / 1e6),
    latitude: latitude / 1e6,
    distance: 385000.56 + distance / 1000,
  };
}
/** Geocentric altitude and azimuth difference's raw parts for one body. */
function horizontal(body: Place, d: number, lat: number, lon: number) {
  const tilt = 23.439291 - 0.0130042 * (d / 36525);
  const x = cos(body.latitude) * cos(body.longitude);
  const y =
    cos(tilt) * cos(body.latitude) * sin(body.longitude) -
    sin(tilt) * sin(body.latitude);
  const z =
    sin(tilt) * cos(body.latitude) * sin(body.longitude) +
    cos(tilt) * sin(body.latitude);
  const right = Math.atan2(y, x) / RAD;
  const declination = Math.asin(z) / RAD;
  const hour = 280.46061837 + 360.98564736629 * (d - 70 / 86400) + lon - right;
  return {
    altitude:
      Math.asin(
        sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hour),
      ) / RAD,
  };
}
function apart(a: Place, b: Place): number {
  return (
    Math.acos(
      sin(a.latitude) * sin(b.latitude) +
        cos(a.latitude) * cos(b.latitude) * cos(a.longitude - b.longitude),
    ) / RAD
  );
}

export interface Phase {
  /** 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter. */
  cycle: number;
  /** The lit share of the disc, 0 to 1. */
  lit: number;
}
export function moonPhase(time: Date): Phase {
  const d = days(time.getTime());
  const m = moon(d);
  const s = sun(d);
  return {
    cycle: turn(m.longitude - s.longitude) / 360,
    lit: (1 - cos(apart(m, s))) / 2,
  };
}

/** The new moon nearest to a moment. */
export function newMoon(near: Date): Date {
  let time = near.getTime();
  for (let i = 0; i < 6; i++) {
    const d = days(time);
    let gap = moon(d).longitude - sun(d).longitude;
    gap = ((((gap + 180) % 360) + 360) % 360) - 180;
    time -= (gap / 12.19075) * DAY;
    if (Math.abs(gap) < 1e-4) break;
  }
  return new Date(time);
}

export interface Spot {
  latitude: number;
  longitude: number;
}
/**
 * Sunset near a moment, or null when the sun does not set. Beyond 60° the
 * 60th parallel is used, as crescents there can stay hidden for days.
 */
const usable = ({ latitude, longitude }: Spot): Spot => ({
  latitude: Math.max(-60, Math.min(60, latitude)),
  longitude,
});
function setting(
  body: (d: number) => Place,
  from: number,
  spot: Spot,
  horizon: number,
) {
  const step = DAY / 96;
  const up = (time: number) => {
    const d = days(time);
    const place = body(d);
    const parallax =
      place.distance < 1e6 ? Math.asin(6378.14 / place.distance) / RAD : 0;
    return (
      horizontal(place, d, spot.latitude, spot.longitude).altitude -
      parallax * 0.95 -
      horizon
    );
  };
  let low = from;
  let value = up(low);
  for (let i = 0; i < 100; i++) {
    const next = low + step;
    const after = up(next);
    if (value > 0 && after <= 0) {
      let a = low;
      let b = next;
      for (let k = 0; k < 14; k++) {
        const middle = (a + b) / 2;
        if (up(middle) > 0) a = middle;
        else b = middle;
      }
      return b;
    }
    low = next;
    value = after;
  }
  return null;
}

export interface Crescent {
  visible: boolean;
  /** Yallop's value: above 0.216 easy, above −0.014 in a clear sky. */
  q: number;
  sunset: Date;
  /** Minutes between sunset and moonset. */
  lag: number;
}
/** Can the young crescent be seen on the evening of this date? */
export function crescent(date: string, where: Spot): Crescent | null {
  const spot = usable(where);
  // Local noon, by longitude.
  const noon = Date.parse(date + "T12:00Z") - (spot.longitude / 360) * DAY;
  const sunset = setting(sun, noon, spot, -0.833);
  if (sunset === null) return null;
  const moonset = setting(moon, sunset - DAY / 8, spot, -0.833);
  const lag = moonset === null ? 0 : (moonset - sunset) / 60_000;
  const hidden = { visible: false, q: -9, sunset: new Date(sunset), lag };
  // Before the new moon there is no young crescent, only the old one.
  if (lag <= 0 || lag > 300) return hidden;
  if (newMoon(new Date(sunset)).getTime() > sunset) return hidden;
  const best = sunset + (4 / 9) * (moonset! - sunset);
  const d = days(best);
  const m = moon(d);
  const s = sun(d);
  const altitude = horizontal(m, d, spot.latitude, spot.longitude).altitude;
  const arc =
    altitude - horizontal(s, d, spot.latitude, spot.longitude).altitude;
  const parallax = Math.asin(6378.14 / m.distance) / RAD;
  const half = 0.27245 * parallax * 60;
  const width =
    half * (1 + sin(altitude) * sin(parallax)) * (1 - cos(apart(m, s)));
  const q =
    (arc -
      (11.8371 - 6.3226 * width + 0.7319 * width ** 2 - 0.1018 * width ** 3)) /
    10;
  return { visible: q > -0.014, q, sunset: new Date(sunset), lag };
}
