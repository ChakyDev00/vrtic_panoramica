import follow from "../../components/scroll-follow.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "../../components/site-image";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { Icon, type IconName } from "../../components/icons";
import { ProgramArt } from "../../components/program-art";
import { ActivityGallery } from "../../components/activity-gallery";
import { getGalleryContent } from "../../../lib/sanity/content";
import shared from "../../components/inner-page.module.css";
import styles from "../../components/learning-page.module.css";
import eco from "./eco-school.module.css";

const title = "Eko-škola: male navike za zeleniji svet | Vrtić Panoramica";
const description = "Upoznajte Eko-školu Panoramice: kako kroz igru istražujemo prirodu, razvijamo pažljive navike i učimo da brinemo o okruženju. Koristi, primeri i odgovori za roditelje.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "leaf", title: "Radoznalost koja raste", text: "Posmatranje lista, biljke ili promene vremena otvara prostor za pitanja, poredjenje i mala otkrića o svetu oko nas." },
  { icon: "heart", title: "Pažnja prema živom svetu", text: "Kroz upoznavanje biljaka i životinja dete dobija priliku da razvija obziran odnos prema prirodi i njenim potrebama." },
  { icon: "check", title: "Male navike odgovornosti", text: "Briga o biljci, čuvanje vode i pažljivo korišćenje materijala pokazuju kako mali postupak može da doprinese zajedničkom okruženju." },
  { icon: "sun", title: "Mašta i snalažljivost", text: "Kada papiru ili kutiji pronadjemo novu namenu, istražujemo mogućnosti materijala i stvaramo sopstvena rešenja." },
  { icon: "team", title: "Saradnja i dogovor", text: "Zajednička briga o maloj bašti ili izrada predmeta pruža priliku za podelu zadataka, razmenu ideja i pomaganje drugarima." },
  { icon: "chat", title: "Učenje koje putuje kući", text: "Otkrića iz vrtića mogu da se nastave u šetnji i razgovoru sa porodicom. Poznate navike dobijaju smisao u različitim situacijama." },
];

// An illustrative activity flow, not the international programme's seven-step framework.
const steps = [
  { title: "Primećujemo i pitamo", text: "Polazimo od onoga što dete vidi: novog lista, kapljice vode ili kutije koju smo iskoristili. Zajedno postavljamo pitanja." },
  { title: "Istražujemo kroz igru", text: "Posmatramo, uporedjujemo i isprobavamo ideje. Predmeti, priče i iskustvo pomažu nam da bolje razumemo temu." },
  { title: "Biramo mali postupak", text: "Dogovaramo šta možemo da uradimo: zalijemo biljku, sačuvamo papir ili zatvorimo slavinu kada nam voda nije potrebna." },
  { title: "Pratimo i delimo otkrića", text: "Vraćamo se onome što smo započeli, primećujemo promene i razgovaramo o njima sa drugarima i porodicom." },
];

// Concept examples; the client will supply the actual projects and photographs.
const examples = [
  { art: "flower" as const, title: "Naša mala bašta", content: "Sadimo biljku u saksiju, posmatramo je i razgovaramo o svetlosti, vodi i nezi koja joj je potrebna.", prompt: "Šta je danas novo poraslo?", learning: "Povezujemo posmatranje, strpljenje i brigu o živom svetu." },
  { art: "colors" as const, title: "Papir dobija novu priču", content: "Od čistog papira i kartona pravimo likove, maketu ili zajedničku sliku. Tražimo novu namenu poznatim stvarima.", prompt: "Šta još možemo da napravimo?", learning: "Istražujemo ponovnu upotrebu kroz maštu i stvaralaštvo." },
  { art: "book" as const, title: "Priča jedne kapi", content: "Kroz priču otkrivamo gde sve koristimo vodu. Razgovaramo kako je čuvamo u poznatim svakodnevnim situacijama.", prompt: "Kada nam je voda potrebna?", learning: "Povezujemo priču sa pažljivim korišćenjem vode u toku dana." },
];

