import { useState, useEffect } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'
import { ArrowIcon } from './icons'
import { FILTERS } from '../data/properties'
import { PropertyCard } from './PropertyCard'
import { formatPrice, formatCoords, getCategory, getTag } from '../lib/format'

const DELAYS = ['d1', 'd2', 'd3']

const CAT_LABEL = { lote: 'Lote', campestre: 'Casa campestre', finca: 'Finca' }

// Adapt the geospatial backend schema to what PropertyCard expects.
function adaptProperty(p) {
  const cat = getCategory(p.areaHectares)
  return {
    id:    p.id,
    name:  p.title,
    note:  p.description ?? '',
    price: formatPrice(p.price),
    area:  `${p.areaHectares} ha`,
    rooms: CAT_LABEL[cat],
    loc:   formatCoords(p.latitude, p.longitude),
    cat,
    tag:   getTag(p.areaHectares),
  }
}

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
    <section className="section-pad bg-perla" id="propiedades" data-screen-label="Predios / Curaduría">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Predios que vibran contigo</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Fincas, lotes y casas campestres elegidos con intención</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>Una curaduría de predios rurales elegidos por su luz, su calma y su entorno. Filtra por tipo y explora a tu ritmo.</p>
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
              No fue posible cargar las propiedades. Verifica que el backend esté corriendo.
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
