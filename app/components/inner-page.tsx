import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { ContactCta } from "./contact-cta";
import { HomeMotion } from "./motion";
import { LeafDoodle, SunDoodle } from "./icons";
import type { SitePage } from "./site-pages";
import styles from "./inner-page.module.css";

export function InnerPage({ page, children }: { page: Exclude<SitePage, "home" | "contact">; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#page-content">Predji na sadržaj</a>
    <Header page={page} />
    <main id="page-content" className={styles.page}>
      {children}
      <ContactCta id="upoznajte-nas" />
    </main>
    <Footer page={page} />
    <HomeMotion />
  </>;
}

export function InnerPageLoading({ page }: { page: Exclude<SitePage, "home" | "contact"> }) {
  return <InnerPage page={page}>
    <section className={styles.intro} aria-busy="true" aria-label="Učitavanje stranice">
      <div className="container"><div className={styles.heading}>
        <h1>Učitavanje stranice…</h1>
        <p role="status">Sadržaj će uskoro biti prikazan.</p>
      </div></div>
    </section>
  </InnerPage>;
}

export function PageIntro({ label, eyebrow, title, children, parent }: { label: string; eyebrow: string; title: ReactNode; children?: ReactNode; parent?: { label: string; href?: string } }) {
  return <section className={styles.intro} aria-labelledby="page-title"><div className="container">
    <nav className={styles.breadcrumb} aria-label="Putanja stranice"><Link href="/">Početna</Link><span aria-hidden="true">/</span>{parent && <>{parent.href ? <Link href={parent.href}>{parent.label}</Link> : <span>{parent.label}</span>}<span aria-hidden="true">/</span></>}<span aria-current="page">{label}</span></nav>
    <div className={styles.heading}><LeafDoodle className={styles.introLeaf} /><SunDoodle className={styles.introSun} /><span className="eyebrow">{eyebrow}</span><h1 id="page-title">{title}</h1>{children && <p>{children}</p>}</div>
  </div></section>;
}

export function Underline({ children, period = true }: { children: ReactNode; period?: boolean }) {
  return <span className={styles.underlined}>{children}{period && "."}<svg viewBox="0 0 480 20" preserveAspectRatio="none" aria-hidden="true"><path d="M5 14Q210-4 475 9M42 20Q255 7 435 16" /></svg></span>;
}
