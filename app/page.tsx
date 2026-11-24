import Image from "./components/site-image";
import type { CSSProperties, ReactNode } from "react";
import { Header } from "./components/header";
import { Gallery } from "./components/gallery";
import { HomeMotion } from "./components/motion";
import { Icon, LeafDoodle, SunDoodle, type IconName } from "./components/icons";
import { ProgramArt } from "./components/program-art";
import { PresentationLink } from "./components/presentation-link";

const official = "https://www.panoramica.rs";
const news = [
  { image: "news-salt", alt: "Slana soba sa dečjim stolicama i igračkama", category: "Iz vrtića", date: "2024-02-06", displayDate: "6. februar 2024.", title: "Slana soba", description: "Zavirite u jedan drugačiji kutak Panoramice i saznajte više o njemu.", href: "/2024/02/06/slana-soba/" },
  { image: "news-adaptation", alt: "Dečje ruke istražuju šarena slova", category: "Za roditelje", date: "2020-06-03", displayDate: "3. jun 2020.", title: "Prilagođavanje deteta na vrtić", description: "Nova sredina, nova lica i mali koraci ka osećaju pripadanja.", href: "/2020/06/03/prilagodjavanje-deteta-na-vrtic/" },
  { image: "news-connection", alt: "Majka i dete u bliskom zagrljaju", category: "Za roditelje", date: "2020-06-03", displayDate: "3. jun 2020.", title: "Privrženost kao oslonac za odrastanje", description: "O bliskosti, poverenju i odnosima koji prate dete dok raste.", href: "/2020/06/03/vaznost-razvoja-privrzenosti-za-srecan-zivot-vaseg-deteta/" },
];
const programs = [
  { art: "blocks" as const, age: "12–24 meseca", title: "Prvi mali koraci", description: "Pažnja, nežnost i istraživanje sveta kroz čula i igru.", label: "Mlađi jasleni uzrast", className: "program-yellow" },
  { art: "flower" as const, age: "24–36 meseci", title: "Mali istraživači", description: "Otkrivamo, povezujemo se i radujemo prvim samostalnim koracima.", label: "Stariji jasleni uzrast", className: "program-mint" },
  { art: "colors" as const, age: "3–5,5 godina", title: "Velika radoznalost", description: "Prostor za ideje, prijateljstva i učenje kroz zajednička iskustva.", label: "Vrtićki uzrast", className: "program-peach" },
  { art: "book" as const, age: "5,5–7 godina", title: "Spremni za novi svet", description: "Gradimo samopouzdanje i samostalnost za korak ka školi.", label: "Predškolski program", className: "program-green" },
];
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <PresentationLink className="text-link" href={href}>{children}<Icon name="arrow" /></PresentationLink>;
}
function CallButton({ onTeal = false }: { onTeal?: boolean }) {
  return <PresentationLink className={`button button-primary${onTeal ? " button-on-teal" : ""}`} href="tel:+38162595662"><Icon name="phone" />Pozovite nas</PresentationLink>;
}

