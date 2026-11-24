import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { NewsCards } from "../components/news-cards";
import { Icon } from "../components/icons";
import { newsPosts } from "../data/news";
import shared from "../components/inner-page.module.css";
import styles from "./news.module.css";

export const metadata: Metadata = {
  title: "Novosti i priče | Vrtić Panoramica",
  description: "Priče iz Panoramice i Panoramice Junior, mali trenuci iz vrtića i tekstovi za roditelje. Demo pregled bloga.",
  openGraph: { title: "Novosti i priče | Vrtić Panoramica", description: "Iz našeg malog sveta: priče koje vredi podeliti.", locale: "sr_RS", type: "website" },
};

export default function NewsPage() {
  return <InnerPage page="news" label="Novosti i priče">
    <PageIntro label="Novosti i priče" eyebrow="Iz našeg malog sveta" title={<>Male priče,<br /><Underline>velika otkrića</Underline></>}>Iz Panoramice i Panoramice Junior: trenuci iz vrtića, teme za roditelje i priče koje želimo da podelimo.</PageIntro>
    <section className={`${shared.section} ${shared.white} ${styles.archive}`} aria-labelledby="all-news-title"><div className="container">
      <div className={styles.archiveHeader}><div><span className="eyebrow">Za sve naše male i velike korake</span><h2 id="all-news-title">Novosti i priče<span className="accent-dot">.</span></h2></div><span className={styles.sortLabel}>Najnovije prvo<Icon name="arrow" /></span></div>
      <div className={styles.demoNote}><span className={shared.demoBadge}>Demo sadržaj</span><p>Ovako će izgledati naše objave. Naslovi, fotografije i datumi su iz arhive; tekstovi su primeri za pregled sajta.</p></div>
      {newsPosts.length ? <NewsCards posts={newsPosts} /> : <p className={styles.empty}>Nove priče tek nastaju. Zavirite ponovo uskoro.</p>}
      <p className={styles.archiveNote}>Mali pogled u arhivu, sa sačuvanim datumima originalnih objava.</p>
      <div className={styles.galleryInvitation}><Icon name="heart" /><div><h2>Još malo našeg sveta?</h2><p>Neke priče najbolje pričaju fotografije.</p></div><Link className="text-link" href="/galerija/">Zavirite u galeriju<Icon name="arrow" /></Link></div>
    </div></section>
  </InnerPage>;
}
