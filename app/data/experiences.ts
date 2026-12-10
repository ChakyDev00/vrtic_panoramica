import { siteRoutes } from "../../lib/site-routes";

export const experiences = [
  {
    id: "clil",
    title: "CLIL metoda učenja",
    description: "Za decu od 4 do 6 godina: engleski učimo kroz igru, istraživanje i svakodnevne situacije, uz razumevanje i praktičnu upotrebu.",
    image: "/images/panoramica/news-adaptation.webp",
    imageAlt: "Dečje ruke istražuju šarena slova na tirkiznoj podlozi",
    href: "/vise-od-vrtica/clil/",
    color: "mint",
    isDemo: false,
  },
  {
    id: "eko-skola",
    title: "Eko Škola",
    description: "Nosilac smo medjunarodnog sertifikata. Brigu o prirodi razvijamo od malih nogu.",
    image: "/images/gallery-demo/planting.webp",
    imageAlt: "Deca sade biljku i istražuju zemlju",
    href: "/vise-od-vrtica/eko-skola/",
    color: "sage",
    isDemo: true,
  },
  {
    id: "dodatne-aktivnosti",
    title: "Aktivnosti",
    description: "Pokret, muzika, stvaranje i istraživanje. Upoznajte sve aktivnosti koje obogaćuju naš dan.",
    image: "/images/gallery-demo/painting.webp",
    imageAlt: "Deca slikaju tokom zajedničke kreativne aktivnosti",
    href: siteRoutes.activities,
    color: "peach",
    isDemo: true,
  },
  {
    id: "biblioteka",
    title: "Naša biblioteka",
    description: "U oba objekta naša mala biblioteka raste sa decom. Biramo i pozajmljujemo knjige za čitanje sa roditeljima, darujemo nove naslove i učimo da ih čuvamo.",
    image: "/images/library/biblioteka-1.webp",
    imageAlt: "Polica naše male biblioteke sa dečjim knjigama i slikovnicama",
    href: "/vise-od-vrtica/nasa-mala-biblioteka/",
    color: "yellow",
    isDemo: false,
  },
  {
    id: "projekti-i-dogadjaji",
    title: "Priredbe i događaji",
    description: "Priredbe, zajednička okupljanja i stvaranje. Prilike da deca podele svoje ideje i radost sa porodicama.",
    image: "/images/gallery-demo/celebration.webp",
    imageAlt: "Šareni baloni i ukrasi pripremljeni za zajedničku proslavu",
    href: "/vaspitno-obrazovni-rad/projekti-i-dogadjaji/",
    color: "mint",
    isDemo: true,
  },
] as const;

export const homeExperiences = experiences.map(experience => experience.id === "projekti-i-dogadjaji" ? {
  id: "emocionalni-razvoj",
  title: "Radionice za podsticanje emocionalnog razvoja",
  description: "Kroz priče, igru i crtanje, uz podršku pedagoga, deca uče da prepoznaju i izraze osećanja, razvijaju empatiju i grade samopouzdanje.",
  image: "/images/gallery-demo/storytime.webp",
  imageAlt: "Deca okupljena oko vaspitačice slušaju priču i učestvuju u razgovoru",
  href: `${siteRoutes.activities}#emocionalni-razvoj`,
  color: "mint",
  isDemo: true,
} as const : experience);

