/**
 * Time zones of the countries of the Organisation of Islamic Cooperation where
 * most people are Muslim. Halal food is the rule there, so the app's halal
 * check stays out of the way.
 */
const ZONES = {
  Africa:
    "Algiers Cairo Tripoli Tunis Casablanca El_Aaiun Nouakchott Dakar Bamako Banjul Conakry Freetown Niamey Ndjamena Ouagadougou Khartoum Mogadishu Djibouti",
  Asia: "Aden Amman Baghdad Bahrain Baku Beirut Bishkek Brunei Damascus Dhaka Dushanbe Gaza Hebron Jakarta Jayapura Pontianak Makassar Kabul Karachi Kuala_Lumpur Kuching Kuwait Muscat Qatar Riyadh Dubai Samarkand Tashkent Tehran Ashgabat Almaty Qyzylorda Qostanay Aqtau Aqtobe Atyrau Oral Istanbul",
  Europe: "Istanbul Tirane",
  Indian: "Comoro Maldives",
};
export function inMuslimLand(zone: string): boolean {
  const [area, city] = zone.split("/");
  return !!ZONES[area as keyof typeof ZONES]?.split(" ").includes(city);
}
