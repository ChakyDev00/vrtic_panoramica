import follow from "../../components/scroll-follow.module.css";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import { Icon, type IconName } from "../../components/icons";
import { PresentationLink } from "../../components/presentation-link";
import { JobApplicationForm } from "./job-application-form";
import shared from "../../components/inner-page.module.css";
import styles from "./careers.module.css";

const careerEmail = "nevena.dinic@panoramica.rs";

const careerCards: { title: string; icon: IconName; items: string[] }[] = [
  {
    title: "Šta nam je važno",
    icon: "heart",
    items: [
      "Ljubav prema deci i iskrena želja da doprinesete njihovom srećnom odrastanju.",
      "Odgovarajuće stručne kompetencije za poziciju za koju se prijavljujete.",
      "Kreativnost, strpljenje, razumevanje i odgovornost u radu.",
      "Spremnost na saradnju, razmenu znanja i zajedničko učenje.",
    ],
  },
  {
    title: "Prostor da rastemo zajedno",
    icon: "leaf",
    items: [
      "Medjusobno uvažavanje i podrška kolega u svakodnevnom radu.",
      "Timski duh, poverenje i ljubav prema zajedničkom pozivu.",
      "Profesionalni razvoj, usavršavanje i sticanje novih znanja.",
      "Otvorenost za nove susrete, ideje i inicijativu.",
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
          <div className={follow.lead}>
            <span className="eyebrow">Rastemo i kao tim</span>
            <h2 id="careers-title">Postani deo<br />našeg tima<span className="accent-dot">.</span></h2>
          </div>
          <div className={styles.introCopy}><p>Naša Panoramica raste, razvija se i sa radošću otvara vrata novim ljudima koji dele naše vrednosti i ljubav prema radu sa decom.</p><p>U našem kolektivu negujemo medjusobno uvažavanje, timski duh, profesionalni razvoj i podršku. Stvaramo prostor u kome ne rastu samo deca, već i mi zajedno sa njima.</p></div>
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
        <p className={styles.invitation}>Ukoliko u našem pristupu prepoznajete svoje vrednosti i želite da postanete deo Panoramice, pozivamo vas da nam se javite i pošaljete svoju radnu biografiju.</p>
      </div>
    </section>

    <ContentSection id="prijava-za-posao" eyebrow="Rastimo zajedno" title="Prijava za posao" sage>
      <p>Predstavite nam se, izaberite željenu poziciju i priložite svoj CV. Radujemo se prilici da vas upoznamo!</p>
      <JobApplicationForm />
      <div className={styles.applicationAlternative}>
        <span className={styles.mailIcon}><Icon name="mail" /></span>
        <div><h3>Prijava putem e-maila</h3><p>Svoju radnu biografiju, željenu poziciju i nekoliko rečenica o iskustvu možete poslati na:</p><PresentationLink className={styles.email} href={`mailto:${careerEmail}`}>{careerEmail}</PresentationLink></div>
      </div>
      <p>Aktuelne mogućnosti i uslove saradnje potvrdjujemo prilikom kontakta. Radujemo se novim susretima, idejama i ljudima sa kojima ćemo zajedno graditi budućnost naše Panoramice.</p>
      <RelatedLink href="/kontakt/#kontakt-forma">Javite nam se ako imate pitanje</RelatedLink>
    </ContentSection>
  </>;
}
