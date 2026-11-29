/** Three SphereGeometry: Greenwich at +X, north at +Y, east toward -Z. */
export function latLonToPosition(latitude: number, longitude: number, radius = 2): [number, number, number] {
  const lat = latitude * Math.PI / 180;
  const lon = longitude * Math.PI / 180;
  return [radius * Math.cos(lat) * Math.cos(lon), radius * Math.sin(lat), -radius * Math.cos(lat) * Math.sin(lon)];
}
export const MIN_DISTANCE = 4.6;
export const MAX_DISTANCE = 10;
export function clampDistance(distance: number) { return Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, distance)); }
