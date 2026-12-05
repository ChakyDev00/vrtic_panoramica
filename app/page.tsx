import Image from "./components/site-image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ContactCta } from "./components/contact-cta";
import { Gallery } from "./components/gallery";
import { HomeMotion } from "./components/motion";
import { HeroVideo } from "./components/hero-video";
import { Icon, LeafDoodle, SunDoodle } from "./components/icons";
import { ProgramCards } from "./components/program-cards";
import { ExperienceFeatures } from "./components/experience-features";
import { programs } from "./data/programs";
import { PresentationLink } from "./components/presentation-link";
import { NewsCards } from "./components/news-cards";
import { Partners } from "./components/partners";
import { getGalleryContent, getNewsContent } from "../lib/sanity/content";
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/") && !href.startsWith("//")) return <Link className="text-link" href={href}>{children}<Icon name="arrow" /></Link>;
  return <PresentationLink className="text-link" href={href}>{children}<Icon name="arrow" /></PresentationLink>;
}
function CallButton({ onTeal = false }: { onTeal?: boolean }) {
  return <PresentationLink className={`button button-primary${onTeal ? " button-on-teal" : ""}`} href="tel:+38162595662"><Icon name="phone" />Pozovite nas</PresentationLink>;
}

export default async function Home() {
  const [news, gallery] = await Promise.all([getNewsContent(), getGalleryContent()]);
  const newsPosts = news.data;
  return <>
    <PresentationLink className="skip-link" href="#sadrzaj">Predji na sadržaj</PresentationLink>
    <Header />
    <main id="sadrzaj">
      <section className="hero" aria-labelledby="hero-title">
        <HeroVideo />
        <div className="container hero-content">
          <div className="eyebrow hero-eyebrow"><span />Panoramica & Panoramica Junior</div>
          <div className="hero-heading-wrap"><LeafDoodle className="hero-leaves" /><h1 id="hero-title">Dobro došli u<br />Vrtić <span className="hand-underline">Panoramica<svg viewBox="0 0 500 24" preserveAspectRatio="none" aria-hidden="true"><path d="M5 16C140 0 330 1 493 10M42 23C198 8 353 12 460 17" /></svg></span></h1><SunDoodle className="hero-sun" /></div>
          <p className="hero-intro">Naš vrtić pruža sigurno i podsticajno okruženje u kome se dete razvija, uči, istražuje i stvara, kroz savremene programe i bogate aktivnosti.</p>
          <div className="hero-actions"><CallButton /><PresentationLink className="hero-secondary" href="#programi">Upoznajte naš svet <Icon name="arrow" /></PresentationLink></div>
        </div>
        <svg className="section-wave hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 35Q180 90 360 40T720 35T1080 40T1440 28V80H0Z" /></svg>
      </section>

      <ExperienceFeatures home />

      <section id="o-vrticu" className="section about-section" aria-labelledby="about-title"><div className="container about-grid">
        <div className="about-visual" data-reveal><div className="about-image"><HeroVideo framed /></div><span className="about-note">Tu gde se osećamo<br />kao svoji.<svg viewBox="0 0 150 55" aria-hidden="true"><path d="M8 10c30 40 75 44 125 8m-19-3 21 1-5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="eco-stamp"><Icon name="leaf" /><span>Priroda nas uči.<br /><strong>Mi rastemo.</strong></span></span></div>
        <div className="about-copy" data-reveal><span className="eyebrow">Dobro došli u Panoramicu</span><h2 id="about-title">Veliki svet počinje<br />malim koracima<span className="accent-dot">.</span></h2><p>Detinjstvo je vreme za pitanja, pokušaje i otkrića. U Panoramici negujemo prostor u kome dete može da bude ono što jeste, da gradi prijateljstva i razvija svoje mogućnosti.</p><p>Naša dva objekta povezuje isti pristup: pažnja prema detetu, poverenje u njegove snage i saradnja sa porodicom.</p><ul className="check-list"><li><Icon name="check" />Uvažavamo ritam i interesovanja deteta</li><li><Icon name="check" />Gradimo odnose poverenja sa porodicom</li><li><Icon name="check" />Učimo da brinemo o prirodi i drugima</li></ul><TextLink href="/o-vrticu/o-nama/">Upoznajte naš vrtić</TextLink></div>
      </div></section>

      <section id="programi" className="section programs-section" aria-labelledby="programs-title"><div className="container">
        <div className="center-heading programs-heading" data-reveal>
          <span className="eyebrow">Vaspitno-obrazovni rad</span>
          <h2 id="programs-title">Predškolski program „Godine uzleta“<span className="accent-dot">.</span></h2>
          <p className="programs-intro-lead">Vaspitno-obrazovni rad – učimo kroz igru i istraživanje</p>
        </div>
        <div className="programs-intro" data-reveal>
          <p>Vaspitno-obrazovni rad u našem vrtiću zasniva se na koncepciji Osnova programa „Godine uzleta“. Prateći interesovanja, potrebe i razvojne mogućnosti dece, kroz projektni pristup, igru i neposredno iskustvo podstičemo istraživanje, kreativnost, samostalnost i samopouzdanje.</p>
          <p>U saradnji sa porodicom i lokalnom zajednicom stvaramo podsticajno okruženje u kojem deca sa radošću uče, savladavaju izazove i razvijaju kompetencije značajne za polazak u školu i celoživotno učenje.</p>
          <p className="programs-resource"><strong>Saznajte više o Osnovama programa „Godine uzleta“.</strong><a className="text-link" href="https://www.unicef.org/serbia/godine-uzleta" target="_blank" rel="noopener noreferrer">UNICEF – Godine uzleta<Icon name="arrow" /><span className="sr-only"> (otvara se u novoj kartici)</span></a></p>
        </div>
        <ProgramCards programs={programs} />

      </div></section>

      <section id="objekti" className="section locations-section" aria-labelledby="locations-title"><div className="container">
        <div className="section-heading" data-reveal><div><span className="eyebrow">Naša dva objekta</span><h2 id="locations-title">Dva prostora.<br />Ista ljubav, ista pažnja<span className="accent-dot">.</span></h2></div><p className="section-heading-aside">Panoramica i Panoramica Junior,<br />dva ravnopravna dela našeg sveta.</p></div>
        <div className="locations-grid">{[{ name: "Panoramica", image: "gallery-1", description: "Mesto za igru, istraživanje i odnose koji podržavaju odrastanje. Upoznajte pristup koji negujemo svakog dana." }, { name: "Panoramica Junior", image: "room-2", description: "Izdvojeno odeljenje iste ustanove, sa istom pažnjom prema detetu. Upoznajte i drugi deo naše Panoramica priče." }].map((location, index) => <article className={`location-card location-${index + 1}`} key={location.name} data-reveal><div className="location-photo"><Image src={`/images/panoramica/${location.image}.webp`} alt={`Prostor za igru i druženje dece`} width={1000} height={667} sizes="(max-width: 750px) 90vw, 570px" /><span className="location-number">0{index + 1}</span></div><div className="location-body"><h3>{location.name}</h3><p>{location.description}</p><TextLink href={`/o-vrticu/objekti-i-prostor/#${index === 0 ? "panoramica" : "panoramica-junior"}`}>Upoznajte objekat<span className="sr-only"> {location.name}</span></TextLink></div></article>)}</div>
      </div></section>

      <section id="ishrana" className="section food-section" aria-labelledby="food-title"><div className="container food-grid"><div className="food-copy" data-reveal><span className="eyebrow">Iz naše kuhinje</span><h2 id="food-title">Pažnja se oseća<br />u svakom zalogaju<span className="accent-dot">.</span></h2><p>Briga o deci nastavlja se i za stolom. Panoramica ima sopstvenu kuhinju, a priprema obroka deo je naše svakodnevne pažnje prema njihovom odrastanju.</p><p>Upoznajte naš pristup ishrani i prostor u kome nastaju obroci za mališane.</p><TextLink href="/zivot-u-vrticu/ishrana/">Više o ishrani</TextLink><svg className="food-doodle" viewBox="0 0 180 90" fill="none" aria-hidden="true"><path d="M40 40c-19 1-27 21-14 32 13 12 20-1 27 0 10 5 24-8 18-23-6-16-18-13-31-9Z" fill="#F3A078" stroke="#173C3F" strokeWidth="2.5" /><path d="M46 43c0-16 11-22 21-20-1 14-10 20-21 20Zm-1-1c-1-10-7-15-12-15" stroke="#173C3F" strokeWidth="2.5" strokeLinecap="round" /><path d="m110 42 33 7c4 13-11 29-45 35-1-18 0-34 12-42Z" fill="#F2B866" stroke="#173C3F" strokeWidth="2.5" strokeLinejoin="round" /><path d="M126 44c-6-20 2-26 10-32m-9 31c5-19 15-21 26-20m-27 21c13-8 22-7 29-1m-43 13 11 4m-17 7 8 2" stroke="#173C3F" strokeWidth="2.5" strokeLinecap="round" /></svg></div><div className="food-visual" data-reveal><Image className="food-main" src="/images/panoramica/gallery-9.webp" alt="Trpezarija Panoramice sa malim stolovima za zajedničke obroke" width={1000} height={667} sizes="(max-width: 750px) 85vw, 540px" /><div className="kitchen-inset"><Image src="/images/panoramica/kitchen-1.webp" alt="Sopstvena kuhinja Panoramice sa opremom za pripremu obroka" width={560} height={315} sizes="(max-width: 600px) 45vw, 240px" /><span>Iz naše kuhinje, sa pažnjom.</span></div><span className="food-sticker"><Icon name="heart" />Dobro za<br />male stomake.</span></div></div></section>

      {newsPosts.length > 0 && <section id="novosti" className="section news-section" aria-labelledby="news-title"><div className="container">
        <div className="center-heading" data-reveal><span className="eyebrow">Iz našeg malog sveta</span><h2 id="news-title">Priče koje vredi<br className="desktop-break" /> podeliti<span className="accent-dot">.</span></h2></div>
        <NewsCards posts={newsPosts.slice(0, 3)} />
        <div className="news-bottom"><TextLink href="/zivot-u-vrticu/aktuelnosti/">Sve aktuelnosti iz vrtića</TextLink></div>
      </div></section>}

      {gallery.data.homePhotos.length > 0 && <section id="galerija" className="section gallery-section" aria-labelledby="gallery-title"><div className="container"><div className="center-heading" data-reveal><span className="eyebrow">Zavirite u naš svet</span><h2 id="gallery-title">Jedan dan<br className="mobile-break" /> u Panoramici<span className="accent-dot">.</span></h2><p>Mesta za igru, druženje i uspomene koje tek nastaju.</p></div></div><div className="gallery-container container"><Gallery photos={gallery.data.homePhotos} /></div><div className="gallery-bottom container"><TextLink href="/zivot-u-vrticu/galerija/">Pogledajte galeriju</TextLink></div><LeafDoodle className="gallery-leaf" /></section>}

      <Partners />
      <ContactCta />
    </main>

    <Footer />
    <HomeMotion />
  </>;
}
