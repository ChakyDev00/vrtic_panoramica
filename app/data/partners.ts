export type Partner = {
  id: string;
  name: string;
  description?: string;
  href?: string;
  logo?: { src: string; width: number; height: number };
};

// Add destinations here when partner links are supplied.
export const partners: Partner[] = [
  {
    id: "fiskulturko",
    name: "Fiskulturko",
    description: "Korektivna gimnastika",
    logo: { src: "/images/partners/fiskulturko-logo.webp", width: 560, height: 538 },
  },
  {
    id: "muzikarium",
    name: "Muzikarium",
    description: "Centar za muziku, pokret i kreativnost",
    logo: { src: "/images/partners/muzikarium-logo.webp", width: 700, height: 504 },
  },
  {
    id: "english-club",
    name: "English Club",
    href: "https://englishclub.rs/ko-smo-mi/",
    logo: { src: "/images/english-club-logo.png", width: 240, height: 89 },
  },
  {
    id: "malo-pozoriste",
    name: "Malo pozorište „Duško Radović“",
    href: "https://malopozoriste.co.rs/",
    logo: { src: "/images/partners/malo-pozoriste-logo.png", width: 142, height: 140 },
  },
  {
    id: "eco-schools",
    name: "Eco-Schools",
    href: "https://www.ecoschools.global/",
    logo: { src: "/images/eco-schools-logo.png", width: 500, height: 500 },
  },
  {
    id: "kucica-srece",
    name: "Kućica sreće",
    description: "Logoped",
    logo: { src: "/images/partners/kucica-srece-logo.webp", width: 560, height: 548 },
  },
  {
    id: "stvori",
    name: "Stvori",
    logo: { src: "/images/partners/stvori-logo.webp", width: 700, height: 271 },
  },
  {
    id: "vizim",
    name: "Vizim",
    description: "Medicinska ustanova",
    href: "https://www.vizim.co.rs/",
    logo: { src: "/images/vizim-logo.png", width: 500, height: 188 },
  },
];
