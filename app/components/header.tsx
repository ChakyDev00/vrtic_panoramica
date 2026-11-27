"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { PresentationLink } from "./presentation-link";
import { PanoramicaLogo } from "./panoramica-logo";
import { educationLabel, navigationGroups, type SitePage } from "./site-pages";

export function Header({ page = "home" }: { page?: SitePage }) {
  const navigationId = "mobile-navigation";
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const programHref = page === "home" ? "#programi" : "/#programi";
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
        headerRef.current?.querySelectorAll("details[open]").forEach(el => el.removeAttribute("open"));
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const detail = Array.from(headerRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]") ?? []).find(el => el.getClientRects().length > 0);
      if (detail) { detail.open = false; detail.querySelector("summary")?.focus(); }
      else if (menuOpen) { setMenuOpen(false); toggleRef.current?.focus(); }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [menuOpen]);
  function onNavigate() {
    setMenuOpen(false);
    headerRef.current?.querySelectorAll("details[open]").forEach(el => el.removeAttribute("open"));
  }
  function groupCurrent(group: typeof navigationGroups[number]) {
    return group.links.some(link => link.page === page) || (group.id === "more" && page === "experience");
  }
  function groupMenu(group: typeof navigationGroups[number], mobile: boolean) {
    return <details key={group.id} className={mobile ? "mobile-nav-group" : "nav-dropdown"} name={mobile ? navigationId : "desktop-navigation"}>
      <summary data-current={groupCurrent(group) || undefined}>{group.label}<Icon name="chevron" /></summary>
      <div className={mobile ? "mobile-submenu" : "dropdown-panel"}>{group.links.map(link => <Link key={link.href} href={link.href} onClick={onNavigate} aria-current={page === link.page && !link.href.includes("#") ? "page" : undefined}>{link.label}{mobile && <Icon name="arrow" />}</Link>)}</div>
    </details>;
  }
  function navigation(mobile: boolean) {
    return <>
      {groupMenu(navigationGroups[0], mobile)}
      <Link href={programHref} onClick={onNavigate} aria-current={page === "program" ? "location" : undefined}>{educationLabel}{mobile && <Icon name="arrow" />}</Link>
      {groupMenu(navigationGroups[1], mobile)}
      {groupMenu(navigationGroups[2], mobile)}
      {groupMenu(navigationGroups[3], mobile)}
      <Link href="/kontakt/" onClick={onNavigate} aria-current={page === "contact" ? "page" : undefined}>Kontakt{mobile && <Icon name="arrow" />}</Link>
    </>;
  }
  return <header id={page === "home" ? "pocetna" : page === "contact" ? "kontakt-vrh" : "page-top"} ref={headerRef} className={`site-header${compact ? " is-compact" : ""}`}>
    <div className="header-inner container">
      <Link href="/" className="brand" aria-label="Panoramica, početna stranica" onClick={onNavigate}><PanoramicaLogo preload /></Link>
      <nav className="desktop-nav" aria-label="Glavna navigacija">{navigation(false)}</nav>
      <PresentationLink className="button button-primary header-cta" href="tel:+38162595662">Pozovite nas</PresentationLink>
      <button className="menu-toggle" ref={toggleRef} type="button" aria-label={menuOpen ? "Zatvori navigaciju" : "Otvori navigaciju"} aria-expanded={menuOpen} aria-controls={navigationId} onClick={() => menuOpen ? onNavigate() : setMenuOpen(true)}><Icon name={menuOpen ? "close" : "menu"} /></button>
    </div>
    <nav id={navigationId} className="mobile-nav" aria-label="Navigacija za telefon" hidden={!menuOpen}>
      {navigation(true)}
      <PresentationLink href="tel:+38162595662" className="button button-primary mobile-cta"><Icon name="phone" />Pozovite nas</PresentationLink>
    </nav>
  </header>;
}
