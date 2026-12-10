import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, InfoCards, RelatedLink } from "../../components/content-sections";
import { educationLabel } from "../../components/site-pages";
import { siteRoutes } from "../../../lib/site-routes";
import { HumanitarianSectionRedirect } from "./humanitarian-section-redirect";

export const metadata: Metadata = {
  title: "Priredbe i događaji | Vrtić Panoramica",
  description: "Priredbe i događaji u Panoramici: dečje ideje, zajedničko stvaranje i radosni susreti sa porodicama.",
};

export default function ProjectsPage() {
  return <InnerPage page="projects">
    <HumanitarianSectionRedirect />
    <PageIntro label="Priredbe i događaji" parent={{ label: educationLabel, href: siteRoutes.education }} eyebrow={educationLabel} title={<>Mnogo malih ideja.<br /><Underline>Jedna velika radost</Underline></>}>Kada se udruže dečja radoznalost, podrška odraslih i dobra ideja, nastaju prilike za istraživanje, stvaranje i povezivanje.</PageIntro>
    <ContentSection id="priredbe-i-manifestacije" eyebrow="Trenuci koje delimo" title="Priredbe i manifestacije" sage image={{ src: "/images/gallery-demo/celebration.webp", alt: "Baloni i ukrasi za proslavu" }}>
      <p>Pesma, pokret, crtež i priča mogu da postanu način da deca podele ono što istražuju. Priredbe i zajednička okupljanja zamišljamo kao priliku za radost, izražavanje i pripadanje grupi.</p>
      <p>Važan nam je proces: ideje koje deca donose, zajednička priprema i mogućnost da svako učestvuje na svoj način.</p>
      <InfoCards items={[
        { icon: "chat", title: "Naša mala scena", text: "Igra uloga, priča ili pesma koju grupa bira može da poveže dečje ideje u zajedničko stvaranje." },
        { icon: "team", title: "Susreti sa porodicama", text: "Okupljanja su prilika da podelimo doživljaje i približimo porodicama ono što deca stvaraju u vrtiću." },
      ]} />
      <RelatedLink href="/zivot-u-vrticu/jedan-dan-u-panoramici/#proslave">Kako obeležavamo posebne dane</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
