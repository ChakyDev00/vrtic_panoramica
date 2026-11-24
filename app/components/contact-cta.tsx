import Image from "./site-image";
import { Icon, LeafDoodle, SunDoodle } from "./icons";
import { PresentationLink } from "./presentation-link";

export function ContactCta({ id = "kontakt" }: { id?: string }) {
  return (
    <section id={id} className="section contact-section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="contact-banner" data-reveal>
          <div className="contact-copy">
            <span className="eyebrow">Prvi korak je razgovor</span>
            <h2 id={`${id}-title`}>Hajde da zajedno<br />napravimo lepši pogled<br />na <span>detinjstvo.</span></h2>
            <p>Tu smo za vaša pitanja o vrtiću, programima i upisu.<br className="desktop-break" /> Radujemo se da vas upoznamo.</p>
            <PresentationLink className="button button-primary button-on-teal" href="tel:+38162595662"><Icon name="phone" />Pozovite nas</PresentationLink>
          </div>
          <div className="contact-visual">
            <Image src="/images/panoramica/gallery-4.webp" alt="Dobrodošlica u Panoramicu, pult sa logom vrtića i dečji ormarići" width={1000} height={667} sizes="(max-width: 750px) 80vw, 400px" />
            <SunDoodle className="contact-sun" />
            <LeafDoodle className="contact-leaf" />
            <span className="contact-note">Ovde počinje<br />naše poznanstvo.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
