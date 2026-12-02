import type { ComponentType, MouseEvent, ReactNode } from "react";
import { useWorkspace } from "sanity";
import { IntentLink, useRouter } from "sanity/router";
import { ImageIcon } from "@sanity/icons/Image";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { UsersIcon } from "@sanity/icons/Users";
import { CalendarIcon } from "@sanity/icons/Calendar";
import { BookIcon } from "@sanity/icons/Book";
import { ArrowRightIcon } from "@sanity/icons/ArrowRight";
import { CheckmarkIcon } from "@sanity/icons/Checkmark";
import { styled } from "styled-components";

const Home = styled.main`
  --ink: #173c3f;
  --muted: #4d655f;
  --teal: #25b4bc;
  --dark-teal: #087d84;
  --cream: #fff9e8;
  --line: #dce4d8;
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
  background: #fffdf7;
  color: var(--ink);
  font-family: Fredoka, system-ui, sans-serif;
  line-height: 1.6;

  *, *::before, *::after { box-sizing: border-box; }
  h1, h2, h3, p { margin: 0; }
  a { color: inherit; text-decoration: none; }
  a:focus-visible, summary:focus-visible { outline: 3px solid var(--dark-teal); outline-offset: 5px; }
  svg { width: 22px; height: 22px; flex-shrink: 0; }
  .content { max-width: 1160px; margin: auto; padding: 44px 40px 64px; }
  .eyebrow { color: var(--dark-teal); font-size: 12px; letter-spacing: 1.8px; font-weight: 500; text-transform: uppercase; }
  .welcome { display: grid; grid-template-columns: 1.5fr 1fr; align-items: center; gap: 48px; margin-bottom: 42px; }
  h1 { margin-top: 10px; font-size: clamp(34px, 4vw, 50px); line-height: 1.12; font-weight: 500; letter-spacing: -1.3px; }
  .intro { max-width: 510px; margin-top: 18px; color: var(--muted); font-size: 17px; }
  .welcome-note { position: relative; background: #eaf0e2; border-radius: 24px 24px 24px 6px; padding: 26px; }
  .note-label { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 500; }
  .note-label svg { color: var(--dark-teal); }
  .welcome-note h2 { margin: 10px 0 8px; font-size: 23px; line-height: 1.25; font-weight: 500; }
  .welcome-note p { color: var(--muted); font-size: 14px; }
  .section-title { margin-bottom: 18px; font-size: 21px; font-weight: 500; }
  .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
  .card { display: flex; flex-direction: column; min-width: 0; border: 1px solid var(--line); border-radius: 24px; background: white; padding: 28px; }
  .card-heading { display: flex; align-items: center; gap: 16px; }
  .card-icon { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 17px; color: var(--ink); }
  .card-icon svg { width: 29px; height: 29px; }
  .card h3 { font-size: 23px; font-weight: 500; letter-spacing: -.4px; }
  .card-description { margin-top: 17px; color: var(--muted); font-size: 15px; max-width: 390px; flex: 1; }
  .card-location { margin: 14px 0 22px; font-size: 12px; color: var(--muted); }
  .card-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 16px 22px; }
  .primary { display: inline-flex; justify-content: center; align-items: center; gap: 14px; min-height: 46px; border-radius: 15px; padding: 10px 17px; background: var(--teal); font-size: 14px; font-weight: 500; transition: background .15s; }
  .primary:hover { background: #b5e7e5; }
  .secondary { display: inline-flex; gap: 8px; align-items: center; min-height: 44px; font-size: 14px; color: var(--dark-teal); text-decoration: underline; text-underline-offset: 5px; }
  .secondary:hover { color: var(--ink); }
  .secondary svg { width: 18px; height: 18px; }
  .how-to { margin-top: 36px; padding: 28px; background: var(--cream); border: 1px solid #eee5c9; border-radius: 24px; }
  .steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; margin: 22px 0 0; padding: 0; list-style: none; }
  .step-label { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 500; }
  .step-number { display: grid; place-items: center; width: 29px; height: 29px; background: #ffd56a; border-radius: 50%; font-size: 13px; flex-shrink: 0; }
  .steps p { margin-top: 10px; font-size: 14px; color: var(--muted); }
  .help { margin-top: 36px; }
  .help details { border-top: 1px solid var(--line); }
  .help details:last-child { border-bottom: 1px solid var(--line); }
  .help summary { cursor: pointer; padding: 16px 4px; font-size: 15px; font-weight: 500; }
  .help details p { max-width: 760px; padding: 0 4px 18px; color: var(--muted); font-size: 14px; }
  .footer-note { display: flex; align-items: center; gap: 8px; margin-top: 28px; color: var(--muted); font-size: 12px; }
  .footer-note svg { width: 17px; height: 17px; color: var(--dark-teal); }
  @media (max-width: 800px) {
    .content { padding: 30px 24px 48px; }
    .welcome { gap: 24px; grid-template-columns: 1fr; margin-bottom: 30px; }
    .welcome-note { padding: 22px; }
    .card { padding: 22px; }
    .steps { gap: 18px; }
  }
  @media (max-width: 560px) {
    .content { padding: 26px 16px 40px; }
    .cards, .steps { grid-template-columns: 1fr; }
    .cards { gap: 16px; }
    .how-to { padding: 22px; }
    .card-actions { gap: 10px 20px; }
    .primary { width: 100%; }
    .card h3 { font-size: 22px; }
    .intro { font-size: 16px; }
    .footer-note { align-items: flex-start; }
  }
  @media (prefers-reduced-motion: reduce) { .primary { transition: none; } }
`;

