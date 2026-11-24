import Link from "next/link";
import Image from "./site-image";
import { Icon } from "./icons";
import { formatNewsDate, newsHref, type NewsPost } from "../data/news";

export function NewsCards({ posts }: { posts: NewsPost[] }) {
  return <div className="news-grid">{posts.map(post => <article className="news-card" key={post.slug}>
    <Link href={newsHref(post)} className="news-image" tabIndex={-1} aria-hidden="true"><Image src={post.image} alt={post.imageAlt} width={580} height={375} sizes="(max-width: 600px) 90vw, (max-width: 750px) 45vw, 380px" /><span className="news-category">{post.category}</span></Link>
    <div className="news-body"><time dateTime={post.publishedAt}>{formatNewsDate(post.publishedAt)}</time><h3><Link href={newsHref(post)}>{post.title}</Link></h3><p>{post.excerpt}</p><Link className="news-read" href={newsHref(post)} aria-label={`Pročitajte: ${post.title}`}>Pročitajte priču<span><Icon name="arrow" /></span></Link></div>
  </article>)}</div>;
}
