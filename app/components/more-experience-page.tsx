import { InnerPage, PageIntro, Underline } from "./inner-page";
import { ContentSection, Faq, InfoCards, RelatedLink } from "./content-sections";
import type { moreExperiencePages } from "../data/more-experiences";
import { MoreExperienceGallery } from "./more-experience-gallery";
import styles from "./more-experience-page.module.css";

export function MoreExperiencePage({ experience }: { experience: typeof moreExperiencePages[number] }) {
  return <InnerPage page={experience.page}>
    <PageIntro parent={{ label: "Više od vrtića" }} label={experience.label} eyebrow="Više od vrtića" title={<span className={styles.title}>{experience.title[0]}<br /><Underline>{experience.title[1]}</Underline></span>}>{experience.introduction}</PageIntro>
    <ContentSection id="upoznajte-prostor" eyebrow={experience.label} title={experience.heading} sage image={{ src: experience.image, alt: experience.imageAlt }}>
      {experience.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p><strong>{experience.closing}</strong></p>
      <RelatedLink href="/kontakt/">Saznajte više od našeg tima</RelatedLink>
    </ContentSection>
    <ContentSection id="aktivnosti-i-dogovor" eyebrow="Mali trenuci, velika iskustva" title={experience.activityTitle}>
      <p>{experience.activityIntroduction}</p>
      <InfoCards items={experience.activities} />
    </ContentSection>
    <MoreExperienceGallery photos={experience.photos} />
    <ContentSection id="pitanja-roditelja" eyebrow="Da se bolje upoznamo" title="Pitanja koja roditelji postavljaju" sage>
      <Faq items={experience.questions} />
      <RelatedLink href="/kontakt/">Imate još neko pitanje?</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
