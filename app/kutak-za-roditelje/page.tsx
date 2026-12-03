import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { ContentSection, Faq, InfoCards, RelatedLink } from "../components/content-sections";
import { Icon } from "../components/icons";
import { getNewsContent } from "../../lib/sanity/content";
import shared from "../components/content-sections.module.css";
import styles from "./parents.module.css";

export const metadata: Metadata = {
  title: "Kutak za roditelje | Panoramica",
  description: "Sve na jednom mestu: adaptacija deteta na vrtić, saradnja i podrška porodici, edukativni tekstovi i korisni materijali za roditelje.",
};

export default async function ParentsPage() {
  const { data: newsPosts } = await getNewsContent();
  const parentPosts = newsPosts.filter(post => post.category === "Za roditelje");

  return <InnerPage page="parents">
    <PageIntro label="Kutak za roditelje" eyebrow="Porodica i vrtić, zajedno" title={<Underline>Kutak za roditelje</Underline>}>
      Od prvih dana u vrtiću do svakodnevnih pitanja o odrastanju. Ovde su na jednom mestu smernice za adaptaciju, podrška porodici i tekstovi kojima se možete vratiti.
    </PageIntro>

    <ContentSection id="adaptacija-deteta" eyebrow="Prvi koraci, uz poverenje" title="Adaptacija deteta" sage stickyLead image={{ src: "/images/panoramica/news-adaptation.webp", alt: "Fotografija iz arhive Panoramice uz priču o adaptaciji deteta" }}>
      <p>Polazak u vrtić donosi nove ljude, prostor i dnevni ritam, ali i mnogo osećanja za dete i porodicu. Svako dete ovu promenu doživljava na svoj način. Zato se upoznajemo bez žurbe i zajedno dogovaramo korake prema njegovim potrebama.</p>
      <ol className={shared.steps}>
        <li><h3>Razgovor pre prvog dana</h3><p>Razmenjujemo informacije o navikama, interesovanjima i onome što detetu pruža sigurnost. Vaša zapažanja pomažu vaspitačima da ga bolje upoznaju.</p></li>
        <li><h3>Upoznavanje nove sredine</h3><p>Dogovaramo prve dolaske i način prisustva roditelja. Dete postepeno upoznaje prostor i odrasle koji će biti uz njega.</p></li>
        <li><h3>Pratimo male pomake</h3><p>Razgovaramo o danu u vrtiću i vašim utiscima kod kuće. Prema tome kako dete reaguje, zajedno prilagodjavamo naredne korake.</p></li>
      </ol>
      <div className={styles.topic} id="najcesca-pitanja">
        <h3>Najčešća pitanja o adaptaciji</h3>
        <Faq items={[
          { question: "Koliko traje adaptacija?", answer: "Ne postoji isti rok za svu decu. Sa vaspitačima dogovarate početni plan, pratite kako dete reaguje i zajedno procenjujete naredne korake." },
          { question: "Da li roditelj boravi sa detetom?", answer: "Način prisustva roditelja tokom prvih susreta zavisi od organizacije vrtića i individualnog dogovora. Konkretne uslove potvrdjujemo pre polaska." },
          { question: "Šta treba da pripremimo za prvi dan?", answer: "Pre prvog dolaska zatražite aktuelan spisak stvari i dogovor o obeležavanju garderobe i ličnih predmeta. Spisak zavisi od uzrasta i grupe." },
          { question: "Kako ćemo znati kako je protekao dan?", answer: "Sa vaspitačem se dogovara način razmene informacija. Vaša zapažanja kod kuće deo su zajedničkog praćenja prilagodjavanja." },
          { question: "Kome da se obratimo ako imamo dodatnu brigu?", answer: "Počnite razgovorom sa vaspitačem. Kada je potrebno, dogovara se uključivanje stručnog saradnika i individualni razgovor sa porodicom." },
        ]} />
      </div>
      <RelatedLink href="/kutak-za-roditelje/upis/">Informacije o upisu i polasku</RelatedLink>
    </ContentSection>

    <ContentSection id="saradnja-i-podrska" eyebrow="Dva pogleda, zajednička briga" title="Saradnja i podrška roditeljima" stickyLead image={{ src: "/images/panoramica/gallery-4.webp", alt: "Prijemni prostor Panoramice sa ormarićima i logom" }}>
      <p>Vi najbolje poznajete svoje dete, a mi ga upoznajemo u zajednici vršnjaka. Razgovor povezuje ta dva dela njegovog sveta. Šta ga je obradovalo, zainteresovalo ili mu je bilo teško, sve su to važne informacije koje delimo.</p>
      <InfoCards items={[
        { title: "Svakodnevna razmena", text: "Kratak razgovor pri dolasku i odlasku pomaže da povežemo dan kod kuće i u vrtiću. Za teme koje traže više vremena dogovaramo poseban susret.", icon: "chat" },
        { title: "Individualni razgovori", text: "Zajedno razmatramo interesovanja, odnose i potrebe deteta, uz prostor da porodica i vaspitači podele svoja zapažanja i dogovore podršku.", icon: "heart" },
      ]} />
      <div className={styles.topic} id="savetovaliste">
        <h3>Savetovalište za roditelje</h3>
        <p>Kada pitanje traži više vremena ili drugačiji stručni pogled, dogovaramo razgovor sa odgovarajućim stručnim saradnikom. Obratite nam se da zajedno odredimo kome da se javite i kako da dogovorite susret.</p>
        <div className={styles.links}>
          <RelatedLink href="/o-vrticu/nas-tim/">Upoznajte naš stručni tim</RelatedLink>
          <RelatedLink href="/kontakt/#kontakt-forma">Pitajte nas o razgovoru</RelatedLink>
        </div>
      </div>
      <div className={styles.topic} id="radionice-i-predavanja">
        <h3>Radionice i predavanja</h3>
        <p>Prvi dani u vrtiću, komunikacija kroz igru i povezivanje porodične i vrtićke svakodnevice neke su od tema za buduća okupljanja. Biramo ih prema pitanjima porodica i predlozima saradnika. Najave sa temom, voditeljem, terminom i načinom prijavljivanja pratite medju aktuelnostima.</p>
        <RelatedLink href="/zivot-u-vrticu/aktuelnosti/">Pratite aktuelnosti iz vrtića</RelatedLink>
      </div>
      <div className={styles.topic} id="zajednicke-aktivnosti">
        <h3>Zajedničke aktivnosti dece i roditelja</h3>
        <p>Čitanje, eko-radionice i stvaranje od različitih materijala povezuju porodične priče sa životom grupe. Ostavljamo prostor za dečje ideje, a aktivnosti i način učešća porodice unapred dogovaramo sa vaspitačima.</p>
        <RelatedLink href="/zivot-u-vrticu/galerija/">Pogledajte trenutke iz vrtića</RelatedLink>
      </div>
    </ContentSection>

    <ContentSection id="edukacija" eyebrow="Za čitanje, razmišljanje i razgovor" title="Edukacija za roditelje" sage stickyLead>
      <p>Tekstovi i materijali za pitanja koja prate odrastanje. Mogu biti polazište za razgovor sa našim timom, a možete im se vratiti kada je neka tema posebno važna vašoj porodici.</p>
      <div className={styles.postGrid} id="edukativni-tekstovi">
        {parentPosts.map(post => <article className={shared.infoCard} key={post.slug}>
          <span className="eyebrow">Za roditelje</span>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <Link className="text-link" href={`/zivot-u-vrticu/aktuelnosti/${post.slug}/`}>Pročitajte tekst<span className="sr-only">: {post.title}</span><Icon name="arrow" /></Link>
        </article>)}
      </div>
      <div className={styles.topic} id="preporuke-strucnih-saradnika">
        <h3>Teme za razgovor sa stručnim saradnicima</h3>
        <ul className={styles.topics}>
          <li><strong>Igra i interesovanja.</strong> Šta dete bira u igri i kako povezujemo iskustva kod kuće i u vrtiću.</li>
          <li><strong>Osećanja i promene.</strong> Šta nam dete poručuje i kako razumemo njegov doživljaj nove sredine.</li>
          <li><strong>Govor i komunikacija.</strong> Priče, pesmice i svakodnevni razgovori kao teme zajedničkog stručnog razgovora.</li>
        </ul>
        <RelatedLink href="/kontakt/#kontakt-forma">Podelite pitanje sa našim timom</RelatedLink>
      </div>
      <div className={styles.topic} id="korisni-materijali">
        <h3>Korisni materijali za roditelje</h3>
        <p>Listu pitanja za prvi susret sa vrtićem možete preuzeti, odštampati i dopuniti onim što je važno vašoj porodici. Aktuelan spisak stvari za polazak i potrebnu dokumentaciju potvrdite sa vrtićem.</p>
        <a className={shared.download} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/materials/pitanja-za-prvi-susret.txt`} download>Preuzmite pitanja za prvi susret (.txt)<Icon name="arrow" /></a>
        <RelatedLink href="/kutak-za-roditelje/upis/#potrebna-dokumentacija">Informacije o dokumentaciji za upis</RelatedLink>
      </div>
    </ContentSection>
  </InnerPage>;
}
