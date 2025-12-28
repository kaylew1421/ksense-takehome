function isInvalidBloodPressure(bp) {
  return (
    typeof bp !== 'string' ||
    !bp.includes('/') ||
    bp.trim() === '' ||
    !/^\d+\/\d+$/.test(bp)
  );
}

function isInvalidTemperature(temp) {
  return (
    temp === null ||
    temp === undefined ||
    typeof temp !== 'number' ||
    Number.isNaN(temp)
  );
}

function isInvalidAge(age) {
  return (
    age === null ||
    age === undefined ||
    typeof age !== 'number' ||
    Number.isNaN(age) ||
    age < 0 ||
    age > 120
  );
}

function hasDataIssue(patient) {
  return (
    isInvalidBloodPressure(patient.blood_pressure) ||
    isInvalidTemperature(patient.temperature) ||
    isInvalidAge(patient.age)
  );
}

module.exports = {
  isInvalidBloodPressure,
  isInvalidTemperature,
  isInvalidAge,
  hasDataIssue
};
