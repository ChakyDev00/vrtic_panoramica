import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import Image from "../../components/site-image";
import { siteRoutes } from "../../../lib/site-routes";
import styles from "./charities.module.css";

export const metadata: Metadata = {
  title: "Humanitarne akcije | Vrtić Panoramica",
  description: "Humanitarne akcije Panoramice: podrška organizacijama SOS Dečija sela Srbija, Čep za hendikep, Budi human i NURDOR.",
};

export default function CharitiesPage() {
  return <InnerPage page="charities">
    <PageIntro label="Humanitarne akcije" parent={{ label: "Više od vrtića" }} eyebrow="Više od vrtića" title={<>Mali doprinosi.<br /><Underline>Velika podrška</Underline></>}>Kroz zajedničke humanitarne akcije učimo da pažnja i mali doprinos mogu mnogo da znače drugome. Deca i porodice povezuju se oko pomoći vršnjacima i ljudima kojima je podrška potrebna.</PageIntro>
    <ContentSection id="humanitarne-akcije" eyebrow="Pažnja koja se širi" title="Humanitarne akcije" stickyLead>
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
          <Image className={styles.logo} src="/images/activities/budi-human.webp" alt="Fondacija Budi human" width={142} height={145} sizes="120px" />
          <div><h3>Fondacija „Budi human”</h3><p>Panoramica se pridružila fondaciji koja prikuplja pomoć za pojedince, udruženja i ustanove u Srbiji. Njen rad omogućava da se prati tok akcija i prikupljanje sredstava za one kojima je pomoć potrebna.</p></div>
        </article>
        <article className={styles.charity}>
          <Image className={styles.logo} src="/images/activities/nurdor-logo.png" alt="NURDOR — Nacionalno udruženje roditelja dece obolele od raka" width={1912} height={421} sizes="120px" />
          <div><h3>NURDOR</h3><p>Podržavamo i NURDOR, Nacionalno udruženje roditelja dece obolele od raka. Udruženje pruža praktičnu, emotivnu i materijalnu podršku deci i njihovim porodicama. Zajedno negujemo solidarnost i brigu o onima kojima je pomoć potrebna.</p></div>
        </article>
      </div>
      <p>Za učešće u aktuelnoj akciji i informacije o tome šta se prikuplja, obratite se našem timu.</p>
      <RelatedLink href={siteRoutes.news}>Najave i priče iz vrtića</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
