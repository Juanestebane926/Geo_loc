const EXPLORE_LINKS = [
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#propiedades', label: 'Espacios' },
  { href: '#nosotras', label: 'Nosotras' },
]

const PLATFORM_LINKS = [
  { href: '#comenzar', label: 'Comenzar proceso' },
  { href: '#propiedades', label: 'Buscar propiedades' },
  { href: '#comenzar', label: 'Agendar conversación' },
  { href: '#comenzar', label: 'Acceder a mi cuenta' },
]

export function Footer() {
  return (
    <footer className="footer" data-screen-label="Footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="word">eLe<em>V</em>é</span>
            <p>Acompañamos procesos inmobiliarios desde la luz, la calma y la presencia.</p>
            <p className="tag">No vendemos espacios: elevamos la experiencia de habitar.</p>
          </div>
          <div>
            <h4>Explorar</h4>
            <ul>
              {EXPLORE_LINKS.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4>Plataforma</h4>
            <ul>
              {PLATFORM_LINKS.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="#comenzar">WhatsApp</a></li>
              <li><a href="#comenzar">hola@eleveinmobiliaria.com</a></li>
              <li>Atención con cita previa</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 eLeVé Inmobiliaria</span>
          <span>Hecho con luz y presencia</span>
        </div>
      </div>
    </footer>
  )
}
