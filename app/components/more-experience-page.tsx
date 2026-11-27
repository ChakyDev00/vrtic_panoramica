import { InnerPage, PageIntro, Underline } from "./inner-page";
import { ContentSection, Faq, InfoCards, RelatedLink } from "./content-sections";
import type { moreExperiencePages } from "../data/more-experiences";

export function MoreExperiencePage({ experience }: { experience: typeof moreExperiencePages[number] }) {
  return <InnerPage page={experience.page}>
    <PageIntro label={experience.label} eyebrow="Više od vrtića" title={<>{experience.title[0]}<br /><Underline>{experience.title[1]}</Underline></>}>{experience.introduction}</PageIntro>
    <ContentSection id="upoznajte-prostor" eyebrow={experience.label} title={experience.heading} sage image={{ src: experience.image, alt: experience.imageAlt }}>
      {experience.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <RelatedLink href="/kontakt/">Saznajte više od našeg tima</RelatedLink>
    </ContentSection>
    <ContentSection id="aktivnosti-i-dogovor" eyebrow="Mali trenuci, velika iskustva" title={experience.activityTitle}>
      <p>Primeri koji prikazuju naš pristup temi. Aktivnosti prilagodjavamo grupi, interesovanjima dece i dogovoru sa porodicom.</p>
      <InfoCards items={experience.activities} />
    </ContentSection>
    <ContentSection id="pitanja-roditelja" eyebrow="Da se bolje upoznamo" title="Pitanja koja roditelji postavljaju" sage>
      <Faq items={experience.questions} />
      <RelatedLink href="/kontakt/">Imate još neko pitanje?</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
