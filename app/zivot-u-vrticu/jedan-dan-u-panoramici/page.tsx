import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, InfoCards, RelatedLink } from "../../components/content-sections";
import styles from "../../components/content-sections.module.css";
import { siteRoutes } from "../../../lib/site-routes";

export const metadata: Metadata = { title: "Jedan dan u Panoramici | Vrtić Panoramica", description: "Ritam dana, boravak na otvorenom, igra, druženje, stvaralaštvo i proslave u Panoramici." };

export default function DayPage() {
  return <InnerPage page="day">
    <PageIntro parent={{ label: "Život u vrtiću" }} label="Jedan dan u Panoramici" eyebrow="Život u vrtiću" title={<>Običan dan.<br /><Underline>Bezbroj malih otkrića</Underline></>}>Ima vremena za igru, za pitanja, za drugare i predah. Svakodnevica u kojoj svaki mali trenutak ima svoje mesto.</PageIntro>
    <ContentSection id="ritam-dana" eyebrow="Poznati koraci, nova iskustva" title="Ritam dana" sage stickyLead>
      <p>Predvidljiv sled aktivnosti može da pomogne detetu da se oseća sigurnije. U ovom primeru smenjuju se zajednički trenuci i slobodan izbor, pokret i odmor. Satnica nije prikazana jer aktuelni raspored zavisi od grupe.</p>
      <ol className={styles.steps}>
        <li><h3>Dolazak i dobrodošlica</h3><p>Susret sa vaspitačem, razmena sa roditeljem i vreme da dete pronadje svoj prvi kutak za igru.</p></li>
        <li><h3>Istraživanje i zajednička igra</h3><p>Razgovori, mali projekti, stvaranje i aktivnosti koje prate interesovanja dece.</p></li>
        <li><h3>Obroci, pokret i predah</h3><p>Zajednički sto i prilike za samostalnost, boravak napolju kada uslovi to dozvoljavaju i vreme za odmor.</p></li>
        <li><h3>Popodnevno druženje i odlazak</h3><p>Mirnija igra, dovršavanje malih ideja i razmena utisaka pri ponovnom susretu sa porodicom.</p></li>
      </ol>
      <RelatedLink href="/zivot-u-vrticu/ishrana/#nedeljni-jelovnik">Zavirite i u primer jelovnika</RelatedLink>
    </ContentSection>
    <ContentSection id="boravak-na-otvorenom" eyebrow="Svet je veći od sobe za igru" title="Boravak na otvorenom" image={{ src: "/images/gallery-demo/nature-discovery.webp", alt: "Dete posmatra biljke u prirodi" }}>
      <p>Napolju nastaju drugačija pitanja: kako se menja list, kuda ide senka i šta sve možemo da čujemo kada zastanemo? Priroda je podsticaj za pokret, istraživanje i zajedničke doživljaje.</p>
      <p>Mesta boravka na otvorenom, ritam izlazaka i organizaciju šetnji prilagodjavamo uzrastu i uslovima.</p>
      <RelatedLink href="/vise-od-vrtica/eko-skola/">Kako učimo da brinemo o prirodi</RelatedLink>
    </ContentSection>
    <ContentSection id="igra-druzenje-i-stvaralastvo" eyebrow="Važan dečji posao" title="Igra, druženje i stvaralaštvo" sage>
      <InfoCards items={[
        { icon: "chat", title: "Priče koje smišljamo zajedno", text: "Kroz razgovor, lutke i igre uloga deca isprobavaju ideje, dogovaraju se i pronalaze načine da se izraze." },
        { icon: "heart", title: "Mesto za maštu", text: "Boje, papir, zvukovi i različiti materijali postaju poziv na stvaranje. Vredan je i pokušaj i put do sopstvene ideje." },
        { icon: "team", title: "Učimo jedni od drugih", text: "Gradimo, delimo materijale, tražimo rešenja i polako otkrivamo kako izgleda biti deo grupe." },
      ]} />
      <RelatedLink href={siteRoutes.education}>Upoznajte vaspitno-obrazovni rad</RelatedLink>
    </ContentSection>
    <ContentSection id="proslave" eyebrow="Radost koju delimo" title="Proslave rodjendana i praznika" image={{ src: "/images/gallery-demo/celebration.webp", alt: "Baloni i ukrasi za proslavu" }}>
      <p>Rodjendani i praznici mogu da budu prilike za zajedničku igru, stvaranje i male rituale koji pripadaju grupi. U fokusu su druženje i osećaj da svako dete ima svoje mesto.</p>
      <p>Način organizacije, donošenje hrane, fotografisanje i učešće porodice dogovaraju se sa vrtićem.</p>
      <RelatedLink href="/zivot-u-vrticu/aktuelnosti/">Pogledajte aktuelnosti iz vrtića</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
