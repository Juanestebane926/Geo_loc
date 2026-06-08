import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useReveal, revealClass } from '../hooks/useReveal'
import { AddPropertyModal } from './AddPropertyModal'

// Leaflet + Vite gotcha: Vite transforma los paths de assets y rompe los
// íconos por defecto. Hay que sobreescribir la resolución manualmente.
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl })

export function MapExplorer() {
  const [headRef, headRevealed] = useReveal()
  const [properties, setProperties] = useState([])
  const [showModal, setShowModal] = useState(false)

  function loadProperties() {
    fetch('/api/v1/properties')
      .then(r => r.json())
      .then(setProperties)
      .catch(() => {})
  }

  useEffect(loadProperties, [])

  return (
    <section className="section-pad" id="mapa">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Explorador geoespacial</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Cada predio, en su lugar exacto</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>
            Sin formularios de dirección. Cada propiedad existe en sus coordenadas reales —
            click sobre el pin para explorarla.
          </p>
        </div>

        <div className={`map-section-wrap ${revealClass(headRevealed, 'd2')}`}>
          <MapContainer
            center={[4.638, -75.571]}
            zoom={9}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {properties.map(p => (
              <Marker key={p.id} position={[p.latitude, p.longitude]}>
                <Popup>
                  <strong style={{ fontFamily: 'var(--serif)', fontSize: '15px' }}>{p.title}</strong>
                  <br />
                  <span style={{ color: 'var(--dorado-rich)', fontWeight: 600 }}>
                    ${Math.round(p.price / 1_000_000)}M
                  </span>
                  {' · '}
                  {p.areaHectares} ha
                  {p.description && (
                    <>
                      <br />
                      <span style={{ color: 'var(--grafito-soft)', fontSize: '12px' }}>
                        {p.description}
                      </span>
                    </>
                  )}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className={`map-section-cta ${revealClass(headRevealed, 'd3')}`}>
          <button className="btn btn-gold" onClick={() => setShowModal(true)}>
            + Registrar nueva propiedad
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
