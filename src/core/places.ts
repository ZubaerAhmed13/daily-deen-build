import type { Location } from "./types.ts";
export interface Place extends Location {
  id: number;
  country: string;
  countryCode: string;
  region: string;
  population: number;
  searchText: string;
  names: string[];
}
type Row = [
  number,
  string,
  string,
  string,
  string,
  string,
  number,
  number,
  string,
  number,
];
const normalize = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
export function createPlaceIndex(data: {
  version: number;
  rows: Row[];
}): Place[] {
  if (data.version !== 1 || !Array.isArray(data.rows))
    throw Error("The city list could not be read. Use coordinates instead.");
  const countries = new Intl.DisplayNames(["en"], { type: "region" });
  const duplicates = new Map<string, number>();
  const identity = (name: string, code: string) => `${code}:${normalize(name)}`;
  for (const row of data.rows) {
    const key = identity(row[1], row[4]);
    duplicates.set(key, (duplicates.get(key) ?? 0) + 1);
  }
  return data.rows.map(
    ([
      id,
      name,
      ascii,
      aliases,
      code,
      region,
      latitude,
      longitude,
      timeZone,
      population,
    ]) => {
      const country = countries.of(code) ?? code;
      const names = [
        ...new Set([name, ascii, ...aliases.split(",")].map(normalize)),
      ];
      return {
        id,
        name: (duplicates.get(identity(name, code))! > 1 &&
        region &&
        normalize(region) !== normalize(name)
          ? `${name}, ${region}, ${country}`
          : `${name}, ${country}`
        ).slice(0, 120),
        country,
        countryCode: code,
        region,
        latitude,
        longitude,
        timeZone,
        population,
        names,
        searchText: normalize(
          `${name} ${ascii} ${aliases} ${country} ${code} ${region}`,
        ),
      };
    },
  );
}
export function searchPlaces(
  places: Place[],
  query: string,
  countryCode = "",
): Place[] {
  const q = normalize(query).slice(0, 120);
  if (q.length < 2) return [];
  const tokens = q.split(" ");
  return places
    .filter(
      (p) =>
        (!countryCode || p.countryCode === countryCode) &&
        tokens.every((t) => p.searchText.includes(t)),
    )
    .map((p) => ({
      p,
      rank: p.names.includes(q)
        ? 0
        : p.names.some((n) => n.startsWith(q))
          ? 1
          : 2,
    }))
    .sort(
      (a, b) =>
        a.rank - b.rank || b.p.population - a.p.population || a.p.id - b.p.id,
    )
    .slice(0, 8)
    .map((r) => r.p);
}
