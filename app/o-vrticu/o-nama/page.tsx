import type { Metadata } from "next";
import Link from "next/link";
import Image from "../../components/site-image";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { Icon } from "../../components/icons";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import { ExperienceFeatures } from "../../components/experience-features";
import styles from "../../components/inner-page.module.css";
import about from "./about.module.css";

const title = "O nama | Vrtić Panoramica";
const description = "Upoznajte Panoramicu: toplo i podsticajno okruženje za decu od 12 meseci do 7 godina, našu misiju, viziju i partnerstvo sa porodicom.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const missionValues = [
  "Razvijamo kreativnost, radoznalost i stvaralački duh.",
  "Podstičemo samostalnost, samopouzdanje i odgovornost.",
  "Negujemo porodične, tradicionalne i univerzalne ljudske vrednosti.",
  "Razvijamo empatiju, toleranciju i uvažavanje različitosti.",
  "Jačamo partnerstvo sa porodicom i pružamo podršku roditeljima.",
  "Negujemo ljubav prema prirodi i ekološku svest od najranijeg uzrasta.",
  "Kontinuirano se stručno usavršavamo i unapredjujemo kvalitet vaspitno-obrazovnog rada.",
];

const visionGoals = [
  "Unapredjivanje kvaliteta rada i uvodjenje pedagoških inovacija.",
  "Praćenje i podržavanje razvoja svakog deteta.",
  "Jačanje saradnje sa porodicom i širom zajednicom.",
  "Proširivanje kapaciteta i obogaćivanje sadržaja ustanove.",
  "Razvijanje ekološke svesti, humanosti i prihvatanja različitosti.",
  "Kontinuirani profesionalni razvoj zaposlenih i negovanje kulture timskog rada.",
];

