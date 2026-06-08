import { useState, useEffect } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'
import { ArrowIcon } from './icons'
import { FILTERS } from '../data/properties'
import { PropertyCard } from './PropertyCard'

const DELAYS = ['d1', 'd2', 'd3']

// --- helpers para adaptar el schema del backend al que espera PropertyCard ---

function formatPrice(num) {
  if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`
  return `$${Math.round(num / 1_000_000)}M`
}

function getCategory(areaHectares) {
  if (areaHectares >= 20) return 'inversion'
  if (areaHectares >= 1)  return 'campestre'
  return 'casa'
}

function formatCoords(lat, lon) {
  const ns = lat >= 0 ? 'N' : 'S'
  const ew = lon >= 0 ? 'E' : 'O'
  return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lon).toFixed(2)}°${ew}`
}

function adaptProperty(p) {
  return {
    id:    p.id,
    name:  p.title,
    note:  p.description ?? '',
    price: formatPrice(p.price),
    area:  `${p.areaHectares} ha`,
    rooms: '—',
    loc:   formatCoords(p.latitude, p.longitude),
    cat:   getCategory(p.areaHectares),
    tag:   p.areaHectares >= 20 ? 'Inversión' : 'Naturaleza',
  }
}

// ---------------------------------------------------------------------------

export function Properties() {
  const [headRef, headRevealed] = useReveal()
  const [filter, setFilter] = useState('todos')
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/v1/properties')
      .then(r => {
        if (!r.ok) throw new Error(r.status)
        return r.json()
      })
      .then(data => setProperties(data.map(adaptProperty)))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const visible = properties.filter(
    p => filter === 'todos' || p.cat === filter
  )

  return (
    <section className="section-pad" id="propiedades" data-screen-label="Espacios / Explorador">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Espacios que vibran contigo</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Encuentra el lugar correcto, en el momento correcto</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>Una curaduría de hogares elegidos por su luz, su calma y su carácter. Filtra y explora a tu ritmo.</p>
        </div>

        <div className={`filters ${revealClass(headRevealed, 'd2')}`} id="filters">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`chip${filter === f.value ? ' active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="props" id="props">
          {loading && (
            <p style={{ textAlign: 'center', opacity: 0.5, gridColumn: '1/-1' }}>
              Cargando propiedades…
            </p>
          )}
          {error && (
            <p style={{ textAlign: 'center', opacity: 0.5, gridColumn: '1/-1' }}>
              No fue posible cargar las propiedades. Verificá que el backend esté corriendo.
            </p>
          )}
          {!loading && !error && visible.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              hidden={false}
              delay={DELAYS[i % 3]}
            />
          ))}
        </div>

        <div className="props-foot reveal in">
          <a className="btn btn-ghost" href="#comenzar">Ver toda la colección con un asesor
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
