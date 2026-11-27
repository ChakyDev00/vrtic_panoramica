import { ContentSection, RelatedLink } from "../components/content-sections";
import { Icon, type IconName } from "../components/icons";
import { PresentationLink } from "../components/presentation-link";
import shared from "../components/inner-page.module.css";
import styles from "./careers.module.css";

const careerEmail = "nevena.dinic@gmail.com";

const careerCards: { title: string; icon: IconName; items: string[] }[] = [
  {
    title: "Šta nam je važno",
    icon: "heart",
    items: [
      "Obrazovanje za vaspitača ili iz oblasti medicinskih nauka, u skladu sa pozicijom.",
      "Posvećenost deci, odgovornost i pažnja u radu.",
      "Kreativnost, inicijativa i želja za usavršavanjem.",
      "Kolegijalnost, saradnja sa roditeljima i uredno vodjenje pedagoške dokumentacije.",
    ],
  },
  {
    title: "Podrška za tvoj razvoj",
    icon: "leaf",
    items: [
      "Mentorstvo i podrška kolega u svakodnevnom radu.",
      "Redovno stručno usavršavanje i sticanje novih znanja.",
      "Prijatno radno okruženje i dobra timska atmosfera.",
      "Prostor za razmenu ideja, kreativnost i inicijativu.",
    ],
  },
];

export function Careers() {
  return <>
    <section
      id="postani-deo-naseg-tima"
      className={`${shared.section} ${shared.white}`}
      aria-labelledby="careers-title"
    >
      <div className="container">
        <div className={styles.intro} data-reveal>
          <div>
            <span className="eyebrow">Rastemo i kao tim</span>
            <h2 id="careers-title">Postani deo<br />našeg tima<span className="accent-dot">.</span></h2>
          </div>
          <p>Voliš rad sa decom, veruješ u učenje kroz igru i želiš da rasteš uz kolege? U Panoramici cenimo pažnju, kreativnost i želju da svakog dana učimo jedni od drugih.</p>
        </div>
        <div className={styles.cards}>
          {careerCards.map((card, index) => <article
            className={styles.card}
            aria-labelledby={`career-card-${index}`}
            key={card.title}
            data-reveal
          >
            <span className={styles.cardIcon}><Icon name={card.icon} /></span>
            <h3 id={`career-card-${index}`}>{card.title}</h3>
            <ul className={styles.list}>
              {card.items.map(item => <li key={item}><Icon name="check" /><span>{item}</span></li>)}
            </ul>
          </article>)}
        </div>
      </div>
    </section>

    <ContentSection id="prijava-za-posao" eyebrow="Tvoj sledeći korak" title="Hajde da se upoznamo" sage>
      <p>Predstavi nam se i pošalji svoj CV. Uz njega napiši nekoliko rečenica o sebi, svom iskustvu i poziciji koja te zanima.</p>
      <div className={styles.application}>
        <span className={styles.mailIcon}><Icon name="mail" /></span>
        <h3>Prijava i CV</h3>
        <p>Prijave primamo elektronskim putem na:</p>
        <PresentationLink className={styles.email} href={`mailto:${careerEmail}`}>{careerEmail}</PresentationLink>
        <p className={styles.applicationNote}>Nakon pregleda kompletnih prijava, kandidate čiji profil odgovara potrebama tima pozivamo na razgovor.</p>
      </div>
      <p>Aktuelne mogućnosti i uslove saradnje potvrdjujemo prilikom kontakta.</p>
      <RelatedLink href="/kontakt/#kontakt-forma">Imaš pitanje? Javi nam se</RelatedLink>
    </ContentSection>
  </>;
}
