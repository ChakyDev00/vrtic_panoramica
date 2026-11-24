import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { ContactCta } from "../components/contact-cta";
import { Icon, LeafDoodle, SunDoodle } from "../components/icons";
import { HomeMotion } from "../components/motion";
import { PresentationLink } from "../components/presentation-link";
import { ContactForm } from "./contact-form";
import { locations } from "../data/locations";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Kontakt | Vrtić Panoramica i Panoramica Junior",
  description: "Kontaktirajte Panoramicu i Panoramicu Junior. Pronađite telefone, e-mail, kontakt formu, radno vreme i lokacije naših objekata na Voždovcu.",
  openGraph: { title: "Kontakt | Vrtić Panoramica", description: "Prvi korak je razgovor. Tu smo za vaša pitanja o vrtiću, programima i upisu.", locale: "sr_RS", type: "website" },
};

export default function ContactPage() {
  return <>
    <a className="skip-link" href="#kontakt-sadrzaj">Pređi na sadržaj</a>
    <div id="kontakt-vrh" className="draft-bar" role="region" aria-label="Status radne verzije"><div className="container"><span><span className="status-dot" />Radni prikaz kontakt stranice</span><a href="#kontakt-napomene">Podaci za potvrdu <Icon name="arrow" /></a></div></div>
    <Header page="contact" />
    <main id="kontakt-sadrzaj" className={styles.page}>
      <section className={styles.intro} aria-labelledby="page-title">
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Putanja stranice"><Link href="/">Početna</Link><span aria-hidden="true">/</span><span aria-current="page">Kontakt</span></nav>
          <div className={styles.heading}>
            <LeafDoodle className={styles.introLeaf} /><SunDoodle className={styles.introSun} />
            <span className="eyebrow">Tu smo za vas</span>
            <h1 id="page-title">Par reči.<br />Početak <span className={styles.underlined}>lepe priče<svg viewBox="0 0 480 20" preserveAspectRatio="none" aria-hidden="true"><path d="M5 14Q210-4 475 9M42 20Q255 7 435 16" /></svg></span><span className="accent-dot">.</span></h1>
            <p>O prvim danima, malim koracima i svemu što vas zanima.<br className="desktop-break" /> Rado ćemo odgovoriti na vaša pitanja.</p>
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-labelledby="contact-info-title"><div className={`container ${styles.contactGrid}`}>
        <div className={styles.contactInfo}>
          <span className="eyebrow">Prvi korak je razgovor</span>
          <h2 id="contact-info-title">Hajde da se<br />upoznamo<span className="accent-dot">.</span></h2>
          <p className={styles.infoIntro}>Birate vrtić za svoje dete ili želite da saznate više o nama? Pozovite nas ili nam ostavite poruku.</p>
          <div className={styles.contactDetails}>
            <div className={styles.detail}><span className={`${styles.detailIcon} ${styles.phoneIcon}`}><Icon name="phone" /></span><div><h3>Pozovite nas</h3><PresentationLink className={styles.mainPhone} href="tel:+38162595662">062 595 662</PresentationLink><PresentationLink className={styles.secondaryPhone} href="tel:+381114003970">011 400 3970</PresentationLink></div></div>
            <div className={styles.detail}><span className={`${styles.detailIcon} ${styles.mailIcon}`}><Icon name="mail" /></span><div><h3>Pišite nam</h3><PresentationLink className={styles.email} href="mailto:nevena.dinic@panoramica.rs">nevena.dinic@panoramica.rs</PresentationLink></div></div>
            <div className={styles.detail}><span className={`${styles.detailIcon} ${styles.clockIcon}`}><Icon name="clock" /></span><div><h3>Naše radno vreme</h3><p>Ponedeljak–petak<span className={styles.hours}>07:00–18:00</span></p></div></div>
          </div>
          <div className={styles.visitNote}><Icon name="pin" /><div><p>Pronađite svoj put do našeg malog sveta.</p><a href="#kontakt-objekti" className="text-link">Pogledajte lokacije<Icon name="arrow" /></a></div></div>
        </div>
        <ContactForm />
      </div></section>

      <section id="kontakt-objekti" className={styles.locationsSection} aria-labelledby="contact-locations-title">
        <svg className={styles.locationsWave} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V21Q1260 60 1080 27T720 29T360 25T0 27Z" /></svg>
        <div className="container">
          <div className={`section-heading ${styles.locationsHeading}`} data-reveal><div><span className="eyebrow">Naši objekti i lokacije</span><h2 id="contact-locations-title">Dva prostora.<br />Ista ljubav, ista pažnja<span className="accent-dot">.</span></h2></div><p>Pronađite Panoramicu i Panoramicu Junior.<br />Radujemo se našem prvom susretu.</p></div>
          <div className={styles.locationGrid}>
            {locations.map((location, index) => <article id={location.id} className={styles.locationCard} key={location.id} data-reveal aria-labelledby={`${location.id}-title`}>
              <div className={styles.locationInfo}><span className={styles.locationNumber}>0{index + 1}</span><div><h3 id={`${location.id}-title`}>{location.name}</h3><p><Icon name="pin" /><span>{location.address}<br /><span className={styles.city}>{location.city}</span></span></p></div><Icon name="heart" className={styles.locationHeart} /></div>
              <iframe className={styles.map} src={location.mapEmbedUrl} title={`Mapa lokacije objekta ${location.name}, ${location.address}, Beograd`} width="600" height="320" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <div className={styles.mapFooter}><span><Icon name="clock" />Pon–pet, 07:00–18:00</span><PresentationLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`} className="text-link">Otvori mapu<Icon name="arrow" /><span className="sr-only"> za {location.name}</span></PresentationLink></div>
            </article>)}
          </div>
        </div>
      </section>
      <ContactCta id="upoznajte-nas" />
    </main>
    <Footer page="contact" />
    <HomeMotion />
  </>;
}
