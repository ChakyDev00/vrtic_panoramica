import type { Metadata } from "next";
import Link from "next/link";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { Icon, type IconName } from "../components/icons";
import { PresentationLink } from "../components/presentation-link";
import { locations } from "../data/locations";
import { ContentSection, RelatedLink } from "../components/content-sections";
import styles from "../components/inner-page.module.css";

const title = "Objekti i prostor | Panoramica i Panoramica Junior";
const description = "Upoznajte Panoramicu i Panoramicu Junior: prostor, aktivnosti, fotografije i mape lokacija. Dva prostora, ista ljubav i ista pažnja.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

// Concept copy, age ranges and photo assignments are demo content.
// Replace each record with the client's final facility details and photos.
const conceptDetails: { age: string; label: string; heading: string; description: string; images: { file: string; alt: string }[]; activities: { icon: IconName; title: string; text: string }[] }[] = [
  {
    age: "3–7 godina", label: "Za velike male istraživače", heading: "Prostor za ideje koje rastu.", description: "U Panoramici radoznalost vodi dan. Crtamo, pričamo, postavljamo pitanja i istražujemo svet zajedno. Kutke za igru i stvaranje dopunjuju mesta za druženje, odmor i prve pripreme za školu.",
    images: [{ file: "gallery-1", alt: "Prostrana soba za igru sa šarenim nameštajem" }, { file: "gallery-3", alt: "Zajednički prostor sa dečjim stolovima i kružnim svetlima" }, { file: "gallery-9", alt: "Trpezarija sa stolovima i stolicama prilagodjenim deci" }],
    activities: [{ icon: "chat", title: "Učenje kroz priče i igru", text: "Kreativne radionice, mali eksperimenti i engleski kroz CLIL aktivnosti." }, { icon: "leaf", title: "Mali čuvari prirode", text: "Eko-teme, upoznavanje biljaka i zajedničko negovanje dobrih navika." }, { icon: "certificate", title: "Korak bliže školi", text: "Druženje, samostalnost i istraživački zadaci za predškolce." }],
  },
  {
    age: "12 meseci–3 godine", label: "Za prve korake i otkrića", heading: "Mali svet, velika sigurnost.", description: "Panoramica Junior je mesto za nežan početak vrtićke priče. Prostor zamišljen za najmladje prati njihov ritam: od prvih istraživanja i zajedničke igre do mirnih trenutaka za odmor.",
    images: [{ file: "room-2", alt: "Kutak za dečju igru sa igračkama i malim stolicama" }, { file: "gallery-5", alt: "Soba za aktivnosti i druženje mališana" }, { file: "gallery-6", alt: "Topao prostor sa nameštajem prilagodjenim deci" }],
    activities: [{ icon: "heart", title: "Prvi dani uz podršku", text: "Postepeno upoznavanje novog prostora, vaspitača i drugara." }, { icon: "leaf", title: "Otkrivanje svim čulima", text: "Boje, teksture, zvukovi i pokret kroz male senzorne igre." }, { icon: "team", title: "Male veštine, veliki koraci", text: "Prve reči, samostalni pokušaji i svakodnevna razmena sa roditeljima." }],
  },
];

