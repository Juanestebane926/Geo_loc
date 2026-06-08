import { useEffect, useRef, useState } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'
import { useParallax } from '../hooks/useParallax'

const TOTAL_STEPS = 3

const INTENCION_OPTIONS = [
  { value: 'Comprar un hogar', icon: <path d="M3 8l6-5 6 5M5 7.5V15h8V7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /> },
  { value: 'Vender mi propiedad', icon: <path d="M9 14V4M5 8l4-4 4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /> },
  { value: 'Invertir con propósito', icon: <path d="M3 13l4-4 3 3 5-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /> },
  { value: 'Solo explorar por ahora', icon: <><circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.3" /><path d="M12 12l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></> },
]

const RITMO_OPTIONS = [
  { value: 'Con calma, sin prisa', icon: <><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.3" /><path d="M9 6v3l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></> },
  { value: 'Estoy explorando ideas', icon: <><path d="M9 2v2M9 14v2M2 9h2M14 9h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><circle cx="9" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.3" /></> },
  { value: 'Tengo un objetivo claro', icon: <><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.3" /><circle cx="9" cy="9" r="2.2" fill="currentColor" /></> },
  { value: 'Necesito orientación', icon: <><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.3" /><path d="M9 12.5v.01M7.2 7a1.8 1.8 0 113.3 1c-.5.7-1.3.9-1.3 1.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></> },
]

function OptionGroup({ options, selected, onSelect }) {
  return (
    <div className="ob-options">
      {options.map((opt) => (
        <button
          key={opt.value}
          className={`ob-opt${selected === opt.value ? ' sel' : ''}`}
          onClick={() => onSelect(opt.value)}
        >
          <span className="oi"><svg width="18" height="18" viewBox="0 0 18 18" fill="none">{opt.icon}</svg></span>
          {opt.value}
        </button>
      ))}
    </div>
  )
}

export function Onboarding() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ intencion: '', ritmo: '', name: '', contact: '', note: '' })
  const [errors, setErrors] = useState({ name: false, contact: false })
  const advanceTimer = useRef(null)

  const haloA = useParallax(0.1)
  const haloB = useParallax(-0.08)

  useEffect(() => () => clearTimeout(advanceTimer.current), [])

  function selectOption(group, value) {
    setData((d) => ({ ...d, [group]: value }))
    clearTimeout(advanceTimer.current)
    advanceTimer.current = setTimeout(() => {
      setStep((s) => (s < TOTAL_STEPS - 1 ? s + 1 : s))
    }, 320)
  }

  function updateField(field, value) {
    setData((d) => ({ ...d, [field]: value }))
    setErrors((err) => ({ ...err, [field]: false }))
  }

  function validate() {
    const name = data.name.trim()
    const contact = data.contact.trim()
    setErrors({ name: !name, contact: !contact })
    return Boolean(name) && Boolean(contact)
  }

  function handleNext() {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1)
      return
    }
    if (!validate()) return
    setStep(TOTAL_STEPS)
  }

  function handleBack() {
    if (step > 0) setStep(step - 1)
  }

  const done = step >= TOTAL_STEPS
  const firstName = data.name.trim().split(' ')[0]
  const doneMessage = done
    ? `Recibimos tu intención de ${data.intencion ? `"${data.intencion.toLowerCase()}"` : 'comenzar'}. Te escribiremos pronto a ${data.contact} para empezar, desde la calma.`
    : ''

  return (
    <section className="section-pad bg-lav cierre" id="comenzar" data-screen-label="Comenzar / Onboarding">
      <div ref={haloA} className="halo halo-a" style={{ top: '-260px', right: '-120px', opacity: 0.7 }}></div>
      <div ref={haloB} className="halo halo-b" style={{ bottom: '-300px', left: '-160px' }}></div>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker center reveal in">Luz para cada decisión</span>
          <h2 className="reveal in d1">Comienza tu proceso, desde la calma</h2>
          <p className="lead reveal in d2">Cuéntanos en un momento qué buscas. Sin compromiso, sin presión — solo el inicio de una conversación.</p>
        </div>

        <div className="onboard-shell reveal in d2" id="onboard">
          <div className="onboard-progress" id="progress">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`pdot${i <= Math.min(step, TOTAL_STEPS - 1) ? ' on' : ''}`}></span>
            ))}
          </div>

          <div className={`ob-step${step === 0 ? ' active' : ''}`} data-step="0">
            <div className="ob-q">
              <h3>¿Qué te trae hoy?</h3>
              <p>Elige lo que más resuene contigo en este momento.</p>
            </div>
            <OptionGroup options={INTENCION_OPTIONS} selected={data.intencion} onSelect={(v) => selectOption('intencion', v)} />
          </div>

          <div className={`ob-step${step === 1 ? ' active' : ''}`} data-step="1">
            <div className="ob-q">
              <h3>¿Cómo es el ritmo ideal para ti?</h3>
              <p>Respetamos tu tiempo. Esto nos ayuda a acompañarte mejor.</p>
            </div>
            <OptionGroup options={RITMO_OPTIONS} selected={data.ritmo} onSelect={(v) => selectOption('ritmo', v)} />
          </div>

          <div className={`ob-step${step === 2 ? ' active' : ''}`} data-step="2">
            <div className="ob-q">
              <h3>¿A dónde enviamos tu luz?</h3>
              <p>Te escribimos para iniciar la conversación, a tu ritmo.</p>
            </div>
            <div className="ob-fields">
              <div className={`field${errors.name ? ' err' : ''}`} id="f-name">
                <label htmlFor="in-name">Tu nombre</label>
                <input
                  id="in-name"
                  type="text"
                  placeholder="¿Cómo te llamas?"
                  autoComplete="name"
                  value={data.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                <div className="msg">Cuéntanos tu nombre para acompañarte.</div>
              </div>
              <div className={`field${errors.contact ? ' err' : ''}`} id="f-contact">
                <label htmlFor="in-contact">WhatsApp o correo</label>
                <input
                  id="in-contact"
                  type="text"
                  placeholder="Tu mejor canal de contacto"
                  autoComplete="email"
                  value={data.contact}
                  onChange={(e) => updateField('contact', e.target.value)}
                />
                <div className="msg">Necesitamos un canal para escribirte.</div>
              </div>
              <div className="field">
                <label htmlFor="in-note">Algo que quieras compartir <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400, color: 'var(--grafito-faint)' }}>(opcional)</span></label>
                <textarea
                  id="in-note"
                  rows={2}
                  placeholder="Un deseo, una duda, una intención…"
                  value={data.note}
                  onChange={(e) => updateField('note', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className={`ob-step${done ? ' active' : ''}`} data-step="3">
            <div className="ob-done">
              <div className="seal">
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M11 19l5.5 5.5L27 13" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3>Gracias, <span className="gold-text">{firstName || 'luz'}</span>.</h3>
              <p>{doneMessage || 'Recibimos tu mensaje. Te escribiremos pronto para comenzar, desde la calma.'}</p>
              <div style={{ marginTop: '30px' }}>
                <a className="btn btn-gold" href="#propiedades">Mientras tanto, explora espacios
                  <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="ob-nav" id="obNav" style={{ display: done ? 'none' : 'flex' }}>
            <button className="ob-back" id="obBack" hidden={step === 0} onClick={handleBack}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 7H3M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Atrás
            </button>
            <button className="btn btn-gold" id="obNext" onClick={handleNext}>
              {step === TOTAL_STEPS - 1 ? 'Enviar con calma' : 'Continuar'}
              <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
