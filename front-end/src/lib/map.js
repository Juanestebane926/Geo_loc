// Shared Leaflet setup, constants and geocoding so the explorer map and the
// "register property" map stay in sync and don't duplicate icon wiring.
import L from 'leaflet'

import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

// Fix Leaflet's default marker icon paths under bundlers (Vite). Done once here.
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl })

// Initial view: Eje Cafetero, Colombia — the region the agency focuses on.
export const DEFAULT_CENTER = [4.638, -75.571]
export const DEFAULT_ZOOM = 9

export const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
export const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'

// Gold pin for search results.
export const resultIcon = L.divIcon({
  className: '',
  html: '<div class="map-pin-result"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -10],
})

// Dark pin marking the search center.
export const centerIcon = L.divIcon({
  className: '',
  html: '<div class="map-pin-center"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
})

/**
 * Resolve a place name (town, vereda, zone) into coordinates using the free
 * OpenStreetMap Nominatim service, constrained to Colombia. This lets rural
 * users orient the map by name instead of having to know the exact spot.
 *
 * Returns { lat, lon, label } or null if nothing matched.
 */
export async function geocodePlace(query) {
  const url =
    'https://nominatim.openstreetmap.org/search' +
    `?format=json&limit=1&countrycodes=co&q=${encodeURIComponent(query)}`
  const res = await fetch(url, { headers: { 'Accept-Language': 'es' } })
  if (!res.ok) return null
  const data = await res.json()
  if (!data.length) return null
  return {
    lat: parseFloat(data[0].lat),
    lon: parseFloat(data[0].lon),
    label: data[0].display_name,
  }
}
