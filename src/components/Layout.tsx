import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, services } from '../data/content'
import { Arrow, Phone, IMG } from './ui'

const nav = [
  { to: '/djelatnosti/benzinske-pumpe', label: 'Djelatnosti', match: '/djelatnosti' },
  { to: '/kvaliteta-goriva', label: 'Kvaliteta goriva' },
  { to: '/club-card', label: 'Club Card' },
  { to: '/galerija', label: 'Galerija' },
  { to: '/kontakt', label: 'Kontakt' },
]

function Header() {
  const { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > 500 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <>
      <header className={`header ${solid || open ? 'solid' : ''} ${hidden && !open ? 'hidden' : ''}`}>
        <div className="wrap">
          <Link to="/" className="brand" aria-label="IBRAHIMOVIĆ d.o.o. — početna">
            <img src={IMG + "logo-white.png"} alt="IBRAHIMOVIĆ d.o.o." width="900" height="151" />
          </Link>
          <nav className="nav" aria-label="Glavna navigacija">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={() => (pathname.startsWith(n.match || n.to) ? 'active' : '')}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-cta">
            <a className="header-phone" href={company.phoneHref}><Phone /> {company.phone}</a>
            <button
              className={`burger ${open ? 'open' : ''}`}
              aria-label={open ? 'Zatvori meni' : 'Otvori meni'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobilna navigacija">
          {[{ to: '/', label: 'Naslovna' }, ...nav].map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              tabIndex={open ? 0 : -1}
              className={(n.to === '/' ? pathname === '/' : pathname.startsWith((n as any).match || n.to)) ? 'active' : ''}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
            >
              {n.label} <small>0{i + 1}</small>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <span>{company.address}, {company.city}</span>
          <a href={company.phoneHref} tabIndex={open ? 0 : -1}>{company.phone}</a>
          <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1}>{company.email}</a>
        </div>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <img src={IMG + "logo-white.png"} alt="IBRAHIMOVIĆ d.o.o." width="900" height="151" loading="lazy" />
            <p style={{ maxWidth: '36ch' }}>
              Prodaja i distribucija naftnih derivata od 1996. godine. Privatna kompanija sa sjedištem u Bosanskoj Krupi.
            </p>
            <p className="footer-note">
              Specijalni transport (prijevoz kamiona i građevinskih mašina) posluje kao zasebna kompanija.
            </p>
          </div>
          <div>
            <h5>Djelatnosti</h5>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link to={`/djelatnosti/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Kompanija</h5>
            <ul>
              <li><Link to="/kvaliteta-goriva">Kvaliteta goriva</Link></li>
              <li><Link to="/kvaliteta-goriva#isomax">ISOMAX</Link></li>
              <li><Link to="/club-card">Club Card</Link></li>
              <li><Link to="/galerija">Galerija</Link></li>
              <li><Link to="/kontakt">Kontakt</Link></li>
            </ul>
          </div>
          <div>
            <h5>Kontakt</h5>
            <ul>
              <li>{company.address}<br />{company.city}, BiH</li>
              <li><a href={company.phoneHref}>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><a href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook <Arrow size={11} /></a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} IBRAHIMOVIĆ d.o.o. Sva prava zadržana.</span>
          <span>Ljusina bb · Bosanska Krupa · Bosna i Hercegovina</span>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="skip">Preskoči na sadržaj</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
