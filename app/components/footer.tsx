import Link from "next/link";
import type { ReactNode } from "react";
import { PanoramicaLogo } from "./panoramica-logo";
import { Icon, SunDoodle } from "./icons";
import { PresentationLink } from "./presentation-link";
import { educationLabel, navigationGroups, type SitePage } from "./site-pages";

function SectionLink({ home, id, children }: { home: boolean; id: string; children: ReactNode }) {
  return home ? <a href={`#${id}`}>{children}</a> : <Link href={`/#${id}`}>{children}</Link>;
}

export function Footer({ page = "home" }: { page?: SitePage }) {
  const isHome = page === "home";
  const isContact = page === "contact";
  return (
    <footer className="site-footer"><div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="Panoramica, povratak na početnu"><PanoramicaLogo /></Link>
          <p>Mesto za male ljude<br />i velika otkrića.</p><span>Panoramica & Panoramica Junior</span>
        </div>
        {navigationGroups.map(group => <div className="footer-links" key={group.id}>
          <h3>{group.label}</h3>
          {group.links.map(link => <Link key={link.href} href={link.href} aria-current={page === link.page && !link.href.includes("#") ? "page" : undefined}>{link.label}</Link>)}
          {group.id === "about" && <SectionLink home={isHome} id="programi">{educationLabel}</SectionLink>}
          {group.id === "parents" && <Link href="/kontakt/" aria-current={isContact ? "page" : undefined}>Kontakt i poruka</Link>}
        </div>)}
        <div className="footer-links footer-contact"><h3>Ostanimo u kontaktu</h3><PresentationLink href="tel:+38162595662">062 595 662</PresentationLink><PresentationLink href="tel:+381114003970">011 400 3970</PresentationLink><PresentationLink href="mailto:nevena.dinic@panoramica.rs">nevena.dinic@panoramica.rs</PresentationLink><span>Vojvode Stepe 363, Beograd</span><span className="footer-hours">Pon–pet, 07:00–18:00</span></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">Panoramica<SunDoodle className="footer-sun" /></div>
      <div className="footer-bottom"><span>© 2026 PU Panoramica. Sva prava zadržana.</span><span className="footer-credit">Made by <a href="https://chaky.agency" target="_blank" rel="noopener noreferrer">Chaky Agency</a></span><a href="#top">Nazad na vrh <Icon name="arrow" /></a></div>
    </div></footer>
  );
}
