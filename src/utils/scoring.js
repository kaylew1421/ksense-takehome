function parseBP(bpString) {
  // Check for missing, null, or non-string input
  if (
    typeof bpString !== 'string' ||
    !bpString.includes('/') ||
    bpString.trim() === ''
  ) {
    return 0;
  }

  const [sys, dia] = bpString.split('/');
  const systolic = parseInt(sys);
  const diastolic = parseInt(dia);

  // Handle malformed numeric values
  if (isNaN(systolic) || isNaN(diastolic)) return 0;

  if (systolic >= 140 || diastolic >= 90) return 4;
  if (systolic >= 130 || diastolic >= 80) return 3;
  if (systolic >= 120 && diastolic < 80) return 2;
  if (systolic < 120 && diastolic < 80) return 1;

  return 0;
}

function parseTemp(temp) {
  if (typeof temp !== 'number' || isNaN(temp)) return 0;
  if (temp >= 101) return 2;
  if (temp >= 99.6) return 1;
  return 0;
}

function parseAge(age) {
  if (typeof age !== 'number' || isNaN(age)) return 0;
  if (age > 65) return 2;
  if (age >= 40) return 1;
  if (age < 40) return 1;
  return 0;
}

module.exports = {
  parseBP,
  parseTemp,
  parseAge
};
