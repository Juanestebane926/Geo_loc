// Shared formatting helpers used by both the listing cards and the map popups,
// so price/coords/category render identically everywhere.

/** Format a COP price into a short "$850M" / "$1.2B" label. */
export function formatPrice(num) {
  if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`
  return `$${Math.round(num / 1_000_000)}M`
}

/** Format raw lat/lon into a human "4.63°N, 75.57°O" label. */
export function formatCoords(lat, lon) {
  const ns = lat >= 0 ? 'N' : 'S'
  const ew = lon >= 0 ? 'E' : 'O'
  return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lon).toFixed(2)}°${ew}`
}

/**
 * Derive a rural category from the area in hectares.
 *
 * The backend has no explicit "type" field — properties are pure geo points —
 * so we classify by size, matching the rural product (lotes, casas campestres,
 * fincas). No urban categories (apartments) exist here on purpose.
 */
export function getCategory(areaHectares) {
  if (areaHectares >= 20) return 'finca'
  if (areaHectares >= 1) return 'campestre'
  return 'lote'
}

/** Short tag shown on the property card media. */
export function getTag(areaHectares) {
  if (areaHectares >= 20) return 'Inversión'
  if (areaHectares >= 1) return 'Naturaleza'
  return 'Lote'
}
