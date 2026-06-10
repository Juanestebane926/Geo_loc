import { useReveal, revealClass } from '../hooks/useReveal'
import { useParallax } from '../hooks/useParallax'
import { ArrowIcon } from './icons'

export function Hero() {
  const [copyRef, copyRevealed] = useReveal()
  const [visRef, visRevealed] = useReveal()

  const haloA = useParallax(0.18)
  const haloB = useParallax(-0.12)
  const haloC = useParallax(0.06)
  const rings = useParallax(0.04)

  return (
    <section className="hero" id="top" data-screen-label="Hero">
      <div ref={haloA} className="halo halo-a"></div>
      <div ref={haloB} className="halo halo-b"></div>
      <div ref={haloC} className="halo halo-c"></div>
      <svg ref={rings} className="rings" width="900" height="900" viewBox="0 0 900 900" aria-hidden="true">
        <circle cx="450" cy="450" r="200" strokeWidth="1" opacity="0.5"></circle>
        <circle cx="450" cy="450" r="300" strokeWidth="1" opacity="0.32"></circle>
        <circle cx="450" cy="450" r="410" strokeWidth="1" opacity="0.18"></circle>
      </svg>

      <div className="wrap hero-inner">
        <div className="hero-grid">
          <div ref={copyRef} className="hero-copy">
            <span className={`kicker ${revealClass(copyRevealed)}`}>Acompañamiento inmobiliario consciente</span>
            <h1 className={revealClass(copyRevealed, 'd1')}>Donde la luz<br />guía tu <em className="gold-text">hogar.</em></h1>
            <p className={`lead ${revealClass(copyRevealed, 'd2')}`}>Acompañamos la búsqueda de fincas, lotes y casas campestres desde la luz y la calma. Sin direcciones imposibles: encuentra cada predio rural por su ubicación exacta en el mapa.</p>
            <div className={`hero-actions ${revealClass(copyRevealed, 'd3')}`}>
              <a className="btn btn-gold" href="#mapa">Explorar predios en el mapa
                <ArrowIcon />
              </a>
              <a className="link-soft" href="#comenzar">Comenzar mi proceso
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h9M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>

          <div ref={visRef} className={`hero-vis ${revealClass(visRevealed, 'd2')}`}>
            <div className="portal">
              <div className="portal-ring"></div>
              <div className="ph"><span>Foto · Finca bañada en luz natural<br />campo · cálido · sereno</span></div>
            </div>
            <div className="hero-badge">
              <span className="dot">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1v3M8 12v3M1 8h3M12 8h3M3.5 3.5l2 2M10.5 10.5l2 2M12.5 3.5l-2 2M5.5 10.5l-2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
              </span>
              <p><strong>Procesos sin presión.</strong> A tu ritmo, con presencia humana.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-cue"><span>Respira</span><span className="bar"></span></div>
    </section>
  )
}
