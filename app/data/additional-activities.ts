import { siteRoutes } from "../../lib/site-routes";

export type AdditionalActivity = {
  id: string;
  title: string;
  eyebrow: string;
  image?: { src: string; alt: string; fit?: "contain" };
  paragraphs: string[];
  highlights?: string[];
  sections?: {
    title: string;
    paragraphs: string[];
    highlights?: string[];
  }[];
  link?: { href: string; label: string };
};

// Archive descriptions are supplemented by user-supplied copy; see PRD.md and docs/ASSETS.md.
export const otherActivities: AdditionalActivity[] = [
  {
    id: "nocenja-u-vrticu",
    title: "Noćenja u vrtiću",
    eyebrow: "Poznati drugari, jedna posebna noć",
    image: { src: "/images/experiences/sleepover.webp", alt: "Dete spava zagrljeno sa plišanim medvedom" },
    paragraphs: [
      "Prespavanjac pretvara poznati vrtić u malu večernju avanturu. Druženje sa drugarima nastavlja se kroz mirniju igru, omiljene priče i zajedničke rituale pred spavanje.",
      "Priprema počinje razgovorom sa detetom i porodicom. Poštujemo detetovu spremnost, navike i osećaj sigurnosti, uz podršku poznatih odraslih.",
    ],
    highlights: ["Dogovor o uzrastu i spremnosti deteta za noćenje.", "Razmena informacija o navikama i večernjoj rutini.", "Plan večeri i spisak potrebnih stvari porodica dobija unapred."],
  },
  {
    id: "izleti-i-ekskurzije",
    title: "Izleti i ekskurzije",
    eyebrow: "Učenje se nastavlja izvan vrtića",
    image: { src: "/images/gallery-demo/nature-discovery.webp", alt: "Dete posmatra biljke tokom istraživanja prirode" },
    paragraphs: [
      "Izleti, putovanja i boravak u prirodi obogaćuju iskustva dece i povezuju ono što istražujemo u vrtiću sa svetom oko nas. Nova mesta upoznajemo zajedno, kroz druženje, posmatranje i igru.",
      "Destinaciju i tok aktivnosti prilagodjavamo grupi. Pre polaska porodice dobijaju informacije o organizaciji, pratnji, potrebnoj pripremi i uslovima učešća.",
    ],
    highlights: ["Istraživanje prirode i novih mesta sa vršnjacima.", "Dogovor sa porodicom pre svakog polaska.", "Posle povratka utiske delimo kroz razgovor, crtež i igru."],
  },
  {
    id: "posete-kulturnim-ustanovama",
    title: "Učenje i istraživanje van granica vrtića",
    eyebrow: "Učenje kroz neposredno iskustvo",
    image: { src: "/images/gallery-demo/storytime.webp", alt: "Vaspitačica čita slikovnicu grupi dece" },
    paragraphs: [
      "U našem vrtiću verujemo da se učenje ne odvija samo u vrtićkom prostoru, već da deca kroz neposredno iskustvo, istraživanje i upoznavanje okruženja stiču nova znanja i veštine.",
    ],
    sections: [
      {
        title: "Zimovanja i proletovanja",
        paragraphs: [
          "U saradnji sa agencijom „Moj super raspust“, organizujemo zimovanja i proletovanja tokom kojih deca imaju priliku da sa svojim drugarima borave u prirodi, druže se, osamostaljuju i stvaraju nezaboravne uspomene. Destinacije koje posećujemo su Goč, Tara, Srebrno jezero, Gostilje, Guča i druge.",
        ],
      },
      {
        title: "Istraživanje neposrednog okruženja i boravak u prirodi",
        paragraphs: [
          "U okviru projekata i svakodnevnih aktivnosti organizujemo različite oblike učenja van vrtića:",
        ],
        highlights: [
          "Šetnje i upoznavanje neposrednog okruženja",
          "Posete pijaci, štampariji, pekari…",
          "Boravak i istraživanje u Banjičkoj šumi",
          "Sportske dane na Košutnjaku",
          "Posete Botaničkoj bašti, Kalemegdanu, Avali, Malom Dunavu, Eko-selu i rekreativnom centru „Gogijev Bora Lavirint“ u Batočini",
        ],
      },
      {
        title: "Posete muzejima i kulturnim ustanovama",
        paragraphs: [
          "Deca kroz posete kulturnim i obrazovnim ustanovama proširuju svoja znanja, upoznaju kulturno nasleđe i razvijaju radoznalost. Posećujemo:",
        ],
        highlights: [
          "Muzej nauke i tehnike",
          "Muzej Nikole Tesle",
          "Narodni muzej",
          "Etnografski muzej",
          "Kolarac",
          "Pedagoški muzej",
        ],
      },
      {
        title: "Pozorišne aktivnosti i filmska kultura",
        paragraphs: [
          "Negujemo ljubav prema umetnosti, pozorištu i filmu kroz:",
        ],
        highlights: [
          "Odlazak u Pozorište „Puž“",
          "Posete Malom pozorištu „Duško Radović“",
          "Odlazak u bioskop",
          "Gostovanja pozorišnih predstava u našem vrtiću",
        ],
      },
    ],
  },
];

