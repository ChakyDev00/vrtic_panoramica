"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { PresentationLink } from "./presentation-link";
import { PanoramicaLogo } from "./panoramica-logo";
import { aboutLinks, lifeLinks, type SitePage } from "./site-pages";

export function Header({ page = "home" }: { page?: SitePage }) {
  const sectionHref = (id: string) => page === "home" ? `#${id}` : `/#${id}`;
  const navigationId = page === "home" ? "mobile-navigation" : "contact-mobile-navigation";
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
        headerRef.current?.querySelectorAll("details[open]").forEach((el) => el.removeAttribute("open"));
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const openDetail = Array.from(headerRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]") ?? []).find(detail => detail.getClientRects().length > 0);
      if (openDetail) { openDetail.open = false; openDetail.querySelector("summary")?.focus(); }
      else if (menuOpen) { setMenuOpen(false); toggleRef.current?.focus(); }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [menuOpen]);
  function onNavigate() {
    setMenuOpen(false);
    headerRef.current?.querySelectorAll("details[open]").forEach((el) => el.removeAttribute("open"));
  }
  return <header ref={headerRef} className={`site-header${compact ? " is-compact" : ""}`}>
    <div className="header-inner container">
      <Link href={page === "home" ? "#pocetna" : "/"} className="brand" aria-label="Panoramica, početna stranica" onClick={onNavigate}><PanoramicaLogo preload /></Link>
      <nav className="desktop-nav" aria-label="Glavna navigacija">
        <details className="nav-dropdown"><summary data-current={aboutLinks.some(link => link.page === page) || page === "eco" || undefined}>O vrtiću <Icon name="chevron" /></summary><div className="dropdown-panel">{aboutLinks.map(link => <Link key={link.page} href={link.href} onClick={onNavigate} aria-current={page === link.page ? "page" : undefined}>{link.label}</Link>)}</div></details>
        <Link href={sectionHref("programi")} onClick={onNavigate} aria-current={page === "program" || page === "clil" ? "location" : undefined}>Programi</Link>
        <details className="nav-dropdown"><summary data-current={lifeLinks.some(link => link.page === page) || undefined}>Život u vrtiću <Icon name="chevron" /></summary><div className="dropdown-panel">{lifeLinks.map(link => <Link key={link.page} href={link.href} onClick={onNavigate} aria-current={page === link.page ? "page" : undefined}>{link.label}</Link>)}</div></details>
        <Link href="/kontakt/" onClick={onNavigate} aria-current={page === "contact" ? "page" : undefined}>Kontakt</Link>
      </nav>
      <PresentationLink className="button button-primary header-cta" href="tel:+38162595662">Pozovite nas</PresentationLink>
      <button className="menu-toggle" ref={toggleRef} type="button" aria-label={menuOpen ? "Zatvori navigaciju" : "Otvori navigaciju"} aria-expanded={menuOpen} aria-controls={navigationId} onClick={() => menuOpen ? onNavigate() : setMenuOpen(true)}><Icon name={menuOpen ? "close" : "menu"} /></button>
    </div>
    <nav id={navigationId} className="mobile-nav" aria-label="Navigacija za telefon" hidden={!menuOpen}>
      <details className="mobile-nav-group" name={navigationId}>
        <summary data-current={aboutLinks.some(link => link.page === page) || page === "eco" || undefined}>O vrtiću<Icon name="chevron" /></summary>
        <div className="mobile-submenu">{aboutLinks.map(link => <Link key={link.page} href={link.href} onClick={onNavigate} aria-current={page === link.page ? "page" : undefined}>{link.label}<Icon name="arrow" /></Link>)}</div>
      </details>
      <Link href={sectionHref("programi")} onClick={onNavigate} aria-current={page === "program" || page === "clil" ? "location" : undefined}>Programi<Icon name="arrow" /></Link>
      <details className="mobile-nav-group" name={navigationId}>
        <summary data-current={lifeLinks.some(link => link.page === page) || undefined}>Život u vrtiću<Icon name="chevron" /></summary>
        <div className="mobile-submenu">{lifeLinks.map(link => <Link key={link.page} href={link.href} onClick={onNavigate} aria-current={page === link.page ? "page" : undefined}>{link.label}<Icon name="arrow" /></Link>)}</div>
      </details>
      <Link href="/kontakt/" onClick={onNavigate} aria-current={page === "contact" ? "page" : undefined}>Kontakt<Icon name="arrow" /></Link>
      <PresentationLink href="tel:+38162595662" className="button button-primary mobile-cta"><Icon name="phone" />Pozovite nas</PresentationLink>
    </nav>
  </header>;
}
