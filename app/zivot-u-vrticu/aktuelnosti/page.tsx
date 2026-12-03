import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { NewsCards } from "../../components/news-cards";
import { Icon } from "../../components/icons";
import { getNewsContent } from "../../../lib/sanity/content";
import { ContentNotice } from "../../components/content-notice";
import { contentSource } from "../../../lib/sanity/config";
import shared from "../../components/inner-page.module.css";
import styles from "./news.module.css";

export const metadata: Metadata = {
  title: "Aktuelnosti iz vrtića | Vrtić Panoramica",
  description: "Priče iz Panoramice i Panoramice Junior, mali trenuci iz vrtića i tekstovi za roditelje.",
  openGraph: { title: "Aktuelnosti iz vrtića | Vrtić Panoramica", description: "Iz našeg malog sveta: priče koje vredi podeliti.", locale: "sr_RS", type: "website" },
};

export default async function NewsPage() {
  const news = await getNewsContent();
  const newsPosts = news.data;
  return <InnerPage page="news">
    <PageIntro parent={{ label: "Život u vrtiću" }} label="Aktuelnosti iz vrtića" eyebrow="Iz našeg malog sveta" title={<>Male priče,<br /><Underline>velika otkrića</Underline></>}>Iz Panoramice i Panoramice Junior: trenuci iz vrtića, teme za roditelje i priče koje želimo da podelimo.</PageIntro>
    <section className={`${shared.section} ${shared.white} ${styles.archive}`} aria-labelledby="all-news-title"><div className="container">
      <div className={styles.archiveHeader}><div><span className="eyebrow">Za sve naše male i velike korake</span><h2 id="all-news-title">Aktuelnosti iz vrtića<span className="accent-dot">.</span></h2></div><span className={styles.sortLabel}>Najnovije prvo<Icon name="arrow" /></span></div>
      {news.error ? <ContentNotice error /> : newsPosts.length ? <NewsCards posts={newsPosts} /> : <p className={styles.empty}>Nove priče tek nastaju. Zavirite ponovo uskoro.</p>}
      {contentSource === "demo" && <p className={styles.archiveNote}>Mali pogled u arhivu, sa sačuvanim datumima originalnih objava.</p>}
      <div className={styles.galleryInvitation}><Icon name="heart" /><div><h2>Još malo našeg sveta?</h2><p>Neke priče najbolje pričaju fotografije.</p></div><Link className="text-link" href="/zivot-u-vrticu/galerija/">Zavirite u galeriju<Icon name="arrow" /></Link></div>
    </div></section>
  </InnerPage>;
}