const questions = [
  { question: "Šta znači da je Panoramica Eko-škola?", answer: "Panoramica je nosilac sertifikata medjunarodne Eko-škole. Program Eco-Schools povezuje obrazovanje za održivi razvoj sa životom ustanove i zajednice. U vrtićkom okruženju to znači prilike da deca istražuju prirodu i kroz male postupke upoznaju brigu o svom okruženju." },
  { question: "Da li su eko-teme poseban čas ili deo svakodnevice?", answer: "Eko-teme mogu da se povežu sa igrom, pričama, posmatranjem i svakodnevnim navikama. Briga o biljci ili ponovna upotreba materijala daju temi konkretan smisao. Prikazani primeri objašnjavaju pristup; aktuelne projekte i organizaciju aktivnosti potvrdjuje vrtić." },
  { question: "Kako se aktivnosti prilagodjavaju uzrastu?", answer: "Tema, materijali i uloga deteta prilagodjavaju se njegovim mogućnostima i interesovanjima. Neko će prvo posmatrati i imenovati, a neko predložiti postupak ili pratiti promenu. Vaspitači podržavaju pitanja i istraživanje; o aktuelnim aktivnostima za konkretnu grupu možete da razgovarate sa našim timom." },
  { question: "Kako porodica može da se uključi?", answer: "Počnite od malih zajedničkih trenutaka: primetite biljku u šetnji, brinite o jednoj saksiji ili pronadjite novu upotrebu za kutiju. Pitajte dete šta je otkrilo i saslušajte njegovu ideju. Tako se radoznalost iz vrtića nastavlja kod kuće, bez pritiska da svaka aktivnost mora da ima veliki rezultat." },
];

