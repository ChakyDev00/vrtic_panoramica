export type SitePage = "home" | "contact" | "about" | "locations" | "food" | "eco" | "program" | "clil" | "news" | "gallery";

export const aboutLinks = [
  { page: "about", href: "/o-vrticu/", label: "Naš mali svet" },
  { page: "locations", href: "/objekti/", label: "Naša dva objekta" },
  { page: "food", href: "/ishrana/", label: "Ishrana" },
] as const;

export const lifeLinks = [
  { page: "news", href: "/novosti/", label: "Novosti i priče" },
  { page: "gallery", href: "/galerija/", label: "Galerija" },
] as const;