function ContentLink({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const { basePath } = useWorkspace();
  const router = useRouter();
  const href = `${basePath.replace(/\/$/, "")}/structure/${id}`;
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    router.navigateUrl({ path: href });
  }
  return <a href={href} onClick={navigate} className={className}>{children}</a>;
}

const sections: { id: string; type: string; title: string; description: string; location: string; action: string; list: string; color: string; icon: ComponentType }[] = [
  { id: "galleryPhoto", type: "galleryPhoto", title: "Fotografije", description: "Sačuvajte trenutke igre, druženja i istraživanja. Jednu fotografiju možete prikazati na više mesta.", location: "Galerija · početna · CLIL · Eko-škola", action: "Dodaj fotografiju", list: "Sve fotografije", color: "#d9efec", icon: ImageIcon },
  { id: "newsPost", type: "newsPost", title: "Novosti i priče", description: "Podelite novost iz vrtića, obaveštenje ili koristan tekst za roditelje.", location: "Novosti · početna · kutak za roditelje", action: "Napiši novost", list: "Sve novosti", color: "#ffe6a0", icon: DocumentTextIcon },
  { id: "teamMember", type: "teamMember", title: "Naš tim", description: "Predstavite ljude koji brinu o deci. Dodajte portret, ulogu i nekoliko reči o članu tima.", location: "Stranica Naš tim", action: "Dodaj člana tima", list: "Svi zaposleni", color: "#e4ecd8", icon: UsersIcon },
  { id: "weekly-menu", type: "weeklyMenu", title: "Nedeljni jelovnik", description: "Unesite obroke za pet radnih dana. Svake nedelje ažurirate isti jelovnik za oba objekta.", location: "Ishrana u vrtiću", action: "Uredi jelovnik", list: "Otvori jelovnik", color: "#fae0cf", icon: CalendarIcon },
  { id: "recipe", type: "recipe", title: "Panoramica kuvar", description: "Dodajte novo jelo ili izmenite postojeći recept, fotografiju, sastojke i pripremu.", location: "Ishrana u vrtiću · Kuvar Panoramice", action: "Dodaj jelo", list: "Sva jela", color: "#ffe6a0", icon: BookIcon },
];

