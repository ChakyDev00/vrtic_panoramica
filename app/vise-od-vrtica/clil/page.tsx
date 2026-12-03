import follow from "../../components/scroll-follow.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ClilArt } from "../../components/clil-art";
import { Icon, type IconName } from "../../components/icons";
import { ProgramArt } from "../../components/program-art";
import { ActivityGallery } from "../../components/activity-gallery";
import Image from "../../components/site-image";
import { getGalleryContent } from "../../../lib/sanity/content";
import shared from "../../components/inner-page.module.css";
import styles from "../../components/learning-page.module.css";
import clilStyles from "./clil.module.css";

const title = "CLIL: engleski kroz igru i istraživanje | Vrtić Panoramica";
const description = "CLIL u Panoramici povezuje engleski jezik sa igrom i istraživanjem za decu od 4 do 6 godina. Učenje sa razumevanjem i primena jezika u svakodnevnim situacijama.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Jezik kao sredstvo učenja", text: "Engleski koristimo da nešto saznamo, napravimo ili podelimo sa drugima. Dete povezuje jezik sa mišljenjem i svetom koji istražuje." },
  { icon: "heart", title: "Razumevanje pre pamćenja", text: "Pesmica, priča ili nova reč dobijaju smisao kroz iskustvo. Važno je da dete razume poruku i ume da je primeni u odgovarajućoj situaciji." },
  { icon: "sun", title: "Prirodan povod za razgovor", text: "Bliske teme i zajednička igra stvaraju potrebu da se jezik upotrebi. Pokazivanje, pokušaj i kratka rečenica deo su postepenog osamostaljivanja." },
  { icon: "leaf", title: "Učenje kroz iskustvo", text: "Dok dete crta, poredi oblike ili izvodi jednostavan eksperiment, nove reči povezuje sa onim što vidi, dodiruje i radi." },
  { icon: "team", title: "Učenje sa drugarima", text: "Zajednički zadatak pruža priliku za slušanje, smenjivanje, dogovor i razmenu ideja sa drugom decom." },
  { icon: "check", title: "Znanje koje se koristi", text: "Naučeno proveravamo kroz novu situaciju: da li dete prepoznaje poruku i koristi poznati izraz? Tako se reči postepeno pretvaraju u upotrebljivo znanje." },
];

const steps = [
  { title: "Počinjemo od bliske teme", text: "Biramo sadržaj primeren uzrastu i interesovanjima: pesmicu, bajku, prirodu oko nas ili svakodnevnu situaciju." },
  { title: "Pokazujemo i povezujemo", text: "Predmet, slika, gest i primer pomažu da novo značenje postane razumljivo." },
  { title: "Igramo se i koristimo engleski", text: "Crtamo, slikamo, pravimo predmete ili istražujemo. Aktivnost vodimo na engleskom, uz gestove i primere koji pomažu razumevanju." },
  { title: "Primenjujemo u novoj situaciji", text: "Poznate reči i jezičke obrasce vraćamo kroz drugačiju igru. Dete dobija priliku da ih prepozna, upotrebi i postepeno nadogradi." },
];

const examples = [
  { art: "colors" as const, title: "Boje i oblici", content: "Tražimo predmete iste boje, uporedjujemo oblike i pravimo zajedničku sliku.", phrase: "Find something blue.", language: "Boje, oblici i kratka uputstva dobijaju konkretno značenje." },
  { art: "flower" as const, title: "Mali eksperimenti", content: "Sadimo semenku, zalivamo je i pratimo šta se menja. Posmatranje i jednostavne zadatke povezujemo sa engleskim.", phrase: "Let’s water the plant.", language: "Reči o prirodi povezujemo sa konkretnim postupcima i otkrićima." },
  { art: "book" as const, title: "Priče i pokret", content: "Slušamo priču, oživljavamo likove i pratimo dogadjaje pokretom.", phrase: "Can you jump like a frog?", language: "Radnje i jednostavna pitanja upoznajemo kroz priču i zajedničku igru." },
];

const questions = [
  { question: "Da li dete treba već da zna engleski?", answer: "Aktivnosti se mogu osloniti na predmete, slike, gestove i poznate situacije. Dete može prvo da sluša, pokaže ili uradi zadatak, a zatim da postepeno uključuje reči. Početno iskustvo sa jezikom razmatramo zajedno sa potrebama grupe." },
  { question: "Za koji uzrast je namenjen CLIL u Panoramici?", answer: "Naš CLIL pristup je fokusiran na decu od 4 do 6 godina. Sadržaj i podršku prilagodjavamo razvojnim mogućnostima, interesovanjima i prethodnom iskustvu dece. Za aktuelne grupe i raspored javite se našem timu." },
  { question: "Da li se tokom aktivnosti koristi samo engleski?", answer: "Da, CLIL aktivnost se vodi na engleskom jeziku. Nastavnik koristi predmete, slike, gestove i praktične primere kako bi dete moglo da razume i učestvuje. Dete ohrabrujemo da postepeno koristi engleski, uz uvažavanje njegovog tempa." },
  { question: "Kakav napredak možemo da očekujemo?", answer: "Cilj višegodišnjeg, redovnog rada je da dete sve samostalnije razume poruke, koristi kratke rečenice i povezuje naučeno sa novim situacijama. Očekivanja nakon približno tri godine učenja prilagodjavamo individualnom napretku deteta. Važni su kontinuitet, podrška i redovno pohadjanje." },
  { question: "Kako možemo da podržimo dete kod kuće?", answer: "Nadovežite se na poznatu priču, pesmicu ili igru i dajte detetu prostor da pokaže šta razume. Obratite pažnju na spontanu upotrebu reči u situaciji kojoj pripadaju, bez insistiranja da dete odmah ponovi ili prevede svaku reč. Sa nastavnikom razmenjujte zapažanja o njegovom napretku." },
];

