const ergastBase = 'https://ergast.com/api/f1'; // Free historical results API
// Optionally also point to OpenF1 if telemetry exists

/**
 * Fetch last 5 years of race results
 */
async function fetchRaceResults() {
  const currentYear = new Date().getFullYear();
  const promises = [];

  for (let year = currentYear‑5; year < currentYear; year++) {
    // 885 format = race results
    promises.push(fetch(`${ergastBase}/${year}.json`).then(res => res.json()));
  }

  const data = await Promise.all(promises);
  return data;
}

/**
 * Fetch telemetry for a given year & round.
 * NOTE: Replace with an API that provides telemetry (OpenF1 or your own archive).
 */
async function fetchTelemetry(year, round) {
  const url = `https://openf1.org/api/v1/${year}/${round}/telemetry`; // sample path
  const resp = await fetch(url).then(res => res.json());
  return resp;
}