export function StudioHome() {
  return <Home lang="sr-Latn" aria-labelledby="studio-home-title">
    <div className="content">
      <section className="welcome">
        <div>
          <p className="eyebrow">Panoramica · prostor za vaše priče</p>
          <h1 id="studio-home-title">Šta danas dodajemo?</h1>
          <p className="intro">Dobro došli u vaš mali urednički kutak. Ovde fotografije, priče i svakodnevne novosti pronalaze svoje mesto na sajtu.</p>
        </div>
        <aside className="welcome-note">
          <span className="note-label"><CheckmarkIcon /> Bez žurbe, korak po korak</span>
          <h2>Prvo pripremite.<br />Zatim podelite sa roditeljima.</h2>
          <p>Izmene se automatski čuvaju kao nacrt. Tek klik na <strong>Publish</strong> objavljuje sadržaj na sajtu.</p>
        </aside>
      </section>

      <section aria-labelledby="studio-content-title">
        <h2 className="section-title" id="studio-content-title">Sve što možete da uredite</h2>
        <div className="cards">
          {sections.map(({ icon: Icon, ...section }) => <article className="card" key={section.id}>
            <div className="card-heading"><span className="card-icon" style={{ background: section.color }} aria-hidden="true"><Icon /></span><h3>{section.title}</h3></div>
            <p className="card-description">{section.description}</p>
            <p className="card-location">{section.location}</p>
            <div className="card-actions">
              <IntentLink className="primary" intent={section.type === "weeklyMenu" ? "edit" : "create"} params={section.type === "weeklyMenu" ? { type: section.type, id: "weekly-menu" } : { type: section.type }}>{section.action}<ArrowRightIcon aria-hidden="true" /></IntentLink>
              {section.type !== "weeklyMenu" && <ContentLink className="secondary" id={section.id}>{section.list}<ArrowRightIcon aria-hidden="true" /></ContentLink>}
            </div>
          </article>)}
        </div>
      </section>

      <section className="how-to" aria-labelledby="studio-steps-title">
        <h2 className="section-title" id="studio-steps-title">Od pripreme do sajta, u tri koraka</h2>
        <ol className="steps">
          <li><div className="step-label"><span className="step-number">1</span> Izaberite sadržaj</div><p>Dodajte nešto novo ili otvorite postojeći sadržaj koji želite da promenite.</p></li>
          <li><div className="step-label"><span className="step-number">2</span> Popunite i proverite</div><p>Pratite kratka uputstva uz polja. Poruke će pokazati ako nešto nedostaje.</p></li>
          <li><div className="step-label"><span className="step-number">3</span> Kliknite Publish</div><p>Objavljena izmena se na povezanom sajtu pojavljuje nakon kratkog osvežavanja, najčešće za minut do dva.</p></li>
        </ol>
      </section>

      <section className="help" aria-labelledby="studio-help-title">
        <h2 className="section-title" id="studio-help-title">Mala pomoć, kad zatreba</h2>
        <details><summary>Kako da izmenim ili povučem objavljen sadržaj?</summary><p>Otvorite postojeći zapis, unesite izmene i ponovo kliknite Publish. Za povlačenje otvorite meni sa tri tačke i izaberite Unpublish. Sadržaj ostaje u Studiju, ali se povlači sa povezanog sajta. Delete trajno briše zapis.</p></details>
        <details><summary>Kako biram fotografije za početnu, CLIL i Eko-školu?</summary><p>U fotografiji otvorite „Prikaz na sajtu”. Polje „Mesto na početnoj stranici” prihvata broj od 1 do 8; koristite različite brojeve. Za CLIL i Eko-školu otvorite „Tematske galerije” i označite željenu temu. Istu sliku nije potrebno dodavati ponovo.</p></details>
        <details><summary>Da li datum automatski objavljuje novost ili menja jelovnik?</summary><p>Ne. Datum novosti služi za prikaz i redosled tekstova, a datumi jelovnika označavaju period. Sadržaj postaje javan kada kliknete Publish. Pri promeni jelovnika uvek uredjujete isti dokument.</p></details>
        <details><summary>Kako dodajem i menjam jela u Panoramica kuvaru?</summary><p>Izaberite „Dodaj jelo” za novi recept ili „Sva jela” za izmenu postojećeg. Unesite naziv, opis, fotografiju, sastojke sa količinama i kratku pripremu. Manji redni broj prikazuje jelo ranije. Kliknite Publish da objavite promene; Unpublish povlači jelo sa sajta.</p></details>
      </section>
      <p className="footer-note"><CheckmarkIcon aria-hidden="true" /> Ovaj kutak uredjuje sadržaj. Izgled i raspored stranica prate dizajn vašeg sajta.</p>
    </div>
  </Home>;
}
