import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { ContentSection } from "../components/content-sections";
import { Icon } from "../components/icons";
import styles from "./parents.module.css";

export const metadata: Metadata = {
  title: "Kutak za roditelje | Panoramica",
  description: "Podrška roditeljima kroz odrastanje: polazak u vrtić, odvajanje, dečje griženje, postepeni prestanak dojenja i postavljanje granica uz ljubav.",
};

export default function ParentsPage() {
  return <InnerPage page="parents">
    <PageIntro label="Kutak za roditelje" eyebrow="Mala pitanja, važni koraci" title={<Underline>Kutak za roditelje</Underline>}>
      Polazak u vrtić, prva odvajanja i svakodnevni izazovi odrastanja lakši su uz razumevanje i podršku. Izdvojili smo smernice koje vam mogu pomoći da svom detetu budete siguran oslonac.
    </PageIntro>

    <ContentSection
      id="adaptacija-deteta"
      eyebrow="Novi početak za celu porodicu"
      title="Polazak deteta u vrtić"
      sage
      image={{ src: "/images/panoramica/news-adaptation.webp", alt: "Dete istražuje šarena slova kroz igru" }}
    >
      <p>Vrtić donosi nova poznanstva, igru i iskustva, ali i promenu poznatog ritma. U prvim danima dete može plakati, tražiti više blizine, slabije jesti ili teže zaspati. To mogu biti reakcije na prilagodjavanje, koje pratimo zajedno sa porodicom.</p>
      <h3>Kako da olakšate prve dane?</h3>
      <ul className={styles.tips}>
        <li><strong>Pripremite dete razgovorom.</strong> Pričajte o vrtiću smireno i pozitivno. Najavite ko će ga dočekati i kako će izgledati dan.</li>
        <li><strong>Podelite navike sa vaspitačem.</strong> Recite nam šta dete voli, kako se umiruje i šta mu pruža sigurnost. Dogovorite postepeni početak boravka.</li>
        <li><strong>Sačuvajte poznati ritam.</strong> Negujte redovne dolaske i dnevne rutine, uz vreme za odmor i bliskost kod kuće.</li>
      </ul>
      <div className={styles.takeaway}><Icon name="heart" /><p>Svako dete ima svoj tempo. Poverenje izmedju roditelja i vaspitača daje mu sigurnost da novu sredinu upoznaje korak po korak.</p></div>
    </ContentSection>

    <ContentSection
      id="odvajanje"
      eyebrow="Kratak rastanak, mnogo poverenja"
      title="Kako olakšati odvajanje?"
      period={false}
      image={{ src: "/images/panoramica/news-connection.webp", alt: "Majka i devojčica u nežnom zagrljaju" }}
    >
      <p>Rastanak može biti emotivan i za dete i za roditelja. Smiren, predvidiv pozdrav pomaže detetu da razume šta sledi i da se uz podršku vaspitača postepeno uključi u igru.</p>
      <ul className={styles.tips}>
        <li><strong>Oprostite se kratko i jasno.</strong> Zagrlite dete, recite da odlazite i kada se vraćate, kroz poznat dogadjaj: „Dolazim posle ručka.”</li>
        <li><strong>Odlazak najavite.</strong> Izbegavajte iskradanje, produžavanje rastanka i obećanja koja ne možete ispuniti.</li>
        <li><strong>Prihvatite osećanja.</strong> „Znam da ti je teško. Vaspitačica je tu, a ja ću doći po tebe.” Omiljena igračka može pomoći, u dogovoru sa vrtićem.</li>
      </ul>
      <div className={styles.takeaway}><Icon name="chat" /><p>Posle rastanka dogovorite sa vaspitačem kako ćete dobiti informacije. Dajte sebi i detetu vremena za novu rutinu.</p></div>
    </ContentSection>

    <ContentSection
      id="zasto-dete-grize"
      eyebrow="Razumemo osećanja, usmeravamo ponašanje"
      title="Zašto moje dete grize?"
      period={false}
      sage
      image={{ src: "/images/gallery-demo/creative-workshop.webp", alt: "Deca istražuju boje i izražavaju se kroz zajedničku kreativnu igru" }}
    >
      <p>Malo dete ponekad ugrize jer još nema reči za ljutnju ili frustraciju. Povod mogu biti i umor, previše podsticaja, potreba za pažnjom ili nelagodnost pri nicanju zuba. Takvo ponašanje traži razumevanje i jasnu granicu.</p>
      <h3>Kako da reagujete?</h3>
      <ul className={styles.tips}>
        <li><strong>Zaustavite ugriz i utešite povredjeno dete.</strong> Ostanite mirni i kratko recite: „Ne grizemo. To boli.”</li>
        <li><strong>Ponudite drugi način.</strong> Pomozite detetu da kaže „Ne”, „Ljuta sam” ili „Hoću tu igračku”, odnosno da zatraži pomoć odraslog.</li>
        <li><strong>Posmatrajte šta prethodi ugrizu.</strong> Sa vaspitačem potražite obrazac i dogovorite isti način reagovanja kod kuće i u vrtiću.</li>
      </ul>
      <div className={styles.takeaway}><Icon name="heart" /><p>Bez vikanja, posramljivanja i uzvraćanja ugriza. Ako se griženje ponavlja ili vas brine, potražite podršku stručnog saradnika.</p></div>
    </ContentSection>

    <ContentSection
      id="prestanak-dojenja"
      eyebrow="Promena uz bliskost i strpljenje"
      title="Kada prestati sa dojenjem?"
      period={false}
      image={{ src: "/images/groups/mladja-jaslena.webp", alt: "Beba radoznalo istražuje prostor na podu" }}
    >
      <p>Ne postoji isti trenutak za svaku porodicu. Odluka o prestanku dojenja uvažava potrebe i osećanja majke i deteta. Polazak u vrtić sam po sebi ne znači da dojenje mora da se prekine.</p>
      <ul className={styles.tips}>
        <li><strong>Uvodite promenu postepeno.</strong> Smanjujte podoje jedan po jedan, uz dovoljno vremena da se oboje prilagodite.</li>
        <li><strong>Sačuvajte trenutke bliskosti.</strong> Zagrljaj, priča i poznat ritual uspavljivanja mogu postati dodatni izvori utehe.</li>
        <li><strong>Potražite podršku za ishranu.</strong> O zameni mlečnih obroka prema uzrastu i svim nedoumicama razgovarajte sa pedijatrom ili savetnicom za dojenje.</li>
      </ul>
    </ContentSection>

    <ContentSection
      id="roditeljstvo-i-granice"
      eyebrow="Dovoljno dobar roditelj, sigurno dete"
      title="Ljubav i jasne granice"
      sage
      image={{ src: "/images/gallery-demo/storytime.webp", alt: "Odrasla osoba čita priču deci okupljenoj u mirnom kutku" }}
    >
      <p>Detetu su potrebni toplina, pažnja i razumljiva pravila. Kada odrasli stalno popuštaju da bi izbegli nezadovoljstvo, granice postaju nejasne. Doslednost pomaže detetu da zna šta može da očekuje.</p>
      <ul className={styles.tips}>
        <li><strong>Priznajte osećanje, zadržite granicu.</strong> „Razumem da želiš još da se igraš. Sada je vreme za spavanje.”</li>
        <li><strong>Dogovorite jednostavna pravila.</strong> Neka budu primerena uzrastu i uskladjena medju odraslima koji brinu o detetu.</li>
        <li><strong>Podstičite samostalnost.</strong> Ponudite mali izbor i priliku da dete pokuša samo, uz vašu podršku kada mu zatreba.</li>
      </ul>
      <div className={styles.takeaway}><Icon name="heart" /><p>Ne morate biti savršen roditelj. Važno je da budete prisutni, spremni da saslušate i da zajedno sa detetom učite.</p></div>
    </ContentSection>
  </InnerPage>;
}
