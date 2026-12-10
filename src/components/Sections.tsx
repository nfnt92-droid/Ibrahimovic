import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { company, gallery, isomaxBenefits, people, qualityPillars, services, tel } from '../data/content'
import { Arrow, Img, Reveal, encodeForm, IMG } from './ui'

/* ---------------- Djelatnosti ---------------- */
export function Activities() {
  return (
    <section className="section bg-navy on-dark" id="djelatnosti">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <span className="eyebrow">Djelatnosti</span>
            <h2 className="h2">Od rezervoara<br />do vaše pauze.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Pet djelatnosti, jedan standard. Gorivo, distribucija, dostava, pranje vozila i usluga — sve pod imenom koje kupci u regiji poznaju od 1996.
            </p>
          </Reveal>
        </div>
        <div className="acts">
          {services.map((s) => (
            <article className="act" key={s.slug}>
              <span className="act-num">{s.index}</span>
              <Reveal>
                <h3 className="display">{s.title}</h3>
                <p>{s.short}</p>
                <Link className="text-link" to={`/djelatnosti/${s.slug}`}>
                  Saznajte više <Arrow />
                </Link>
              </Reveal>
              <Reveal img className="act-media">
                <Img name={s.image} alt={s.imageAlt} />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Kvaliteta goriva ---------------- */
export function Quality({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section" id="kvaliteta">
      <div className="wrap quality-grid">
        <Reveal img className="quality-media">
          <Img name="stanica-noc" alt="Moderna benzinska stanica noću" />
          <div className="quality-badge">
            <b>Izgrađeno po standardima tržišta EU</b>
            <span>Savremeni kodeksi i propisi</span>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="eyebrow">Kvaliteta goriva</span>
            {heading ? (
              <h2 className="h2">Kvaliteta goriva<br />je jako bitna.</h2>
            ) : (
              <h2 className="h2">Tehnologija koja<br />čuva gorivo.</h2>
            )}
            <p className="lead" style={{ marginTop: '1.4rem' }}>
              Naša pumpa izgrađena je po savremenim standardima Evropske unije — s rješenjima koja smo među prvima uveli na tržište BiH.
            </p>
          </Reveal>
          <div className="pillars">
            {qualityPillars.map((p, i) => (
              <Reveal className="pillar" key={p.title} delay={i * 90}>
                <span className="pillar-k">{p.k}</span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {heading && (
            <Reveal>
              <p style={{ marginTop: '2.2rem', marginBottom: 0 }}>
                <Link className="text-link" to="/kvaliteta-goriva">Više o kvaliteti goriva <Arrow /></Link>
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- ISOMAX ---------------- */
export function Isomax({ compact = false }: { compact?: boolean }) {
  const list = compact ? isomaxBenefits.slice(0, 4) : isomaxBenefits
  return (
    <section className="section isomax on-dark" id="isomax">
      <div className="isomax-bg"><Img name="terminal" alt="" /></div>
      <div className="wrap isomax-grid">
        <Reveal>
          <span className="eyebrow">Ovlašteni partner HIFA-OIL</span>
          <div className="isomax-word">ISO<span>MAX</span></div>
          <p className="lead">
            Na pumpama BP Ibrahimović kupci mogu točiti visokokvalitetna goriva ISOMAX — za čišći motor, manje naslaga i stabilnu potrošnju.
          </p>
          {compact && (
            <p style={{ marginTop: '2rem' }}>
              <Link className="text-link" to="/kvaliteta-goriva#isomax">Svih 8 prednosti <Arrow /></Link>
            </p>
          )}
        </Reveal>
        <ol className="benefits">
          {list.map((b, i) => (
            <Reveal as="li" key={i} delay={(i % 2) * 80}>{b}</Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Club Card ---------------- */
export function CardsVisual() {
  return (
    <div className="cards-stage" aria-hidden="true">
      <div className="loyalty-card back">
        <div className="lc-top">
          <img src={IMG + "logo-white.png"} alt="" />
        </div>
        <div className="lc-bot">
          <span>Ljusina bb · Bosanska Krupa</span>
          <span>037 477 091</span>
        </div>
      </div>
      <div className="loyalty-card front">
        <span className="rings" />
        <div className="lc-top">
          <img src={IMG + "logo-white.png"} alt="" />
          <span className="chip" />
        </div>
        <div className="lc-title">Naš<br />kupac</div>
        <div className="lc-bot">
          <span className="drops"><i /><i /><i /><i /><i /></span>
          <span>Club Card</span>
        </div>
      </div>
    </div>
  )
}

export function ClubCard({ withLink = true }: { withLink?: boolean }) {
  return (
    <section className="section bg-paper club" id="club-card">
      <div className="wrap club-grid">
        <div>
          <Reveal>
            <span className="eyebrow">Program lojalnosti</span>
            <h2 className="h2">Kartica „Naš kupac“.<br /><span className="accent">Lojalnost se isplati.</span></h2>
            <p className="lead" style={{ marginTop: '1.4rem' }}>
              Potrošačka kartica za krajnje kupce koja donosi dodatni popust na gorivo i niz drugih pogodnosti — kao nagradu za vjernost.
            </p>
            <div className="club-figure">5–10<small>feninga po litru</small></div>
            <p className="club-note">Dodatni popust odnosi se isključivo na naftne derivate; ostali asortiman nije obuhvaćen.</p>
          </Reveal>
          <Reveal className="club-steps" delay={100}>
            <div><b>Lično</b><span>Na benzinskoj pumpi u Ljusini, sjedištu kompanije.</span></div>
            <div><b>Online</b><span>Popunjavanjem obrasca za izradu kartice.</span></div>
          </Reveal>
          {withLink && (
            <Reveal>
              <Link className="btn btn-dark" to="/club-card">Zatražite karticu <Arrow /></Link>
            </Reveal>
          )}
        </div>
        <Reveal><CardsVisual /></Reveal>
      </div>
    </section>
  )
}

/* ---------------- B2B ---------------- */
export function B2B() {
  return (
    <section className="b2b on-dark" id="partneri">
      <div className="b2b-bg"><Img name="cisterna-put" alt="" /></div>
      <div className="wrap">
        <div className="b2b-top">
          <Reveal>
            <span className="eyebrow">Poslovni partneri</span>
            <h2 className="h2">Gorivo za posao koji ne staje.</h2>
          </Reveal>
        </div>
        <div className="b2b-cols">
          <Reveal className="b2b-col">
            <span className="k">Firme</span>
            <h3 className="display">Prodaja u tranzitu</h3>
            <p>Dostava, nabavka i prodaja goriva u tranzitu, uz fleksibilne kombinacije narudžbi prilagođene vašem poslovanju.</p>
          </Reveal>
          <Reveal className="b2b-col" delay={90}>
            <span className="k">Transportni operateri</span>
            <h3 className="display">Transport derivata</h3>
            <p>Vlastite autocisterne za transport naftnih derivata — brza i pouzdana distribucija, osnovna djelatnost kompanije od 1996.</p>
          </Reveal>
          <Reveal className="b2b-col" delay={180}>
            <span className="k">Veleprodaja</span>
            <h3 className="display">Direktan dogovor</h3>
            <p>Količine, termine i uslove isporuke dogovarate direktno s našom komercijalnom službom.</p>
          </Reveal>
        </div>
        <div className="b2b-foot">
          <div>
            <p>Komercijala: <b>Mirsad Šabić</b> · <a href="tel:+38761810215">+387 61 810 215</a> · <a href="mailto:mirso61.sabic@gmail.com">mirso61.sabic@gmail.com</a></p>
          </div>
          <Link className="btn btn-primary" to="/kontakt">Zatražite ponudu <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Galerija ---------------- */
export function Gallery({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery
  const [idx, setIdx] = useState<number | null>(null)
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  useEffect(() => {
    if (idx === null) return
    document.body.style.overflow = 'hidden'
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [idx, close, step])

  return (
    <>
      <div className="gal">
        {items.map((g, i) => (
          <button key={g.src} className={`g${i + 1}`} data-cat={g.cat} onClick={() => setIdx(i)} aria-label={`Otvori: ${g.alt}`}>
            <Img name={g.src} alt={g.alt} />
          </button>
        ))}
      </div>
      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galerija" onClick={close}>
          <figure style={{ margin: 0 }} onClick={(e) => e.stopPropagation()}>
            <Img name={items[idx].src} alt={items[idx].alt} />
            <figcaption>{items[idx].alt} · {idx + 1} / {items.length}</figcaption>
          </figure>
          <button className="lb-btn lb-close" aria-label="Zatvori" onClick={close}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Prethodna" onClick={(e) => { e.stopPropagation(); step(-1) }}>
            <span style={{ transform: 'scaleX(-1)', display: 'grid' }}><Arrow /></span>
          </button>
          <button className="lb-btn lb-next" aria-label="Sljedeća" onClick={(e) => { e.stopPropagation(); step(1) }}><Arrow /></button>
        </div>
      )}
    </>
  )
}

export function GallerySection() {
  return (
    <section className="section bg-paper" id="galerija">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <span className="eyebrow">Galerija</span>
            <h2 className="h2">Naši objekti,<br />naša svakodnevica.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">Benzinska pumpa, autopraonica, mini market i caffe bar u Ljusini — te vozni park za distribuciju derivata.</p>
          </Reveal>
        </div>
        <Reveal><Gallery /></Reveal>
      </div>
    </section>
  )
}

/* ---------------- Forme ---------------- */
function useNetlifyForm(name: string) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data: Record<string, string> = { 'form-name': name }
    fd.forEach((v, k) => { data[k] = String(v) })
    setState('sending')
    // Na hostingu bez obrade obrazaca (npr. Cloudflare Pages) otvara se e-mail s popunjenim podacima.
    const mailFallback = () => {
      const labels: Record<string, string> = { ime: 'Ime i prezime', telefon: 'Telefon', adresa: 'Adresa', email: 'E-mail', kompanija: 'Kompanija', 'karticu-izdao': 'Karticu izdao', poruka: 'Poruka', saglasnost: 'Saglasnost' }
      const body = Object.keys(labels).filter((k) => data[k]).map((k) => `${labels[k]}: ${data[k]}`).join('\n')
      const subject = name === 'club-card' ? 'Pristupnica — kartica „Naš kupac“' : 'Upit s web stranice'
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setState('ok')
    }
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encodeForm(data) })
      if (r.ok) setState('ok')
      else mailFallback()
    } catch { mailFallback() }
  }
  return { state, submit }
}

export function ContactForm() {
  const { state, submit } = useNetlifyForm('kontakt')
  if (state === 'ok') return <div className="form-ok"><b>Hvala na poruci.</b> Javit ćemo vam se u najkraćem roku.</div>
  return (
    <form className="form" name="kontakt" method="POST" data-netlify="true" onSubmit={submit}>
      <input type="hidden" name="form-name" value="kontakt" />
      <p hidden><label>Ne popunjavati: <input name="bot-field" /></label></p>
      <div className="field"><label htmlFor="k-ime">Ime i prezime</label><input id="k-ime" name="ime" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="k-tel">Telefon</label><input id="k-tel" name="telefon" type="tel" autoComplete="tel" /></div>
      <div className="field full"><label htmlFor="k-email">E-mail</label><input id="k-email" name="email" type="email" required autoComplete="email" /></div>
      <div className="field full"><label htmlFor="k-msg">Poruka</label><textarea id="k-msg" name="poruka" required placeholder="Upit, narudžba lož ulja, ponuda za firme ili vaše mišljenje o našoj usluzi…" /></div>
      <div className="full">
        <button className="btn btn-dark" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Šaljem…' : 'Pošalji poruku'} <Arrow />
        </button>
        {state === 'err' && <p style={{ color: '#b42318', marginTop: '1rem' }}>Slanje nije uspjelo. Pozovite nas na {company.phone}.</p>}
      </div>
    </form>
  )
}

export function ClubForm() {
  const { state, submit } = useNetlifyForm('club-card')
  if (state === 'ok') return <div className="form-ok"><b>Pristupnica je zaprimljena.</b> Obavijestit ćemo vas kada kartica bude spremna za preuzimanje.</div>
  return (
    <form className="form" name="club-card" method="POST" data-netlify="true" onSubmit={submit}>
      <input type="hidden" name="form-name" value="club-card" />
      <p hidden><label>Ne popunjavati: <input name="bot-field" /></label></p>
      <div className="field"><label htmlFor="c-ime">Ime i prezime</label><input id="c-ime" name="ime" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="c-tel">Kontakt telefon</label><input id="c-tel" name="telefon" type="tel" required autoComplete="tel" /></div>
      <div className="field"><label htmlFor="c-adr">Adresa</label><input id="c-adr" name="adresa" required autoComplete="street-address" /></div>
      <div className="field"><label htmlFor="c-email">E-mail</label><input id="c-email" name="email" type="email" required autoComplete="email" /></div>
      <div className="field"><label htmlFor="c-komp">Kompanija</label><input id="c-komp" name="kompanija" required autoComplete="organization" /></div>
      <div className="field"><label htmlFor="c-izdao">Karticu izdao</label><input id="c-izdao" name="karticu-izdao" required /></div>
      <div className="field full"><label htmlFor="c-msg">Poruka</label><textarea id="c-msg" name="poruka" required /></div>
      <label className="check full">
        <input type="checkbox" name="saglasnost" value="da" required />
        <span>Podatke dajem dobrovoljno, u svrhu izrade kartice, i saglasan/na sam s dostavljanjem promotivnih poruka i obavještenja.</span>
      </label>
      <div className="full">
        <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Šaljem…' : 'Pošalji pristupnicu'} <Arrow />
        </button>
        {state === 'err' && <p style={{ color: '#b42318', marginTop: '1rem' }}>Slanje nije uspjelo. Karticu možete preuzeti lično na pumpi u Ljusini.</p>}
      </div>
    </form>
  )
}

/* ---------------- Kontakt ---------------- */
export function Contact({ showForm = false }: { showForm?: boolean }) {
  return (
    <section className="section" id="kontakt">
      <div className="wrap contact-grid">
        <div className="contact-main">
          <Reveal>
            <span className="eyebrow">Kontakt</span>
            <h2 className="h2" style={{ marginBottom: '2.2rem' }}>Razgovarajmo.</h2>
            <a className="big" href={company.phoneHref}>{company.phone}</a>
            <a className="big" href={`mailto:${company.email}`} style={{ fontSize: 'clamp(1.15rem, 1.9vw, 1.55rem)', marginTop: '0.4rem' }}>{company.email}</a>
            <div className="addr">
              <b>BP IBRAHIMOVIĆ — sjedište</b>
              {company.address}, {company.city}<br />{company.country}
              <p style={{ marginTop: '1.4rem', marginBottom: 0 }}>
                <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noopener noreferrer">
                  Otvori u Google Maps <Arrow />
                </a>
              </p>
            </div>
          </Reveal>
          {showForm && (
            <Reveal className="" delay={100}>
              <div style={{ marginTop: '3.5rem' }}>
                <h3 className="h3" style={{ marginBottom: '1.6rem' }}>Pošaljite poruku</h3>
                <ContactForm />
              </div>
            </Reveal>
          )}
        </div>
        <div>
          <Reveal className="people">
            {people.map((p) => (
              <div className="person" key={p.name}>
                <span className="role">{p.role}</span>
                <h4>{p.name}</h4>
                {p.phones.map((ph) => <a key={ph} href={tel(ph)}>{ph}</a>)}
                <a href={`mailto:${p.email}`}>{p.email}</a>
              </div>
            ))}
          </Reveal>
          <Reveal className="map">
            <iframe
              title="Lokacija — Ljusina, Bosanska Krupa"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
