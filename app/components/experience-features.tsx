import Link from "next/link";
import Image from "./site-image";
import { Icon } from "./icons";
import { experiences, homeExperiences } from "../data/experiences";
import styles from "./experience-features.module.css";

export function ExperienceFeatures({ home = false }: { home?: boolean }) {
  const items = home ? homeExperiences : experiences;
  return <section id="posebnosti" className={`${styles.section}${home ? ` ${styles.home}` : ""}`} aria-labelledby="experiences-title">
    <div className="container">
      <div className={`center-heading ${styles.heading}`} data-reveal>
        <span className="eyebrow">Ono što Panoramicu čini posebnom</span>
        <h2 id="experiences-title">Mali svet,<br className="mobile-break" /> velike mogućnosti<span className="accent-dot">.</span></h2>
        <p>Još više prilika za igru, istraživanje i uspomene koje rastu zajedno sa decom.</p>
      </div>
      <div className={styles.grid}>
        {items.map((experience, index) => <article id={experience.id} className={`${styles.card} ${styles[experience.color]}${index < 2 ? ` ${styles.featured}` : ""}`} key={experience.id} aria-labelledby={`${experience.id}-title`} data-reveal>
          <div className={`${styles.photo}${experience.id === "biblioteka" ? ` ${styles.libraryPhoto}` : ""}`}>
            <Image src={experience.image} alt={experience.imageAlt} fill sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 300px" />
            {experience.id === "eko-skola" && <span className={styles.ecoLogo}><Image src="/images/eco-schools-logo.png" alt="Eco-Schools" width={500} height={500} sizes="64px" /></span>}
          </div>
          <div className={styles.body}>
            <h3 id={`${experience.id}-title`}>{experience.title}</h3>
            <p>{experience.description}</p>
            <Link className="text-link" href={experience.href}>Saznajte više<span className="sr-only">: {experience.title}</span><Icon name="arrow" /></Link>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
