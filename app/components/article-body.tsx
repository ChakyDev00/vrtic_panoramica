import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Link from "next/link";
import Image from "./site-image";
import { imageUrl, type SanityImage } from "../../lib/sanity/image";
import type { ArticleBlock } from "../data/news";

export function safeArticleHref(href: unknown): string | undefined {
  if (typeof href !== "string" || /[\u0000-\u0020\\]/.test(href) || href.startsWith("//")) return undefined;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try {
    const url = new URL(href);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? href : undefined;
  } catch { return undefined; }
}

const components: PortableTextComponents<ArticleBlock> = {
  block: {
    h2: ({ children, value }) => <h2 id={`naslov-${value._key}`}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={`naslov-${value._key}`}>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = safeArticleHref(value?.href);
      if (!href) return <>{children}</>;
      return href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
    },
  },
  types: {
    contentImage: ({ value }) => {
      const image = value as SanityImage;
      const src = imageUrl(image, 1200);
      if (!src) return null;
      return <figure><Image src={src} alt={image.alt || ""} width={1200} height={800} sizes="(max-width: 750px) 90vw, 740px" style={{ height: "auto" }} />{image.caption && <figcaption>{image.caption}</figcaption>}</figure>;
    },
  },
};

export function ArticleBody({ value }: { value: ArticleBlock[] }) {
  return <PortableText<ArticleBlock> value={value} components={components} />;
}