export default async function ClilPage() {
  const { data: gallery } = await getGalleryContent();
  return <InnerPage page="clil">
    <PageIntro label="CLIL način rada" parent={{ label: "Više od vrtića" }} eyebrow="Mali razgovori, nova otkrića" title={<>Engleski kroz igru.<br /><Underline>Svet kroz iskustvo</Underline></>}>Za decu od 4 do 6 godina, engleski povezujemo sa igrom, istraživanjem i svakodnevnim iskustvima. Tako nove reči dobijaju smisao, a jezik postaje deo onoga što dete radi i razume.</PageIntro>

    <section className={styles.overviewSection} aria-labelledby="what-is-clil-title"><div className="container"><div className={`clil-banner ${styles.overview}`} data-reveal>
      <div className={styles.overviewCopy}><span className="eyebrow">Šta je CLIL metoda?</span><h2 id="what-is-clil-title">Učimo o svetu.<br />Upoznajemo jezik.</h2><p>CLIL (<span lang="en">Content and Language Integrated Learning</span>) povezuje učenje sadržaja i jezika. Dete upoznaje engleski kroz teme bliske njegovom uzrastu, koristeći ga da istražuje, razmišlja i učestvuje.</p><p>Pristup se oslanja na učenje kroz praktično iskustvo, slično načinu na koji dete usvaja maternji jezik. Dok crta, gradi ili prati priču, ono povezuje reči sa značenjem i koristi ih u situaciji koju razume. Jezik tako postaje deo doživljaja i svakodnevne komunikacije.</p><a className="text-link" href="#kako-funkcionise">Kako to izgleda u praksi?<Icon name="arrow" /></a></div>
      <div className={styles.visualCard}><div className={styles.speechIllustration}><ClilArt /></div><p>Čujemo. Povezujemo.<br /><strong>Probamo zajedno.</strong></p><div className={styles.topicTags}><span>Boje</span><span>Priroda</span><span>Priče</span><span>Pokret</span></div></div>
    </div></div></section>

    <section id="benefiti" className={`${shared.section} ${shared.white}`} aria-labelledby="clil-benefits-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Zašto koristimo CLIL?</span><h2 id="clil-benefits-title">Jezik kojim učimo.<br />Znanje koje koristimo<span className="accent-dot">.</span></h2></div><p>Kada engleski služi za igru, saznavanje i dogovor, dete dobija razlog da na tom jeziku razmišlja i komunicira.</p></div>
      <div className={shared.valuesGrid}>{benefits.map(benefit => <article className={shared.valueCard} key={benefit.title} data-reveal><span className={shared.valueIcon}><Icon name={benefit.icon} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      <p className={shared.menuNote}>Učenje jezika je proces koji traje godinama. Kontinuitet, redovno pohadjanje i podrška nastavnika važni su koliko i izbor metode.</p>
    </div></section>

    <section id="kako-funkcionise" className={`${shared.section} ${shared.sage}`} aria-labelledby="how-clil-works-title"><div className={`container ${styles.processLayout}`}>
      <div className={`${shared.copy} ${follow.wideLead}`} data-reveal><span className="eyebrow">Kako funkcioniše CLIL?</span><h2 id="how-clil-works-title">Do novih reči<br />kroz iskustvo<span className="accent-dot">.</span></h2><p>Pesmice, bajke, priroda i svakodnevne situacije postaju sadržaj kroz koji upoznajemo engleski. Crtanje, stvaranje, jednostavni eksperimenti ili priprema jednostavnog jela daju rečima konkretnu primenu.</p><p>Aktivnosti se vode na engleskom, uz pokazivanje, pokret i praktičan primer. Novi vokabular usvajamo postepeno i vraćamo mu se u različitim situacijama, tako da dete može da ga razume i upotrebi.</p></div>
      <ol className={styles.steps}>{steps.map((step, index) => <li key={step.title} data-reveal><span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
    </div></section>

    <section id="primeri-aktivnosti" className={shared.section} aria-labelledby="clil-examples-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Zavirite u jednu aktivnost</span><h2 id="clil-examples-title">Poznate igre.<br />Novi načini da se izrazimo<span className="accent-dot">.</span></h2></div><p>Primeri povezivanja sadržaja i engleskog jezika u predškolskom okruženju.</p></div>
      <div className={styles.exampleGrid}>{examples.map(example => <article className={styles.exampleCard} key={example.title} data-reveal><div className={styles.exampleArt}><ProgramArt kind={example.art} /></div><h3>{example.title}</h3><p>{example.content}</p><span className={styles.phraseLabel}>Možemo da čujemo</span><p className={styles.phrase} lang="en">{example.phrase}</p><p className={styles.exampleLearning}><Icon name="chat" />{example.language}</p></article>)}</div>
    </div></section>

    <section id="drugi-jezik" className={`${shared.section} ${shared.white}`} aria-labelledby="clil-second-language-title"><div className={`container ${shared.split}`}>
      <div className={`${shared.copy} ${follow.lead}`} data-reveal><span className="eyebrow">Od razumevanja do samostalnosti</span><h2 id="clil-second-language-title">Kako engleski postaje<br />„drugi” jezik<span className="accent-dot">?</span></h2><p>Cilj je da sporazumevanje na engleskom postane prirodan deo iskustva. Dete prepoznaje poznate reči i jezičke obrasce u novom kontekstu, a zatim ih sve spontanije koristi.</p><p>Učenje se vidi kada dete ono što je upoznalo tokom jedne aktivnosti primeni u drugoj. Kroz redovan rad težimo kratkim rečenicama, samostalnijem izražavanju i daljem nadogradjivanju vokabulara, uz uvažavanje tempa svakog deteta.</p></div>
      <div className={clilStyles.supportCard} data-reveal><span className={clilStyles.supportIcon}><Icon name="chat" /></span><h3>Podrška koja daje sigurnost</h3><p>CLIL aktivnosti vode nastavnici obučeni za rad na engleskom jeziku. Oni stvaraju razumljive situacije u kojima je engleski potreban za učestvovanje, uz podršku primerenu detetu.</p><ul className={shared.checkList}><li><Icon name="check" />Sadržaj i zadaci prilagodjeni uzrastu 4–6 godina.</li><li><Icon name="check" />Engleski kao jezik aktivnosti i komunikacije.</li><li><Icon name="check" />Redovan rad, ponavljanje i primena u novom kontekstu.</li></ul><p>Teme i jezičko iskustvo mogu da se proširuju i nadogradjuju tokom daljeg učenja.</p></div>
    </div></section>

    <ActivityGallery title="CLIL kroz male trenutke" description="Boje, stvaranje i zajedničke priče daju povod za razgovor. Fotografije prikazuju teme koje mogu da povežu engleski jezik sa igrom i iskustvom." photos={gallery.photos.filter(photo => photo.activityIds?.includes("clil"))} />

    <section id="pitanja" className={`${shared.section} ${shared.sage}`} aria-labelledby="clil-questions-title"><div className={`container ${styles.faqLayout}`}>
      <div className={`${shared.copy} ${follow.wideLead}`} data-reveal><span className="eyebrow">Za roditelje</span><h2 id="clil-questions-title">Mala pitanja,<br />važni odgovori<span className="accent-dot">.</span></h2><p>Svako dete ima svoju priču i svoj ritam. Tu smo da zajedno pronadjemo odgovore na ono što vas zanima.</p><Link href="/kontakt/" className="text-link">Razgovarajte sa nama<Icon name="arrow" /></Link></div>
      <div className={styles.questions}>{questions.map(item => <details className={styles.question} key={item.question} data-reveal><summary>{item.question}<Icon name="chevron" /></summary><p>{item.answer}</p></details>)}</div>
    </div></section>

    <section id="partner" className={shared.section} aria-labelledby="clil-partner-title">
      <div className={`container ${clilStyles.partnerLayout}`}>
        <div className={clilStyles.partnerLogo} data-reveal>
          <Image src="/images/english-club-logo.png" alt="English Club" width={240} height={89} sizes="(max-width: 390px) 65vw, 240px" />
        </div>
        <div className={shared.copy} data-reveal>
          <span className="eyebrow">Naš partner</span>
          <h2 id="clil-partner-title">English Club<span className="accent-dot">.</span></h2>
          <p>English Club je škola engleskog jezika za decu i mlade koja povezuje učenje jezika sa edukacijom na engleskom. U radu kombinuju CLIL i <span lang="en">Storytelling</span>, uz aktivno učešće dece u istraživanju, razgovoru i stvaranju.</p>
          <p>Njihov pristup podstiče kreativno i logičko razmišljanje, povezivanje naučenog i sticanje novih veština. Cilj je da deca engleski sve sigurnije koriste za komunikaciju i upoznavanje sveta.</p>
          <a className="text-link" href="https://englishclub.rs/ko-smo-mi/" target="_blank" rel="noopener noreferrer">Upoznajte English Club<span className="sr-only"> (otvara se u novoj kartici)</span><Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  </InnerPage>;
}
