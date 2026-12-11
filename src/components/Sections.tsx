import type { InputHTMLAttributes } from 'react'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { company, gallery, isomaxBenefits, people, qualityPillars, services, tel } from '../data/content'
import { Arrow, IMG, Img, Plus, Reveal, encodeForm } from './ui'

/* ---------------- Ticker ---------------- */
export function Ticker() {
  const items = ['Benzinska pumpa Ljusina', 'Prodaja goriva u tranzitu', 'Dostava lož ulja', 'Car Wash 00–24', 'Mini market', 'Caffe bar', 'ISOMAX goriva', 'Od 1996.']
  const row = [...items, ...items]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">{row.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  )
}

/* ---------------- Djelatnosti: interaktivni indeks ---------------- */
export function Services() {
  const [active, setActive] = useState(0)
  return (
    <section className="sec dark" id="djelatnosti">
      <div className="wrap">
        <div className="sec-top">
          <span className="tag">02 — Djelatnosti</span>
          <Reveal>
            <h2 className="t-l">Pet djelatnosti.<br /><span className="green">Jedan standard.</span></h2>
          </Reveal>
        </div>
        <div className="svc-wrap">
          <div className="svc-list">
            {services.map((s, i) => (
              <div key={s.slug} className={`svc-item ${active === i ? 'on' : ''}`} onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(i)}>
                <button className="svc-btn" onClick={() => setActive(i)} aria-expanded={active === i}>
                  <span className="mono">{s.index}</span>
                  <h3>{s.title}</h3>
                  <span className="plus"><Plus /></span>
                </button>
                <div className="svc-detail">
                  <div>
                    <div className="svc-detail-in">
                      <Img name={s.image} alt={s.imageAlt} className="m-img" />
                      <p>{s.short}</p>
                      <Link className="btn btn-outline" to={`/djelatnosti/${s.slug}`}>Detaljnije <Arrow /></Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="svc-stage" aria-hidden="true">
            <div className="svc-stage-frame">
              {services.map((s, i) => (
                <img key={s.slug} src={`${IMG}${s.image}.webp`} alt="" className={active === i ? 'on' : ''} loading="lazy" />
              ))}
            </div>
            <div className="svc-stage-cap mono">
              <span>{services[active].index} / 05</span>
              <span>{services[active].imageAlt}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Kvaliteta goriva ---------------- */
export function Quality({ more = true }: { more?: boolean }) {
  return (
    <section className="sec on-green" id="kvaliteta">
      <div className="wrap">
        <div className="sec-top">
          <span className="tag">03 — Kvaliteta goriva</span>
          <Reveal>
            <h2 className="t-l">Kvaliteta goriva<br />je jako bitna.</h2>
            <p className="lede" style={{ marginTop: '1.4rem', color: 'var(--ink)' }}>
              Pumpa je izgrađena po savremenim standardima, kodeksima i propisima tržišta Evropske unije — s rješenjima koja smo među prvima uveli na tržište BiH.
            </p>
          </Reveal>
        </div>
        <div className="q-grid">
          <Reveal img className="q-cell q-photo">
            <Img name="stanica-noc" alt="Moderna benzinska stanica noću" />
            <span className="q-lbl mono">Standardi tržišta EU</span>
          </Reveal>
          {qualityPillars.map((p, i) => (
            <Reveal key={p.title} className="q-cell q-spec" delay={i * 80}>
              <span className="q-k">{p.k}</span>
              <div>
                <span className="mono">Spec. 0{i + 1}</span>
                <h4 style={{ marginTop: '0.5rem' }}>{p.title}</h4>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
          {more && (
            <div className="q-cell q-foot">
              <span className="mono">Ovlašteni partner HIFA-OIL · ISOMAX goriva</span>
              <Link className="btn btn-ink" to="/kvaliteta-goriva">Kvaliteta i ISOMAX <Arrow /></Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- ISOMAX ---------------- */
export function Isomax() {
  return (
    <section className="sec dark" id="isomax">
      <div className="wrap">
        <div className="iso-word" aria-hidden="true">ISO<span>MAX</span></div>
        <div className="iso-intro">
          <span className="tag">04 — Ovlašteni partner HIFA-OIL</span>
          <Reveal>
            <p className="t-m" style={{ maxWidth: '24ch' }}>Na pumpama BP Ibrahimović točite visokokvalitetna ISOMAX goriva.</p>
          </Reveal>
        </div>
        <ul className="iso-grid">
          {isomaxBenefits.map((b, i) => (
            <Reveal as="li" key={i} delay={(i % 4) * 70}>
              <span className="mono">Prednost {String(i + 1).padStart(2, '0')}</span>
              {b}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Club Card ---------------- */
export function LoyaltyCard() {
  return (
    <div className="card-stage" aria-hidden="true">
      <div className="lcard">
        <span className="grid" />
        <div className="row"><img src={IMG + 'logo-ink.png'} alt="" /><span className="chip" /></div>
        <h4>Naš<br />kupac</h4>
        <div className="row mono"><span>Club Card</span><span>Ljusina · Bosanska Krupa</span></div>
      </div>
    </div>
  )
}

export function ClubCard({ cta = true }: { cta?: boolean }) {
  return (
    <section className="sec" id="club-card">
      <div className="wrap">
        <div className="sec-top">
          <span className="tag">05 — Program lojalnosti</span>
          <Reveal><h2 className="t-l">Kartica „Naš kupac“.</h2></Reveal>
        </div>
        <div className="club">
          <Reveal>
            <p className="lede">Potrošačka kartica za krajnje kupce — dodatni popust na gorivo i niz drugih pogodnosti kao nagrada za vjernost.</p>
            <div className="club-big">5–10<em>.</em></div>
            <span className="mono">Feninga po litru · samo naftni derivati</span>
          </Reveal>
          <Reveal><LoyaltyCard /></Reveal>
          <Reveal>
            <div className="club-steps">
              <div><b>Lično</b><span>Na benzinskoj pumpi u Ljusini, sjedištu kompanije.</span></div>
              <div><b>Online</b><span>Popunjavanjem obrasca za izradu kartice.</span></div>
              <div><b>Napomena</b><span>Popust se ne odnosi na ostali asortiman.</span></div>
            </div>
            {cta && <Link className="btn btn-green" to="/club-card#pristupnica" style={{ width: '100%', marginTop: '1.4rem' }}>Zatražite karticu <Arrow /></Link>}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- B2B ---------------- */
export function B2B() {
  return (
    <section className="b2b" id="partneri">
      <div className="b2b-photo">
        <Img name="cisterna-put" alt="Autocisterna na putu" />
        <span className="tag">06 — Poslovni partneri</span>
      </div>
      <div className="b2b-body">
        <Reveal>
          <span className="tag">Za firme, prevoznike i veleprodaju</span>
          <h2 className="t-l">Gorivo za posao koji ne staje.</h2>
        </Reveal>
        <div className="b2b-rows">
          <Reveal className="b2b-row">
            <span className="mono">Firme</span>
            <div><h3>Prodaja u tranzitu</h3><p>Dostava, nabavka i prodaja goriva u tranzitu, uz fleksibilne kombinacije narudžbi.</p></div>
          </Reveal>
          <Reveal className="b2b-row" delay={80}>
            <span className="mono">Transportni operateri</span>
            <div><h3>Transport derivata</h3><p>Autocisterne za transport naftnih derivata — brza i pouzdana distribucija, osnovna djelatnost od 1996.</p></div>
          </Reveal>
          <Reveal className="b2b-row" delay={160}>
            <span className="mono">Veleprodaja</span>
            <div><h3>Direktan dogovor</h3><p>Količine, termine i uslove isporuke dogovarate direktno s komercijalnom službom.</p></div>
          </Reveal>
        </div>
        <div className="b2b-contact">
          <p><span className="mono muted">Komercijala</span><br /><b>Mirsad Šabić</b> · <a className="ulink" href="tel:+38761810215">+387 61 810 215</a></p>
          <Link className="btn btn-ink" to="/kontakt">Zatražite ponudu <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Galerija ---------------- */
function useLightbox(len: number) {
  const [idx, setIdx] = useState<number | null>(null)
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + len) % len)), [len])
  useEffect(() => {
    if (idx === null) return
    document.body.style.overflow = 'hidden'
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [idx, close, step])
  const box = idx === null ? null : (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Galerija">
      <div className="lb-bar">
        <span className="mono">{String(idx + 1).padStart(2, '0')} / {String(len).padStart(2, '0')} — {gallery[idx].alt}</span>
        <div>
          <button onClick={() => step(-1)} aria-label="Prethodna"><span style={{ transform: 'scaleX(-1)', display: 'grid' }}><Arrow /></span></button>
          <button onClick={() => step(1)} aria-label="Sljedeća"><Arrow /></button>
          <button onClick={close} aria-label="Zatvori">✕</button>
        </div>
      </div>
      <div className="lb-img" onClick={close}><Img name={gallery[idx].src} alt={gallery[idx].alt} /></div>
    </div>
  )
  return { open: setIdx, box }
}

export function GalleryStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(1)
  const { open, box } = useLightbox(gallery.length)
  const moved = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const items = [...el.querySelectorAll('figure')] as HTMLElement[]
      const i = items.findIndex((f) => f.offsetLeft + f.offsetWidth / 2 > el.scrollLeft + 40)
      setPos(Math.max(1, i + 1))
    }
    let down = false, sx = 0, sl = 0
    const pd = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved.current = false; sx = e.clientX; sl = el.scrollLeft }
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved.current = true; el.classList.add('drag') } el.scrollLeft = sl - dx }
    const pu = () => { down = false; el.classList.remove('drag') }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('pointerdown', pd)
    window.addEventListener('pointermove', pm)
    window.addEventListener('pointerup', pu)
    return () => { el.removeEventListener('scroll', onScroll); el.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu) }
  }, [])

  const go = (d: number) => {
    const el = ref.current
    if (!el) return
    const f = el.querySelector('figure') as HTMLElement
    el.scrollBy({ left: d * (f ? f.offsetWidth + 14 : 500), behavior: 'smooth' })
  }

  return (
    <section className="sec" id="galerija" style={{ paddingBottom: 'clamp(4rem, 8vw, 7rem)' }}>
      <div className="wrap">
        <div className="sec-top" style={{ marginBottom: 0 }}>
          <span className="tag">07 — Galerija</span>
          <div className="gal-head">
            <Reveal><h2 className="t-l">Naši objekti.</h2></Reveal>
            <div className="gal-ctrl">
              <button onClick={() => go(-1)} aria-label="Prethodne fotografije"><span style={{ transform: 'scaleX(-1)', display: 'grid' }}><Arrow /></span></button>
              <span className="mono">{String(pos).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
              <button onClick={() => go(1)} aria-label="Sljedeće fotografije"><Arrow /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="strip" ref={ref}>
        {gallery.map((g, i) => (
          <figure key={g.src}>
            <button onClick={() => { if (!moved.current) open(i) }} aria-label={`Otvori: ${g.alt}`}>
              <Img name={g.src} alt={g.alt} style={{ aspectRatio: `${g.w} / ${g.h}` }} />
            </button>
            <figcaption className="mono"><span>{String(i + 1).padStart(2, '0')}</span><span>{g.cat}</span></figcaption>
          </figure>
        ))}
      </div>
      {box}
    </section>
  )
}

export function GalleryGrid() {
  const { open, box } = useLightbox(gallery.length)
  return (
    <>
      <div className="gal-grid">
        {gallery.map((g, i) => (
          <Reveal as="figure" key={g.src} delay={(i % 3) * 70}>
            <button onClick={() => open(i)} aria-label={`Otvori: ${g.alt}`}><Img name={g.src} alt={g.alt} /></button>
            <figcaption className="mono">{String(i + 1).padStart(2, '0')} — {g.cat}</figcaption>
          </Reveal>
        ))}
      </div>
      {box}
    </>
  )
}

/* ---------------- Forme ---------------- */
function useForm(name: string) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok'>('idle')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data: Record<string, string> = { 'form-name': name }
    fd.forEach((v, k) => { data[k] = String(v) })
    setState('sending')
    // Bez serverske obrade (npr. Cloudflare Pages) otvara se e-mail s popunjenim podacima.
    const mail = () => {
      const labels: Record<string, string> = { ime: 'Ime i prezime', telefon: 'Telefon', adresa: 'Adresa', email: 'E-mail', kompanija: 'Kompanija', 'karticu-izdao': 'Karticu izdao', poruka: 'Poruka', saglasnost: 'Saglasnost' }
      const body = Object.keys(labels).filter((k) => data[k]).map((k) => `${labels[k]}: ${data[k]}`).join('\n')
      const subject = name === 'club-card' ? 'Pristupnica — kartica „Naš kupac“' : 'Upit s web stranice'
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setState('ok')
    }
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encodeForm(data) })
      if (r.ok) setState('ok'); else mail()
    } catch { mail() }
  }
  return { state, submit }
}

const F = ({ id, label, full, ...p }: { id: string; label: string; full?: boolean } & InputHTMLAttributes<HTMLInputElement>) => (
  <div className={`field ${full ? 'full' : ''}`}><label htmlFor={id}>{label}</label><input id={id} {...p} /></div>
)

export function ContactForm() {
  const { state, submit } = useForm('kontakt')
  if (state === 'ok') return <div className="form-ok"><b>Hvala na poruci.</b> Javit ćemo vam se u najkraćem roku.</div>
  return (
    <form className="form" name="kontakt" method="POST" data-netlify="true" onSubmit={submit}>
      <input type="hidden" name="form-name" value="kontakt" />
      <p hidden><label>Ne popunjavati: <input name="bot-field" /></label></p>
      <F id="k-ime" name="ime" label="Ime i prezime" required autoComplete="name" />
      <F id="k-tel" name="telefon" label="Telefon" type="tel" autoComplete="tel" />
      <F id="k-email" name="email" label="E-mail" type="email" required autoComplete="email" full />
      <div className="field full"><label htmlFor="k-msg">Poruka</label><textarea id="k-msg" name="poruka" required placeholder="Upit, narudžba lož ulja, ponuda za firme…" /></div>
      <div className="form-send"><button className="btn btn-ink" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Šaljem…' : 'Pošalji poruku'} <Arrow /></button></div>
    </form>
  )
}

export function ClubForm() {
  const { state, submit } = useForm('club-card')
  if (state === 'ok') return <div className="form-ok"><b>Pristupnica je spremna za slanje.</b> Kartica se preuzima na pumpi u Ljusini.</div>
  return (
    <form className="form" name="club-card" method="POST" data-netlify="true" onSubmit={submit}>
      <input type="hidden" name="form-name" value="club-card" />
      <p hidden><label>Ne popunjavati: <input name="bot-field" /></label></p>
      <F id="c-ime" name="ime" label="Ime i prezime" required autoComplete="name" />
      <F id="c-tel" name="telefon" label="Kontakt telefon" type="tel" required autoComplete="tel" />
      <F id="c-adr" name="adresa" label="Adresa" required autoComplete="street-address" />
      <F id="c-email" name="email" label="E-mail" type="email" required autoComplete="email" />
      <F id="c-komp" name="kompanija" label="Kompanija" required autoComplete="organization" />
      <F id="c-izdao" name="karticu-izdao" label="Karticu izdao" required />
      <div className="field full"><label htmlFor="c-msg">Poruka</label><textarea id="c-msg" name="poruka" required /></div>
      <label className="form-check">
        <input type="checkbox" name="saglasnost" value="da" required />
        <span>Podatke dajem dobrovoljno, u svrhu izrade kartice, i saglasan/na sam s dostavljanjem promotivnih poruka i obavještenja.</span>
      </label>
      <div className="form-send"><button className="btn btn-green" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Šaljem…' : 'Pošalji pristupnicu'} <Arrow /></button></div>
    </form>
  )
}

/* ---------------- Kontakt ---------------- */
export function Contact({ form = false }: { form?: boolean }) {
  return (
    <section className="sec on-green" id="kontakt">
      <div className="wrap">
        <div className="contact-hero">
          <span className="tag">08 — Kontakt</span>
          <a className="contact-phone" href={company.phoneHref}>{company.phone}</a>
          <a className="contact-mail ulink" href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <div className="contact-grid">
          <div>
            <div className="people-t">
              {people.map((p) => (
                <div className="pr" key={p.name}>
                  <span className="mono">{p.role}</span>
                  <b>{p.name}</b>
                  <div>{p.phones.map((ph) => <a key={ph} href={tel(ph)}>{ph}</a>)}</div>
                  <a href={`mailto:${p.email}`}>{p.email}</a>
                </div>
              ))}
            </div>
            {form && <div style={{ marginTop: '3rem' }}><span className="mono" style={{ display: 'block', marginBottom: '1rem' }}>Pošaljite poruku</span><ContactForm /></div>}
          </div>
          <div className="addr-box">
            <div className="addr">
              <div><span className="mono muted">Sjedište · BP IBRAHIMOVIĆ</span><b>{company.address}, {company.city}</b></div>
              <a className="ulink mono" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
            </div>
            <div className="map">
              <iframe title="Lokacija — Ljusina, Bosanska Krupa" src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
