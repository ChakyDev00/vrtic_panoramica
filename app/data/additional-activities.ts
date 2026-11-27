type AdditionalActivity = {
  id: string;
  title: string;
  eyebrow: string;
  image: { src: string; alt: string; fit?: "contain" };
  paragraphs: string[];
  highlights: string[];
  link?: { href: string; label: string };
};

// Adapted from Panoramica's activity pages; sources are recorded in docs/ASSETS.md.
// Timetables from the archive are intentionally not presented as current schedules.
export const additionalActivities: AdditionalActivity[] = [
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
    link: { href: "/nas-svet/biblioteka/", label: "Zavirite u našu malu biblioteku" },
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
    title: "U svetu pesama",
    eyebrow: "Slušamo, pevamo, otkrivamo",
    image: { src: "/images/activities/u-svetu-pesama.webp", alt: "Odrasla osoba svira gitaru dok deca učestvuju u muzičkoj aktivnosti" },
    paragraphs: [
      "Muzičke radionice uvode decu u svet melodija, zvukova i zajedničkog pevanja. Deca upoznaju različite vrste muzike, instrumente i prve muzičke pojmove kroz iskustvo i igru.",
      "Pevanje u grupi i horu pruža priliku da slušamo jedni druge, istražujemo sopstveni glas i razvijamo muzikalnost i sluh.",
    ],
    highlights: ["Zajedničko pevanje i iskustvo hora.", "Upoznavanje instrumenata i različitih muzičkih stilova.", "Prvi muzički pojmovi kroz slušanje i igru."],
  },
  {
    id: "casovi-engleskog-jezika",
    title: "Časovi engleskog jezika",
    eyebrow: "Nove reči u poznatim situacijama",
    image: { src: "/images/activities/engleski.webp", alt: "Dete uz podršku odrasle osobe piše u svesci pored knjiga i pribora" },
    paragraphs: [
      "Rano upoznavanje engleskog jezika odvija se po uzrasnim grupama, uz saradnika za nastavu jezika. Polazimo od srpskog i postepeno povećavamo prisustvo engleskog u komunikaciji sa decom.",
      "Pesmice, brojalice, brzalice i kratki dijalozi povezuju nove reči sa situacijama koje su deci bliske. Jezik se upoznaje kroz učestvovanje, ponavljanje i igru.",
    ],
    highlights: ["Rad prilagodjen uzrasnoj grupi.", "Reči i izrazi iz svakodnevnog dečjeg iskustva.", "Pesme, razgovor i igre kao podrška učenju."],
    link: { href: "/clil/", label: "Upoznajte i našu CLIL metodu" },
  },
  {
    id: "korektivna-gimnastika",
    title: "Korektivna gimnastika",
    eyebrow: "Prostor za pokret i zdrave navike",
    image: { src: "/images/activities/gimnastika.webp", alt: "Dvoje dece vežba čučnjeve na prostirkama sa ispruženim rukama" },
    paragraphs: [
      "Sportske aktivnosti u sali vrtića usmerene su na razvoj motoričkih veština, koordinacije i snalaženja u prostoru. Kroz telesno izražavanje deca upoznaju mogućnosti svog tela i uživaju u kretanju.",
      "Program obuhvata i saradnju u grupi i razvijanje navika aktivnog života. Praćenje telesnih sposobnosti pomaže da se sagledaju potrebe dece i planira dalji rad.",
    ],
    highlights: ["Vežbe i kretanje u prostoru namenjenom sportskim aktivnostima.", "Razvijanje motorike i prostorne orijentacije.", "Podrška saradnji, telesnom izražavanju i aktivnim navikama."],
  },
  {
    id: "muzikanti",
    title: "Muzikanti",
    eyebrow: "Izborni muzičko-scenski program",
    image: { src: "/images/activities/u-svetu-pesama.webp", alt: "Deca istražuju muziku i zvuk gitare u zajedničkoj igri" },
    paragraphs: [
      "Muzičko-scenski program povezuje muziku, scenski izraz i dečju maštu. Organizuje se po uzrasnim grupama, uz vaspitače sa iskustvom u ovoj oblasti i stručnog saradnika za muziku.",
      "Dete dobija prostor da spontano izrazi doživljaje i interesovanja. Zajedničko stvaranje podstiče kreativnost, samopouzdanje i pozitivan odnos prema sebi.",
    ],
    highlights: ["Spajanje muzike i scenskog izražavanja.", "Prostor za lične ideje i dečju kreativnost.", "Uključivanje prema interesovanju porodica i organizaciji programa."],
  },
  {
    id: "veseli-prstici",
    title: "Likovna radionica „Veseli prstići”",
    eyebrow: "Izborna radionica malih stvaralaca",
    image: { src: "/images/activities/veseli-prstici.webp", alt: "Crtež kuće okružen flomasterima, bojicama i priborom za likovno stvaranje" },
    paragraphs: [
      "Različiti materijali i likovne tehnike otvaraju mnogo načina da dete pokaže svoju ideju. Kroz istraživanje boja, oblika i tekstura deca razvijaju likovni izraz i radost stvaranja.",
      "Radionica ostavlja prostor za individualan doživljaj i kreativnost. Organizacija izbornog programa prati interesovanje porodica.",
    ],
    highlights: ["Istraživanje različitih materijala i tehnika.", "Sloboda da se ideja izrazi na svoj način.", "Razvijanje likovnih sposobnosti kroz stvaralački proces."],
  },
  {
    id: "ples",
    title: "Ples",
    eyebrow: "Izborni program za ljubitelje pokreta",
    image: { src: "/images/activities/ples.webp", alt: "Grupa dece izvodi plesne pokrete uz muziku" },
    paragraphs: [
      "Deca koja pokazuju posebno interesovanje za muziku i ples upoznaju različite plesne stilove i jednostavne koreografije. Pokret postaje način da se izraze, stvaraju i dele radost sa grupom.",
      "Plesne aktivnosti prate različite vrste muzike i pružaju dodatnu podršku dečjem interesovanju i talentu. Program se organizuje u saradnji sa spoljnim saradnicima, prema interesovanju porodica.",
    ],
    highlights: ["Upoznavanje različitih vrsta plesova.", "Učenje koreografija uz raznovrsnu muziku.", "Podrška interesovanju za ples i zajedničkom izražavanju."],
  },
  {
    id: "sportic",
    title: "Sportić",
    eyebrow: "Izborni program, mnogo dobre energije",
    image: { src: "/images/activities/sportic.webp", alt: "Deca zajedno vežbaju na otvorenom sportskom terenu" },
    paragraphs: [
      "Sportske igre, poligoni, vežbe i mala takmičenja pretvaraju kretanje u zabavno iskustvo. Deca isprobavaju različite zadatke i razvijaju motoriku i koordinaciju pokreta.",
      "Zajednička igra pruža priliku za druženje, dogovaranje i upoznavanje pravila. Sportić se organizuje kao izborni program, u skladu sa interesovanjem porodica.",
    ],
    highlights: ["Raznovrsne sportske igre i poligoni.", "Vežbanje motorike i uskladjivanja pokreta.", "Druženje, pravila igre i sportski duh."],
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
    link: { href: "/eko-skola/", label: "Više o našoj medjunarodnoj Eko-školi" },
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
