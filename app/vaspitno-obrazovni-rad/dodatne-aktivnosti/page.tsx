import follow from "../../components/scroll-follow.module.css";
import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, Faq, RelatedLink } from "../../components/content-sections";
import { regularActivities, electiveActivities, otherActivities, type AdditionalActivity } from "../../data/additional-activities";
import shared from "../../components/inner-page.module.css";
import { educationLabel } from "../../components/site-pages";
import styles from "./activities.module.css";

export const metadata: Metadata = {
  title: "Dodatne aktivnosti | Vrtić Panoramica",
  description: "Redovne aktivnosti: engleski po CLIL metodi, ritmika, muzika, gimnastika i emocionalni razvoj. Dodatne aktivnosti: Veseli prstići, Sportić i folklor.",
};

function ActivityGroup({ id, title, eyebrow, description, activities }: { id: string; title: string; eyebrow: string; description: string; activities: AdditionalActivity[] }) {
  return <section id={id} aria-labelledby={`${id}-title`}>
    <header className={styles.groupHeader}>
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={`${id}-title`}>{title}<span className="accent-dot">.</span></h2>
        <p>{description}</p>
      </div>
    </header>
    {activities.map((activity, index) => <ContentSection key={activity.id} id={activity.id} eyebrow={activity.eyebrow} title={activity.title} headingLevel={3} sage={index % 2 === 0} image={activity.image}>
      {activity.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {activity.highlights && <ul style={{ listStyleType: "disc" }}>{activity.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
      {activity.link && <RelatedLink href={activity.link.href}>{activity.link.label}</RelatedLink>}
    </ContentSection>)}
  </section>;
}

export default function AdditionalActivitiesPage() {
  return <InnerPage page="activities">
    <PageIntro label="Dodatne aktivnosti" parent={{ label: educationLabel, href: "/#programi" }} eyebrow={educationLabel} title={<>Mala interesovanja.<br /><Underline>Veliki svet otkrića</Underline></>}>
      Uz svakodnevnu igru sa vaspitačima, decu očekuju jezičke, muzičke, sportske i kreativne radionice. Upoznajte naše redovne aktivnosti i dodatne, izborne programe, kroz koje deca razvijaju interesovanja, samopouzdanje i nove veštine.
    </PageIntro>
    <ActivityGroup id="redovne-aktivnosti" title="Redovne aktivnosti" eyebrow="Igra, učenje i razvoj" description="Radionice engleskog po CLIL metodi, ritmika, muzičke radionice, korektivna gimnastika i radionice za podsticanje emocionalnog razvoja." activities={regularActivities} />
    <ActivityGroup id="dodatne-izborne-aktivnosti" title="Dodatne aktivnosti" eyebrow="Izborni programi i aktivnosti" description="Likovna radionica „Veseli prstići”, Sportić i folklor pružaju još prilika da deca istraže ono što vole." activities={electiveActivities} />
    <ActivityGroup id="druzenja-i-istrazivanje" title="Druženja i istraživanje" eyebrow="Još iskustava za male radoznalce" description="Noćenja, izleti, kulturne posete i druga iskustva obogaćuju svakodnevni život u vrtiću." activities={otherActivities} />
    <section id="dogovor-sa-porodicom" className={`${shared.section} ${shared.sage}`} aria-labelledby="dogovor-sa-porodicom-title">
      <div className={`container ${styles.practicalLayout}`}>
        <div className={`${styles.practicalIntro} ${follow.lead}`}>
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
      </div>
      <div className={`container ${styles.practicalLinks}`}>
          <RelatedLink href="/zivot-u-vrticu/aktuelnosti/">Pratite aktuelnosti iz vrtića</RelatedLink>
          <RelatedLink href="/kontakt/">Pitajte nas o aktivnostima</RelatedLink>
      </div>
    </section>
  </InnerPage>;
}
