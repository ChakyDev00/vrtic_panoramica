import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, RelatedLink } from "../../components/content-sections";
import { EnrollmentForm } from "./enrollment-form";
import styles from "../../components/content-sections.module.css";

export const metadata: Metadata = { title: "Upis | Vrtić Panoramica", description: "Informacije o upisu, proceduri, dokumentaciji, ceni i subvencijama. Poseta vrtiću i prvi koraci ka upisu." };

export default function EnrollmentPage() {
  return <InnerPage page="enrollment">
    <PageIntro parent={{ label: "Kutak za roditelje", href: "/kutak-za-roditelje/" }} label="Upis" eyebrow="Početak jedne zajedničke priče" title={<>Upoznajmo se.<br /><Underline>Za prve korake zajedno</Underline></>}>Od prvog pitanja do dogovora o polasku, tu smo da razgovaramo o vašem detetu i onome što je važno vašoj porodici.</PageIntro>
    <ContentSection id="informacije-o-upisu" eyebrow="Svaka porodica ima svoja pitanja" title="Informacije o upisu" sage>
      <p>Prvi razgovor je prilika da upoznate Panoramicu i Panoramica Junior, naš pristup i svakodnevicu. Zajedno razmatramo uzrast, potrebe porodice i mogućnost uključivanja u odgovarajuću grupu.</p>
      <p>Upis zavisi od aktuelne organizacije i raspoloživih mesta. Za informacije o rokovima i dostupnim grupama obratite se našem timu.</p>
      <RelatedLink href="/o-vrticu/objekti-i-prostor/">Upoznajte objekte i prostor</RelatedLink>
    </ContentSection>
    <ContentSection id="uslovi-i-procedura" eyebrow="Od upoznavanja do prvog dana" title="Uslovi i procedura upisa">
      <ol className={styles.steps}>
        <li><h3>Prvi kontakt</h3><p>Razgovaramo o uzrastu i željenom početku boravka. Vrtić potvrdjuje odgovarajuću grupu i raspoloživost mesta.</p></li>
        <li><h3>Upoznavanje i poseta</h3><p>Dogovaraju se obilazak, razgovor i odgovori na pitanja o radu, ishrani, timu i organizaciji dana. Prilikom obilaska vrtića obavezni su dolazak deteta i upoznavanje sa njim.</p></li>
        <li><h3>Potvrda uslova i dokumentacije</h3><p>Dobijate aktuelne informacije o ceni, potrebnim dokumentima i daljim koracima. Sam upit ne predstavlja potvrdjen upis.</p></li>
        <li><h3>Dogovor o polasku</h3><p>Po završetku dogovorene procedure planiraju se prvi dolasci i upoznavanje sa vaspitačima.</p></li>
      </ol>
      <RelatedLink href="/kutak-za-roditelje/#adaptacija-deteta">Saznajte više o adaptaciji</RelatedLink>
    </ContentSection>
    <ContentSection id="potrebna-dokumentacija" eyebrow="Priprema bez nagadjanja" title="Potrebna dokumentacija" sage>
      <p>Pre pripreme dokumentacije zatražite od vrtića važeću listu za svoju situaciju i uzrast deteta.</p>
      <ul><li>Proverite koja dokumenta se dostavljaju i u kom obliku.</li><li>Dogovorite rok i način dostavljanja sa odgovornom osobom.</li><li>Ako razmatrate subvenciju, posebno proverite dokumentaciju i korake za taj postupak.</li></ul>
      <p>Dokumentaciju dostavljate u dogovoru sa vrtićem. Nemojte unositi osetljive podatke o detetu u obrasce.</p>
      <RelatedLink href="/kontakt/#kontakt-forma">Zatražite aktuelan spisak</RelatedLink>
    </ContentSection>
    <ContentSection id="cena-i-subvencije" eyebrow="Jasne informacije pre odluke" title="Cena boravka i subvencije">
      <p>Cena boravka i detalji o tome šta je uključeno dobijaju se direktno od vrtića.</p>
      <p>Za subvencije je potrebno proveriti važeće uslove i postupak kod nadležnog organa. Informacije o potrebnim koracima možete dobiti u razgovoru sa našim timom.</p>
      <p>U prvom razgovoru možete zatražiti informacije o troškovima, načinu plaćanja i tome gde se proverava aktuelan postupak za subvenciju.</p>
      <RelatedLink href="/kontakt/">Pitajte nas o aktuelnim uslovima</RelatedLink>
    </ContentSection>
    <ContentSection id="zakazivanje-posete" eyebrow="Zavirite u naš mali svet" title="Zakazivanje posete vrtiću" sage>
      <p>Izaberite objekat i željeni datum posete. Termin obilaska dogovaramo sa vama u direktnom razgovoru.</p>
      <EnrollmentForm mode="visit" />
    </ContentSection>
    <ContentSection id="online-prijava" eyebrow="Prvi korak ka razgovoru" title="Online prijava za upis">
      <p>Prvi korak je upoznavanje. Podelite sa nama osnovne informacije o uzrastu deteta i svojim pitanjima.</p>
      <EnrollmentForm mode="enrollment" />
    </ContentSection>
  </InnerPage>;
}
