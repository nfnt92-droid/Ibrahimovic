import { Link } from 'react-router-dom'
import { B2B, ClubCard, Contact, GalleryStrip, Isomax, Quality, Services, Ticker } from '../components/Sections'
import { Arrow, Img, Reveal, useSeo } from '../components/ui'

export default function Home() {
  useSeo(
    'IBRAHIMOVIĆ d.o.o. — Prodaja i distribucija goriva od 1996. | Bosanska Krupa',
    'IBRAHIMOVIĆ d.o.o. iz Bosanske Krupe — benzinska pumpa Ljusina, prodaja goriva u tranzitu, dostava lož ulja, samoposlužna autopraonica 00–24, mini market i caffe bar. Od 1996.',
  )
  const years = new Date().getFullYear() - 1996

  return (
    <>
      {/* 1 — HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-meta mono">
            <span>IBRAHIMOVIĆ d.o.o.</span>
            <span>Est. 28.02.1996.</span>
            <span>Ljusina bb, Bosanska Krupa</span>
            <span>Nafta · Distribucija · Usluge</span>
          </div>
          <div className="hero-head">
            <h1 className="t-xl">
              <span className="ln"><span>Snaga pouzdanosti.</span></span>
              <span className="ln"><span>Pokretač svakodnevice.</span></span>
            </h1>
            <div className="hero-side">
              <p className="lede">Prodaja i distribucija naftnih derivata, dostava lož ulja i moderna usluga na pumpi u Ljusini — za građane, firme i transportne operatere.</p>
              <div className="hero-actions">
                <Link className="btn btn-green" to={{ pathname: '/', hash: 'djelatnosti' }}>Naše djelatnosti <Arrow /></Link>
                <Link className="btn btn-outline" to="/kontakt">Kontaktirajte nas <Arrow /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-frame">
          <Img name="hero" mobile="hero-m" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL u sumrak" eager />
          <div className="hero-chip">
            <span className="mono">BP Ibrahimović</span>
            <b>Ljusina, Bosanska Krupa</b>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-stats">
            <div><b>{years}</b><span className="mono muted">godina na tržištu</span></div>
            <div><b>06</b><span className="mono muted">poslovnih jedinica</span></div>
            <div><b>ISOMAX</b><span className="mono muted">partner HIFA-OIL</span></div>
            <div><b>00–24</b><span className="mono muted">samoposlužna praona</span></div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* 2 — O KOMPANIJI */}
      <section className="sec" id="o-nama">
        <div className="wrap about">
          <div className="about-sticky">
            <span className="tag">01 — O kompaniji</span>
            <div className="year">1996<sup>Osnovano</sup></div>
          </div>
          <div className="about-body">
            <Reveal>
              <h2 className="t-l">Trideset godina brze i pouzdane distribucije goriva.</h2>
            </Reveal>
            <Reveal className="about-cols">
              <p>Od 28. februara 1996. gradimo kompaniju čija je osnovna djelatnost prodaja nafte i distribucija naftnih derivata — danas jednu od vodećih u Unsko-sanskom kantonu, prepoznatljivu po kvalitetu usluge, asortimanu i brzini isporuke.</p>
              <p>Danas poslujemo kroz šest jedinica: benzinsku pumpu, prodaju robe u tranzitu, dostavu lož ulja, samoposlužnu autopraonicu, caffe bar i mini market — sve pod jednim imenom.</p>
            </Reveal>
            <Reveal className="ledger">
              <div className="ledger-row"><span className="mono">Osnovano</span><div>28.02.1996.</div></div>
              <div className="ledger-row"><span className="mono">Sjedište</span><div>Ljusina bb, Bosanska Krupa</div></div>
              <div className="ledger-row"><span className="mono">Osnovna djelatnost</span><div>Prodaja nafte i distribucija naftnih derivata</div></div>
              <div className="ledger-row"><span className="mono">Vizija</span><div>Ozbiljna pozicija na tržištu kroz kontinuirano unapređenje i nove metode poslovanja</div></div>
              <div className="ledger-row"><span className="mono">Misija</span><div>Brza i kvalitetna prodaja i distribucija goriva uz stalno unapređenje organizacije i rada</div></div>
            </Reveal>
            <div className="about-photos">
              <Reveal img as="figure">
                <Img name="bp-ljusina-noc" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL u Ljusini" />
                <figcaption className="mono">Fig. 01 — BP Ibrahimović, Ljusina</figcaption>
              </Reveal>
              <Reveal img as="figure" delay={120}>
                <Img name="cisterne" alt="Autocisterne IBRAHIMOVIĆ" />
                <figcaption className="mono">Fig. 02 — Distribucija derivata</figcaption>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Quality />
      <Isomax />
      <ClubCard />
      <B2B />
      <GalleryStrip />
      <Contact />
    </>
  )
}