// Supplied by the user on 2 December 2026; the third image defines this split.
export const regularActivities: AdditionalActivity[] = [
  {
    id: "casovi-engleskog-jezika",
    title: "Radionice engleskog po CLIL metodi",
    eyebrow: "Nove reči u poznatim situacijama",
    image: { src: "/images/activities/engleski.webp", alt: "Dete uz podršku odrasle osobe piše u svesci pored knjiga i pribora" },
    paragraphs: [
      "Kroz CLIL metodu povezujemo engleski jezik sa igrom, istraživanjem i svakodnevnim aktivnostima. Nove reči i izrazi dobijaju smisao kroz iskustva i teme koje su deci bliske.",
      "Pesmice, priče, pokret i stvaralačke aktivnosti pružaju priliku da deca slušaju, razumeju i postepeno koriste engleski. Sadržaj i podršku prilagodjavamo uzrastu, interesovanjima i razvojnim mogućnostima dece.",
    ],
    link: { href: "/vise-od-vrtica/clil/", label: "Upoznajte našu CLIL metodu" },
  },
  {
    id: "ritmika",
    title: "Ritmika",
    eyebrow: "Ritam koji pokreće igru",
    image: { src: "/images/activities/ritmika.webp", alt: "Dete se igra na travi i visi naglavačke" },
    paragraphs: [
      "Kroz pokret uz muziku deca istražuju ritam i povezuju ono što čuju sa načinom na koji se kreću. Ritmika spaja ples, koordinaciju i uživanje u zajedničkoj aktivnosti.",
      "Igre pokreta pružaju priliku za razvijanje osećaja za ritam, uskladjivanje pokreta i pažnju prema držanju tela, u opuštenoj i razigranoj atmosferi.",
    ],
    highlights: ["Povezivanje muzike i pokreta.", "Razvijanje koordinacije i osećaja za ritam.", "Druženje, opuštanje i radost zajedničkog plesa."],
  },
  {
    id: "u-svetu-pesama",
    title: "Muzičke radionice",
    eyebrow: "Slušamo, pevamo, otkrivamo",
    image: { src: "/images/activities/u-svetu-pesama.webp", alt: "Odrasla osoba svira gitaru dok deca učestvuju u muzičkoj aktivnosti" },
    paragraphs: [
      "Muzičko obrazovanje od najranijeg uzrasta ima značajnu ulogu u celovitom razvoju deteta. Kroz pevanje, slušanje muzike i muzičke igre podstičemo razvoj muzikalnosti, sluha, osećaja za ritam, pažnje i kreativnosti.",
      "Muzičke radionice realizuju se u okviru celodnevnog boravka, dva puta nedeljno u vrtićkim grupama i jednom nedeljno u starijim jaslenim grupama. Aktivnosti su prilagodjene uzrastu, interesovanjima i razvojnim mogućnostima dece.",
      "Deca imaju priliku da pevaju u horu, upoznaju različite muzičke žanrove i instrumente, usvajaju osnovne muzičke pojmove i istražuju svet zvukova.",
      "Kroz zajedničko muziciranje negujemo slobodu izražavanja, razvijamo samopouzdanje, saradnju i osećaj pripadnosti grupi, stvarajući temelje za trajnu ljubav prema muzici i umetnosti.",
    ],
  },
  {
    id: "korektivna-gimnastika",
    title: "Korektivna gimnastika",
    eyebrow: "Prostor za pokret i zdrave navike",
    image: { src: "/images/activities/gimnastika.webp", alt: "Dvoje dece vežba čučnjeve na prostirkama sa ispruženim rukama" },
    paragraphs: [
      "U vrtiću Panoramica posebnu pažnju posvećujemo fizičkom razvoju dece i usvajanju zdravih životnih navika od najranijeg uzrasta.",
      "Korektivna gimnastika realizuje se dva puta nedeljno, u prostranoj i adekvatno opremljenoj sportskoj sali našeg vrtića.",
      "Kroz pažljivo osmišljene vežbe i motoričke aktivnosti podstičemo pravilno držanje tela, jačanje muskulature, razvoj koordinacije, ravnoteže, fleksibilnosti i prostorne orijentacije.",
      "Aktivnosti su prilagodjene uzrastu i razvojnim mogućnostima dece, sa posebnim akcentom na prevenciju posturalnih nepravilnosti, razvoj motoričkih sposobnosti i negovanje ljubavi prema fizičkoj aktivnosti.",
      "Kroz zajedničko vežbanje deca razvijaju samopouzdanje, istrajnost, socijalne veštine i timski duh, stvarajući temelje za zdrav i aktivan način života.",
    ],
  },
  {
    id: "emocionalni-razvoj",
    title: "Radionice za podsticanje emocionalnog razvoja",
    eyebrow: "Razumemo osećanja, gradimo sigurnost",
    paragraphs: [
      "U našem vrtiću posebnu pažnju posvećujemo emocionalnom razvoju deteta, jer verujemo da su samopouzdanje i unutrašnja sigurnost temelj srećnog odrastanja. Kroz redovne radionice koje vodi pedagog vrtića, pomažemo deci da prepoznaju, razumeju i na zdrav način izraze svoja osećanja, razvijajući empatiju i veštine za uspešno funkcionisanje u grupi.",
      "Sve to deca usvajaju spontano – kroz terapeutske priče, glumu, dramatizaciju, interaktivne igre i crtanje. U sigurnom i podsticajnom okruženju, mališani uče kako da grade zdrave odnose sa vršnjacima i spremno dočekaju sve izazove odrastanja.",
    ],
  },
];

