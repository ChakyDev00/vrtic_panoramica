import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ContactCta } from "./components/contact-cta";
import { Gallery } from "./components/gallery";
import { HomeMotion } from "./components/motion";
import { HeroVideo } from "./components/hero-video";
import { Icon, LeafDoodle, SunDoodle } from "./components/icons";
import { ExperienceFeatures } from "./components/experience-features";
import { PresentationLink } from "./components/presentation-link";
import { Partners } from "./components/partners";
import { getGalleryContent } from "../lib/sanity/content";
import { siteRoutes } from "../lib/site-routes";
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/") && !href.startsWith("//")) return <Link className="text-link" href={href}>{children}<Icon name="arrow" /></Link>;
  return <PresentationLink className="text-link" href={href}>{children}<Icon name="arrow" /></PresentationLink>;
}
function CallButton({ onTeal = false }: { onTeal?: boolean }) {
  return <PresentationLink className={`button button-primary${onTeal ? " button-on-teal" : ""}`} href="tel:+38162595662"><Icon name="phone" />Pozovite nas</PresentationLink>;
}

export default async function Home() {
  const gallery = await getGalleryContent();
  return <>
    <PresentationLink className="skip-link" href="#sadrzaj">Predji na sadržaj</PresentationLink>
    <Header />
    <main id="sadrzaj">
      <section className="hero" aria-labelledby="hero-title">
        <HeroVideo />
        <div className="container hero-content">
          <div className="eyebrow hero-eyebrow"><span />Panoramica & Panoramica Junior</div>
          <div className="hero-heading-wrap"><LeafDoodle className="hero-leaves" /><h1 id="hero-title">Dobro došli u<br />Vrtić <span className="hand-underline">Panoramica<svg viewBox="0 0 500 24" preserveAspectRatio="none" aria-hidden="true"><path d="M5 16C140 0 330 1 493 10M42 23C198 8 353 12 460 17" /></svg></span></h1><SunDoodle className="hero-sun" /></div>
          <p className="hero-intro">Mesto gde mali koraci postaju velika otkrića, a svaki dan nova prilika za rast i razvoj.</p>
          <div className="hero-actions"><CallButton /><Link className="hero-secondary" href={siteRoutes.education}>Upoznajte naš svet <Icon name="arrow" /></Link></div>
        </div>
        <svg className="section-wave hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 35Q180 90 360 40T720 35T1080 40T1440 28V80H0Z" /></svg>
      </section>

      <ExperienceFeatures home />

      <section id="o-vrticu" className="section about-section" aria-labelledby="about-title"><div className="container about-grid">
        <div className="about-visual" data-reveal><div className="about-image"><HeroVideo framed /></div><span className="about-note">Tu gde se osećamo<br />kao svoji.<svg viewBox="0 0 150 55" aria-hidden="true"><path d="M8 10c30 40 75 44 125 8m-19-3 21 1-5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="eco-stamp"><Icon name="leaf" /><span>Priroda nas uči.<br /><strong>Mi rastemo.</strong></span></span></div>
        <div className="about-copy" data-reveal><span className="eyebrow">Dobro došli u Panoramicu</span><h2 id="about-title">Veliki svet počinje<br />malim koracima<span className="accent-dot">.</span></h2><p>Detinjstvo je vreme za pitanja, pokušaje i otkrića. U Panoramici negujemo prostor u kome dete može da bude ono što jeste, da gradi prijateljstva i razvija svoje mogućnosti.</p><p>Naša dva objekta povezuje isti pristup: pažnja prema detetu, poverenje u njegove snage i saradnja sa porodicom.</p><ul className="check-list"><li><Icon name="check" />Uvažavamo ritam i interesovanja deteta</li><li><Icon name="check" />Gradimo odnose poverenja sa porodicom</li><li><Icon name="check" />Učimo da brinemo o prirodi i drugima</li></ul><TextLink href="/o-vrticu/o-nama/">Upoznajte naš vrtić</TextLink></div>
      </div></section>

      {gallery.data.homePhotos.length > 0 && <section id="galerija" className="section gallery-section" aria-labelledby="gallery-title"><div className="container"><div className="center-heading" data-reveal><span className="eyebrow">Zavirite u naš svet</span><h2 id="gallery-title">Jedan dan<br className="mobile-break" /> u Panoramici<span className="accent-dot">.</span></h2><p>Mesta za igru, druženje i uspomene koje tek nastaju.</p></div></div><div className="gallery-container container"><Gallery photos={gallery.data.homePhotos} /></div><div className="gallery-bottom container"><TextLink href="/zivot-u-vrticu/galerija/">Pogledajte galeriju</TextLink></div><LeafDoodle className="gallery-leaf" /></section>}

      <Partners />
      <ContactCta />
    </main>

    <Footer />
    <HomeMotion />
  </>;
}
