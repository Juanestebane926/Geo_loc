import { WhatsAppIcon } from './icons'

export function WhatsAppFloat({ visible }) {
  return (
    <a className={`wa${visible ? ' show' : ''}`} id="wa" href="#comenzar" aria-label="Hablemos desde la calma">
      <WhatsAppIcon />
    </a>
  )
}
