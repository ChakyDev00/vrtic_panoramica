import { siteRoutes } from "../../lib/site-routes";

export type SitePage = "home" | "contact" | "about" | "locations" | "groups" | "team" | "food" | "day" | "eco" | "education" | "program" | "clil" | "news" | "gallery" | "experience" | "parents" | "enrollment" | "salt" | "library" | "activities" | "projects" | "charities";

export type NavigationLink = {
  page: SitePage;
  href: string;
  label: string;
};

export type NavigationGroup = {
  id: string;
  label: string;
  links: readonly NavigationLink[];
};

export const educationLabel = "Vaspitno-obrazovni rad";

export const educationLinks = [
  { page: "education", href: siteRoutes.education, label: educationLabel },
  { page: "activities", href: `${siteRoutes.activities}#redovne-aktivnosti`, label: "Redovne aktivnosti" },
  { page: "activities", href: `${siteRoutes.activities}#dodatne-izborne-aktivnosti`, label: "Dodatne aktivnosti" },
  { page: "projects", href: siteRoutes.projects, label: "Priredbe i događaji" },
] as const;

export const aboutLinks = [
  { page: "about", href: siteRoutes.about, label: "O nama" },
  { page: "locations", href: siteRoutes.locations, label: "Objekti i prostor" },
  { page: "groups", href: siteRoutes.groups, label: "Grupe" },
  { page: "team", href: siteRoutes.team, label: "Naš tim" },
  { page: "team", href: `${siteRoutes.team}#postani-deo-naseg-tima`, label: "Postani deo tima" },
] as const;

export const lifeLinks = [
  { page: "day", href: siteRoutes.day, label: "Jedan dan u Panoramici" },
  { page: "food", href: siteRoutes.food, label: "Ishrana u vrtiću" },
  { page: "news", href: siteRoutes.news, label: "Aktuelnosti iz vrtića" },
] as const;

export const galleryLink: NavigationLink = { page: "gallery", href: siteRoutes.gallery, label: "Galerija" };

export const parentLinks = [
  { page: "parents", href: siteRoutes.parents, label: "Kutak za roditelje" },
  { page: "enrollment", href: siteRoutes.enrollment, label: "Upis" },
] as const;

export const moreLinks: readonly NavigationLink[] = [
  { page: "eco", href: siteRoutes.eco, label: "Medjunarodna Eko-škola" },
  { page: "clil", href: siteRoutes.clil, label: "CLIL metoda" },
  { page: "salt", href: siteRoutes.salt, label: "Slana soba" },
  { page: "library", href: siteRoutes.library, label: "Naša mala biblioteka" },
  { page: "charities", href: siteRoutes.charities, label: "Humanitarne akcije" },
];

export const navigationItems: readonly (NavigationGroup | NavigationLink)[] = [
  { id: "about", label: "O vrtiću", links: aboutLinks },
  { id: "education", label: educationLabel, links: educationLinks },
  { id: "more", label: "Više od vrtića", links: moreLinks },
  { id: "life", label: "Život u vrtiću", links: lifeLinks },
  galleryLink,
  { id: "parents", label: "Kutak za roditelje", links: parentLinks },
  { page: "contact", href: siteRoutes.contact, label: "Kontakt" },
] as const;

export const navigationGroups = navigationItems.filter((item): item is NavigationGroup => "links" in item);
