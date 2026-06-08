import { useState } from 'react'
import { Brand } from './Brand'

const LINKS = [
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#propiedades', label: 'Espacios' },
  { href: '#nosotras', label: 'Nosotras' },
]

export function Nav({ scrolled }) {
  const [open, setOpen] = useState(false)

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <a href="#top" aria-label="eLeVé Inmobiliaria">
        <Brand />
      </a>
      <nav className={`nav-links${open ? ' open' : ''}`} id="navLinks" onClick={(e) => {
        if (e.target.tagName === 'A') setOpen(false)
      }}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
        <a className="nav-cta" href="#comenzar">Comenzar</a>
      </nav>
      <button
        className="nav-burger"
        aria-label="Menú"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span><span></span><span></span>
      </button>
    </header>
  )
}
