import { useState } from 'react'
import type { FormEvent } from 'react'

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>

function MenuIcon({ open }: { open: boolean }) {
  return <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <section className="hero" id="alku">
        <div className="hero-shade" />
        <header className="site-header">
          <a className="brand" href="#alku" aria-label="Akaki Oy, etusivu" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>Akaki <em>Oy</em></span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Sulje valikko' : 'Avaa valikko'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span>Valikko</span><MenuIcon open={menuOpen} />
          </button>
          <nav className={menuOpen ? 'is-open' : ''} aria-label="Päävalikko">
            <a href="#palvelut" onClick={closeMenu}>Palvelut</a>
            <a href="#meista" onClick={closeMenu}>Meistä</a>
            <a href="#yhteystiedot" onClick={closeMenu}>Yhteystiedot</a>
            <a className="button button-small" href="#yhteystiedot" onClick={closeMenu}>Ota yhteyttä <Arrow /></a>
          </nav>
        </header>

        <div className="hero-content container">
          <p className="eyebrow light">Akaki Oy · Turku</p>
          <h1>Tilitoimisto, jonka<br /><i>tarina alkaa sinusta.</i></h1>
          <p className="hero-copy">[Yrityksen lyhyt esittely tähän]</p>
          <a className="button button-cream" href="#yhteystiedot">Ota yhteyttä <Arrow /></a>
        </div>
        <a href="#palvelut" className="scroll-cue" aria-label="Siirry palveluihin"><span>Vieritä tutustumaan</span><b>↓</b></a>
        <div className="hero-coordinates">60°27′N&nbsp;&nbsp;22°16′E</div>
      </section>

      <section id="palvelut" className="services section">
        <div className="container">
          <div className="section-intro split-heading">
            <p className="eyebrow">01 / Palvelut</p>
            <div>
              <h2>Selkeyttä talouden<br />jokaiseen vaiheeseen.</h2>
              <p className="lead">[Kuvaus siitä, miten Akaki Oy auttaa asiakkaitaan tähän]</p>
            </div>
          </div>
          <div className="service-list">
            {['[Palvelu 1]', '[Palvelu 2]', '[Palvelu 3]'].map((service, index) => (
              <article className="service-item" key={service}>
                <span className="service-number">0{index + 1}</span>
                <h3>{service}</h3>
                <p>[Palvelun kuvaus tähän]</p>
                <a href="#yhteystiedot" aria-label={`Kysy lisää: ${service}`}>Lisätietoa <Arrow /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="statement section">
        <div className="container statement-grid">
          <p className="eyebrow light">02 / Akaki Oy</p>
          <p className="statement-copy">“[Yrityksen vahvuutta tai toimintatapaa kuvaava ajatus tähän]”</p>
          <div className="statement-detail"><span className="line" /> Tilitoimisto Turussa</div>
        </div>
      </section>

      <section className="strengths section">
        <div className="container strengths-layout">
          <div className="strengths-art" aria-hidden="true">
            <div className="sun" /><div className="shore shore-one" /><div className="shore shore-two" />
            <span>AKAKI / TURKU</span>
          </div>
          <div className="strengths-content">
            <p className="eyebrow">03 / Miksi Akaki</p>
            <h2>Paikka yrityksen<br /><i>vahvuuksille.</i></h2>
            <div className="strength-list">
              {['[Yrityksen vahvuus tähän]', '[Yrityksen vahvuus tähän]', '[Yrityksen vahvuus tähän]'].map((strength, index) => <p key={`${strength}-${index}`}><span>0{index + 1}</span>{strength}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section id="meista" className="about section">
        <div className="container about-grid">
          <div className="portrait-placeholder">
            <div className="portrait-silhouette" aria-hidden="true"><span /></div>
            <p>[Yrittäjän kuva tähän]</p>
          </div>
          <div className="about-copy">
            <p className="eyebrow">04 / Meistä</p>
            <h2>Yhteistyö alkaa<br />kohtaamisesta.</h2>
            <p className="lead">[Yrityksen esittely tähän]</p>
            <div className="signature"><strong>[Yrittäjän nimi]</strong><span>[Yrittäjän rooli]</span></div>
          </div>
        </div>
      </section>

      <section className="process section">
        <div className="container">
          <div className="section-intro process-intro"><p className="eyebrow">05 / Näin yhteistyö alkaa</p><h2>Aluksi kuunnellaan.</h2></div>
          <ol>
            {['Yhteydenotto', 'Tarpeen kartoitus', 'Yhteistyön aloitus'].map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong><Arrow /></li>)}
          </ol>
          <p className="process-note">[Lisätietoa yhteistyön aloituksesta tähän]</p>
        </div>
      </section>

      <section id="yhteystiedot" className="contact section">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="eyebrow light">06 / Yhteystiedot</p>
            <h2>Otetaan<br /><i>yhteyttä.</i></h2>
            <p>[Lyhyt yhteydenottoa ohjaava teksti tähän]</p>
            <div className="contact-links">
              <a href="tel:+358505728990"><span>Puhelin</span>050 572 8990 <Arrow /></a>
              <a href="mailto:kim.seljanne@gmail.com"><span>Sähköposti</span>kim.seljanne@gmail.com <Arrow /></a>
              <p><span>Sijainti</span>Turku</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-top"><p>Yhteydenottopyyntö</p><span>Kaikki kentät ovat täytettävissä</span></div>
            <label>Nimi<input required name="name" autoComplete="name" /></label>
            <label>Sähköposti<input required name="email" type="email" autoComplete="email" /></label>
            <div className="form-row"><label>Puhelinnumero<input name="phone" type="tel" autoComplete="tel" /></label><label>Yritys<input name="company" autoComplete="organization" /></label></div>
            <label>Viesti<textarea required name="message" rows={4} /></label>
            {sent ? <p className="form-success" role="status">Kiitos! Tämä on esittelylomake, joten viestiä ei lähetetty.</p> : <button className="button button-cream" type="submit">Lähetä yhteydenotto <Arrow /></button>}
          </form>
        </div>
      </section>

      <footer>
        <div className="container footer-main">
          <a className="brand" href="#alku"><span className="brand-mark" aria-hidden="true">A</span><span>Akaki <em>Oy</em></span></a>
          <p>Tilitoimisto · Turku</p>
          <a href="mailto:kim.seljanne@gmail.com">kim.seljanne@gmail.com</a>
          <a href="tel:+358505728990">050 572 8990</a>
        </div>
        <p className="disclaimer">Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</p>
      </footer>
    </main>
  )
}

export default App