export default function AboutPage() {
  return <InnerPage page="about">
    <PageIntro parent={{ label: "O vrtiću" }} label="O nama" eyebrow="Dobro došli u Panoramicu" title={<>Veliki svet.<br /><Underline>Mali, važni koraci</Underline></>}>Mesto gde se pitanja slušaju, prijateljstva rastu,<br className="desktop-break" /> a svako dete ima prostora da bude baš ono što jeste.</PageIntro>

    <section id="predstavljanje-vrtica" className={`${styles.section} ${styles.sage}`} aria-labelledby="our-story-title"><div className={`container ${styles.split}`}>
      <div className={styles.archPhoto} data-reveal><Image src="/images/panoramica/gallery-3.webp" alt="Svetao prostor Panoramice sa dečjim stolovima, kružnim svetlima i ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 540px" priority /><span className={styles.photoNote}><Icon name="heart" /><span>Tu gde se osećamo<br />kao svoji.</span></span></div>
      <div className={styles.copy} data-reveal><span className="eyebrow">Naša priča</span><h2 id="our-story-title">Detinjstvo koje<br />ima svoj pogled<span className="accent-dot">.</span></h2><p>U vrtiću „Panoramica” stvaramo toplo, sigurno i podsticajno okruženje u kome deca od 12 meseci do 7 godina kroz igru, istraživanje i stvaralaštvo otkrivaju svet oko sebe. Našu ustanovu čine dva objekta: Panoramica i Panoramica Junior.</p><p>Naš stručni tim vaspitača i saradnika primenjuje savremene pedagoške pristupe, neguje autentičnost svakog deteta i uvažava njegove individualne potrebe, interesovanja i potencijale. Tako pružamo podršku celovitom rastu i razvoju deteta.</p><p>Želimo da se svako dete oseća prihvaćeno, voljeno i sigurno, da sa radošću dolazi u vrtić, razvija samopouzdanje i stvara dragocene uspomene na detinjstvo.</p><Link href="/o-vrticu/objekti-i-prostor/" className="text-link">Upoznajte naša dva objekta<Icon name="arrow" /></Link></div>
    </div></section>

    <section id="misija-vizija-i-vrednosti" className={`${styles.section} ${styles.white}`} aria-labelledby="approach-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Ono što nam je važno</span><h2 id="approach-title">Sigurnost za odrastanje.<br />Sloboda za istraživanje<span className="accent-dot">.</span></h2></div><p>Naša misija, vizija i vrednosti povezuju svakodnevnu brigu o detetu sa razvojem cele zajednice.</p></div>
      <div className={about.purposeGrid}>
        <article id="nasa-misija" className={about.purposeCard} aria-labelledby="mission-title" data-reveal>
          <span className={styles.valueIcon}><Icon name="heart" /></span><h3 id="mission-title">Naša misija</h3>
          <p className={about.statement}>Verujemo da je svako dete jedinstveno, vredno i da u sebi nosi neograničene mogućnosti za rast i razvoj.</p>
          <p>Kroz savremene pedagoške pristupe, igru, istraživanje i neposredno iskustvo podstičemo celovit razvoj deteta, negujemo njegove individualne potencijale i pripremamo ga za buduće životne izazove.</p>
          <h4>Svoju misiju ostvarujemo kroz vrednosti koje živimo:</h4>
          <ul className={about.purposeList}>{missionValues.map(value => <li key={value}><Icon name="check" /><span>{value}</span></li>)}</ul>
        </article>
        <article id="nasa-vizija" className={about.purposeCard} aria-labelledby="vision-title" data-reveal>
          <span className={styles.valueIcon}><Icon name="leaf" /></span><h3 id="vision-title">Naša vizija</h3>
          <p className={about.statement}>Vrtić koji raste, razvija se i uči zajedno sa decom, porodicom i zajednicom.</p>
          <p>Težimo da Panoramica bude savremena, otvorena i inovativna ustanova koja kontinuirano unapredjuje kvalitet vaspitno-obrazovnog rada, prateći potrebe deteta, porodice i društva.</p>
          <h4>Naša vizija usmerena je na:</h4>
          <ul className={about.purposeList}>{visionGoals.map(goal => <li key={goal}><Icon name="check" /><span>{goal}</span></li>)}</ul>
        </article>
      </div>
      <p className={about.closing}>Panoramica — zajednica koja uči, raste i razvija se zajedno.</p>
    </div></section>

    <ContentSection id="sertifikati-i-priznanja" eyebrow="Briga o svetu koji delimo" title="Sertifikati i priznanja" sage>
      <p>Panoramica ima sertifikat medjunarodne Eko-škole. Brigu o okruženju povezujemo sa svakodnevnim prilikama za istraživanje, saradnju i odgovoran odnos prema prirodi.</p>

      <RelatedLink href="/vise-od-vrtica/eko-skola/">Upoznajte našu Eko-školu</RelatedLink>
    </ContentSection>
    <ExperienceFeatures />

    <section id="tim" className={`${styles.section} ${styles.sage}`} aria-labelledby="team-title"><div className={`container ${styles.copy}`}><span className="eyebrow">Naš tim</span><h2 id="team-title">Ljudi koji su tu za male, velike korake<span className="accent-dot">.</span></h2><p>Srce Panoramice čine ljudi koji sa ljubavlju i posvećenošću učestvuju u odrastanju svakog deteta. Upoznajte naš tim i način na koji zajedno pružamo podršku deci i porodicama.</p><Link className="text-link" href="/o-vrticu/nas-tim/">Upoznajte naš tim<Icon name="arrow" /></Link></div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="family-title"><div className={`container ${styles.familyGrid}`}>
      <div className={styles.copy} data-reveal><span className="eyebrow">Vrtić i porodica</span><h2 id="family-title">Isti tim,<br />od prvog dana<span className="accent-dot">.</span></h2><p>Posebnu pažnju posvećujemo partnerskom odnosu sa roditeljima, zasnovanom na medjusobnom poverenju, poštovanju i otvorenoj komunikaciji. Vi najbolje poznajete svoje dete, pa su vaša zapažanja, pitanja i iskustva važan deo naše svakodnevice.</p><ul className={styles.checkList}><li><Icon name="check" />Svakodnevna razmena sa vaspitačima</li><li><Icon name="check" />Zajedničko praćenje napretka i interesovanja</li><li><Icon name="check" />Razgovor i podrška tokom prilagodjavanja</li></ul><Link href="/kutak-za-roditelje/#saradnja-i-podrska" className="text-link">Više o saradnji sa porodicom<Icon name="arrow" /></Link></div>
      <Image className={styles.familyPhoto} src="/images/panoramica/gallery-4.webp" alt="Dobrodošlica u Panoramicu, prijemni pult sa logom i dečjim ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 550px" data-reveal />
    </div></section>
  </InnerPage>;
}
