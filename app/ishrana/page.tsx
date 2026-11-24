import type { Metadata } from "next";
import Link from "next/link";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { Icon } from "../components/icons";
import styles from "../components/inner-page.module.css";

const title = "Ishrana i nedeljni jelovnik | Vrtić Panoramica";
const description = "Zavirite u sopstvenu kuhinju Panoramice i upoznajte naš pristup obrocima i dobrim navikama. Pogledajte primer nedeljnog plana ishrane.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

// Illustrative content approved for the concept, not an active weekly menu.
const weeklyMenu = [
  { day: "Ponedeljak", breakfast: "Palenta sa sirom i jogurt", fruit: "Jabuka", lunch: "Pileća supa, piletina sa pirinčem i salata", snack: "Domaća proja i kiselo mleko" },
  { day: "Utorak", breakfast: "Integralni hleb, kajgana i jogurt", fruit: "Kruška", lunch: "Čorba od povrća, ćuftice sa pire krompirom i salata", snack: "Sutlijaš sa cimetom" },
  { day: "Sreda", breakfast: "Ovsena kaša sa bananom", fruit: "Sezonsko voće", lunch: "Grašak sa junetinom, integralni hleb i salata", snack: "Domaći voćni kolač" },
  { day: "Četvrtak", breakfast: "Pita sa sirom i jogurt", fruit: "Banana", lunch: "Supa, pečena riba sa krompirom i salata", snack: "Hleb sa mlečnim namazom" },
  { day: "Petak", breakfast: "Integralni hleb, maslac, džem i mleko", fruit: "Jabuka i kruška", lunch: "Čorba od povrća, ćuretina sa testeninom i salata", snack: "Griz sa voćem" },
];

export default function FoodPage() {
  return <InnerPage page="food" label="Ishrana">
    <PageIntro label="Ishrana" eyebrow="Iz naše kuhinje, sa pažnjom" title={<>Mali zalogaji.<br /><Underline>Veliki deo odrastanja</Underline></>}>Briga o mališanima nastavlja se i za stolom.<br className="desktop-break" /> Uz domaće obroke, druženje i dobre navike koje rastu sa njima.</PageIntro>

    <section className={styles.foodHero} aria-labelledby="kitchen-title"><div className={`container ${styles.split}`}>
      <div className={styles.copy} data-reveal><span className="eyebrow">Naša sopstvena kuhinja</span><h2 id="kitchen-title">Pažnja se oseća<br />u svakom zalogaju<span className="accent-dot">.</span></h2><p>Obroci u Panoramici nastaju u našoj kuhinji. Priprema hrane deo je svakodnevne brige o deci, jednako važan kao igra, odmor i vreme provedeno zajedno.</p><p>Želimo da obrok bude prijatan deo dana: prilika da se upoznaju različiti ukusi, razvija samostalnost i uživa u zajedničkom stolu.</p><a href="#nedeljni-jelovnik" className="text-link">Pogledajte nedeljni jelovnik<Icon name="arrow" /></a></div>
      <div className={styles.kitchenCollage} data-reveal><Image className={styles.kitchenPhoto} src="/images/panoramica/kitchen-1.webp" alt="Sopstvena kuhinja Panoramice sa opremom za pripremu obroka" width={560} height={315} sizes="(max-width: 750px) 90vw, 550px" priority /><Image className={styles.kitchenSmall} src="/images/panoramica/gallery-9.webp" alt="Dečji stolovi u trpezariji Panoramice" width={1000} height={667} sizes="(max-width: 750px) 46vw, 290px" /><span className={styles.photoNote}><Icon name="heart" /><span>Iz naše kuhinje,<br />za naše mališane.</span></span></div>
    </div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="food-values-title"><div className="container"><div className={styles.centerHeading} data-reveal><span className="eyebrow">Više od obroka</span><h2 id="food-values-title">Male navike<br />za svaki novi dan<span className="accent-dot">.</span></h2></div><div className={styles.valuesGrid}>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="leaf" /></span><h3>Raznovrsnost za stolom</h3><p>Različiti ukusi, boje i namirnice deo su upoznavanja hrane i stvaranja prijatnog odnosa prema obrocima.</p></article>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="heart" /></span><h3>Pažljivo pripremljeno</h3><p>Sopstvena kuhinja povezuje pripremu obroka sa našom svakodnevicom i pažnjom prema mališanima.</p></article>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="team" /></span><h3>Zajedno za stolom</h3><p>Obrok je i vreme za druženje, male samostalne pokušaje i navike koje usvajamo kroz svakodnevnu rutinu.</p></article>
    </div></div></section>

    <section id="nedeljni-jelovnik" className={`${styles.section} ${styles.sage}`} aria-labelledby="weekly-menu-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Šta je na našem stolu?</span><h2 id="weekly-menu-title">Nedelja puna<br />malih, lepih zalogaja<span className="accent-dot">.</span></h2></div></div>
      <div className={styles.menuTop}><p>Pogledajte kako može da izgleda jedna nedelja u našoj kuhinji, od ponedeljka do petka.</p><span className={styles.demoBadge}><Icon name="clock" />Primer jelovnika · demo</span></div>
      <p id="menu-scroll-hint" className={styles.tableHint}><Icon name="arrow" />Pomerite tabelu udesno za sve obroke.</p>
      <div className={styles.tableScroll} role="region" aria-label="Nedeljni plan ishrane, primer jelovnika" aria-describedby="menu-note" tabIndex={0}>
        <table className={styles.mealTable}><caption>Primer nedeljnog plana ishrane</caption><thead><tr><th scope="col">Dan</th><th scope="col">Doručak</th><th scope="col">Voćna užina</th><th scope="col">Ručak</th><th scope="col">Popodnevna užina</th></tr></thead><tbody>{weeklyMenu.map(day => <tr key={day.day}><th scope="row">{day.day}</th><td>{day.breakfast}</td><td>{day.fruit}</td><td>{day.lunch}</td><td>{day.snack}</td></tr>)}</tbody></table>
      </div>
      <p id="menu-note" className={styles.menuNote}>Ovo je ilustrativan primer za prikaz stranice, a ne aktuelni jelovnik vrtića. Izbor namirnica, obroke i konačan raspored potvrđuje vrtić. Zvaničan nedeljni plan biće dodat nakon dostavljanja.</p>
      <div className={styles.questionBox} data-reveal><div><h3>Imate pitanje o ishrani svog deteta?</h3><p>Razgovarajte sa nama o alergijama, namirnicama i potrebama svog deteta. Mogućnosti i uslove posebne ishrane dogovaramo u direktnom razgovoru.</p></div><Link href="/kontakt/" className="text-link">Javite nam se<Icon name="arrow" /></Link></div>
    </div></section>
  </InnerPage>;
}
