import type { Metadata } from "next";
import Link from "next/link";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { Icon, type IconName } from "../components/icons";
import { teamGroups } from "../data/team";
import { LearningFeatures } from "../components/learning-features";
import styles from "../components/inner-page.module.css";

const title = "Naš mali svet | Vrtić Panoramica";
const description = "Upoznajte Panoramicu, naš pristup odrastanju, stručni tim i saradnju sa porodicom. Mesto za igru, istraživanje i male, velike korake.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "heart", title: "Svako dete je svoj svet", text: "Pratimo interesovanja, prepoznajemo snage i ostavljamo prostor da dete istražuje u svom ritmu. Mali koraci zaslužuju veliku pažnju." },
  { icon: "chat", title: "Igra otvara velika pitanja", text: "Kroz priče, pokret, stvaranje i istraživanje, svakodnevni trenuci postaju prilike za učenje, samostalnost i nova prijateljstva." },
  { icon: "team", title: "Rastemo zajedno", text: "Roditelji su naši partneri. Razgovorom i razmenom zapažanja gradimo poverenje i zajedno pratimo detetovo odrastanje." },
];

export default function AboutPage() {
  return <InnerPage page="about" label="Naš mali svet">
    <PageIntro label="Naš mali svet" eyebrow="Dobro došli u Panoramicu" title={<>Veliki svet.<br /><Underline>Mali, važni koraci</Underline></>}>Mesto gde se pitanja slušaju, prijateljstva rastu,<br className="desktop-break" /> a svako dete ima prostora da bude baš ono što jeste.</PageIntro>

    <section className={`${styles.section} ${styles.sage}`} aria-labelledby="our-story-title"><div className={`container ${styles.split}`}>
      <div className={styles.archPhoto} data-reveal><Image src="/images/panoramica/gallery-3.webp" alt="Svetao prostor Panoramice sa dečjim stolovima, kružnim svetlima i ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 540px" priority /><span className={styles.photoNote}><Icon name="heart" /><span>Tu gde se osećamo<br />kao svoji.</span></span></div>
      <div className={styles.copy} data-reveal><span className="eyebrow">Naša priča</span><h2 id="our-story-title">Detinjstvo koje<br />ima svoj pogled<span className="accent-dot">.</span></h2><p>Na Voždovcu, u naselju Panorama, gradimo svet u kome ima mesta za radoznalost, maštu i mnogo malih otkrića. Našu ustanovu čine Panoramica i Panoramica Junior.</p><p>Verujemo da osećaj sigurnosti i odnos poverenja daju detetu slobodu da proba, pita i raste. Zato upoznajemo svako dete, poštujemo njegov ritam i zajedno sa porodicom pratimo njegove korake.</p><Link href="/objekti/" className="text-link">Upoznajte naša dva objekta<Icon name="arrow" /></Link></div>
    </div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="approach-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Ono što nam je važno</span><h2 id="approach-title">Pažnja koja se vidi<br />u malim stvarima<span className="accent-dot">.</span></h2></div><p>U načinu na koji se pozdravimo, saslušamo pitanje i ohrabrimo sledeći pokušaj.</p></div>
      <div className={styles.valuesGrid}>{values.map(value => <article className={styles.valueCard} key={value.title} data-reveal><span className={styles.valueIcon}><Icon name={value.icon} /></span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div>
    </div></section>

    <section className={`${styles.section} ${styles.learningOverview}`} aria-labelledby="clil-title eco-title"><div className="container">
      <LearningFeatures headingLevel={2} />
    </div></section>

    <section id="tim" className={`${styles.section} ${styles.sage}`} aria-labelledby="team-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Naš tim</span><h2 id="team-title">Velika podrška<br />za male ljude<span className="accent-dot">.</span></h2></div><p>Iza svakog ohrabrenja je tim koji sluša, razume i prati razvoj deteta.</p></div>
      <p className={styles.teamDemoNote}><span className={styles.demoBadge}>Demo tim</span>Fotografije, imena i kratki opisi služe za prikaz. Konačan spisak i fotografije zaposlenih dostavlja vrtić.</p>
      <div className={styles.teamGroups}>{teamGroups.map(group => <section id={`tim-${group.id}`} className={styles.teamGroup} key={group.id} aria-labelledby={`tim-${group.id}-title`}>
        <div className={styles.professionHeader} data-reveal><span className={styles.professionIcon}><Icon name={group.icon} /></span><div><h3 id={`tim-${group.id}-title`}>{group.profession}</h3><p>{group.text}</p></div></div>
        <ul className={styles.teamMembers} aria-label={`Zaposleni: ${group.profession}`}>{group.members.map(member => <li className={styles.teamMember} key={member.name} data-reveal><div className={styles.memberPhoto}><Image src={member.photo} alt="Demo portret za prikaz člana tima" fill sizes="(max-width: 480px) 35vw, (max-width: 1050px) 17vw, 140px" style={{ objectPosition: member.photoPosition ?? "50% 30%" }} /></div><div className={styles.memberInfo}><h4>{member.name}</h4><span className={styles.memberTitle}>{member.title}</span><p>{member.text}</p></div></li>)}</ul>
      </section>)}</div>
    </div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="family-title"><div className={`container ${styles.familyGrid}`}>
      <div className={styles.copy} data-reveal><span className="eyebrow">Vrtić i porodica</span><h2 id="family-title">Isti tim,<br />od prvog dana<span className="accent-dot">.</span></h2><p>Vi najbolje poznajete svoje dete. Zato su vaša zapažanja, pitanja i iskustva važan deo naše svakodnevice.</p><ul className={styles.checkList}><li><Icon name="check" />Svakodnevna razmena sa vaspitačima</li><li><Icon name="check" />Zajedničko praćenje napretka i interesovanja</li><li><Icon name="check" />Razgovor i podrška tokom prilagođavanja</li></ul><Link href="/kontakt/" className="text-link">Hajde da se upoznamo<Icon name="arrow" /></Link></div>
      <Image className={styles.familyPhoto} src="/images/panoramica/gallery-4.webp" alt="Dobrodošlica u Panoramicu, prijemni pult sa logom i dečjim ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 550px" data-reveal />
    </div></section>
  </InnerPage>;
}
