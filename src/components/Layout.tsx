import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { company, services } from '../data/content'
import { Arrow, IMG } from './ui'

const nav = [
  { to: '/djelatnosti/benzinske-pumpe', label: 'Djelatnosti', match: '/djelatnosti' },
  { to: '/kvaliteta-goriva', label: 'Kvaliteta goriva' },
  { to: '/club-card', label: 'Club Card' },
  { to: '/galerija', label: 'Galerija' },
  { to: '/kontakt', label: 'Kontakt' },
]

function TopBar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  const isOn = (n: { to: string; match?: string }) => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.match || n.to))

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <Link to="/" className="logo" aria-label="IBRAHIMOVIĆ d.o.o. — naslovna">
            <img src={IMG + 'logo-ink.png'} alt="IBRAHIMOVIĆ d.o.o." width="900" height="151" />
          </Link>
          <nav className="menu" aria-label="Glavna navigacija">
            {nav.map((n, i) => (
              <Link key={n.to} to={n.to} className={isOn(n) ? 'on' : ''}>
                <small>0{i + 1}</small>{n.label}
              </Link>
            ))}
          </nav>
          <div className="bar-right">
            <a className="bar-phone" href={company.phoneHref}><i aria-hidden="true" />{company.phone}</a>
            <Link className="bar-cta" to="/kontakt">Zatražite ponudu</Link>
            <button className={`menu-btn ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Zatvori meni' : 'Otvori meni'}>
              {open ? 'Zatvori' : 'Meni'} <b />
            </button>
          </div>
        </div>
      </header>
      <div className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobilna navigacija">
          {[{ to: '/', label: 'Naslovna' }, ...nav].map((n, i) => (
            <Link key={n.to} to={n.to} className={`dl ${isOn(n) ? 'on' : ''}`} tabIndex={open ? 0 : -1}>
              <small>0{i}</small>{n.label}<Arrow size={20} />
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <span className="mono">{company.address} · {company.city}</span>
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
        <div className="footer-cols">
          <div>
            <h5>IBRAHIMOVIĆ d.o.o.</h5>
            <p style={{ maxWidth: '34ch' }}>Prodaja i distribucija naftnih derivata od 28.02.1996. Privatna kompanija sa sjedištem u Bosanskoj Krupi.</p>
            <p className="mono" style={{ opacity: 0.55, maxWidth: '40ch', textTransform: 'none', letterSpacing: 0 }}>
              Specijalni transport (prijevoz kamiona i građevinskih mašina) posluje kao zasebna kompanija.
            </p>
          </div>
          <div>
            <h5>Djelatnosti</h5>
            <ul>{services.map((s) => <li key={s.slug}><Link to={`/djelatnosti/${s.slug}`}>{s.title}</Link></li>)}</ul>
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
              <li>{company.address}, {company.city}</li>
              <li><a href={company.phoneHref}>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><a href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a></li>
            </ul>
          </div>
        </div>
        <Link to="/" className="footer-word" aria-label="Naslovna">
          <img src={IMG + 'logo-white-xl.png'} alt="IBRAHIMOVIĆ" width="1574" height="264" loading="lazy" />
        </Link>
        <div className="footer-bot mono">
          <span>© {new Date().getFullYear()} IBRAHIMOVIĆ d.o.o.</span>
          <span>Ljusina bb · Bosanska Krupa · BiH</span>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        const el = document.getElementById(hash.slice(1))
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="skip">Preskoči na sadržaj</a>
      <TopBar />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
