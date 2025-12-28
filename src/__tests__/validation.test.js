const {
  isInvalidBloodPressure,
  isInvalidTemperature,
  isInvalidAge,
  hasDataIssue,
} = require('../utils/validation');

describe('validation utils', () => {
  test('isInvalidBloodPressure flags invalid blood pressure formats', () => {
    expect(isInvalidBloodPressure('')).toBe(true);
    expect(isInvalidBloodPressure('120')).toBe(true);
    expect(isInvalidBloodPressure('120-80')).toBe(true);
    expect(isInvalidBloodPressure('abc/80')).toBe(true);
    expect(isInvalidBloodPressure('120/80')).toBe(false);
  });

  test('isInvalidTemperature flags null, undefined, non-number, and NaN', () => {
    expect(isInvalidTemperature(null)).toBe(true);
    expect(isInvalidTemperature(undefined)).toBe(true);
    expect(isInvalidTemperature('99.1')).toBe(true);
    expect(isInvalidTemperature(NaN)).toBe(true);
    expect(isInvalidTemperature(99.1)).toBe(false);
  });

  test('isInvalidAge flags null, undefined, non-number, NaN, and out-of-range values', () => {
    expect(isInvalidAge(null)).toBe(true);
    expect(isInvalidAge(undefined)).toBe(true);
    expect(isInvalidAge('')).toBe(true);
    expect(isInvalidAge('30')).toBe(true);
    expect(isInvalidAge(NaN)).toBe(true);
    expect(isInvalidAge(-1)).toBe(true);
    expect(isInvalidAge(130)).toBe(true);
    expect(isInvalidAge(30)).toBe(false);
  });

  test('hasDataIssue returns true if any critical field is invalid', () => {
    const ok = { blood_pressure: '120/80', temperature: 98.6, age: 30 };
    const badBP = { blood_pressure: '120', temperature: 98.6, age: 30 };
    const badTemp = { blood_pressure: '120/80', temperature: null, age: 30 };
    const badAge = { blood_pressure: '120/80', temperature: 98.6, age: -5 };

    expect(hasDataIssue(ok)).toBe(false);
    expect(hasDataIssue(badBP)).toBe(true);
    expect(hasDataIssue(badTemp)).toBe(true);
    expect(hasDataIssue(badAge)).toBe(true);
  });
});
