import type { Metadata } from "next";
import Image from "../../components/site-image";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { Icon } from "../../components/icons";
import styles from "../../components/inner-page.module.css";
import foodStyles from "./ishrana.module.css";
import { getMenuContent, getRecipesContent } from "../../../lib/sanity/content";
import { ContentNotice } from "../../components/content-notice";
import { formatNewsDate } from "../../data/news";
import { MenuFoodPattern } from "./menu-art";

const title = "Ishrana i nedeljni jelovnik | Vrtić Panoramica";
const description = "Zavirite u sopstvenu kuhinju Panoramice i upoznajte naš pristup obrocima i dobrim navikama. Pogledajte primer nedeljnog plana ishrane.";
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };

export default async function FoodPage() {
  const [{ data: menu, error }, { data: recipes, error: recipesError }] = await Promise.all([getMenuContent(), getRecipesContent()]);
  return <InnerPage page="food">
    <PageIntro parent={{ label: "Život u vrtiću" }} label="Ishrana u vrtiću" eyebrow="Iz naše kuhinje, sa pažnjom" title={<>Mali zalogaji.<br /><Underline>Veliki deo odrastanja</Underline></>}>Briga o mališanima nastavlja se i za stolom.<br className="desktop-break" /> Uz domaće obroke, druženje i dobre navike koje rastu sa njima.</PageIntro>

    <section id="ishrana-i-zdrave-navike" className={styles.foodHero} aria-labelledby="kitchen-title"><div className={`container ${styles.split}`}>
      <div className={styles.copy} data-reveal><span className="eyebrow">Naša sopstvena kuhinja</span><h2 id="kitchen-title">Pažnja se oseća<br />u svakom zalogaju<span className="accent-dot">.</span></h2><p>Obroci u Panoramici nastaju u našoj kuhinji. Priprema hrane deo je svakodnevne brige o deci, jednako važan kao igra, odmor i vreme provedeno zajedno.</p><p>Želimo da obrok bude prijatan deo dana: prilika da se upoznaju različiti ukusi, razvija samostalnost i uživa u zajedničkom stolu.</p><a href="#nedeljni-jelovnik" className="text-link">Pogledajte nedeljni jelovnik<Icon name="arrow" /></a></div>
      <div className={styles.kitchenCollage} data-reveal><Image className={styles.kitchenPhoto} src="/images/panoramica/kitchen-1.webp" alt="Sopstvena kuhinja Panoramice sa opremom za pripremu obroka" width={560} height={315} sizes="(max-width: 750px) 90vw, 550px" priority /><Image className={styles.kitchenSmall} src="/images/panoramica/gallery-9.webp" alt="Dečji stolovi u trpezariji Panoramice" width={1000} height={667} sizes="(max-width: 750px) 46vw, 290px" /><span className={styles.photoNote}><Icon name="heart" /><span>Iz naše kuhinje,<br />za naše mališane.</span></span></div>
    </div></section>

    <section className={`${styles.section} ${styles.white}`} aria-labelledby="food-values-title"><div className="container"><div className={styles.centerHeading} data-reveal><span className="eyebrow">Više od obroka</span><h2 id="food-values-title">Male navike<br />za svaki novi dan<span className="accent-dot">.</span></h2></div><div className={styles.valuesGrid}>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="leaf" /></span><h3>Raznovrsnost za stolom</h3><p>Različiti ukusi, boje i namirnice deo su upoznavanja hrane i stvaranja prijatnog odnosa prema obrocima.</p></article>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="heart" /></span><h3>Pažljivo pripremljeno</h3><p>Sopstvena kuhinja povezuje pripremu obroka sa našom svakodnevicom i pažnjom prema mališanima.</p></article>
      <article className={styles.valueCard} data-reveal><span className={styles.valueIcon}><Icon name="team" /></span><h3>Zajedno za stolom</h3><p>Obrok je i vreme za druženje, male samostalne pokušaje i navike koje usvajamo kroz svakodnevnu rutinu.</p></article>
    </div></div></section>

    <section id="nedeljni-jelovnik" className={`${styles.section} ${styles.sage} ${foodStyles.menuSection}`} aria-labelledby="weekly-menu-title">
      <div className={foodStyles.menuDecorations} aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <MenuFoodPattern />
      </div>
      <div className={`container ${foodStyles.menuContainer}`}>
      <div className={foodStyles.menuIntro}>
        <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Šta je na našem stolu?</span><h2 id="weekly-menu-title">Nedelja puna<br />malih, lepih zalogaja<span className="accent-dot">.</span></h2></div></div>
        {!error && !!menu?.days.length && <div className={styles.menuTop}><p>{menu.title}{menu.validFrom && <> · Od {formatNewsDate(menu.validFrom)}</>}{menu.validTo && <> do {formatNewsDate(menu.validTo)}</>}</p>{menu.note && <p>{menu.note}</p>}</div>}
      </div>
      {error ? <ContentNotice error /> : menu?.days.length ? <>
        <p id="menu-scroll-hint" className={`${styles.tableHint} ${foodStyles.menuScrollHint}`}><Icon name="arrow" />Pomerite tabelu udesno za sve obroke.</p>
        <div className={foodStyles.menuTableFrame}>
          <div className={`${styles.tableScroll} ${foodStyles.menuTableScroll}`} role="region" aria-label={menu.title} aria-describedby="menu-scroll-hint" tabIndex={0}>
            <table className={styles.mealTable}><caption><span className={foodStyles.menuCaption}>{menu.title}<Icon name="leaf" /></span></caption><thead><tr><th scope="col">Dan</th><th scope="col">Doručak</th><th scope="col">Voćna užina</th><th scope="col">Ručak</th><th scope="col">Popodnevna užina</th></tr></thead><tbody>{menu.days.map(day => <tr key={day.day}><th scope="row">{day.day}</th><td>{day.breakfast}</td><td>{day.fruit}</td><td>{day.lunch}</td><td>{day.snack}</td></tr>)}</tbody></table>
          </div>
        </div>
      </> : <ContentNotice>Nedeljni jelovnik će uskoro biti dostupan.</ContentNotice>}
    </div></section>
    <section id="kuvar-panoramice" className={`${styles.section} ${styles.white}`} aria-labelledby="kuvar-panoramice-title">
      <div className="container">
        <div className={styles.centerHeading} data-reveal>
          <span className="eyebrow">Iz kuhinje u malu porodičnu priču</span>
          <h2 id="kuvar-panoramice-title">Kuvar Panoramice<span className="accent-dot">.</span></h2>
          <p>Ideje za male porodične trenutke i zajedničko uživanje u obrocima.</p>
        </div>
        {recipesError ? <ContentNotice error /> : recipes.length ? <div className={foodStyles.recipeGrid}>
          {recipes.map(recipe => <article className={foodStyles.recipeCard} key={recipe.id} data-reveal>
            <Image className={foodStyles.recipeImage} src={recipe.image} alt={recipe.alt} width={960} height={640} sizes="(max-width: 750px) calc(100vw - 40px), (max-width: 1024px) calc((100vw - 88px) / 2), 384px" />
            <div className={foodStyles.recipeBody}>
              <h3>{recipe.title}</h3>
              <p className={foodStyles.recipeDescription}>{recipe.description}</p>
              <dl className={foodStyles.recipeDetails}>
                <div><dt>Sastojci</dt><dd>{recipe.ingredients}</dd></div>
                <div><dt>Kratka priprema</dt><dd>{recipe.preparation}</dd></div>
              </dl>
            </div>
          </article>)}
        </div> : <ContentNotice>Recepti iz Panoramica kuvara će uskoro biti dostupni.</ContentNotice>}
      </div>
    </section>
  </InnerPage>;
}
