import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { services } from '../data/content'
import { ClubCard, ClubForm, Contact, GalleryGrid, Isomax, Quality } from '../components/Sections'
import { Arrow, Img, Reveal, useSeo } from '../components/ui'

function PageHead({ title, lead, crumb, image, tag }: { title: ReactNode; lead?: string; crumb: string; image?: string; tag?: string }) {
  return (
    <section className="ph">
      <div className="wrap ph-in">
        <nav className="crumb mono" aria-label="Putanja"><Link to="/">Naslovna</Link><span>/</span><span>{crumb}</span></nav>
        <div>
          {tag && <span className="tag" style={{ marginBottom: '1.2rem' }}>{tag}</span>}
          <h1 className="t-xl">{title}</h1>
          {lead && <p className="lede">{lead}</p>}
        </div>
      </div>
      {image && <div className="wrap ph-media"><div className="ph-photo"><Img name={image} alt="" eager /></div></div>}
    </section>
  )
}

export function ServicePage() {
  const { slug } = useParams()
  const i = services.findIndex((s) => s.slug === slug)
  const s = services[i]
  useSeo(s ? `${s.title} — IBRAHIMOVIĆ d.o.o.` : 'Stranica nije pronađena — IBRAHIMOVIĆ d.o.o.', s ? s.short : '', `/djelatnosti/${slug}`)
  if (!s) return <NotFound />
  const next = services[(i + 1) % services.length]

  return (
    <>
      <PageHead title={s.title} lead={s.short} crumb={`Djelatnosti / ${s.index}`} image={s.image} tag={`Djelatnost ${s.index} / 05`} />
      <section className="sec">
        <div className="wrap svc-page">
          <span className="tag">Opis djelatnosti</span>
          <div>
            <Reveal>
              <p className="t-m">{s.lead}</p>
              {s.body.map((b, k) => <p className="body" key={k}>{b}</p>)}
            </Reveal>
            <Reveal className="spec">
              {s.points.map((p, k) => <div key={p}><span className="mono">{String(k + 1).padStart(2, '0')}</span>{p}</div>)}
            </Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '2.2rem' }}>
              <Link className="btn btn-green" to={s.cta.to}>{s.cta.label} <Arrow /></Link>
              <a className="btn btn-outline" href="tel:+38737477091">+387 37 477 091 <Arrow /></a>
            </div>
            {s.secondary && (
              <div className="svc-duo">
                <Reveal img><Img name={s.image} alt={s.imageAlt} /></Reveal>
                <Reveal img delay={100}><Img name={s.secondary.image} alt={s.secondary.alt} /></Reveal>
              </div>
            )}
          </div>
        </div>
        <div className="wrap">
          <nav className="svc-nav" aria-label="Sve djelatnosti">
            {services.map((x) => (
              <Link key={x.slug} to={`/djelatnosti/${x.slug}`} className={x.slug === s.slug ? 'on' : ''}>
                <span className="mono">{x.index}{x.slug === next.slug ? ' — sljedeća' : ''}</span><b>{x.title}</b>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      {s.slug === 'benzinske-pumpe' && <Isomax />}
    </>
  )
}

export function QualityPage() {
  useSeo('Kvaliteta goriva i ISOMAX — IBRAHIMOVIĆ d.o.o.', 'PVC cjevovod bez korozije, šest filtera i povrat para. ISOMAX goriva — ovlašteni partner HIFA-OIL.', '/kvaliteta-goriva')
  return (
    <>
      <PageHead title="Tehnologija koja čuva gorivo." crumb="Kvaliteta goriva" tag="Kvaliteta goriva i ISOMAX" lead="Pumpa u Ljusini izgrađena je prema savremenim standardima, kodeksima i propisima tržišta Evropske unije — s tehnološkim novinama koje smo prvi uveli na tržište BiH." />
      <Quality more={false} />
      <Isomax />
    </>
  )
}

export function ClubPage() {
  useSeo('Club Card „Naš kupac“ — IBRAHIMOVIĆ d.o.o.', 'Potrošačka kartica „Naš kupac“ — dodatni popust od 5 do 10 feninga po litru goriva. Zatražite karticu online ili na pumpi u Ljusini.', '/club-card')
  return (
    <>
      <PageHead title="Club Card „Naš kupac“" crumb="Club Card" tag="Program lojalnosti" lead="Kartica za krajnje potrošače koja nagrađuje vašu lojalnost." />
      <div style={{ marginTop: 'calc(var(--sec) * -0.5)' }}><ClubCard cta={false} /></div>
      <section className="sec white" id="pristupnica" style={{ borderTop: '1px solid var(--rule-strong)' }}>
        <div className="wrap svc-page">
          <div>
            <span className="tag">Pristupnica</span>
            <h2 className="t-m" style={{ marginTop: '1.2rem' }}>Zatražite karticu online.</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>Karticu možete zatražiti i lično, na benzinskoj pumpi u Ljusini.</p>
          </div>
          <Reveal><ClubForm /></Reveal>
        </div>
      </section>
    </>
  )
}

export function GalleryPage() {
  useSeo('Galerija — IBRAHIMOVIĆ d.o.o.', 'Fotografije benzinske pumpe, autopraonice, mini marketa i caffe bara u Ljusini.', '/galerija')
  return (
    <>
      <PageHead title="Galerija" crumb="Galerija" tag="Objekti i oprema" lead="Benzinska pumpa, samoposlužna autopraonica, mini market i caffe bar u Ljusini — te vozni park za distribuciju derivata." />
      <section className="sec" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)' }}><div className="wrap"><GalleryGrid /></div></section>
    </>
  )
}

export function ContactPage() {
  useSeo('Kontakt — IBRAHIMOVIĆ d.o.o.', 'Ljusina bb, Bosanska Krupa. Tel: +387 37 477 091. Direktor, komercijala i računovodstvo — direktni kontakti.', '/kontakt')
  return (
    <>
      <PageHead title="Kontakt" crumb="Kontakt" tag="Ljusina bb, Bosanska Krupa" lead="Za upite, narudžbe lož ulja, ponude za firme ili vaše mišljenje o našoj usluzi." />
      <Contact form />
    </>
  )
}

export function NotFound() {
  useSeo('Stranica nije pronađena — IBRAHIMOVIĆ d.o.o.', 'Tražena stranica ne postoji.', '/')
  return (
    <section className="ph" style={{ minHeight: '70vh' }}>
      <div className="wrap ph-in">
        <span className="mono crumb">Greška 404</span>
        <div>
          <h1 className="t-xl">Stranica nije pronađena.</h1>
          <p className="lede">Tražena stranica ne postoji ili je premještena.</p>
          <Link className="btn btn-green" to="/" style={{ marginTop: '1.5rem' }}>Na naslovnu <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}
