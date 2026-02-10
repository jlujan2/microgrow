const KEY = "microgrow_grows_v1";
const CROP_KEY = "microgrow_crop_types_v1";

export const DEFAULT_CROPS = [
  { id: "spicy_salad", name: "Spicy salad", days: 8, image_url: "/photos/crops/spicy_salad.png" },
  { id: "beets", name: "Beets", days: 10, image_url: "/photos/crops/beets.png" },
  { id: "peas", name: "Peas", days: 10, image_url: "/photos/crops/peas.png" },
  { id: "broccoli", name: "Broccoli", days: 9, image_url: "/photos/crops/broccoli.png" },
  { id: "radish", name: "Radish", days: 7, image_url: "/photos/crops/radish.png" },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getCropTypes() {
  const existing = load(CROP_KEY, null);
  if (existing && Array.isArray(existing) && existing.length) return existing;
  save(CROP_KEY, DEFAULT_CROPS);
  return DEFAULT_CROPS;
}

export function setCropTypes(crops) {
  save(CROP_KEY, crops);
}

export function getGrows() {
  return load(KEY, []);
}

export function setGrows(grows) {
  save(KEY, grows);
}

export function addGrow(grow) {
  const grows = getGrows();
  grows.unshift(grow);
  setGrows(grows);
  return grows;
}

export function updateGrow(id, patch) {
  const grows = getGrows().map(g => (g.id === id ? { ...g, ...patch } : g));
  setGrows(grows);
  return grows;
}

export function removeGrow(id) {
  const grows = getGrows().filter(g => g.id !== id);
  setGrows(grows);
  return grows;
}
