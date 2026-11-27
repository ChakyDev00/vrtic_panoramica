import type { Metadata } from "next";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { ContentSection, Faq, InfoCards, RelatedLink } from "../components/content-sections";
import { SaltRoomGallery } from "./salt-room-gallery";
import shared from "../components/inner-page.module.css";
import styles from "./salt-room.module.css";

export const metadata: Metadata = {
  title: "Slana soba | Vrtić Panoramica",
  description: "Slana soba u vrtiću Panoramica: prostor sa zidovima od kamene soli, igra i druženje uz vaspitača, fotografije i informacije za roditelje.",
};

export default function SaltRoomPage() {
  return <InnerPage page="salt">
    <PageIntro label="Slana soba" eyebrow="Više od vrtića" title={<>Naša slana soba.<br /><Underline>Poseban svet za igru</Underline></>}>
      Mesto za male istraživače, zajedničku igru i drugačije doživljaje. Upoznajte slanu sobu u vrtiću Panoramica.
    </PageIntro>

    <section id="upoznajte-prostor" className={`${shared.section} ${shared.sage}`} aria-labelledby="salt-intro-title">
      <div className={`container ${styles.introGrid}`}>
        <figure className={styles.roomPhoto}>
          <Image src="/images/salt-room/room-5.webp" alt="Slana soba Panoramice sa zidovima od soli, osvetljenim dečjim motivima, malim stolicama i igračkama" width={1400} height={1498} sizes="(max-width: 750px) 90vw, 45vw" loading="eager" />
          <figcaption>Naš mali svet od soli, svetla i igre.</figcaption>
        </figure>
        <div className={styles.introCopy}>
          <span className="eyebrow">Pažljivo osmišljen kutak</span>
          <h2 id="salt-intro-title">Slana soba u vrtiću Panoramica<span className="accent-dot">.</span></h2>
          <p>Od samog početka rada, zdravlje i bezbednost dece zauzimaju posebno mesto u našem vrtiću. Iz te brige nastala je i ideja da mališanima ponudimo slanu sobu, prostor koji donosi novo iskustvo u njihov vrtićki dan.</p>
          <p>Naša slana soba otvorena je 5. februara 2024. godine. U njoj deca provode vreme sa svojom grupom i vaspitačem, uz igru, druženje i prethodnu saglasnost roditelja.</p>
          <RelatedLink href="/kontakt/">Razgovarajte sa našim timom</RelatedLink>
        </div>
      </div>
    </section>

    <ContentSection id="ambijent" eyebrow="So, svetlo i dečja mašta" title="Ambijent prilagodjen deci" image={{ src: "/images/salt-room/room-4.webp", alt: "Kofica, lopatice i kalupi za igru na slanoj podlozi" }}>
      <p>Slana soba je posebno opremljena prostorija za boravak u slanom ambijentu. Zidovi su obloženi kamenom solju, a halogenerator stvara i raspršuje suvi slani aerosol. Ovakav način korišćenja soli poznat je kao haloterapija.</p>
      <p>U našoj sobi pažnja je posvećena i tome kako se dete oseća u prostoru. Prijatno osvetljenje, dečji motivi na zidovima i male stolice čine okruženje bliskim i zanimljivim mališanima.</p>
      <p>So koja prekriva pod, zajedno sa prilagodjenim igračkama, poziva na istraživanje. Kofice, lopatice i kalupi postaju deo igre u kojoj deca stvaraju, razgovaraju i dele mala otkrića.</p>
    </ContentSection>

    <ContentSection id="aktivnosti-i-dogovor" eyebrow="Mali trenuci, velika iskustva" title="Igra, istraživanje i druženje" sage>
      <p>Želimo da vreme provedeno u slanoj sobi bude prijatno i ispunjeno sadržajima bliskim deci. Poznate igračke i prisustvo vaspitača pomažu mališanima da upoznaju novi ambijent svojim tempom.</p>
      <InfoCards items={[
        { icon: "heart", title: "Istraživanje kroz igru", text: "Presipanje, punjenje kofica i pravljenje oblika daju deci priliku da upoznaju teksturu soli i isprobaju sopstvene ideje." },
        { icon: "team", title: "Zajednički mali svet", text: "Deca se igraju u društvu svoje grupe, dele igračke, dogovaraju se i otkrivaju šta sve mogu da naprave zajedno." },
        { icon: "chat", title: "Vreme za priče i razgovor", text: "Mirnija igra i razgovor sa vaspitačem dopunjuju boravak, uz pažnju posvećenu interesovanjima i ritmu svakog deteta." },
      ]} />
    </ContentSection>

    <ContentSection id="boravak-dece" eyebrow="U dogovoru sa porodicom" title="Kako organizujemo boravak" image={{ src: "/images/salt-room/room-3.webp", alt: "Deca se zajedno igraju kamionima, kanticama i lopaticama u slanoj sobi" }}>
      <p>Boravak se organizuje po unapred planiranom rasporedu, u pratnji vaspitača. Trajanje i način uključivanja prilagodjavaju se uzrastu dece i organizaciji grupe.</p>
      <p>Za uključivanje deteta potrebna je potpisana saglasnost roditelja. Pre početka roditelji dobijaju informacije o načinu korišćenja prostora i dogovorima koji prate boravak njihove grupe.</p>
      <p>O aktuelnom rasporedu, trajanju i svim pitanjima važnim za vaše dete razgovarajte sa našim timom. Pitanja o zdravstvenom stanju deteta i podobnosti za boravak razmotrite sa njegovim pedijatrom.</p>
      <RelatedLink href="/kontakt/#kontakt-forma">Pitajte nas o boravku u slanoj sobi</RelatedLink>
    </ContentSection>

    <SaltRoomGallery />

    <ContentSection id="pitanja-roditelja" eyebrow="Da se bolje upoznamo" title="Pitanja koja roditelji postavljaju" sage>
      <Faq items={[
        { question: "Šta se nalazi u našoj slanoj sobi?", answer: "Prostor ima zidove obložene kamenom solju, slanu podlogu, halogenerator i osvetljenje sa dečjim motivima. Male stolice, kofice, lopatice i druge igračke prilagodjene su dečjoj igri u ovom ambijentu." },
        { question: "Da li je potrebna saglasnost roditelja?", answer: "Da. Za boravak deteta u slanoj sobi potrebna je potpisana saglasnost roditelja. Naš tim će vam objasniti način uključivanja i odgovoriti na pitanja pre prvog boravka." },
        { question: "Ko je sa decom tokom boravka?", answer: "Deca borave sa svojom grupom, u pratnji vaspitača. Prisustvo poznate osobe i dogovori grupe deo su organizacije boravka." },
        { question: "Koliko traje boravak i koliko često se organizuje?", answer: "Trajanje, učestalost i raspored zavise od uzrasta i organizacije grupe. Aktuelne informacije dobićete od vaspitača i tima vrtića pre uključivanja deteta." },
      ]} />
      <RelatedLink href="/kontakt/">Imate još neko pitanje?</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
