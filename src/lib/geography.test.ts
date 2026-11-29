import { describe, it, expect } from 'vitest';
import { latLonToPosition, clampDistance } from './geography';
import { destinations, filterDestinations } from '@/data/destinations';
describe('geographic placement', () => {
  for (const [name, lat, lon, expected] of [
    ['London',51.5074,-.1278,[1.2448,1.5654,.0028]],
    ['New York',40.7128,-74.006,[.4177,1.3045,1.4573]],
    ['Tokyo',35.6762,139.6503,[-1.2387,1.1664,-1.0524]],
    ['Sydney',-33.8688,151.2093,[-1.4547,-1.1146,-.7993]],
  ] as const) {
    it(`places ${name} at its real coordinates`, () => {
      const actual = latLonToPosition(lat,lon);
      expected.forEach((value, axis) => expect(actual[axis]).toBeCloseTo(value, 2));
      expect(Math.hypot(...actual)).toBeCloseTo(2,10);
    });
  }
  it('uses sensible zoom boundaries', () => { expect(clampDistance(1)).toBe(4.6); expect(clampDistance(100)).toBe(10); });
  it('includes all 18 requested destinations with unique IDs', () => { expect(destinations).toHaveLength(18); expect(new Set(destinations.map(d=>d.id)).size).toBe(18); });
  it('searches destination names', () => { expect(filterDestinations('Tokyo').map(d=>d.id)).toEqual(['tokyo']); });
  it('searches countries', () => { expect(filterDestinations('Japan').map(d=>d.id)).toEqual(['tokyo','kyoto']); });
  it('filters markers and suggestions by category', () => { expect(filterDestinations('Japan','Beaches')).toEqual([]); expect(filterDestinations('','Beaches').map(d=>d.id)).toEqual(['bali','sydney','goa']); });
});
