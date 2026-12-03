import type { Metadata } from "next";
import Image from "../../components/site-image";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { ContentSection, Faq, InfoCards, RelatedLink } from "../../components/content-sections";
import { SaltRoomGallery } from "./salt-room-gallery";
import shared from "../../components/inner-page.module.css";
import styles from "./salt-room.module.css";

export const metadata: Metadata = {
  title: "Slana soba | Vrtić Panoramica",
  description: "Upoznajte slanu sobu vrtića Panoramica: haloterapija, ambijent za igru i opuštanje, boravak uz vaspitača i važne informacije za roditelje.",
};

export default function SaltRoomPage() {
  return <InnerPage page="salt">
    <PageIntro parent={{ label: "Više od vrtića" }} label="Slana soba" eyebrow="Više od vrtića" title={<>Naša slana soba.<br /><Underline>Poseban svet za igru</Underline></>}>
      Mali kutak mira, igre i opuštanja, osmišljen sa posebnom pažnjom prema potrebama naših mališana.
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
          <p>Zdravlje, bezbednost i dobrobit dece predstavljaju osnovne vrednosti kojima se vodimo u svakodnevnom radu vrtića Panoramica. Svesni odgovornosti koju briga o deci nosi, kontinuirano radimo na unapredjenju uslova za njihov zdrav rast i razvoj.</p>
          <p>Od samog osnivanja vrtića, jedna od naših želja bila je da, pored redovnih preventivnih mera i negovanja zdravih životnih navika, mališanima omogućimo i boravak u slanoj sobi. Na veliko zadovoljstvo dece i zaposlenih, ovu ideju realizovali smo <strong><time dateTime="2024-02-05">5. februara 2024. godine</time></strong>.</p>
          <p>Slana soba predstavlja posebno uredjen prostor u kojem deca, kroz igru, opuštanje i boravak u prijatnom ambijentu, imaju priliku da provedu vreme u drugačijem okruženju. Uvodjenjem ovakvih sadržaja nastojimo da obogatimo svakodnevni život naših mališana i dodatno unapredimo kvalitet njihovog boravka u vrtiću.</p>
          <p className={styles.highlight}>Jer briga o deci za nas podrazumeva mnogo više od njihovog čuvanja – ona podrazumeva stvaranje najboljih mogućih uslova za srećno, zdravo i bezbrižno detinjstvo.</p>
          <RelatedLink href="/kontakt/">Razgovarajte sa našim timom</RelatedLink>
        </div>
      </div>
    </section>

    <ContentSection id="haloterapija" eyebrow="Pažnja posvećena dobrobiti" title="Haloterapija u našem vrtiću">
      <p>Vodjeni željom da unapredimo kvalitet boravka dece u našem vrtiću, istraživali smo mogućnosti primene haloterapije, poznate i kao terapija solju, i odlučili da ovaj sadržaj uvedemo u svakodnevni život naših mališana.</p>
      <p>Haloterapija podrazumeva boravak u posebno uredjenom prostoru u kojem se u vazduhu raspršuju fine čestice suve soli.</p>
      <h3>Potencijalne blagodeti boravka u slanoj sobi</h3>
      <p>U vezi sa haloterapijom razmatraju se sledeće moguće blagodeti:</p>
      <ul className={styles.benefitList}>
        <li>Podrška prirodnim procesima čišćenja disajnih puteva.</li>
        <li>Olakšavanje izbacivanja nakupljenog sekreta.</li>
        <li>Ublažavanje pojedinih respiratornih tegoba.</li>
        <li>Podrška nezi kože.</li>
        <li>Opuštanje organizma i doprinos osećaju prijatnosti.</li>
        <li>Pozitivan uticaj na raspoloženje i opšte blagostanje.</li>
      </ul>
      <p className={styles.healthNote}>Dokazi o zdravstvenim efektima haloterapije su ograničeni, pa navedene mogućnosti ne predstavljaju obećanje zdravstvenog ishoda. Kod dece sa zdravstvenim tegobama boravak se organizuje uz preporuku pedijatra.</p>
      <p>Život u velikim gradovima podrazumeva svakodnevnu izloženost različitim spoljašnjim faktorima, poput zagadjenog vazduha, prašine i alergena. Upravo zato nastojimo da našim mališanima omogućimo boravak u prijatnom i pažljivo uredjenom ambijentu, uz nadzor zaposlenih, poštovanje predvidjenih smernica i prethodnu saglasnost roditelja.</p>
      <p className={styles.highlight}>U vrtiću Panoramica verujemo da je ulaganje u dobrobit dece jedno od najvažnijih ulaganja u njihovu budućnost.</p>
    </ContentSection>

    <ContentSection id="ambijent" eyebrow="So, svetlo i dečja mašta" title="Ambijent slane sobe" sage image={{ src: "/images/salt-room/room-4.webp", alt: "Kofica, lopatice i kalupi za igru na slanoj podlozi" }}>
      <p>Slana soba u vrtiću Panoramica predstavlja posebno osmišljen i opremljen prostor, namenjen boravku dece u prijatnom, opuštajućem i podsticajnom ambijentu.</p>
      <p>Zidovi prostorije obloženi su kamenom solju, dok je ključni element haloterapije <strong>halogenerator</strong> – uredjaj koji stvara i raspršuje fine čestice suvog slanog aerosola. Ovaj uredjaj omogućava kontrolisanu koncentraciju i veličinu čestica soli, uz odgovarajuće uslove temperature i vlažnosti vazduha.</p>
      <p>Posebna pažnja posvećena je uredjenju enterijera, kako bi se deca tokom boravka osećala prijatno, sigurno i opušteno. Nežno osvetljenje, zidovi ukrašeni dečjim motivima i pažljivo odabrane igračke stvaraju toplu i podsticajnu atmosferu.</p>
      <p>Pod prekriven solju pruža mališanima mogućnost za različite senzorne aktivnosti, istraživanje, kreativnu igru i učenje kroz neposredno iskustvo.</p>
    </ContentSection>

    <ContentSection id="aktivnosti-i-dogovor" eyebrow="Mali trenuci, velika iskustva" title="Igra, istraživanje i druženje">
      <p>Boravak u slanoj sobi postaje mnogo više od samog halotretmana – predstavlja priliku za druženje, igru, opuštanje i sticanje novih iskustava u nesvakidašnjem okruženju.</p>
      <InfoCards items={[
        { icon: "heart", title: "Istraživanje kroz igru", text: "Presipanje, punjenje kofica i pravljenje oblika daju deci priliku da upoznaju teksturu soli i isprobaju sopstvene ideje." },
        { icon: "team", title: "Zajednički mali svet", text: "Deca se igraju u društvu svoje grupe, dele igračke, dogovaraju se i otkrivaju šta sve mogu da naprave zajedno." },
        { icon: "chat", title: "Vreme za priče i razgovor", text: "Mirnija igra i razgovor sa vaspitačem dopunjuju boravak, uz pažnju posvećenu interesovanjima i ritmu svakog deteta." },
      ]} />
    </ContentSection>

    <ContentSection id="boravak-dece" eyebrow="U dogovoru sa porodicom" title="Boravak dece u slanoj sobi" sage image={{ src: "/images/salt-room/room-3.webp", alt: "Deca se zajedno igraju kamionima, kanticama i lopaticama u slanoj sobi" }}>
      <p>Boravak dece u slanoj sobi organizuje se prema unapred utvrdjenom rasporedu, prilagodjenom uzrastu i potrebama svake vaspitne grupe, uz poštovanje predvidjenih smernica.</p>
      <dl className={styles.stayFacts}>
        <div><dt>Raspored grupe</dt><dd>10 uzastopnih radnih dana</dd></div>
        <div><dt>Trajanje boravka</dt><dd>20–45 minuta, u zavisnosti od uzrasta</dd></div>
      </dl>
      <p>Svaka grupa ima priliku da, u pratnji svog vaspitača, boravi u slanoj sobi. Tokom boravka mališani se igraju, istražuju, druže i opuštaju u prijatnom i posebno uredjenom ambijentu.</p>
      <p>Vaspitači prate njihovo raspoloženje, individualne potrebe i reakcije, vodeći računa o njihovoj bezbednosti i dobrobiti. Posebna pažnja posvećuje se odgovarajućoj hidrataciji dece, uz poštovanje njihovih individualnih potreba.</p>
      <p>Za korišćenje slane sobe neophodna je <strong>prethodna pisana saglasnost roditelja</strong>, koja je sastavni deo dokumentacije prilikom upisa deteta u naš vrtić. Kod dece sa zdravstvenim tegobama potrebna je i preporuka pedijatra.</p>
      <RelatedLink href="/kontakt/#kontakt-forma">Pitajte nas o boravku u slanoj sobi</RelatedLink>
    </ContentSection>

    <SaltRoomGallery />

    <ContentSection id="pitanja-roditelja" eyebrow="Da se bolje upoznamo" title="Pitanja koja roditelji postavljaju" sage>
      <Faq items={[
        { question: "Šta se nalazi u našoj slanoj sobi?", answer: "Prostor ima zidove obložene kamenom solju, slanu podlogu, halogenerator i osvetljenje sa dečjim motivima. Male stolice, kofice, lopatice i druge igračke prilagodjene su dečjoj igri u ovom ambijentu." },
        { question: "Da li je potrebna saglasnost roditelja?", answer: "Da. Za boravak deteta u slanoj sobi neophodna je prethodna pisana saglasnost roditelja, koja je sastavni deo dokumentacije prilikom upisa. Naš tim će vam objasniti način uključivanja i odgovoriti na pitanja pre prvog boravka." },
        { question: "Ko je sa decom tokom boravka?", answer: "Deca borave sa svojom grupom, u pratnji svog vaspitača. Vaspitači prate raspoloženje, individualne potrebe i reakcije dece, vode računa o njihovoj bezbednosti i odgovarajućoj hidrataciji." },
        { question: "Koliko traje boravak i koliko često se organizuje?", answer: "Svaka grupa ima priliku da boravi u slanoj sobi tokom deset uzastopnih radnih dana. Pojedinačni boravak traje od 20 do 45 minuta, u zavisnosti od uzrasta. Raspored je unapred utvrdjen i prilagodjen potrebama svake vaspitne grupe." },
        { question: "Šta ako dete ima zdravstvene tegobe?", answer: "Boravak se u tom slučaju organizuje i uz preporuku pedijatra, pored prethodne pisane saglasnosti roditelja. O zdravstvenom stanju deteta i mogućnosti boravka razgovarajte sa njegovim pedijatrom, a o organizaciji sa našim timom." },
      ]} />
      <RelatedLink href="/kontakt/">Imate još neko pitanje?</RelatedLink>
    </ContentSection>
  </InnerPage>;
}
