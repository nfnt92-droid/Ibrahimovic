import { Link } from 'react-router-dom'
import { B2B, ClubCard, Contact, GalleryStrip, Isomax, Quality, Services } from '../components/Sections'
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
          <div className="hero-head">
            <span className="tag">IBRAHIMOVIĆ d.o.o. · Bosanska Krupa · Od 1996.</span>
            <h1 className="t-xl">
              <span className="ln">Snaga pouzdanosti.</span>
              <span className="ln">Pokretač svakodnevice.</span>
            </h1>
            <div className="hero-side">
              <p className="lede">Prodaja i distribucija naftnih derivata, dostava lož ulja i moderna usluga na benzinskoj pumpi u Ljusini — za građane, firme i transportne operatere.</p>
              <div className="hero-actions">
                <Link className="btn btn-green" to={{ pathname: '/', hash: 'djelatnosti' }}>Naše djelatnosti <Arrow /></Link>
                <Link className="btn btn-outline" to="/kontakt">Kontaktirajte nas</Link>
              </div>
            </div>
          </div>
          <div className="hero-frame">
            <Img name="hero" mobile="hero-m" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL u sumrak" eager />
          </div>
          <div className="hero-cap">
            <span className="mono">BP Ibrahimović — Ljusina, Bosanska Krupa</span>
            <span className="mono">Benzinska pumpa · Car wash · Mini market · Caffe bar</span>
          </div>
          <div className="hero-stats">
            <div><b>{years}<em>+</em></b><span className="mono">Godina na tržištu</span></div>
            <div><b>6</b><span className="mono">Poslovnih jedinica</span></div>
            <div><b>ISOMAX</b><span className="mono">Partner HIFA-OIL</span></div>
            <div><b>00–24</b><span className="mono">Samoposlužna praona</span></div>
          </div>
        </div>
      </section>

      {/* 2 — O KOMPANIJI */}
      <section className="sec" id="o-nama">
        <div className="wrap about">
          <div className="about-sticky">
            <span className="tag">O kompaniji</span>
            <div><div className="year">1996<sup>Godina osnivanja</sup></div><div className="year-rule" /></div>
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
                <Img name="bp-dan" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL i caffe bar" />
                <figcaption className="mono">BP Ibrahimović-Oil i caffe bar</figcaption>
              </Reveal>
              <Reveal img as="figure" delay={120}>
                <Img name="cisterne" alt="Autocisterne IBRAHIMOVIĆ" />
                <figcaption className="mono">Transport naftnih derivata</figcaption>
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
