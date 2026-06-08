import { useState } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'
import { AreaIcon, HeartIcon, PinIcon, RoomIcon } from './icons'

export function PropertyCard({ property, hidden, delay }) {
  const [ref, revealed] = useReveal()
  const [favorite, setFavorite] = useState(false)

  return (
    <article
      ref={ref}
      className={`prop ${revealClass(revealed, delay)}${hidden ? ' hide' : ''}`}
      data-cat={property.cat}
    >
      <div className="prop-media">
        <span className="prop-tagline">{property.tag}</span>
        <button
          className={`fav${favorite ? ' on' : ''}`}
          aria-label="Guardar"
          onClick={(e) => { e.preventDefault(); setFavorite((v) => !v) }}
        >
          <HeartIcon />
        </button>
        <div className="ph"><span>Foto · {property.name}<br />{property.note}</span></div>
      </div>
      <div className="prop-body">
        <div className="loc"><PinIcon /> {property.loc}</div>
        <h3>{property.name}</h3>
        <div className="prop-price">{property.price} <small>· referencial</small></div>
        <div className="prop-meta">
          <span><AreaIcon /> {property.area}</span>
          <span><RoomIcon /> {property.rooms}</span>
        </div>
      </div>
    </article>
  )
}
