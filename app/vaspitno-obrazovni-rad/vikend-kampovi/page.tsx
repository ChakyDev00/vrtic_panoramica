import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import { campSections } from "../../data/camps";
import { siteRoutes } from "../../../lib/site-routes";

const title = "Panoramica vikend kampovi | Vrtić Panoramica";
const description = "Panoramica vikend kampovi: male avanture u prirodi kroz koje deca razvijaju samostalnost, grade prijateljstva i stvaraju uspomene.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "sr_RS", type: "website" },
};

export default function WeekendCampsPage() {
  return <InnerPage page="activities">
    <PageIntro
      parent={{ label: "Aktivnosti", href: siteRoutes.activities }}
      label="Vikend kampovi"
      eyebrow="Vikend za igru, druženje i otkrivanje"
      title={<>Panoramica<br /><Underline>vikend kampovi</Underline></>}
    >Igra, priroda i zajedničke avanture kroz koje deca otkrivaju svet, grade samostalnost i stvaraju uspomene.</PageIntro>

    {campSections.map((section, index) => <ContentSection
      key={section.id}
      id={section.id}
      eyebrow={section.eyebrow}
      title={section.title}
      image={section.image}
      sage={index % 2 === 0}
    >
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {index === campSections.length - 1 && <RelatedLink href={siteRoutes.contact}>Pitajte nas o vikend kampovima</RelatedLink>}
    </ContentSection>)}
  </InnerPage>;
}
