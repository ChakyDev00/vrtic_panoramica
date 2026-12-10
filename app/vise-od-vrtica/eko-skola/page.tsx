import type { Metadata } from "next";
import Image from "../../components/site-image";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection } from "../../components/content-sections";
import { Icon } from "../../components/icons";
import { ActivityGallery } from "../../components/activity-gallery";
import { getGalleryContent } from "../../../lib/sanity/content";
import styles from "../../components/learning-page.module.css";
import eco from "./eco-school.module.css";

const title = "Eko-škola: male navike za zeleniji svet | Vrtić Panoramica";
const description = "Eko-škola Panoramice: Zelena patrola, briga o prirodi i male svakodnevne navike kroz koje deca razvijaju radoznalost, odgovornost i saradnju.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

export default async function EcoSchoolPage() {
  const { data: gallery } = await getGalleryContent();
  return <InnerPage page="eco">
    <PageIntro label="Naša Eko-škola" parent={{ label: "Više od vrtića" }} eyebrow="Male navike, velika promena" title={<>Mali koraci.<br /><Underline>Za zeleniji svet</Underline></>}>Briga o prirodi počinje radoznalošću i malim dobrim navikama.<br className="desktop-break" /> U Panoramici ih upoznajemo kroz igru, istraživanje i zajedništvo.</PageIntro>

    <section className={styles.overviewSection} aria-labelledby="eco-program-title"><div className="container"><div className={`clil-banner ${styles.overview}`} data-reveal>
      <div className={styles.overviewCopy}><span className="eyebrow">Šta je Eko-škola?</span><h2 id="eco-program-title">Upoznajemo prirodu.<br />Učimo da je čuvamo.</h2><p><span lang="en">Eco-Schools</span> je medjunarodni obrazovni program koji povezuje učenje o održivom razvoju sa svakodnevnim životom. U istraživanje i brigu o okruženju uključuje decu, vaspitače i zajednicu.</p><p>Panoramica je nosilac sertifikata medjunarodne Eko-škole. Kroz igru i iskustvo negujemo radoznalost, pažnju prema prirodi i male navike kojima svako može da doprinese.</p><a className="text-link" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/materials/Sertifikat-o-statusu-PU-Panoramica.pdf`} target="_blank" rel="noopener noreferrer" aria-label="Dokaz o sertifikatu (PDF, otvara se u novoj kartici)">Dokaz o sertifikatu<Icon name="arrow" /></a></div>
      <div className={styles.visualCard}><div className={eco.logoArt}><Image src="/images/eco-schools-logo.png" alt="Eco-Schools, medjunarodni program Eko-škole" width={500} height={500} sizes="(max-width: 850px) 160px, 190px" priority /></div><p>Istražujemo. Povezujemo.<br /><strong>Čuvamo zajedno.</strong></p><div className={styles.topicTags}><span>Priroda</span><span>Voda</span><span>Materijali</span><span>Zajedništvo</span></div></div>
    </div></div></section>

    <ContentSection id="zelena-patrola" eyebrow="Mali čuvari našeg okruženja" title="Zelena patrola" sage image={{ src: "/images/activities/eko-sadnja.webp", alt: "Deca sa odraslom osobom sade biljke u dvorištu vrtića" }}>
      <p>Za brigu o prirodi dovoljan je mali prvi korak. Zelena patrola poziva decu da primete svet oko sebe i otkriju kako mogu da doprinesu njegovom očuvanju. Kroz igru, razgovor i zajedničko istraživanje, svakodnevne situacije postaju prilike za pažljiv odnos prema okruženju.</p>
      <p>Uz podršku vaspitača, mali čuvari prirode mogu da:</p>
      <ul>
        <li>neguju biljke i prate kako se menjaju i rastu;</li>
        <li>čuvaju vodu i zatvore slavinu kada im nije potrebna;</li>
        <li>pažljivo koriste papir i materijalima pronadju novu namenu;</li>
        <li>brinu o urednosti prostora za igru i poštuju biljni i životinjski svet.</li>
      </ul>
      <p>Svako dete učestvuje u skladu sa svojim uzrastom, interesovanjima i mogućnostima. Zajedno primećujemo male promene i radujemo se onome što smo sačuvali, odnegovali ili ponovo upotrebili.</p>
    </ContentSection>

    <ContentSection id="benefiti" eyebrow="Učimo da brinemo, rastemo zajedno" title="Dok čuvamo prirodu, rastemo i mi">
      <p>Susret sa prirodom otvara prostor za pitanja, istraživanje i nova otkrića. Dok posmatraju list, prate rast biljke ili traže novu namenu za kutiju, deca povezuju ono što vide sa sopstvenim iskustvom i razvijaju radoznalost i maštu.</p>
      <p>Briga o okruženju pruža priliku da vežbamo strpljenje, odgovornost i saradnju. Dogovaramo se, delimo male zadatke, slušamo ideje drugara i otkrivamo da naš postupak može da doprinese nečemu zajedničkom. Te navike rastu postepeno, kroz ponavljanje i podršku odraslih.</p>
      <p>Ono što započnemo u vrtiću može da se nastavi i kod kuće: u porodičnoj šetnji, negovanju biljke ili razgovoru o tome kako čuvamo vodu. Kada dete podeli svoje otkriće, briga o prirodi postaje prilika za povezivanje cele porodice.</p>
    </ContentSection>

    <ActivityGallery title="Eko-aktivnosti u slikama" description="Sadnja, istraživanje prirode i male navike za zeleniji svet. Zavirite u primere aktivnosti koje približavaju brigu o okruženju." photos={gallery.photos.filter(photo => photo.activityIds?.includes("eko-skola"))} />

  </InnerPage>;
}
