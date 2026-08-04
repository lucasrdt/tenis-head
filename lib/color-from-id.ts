const PALETTE = [
  "#f97316",
  "#0ea5e9",
  "#dc2626",
  "#f472b6",
  "#171717",
  "#22c55e",
  "#a855f7",
  "#2563eb",
  "#eab308",
  "#c084fc",
  "#b91c1c",
  "#f43f5e",
  "#14b8a6",
  "#8b5cf6",
  "#ca8a04",
  "#84cc16",
];

/**
 * Deterministic accent color for the product image placeholder, derived from
 * its id. Keeps the catalog visually distinct without storing a cosmetic
 * field in the database — becomes unnecessary once real photos are uploaded.
 */
export function colorFromId(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }
  const index = Math.abs(hash) % PALETTE.length;
  return PALETTE[index];
}
