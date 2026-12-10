import { Link } from 'react-router-dom'
import { Activities, B2B, ClubCard, Contact, GallerySection, Isomax, Quality } from '../components/Sections'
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
        <div className="hero-media">
          <Img name="hero" mobile="hero-m" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL u sumrak" eager />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-content">
            <span className="eyebrow fade-in" style={{ color: 'var(--green-bright)' }}>IBRAHIMOVIĆ d.o.o. · Od 1996.</span>
            <h1 className="h1">
              <span className="line"><span>Snaga pouzdanosti.</span></span>
              <span className="line"><span>Pokretač svakodnevice.</span></span>
            </h1>
            <p className="lead fade-in d1">
              Prodaja i distribucija naftnih derivata, dostava lož ulja i moderna usluga na benzinskoj pumpi u Ljusini — za građane, firme i transportne operatere.
            </p>
            <div className="hero-actions fade-in d2">
              <Link className="btn btn-primary" to={{ pathname: "/", hash: "djelatnosti" }}>Naše djelatnosti <Arrow /></Link>
              <Link className="btn btn-ghost" to="/kontakt">Kontaktirajte nas <Arrow /></Link>
            </div>
          </div>
          <div className="hero-bar fade-in d3">
            <div><b>{years} godina</b><span>na tržištu, od 28.02.1996.</span></div>
            <div><b>6 jedinica</b><span>poslovanja pod jednim imenom</span></div>
            <div><b>ISOMAX</b><span>ovlašteni partner HIFA-OIL</span></div>
            <div><b>00–24</b><span>samoposlužna autopraonica</span></div>
          </div>
        </div>
      </section>

      {/* 2 — O KOMPANIJI */}
      <section className="section" id="o-nama">
        <div className="wrap">
          <div className="intro-grid">
            <Reveal>
              <span className="eyebrow">O kompaniji</span>
              <div className="year-mark">
                1996
                <small>Privatna kompanija · Bosanska Krupa</small>
              </div>
            </Reveal>
            <Reveal className="intro-text" delay={120}>
              <p className="big">
                Od 28. februara 1996. gradimo kompaniju čija je osnovna djelatnost prodaja nafte i distribucija naftnih derivata — danas jednu od vodećih u Unsko-sanskom kantonu.
              </p>
              <p>
                Prepoznatljivi smo po kvalitetu usluge, asortimanu i brzoj distribuciji goriva. Danas poslujemo kroz šest jedinica: benzinsku pumpu, prodaju robe u tranzitu, dostavu lož ulja, samoposlužnu autopraonicu, caffe bar i mini market.
              </p>
              <div className="intro-cols">
                <div>
                  <h4>Vizija</h4>
                  <p>Zadržati ozbiljnu poziciju na tržištu kroz kontinuirano unapređenje i nove metode poslovanja.</p>
                </div>
                <div>
                  <h4>Misija</h4>
                  <p>Brza i kvalitetna prodaja i distribucija goriva, uz stalno unapređenje poslovne politike, organizacije i rada.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="intro-media">
            <Reveal img as="figure" className="wide">
              <Img name="bp-ljusina-noc" alt="Benzinska pumpa IBRAHIMOVIĆ-OIL u Ljusini noću" />
              <figcaption>BP IBRAHIMOVIĆ — Ljusina, Bosanska Krupa</figcaption>
            </Reveal>
            <Reveal img as="figure" className="tall" delay={120}>
              <Img name="cisterne" alt="Autocisterne IBRAHIMOVIĆ" />
              <figcaption>Distribucija naftnih derivata</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — DJELATNOSTI */}
      <Activities />

      {/* 4 — KVALITETA + ISOMAX */}
      <Quality />
      <Isomax compact />

      {/* 5 — CLUB CARD */}
      <ClubCard />

      {/* 6 — B2B */}
      <B2B />

      {/* 7 — GALERIJA */}
      <GallerySection />

      {/* 8 — KONTAKT */}
      <Contact />
    </>
  )
}
