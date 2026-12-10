import type { Metadata } from "next";
import { Fragment } from "react";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import { regularActivities, electiveActivities, otherActivities, type AdditionalActivity } from "../../data/additional-activities";
import { educationLabel } from "../../components/site-pages";
import { siteRoutes } from "../../../lib/site-routes";
import styles from "./activities.module.css";

export const metadata: Metadata = {
  title: "Aktivnosti | Vrtić Panoramica",
  description: "Redovne i dodatne aktivnosti vrtića Panoramica: CLIL, muzika, sport, kreativne radionice, Hor Panoramica i vikend kampovi za decu.",
};

function ActivitySections({ activities, headingLevel = 3 }: { activities: AdditionalActivity[]; headingLevel?: 2 | 3 }) {
  const Subheading = headingLevel === 2 ? "h3" : "h4";
  return activities.map((activity, index) => <ContentSection key={activity.id} id={activity.id} eyebrow={activity.eyebrow} title={activity.title} headingLevel={headingLevel} sage={index % 2 === 0} image={activity.image}>
    {activity.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    {activity.highlights && <ul style={{ listStyleType: "disc" }}>{activity.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
    {activity.sections?.map(section => <Fragment key={section.title}>
      <Subheading>{section.title}</Subheading>
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.highlights && <ul style={{ listStyleType: "disc" }}>{section.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
    </Fragment>)}
    {activity.link && <RelatedLink href={activity.link.href}>{activity.link.label}</RelatedLink>}
  </ContentSection>);
}

function ActivityGroup({ id, title, eyebrow, description, activities }: { id: string; title: string; eyebrow: string; description: string; activities: AdditionalActivity[] }) {
  return <section id={id} aria-labelledby={`${id}-title`}>
    <header className={styles.groupHeader}>
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={`${id}-title`}>{title}<span className="accent-dot">.</span></h2>
        <p>{description}</p>
      </div>
    </header>
    <ActivitySections activities={activities} />
  </section>;
}

export default function ActivitiesPage() {
  return <InnerPage page="activities">
    <PageIntro label="Aktivnosti" parent={{ label: educationLabel, href: siteRoutes.education }} eyebrow={educationLabel} title={<>Mala interesovanja<br /><Underline period={false}>Veliki svet otkrića</Underline></>} />
    <ActivityGroup id="redovne-aktivnosti" title="Redovne aktivnosti" eyebrow="Igra, učenje i razvoj" description="Radionice engleskog po CLIL metodi, ritmika, muzičke radionice, korektivna gimnastika i radionice za podsticanje emocionalnog razvoja." activities={regularActivities} />
    <ActivityGroup id="dodatne-izborne-aktivnosti" title="Dodatne aktivnosti" eyebrow="Izborni programi i aktivnosti" description="Likovna radionica, Sportić, Hor Panoramica i vikend kampovi za decu pružaju još prilika da deca istraže ono što vole." activities={electiveActivities} />
    <ActivitySections activities={otherActivities} headingLevel={2} />
  </InnerPage>;
}
