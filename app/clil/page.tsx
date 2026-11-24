import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { ClilArt } from "../components/learning-features";
import { Icon, type IconName } from "../components/icons";
import { ProgramArt } from "../components/program-art";
import { ActivityGallery } from "../components/activity-gallery";
import { getActivityPhotos } from "../data/gallery";
import shared from "../components/inner-page.module.css";
import styles from "../components/learning-page.module.css";

const title = "CLIL: engleski kroz igru i istraživanje | Vrtić Panoramica";
const description = "Saznajte šta je CLIL, kako povezuje engleski jezik sa igrom i istraživanjem i koje prilike za učenje pruža deci. Primeri aktivnosti i odgovori za roditelje.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Reči koje imaju smisla", text: "Dete povezuje ono što čuje sa predmetom, pokretom ili događajem. Reč postaje deo iskustva koje može da razume." },
  { icon: "heart", title: "Ohrabrenje za izražavanje", text: "Mali zadaci daju razlog da se jezik upotrebi. Pokazivanje, pokušaj i kratka rečenica imaju svoje mesto u učenju." },
  { icon: "sun", title: "Radost učestvovanja", text: "Bliske teme, igre i priče otvaraju prostor za zainteresovanost i aktivno učešće, uz podršku odraslih." },
  { icon: "leaf", title: "Radoznalost i povezivanje", text: "Dok dete poredi boje, razvrstava predmete ili istražuje biljku, istovremeno upoznaje i jezik kojim o tome govori." },
  { icon: "team", title: "Učenje sa drugarima", text: "Zajednički zadatak pruža priliku za slušanje, smenjivanje, dogovor i razmenu ideja sa drugom decom." },
  { icon: "check", title: "Znanje koje se koristi", text: "Poznate reči vraćaju se u različitim aktivnostima. Tako dete dobija priliku da ih prepozna i upotrebi u novom kontekstu." },
];

const steps = [
  { title: "Počinjemo od bliske teme", text: "Biramo sadržaj koji dete može da doživi: boje, prirodu, pokret ili omiljenu priču." },
  { title: "Pokazujemo i povezujemo", text: "Predmet, slika, gest i primer pomažu da novo značenje postane razumljivo." },
  { title: "Igramo se i koristimo jezik", text: "Dete razvrstava, pravi, istražuje ili sarađuje, a engleski prati ono što radi." },
  { title: "Vraćamo se poznatom", text: "Iste reči srećemo u novim igrama i situacijama, uz postepeno proširivanje izraza." },
];

const examples = [
  { art: "colors" as const, title: "Boje i oblici", content: "Tražimo predmete iste boje, upoređujemo oblike i pravimo zajedničku sliku.", phrase: "Find something blue.", language: "Boje, oblici i kratka uputstva dobijaju konkretno značenje." },
  { art: "flower" as const, title: "Priroda oko nas", content: "Posmatramo biljku, upoznajemo njene delove i razgovaramo o tome šta joj je potrebno.", phrase: "Let’s water the plant.", language: "Reči o prirodi povezujemo sa posmatranjem i malim postupcima." },
  { art: "book" as const, title: "Priče i pokret", content: "Slušamo priču, oživljavamo likove i pratimo događaje pokretom.", phrase: "Can you jump like a frog?", language: "Radnje i jednostavna pitanja upoznajemo kroz priču i zajedničku igru." },
];

const questions = [
  { question: "Da li dete treba već da zna engleski?", answer: "Aktivnosti se mogu osloniti na predmete, slike, gestove i poznate situacije. Dete može prvo da sluša, pokaže ili uradi zadatak, a zatim da postepeno uključuje reči. Početno iskustvo sa jezikom razmatramo zajedno sa potrebama grupe." },
  { question: "Kako se CLIL razlikuje od učenja pojedinačnih reči?", answer: "U CLIL pristupu sadržaj i jezik imaju zajednički cilj. Na primer, dok razvrstava oblike, dete istražuje njihove osobine i istovremeno upoznaje izraze koji mu pomažu da učestvuje u zadatku." },
  { question: "Za koji uzrast su organizovane CLIL aktivnosti?", answer: "Sadržaj i način podrške prilagođavaju se razvojnom nivou i iskustvu dece. Za informacije o aktuelnim grupama, uzrastu i rasporedu u Panoramici javite nam se, kako bismo razgovarali o mogućnostima za vaše dete." },
  { question: "Kako pratimo napredak i podržavamo dete kod kuće?", answer: "Važni su razumevanje, zainteresovanost i sve samostalnije učestvovanje. Napredak je postepen i razlikuje se od deteta do deteta. Kod kuće možete da se nadovežete na poznatu priču ili pesmicu, bez obaveze da dete odmah ponavlja ili prevodi svaku reč." },
];

