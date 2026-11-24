import Link from "next/link";
import type { ReactNode } from "react";
import { PanoramicaLogo } from "./panoramica-logo";
import { Icon, SunDoodle } from "./icons";
import { PresentationLink } from "./presentation-link";
import { aboutLinks, type SitePage } from "./site-pages";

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
          <Link href={isHome ? "#pocetna" : "/"} className="footer-logo" aria-label="Panoramica, povratak na početnu"><PanoramicaLogo /></Link>
          <p>Mesto za male ljude<br />i velika otkrića.</p><span>Panoramica & Panoramica Junior</span>
        </div>
        <div className="footer-links"><h3>Upoznajte nas</h3>{aboutLinks.map(link => <Link key={link.page} href={link.href} aria-current={page === link.page ? "page" : undefined}>{link.label}</Link>)}<Link href="/o-vrticu/#tim">Naš tim</Link><Link href="/eko-skola/" aria-current={page === "eco" ? "page" : undefined}>Eko-škola</Link><SectionLink home={isHome} id="programi">Programi</SectionLink><Link href="/clil/" aria-current={page === "clil" ? "page" : undefined}>CLIL način rada</Link></div>
        <div className="footer-links"><h3>Naš mali svet</h3><Link href="/galerija/" aria-current={page === "gallery" ? "page" : undefined}>Galerija</Link><Link href="/novosti/" aria-current={page === "news" ? "page" : undefined}>Novosti i priče</Link><Link href="/kontakt/#kontakt-forma">Informacije o upisu</Link><Link href="/kontakt/" aria-current={isContact ? "page" : undefined}>Kontakt i poruka</Link></div>
        <div className="footer-links footer-contact"><h3>Ostanimo u kontaktu</h3><PresentationLink href="tel:+38162595662">062 595 662</PresentationLink><PresentationLink href="tel:+381114003970">011 400 3970</PresentationLink><PresentationLink href="mailto:nevena.dinic@panoramica.rs">nevena.dinic@panoramica.rs</PresentationLink><span>Vojvode Stepe 363, Beograd</span><span className="footer-hours">Pon–pet, 07:00–18:00</span></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">Panoramica<SunDoodle className="footer-sun" /></div>
      <div className="footer-bottom"><span>© 2026 PU Panoramica. Sva prava zadržana.</span><a href={isHome ? "#pocetna" : isContact ? "#kontakt-vrh" : "#page-top"}>Nazad na vrh <Icon name="arrow" /></a></div>
      <details id={isHome ? "napomene" : isContact ? "kontakt-napomene" : "page-notes"} className="draft-notes"><summary>Radna verzija — materijali i podaci za potvrdu <Icon name="chevron" /></summary>
        {page === "news" ? <p>Novosti i priče su demo pregled sa tri objave. Datumi, naslovne fotografije i teme sačuvani su iz arhive; tela tekstova su ilustrativni primeri, a ne preneti originalni članci. Konačan sadržaj dostavlja vrtić.</p> : page === "gallery" ? <p>Galerija je koncept sa filterima Prostor, Aktivnosti i Događaji. Osam fotografija prostora je iz arhive Panoramice. Četiri označene demo fotografije sa Pexels-a služe za prikaz aktivnosti i događaja; ne prikazuju decu ili događaje Panoramice. Konačne fotografije i raspodelu po kategorijama dostavlja vrtić.</p> : isHome ? <p>Fotografije prostora i tri teme sa naslovnim fotografijama i datumima su iz arhive Panoramice; tekstovi blogova su demo primeri. Čekamo konačan izbor odobrenih fotografija aktivnosti i druženja, identifikaciju fotografija oba objekta, potvrdu kontakt podataka, naziva i uzrasta programa. Spoljni linkovi, pozivi i e-mail trenutno su isključeni za prezentaciju klijentu. Novosti i priče, pojedinačne objave i galerija dostupne su na zasebnim stranicama.</p> : isContact ? <p>Kontakt podaci preuzeti su iz PRD-a i sa postojećeg sajta; potvrđuju se pre objave. Po dogovoru, oba objekta trenutno imaju adresu Vojvode Stepe 363. Spoljni linkovi, pozivi i e-mail ostaju isključeni za prezentaciju. Slanje forme čeka potvrdu primaoca i povezivanje sa servisom za slanje; radna verzija ne šalje poruke.</p> : page === "clil" ? <p>CLIL stranica predstavlja pristup, mogućnosti učenja i ilustrativne primere aktivnosti. Aktuelni uzrast, grupe, raspored i konačan opis primene potvrđuje vrtić. Napredovanje zavisi od deteta i kontinuiteta podrške. Spoljni linkovi, pozivi i e-mail ostaju isključeni za prezentaciju.</p> : page === "eco" ? <p>Eko-škola predstavlja potvrđeni sertifikat ustanove, pristup, mogućnosti učenja i ilustrativne primere aktivnosti. Konkretne projekte, priče i fotografije dostavlja vrtić. Prikazana četiri koraka opisuju jednu aktivnost sa decom; nisu zvanična metodologija međunarodnog programa. Spoljni linkovi, pozivi i e-mail ostaju isključeni za prezentaciju.</p> : page === "program" ? <p>Programi su koncept sa predlozima tekstova. Nazivi i uzrasni rasponi prate kartice početne i čekaju potvrdu vrtića; ciljevi i aktivnosti su primeri za pregled. CLIL je ovde predstavljen kao pristup ustanove, bez tvrdnje da se primenjuje u svakom uzrastu. Detaljan pristup opisan je na CLIL stranici. Aktuelne grupe, uzrast i raspored potvrđuje vrtić. Eko-škola je opisana na svojoj detaljnoj stranici. Spoljni linkovi, pozivi i e-mail ostaju isključeni za prezentaciju.</p> : <p>Koncept sa demo sadržajem za pregled rasporeda. Uzrasti, aktivnosti i raspodela fotografija objekata, tekstovi o ulogama tima i nedeljni jelovnik zameniće se konačnim materijalima klijenta. Sastav stručnog tima i Eko-škola su potvrđeni; imena, opisi i portreti zaposlenih u konceptu su demo. Oba objekta trenutno koriste adresu Vojvode Stepe 363. Fotografije prostora su iz arhive Panoramice; portreti tima su demo fotografije. Spoljni linkovi, pozivi i e-mail ostaju isključeni za prezentaciju.</p>}
      </details>
    </div></footer>
  );
}
