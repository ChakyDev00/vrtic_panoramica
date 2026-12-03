import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "../../../components/site-image";
import { InnerPage, PageIntro } from "../../../components/inner-page";
import { Icon } from "../../../components/icons";
import { NewsCards } from "../../../components/news-cards";
import { formatNewsDate, readingMinutes } from "../../../data/news";
import { getNewsContent } from "../../../../lib/sanity/content";
import { ArticleBody } from "../../../components/article-body";
import shared from "../../../components/inner-page.module.css";
import styles from "../news.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { data, error } = await getNewsContent();
  if (error) throw new Error("Cannot prepare news routes while Sanity is unavailable.");
  return data.map(({ slug }) => ({ slug }));
}

async function findPost(slug: string) {
  const { data, error } = await getNewsContent();
  if (error) throw new Error("News is temporarily unavailable.");
  const post = data.find(post => post.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost((await params).slug);
  const title = `${post.title} | Novosti i priče | Panoramica`;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return { title, description: post.excerpt, ...(siteUrl ? { alternates: { canonical: new URL(`/zivot-u-vrticu/aktuelnosti/${post.slug}/`, siteUrl).href } } : {}), openGraph: { title, description: post.excerpt, type: "article", locale: "sr_RS", publishedTime: post.publishedAt, images: [{ url: post.image, alt: post.imageAlt }] } };
}

export default async function NewsPostPage({ params }: Props) {
  const post = await findPost((await params).slug);
  const { data: newsPosts } = await getNewsContent();
  const related = newsPosts.filter(other => other.slug !== post.slug).slice(0, 3);
  return <InnerPage page="news">
    <article className={styles.article}>
      <header className={styles.articleHeader}><PageIntro label={post.title} parent={{ label: "Aktuelnosti iz vrtića", href: "/zivot-u-vrticu/aktuelnosti/" }} eyebrow={post.category} title={post.title}>{post.excerpt}</PageIntro><div className={styles.articleMeta}><time dateTime={post.publishedAt}>{formatNewsDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{readingMinutes(post)} min čitanja</span></div></header>
      <div className="container"><figure className={styles.cover}><Image src={post.image} alt={post.imageAlt} width={1160} height={750} sizes="(max-width: 750px) 90vw, 1160px" priority />{post.imageCaption && <figcaption>{post.imageCaption}</figcaption>}</figure></div>
      <div className={`container ${styles.readingLayout}`}>
        <aside className={styles.articleAside}><nav aria-label="Sadržaj priče"><span className="eyebrow">U ovoj priči</span>{post.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}</nav><Link className="text-link" href="/zivot-u-vrticu/aktuelnosti/">Sve novosti i priče<Icon name="arrow" /></Link></aside>
        <div className={styles.prose}>
          {post.body ? <ArticleBody value={post.body} /> : post.sections.map(section => <section id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}><h2 id={`${section.id}-title`}>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}{section.quote && <blockquote><Icon name="heart" /><p>{section.quote}</p></blockquote>}</section>)}
          <div className={styles.articleEnd}><span>Hvala što delite naš mali svet.</span><Link className="text-link" href="/zivot-u-vrticu/galerija/">Pogledajte i galeriju<Icon name="arrow" /></Link></div>
        </div>
      </div>
    </article>
    {related.length > 0 && <section className={`${shared.section} ${shared.sage} ${styles.related}`} aria-labelledby="related-news-title"><div className="container"><div className={shared.sectionHeading}><div><span className="eyebrow">Još malo čitanja</span><h2 id="related-news-title">Nastavite našu priču<span className="accent-dot">.</span></h2></div><Link href="/zivot-u-vrticu/aktuelnosti/" className="text-link">Sve objave<Icon name="arrow" /></Link></div><NewsCards posts={related} /></div></section>}
  </InnerPage>;
}