export default function ClilPage() {
  return <InnerPage page="clil" label="CLIL način rada">
    <PageIntro label="CLIL način rada" parent={{ label: "Programi", href: "/#programi" }} eyebrow="Mali razgovori, nova otkrića" title={<>Engleski kroz igru.<br /><Underline>Svet kroz iskustvo</Underline></>}>Kada istražujemo, stvaramo i igramo se, jezik dobija smisao.<br className="desktop-break" /> Upoznajte CLIL pristup i njegove mogućnosti za male radoznalce.</PageIntro>

    <section className={styles.overviewSection} aria-labelledby="what-is-clil-title"><div className="container"><div className={`clil-banner ${styles.overview}`} data-reveal>
      <div className={styles.overviewCopy}><span className="eyebrow">Šta je CLIL?</span><h2 id="what-is-clil-title">Učimo o svetu.<br />Upoznajemo jezik.</h2><p>CLIL je skraćenica od <span lang="en">Content and Language Integrated Learning</span>: pristupa koji povezuje učenje sadržaja sa učenjem jezika.</p><p>U Panoramici je to engleski kroz igru i istraživanje. Kada dete gradi, crta ili posmatra prirodu, nove reči prate ono što upravo doživljava. Sadržaj daje razlog za razgovor, a jezik pomaže da se u istraživanju učestvuje.</p><a className="text-link" href="#kako-funkcionise">Kako to izgleda u praksi?<Icon name="arrow" /></a></div>
      <div className={styles.visualCard}><div className={styles.speechIllustration}><ClilArt /></div><p>Čujemo. Povezujemo.<br /><strong>Probamo zajedno.</strong></p><div className={styles.topicTags}><span>Boje</span><span>Priroda</span><span>Priče</span><span>Pokret</span></div></div>
    </div></div></section>

    <section id="kako-funkcionise" className={`${shared.section} ${shared.sage}`} aria-labelledby="how-clil-works-title"><div className={`container ${styles.processLayout}`}>
      <div className={shared.copy} data-reveal><span className="eyebrow">Od doživljaja do razumevanja</span><h2 id="how-clil-works-title">Mali koraci<br />kroz veliku igru<span className="accent-dot">.</span></h2><p>Jezik prati smislen zadatak. Podršku čine primeri, vizuelni podsticaji i ponavljanje u različitim situacijama.</p><p>Ovako može da izgleda tok jedne aktivnosti, uz prilagođavanje interesovanjima i mogućnostima grupe.</p></div>
      <ol className={styles.steps}>{steps.map((step, index) => <li key={step.title} data-reveal><span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
    </div></section>

    <section id="benefiti" className={`${shared.section} ${shared.white}`} aria-labelledby="clil-benefits-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Prilike koje stvaramo</span><h2 id="clil-benefits-title">Više od<br />novih reči<span className="accent-dot">.</span></h2></div><p>Učenje jezika povezujemo sa razumevanjem, učestvovanjem i radošću otkrivanja.</p></div>
      <div className={shared.valuesGrid}>{benefits.map(benefit => <article className={shared.valueCard} key={benefit.title} data-reveal><span className={shared.valueIcon}><Icon name={benefit.icon} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      <p className={shared.menuNote}>Ove koristi predstavljaju mogućnosti koje pristup pruža. Ritam napredovanja zavisi od deteta, podrške i kontinuiteta aktivnosti.</p>
    </div></section>

    <section id="primeri-aktivnosti" className={shared.section} aria-labelledby="clil-examples-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Zavirite u jednu aktivnost</span><h2 id="clil-examples-title">Poznate igre.<br />Novi načini da se izrazimo<span className="accent-dot">.</span></h2></div><p>Primeri povezivanja sadržaja i engleskog jezika u predškolskom okruženju.</p></div>
      <div className={styles.exampleGrid}>{examples.map(example => <article className={styles.exampleCard} key={example.title} data-reveal><div className={styles.exampleArt}><ProgramArt kind={example.art} /></div><h3>{example.title}</h3><p>{example.content}</p><span className={styles.phraseLabel}>Možemo da čujemo</span><p className={styles.phrase} lang="en">{example.phrase}</p><p className={styles.exampleLearning}><Icon name="chat" />{example.language}</p></article>)}</div>
      <p className={shared.menuNote}>Ilustrativni primeri za prikaz načina rada. Aktuelne teme, uzrast i raspored aktivnosti potvrđuje vrtić.</p>
    </div></section>

    <ActivityGallery title="CLIL kroz male trenutke" description="Boje, stvaranje i zajedničke priče daju povod za razgovor. Fotografije prikazuju teme koje mogu da povežu engleski jezik sa igrom i iskustvom." photos={getActivityPhotos("clil")} />

    <section id="pitanja" className={`${shared.section} ${shared.sage}`} aria-labelledby="clil-questions-title"><div className={`container ${styles.faqLayout}`}>
      <div className={shared.copy} data-reveal><span className="eyebrow">Za roditelje</span><h2 id="clil-questions-title">Mala pitanja,<br />važni odgovori<span className="accent-dot">.</span></h2><p>Svako dete ima svoju priču i svoj ritam. Tu smo da zajedno pronađemo odgovore na ono što vas zanima.</p><Link href="/kontakt/" className="text-link">Razgovarajte sa nama<Icon name="arrow" /></Link></div>
      <div className={styles.questions}>{questions.map(item => <details className={styles.question} key={item.question} data-reveal><summary>{item.question}<Icon name="chevron" /></summary><p>{item.answer}</p></details>)}</div>
    </div></section>
  </InnerPage>;
}
