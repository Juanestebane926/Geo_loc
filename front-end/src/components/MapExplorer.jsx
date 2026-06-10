import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from 'react-leaflet'
import { useReveal, revealClass } from '../hooks/useReveal'
import { AddPropertyModal } from './AddPropertyModal'
import { formatPrice } from '../lib/format'
import {
  DEFAULT_CENTER,
  DEFAULT_ZOOM,
  TILE_URL,
  TILE_ATTRIBUTION,
  resultIcon,
  centerIcon,
  geocodePlace,
} from '../lib/map'

/** Captures map clicks to set the search center. */
function ClickToCenter({ onPick }) {
  useMapEvents({
    click(e) {
      onPick({ lat: e.latlng.lat, lon: e.latlng.lng })
    },
  })
  return null
}

/** Flies the map to a target whenever it changes (after geocoding or list click). */
function MapController({ target }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lon], target.zoom ?? 12, { duration: 0.8 })
  }, [target, map])
  return null
}

export function MapExplorer() {
  const [headRef, headRevealed] = useReveal()
  const [properties, setProperties] = useState([])
  const [showModal, setShowModal] = useState(false)

  // Search state
  const [placeQuery, setPlaceQuery] = useState('')
  const [geocoding, setGeocoding] = useState(false)
  const [searchCenter, setSearchCenter] = useState(null)
  const [radiusKm, setRadiusKm] = useState(20)
  const [searchResults, setSearchResults] = useState(null)
  const [searching, setSearching] = useState(false)
  const [notice, setNotice] = useState('')

  // Target the map should fly to (geocoded place or a clicked result).
  const [flyTarget, setFlyTarget] = useState(null)

  function loadProperties() {
    fetch('/api/v1/properties')
      .then(r => r.json())
      .then(setProperties)
      .catch(() => {})
  }

  useEffect(loadProperties, [])

  async function runSearch(center = searchCenter, radius = radiusKm) {
    if (!center) {
      setNotice('Escribe un lugar o haz clic en el mapa para elegir el centro de búsqueda.')
      return
    }
    setSearching(true)
    setNotice('')
    try {
      const res = await fetch(
        `/api/v1/properties/nearby?lat=${center.lat}&lon=${center.lon}&radiusKm=${radius}`
      )
      setSearchResults(await res.json())
    } catch {
      setSearchResults([])
    } finally {
      setSearching(false)
    }
  }

  async function handlePlaceSearch(e) {
    e.preventDefault()
    const q = placeQuery.trim()
    if (!q) return
    setGeocoding(true)
    setNotice('')
    try {
      const place = await geocodePlace(q)
      if (!place) {
        setNotice(`No encontramos "${q}". Prueba con otro pueblo o vereda, o haz clic en el mapa.`)
        return
      }
      const center = { lat: place.lat, lon: place.lon }
      setSearchCenter(center)
      setFlyTarget({ ...center, zoom: 11 })
      runSearch(center, radiusKm)
    } finally {
      setGeocoding(false)
    }
  }

  function pickOnMap(center) {
    setSearchCenter(center)
    setSearchResults(null)
    setNotice('')
  }

  function handleRadiusChange(value) {
    setRadiusKm(value)
    // Re-run automatically if a search is already showing, so the radius feels live.
    if (searchResults !== null && searchCenter) runSearch(searchCenter, value)
  }

  function focusProperty(p) {
    setFlyTarget({ lat: p.latitude, lon: p.longitude, zoom: 14 })
  }

  function clearSearch() {
    setSearchCenter(null)
    setSearchResults(null)
    setPlaceQuery('')
    setNotice('')
    setFlyTarget({ lat: DEFAULT_CENTER[0], lon: DEFAULT_CENTER[1], zoom: DEFAULT_ZOOM })
  }

  const displayProperties = searchResults ?? properties
  const isResultView = searchResults !== null

  return (
    <section className="section-pad" id="mapa" data-screen-label="Explorador geoespacial">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Explorador geoespacial</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Encuentra predios por ubicación, no por dirección</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>
            En el campo no hay calles ni nomenclatura. Busca por pueblo o vereda, ajusta el radio y
            descubre cada finca o lote exactamente donde está.
          </p>
        </div>

        {/* Search bar — always visible, the primary action of the page */}
        <form className={`map-search-bar ${revealClass(headRevealed, 'd2')}`} onSubmit={handlePlaceSearch}>
          <div className="map-search-field">
            <span className="map-search-ic" aria-hidden="true">🔍</span>
            <input
              type="text"
              placeholder="Busca un pueblo, vereda o zona (ej. Salento, Quindío)"
              value={placeQuery}
              onChange={e => setPlaceQuery(e.target.value)}
              aria-label="Buscar lugar"
            />
          </div>
          <label className="map-radius">
            Radio <strong>{radiusKm} km</strong>
            <input
              type="range"
              min="1"
              max="200"
              value={radiusKm}
              onChange={e => handleRadiusChange(Number(e.target.value))}
            />
          </label>
          <button type="submit" className="btn btn-gold" disabled={geocoding || searching}>
            {geocoding || searching ? 'Buscando…' : 'Buscar predios'}
          </button>
        </form>

        {notice && <p className="map-notice">{notice}</p>}

        <div className={`map-explorer-body ${revealClass(headRevealed, 'd3')}`}>
          {/* Map */}
          <div className="map-section-wrap" style={{ cursor: 'crosshair' }}>
            <MapContainer center={DEFAULT_CENTER} zoom={DEFAULT_ZOOM} style={{ height: '100%', width: '100%' }}>
              <TileLayer attribution={TILE_ATTRIBUTION} url={TILE_URL} />
              <ClickToCenter onPick={pickOnMap} />
              <MapController target={flyTarget} />

              {searchCenter && (
                <Circle
                  center={[searchCenter.lat, searchCenter.lon]}
                  radius={radiusKm * 1000}
                  pathOptions={{ color: '#b9974f', fillColor: '#d9cba3', fillOpacity: 0.15, weight: 2 }}
                />
              )}
              {searchCenter && <Marker position={[searchCenter.lat, searchCenter.lon]} icon={centerIcon} />}

              {displayProperties.map(p => (
                <Marker
                  key={p.id}
                  position={[p.latitude, p.longitude]}
                  icon={isResultView ? resultIcon : new L.Icon.Default()}
                >
                  <Popup>
                    <strong style={{ fontFamily: 'var(--serif)', fontSize: '15px' }}>{p.title}</strong>
                    <br />
                    <span style={{ color: '#b9974f', fontWeight: 600 }}>{formatPrice(p.price)}</span>
                    {' · '}
                    {p.areaHectares} ha
                    {p.distanceKm != null && (
                      <>
                        <br />
                        <span style={{ color: '#7b7873', fontSize: '12px' }}>
                          📍 a {p.distanceKm} km del punto
                        </span>
                      </>
                    )}
                    {p.description && (
                      <>
                        <br />
                        <span style={{ color: '#7b7873', fontSize: '12px' }}>{p.description}</span>
                      </>
                    )}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            {!searchCenter && (
              <div className="map-hint-chip">📍 También puedes hacer clic en el mapa para elegir el centro</div>
            )}
          </div>

          {/* Results list, synced with the pins */}
          <aside className="map-results">
            <div className="map-results-head">
              {isResultView ? (
                <>
                  <strong>
                    {searchResults.length} predio{searchResults.length !== 1 ? 's' : ''}
                  </strong>
                  <button type="button" className="map-results-clear" onClick={clearSearch}>
                    Ver todos
                  </button>
                </>
              ) : (
                <strong>{properties.length} predios disponibles</strong>
              )}
            </div>

            {isResultView && searchResults.length === 0 ? (
              <div className="map-results-empty">
                <p>No encontramos predios en este radio.</p>
                <p className="map-results-empty-hint">Prueba ampliando el radio o moviendo el centro.</p>
              </div>
            ) : (
              <ul className="map-results-list">
                {displayProperties.map(p => (
                  <li key={p.id}>
                    <button type="button" className="map-result-item" onClick={() => focusProperty(p)}>
                      <span className="map-result-title">{p.title}</span>
                      <span className="map-result-meta">
                        {formatPrice(p.price)} · {p.areaHectares} ha
                        {p.distanceKm != null && <> · a {p.distanceKm} km</>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>

        {/* Publisher flow — clearly separated from the buyer search above */}
        <div className={`map-publish ${revealClass(headRevealed, 'd3')}`}>
          <div>
            <strong>¿Tienes un predio rural para publicar?</strong>
            <p>Marca su ubicación exacta en el mapa — sin formularios de dirección.</p>
          </div>
          <button className="btn btn-ghost" onClick={() => setShowModal(true)}>
            + Publicar un predio
          </button>
        </div>
      </div>

      {showModal && (
        <AddPropertyModal
          onClose={() => setShowModal(false)}
          onSaved={() => { setShowModal(false); loadProperties() }}
        />
      )}
    </section>
  )
}
