import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "../../components/site-image";
import { InnerPage, PageIntro } from "../../components/inner-page";
import { Icon } from "../../components/icons";
import { NewsCards } from "../../components/news-cards";
import { newsPosts, formatNewsDate, readingMinutes } from "../../data/news";
import shared from "../../components/inner-page.module.css";
import styles from "../news.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsPosts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  const post = newsPosts.find(post => post.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  const title = `${post.title} | Novosti i priče | Panoramica`;
  return { title, description: post.excerpt, openGraph: { title, description: post.excerpt, type: "article", locale: "sr_RS", publishedTime: post.publishedAt } };
}

export default async function NewsPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  const related = newsPosts.filter(other => other.slug !== post.slug).slice(0, 3);
  return <InnerPage page="news" label="Novosti i priče">
    <article className={styles.article}>
      <header className={styles.articleHeader}><PageIntro label={post.title} parent={{ label: "Novosti i priče", href: "/novosti/" }} eyebrow={post.category} title={post.title}>{post.excerpt}</PageIntro><div className={styles.articleMeta}><time dateTime={post.publishedAt}>{formatNewsDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{readingMinutes(post)} min čitanja</span><span className={shared.demoBadge}>Demo tekst</span></div></header>
      <div className="container"><figure className={styles.cover}><Image src={post.image} alt={post.imageAlt} width={1160} height={750} sizes="(max-width: 750px) 90vw, 1160px" priority /><figcaption>Fotografija iz arhive Panoramice · tekst pripremljen za prikaz koncepta.</figcaption></figure></div>
      <div className={`container ${styles.readingLayout}`}>
        <aside className={styles.articleAside}><nav aria-label="Sadržaj priče"><span className="eyebrow">U ovoj priči</span>{post.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}</nav><Link className="text-link" href="/novosti/">Sve novosti i priče<Icon name="arrow" /></Link></aside>
        <div className={styles.prose}><p className={styles.articleNotice}><strong>Primer blog objave.</strong> Ovo je demo tekst za pregled izgleda sajta. Datum i fotografija prate originalnu arhivsku objavu; konačan sadržaj dostavlja vrtić.</p>
          {post.sections.map(section => <section id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}><h2 id={`${section.id}-title`}>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}{section.quote && <blockquote><Icon name="heart" /><p>{section.quote}</p></blockquote>}</section>)}
          <div className={styles.articleEnd}><span>Hvala što delite naš mali svet.</span><Link className="text-link" href="/galerija/">Pogledajte i galeriju<Icon name="arrow" /></Link></div>
        </div>
      </div>
    </article>
    {related.length > 0 && <section className={`${shared.section} ${shared.sage} ${styles.related}`} aria-labelledby="related-news-title"><div className="container"><div className={shared.sectionHeading}><div><span className="eyebrow">Još malo čitanja</span><h2 id="related-news-title">Nastavite našu priču<span className="accent-dot">.</span></h2></div><Link href="/novosti/" className="text-link">Sve objave<Icon name="arrow" /></Link></div><NewsCards posts={related} /></div></section>}
  </InnerPage>;
}