export default function LocationsPage() {
  return <InnerPage page="locations">
    <PageIntro label="Objekti i prostor" eyebrow="Panoramica i Panoramica Junior" title={<>Dva prostora.<br /><Underline>Ista ljubav, ista pažnja</Underline></>}>Dva mala sveta za velika otkrića. Zavirite u naše prostore,<br className="desktop-break" /> upoznajte njihovu svakodnevicu i pronadjite nas na mapi.</PageIntro>

    <section id="predstavljanje-objekata" className={styles.section} aria-label="Predstavljanje naših objekata"><div id="objekti" className="container">

      {locations.map((location, index) => {
        const details = conceptDetails[index];
        return <article id={location.id} className={`${styles.locationArticle} ${index === 1 ? styles.locationReverse : ""}`} key={location.id} aria-labelledby={`${location.id}-title`}>
          <header className={styles.locationHeader} data-reveal><span className={styles.number}>0{index + 1}</span><div><span className="eyebrow">{details.label}</span><h2 id={`${location.id}-title`}>{location.name}<span className="accent-dot">.</span></h2></div></header>
          <div className={styles.locationGrid}>
            <div className={styles.locationPhotos} data-reveal><figure className={styles.locationMainPhoto}><Image src={`/images/panoramica/${details.images[0].file}.webp`} alt={`${details.images[0].alt}`} width={1000} height={667} sizes="(max-width: 750px) 90vw, 575px" /><figcaption className={styles.photoBadge}><Icon name="heart" />Mesto za našu malu svakodnevicu</figcaption></figure><div className={styles.photoStrip}>{details.images.slice(1).map(photo => <Image key={photo.file} src={`/images/panoramica/${photo.file}.webp`} alt={`${photo.alt}`} width={1000} height={667} sizes="(max-width: 750px) 43vw, 280px" />)}</div></div>
            <div className={styles.locationCopy} data-reveal><div className={styles.pills}><span>{details.age}</span><span>Voždovac</span></div><h3>{details.heading}</h3><p>{details.description}</p><ul className={styles.activities}>{details.activities.map(activity => <li key={activity.title}><Icon name={activity.icon} /><div><h4>{activity.title}</h4><p>{activity.text}</p></div></li>)}</ul><Link href="/kontakt/#kontakt-forma" className="text-link">Pitajte nas o ovom objektu<Icon name="arrow" /><span className="sr-only"> {location.name}</span></Link></div>
          </div>
          <div className={styles.mapPanel} data-reveal><div className={styles.mapDetails}><h3>Ovde nas možete pronaći<span className="accent-dot">.</span></h3><p><Icon name="pin" /><span><strong>{location.address}</strong><br />{location.city}</span></p><p><Icon name="clock" /><span>Ponedeljak–petak<br /><strong>07:00–18:00</strong></span></p><PresentationLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`} className="text-link">Otvori mapu<Icon name="arrow" /><span className="sr-only"> za {location.name}</span></PresentationLink></div><iframe className={styles.map} src={location.mapEmbedUrl} title={`Mapa: ${location.name}, ${location.address}, Beograd`} width="600" height="300" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        </article>;
      })}
    </div></section>

    <section className={`${styles.section} ${styles.sage}`} aria-labelledby="shared-approach-title"><div className="container"><div className={styles.centerHeading} data-reveal><span className="eyebrow">Ono što nas povezuje</span><h2 id="shared-approach-title">Dva prostora.<br />Jedan zajednički pristup<span className="accent-dot">.</span></h2><p>U kom god prostoru da počne vaša priča, važni su nam isti mali, veliki koraci.</p></div><div className={styles.valuesGrid}>{[{ icon: "heart" as const, title: "Pažnja prema detetu", text: "Razumevanje potreba, uvažavanje ritma i ohrabrenje za svaki novi pokušaj." }, { icon: "team" as const, title: "Podrška stručnog tima", text: "Vaspitači i stručni saradnici zajedno prate odrastanje i razvoj mališana." }, { icon: "chat" as const, title: "Poverenje porodice", text: "Otvoren razgovor, svakodnevna razmena i saradnja od prvog susreta." }].map(item => <article className={styles.valueCard} key={item.title} data-reveal><span className={styles.valueIcon}><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    <ContentSection id="kapaciteti-i-uzrasne-grupe" eyebrow="Pronadjimo mesto za vaše dete" title="Kapaciteti i uzrasne grupe" sage>
      <p>Vaspitno-obrazovni rad predstavljen je kroz četiri uzrasne celine: 12–24 meseca, 24–36 meseci, 3–5,5 godina i pripremni predškolski program 5,5–7 godina. O izboru grupe razgovaramo zajedno sa porodicom.</p>
      <p>Za aktuelne informacije o kapacitetu objekata, raspoloživim mestima i odgovarajućoj grupi za uzrast vašeg deteta obratite nam se direktno.</p>
      <RelatedLink href="/upis/">Pogledajte informacije o upisu</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
