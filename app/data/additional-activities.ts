export type AdditionalActivity = {
  id: string;
  title: string;
  eyebrow: string;
  image?: { src: string; alt: string; fit?: "contain" };
  paragraphs: string[];
  highlights?: string[];
  link?: { href: string; label: string };
};

// These descriptions are adapted from the archive; sources are in docs/ASSETS.md.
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
    title: "Posete kulturnim ustanovama",
    eyebrow: "Susreti sa umetnošću i pričama",
    image: { src: "/images/gallery-demo/storytime.webp", alt: "Vaspitačica čita slikovnicu grupi dece" },
    paragraphs: [
      "Pozorišta, muzeji, izložbe i biblioteke otvaraju nove teme za dečja pitanja. Susret sa predstavom, umetničkim delom ili knjigom nastavljamo razgovorom i stvaralaštvom u grupi.",
      "Biramo sadržaje bliske dečjem uzrastu i interesovanjima. Konkretan program posete i organizacione detalje porodice dobijaju pre odlaska.",
    ],
    highlights: ["Pozorišne priče kao podsticaj za igru uloga.", "Predmeti i umetnička dela kao povod za istraživanje.", "Biblioteke kao mesta susreta sa knjigama i čitanjem."],
    link: { href: "/vise-od-vrtica/nasa-mala-biblioteka/", label: "Zavirite u našu malu biblioteku" },
  },
  {
    id: "montessori-program",
    title: "Montessori program",
    eyebrow: "Samostalnost počinje malim izborima",
    image: { src: "/images/activities/montessori.webp", alt: "Svetla soba sa niskim stolovima, stolicama i policama prilagodjenim deci" },
    paragraphs: [
      "Program zasnovan na pedagogiji Marije Montessori daje detetu prostor da bira, istražuje i uči kroz sopstvenu aktivnost. Pripremljeno okruženje i materijali dostupni detetu podržavaju samostalno otkrivanje i rad njegovim tempom.",
      "Vaspitači sa dodatnom edukacijom iz Montessori pedagogije prate interesovanja dece i pružaju podršku kada je potrebna. Cilj je razvoj samostalnosti, kreativnosti, emocionalne stabilnosti i osetljivosti za druge.",
    ],
    highlights: ["Okruženje uredjeno po meri deteta.", "Izbor aktivnosti u skladu sa interesovanjima.", "Veštine za svakodnevni život, saradnju i samostalnost."],
  },
  {
    id: "ekoloske-aktivnosti",
    title: "Ekološke aktivnosti",
    eyebrow: "Mali koraci za prirodu",
    image: { src: "/images/activities/eko-sadnja.webp", alt: "Deca sa odraslom osobom sade biljke u dvorištu vrtića" },
    paragraphs: [
      "Brigu o prirodi povezujemo sa iskustvima koja su deci bliska: sadnjom, uredjivanjem dvorišta, posmatranjem okoline i stvaranjem od prirodnih i reciklažnih materijala. Eko-patrole istražuju okruženje i sa vaspitačima razgovaraju o uočenim problemima.",
      "U našim dosadašnjim aktivnostima našli su se Dan planete Zemlje, Dani Beograda, „Eko putovanje oko sveta” povodom Svetskog dana zaštite životne sredine i Svetski dan okeana. Novogodišnja eko-predstava podsetila nas je zašto treba čuvati i saditi prirodne jelke.",
    ],
    highlights: ["Sadnja cveća, povrća, začinskog i lekovitog bilja.", "Eko-patrole i razgovori o očuvanju okoline.", "Predstave, kreativne radionice i obeležavanje ekoloških datuma."],
    link: { href: "/vise-od-vrtica/eko-skola/", label: "Više o našoj medjunarodnoj Eko-školi" },
  },
  {
    id: "interaktivna-soba",
    title: "Interaktivna soba",
    eyebrow: "Prostor koji poziva na istraživanje",
    image: { src: "/images/activities/interaktivna-soba.webp", alt: "Prikaz Eko interaktivne sobe Panoramice sa decom i tematski uredjenim prostorom", fit: "contain" },
    paragraphs: [
      "Eko interaktivna soba donosi drugačiji doživljaj prostora i priliku za zajedničko otkrivanje. Tematsko okruženje povezuje igru, druženje i istraživanje u okviru našeg eko-pristupa.",
      "Sadržaje i način korišćenja prilagodjavamo grupi i dečjim interesovanjima. Naš tim može da vam predstavi prostor i objasni kako se uključuje u aktivnosti dece.",
    ],
    highlights: ["Tematski prostor za igru i istraživanje.", "Zajednički doživljaji sa drugarima.", "Aktivnosti koje prate interesovanja grupe."],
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
    title: "Likovna radionica „Veseli prstići”",
    eyebrow: "Izborna radionica malih stvaralaca",
    image: { src: "/images/activities/veseli-prstici.webp", alt: "Crtež kuće okružen flomasterima, bojicama i priborom za likovno stvaranje" },
    paragraphs: [
      "Likovna radionica „Veseli prstići” realizuje se jednom nedeljno i pruža deci priliku da kroz različite materijale i likovne tehnike razvijaju svoje umetničke sposobnosti, maštu i kreativnost.",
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
    id: "folklor",
    title: "Folklor",
    eyebrow: "Tradicija kroz muziku i pokret",
    paragraphs: [
      "Folklorne radionice realizuju se dva puta nedeljno i pružaju deci priliku da se upoznaju sa bogatstvom naše tradicije, narodnim igrama, muzikom i običajima, razvijajući ljubav prema kulturnom nasledju.",
      "Učenjem osnovnih koraka narodnih igara i jednostavnih koreografija podstičemo razvoj koordinacije pokreta, osećaja za ritam, ravnoteže, pravilnog držanja tela i prostorne orijentacije.",
      "Kroz zajedničku igru deca razvijaju samopouzdanje, disciplinu, medjusobnu saradnju i osećaj pripadnosti grupi.",
      "Na ovaj način, kroz radost pokreta, muziku i druženje, negujemo poštovanje prema tradiciji i kulturnim vrednostima koje se prenose sa generacije na generaciju.",
    ],
  },
];
