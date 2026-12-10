import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection } from "../../components/content-sections";
import { Icon } from "../../components/icons";
import { groupFacts, groups } from "../../data/groups";
import styles from "./groups.module.css";

const title = "Grupe | Vrtić Panoramica";
const description = "Upoznajte svih šest grupa Panoramice, od jaslenog uzrasta do predškolskog programa: uzrast, način rada, razvoj kroz igru, ishrana i vreme boravka.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "sr_RS", type: "website" },
};

export default function GroupsPage() {
  return <InnerPage page="groups">
    <PageIntro
      parent={{ label: "O vrtiću" }}
      label="Grupe"
      eyebrow="Zajedno rastemo, korak po korak"
      title={<>Naše grupe.<br /><Underline>Za svaki mali korak</Underline></>}
    >Od prvih istraživanja do pripreme za školu, igru i aktivnosti prilagodjavamo uzrastu, interesovanjima i ritmu razvoja deteta.</PageIntro>

    {groups.map((group, index) => <ContentSection
      key={group.id}
      id={group.id}
      eyebrow={`Uzrast ${group.age}`}
      title={group.title}
      image={{ src: group.image, alt: group.imageAlt }}
      sage={index % 2 === 0}
    >
      {group.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <dl className={styles.facts} aria-label={`Podaci: ${group.title}`}>
        {groupFacts.map(fact => <div key={fact.label}>
          <dt><Icon name={fact.icon} />{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>)}
      </dl>
    </ContentSection>)}
  </InnerPage>;
}
