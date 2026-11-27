export type SitePage = "home" | "contact" | "about" | "locations" | "team" | "food" | "day" | "eco" | "program" | "clil" | "news" | "gallery" | "experience" | "parents" | "enrollment" | "salt" | "library" | "activities" | "projects";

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

export const aboutLinks = [
  { page: "about", href: "/o-vrticu/", label: "O nama" },
  { page: "locations", href: "/objekti/", label: "Objekti i prostor" },
  { page: "team", href: "/nas-tim/", label: "Naš tim" },
  { page: "team", href: "/nas-tim/#postani-deo-naseg-tima", label: "Postani deo tima" },
] as const;

export const lifeLinks = [
  { page: "day", href: "/jedan-dan-u-panoramici/", label: "Jedan dan u Panoramici" },
  { page: "food", href: "/ishrana/", label: "Ishrana u vrtiću" },
  { page: "news", href: "/novosti/", label: "Aktuelnosti iz vrtića" },
  { page: "gallery", href: "/galerija/", label: "Foto i video galerija" },
] as const;

export const parentLinks = [
  { page: "parents", href: "/kutak-za-roditelje/", label: "Kutak za roditelje" },
  { page: "enrollment", href: "/upis/", label: "Upis" },
] as const;

export const moreLinks: readonly NavigationLink[] = [
  { page: "eco", href: "/eko-skola/", label: "Medjunarodna Eko-škola" },
  { page: "clil", href: "/clil/", label: "CLIL metoda" },
  { page: "salt", href: "/slana-soba/", label: "Slana soba" },
  { page: "library", href: "/nas-svet/biblioteka/", label: "Naša mala biblioteka" },
  { page: "activities", href: "/dodatne-aktivnosti/", label: "Dodatne aktivnosti" },
  { page: "projects", href: "/projekti-i-dogadjaji/", label: "Projekti i dogadjaji" },
];

export const navigationGroups: readonly NavigationGroup[] = [
  { id: "about", label: "O vrtiću", links: aboutLinks },
  { id: "life", label: "Život u vrtiću", links: lifeLinks },
  { id: "more", label: "Više od vrtića", links: moreLinks },
  { id: "parents", label: "Kutak za roditelje", links: parentLinks },
] as const;
