import type { Metadata } from "next";
import { InnerPage } from "../components/inner-page";
import { Icon } from "../components/icons";
import { educationLabel } from "../components/site-pages";
import { siteRoutes } from "../../lib/site-routes";
import styles from "./education.module.css";

const title = "Vaspitno-obrazovni rad | Vrtić Panoramica";
const description = "Predškolski program „Godine uzleta“ u Panoramici: učimo kroz igru, istraživanje i neposredno iskustvo, u saradnji sa porodicom i lokalnom zajednicom.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteRoutes.education },
  openGraph: { title, description, locale: "sr_RS", type: "website" },
};

export default function EducationPage() {
  return <InnerPage page="education">
    <section className="section programs-section" aria-labelledby="education-title">
      <div className="container">
        <div className={`center-heading programs-heading ${styles.heading}`}>
          <span className="eyebrow">{educationLabel}</span>
          <h1 id="education-title">Predškolski program „Godine uzleta“<span className="accent-dot">.</span></h1>
          <p className="programs-intro-lead">Vaspitno-obrazovni rad – učimo kroz igru i istraživanje</p>
        </div>
        <div className={`programs-intro ${styles.copy}`}>
          <p>Vaspitno-obrazovni rad u našem vrtiću zasniva se na koncepciji Osnova programa „Godine uzleta“. Prateći interesovanja, potrebe i razvojne mogućnosti dece, kroz projektni pristup, igru i neposredno iskustvo podstičemo istraživanje, kreativnost, samostalnost i samopouzdanje.</p>
          <p>U saradnji sa porodicom i lokalnom zajednicom stvaramo podsticajno okruženje u kojem deca sa radošću uče, savladavaju izazove i razvijaju kompetencije značajne za polazak u školu i celoživotno učenje.</p>
          <p className="programs-resource"><strong>Saznajte više o Osnovama programa „Godine uzleta“.</strong><a className="text-link" href="https://www.unicef.org/serbia/godine-uzleta" target="_blank" rel="noopener noreferrer">UNICEF – Godine uzleta<Icon name="arrow" /><span className="sr-only"> (otvara se u novoj kartici)</span></a></p>
        </div>
      </div>
    </section>
  </InnerPage>;
}
