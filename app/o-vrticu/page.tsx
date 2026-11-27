import type { Metadata } from "next";
import Link from "next/link";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { Icon, type IconName } from "../components/icons";
import { ContentSection, RelatedLink } from "../components/content-sections";
import { ExperienceFeatures } from "../components/experience-features";
import styles from "../components/inner-page.module.css";

const title = "O nama | Vrtić Panoramica";
const description = "Upoznajte Panoramicu, naš pristup odrastanju, stručni tim i saradnju sa porodicom. Mesto za igru, istraživanje i male, velike korake.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "heart", title: "Svako dete ima svoj ritam", text: "Prepoznajemo sposobnosti i interesovanja svakog deteta. Podstičemo njegovu radoznalost i stvaralaštvo, uz prostor da uči, istražuje i napreduje svojim tempom." },
  { icon: "chat", title: "Učimo da brinemo", text: "Kroz druženje i zajedničke aktivnosti učimo da prihvatamo različitosti, pomažemo drugima i čuvamo prirodu. Negujemo uvažavanje, prijateljstvo i osećaj pripadnosti." },
  { icon: "team", title: "Porodica je naš partner", text: "Gradimo odnos poverenja sa roditeljima i uvažavamo potrebe porodice. Razmenjujemo iskustva i pružamo podršku kako bismo zajedno pratili i podsticali detetov razvoj." },
];

export default function AboutPage() {
  return <InnerPage page="about">
    <PageIntro label="O nama" eyebrow="Dobro došli u Panoramicu" title={<>Veliki svet.<br /><Underline>Mali, važni koraci</Underline></>}>Mesto gde se pitanja slušaju, prijateljstva rastu,<br className="desktop-break" /> a svako dete ima prostora da bude baš ono što jeste.</PageIntro>

    <section id="predstavljanje-vrtica" className={`${styles.section} ${styles.sage}`} aria-labelledby="our-story-title"><div className={`container ${styles.split}`}>
      <div className={styles.archPhoto} data-reveal><Image src="/images/panoramica/gallery-3.webp" alt="Svetao prostor Panoramice sa dečjim stolovima, kružnim svetlima i ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 540px" priority /><span className={styles.photoNote}><Icon name="heart" /><span>Tu gde se osećamo<br />kao svoji.</span></span></div>
      <div className={styles.copy} data-reveal><span className="eyebrow">Naša priča</span><h2 id="our-story-title">Detinjstvo koje<br />ima svoj pogled<span className="accent-dot">.</span></h2><p>Na Voždovcu, u naselju Panorama, gradimo svet u kome ima mesta za radoznalost, maštu i mnogo malih otkrića. Našu ustanovu čine Panoramica i Panoramica Junior.</p><p>Verujemo da osećaj sigurnosti i odnos poverenja daju detetu slobodu da proba, pita i raste. Zato upoznajemo svako dete, poštujemo njegov ritam i zajedno sa porodicom pratimo njegove korake.</p><Link href="/objekti/" className="text-link">Upoznajte naša dva objekta<Icon name="arrow" /></Link></div>
    </div></section>

    <section id="misija-vizija-i-vrednosti" className={`${styles.section} ${styles.white}`} aria-labelledby="approach-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Ono što nam je važno</span><h2 id="approach-title">Sigurnost za odrastanje.<br />Sloboda za istraživanje<span className="accent-dot">.</span></h2></div><p>Negujemo poverenje, podstičemo radoznalost i stvaramo prostor u kome svako dete može da razvija svoje potencijale.</p></div>
      <div className={styles.missionCopy}><p><strong>Naša misija</strong> je da svakom detetu pružimo bezbedno i podsticajno okruženje za razvoj njegovih potencijala, uz uvažavanje njegovih sposobnosti, potreba i interesovanja.</p><p><strong>Naša vizija</strong> je vrtić koji stalno unapredjuje kvalitet svog rada i saradnju sa porodicom i zajednicom, stvarajući sve bolje uslove za odrastanje dece.</p></div>
      <div className={styles.valuesGrid}>{values.map(value => <article className={styles.valueCard} key={value.title} data-reveal><span className={styles.valueIcon}><Icon name={value.icon} /></span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div>
    </div></section>

    <ContentSection id="sertifikati-i-priznanja" eyebrow="Briga o svetu koji delimo" title="Sertifikati i priznanja" sage>
      <p>Panoramica ima sertifikat medjunarodne Eko-škole. Brigu o okruženju povezujemo sa svakodnevnim prilikama za istraživanje, saradnju i odgovoran odnos prema prirodi.</p>

      <RelatedLink href="/eko-skola/">Upoznajte našu Eko-školu</RelatedLink>
    </ContentSection>
    <ExperienceFeatures />

    <section id="tim" className={`${styles.section} ${styles.sage}`} aria-labelledby="team-title"><div className={`container ${styles.copy}`}><span className="eyebrow">Naš tim</span><h2 id="team-title">Ljudi koji su tu za male, velike korake<span className="accent-dot">.</span></h2><p>Upoznajte naše vaspitače i stručne saradnike na zasebnoj stranici posvećenoj timu.</p><Link className="text-link" href="/nas-tim/">Upoznajte naš tim<Icon name="arrow" /></Link></div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="family-title"><div className={`container ${styles.familyGrid}`}>
      <div className={styles.copy} data-reveal><span className="eyebrow">Vrtić i porodica</span><h2 id="family-title">Isti tim,<br />od prvog dana<span className="accent-dot">.</span></h2><p>Vi najbolje poznajete svoje dete. Zato su vaša zapažanja, pitanja i iskustva važan deo naše svakodnevice.</p><ul className={styles.checkList}><li><Icon name="check" />Svakodnevna razmena sa vaspitačima</li><li><Icon name="check" />Zajedničko praćenje napretka i interesovanja</li><li><Icon name="check" />Razgovor i podrška tokom prilagodjavanja</li></ul><Link href="/kontakt/" className="text-link">Hajde da se upoznamo<Icon name="arrow" /></Link></div>
      <Image className={styles.familyPhoto} src="/images/panoramica/gallery-4.webp" alt="Dobrodošlica u Panoramicu, prijemni pult sa logom i dečjim ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 550px" data-reveal />
    </div></section>
  </InnerPage>;
}
