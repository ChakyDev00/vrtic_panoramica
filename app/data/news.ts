export type NewsSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
  quote?: string;
};

export type NewsPost = {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: NewsSection[];
};

// Presentation content. Dates and cover images retain the original archive's
// provenance; article bodies are demo copy, not a migration of those articles.
const demoPosts: NewsPost[] = [
  {
    slug: "slana-soba",
    title: "Slana soba",
    category: "Iz vrtića",
    publishedAt: "2024-02-06",
    image: "/images/panoramica/news-salt.webp",
    imageAlt: "Slana soba sa dečjim stolicama i igračkama",
    excerpt: "Zavirite u jedan drugačiji kutak Panoramice i upoznajte prostor kroz male detalje.",
    sections: [
      {
        id: "jedan-drugaciji-kutak",
        heading: "Jedan drugačiji kutak našeg sveta",
        paragraphs: ["Svaki prostor u vrtiću ima svoju priču. Neke upoznajemo kroz zajedničku igru, neke kroz razgovore, a neke najpre kroz fotografije i pitanja koja one pokreću. Ovde izdvajamo slanu sobu iz arhive Panoramice.", "Mala sedišta, igračke i neobična tekstura zidova čine je drugačijom od ostalih prostorija. Fotografija nam približava detalje ovog kutka i daje ideju kako jedna priča o prostoru može izgledati na novom sajtu."],
      },
      {
        id: "detalji-koji-pricaju",
        heading: "Detalji koji pričaju priču",
        paragraphs: ["Kada roditelj prvi put upoznaje vrtić, često ga zanimaju upravo mali detalji: kako izgleda prostor, šta se u njemu nalazi i kako je povezan sa ostatkom dečjeg dana. Fotografije i kratki opisi mogu biti lep početak tog razgovora."],
        items: ["Fotografija koja približava izgled prostora.", "Kratka priča o njegovoj nameni i mestu u vrtiću.", "Razgovor sa timom za dodatne informacije."],
      },
      {
        id: "nastavak-price",
        heading: "Nastavak priče pišemo zajedno",
        paragraphs: ["Za konačnu objavu tim vrtića dopuniće ovaj prikaz svojim tekstom, aktuelnim informacijama i odabranim fotografijama. Sadašnji tekst služi za pregled izgleda bloga i nije opis aktuelnog rasporeda ili načina korišćenja sobe.", "Još fotografija našeg malog sveta pronaći ćete u galeriji, a pitanja o prostorima možete podeliti sa nama putem Kontakt stranice."],
        quote: "Nekada je jedan mali detalj dovoljan da poželimo da upoznamo čitav prostor.",
      },
    ],
  },
  {
    slug: "prilagodjavanje-deteta-na-vrtic",
    title: "Prilagođavanje deteta na vrtić",
    category: "Za roditelje",
    publishedAt: "2020-06-03",
    image: "/images/panoramica/news-adaptation.webp",
    imageAlt: "Dečje ruke istražuju šarena slova",
    excerpt: "Nova sredina, nova lica i mali koraci ka osećaju pripadanja. Jedna priča o upoznavanju vrtića.",
    sections: [
      {
        id: "novo-poglavlje",
        heading: "Jedno novo poglavlje",
        paragraphs: ["Vrata nove sobe, šarene igračke i lica koja tek treba upoznati. Prvi susret sa vrtićem donosi mnogo novih utisaka, i detetu i porodici. U ovoj ilustrativnoj priči pratimo male trenutke upoznavanja jednog novog sveta.", "U početku pažnju možda privuče samo jedna igračka ili mesto kraj prozora. Sledeći susret donese poznat osmeh, pa novu igru i još jedno ime. Priča o pripadanju često se sastoji upravo od takvih sitnica."],
      },
      {
        id: "mali-poznati-trenuci",
        heading: "Mali, poznati trenuci",
        paragraphs: ["U našem zamišljenom danu, jutro počinje kratkim pozdravom. Na stolu čeka poznata slagalica, a vaspitač pamti koju je boju dete juče izabralo. Vremenom sasvim obični detalji postaju deo poznatog okruženja."],
        items: ["Pozdrav na ulazu i lice koje nas prepoznaje.", "Omiljeni kutak kome se vraćamo.", "Prva zajednička igra i novo drugarstvo.", "Razgovor porodice i vaspitača o malim utiscima dana."],
        quote: "Danas smo otkrili novi kutak. Sutra nas u njemu već čeka nešto poznato.",
      },
      {
        id: "porodica-i-vrtic",
        heading: "Porodica i vrtić u istoj priči",
        paragraphs: ["Roditelj poznaje male navike svog deteta, dok vaspitač upoznaje njegove trenutke u grupi. Kada razmenjuju zapažanja, zajedno stvaraju potpuniju sliku jednog dečjeg dana.", "Ovo je demo tekst za prikaz blog stranice. Konkretan dogovor o upoznavanju i boravku u vrtiću porodica pravi sa timom Panoramice, prema aktuelnoj organizaciji i potrebama deteta. Konačni tekst i informacije dostaviće vrtić."],
      },
    ],
  },
  {
    slug: "privrzenost-kao-oslonac-za-odrastanje",
    title: "Privrženost kao oslonac za odrastanje",
    category: "Za roditelje",
    publishedAt: "2020-06-03",
    image: "/images/panoramica/news-connection.webp",
    imageAlt: "Majka i dete u bliskom zagrljaju",
    excerpt: "O bliskosti, poverenju i svakodnevnim trenucima koje delimo dok dete upoznaje svet.",
    sections: [
      {
        id: "obicni-vazni-trenuci",
        heading: "Sasvim obični, važni trenuci",
        paragraphs: ["Zagrljaj na vratima, zajedničko listanje slikovnice ili priča tokom povratka kući. Kada razmišljamo o odrastanju, često se setimo upravo ovih malih, svakodnevnih trenutaka.", "U ovoj demo priči posmatramo bliskost kroz jednu zamišljenu svakodnevicu. Nema velikog događaja: samo dete koje želi da pokaže svoj crtež i odrasla osoba koja zastane da ga pogleda."],
      },
      {
        id: "zajednicka-otkrica",
        heading: "Prostor za zajednička otkrića",
        paragraphs: ["Na crtežu su sunce, kuća i jedan neobično veliki cvet. Dete objašnjava da je to cvet iz vrtića, samo što je danas narastao do oblaka. Razgovor odlazi dalje: o drugarima, igri i onome što bi sutra moglo da se nacrta."],
        quote: "Pogledaj šta sam danas napravio — mali poziv da podelimo jedan dečji svet.",
        items: ["Priča koju slušamo bez žurbe.", "Igra u kojoj zajedno smišljamo pravila.", "Slikovnica kojoj se vraćamo iznova.", "Mali doživljaj dana koji želimo da podelimo."],
      },
      {
        id: "price-koje-nastavljamo",
        heading: "Priče koje nastavljamo zajedno",
        paragraphs: ["I vrtić i porodica imaju svoje mesto u detetovim pričama. Jedna pesmica iz grupe nastavi se kod kuće, a pitanje iz porodične šetnje sutradan postane tema za igru sa drugarima.", "Tekst je ilustracija mogućeg sadržaja bloga, pripremljena za pregled sajta. Konačnu objavu i stručni sadržaj odabraće tim vrtića. Do tada, ova stranica pokazuje kako će se priče, fotografije i kratke poruke povezivati u jednu celinu."],
      },
    ],
  },
];

export const newsPosts = [...demoPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function newsHref(post: Pick<NewsPost, "slug">) {
  return `/novosti/${post.slug}/`;
}

export function formatNewsDate(date: string) {
  return new Intl.DateTimeFormat("sr-Latn-RS", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function readingMinutes(post: NewsPost) {
  const text = [post.excerpt, ...post.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.items ?? []), section.quote ?? ""])].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 180));
}
