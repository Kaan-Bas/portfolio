import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Menu, X } from 'lucide-react'
import { focusUrl, navigation, profile } from '../data/portfolio'
import { ExternalLink } from './ui'
import { useFocus } from '../hooks/useFocus'

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="wordmark" to="/" onClick={onClick}>
      <svg viewBox="0 0 52 34" width="44" height="29" aria-hidden="true" fill="currentColor">
        <path d="M0 0h8v13L19 0h10L14 17l15 17H19L8 21v13H0Z" />
        <path
          className="accent"
          fillRule="evenodd"
          d="M27 0h13c11 0 15 11 8 16 8 5 5 18-7 18H27v-6l-9-11 9-11Zm7 7v7h5c6 0 6-7 0-7Zm0 13v7h6c6 0 6-7 0-7Z"
        />
      </svg>
      {profile.name}
      <span className="accent" aria-hidden="true">
        .
      </span>
    </Link>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLElement>(null)
  const location = useLocation()
  const { focus } = useFocus()
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        !menu.current?.contains(event.target as Node) &&
        !toggle.current?.contains(event.target as Node)
      )
        setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Wordmark onClick={() => setMenuOpen(false)} />
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={menuOpen ? 'Navigatie sluiten' : 'Navigatie openen'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          ref={menu}
          id="primary-navigation"
          className={menuOpen ? 'nav-links is-open' : 'nav-links'}
          aria-label="Hoofdnavigatie"
        >
          {navigation.map(({ label, id }) => (
            <Link
              key={id}
              className={id === 'contact' ? 'button button-primary' : ''}
              to={focusUrl(focus, id)}
              aria-current={location.hash === `#${id}` ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              {id === 'contact' && <ArrowUpRight size={17} aria-hidden="true" />}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

function EmailLink() {
  const [status, setStatus] = useState<'copied' | 'error' | null>(null)
  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(null), 3500)
    return () => window.clearTimeout(timer)
  }, [status])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }
  return (
    <div className="contact-email">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button
        type="button"
        aria-label="Kopieer e-mailadres"
        title="Kopieer e-mailadres"
        onClick={copyEmail}
      >
        {status === 'copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status">
        {status === 'copied' && 'E-mailadres gekopieerd'}
        {status === 'error' && 'Selecteer het e-mailadres om het zelf te kopiëren.'}
      </span>
    </div>
  )
}

export function Contact() {
  return (
    <section className="contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div>
          <h2 id="contact-title">
            Laten we <em>kennismaken.</em>
          </h2>
          <p>
            Ik zoek een startersfunctie in AI of softwareontwikkeling. Heb je een vacature of een
            vraag over mijn werk? Stuur me gerust een bericht.
          </p>
        </div>
        <div className="contact-links">
          {profile.email ? <EmailLink /> : <p>E-mailadres volgt</p>}
          <div className="social-links">
            <ExternalLink className="text-link" href={profile.linkedin}>
              <Linkedin size={18} aria-hidden="true" />
              <span className="sr-only">Verbinden </span>LinkedIn
            </ExternalLink>
            {profile.github && (
              <ExternalLink className="text-link" href={profile.github}>
                <Github size={18} aria-hidden="true" />
                GitHub
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { pathname, search } = useLocation()
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Wordmark />
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <Link className="text-link" to={{ pathname, search, hash: '#main-content' }}>
          Naar boven <ArrowUp size={16} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
