const { parseBP, parseTemp, parseAge } = require('../utils/scoring');

describe('scoring utils', () => {
  test('parseBP returns 4 for hypertensive range', () => {
    expect(parseBP('140/90')).toBe(4);
    expect(parseBP('150/70')).toBe(4);
    expect(parseBP('120/95')).toBe(4);
  });

  test('parseTemp scores fever correctly', () => {
    expect(parseTemp(101)).toBe(2);
    expect(parseTemp(100)).toBe(1);
    expect(parseTemp(98.6)).toBe(0);
  });

  test('parseAge scores age buckets', () => {
    expect(parseAge(70)).toBe(2);
    expect(parseAge(45)).toBe(1);
    expect(parseAge(25)).toBe(1); // per your current logic
  });
});
