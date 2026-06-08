import { useReveal, revealClass } from '../hooks/useReveal'

export function Testimonial() {
  const [ref, revealed] = useReveal()

  return (
    <section className="section-pad" data-screen-label="Testimonio">
      <div className="wrap">
        <div ref={ref} className={`quote-wrap ${revealClass(revealed)}`}>
          <span className="quote-mark">"</span>
          <blockquote>Por primera vez sentí que comprar mi casa fue un acto de <span className="gold-text">calma</span>, no de estrés. Me acompañaron con una claridad que cambió todo.</blockquote>
          <div className="quote-author">Daniela R. · Su nuevo hogar, 2025</div>
        </div>
      </div>
    </section>
  )
}
