import { useReveal, revealClass } from '../hooks/useReveal'

const STEPS = [
  { node: 'I', title: 'Conversación inicial', text: 'Nos encontramos para escucharte. Entendemos tu momento, tu energía y lo que buscas habitar.' },
  { node: 'II', title: 'Claridad y curaduría', text: 'Seleccionamos con intención. Te mostramos solo lo que vibra con tu propósito y tu vida.' },
  { node: 'III', title: 'Tu nuevo hogar', text: 'Te acompañamos hasta el final del proceso, con presencia y calma en cada detalle.' },
]

const DELAYS = ['d1', 'd2', 'd3']

export function Process() {
  const [headRef, headRevealed] = useReveal()
  const [stepsRef, stepsRevealed] = useReveal()

  return (
    <section className="section-pad bg-lav" id="proceso" data-screen-label="Proceso">
      <div className="wrap">
        <div ref={headRef} className="section-head">
          <span className={`kicker center ${revealClass(headRevealed)}`}>Tu camino, paso a paso</span>
          <h2 className={revealClass(headRevealed, 'd1')}>Un proceso que respira contigo</h2>
          <p className={`lead ${revealClass(headRevealed, 'd2')}`}>Tres momentos pensados para que cada decisión llegue desde la claridad, nunca desde la prisa.</p>
        </div>
        <div ref={stepsRef} className="steps">
          {STEPS.map((step, i) => (
            <div key={step.node} className={`step ${revealClass(stepsRevealed, DELAYS[i])}`}>
              <div className="step-node">{step.node}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
