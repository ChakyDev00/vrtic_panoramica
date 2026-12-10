import Link from "next/link";
import type { ReactNode } from "react";
import Image from "./site-image";
import { Icon, type IconName } from "./icons";
import shared from "./inner-page.module.css";
import styles from "./content-sections.module.css";
import follow from "./scroll-follow.module.css";

export function ContentSection({ id, eyebrow, title, children, sage = false, image, stickyLead = true, headingLevel = 2, period = true }: { id: string; eyebrow?: string; title: string; children: ReactNode; sage?: boolean; image?: { src: string; alt: string; fit?: "contain" }; stickyLead?: boolean; headingLevel?: 2 | 3; period?: boolean }) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return <section id={id} className={`${shared.section} ${sage ? shared.sage : shared.white}`} aria-labelledby={`${id}-title`}><div className={`container ${styles.contentSplit}`}>
    <div className={`${styles.sectionLead}${stickyLead ? ` ${follow.lead}` : ""}`}><span className="eyebrow">{eyebrow ?? "Naši mali, veliki koraci"}</span><Heading id={`${id}-title`}>{title}{period && <span className="accent-dot">.</span>}</Heading>{image && <figure className={styles.sectionPhoto}><Image src={image.src} alt={image.alt} width={1000} height={667} sizes="(max-width: 750px) 90vw, 400px" style={image.fit ? { objectFit: image.fit } : undefined} /></figure>}</div>
    <div className={styles.prose}>{children}</div>
  </div></section>;
}

export function InfoCards({ items }: { items: { title: string; text: string; icon?: IconName }[] }) {
  return <div className={styles.infoCards}>{items.map(item => <article className={styles.infoCard} key={item.title}>{item.icon && <span className={styles.cardIcon}><Icon name={item.icon} /></span>}<h3>{item.title}</h3><p>{item.text}</p></article>)}</div>;
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return <div className={styles.faq}>{items.map(item => <details key={item.question}><summary>{item.question}<Icon name="chevron" /></summary><p>{item.answer}</p></details>)}</div>;
}

export function RelatedLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<Icon name="arrow" /></Link>;
}

