const API_BASE = "http://localhost:8000";

export async function getLatest() {
  const res = await fetch(`${API_BASE}/readings/latest`);
  return res.json();
}

export async function getSeries(deviceId, sensor) {
  const res = await fetch(
    `${API_BASE}/readings?device_id=${encodeURIComponent(deviceId)}&sensor=${encodeURIComponent(sensor)}&limit=500`
  );
  return res.json();
}

export async function postReading(reading) {
  const res = await fetch(`${API_BASE}/readings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reading),
  });
  return res.json();
}
