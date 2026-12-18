// Offline game rules: editor test-drive changes gameplay, not account authorization.
// Real-world list prices in US dollars (rounded). A police escape pays roughly
// $40k-$250k, so entry cars take one or two runs and hypercars are long-term goals.
export const CAR_PRICES = Object.freeze({
  "mustang-rtr": 0,
  m2: 68000,
  "m4-competition": 86000,
  demon: 95000,
  "m8-competition": 140000,
  urus: 262000,
  "huracan-evo": 265000,
  svj: 520000,
  revuelto: 610000,
  valhalla: 1050000,
  huayra: 1400000,
  laferrari: 1420000,
  chiron: 3000000,
  jesko: 3000000,
  "utopia-roadster": 3400000,
  valkyrie: 3500000,
  "chiron-ss300": 3900000,
  veneno: 4500000,
  tourbillon: 4600000,
  "voiture-noire": 12500000,
});

export function isEditorTestDrive({ hostname, embedded, referrer }) {
  if (!embedded) return false;
  const host = hostname.toLowerCase();
  const local = host === "localhost" || host === "127.0.0.1";
  const preview = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--[^.]+(?:\.[^.]+)?\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /^project--[0-9a-f-]{36}-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /^live--[0-9a-f-]{36}(?:-thr_[a-z0-9]+)?\.[^.]+\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /\.(?:lovableproject\.com|lovableproject-dev\.com)$/.test(host);
  if (!local && !preview) return false;
  try {
    const parent = new URL(referrer);
    return parent.protocol === "https:" && (parent.hostname === "lovable.dev" || parent.hostname.endsWith(".lovable.dev"));
  } catch {
    return false;
  }
}

export function purchaseCar(garage, balance, carId, price) {
  if (!Number.isFinite(balance) || !Number.isFinite(price) || price < 0 || garage.owned.includes(carId) || balance < price) return null;
  return { garage: { owned: [...garage.owned, carId], selectedCar: carId }, balance: balance - price };
}