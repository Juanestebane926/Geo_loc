import { useState } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'
import { ArrowIcon } from './icons'
import { FILTERS, PROPERTIES } from '../data/properties'
import { PropertyCard } from './PropertyCard'

const DELAYS = ['d1', 'd2', 'd3']

export function Properties() {
  const [headRef, headRevealed] = useReveal()
  const [filter, setFilter] = useState('todos')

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
          {PROPERTIES.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              hidden={filter !== 'todos' && property.cat !== filter}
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
