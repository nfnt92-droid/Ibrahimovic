import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { services } from '../data/content'
import { ClubCard, ClubForm, Contact, Gallery, Isomax, Quality } from '../components/Sections'
import { Arrow, Img, Reveal, useSeo } from '../components/ui'

function PageHero({ title, lead, crumb, image, eyebrow }: { title: ReactNode; lead?: string; crumb: string; image?: string; eyebrow?: string }) {
  return (
    <section className={`page-hero on-dark ${image ? 'has-img' : ''}`}>
      {image && <div className="page-hero-bg"><Img name={image} alt="" eager /></div>}
      <div className="wrap">
        <nav className="crumbs fade-in" aria-label="Putanja">
          <Link to="/">Naslovna</Link><span>/</span><span>{crumb}</span>
        </nav>
        {eyebrow && <span className="eyebrow fade-in">{eyebrow}</span>}
        <h1 className="h1 fade-in d1">{title}</h1>
        {lead && <p className="lead fade-in d2">{lead}</p>}
      </div>
    </section>
  )
}

export function ServicePage() {
  const { slug } = useParams()
  const i = services.findIndex((s) => s.slug === slug)
  const s = services[i]
  useSeo(
    s ? `${s.title} — IBRAHIMOVIĆ d.o.o.` : 'Stranica nije pronađena — IBRAHIMOVIĆ d.o.o.',
    s ? s.short : '',
    `/djelatnosti/${slug}`,
  )
  if (!s) return <NotFound />
  const next = services[(i + 1) % services.length]

  return (
    <>
      <PageHero title={s.title} lead={s.short} crumb="Djelatnosti" image={s.image} eyebrow={`Djelatnost ${s.index}`} />
      <section className="section">
        <div className="wrap">
          <div className="svc-body">
            <Reveal className="text">
              <p className="first">{s.lead}</p>
              {s.body.map((b, k) => <p key={k}>{b}</p>)}
              <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                <Link className="btn btn-dark" to={s.cta.to}>{s.cta.label} <Arrow /></Link>
                <a className="btn btn-line" href="tel:+38737477091">+387 37 477 091</a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <span className="eyebrow">Ukratko</span>
              <ul className="svc-points">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </div>
          {s.secondary && (
            <div className="svc-secondary">
              <Reveal img><Img name={s.image} alt={s.imageAlt} /></Reveal>
              <Reveal img delay={120}><Img name={s.secondary.image} alt={s.secondary.alt} /></Reveal>
            </div>
          )}
          <div className="svc-next">
            <span className="k">Sljedeća djelatnost</span>
            <Link className="big" to={`/djelatnosti/${next.slug}`}>{next.title} <Arrow size={22} /></Link>
          </div>
          <nav className="svc-index" style={{ marginTop: '3rem' }} aria-label="Sve djelatnosti">
            {services.map((x) => (
              <Link key={x.slug} to={`/djelatnosti/${x.slug}`} className={x.slug === s.slug ? 'on' : ''}>
                <small>{x.index}</small><span>{x.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      {s.slug === 'benzinske-pumpe' && <Isomax compact />}
    </>
  )
}

export function QualityPage() {
  useSeo('Kvaliteta goriva i ISOMAX — IBRAHIMOVIĆ d.o.o.', 'PVC cjevovod bez korozije, šest filtera i povrat para. ISOMAX goriva — ovlašteni partner HIFA-OIL.', '/kvaliteta-goriva')
  return (
    <>
      <PageHero
        title={<>Kvaliteta goriva<br />je jako bitna.</>}
        lead="Pumpa u Ljusini izgrađena je prema savremenim standardima, kodeksima i propisima tržišta Evropske unije — s tehnološkim novinama koje smo prvi uveli na tržište BiH."
        crumb="Kvaliteta goriva"
        image="stanica-noc"
        eyebrow="Kvaliteta goriva"
      />
      <Quality heading={false} />
      <Isomax />
    </>
  )
}

export function ClubPage() {
  useSeo('Club Card „Naš kupac“ — IBRAHIMOVIĆ d.o.o.', 'Potrošačka kartica „Naš kupac“ — dodatni popust od 5 do 10 feninga po litru goriva. Zatražite karticu online ili na pumpi u Ljusini.', '/club-card')
  return (
    <>
      <PageHero title={<>Club Card<br />„Naš kupac“</>} crumb="Club Card" eyebrow="Program lojalnosti" lead="Kartica za krajnje potrošače koja nagrađuje vašu lojalnost." />
      <ClubCard withLink={false} />
      <section className="section" id="pristupnica">
        <div className="wrap contact-grid">
          <Reveal>
            <span className="eyebrow">Pristupnica</span>
            <h2 className="h2">Zatražite<br />karticu online.</h2>
            <p className="lead" style={{ marginTop: '1.4rem' }}>
              Popunite obrazac za izradu kartice. Karticu možete zatražiti i lično, na benzinskoj pumpi u Ljusini.
            </p>
          </Reveal>
          <Reveal delay={100}><ClubForm /></Reveal>
        </div>
      </section>
    </>
  )
}

export function GalleryPage() {
  useSeo('Galerija — IBRAHIMOVIĆ d.o.o.', 'Fotografije benzinske pumpe, autopraonice, mini marketa i caffe bara u Ljusini.', '/galerija')
  return (
    <>
      <PageHero title="Galerija" crumb="Galerija" eyebrow="Objekti i oprema" lead="Benzinska pumpa, samoposlužna autopraonica, mini market i caffe bar u Ljusini, Bosanska Krupa." />
      <section className="section tight bg-paper">
        <div className="wrap"><Gallery /></div>
      </section>
    </>
  )
}

export function ContactPage() {
  useSeo('Kontakt — IBRAHIMOVIĆ d.o.o.', 'Ljusina bb, Bosanska Krupa. Tel: +387 37 477 091. Direktor, komercijala i računovodstvo — direktni kontakti.', '/kontakt')
  return (
    <>
      <PageHero title="Kontakt" crumb="Kontakt" eyebrow="Ljusina bb, Bosanska Krupa" lead="Pišite nam ili nas pozovite — za upite, narudžbe lož ulja, ponude za firme ili vaše mišljenje o našoj usluzi." />
      <Contact showForm />
    </>
  )
}

export function NotFound() {
  useSeo('Stranica nije pronađena — IBRAHIMOVIĆ d.o.o.', 'Tražena stranica ne postoji.', '/')
  return (
    <section className="page-hero on-dark" style={{ minHeight: '80vh' }}>
      <div className="wrap">
        <span className="eyebrow">Greška 404</span>
        <h1 className="h1">Stranica nije pronađena.</h1>
        <p className="lead">Tražena stranica ne postoji ili je premještena.</p>
        <p style={{ marginTop: '2rem' }}><Link className="btn btn-primary" to="/">Na naslovnu <Arrow /></Link></p>
      </div>
    </section>
  )
}
