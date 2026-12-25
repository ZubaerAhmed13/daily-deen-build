/** Keep legacy device-coordinate labels out of primary navigation.
 * Coordinates remain stored for calculations and are editable in Advanced.
 * A real city name is shown only after it has been looked up or chosen.
 */
export function isUnnamedDeviceLocation(name: string): boolean {
  const trimmed = name.trim();
  return (
    /^Device location\s*\([^)]*\)$/i.test(trimmed) ||
    /^My device location$/i.test(trimmed) ||
    /^[-+\d\s.,°]+$/.test(trimmed)
  );
}

export function displayLocationName(name: string, fallback: string): string {
  return isUnnamedDeviceLocation(name) ? fallback : name;
}
