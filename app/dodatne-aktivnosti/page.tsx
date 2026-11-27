import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { ContentSection, Faq, RelatedLink } from "../components/content-sections";
import { additionalActivities } from "../data/additional-activities";
import shared from "../components/inner-page.module.css";
import styles from "./activities.module.css";

export const metadata: Metadata = {
  title: "Dodatne aktivnosti | Vrtić Panoramica",
  description: "Noćenja, izleti, Montessori, ritmika, muzika, engleski, gimnastika, likovne radionice, ples, Sportić i ekološke aktivnosti na jednom mestu.",
};

export default function AdditionalActivitiesPage() {
  return <InnerPage page="activities">
    <PageIntro label="Dodatne aktivnosti" eyebrow="Više od vrtića" title={<>Mala interesovanja.<br /><Underline>Veliki svet otkrića</Underline></>}>
      Uz svakodnevnu igru sa vaspitačima, decu očekuju muzičke, likovne, jezičke, sportske i istraživačke aktivnosti, druženja i mala putovanja. Na jednom mestu upoznajte sve načine na koje obogaćujemo detinjstvo.
    </PageIntro>
    {additionalActivities.map((activity, index) => <ContentSection key={activity.id} id={activity.id} eyebrow={activity.eyebrow} title={activity.title} sage={index % 2 === 0} image={activity.image}>
      {activity.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <ul style={{ listStyleType: "disc" }}>{activity.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
      {activity.link && <RelatedLink href={activity.link.href}>{activity.link.label}</RelatedLink>}
    </ContentSection>)}
    <section id="dogovor-sa-porodicom" className={`${shared.section} ${shared.sage}`} aria-labelledby="dogovor-sa-porodicom-title">
      <div className={`container ${styles.practicalLayout}`}>
        <div className={styles.practicalIntro}>
          <span className="eyebrow">Da zajedno budemo spremni</span>
          <h2 id="dogovor-sa-porodicom-title">Dobro je da znate<span className="accent-dot">.</span></h2>
          <p>Dodatne programe realizujemo sa vaspitačima i stručnim saradnicima iz odgovarajućih oblasti. Izborne aktivnosti organizuju se prema interesovanju porodica i mogućnostima grupe.</p>
        </div>
        <div className={styles.questions}>
          <Faq items={[
            { question: "Kako da saznamo koje aktivnosti su dostupne našoj grupi?", answer: "Obratite se vaspitaču ili našem timu. Predstavićemo vam aktuelne programe, uzrast za koji su namenjeni, raspored i uslove učešća." },
            { question: "Kako se pripremamo za noćenje, izlet ili posetu?", answer: "Pre svake dogovorene aktivnosti dobijate konkretan plan, informacije o organizaciji i spisak potrebnih stvari. Razgovaramo o navikama deteta, spremnosti i pitanjima porodice." },
            { question: "Gde pratimo najave i nove termine?", answer: "Najave pratite u aktuelnostima iz vrtića i kroz dogovor sa vaspitačem. Termine, satnicu i eventualne troškove proverite direktno sa našim timom." },
          ]} />
        </div>
        <div className={styles.practicalLinks}>
          <RelatedLink href="/novosti/">Pratite aktuelnosti iz vrtića</RelatedLink>
          <RelatedLink href="/kontakt/">Pitajte nas o aktivnostima</RelatedLink>
        </div>
      </div>
    </section>
  </InnerPage>;
}
