const fetch = require('node-fetch');

const BASE_URL = 'https://assessment.ksensetech.com/api';
const MAX_RETRIES = 8; // Increased from 5 to 8
const RETRY_DELAY = 1000; // Base delay in milliseconds

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, apiKey, retries = MAX_RETRIES, delay = RETRY_DELAY) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'x-api-key': apiKey }
      });

      if ([429, 500, 502, 503].includes(res.status)) {
        const waitTime = delay * Math.pow(2, i) + Math.floor(Math.random() * 500); // exponential backoff + jitter
        console.warn(`🔁 Retrying (${res.status})... attempt ${i + 1} in ${waitTime}ms`);
        await sleep(waitTime);
        continue;
      }

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      const json = await res.json();

      if (!json || typeof json !== 'object') {
        throw new Error('Invalid JSON response structure');
      }

      return json;

    } catch (err) {
      const waitTime = delay * Math.pow(2, i) + Math.floor(Math.random() * 500);
      console.error(`⚠️ Error on attempt ${i + 1}: ${err.message}`);
      await sleep(waitTime);
    }
  }

  throw new Error('❌ Failed after max retries');
}

async function fetchAllPatients(apiKey) {
  let page = 1;
  let patients = [];
  let hasNext = true;

  while (hasNext) {
    const url = `${BASE_URL}/patients?page=${page}&limit=5`;
    console.log(`📥 Fetching page ${page}...`);

    const data = await fetchWithRetry(url, apiKey);

    // Accept either "data" or "patients" array
    const pageData = Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data?.patients)
        ? data.patients
        : null;

    if (!pageData) {
      console.error(`❌ Invalid or malformed response on page ${page}:`, JSON.stringify(data, null, 2));
      throw new Error(`Invalid patient data received on page ${page}`);
    }

    patients.push(...pageData);

    // Handle pagination info
    if (data.pagination?.hasNext !== undefined) {
      hasNext = data.pagination.hasNext;
    } else if (typeof data.total_records === 'number') {
      hasNext = page * 5 < data.total_records;
    } else {
      hasNext = false;
    }

    page++;
  }

  return patients;
}

module.exports = { fetchAllPatients };