export default function Home() {
  return <>
    <PresentationLink className="skip-link" href="#sadrzaj">Pređi na sadržaj</PresentationLink>
    <div id="pocetna" className="draft-bar" role="region" aria-label="Status radne verzije"><div className="container"><span><span className="status-dot" />Radni prikaz početne stranice</span><PresentationLink href="#napomene">Materijali za potvrdu <Icon name="arrow" /></PresentationLink></div></div>
    <Header />
    <main id="sadrzaj">
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-content">
          <div className="eyebrow hero-eyebrow"><span />Panoramica & Panoramica Junior</div>
          <div className="hero-heading-wrap"><LeafDoodle className="hero-leaves" /><h1 id="hero-title">Lepši pogled<br />na <span className="hand-underline">detinjstvo<svg viewBox="0 0 500 24" preserveAspectRatio="none" aria-hidden="true"><path d="M5 16C140 0 330 1 493 10M42 23C198 8 353 12 460 17" /></svg></span><span className="hero-dot">.</span></h1><SunDoodle className="hero-sun" /></div>
          <p className="hero-intro">Mesto za igru, istraživanje i odrastanje,<br className="desktop-break" /> uz pažnju posvećenu svakom detetu.</p>
          <div className="hero-actions"><CallButton /><PresentationLink className="hero-secondary" href="#programi">Upoznajte naš svet <Icon name="arrow" /></PresentationLink></div>
          <div className="hero-photos" aria-label="Radni izbor fotografija prostora Panoramice">
            <div className="hero-photo photo-left"><Image src="/images/panoramica/gallery-5.webp" alt="Svetla sala Panoramice sa velikim prozorima i prostorom za igru" width={1000} height={667} sizes="(max-width: 600px) 42vw, 330px" priority /><span>Prostor za maštu</span></div>
            <div className="hero-photo photo-right"><Image src="/images/panoramica/room-2.webp" alt="Dečja soba sa zelenim detaljima i malim stolovima" width={580} height={375} sizes="(max-width: 600px) 42vw, 330px" priority /><span>Zajedno rastemo</span></div>
            <div className="hero-photo photo-center"><Image src="/images/panoramica/gallery-1.webp" alt="Prostor za zajedničke aktivnosti sa stolićima, stolicama i dečjim ormarićima" width={1000} height={667} sizes="(max-width: 600px) 56vw, 410px" priority /></div>
            <span className="photo-sticker"><Icon name="heart" />Mali koraci.<br />Velika otkrića.</span>
            <svg className="photo-scribble" viewBox="0 0 120 100" fill="none" aria-hidden="true"><path d="M15 17c23 18 28 51 14 57-17 8-26-24-9-35 21-14 41 6 39 29M69 58l-10 13-10-10m34-43 5-13m5 31 17-5m-29 15 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <p className="draft-caption"><span className="status-dot" />Radni izbor prostora; za hero čekamo fotografije aktivnosti i druženja.</p>
        </div>
        <svg className="section-wave hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 35Q180 90 360 40T720 35T1080 40T1440 28V80H0Z" /></svg>
      </section>

      <section className="benefits-section" aria-label="Zašto Panoramica"><div className="container benefits-grid">
        {([
          ["certificate", "Sertifikat međunarodne Eko-škole", "Brigu o prirodi i svom okruženju razvijamo od malih nogu.", "green"],
          ["chat", "CLIL metoda učenja", "Engleski jezik povezujemo sa igrom, istraživanjem i svakodnevnim aktivnostima.", "yellow"],
          ["team", "Stručni tim uz vaše dete", "Pedagog, psiholog, logoped i doktor pružaju podršku razvoju svakog deteta.", "peach"],
        ] as [IconName, string, string, string][]).map(([icon, title, description, color]) => <article className="benefit" key={title}><span className={`benefit-icon ${color}`}><Icon name={icon} /></span><div><h2>{title}</h2><p>{description}</p></div></article>)}
      </div></section>

      <section id="o-vrticu" className="section about-section" aria-labelledby="about-title"><div className="container about-grid">
        <div className="about-visual" data-reveal><div className="about-image"><Image src="/images/panoramica/gallery-3.webp" alt="Topao prostor Panoramice sa zajedničkim stolićima, kružnim svetlima i dečjim ormarićima" width={1000} height={667} sizes="(max-width: 750px) 90vw, 540px" /></div><span className="about-note">Tu gde se osećamo<br />kao svoji.<svg viewBox="0 0 150 55" aria-hidden="true"><path d="M8 10c30 40 75 44 125 8m-19-3 21 1-5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="eco-stamp"><Icon name="leaf" /><span>Priroda nas uči.<br /><strong>Mi rastemo.</strong></span></span></div>
        <div className="about-copy" data-reveal><span className="eyebrow">Dobro došli u Panoramicu</span><h2 id="about-title">Veliki svet počinje<br />malim koracima<span className="accent-dot">.</span></h2><p>Detinjstvo je vreme za pitanja, pokušaje i otkrića. U Panoramici negujemo prostor u kome dete može da bude ono što jeste, da gradi prijateljstva i razvija svoje mogućnosti.</p><p>Naša dva objekta povezuje isti pristup: pažnja prema detetu, poverenje u njegove snage i saradnja sa porodicom.</p><ul className="check-list"><li><Icon name="check" />Uvažavamo ritam i interesovanja deteta</li><li><Icon name="check" />Gradimo odnose poverenja sa porodicom</li><li><Icon name="check" />Učimo da brinemo o prirodi i drugima</li></ul><TextLink href={`${official}/o-vrticu/`}>Upoznajte naš vrtić</TextLink></div>
      </div></section>

      <section id="programi" className="section programs-section" aria-labelledby="programs-title"><div className="container">
        <div className="center-heading" data-reveal><span className="eyebrow">Igra. Istraživanje. Odrastanje.</span><h2 id="programs-title">Za svaki uzrast,<br />novi svet otkrića<span className="accent-dot">.</span></h2><p>Od prvih koraka do polaska u školu, rastemo zajedno.</p></div>
        <div className="program-grid">{programs.map((program, index) => <article className={`program-card ${program.className}`} key={program.age} data-reveal style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}><span className="age-pill">{program.age}</span><ProgramArt kind={program.art} /><span className="program-label">{program.label}</span><h3>{program.title}</h3><p>{program.description}</p><TextLink href={`${official}/grupe/`}>O programu<span className="sr-only"> za uzrast {program.age}</span></TextLink></article>)}</div>
        <div id="clil" className="clil-banner" data-reveal>
          <article className="learning-feature" aria-labelledby="clil-title">
            <div className="clil-art" aria-hidden="true"><span className="bubble bubble-hello">Hello!<span>✦</span></span><span className="bubble bubble-zdravo">Zdravo!</span><span className="clil-dots">a b c</span></div>
            <div className="learning-copy"><span className="eyebrow">Mali razgovori, nova otkrića</span><h3 id="clil-title">Engleski kroz igru.<br />Svet kroz iskustvo.</h3><p>Kroz CLIL pristup, jezik je deo istraživanja, aktivnosti i sadržaja koji su deci bliski.</p></div>
            <TextLink href={`${official}/clil-metoda-ucenja/`}>Šta je CLIL?</TextLink>
          </article>
          <article id="eko-skola" className="learning-feature" aria-labelledby="eco-title">
            <div className="eco-art"><Image src="/images/eco-schools-logo.png" alt="Eco-Schools" width={500} height={500} sizes="110px" /></div>
            <div className="learning-copy"><span className="eyebrow">Male navike, velika promena</span><h3 id="eco-title">Međunarodna<br />Eko-škola.</h3><p>Nosilac smo sertifikata međunarodne Eko-škole. Kroz igru učimo da čuvamo prirodu i brinemo o svom okruženju.</p></div>
            <TextLink href={`${official}/o-vrticu/`}>O našoj Eko-školi</TextLink>
          </article>
        </div>
        <p className="archive-note">Predlog naziva kartica; uzrasni rasponi preuzeti su sa postojećeg sajta i čekaju potvrdu.</p>
      </div></section>

      <section id="objekti" className="section locations-section" aria-labelledby="locations-title"><div className="container">
        <div className="section-heading" data-reveal><div><span className="eyebrow">Naša dva objekta</span><h2 id="locations-title">Dva prostora.<br />Ista ljubav, ista pažnja<span className="accent-dot">.</span></h2></div><p className="section-heading-aside">Panoramica i Panoramica Junior,<br />dva ravnopravna dela našeg sveta.</p></div>
        <div className="locations-grid">{[{ name: "Panoramica", image: "gallery-1", description: "Mesto za igru, istraživanje i odnose koji podržavaju odrastanje. Upoznajte pristup koji negujemo svakog dana." }, { name: "Panoramica Junior", image: "room-2", description: "Izdvojeno odeljenje iste ustanove, sa istom pažnjom prema detetu. Upoznajte i drugi deo naše Panoramica priče." }].map((location, index) => <article className={`location-card location-${index + 1}`} key={location.name} data-reveal><div className="location-photo"><Image src={`/images/panoramica/${location.image}.webp`} alt={`Radni izbor fotografije prostora, pripadnost objektu ${location.name} treba potvrditi`} width={1000} height={667} sizes="(max-width: 750px) 90vw, 570px" /><span className="location-number">0{index + 1}</span><span className="photo-draft-label">Fotografija objekta za potvrdu</span></div><div className="location-body"><h3>{location.name}</h3><p>{location.description}</p><TextLink href={`${official}/o-vrticu/`}>Upoznajte objekat<span className="sr-only"> {location.name}</span></TextLink></div></article>)}</div>
      </div></section>

      <section id="ishrana" className="section food-section" aria-labelledby="food-title"><div className="container food-grid"><div className="food-copy" data-reveal><span className="eyebrow">Iz naše kuhinje</span><h2 id="food-title">Pažnja se oseća<br />u svakom zalogaju<span className="accent-dot">.</span></h2><p>Briga o deci nastavlja se i za stolom. Panoramica ima sopstvenu kuhinju, a priprema obroka deo je naše svakodnevne pažnje prema njihovom odrastanju.</p><p>Upoznajte naš pristup ishrani i prostor u kome nastaju obroci za mališane.</p><TextLink href={`${official}/ishrana/`}>Više o ishrani</TextLink><svg className="food-doodle" viewBox="0 0 180 90" fill="none" aria-hidden="true"><path d="M40 40c-19 1-27 21-14 32 13 12 20-1 27 0 10 5 24-8 18-23-6-16-18-13-31-9Z" fill="#F3A078" stroke="#173C3F" strokeWidth="2.5" /><path d="M46 43c0-16 11-22 21-20-1 14-10 20-21 20Zm-1-1c-1-10-7-15-12-15" stroke="#173C3F" strokeWidth="2.5" strokeLinecap="round" /><path d="m110 42 33 7c4 13-11 29-45 35-1-18 0-34 12-42Z" fill="#F2B866" stroke="#173C3F" strokeWidth="2.5" strokeLinejoin="round" /><path d="M126 44c-6-20 2-26 10-32m-9 31c5-19 15-21 26-20m-27 21c13-8 22-7 29-1m-43 13 11 4m-17 7 8 2" stroke="#173C3F" strokeWidth="2.5" strokeLinecap="round" /></svg></div><div className="food-visual" data-reveal><Image className="food-main" src="/images/panoramica/gallery-9.webp" alt="Trpezarija Panoramice sa malim stolovima za zajedničke obroke" width={1000} height={667} sizes="(max-width: 750px) 85vw, 540px" /><div className="kitchen-inset"><Image src="/images/panoramica/kitchen-1.webp" alt="Sopstvena kuhinja Panoramice sa opremom za pripremu obroka" width={560} height={315} sizes="(max-width: 600px) 45vw, 240px" /><span>Iz naše kuhinje, sa pažnjom.</span></div><span className="food-sticker"><Icon name="heart" />Dobro za<br />male stomake.</span></div></div></section>

      <section id="novosti" className="section news-section" aria-labelledby="news-title"><div className="container">
        <div className="section-heading" data-reveal><div><span className="eyebrow">Iz našeg malog sveta</span><h2 id="news-title">Priče koje vredi<br className="desktop-break" /> podeliti<span className="accent-dot">.</span></h2></div></div>
        <div className="news-grid">{news.map((item, index) => <article className="news-card" key={item.href} data-reveal style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}><PresentationLink href={`${official}${item.href}`} className="news-image" aria-label={`Pročitajte priču: ${item.title}`}><Image src={`/images/panoramica/${item.image}.webp`} alt={item.alt} width={580} height={375} sizes="(max-width: 600px) 90vw, (max-width: 750px) 45vw, 380px" /><span className="news-category">{item.category}</span></PresentationLink><div className="news-body"><time dateTime={item.date}>{item.displayDate}</time><h3><PresentationLink href={`${official}${item.href}`}>{item.title}</PresentationLink></h3><p>{item.description}</p><PresentationLink className="news-read" href={`${official}${item.href}`} aria-label={`Pročitajte: ${item.title}`}>Pročitajte priču <span><Icon name="arrow" /></span></PresentationLink></div></article>)}</div>
        <div className="news-bottom"><TextLink href={`${official}/category/vrtic-panoramica/`}>Sve novosti i priče</TextLink><p className="archive-note">Izabrane priče iz arhive Panoramice.</p></div>
      </div></section>

      <section id="galerija" className="section gallery-section" aria-labelledby="gallery-title"><div className="container"><div className="center-heading" data-reveal><span className="eyebrow">Zavirite u naš svet</span><h2 id="gallery-title">Jedan dan<br className="mobile-break" /> u Panoramici<span className="accent-dot">.</span></h2><p>Mesta za igru, druženje i uspomene koje tek nastaju.</p></div></div><div className="gallery-container container"><Gallery /></div><div className="gallery-bottom container"><TextLink href={`${official}/galerija/`}>Pogledajte galeriju</TextLink><p className="draft-caption">Radni izbor fotografija prostora sa postojećeg sajta.</p></div><LeafDoodle className="gallery-leaf" /></section>

      <section id="kontakt" className="section contact-section" aria-labelledby="contact-title"><div className="container"><div className="contact-banner" data-reveal><div className="contact-copy"><span className="eyebrow">Prvi korak je razgovor</span><h2 id="contact-title">Hajde da zajedno<br />napravimo lepši pogled<br />na <span>detinjstvo.</span></h2><p>Tu smo za vaša pitanja o vrtiću, programima i upisu.<br className="desktop-break" /> Radujemo se da vas upoznamo.</p><CallButton onTeal /></div><div className="contact-visual"><Image src="/images/panoramica/gallery-4.webp" alt="Dobrodošlica u Panoramicu, pult sa logom vrtića i dečji ormarići" width={1000} height={667} sizes="(max-width: 750px) 80vw, 400px" /><SunDoodle className="contact-sun" /><LeafDoodle className="contact-leaf" /><span className="contact-note">Ovde počinje<br />naše poznanstvo.</span></div></div></div></section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-top"><div className="footer-brand"><PresentationLink href="#pocetna" className="footer-logo" aria-label="Panoramica, povratak na početak"><Image src="/images/logo-transparent.png" alt="Vrtić Panoramica" width={349} height={93} sizes="260px" /></PresentationLink><p>Mesto za male ljude<br />i velika otkrića.</p><span>Panoramica & Panoramica Junior</span></div><div className="footer-links"><h3>Upoznajte nas</h3><PresentationLink href="#o-vrticu">O vrtiću</PresentationLink><PresentationLink href="#objekti">Naši objekti</PresentationLink><PresentationLink href="#programi">Programi i CLIL</PresentationLink><PresentationLink href="#ishrana">Ishrana</PresentationLink></div><div className="footer-links"><h3>Naš mali svet</h3><PresentationLink href="#galerija">Galerija</PresentationLink><PresentationLink href="#novosti">Novosti i priče</PresentationLink><PresentationLink href="#kontakt">Informacije o upisu</PresentationLink><PresentationLink href={`${official}/kontakt/`}>Kontakt i poruka</PresentationLink></div><div className="footer-links footer-contact"><h3>Ostanimo u kontaktu</h3><PresentationLink href="tel:+38162595662">062 595 662</PresentationLink><PresentationLink href="tel:+381114003970">011 400 3970</PresentationLink><PresentationLink href="mailto:nevena.dinic@panoramica.rs">nevena.dinic@panoramica.rs</PresentationLink><span>Vojvode Stepe 363, Beograd</span><span className="footer-hours">Pon–pet, 07:00–18:00</span></div></div><div className="footer-wordmark" aria-hidden="true">Panoramica<SunDoodle className="footer-sun" /></div><div className="footer-bottom"><span>© 2026 PU Panoramica. Sva prava zadržana.</span><PresentationLink href="#pocetna">Nazad na početak <Icon name="arrow" /></PresentationLink></div><details id="napomene" className="draft-notes"><summary>Radna verzija — materijali i podaci za potvrdu <Icon name="chevron" /></summary><p>Prikazane fotografije i tri arhivske objave preuzete su sa postojećeg sajta Panoramice. Čekamo konačan izbor odobrenih fotografija aktivnosti i druženja, identifikaciju fotografija oba objekta, potvrdu kontakt podataka, naziva i uzrasta programa. Spoljni linkovi, pozivi i e-mail trenutno su isključeni za prezentaciju klijentu. Ovaj prikaz obuhvata samo početnu stranicu.</p></details></div></footer>
    <HomeMotion />
  </>;
}
