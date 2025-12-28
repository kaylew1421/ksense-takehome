require('dotenv').config();
const fetch = require('node-fetch');
const fs = require('fs');
const { fetchAllPatients } = require('./api/fetchPatients');
const { parseBP, parseTemp, parseAge } = require('./utils/scoring');
const { hasDataIssue } = require('./utils/validation');

const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://assessment.ksensetech.com/api';

(async () => {
  console.log("🚀 Assessment script started...");

  if (!API_KEY) {
    console.error("❌ API key not found. Make sure it's defined in your .env file.");
    return;
  }

  try {
    const patients = await fetchAllPatients(API_KEY);
    console.log(`✅ Patients fetched: ${patients.length}`);

    const highRisk = [];
    const fever = [];
    const dataIssues = [];

    for (const p of patients) {
      const bpScore = parseBP(p.blood_pressure);
      const tempScore = parseTemp(p.temperature);
      const ageScore = parseAge(p.age);
      const totalScore = bpScore + tempScore + ageScore;

      // ✅ Collect patients with data issues
      if (hasDataIssue(p)) {
        dataIssues.push(p.patient_id);
      }

      // ✅ Collect fever patients
      if (p.temperature >= 99.6) {
        fever.push(p.patient_id);
      }

      // ✅ Only count high risk if data is valid
      if (totalScore >= 4 && !hasDataIssue(p)) {
        highRisk.push(p.patient_id);
      }
    }

    const result = {
      high_risk_patients: highRisk,
      fever_patients: fever,
      data_quality_issues: dataIssues
    };

    console.log("📤 Submitting results...");
    const res = await fetch(`${BASE_URL}/submit-assessment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      },
      body: JSON.stringify(result)
    });

    const data = await res.json();

    console.log("✅ Submission response:");
    console.dir(data, { depth: null });

    // 📝 Write to submission log
    const logContent = `Timestamp: ${new Date().toISOString()}\n\n` +
      `Submitted Data:\n${JSON.stringify(result, null, 2)}\n\n` +
      `API Response:\n${JSON.stringify(data, null, 2)}\n`;

    fs.writeFileSync('submission.log', logContent, 'utf8');
    console.log("📝 Results written to submission.log");
require('dotenv').config();
const fetch = require('node-fetch');
const fs = require('fs');
const { fetchAllPatients } = require('./api/fetchPatients');
const { parseBP, parseTemp, parseAge } = require('./utils/scoring');
const { hasDataIssue } = require('./utils/validation');

const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://assessment.ksensetech.com/api';

(async () => {
  console.log("🚀 Assessment script started...");

  if (!API_KEY) {
    console.error("❌ API key not found. Make sure it's defined in your .env file.");
    return;
  }

  try {
    const patients = await fetchAllPatients(API_KEY);
    console.log(`✅ Patients fetched: ${patients.length}`);

    const highRisk = [];
    const fever = [];
    const dataIssues = [];

    for (const p of patients) {
      const bpScore = parseBP(p.blood_pressure);
      const tempScore = parseTemp(p.temperature);
      const ageScore = parseAge(p.age);
      const totalScore = bpScore + tempScore + ageScore;

      console.log(`🧮 ${p.patient_id} → BP: ${bpScore}, Temp: ${tempScore}, Age: ${ageScore}, Total: ${totalScore}`);

      if (hasDataIssue(p)) {
        dataIssues.push(p.patient_id);
      }

      if (p.temperature >= 99.6) {
        fever.push(p.patient_id);
      }

      if (totalScore >= 4) {
        highRisk.push(p.patient_id);
      }
    }

    const result = {
      high_risk_patients: highRisk,
      fever_patients: fever,
      data_quality_issues: dataIssues
    };

    console.log("📤 Submitting results...");
    const res = await fetch(`${BASE_URL}/submit-assessment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      },
      body: JSON.stringify(result)
    });

    const data = await res.json();

    console.log("✅ Submission response:");
    console.dir(data, { depth: null });

    const logContent = `Timestamp: ${new Date().toISOString()}\n\n` +
      `Submitted Data:\n${JSON.stringify(result, null, 2)}\n\n` +
      `API Response:\n${JSON.stringify(data, null, 2)}\n`;

    fs.writeFileSync('submission.log', logContent, 'utf8');
    console.log("📝 Results written to submission.log");

  } catch (err) {
    console.error("❌ Something went wrong during assessment:", err);
  }
})();

  } catch (err) {
    console.error("❌ Something went wrong during assessment:", err);
  }
})();
