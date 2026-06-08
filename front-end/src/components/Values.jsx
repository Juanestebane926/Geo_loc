import { useReveal, revealClass } from '../hooks/useReveal'

const VALUES = [
  {
    num: '01',
    title: 'Procesos sin presión',
    text: 'Avanzas a tu ritmo. Sin urgencias fabricadas ni decisiones forzadas.',
    icon: (
      <svg className="vicon" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="20" stroke="#d9cba3" strokeWidth="1.2" />
        <path d="M28 18v20M18 28h20" stroke="#b9974f" strokeWidth="1.3" strokeLinecap="round" opacity="0" />
        <circle cx="28" cy="28" r="6" stroke="#b9974f" strokeWidth="1.3" />
        <circle cx="28" cy="28" r="1.6" fill="#b9974f" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Claridad en cada paso',
    text: 'Información transparente y honesta para que decidas con plena consciencia.',
    icon: (
      <svg className="vicon" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="20" stroke="#d9cba3" strokeWidth="1.2" />
        <path d="M20 28l5 5 11-12" stroke="#b9974f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Acompañamiento humano',
    text: 'Personas reales, presentes y atentas a lo que de verdad importa para ti.',
    icon: (
      <svg className="vicon" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="20" stroke="#d9cba3" strokeWidth="1.2" />
        <circle cx="28" cy="23" r="5" stroke="#b9974f" strokeWidth="1.3" />
        <path d="M19 38c1.5-5 5-7.5 9-7.5s7.5 2.5 9 7.5" stroke="#b9974f" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Marca con propósito',
    text: 'Cada acompañamiento nace de una intención: elevar la forma de habitar.',
    icon: (
      <svg className="vicon" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="20" stroke="#d9cba3" strokeWidth="1.2" />
        <path d="M28 16l2.8 7.4L38 26l-7.2 2.6L28 36l-2.8-7.4L18 26l7.2-2.6z" stroke="#b9974f" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const DELAYS = ['d1', 'd2', 'd3', 'd4']

export function Values() {
  const [headRef, headRevealed] = useReveal()
  const [gridRef, gridRevealed] = useReveal()

  return (
    <section className="section-pad bg-perla" data-screen-label="Propuesta de valor">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Lo que nos hace diferentes</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Cuatro principios que iluminan el camino</h2>
        </div>
        <div ref={gridRef} className="value-grid">
          {VALUES.map((value, i) => (
            <div key={value.num} className={`vcard ${revealClass(gridRevealed, DELAYS[i])}`}>
              <div className="vnum">{value.num}</div>
              {value.icon}
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
