import { useReveal, revealClass } from '../hooks/useReveal'

const TAGS = ['Cálidas', 'Conscientes', 'Profesionales', 'Presentes']

export function About() {
  const [visRef, visRevealed] = useReveal()
  const [copyRef, copyRevealed] = useReveal()

  return (
    <section className="section-pad bg-perla" id="nosotras" data-screen-label="Nosotras">
      <div className="wrap">
        <div className="story">
          <div ref={visRef} className={`story-vis ${revealClass(visRevealed, 'd1')}`}>
            <div className="story-portal">
              <div className="ph"><span>Foto · Vivianne y Lina<br />luz suave · natural · cercana</span></div>
            </div>
            <div className="story-sig">
              <div className="names">Vivianne &amp; Lina</div>
              <div className="role">Fundadoras</div>
            </div>
          </div>
          <div ref={copyRef} className="story-copy">
            <span className={`kicker ${revealClass(copyRevealed)}`}>Nuestra historia</span>
            <h2 className={revealClass(copyRevealed, 'd1')}>Unidas por propósito y visión</h2>
            <blockquote className={revealClass(copyRevealed, 'd2')}>"Un hogar no se elige desde la prisa, sino desde la claridad y la vibración correcta."</blockquote>
            <p className={`body ${revealClass(copyRevealed, 'd3')}`}>Somos Vivianne y Lina. Creemos que acompañar un proceso inmobiliario es acompañar un momento de vida. Por eso no vendemos espacios: cuidamos personas, escuchamos intenciones y sostenemos cada decisión con calma y presencia.</p>
            <div className={`story-tags ${revealClass(copyRevealed, 'd3')}`}>
              {TAGS.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
