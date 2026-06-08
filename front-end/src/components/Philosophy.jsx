import { useReveal, revealClass } from '../hooks/useReveal'

function CrossIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="#b9b5ad" strokeWidth="1.2" />
      <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="#b9b5ad" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="#b9974f" strokeWidth="1.2" />
      <path d="M5 8l2 2 4-4.5" stroke="#b9974f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

const COLD_POINTS = [
  'Tácticas de venta y urgencia constante',
  'Decisiones tomadas desde la ansiedad',
  'Trato impersonal, una más en la fila',
]

const WARM_POINTS = [
  'Acompañamiento cálido, a tu propio ritmo',
  'Claridad y consciencia en cada paso',
  'Una relación humana, no una transacción',
]

export function Philosophy() {
  const [headRef, headRevealed] = useReveal()
  const [gridRef, gridRevealed] = useReveal()

  return (
    <section className="section-pad" id="filosofia" data-screen-label="Filosofía / Contraste">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>El cambio de energía</span>
          <h2 className={revealClass(headRevealed, 'd1')}>El mercado va de prisa.<br />Tu hogar merece calma.</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>Comprar o vender no debería sentirse como una transacción fría. Cambiamos la urgencia por presencia, y los números por claridad.</p>
        </div>

        <div ref={gridRef} className="contrast-grid">
          <div className={`ccard cold ${revealClass(gridRevealed, 'd1')}`}>
            <span className="tag">El camino habitual</span>
            <h3>Ruido, prisa y presión</h3>
            <ul>
              {COLD_POINTS.map((point) => (
                <li key={point}><span className="ic"><CrossIcon /></span>{point}</li>
              ))}
            </ul>
          </div>
          <div className={`ccard warm ${revealClass(gridRevealed, 'd2')}`}>
            <span className="glow"></span>
            <span className="tag">La experiencia eLeVé</span>
            <h3>Luz, presencia y claridad</h3>
            <ul>
              {WARM_POINTS.map((point) => (
                <li key={point}><span className="ic"><CheckIcon /></span>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
