import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, InfoCards, RelatedLink } from "../../components/content-sections";
import Image from "../../components/site-image";
import { educationLabel } from "../../components/site-pages";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projekti i dogadjaji | Vrtić Panoramica",
  description: "Priredbe, zajednički dogadjaji i humanitarni rad Panoramice: SOS Dečija sela Srbija, Čep za hendikep i fondacija Budi human.",
};

export default function ProjectsPage() {
  return <InnerPage page="projects">
    <PageIntro label="Projekti i dogadjaji" parent={{ label: educationLabel, href: "/#programi" }} eyebrow={educationLabel} title={<>Mnogo malih ideja.<br /><Underline>Jedna velika radost</Underline></>}>Kada se udruže dečja radoznalost, podrška odraslih i dobra ideja, nastaju prilike za stvaranje, povezivanje i brigu o drugima.</PageIntro>
    <ContentSection id="priredbe-i-manifestacije" eyebrow="Trenuci koje delimo" title="Priredbe i manifestacije" sage image={{ src: "/images/gallery-demo/celebration.webp", alt: "Baloni i ukrasi za proslavu" }}>
      <p>Pesma, pokret, crtež i priča mogu da postanu način da deca podele ono što istražuju. Priredbe i zajednička okupljanja zamišljamo kao priliku za radost, izražavanje i pripadanje grupi.</p>
      <p>Važan nam je proces: ideje koje deca donose, zajednička priprema i mogućnost da svako učestvuje na svoj način.</p>
      <InfoCards items={[
        { icon: "chat", title: "Naša mala scena", text: "Igra uloga, priča ili pesma koju grupa bira može da poveže dečje ideje u zajedničko stvaranje." },
        { icon: "team", title: "Susreti sa porodicama", text: "Okupljanja su prilika da podelimo doživljaje i približimo porodicama ono što deca stvaraju u vrtiću." },
      ]} />
      <RelatedLink href="/zivot-u-vrticu/jedan-dan-u-panoramici/#proslave">Kako obeležavamo posebne dane</RelatedLink>
    </ContentSection>
    <ContentSection id="humanitarne-akcije" eyebrow="Pažnja koja se širi" title="Humanitarne akcije" stickyLead>
      <p>Kroz zajedničke humanitarne akcije učimo da pažnja i mali doprinos mogu mnogo da znače drugome. Deca i porodice povezuju se oko pomoći vršnjacima i ljudima kojima je podrška potrebna.</p>
      <div className={styles.charities}>
        <article className={styles.charity}>
          <Image className={styles.logo} src="/images/activities/sos-decija-sela.webp" alt="SOS Dečija sela Srbija" width={709} height={295} sizes="120px" />
          <div><h3>SOS Dečija sela Srbija</h3><p>Panoramica saradjuje sa fondacijom kroz pripremu i održavanje humanitarnih bazara. Deca tako pomažu svojim vršnjacima, a podrška je usmerena na brigu o deci bez roditeljskog staranja i osnaživanje porodica.</p></div>
        </article>
        <article className={styles.charity}>
          <Image className={styles.logo} src="/images/activities/cep-za-hendikep.webp" alt="Čep za hendikep" width={300} height={116} sizes="120px" />
          <div><h3>Čep za hendikep</h3><p>Pridružili smo se prikupljanju plastičnih čepova. Porodice mogu da donesu čepove od napitaka, balona za vodu, ambalaže za higijenu i drugih plastičnih pakovanja. Sakupljene čepove prosledjujemo u centralni magacin akcije, za podršku osobama sa invaliditetom.</p></div>
        </article>
        <article className={styles.charity}>
          <Image className={styles.logo} src="/images/activities/budi-human.webp" alt="Fondacija Budi human" width={142} height={145} sizes="100px" />
          <div><h3>Fondacija „Budi human”</h3><p>Panoramica se pridružila fondaciji koja prikuplja pomoć za pojedince, udruženja i ustanove u Srbiji. Njen rad omogućava da se prati tok akcija i prikupljanje sredstava za one kojima je pomoć potrebna.</p></div>
        </article>
      </div>
      <p>Za učešće u aktuelnoj akciji i informacije o tome šta se prikuplja, obratite se našem timu.</p>
      <RelatedLink href="/zivot-u-vrticu/aktuelnosti/">Najave i priče iz vrtića</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