export const electiveActivities: AdditionalActivity[] = [
  {
    id: "veseli-prstici",
    title: "Likovna radionica",
    eyebrow: "Izborna radionica malih stvaralaca",
    image: { src: "/images/activities/veseli-prstici.webp", alt: "Crtež kuće okružen flomasterima, bojicama i priborom za likovno stvaranje" },
    paragraphs: [
      "Likovna radionica realizuje se jednom nedeljno i pruža deci priliku da kroz različite materijale i likovne tehnike razvijaju svoje umetničke sposobnosti, maštu i kreativnost.",
      "Kroz crtanje, slikanje, modelovanje i istraživanje različitih materijala podstičemo razvoj fine motorike, koordinacije oka i ruke, koncentracije i estetskog senzibiliteta.",
      "Poseban akcenat stavljamo na slobodu likovnog izražavanja, originalnost i uvažavanje individualnosti svakog deteta. Negujemo radost stvaranja i ohrabrujemo decu da istražuju, eksperimentišu i na autentičan način izražavaju svoje ideje, osećanja i doživljaje sveta koji ih okružuje.",
    ],
  },
  {
    id: "sportic",
    title: "Sportić",
    eyebrow: "Izborni program, mnogo dobre energije",
    image: { src: "/images/activities/sportic.webp", alt: "Deca zajedno vežbaju na otvorenom sportskom terenu" },
    paragraphs: [
      "Sportske aktivnosti u okviru programa „Sportić” realizuju se dva puta nedeljno, sa ciljem podsticanja pravilnog fizičkog razvoja i negovanja ljubavi prema sportu od najranijeg uzrasta.",
      "Kroz raznovrsne sportske igre, poligone, takmičenja i vežbe, deca na zabavan način razvijaju krupnu motoriku, koordinaciju pokreta, spretnost, brzinu, ravnotežu i izdržljivost.",
      "Posebnu pažnju posvećujemo razvoju timskog i sportskog duha, poštovanju pravila, medjusobnoj saradnji i prihvatanju pobede i poraza.",
      "Aktivnosti su prilagodjene uzrastu i razvojnim mogućnostima dece, a njihov cilj je da kroz igru i radost pokreta deca razvijaju samopouzdanje, istrajnost i zdrave životne navike.",
    ],
  },
  {
    id: "hor-panoramica",
    title: "Hor Panoramica",
    eyebrow: "Naši glasovi, zajednička pesma",
    paragraphs: [
      "Hor Panoramica okuplja decu kroz radost zajedničkog pevanja. Uz pesme prilagodjene uzrastu, deca istražuju svoj glas, razvijaju sluh i osećaj za ritam i uče da slušaju jedni druge.",
      "Zajednička pesma pruža prostor za slobodno izražavanje, saradnju i jačanje samopouzdanja. Negujemo ljubav prema muzici i osećaj pripadnosti grupi, uz podršku i uvažavanje svakog deteta.",
    ],
  },
  {
    id: "vikend-kampovi-za-decu",
    title: "Vikend kampovi za decu",
    eyebrow: "Vikend za igru, druženje i otkrivanje",
    image: { src: "/images/experiences/camping.webp", alt: "Odrasla osoba i deca zajedno borave u šatoru" },
    paragraphs: [
      "Vikend kampovi za decu donose priliku za nova iskustva kroz igru, druženje i istraživanje. Zajedničke aktivnosti podstiču radoznalost, samostalnost i saradnju sa drugarima.",
      "Za aktuelne termine, mesto održavanja, uzrast i uslove učešća obratite se našem timu. Porodice pre polaska dobijaju plan aktivnosti i informacije o organizaciji i potrebnoj pripremi.",
    ],
    link: { href: siteRoutes.camps, label: "Upoznajte naše vikend kampove" },
  },
];
