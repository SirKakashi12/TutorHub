import { getDistanceInMeters } from '@/utils/distance';

describe('getDistanceInMeters', () => {
  test('returns zero for identical coordinates', () => {
    expect(getDistanceInMeters(10, 20, 10, 20)).toBe(0);
  });

  test('returns a reasonable distance for a known coordinate pair', () => {
    expect(getDistanceInMeters(0, 0, 0, 1)).toBeCloseTo(111194.9, 0);
  });

  test('returns distance in meters', () => {
    const distance = getDistanceInMeters(0, 0, 0, 0.001);
    expect(distance).toBeGreaterThan(100);
    expect(distance).toBeLessThan(120);
  });
});