export default async function EcoSchoolPage() {
  const { data: gallery } = await getGalleryContent();
  return <InnerPage page="eco">
    <PageIntro label="Naša Eko-škola" parent={{ label: "Više od vrtića" }} eyebrow="Male navike, velika promena" title={<>Mali koraci.<br /><Underline>Za zeleniji svet</Underline></>}>Briga o prirodi počinje radoznalošću i malim dobrim navikama.<br className="desktop-break" /> U Panoramici ih upoznajemo kroz igru, istraživanje i zajedništvo.</PageIntro>

    <section className={styles.overviewSection} aria-labelledby="eco-program-title"><div className="container"><div className={`clil-banner ${styles.overview}`} data-reveal>
      <div className={styles.overviewCopy}><span className="eyebrow">Šta je Eko-škola?</span><h2 id="eco-program-title">Upoznajemo prirodu.<br />Učimo da je čuvamo.</h2><p><span lang="en">Eco-Schools</span> je medjunarodni obrazovni program koji povezuje učenje o održivom razvoju sa svakodnevnim životom. U istraživanje i brigu o okruženju uključuje decu, vaspitače i zajednicu.</p><p>Panoramica je nosilac sertifikata medjunarodne Eko-škole. Kroz igru i iskustvo negujemo radoznalost, pažnju prema prirodi i male navike kojima svako može da doprinese.</p><a className="text-link" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/materials/Sertifikat-o-statusu-PU-Panoramica.pdf`} target="_blank" rel="noopener noreferrer" aria-label="Dokaz o sertifikatu (PDF, otvara se u novoj kartici)">Dokaz o sertifikatu<Icon name="arrow" /></a></div>
      <div className={styles.visualCard}><div className={eco.logoArt}><Image src="/images/eco-schools-logo.png" alt="Eco-Schools, medjunarodni program Eko-škole" width={500} height={500} sizes="(max-width: 850px) 160px, 190px" priority /></div><p>Istražujemo. Povezujemo.<br /><strong>Čuvamo zajedno.</strong></p><div className={styles.topicTags}><span>Priroda</span><span>Voda</span><span>Materijali</span><span>Zajedništvo</span></div></div>
    </div></div></section>

    <section id="kako-funkcionise" className={`${shared.section} ${shared.sage}`} aria-labelledby="how-eco-works-title"><div className={`container ${styles.processLayout}`}>
      <div className={`${shared.copy} ${follow.wideLead}`} data-reveal><span className="eyebrow">Od pitanja do male promene</span><h2 id="how-eco-works-title">Velika briga o svetu<br />počinje malim korakom<span className="accent-dot">.</span></h2><p>Polazimo od dečjih pitanja i onoga što možemo da doživimo. Istraživanje povezujemo sa postupkom koji dete razume i u kome može da učestvuje.</p><p>Ovako može da izgleda jedna eko-aktivnost, uz podršku vaspitača i prilagodjavanje interesovanjima grupe.</p></div>
      <ol className={styles.steps}>{steps.map((step, index) => <li key={step.title} data-reveal><span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
    </div></section>

    <section id="benefiti" className={`${shared.section} ${shared.white}`} aria-labelledby="eco-benefits-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Prilike koje stvaramo</span><h2 id="eco-benefits-title">Dok čuvamo prirodu,<br />rastemo i mi<span className="accent-dot">.</span></h2></div><p>Učenje o okruženju povezujemo sa radoznalošću, stvaralaštvom i brigom jednih o drugima.</p></div>
      <div className={shared.valuesGrid}>{benefits.map(benefit => <article className={shared.valueCard} key={benefit.title} data-reveal><span className={shared.valueIcon}><Icon name={benefit.icon} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      <p className={shared.menuNote}>Ove koristi predstavljaju mogućnosti koje aktivnosti pružaju. Navike i razumevanje razvijaju se postepeno, uz podršku i ponavljanje.</p>
    </div></section>

    <section id="primeri-aktivnosti" className={shared.section} aria-labelledby="eco-activities-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Zavirite u jednu aktivnost</span><h2 id="eco-activities-title">Priroda je puna<br />tema za igru<span className="accent-dot">.</span></h2></div><p>Primeri povezivanja istraživanja, igre i malih postupaka koji čuvaju naše okruženje.</p></div>
      <div className={styles.exampleGrid}>{examples.map(example => <article className={styles.exampleCard} key={example.title} data-reveal><div className={styles.exampleArt}><ProgramArt kind={example.art} /></div><h3>{example.title}</h3><p>{example.content}</p><span className={styles.phraseLabel}>Pitanje koje nas vodi</span><p className={styles.phrase}>{example.prompt}</p><p className={styles.exampleLearning}><Icon name="leaf" />{example.learning}</p></article>)}</div>
    </div></section>

    <ActivityGallery title="Eko-aktivnosti u slikama" description="Sadnja, istraživanje prirode i male navike za zeleniji svet. Zavirite u primere aktivnosti koje približavaju brigu o okruženju." photos={gallery.photos.filter(photo => photo.activityIds?.includes("eko-skola"))} />

    <section id="pitanja" className={`${shared.section} ${shared.sage}`} aria-labelledby="eco-questions-title"><div className={`container ${styles.faqLayout}`}>
      <div className={`${shared.copy} ${follow.wideLead}`} data-reveal><span className="eyebrow">Za roditelje</span><h2 id="eco-questions-title">Mala pitanja,<br />važni odgovori<span className="accent-dot">.</span></h2><p>Briga o prirodi lepša je kada je delimo. Tu smo za pitanja o pristupu i malim navikama koje putuju i sa nama kući.</p><Link href="/kontakt/" className="text-link">Razgovarajte sa nama<Icon name="arrow" /></Link></div>
      <div className={styles.questions}>{questions.map(item => <details className={styles.question} key={item.question} data-reveal><summary>{item.question}<Icon name="chevron" /></summary><p>{item.answer}</p></details>)}</div>
    </div></section>
  </InnerPage>;
}
