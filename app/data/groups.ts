// Content and age ranges migrated from https://www.panoramica.rs/grupe/.
// Keep all six groups separate from the site's four broader program pages.
export const groups = [
  {
    id: "mladja-jaslena-grupa",
    title: "Mladja jaslena grupa",
    age: "1–2 godine",
    image: "/images/groups/mladja-jaslena.webp",
    imageAlt: "Dete puzi ka igrački i istražuje prostor",
    paragraphs: [
      "Osnovni cilj vaspitno-obrazovnog rada sa decom ovog uzrasta je stvaranje povoljne i bogate vaspitne sredine, koja svojom organizacijom pruža optimalne uslove za psihofizički razvoj i omogućava da dete stiče iskustva po sopstvenom ritmu razvoja. Prema tome, obezbedjujući deci bogato socijalno okruženje, podstičemo njihov celokupan razvoj: fizički, intelektualni, emocionalni, kreativnost i razvoj sluha, a sve to kroz igru, prijatnu atmosferu i podršku vaspitača.",
      "Pored vaspitno-obrazovnog rada sa najmladjima, važna je i nega, kao i razvijanje kulturno-higijenskih navika.",
    ],
  },
  {
    id: "starija-jaslena-grupa",
    title: "Starija jaslena grupa",
    age: "2–3 godine",
    image: "/images/groups/starija-jaslena.webp",
    imageAlt: "Dete vežba samostalno hranjenje za stolom",
    paragraphs: [
      "Zadaci vaspitno-obrazovnog rada sa decom starije jaslene grupe su podsticanje dečijeg razvoja i napredovanja. Kroz različite aktivnosti i situacije podstičemo socioemocionalni razvoj (odnos prema sebi i drugima, prema okolini, osećanja), fizički razvoj (spretnost, koordinacija pokreta) i intelektualni razvoj dece.",
      "Podstičemo razvoj stvaralaštva kroz likovne i muzičke aktivnosti.",
      "Jedan od prioritetnih zadataka je i podsticanje osamostaljivanja u oblačenju i obuvanju, hranjenju i obavljanju lične higijene.",
    ],
  },
  {
    id: "mladja-vrticka-grupa",
    title: "Mladja vrtićka grupa",
    age: "3–4 godine",
    image: "/images/groups/mladja-vrticka.webp",
    imageAlt: "Dete pokazuje dlanove obojene tokom likovne igre",
    paragraphs: [
      "Kod dece mladjeg vrtićkog uzrasta razvijaju se sposobnosti koje doprinose njihovom osamostaljivanju prilikom obavljanja kulturno-higijenskih navika i ishrane.",
      "Na ovom uzrastu podstičemo pozitivne socijalne odnose u grupi, kroz igre koje su bazirane na razvoju krupne i sitne motorike i koje upućuju na medjusobnu saradnju. Intenzivno radimo na razvoju govornih veština, izražavanju svojih misli i emocija. Kroz igru otkrivamo svet oko sebe i usvajamo pozitivna delovanja i navike koje doprinose očuvanju zdravlja i prirode oko nas. Podstičemo razvoj likovnog stvaralaštva i sluha za muziku i ritam.",
    ],
  },
  {
    id: "srednja-vrticka-grupa",
    title: "Srednja vrtićka grupa",
    age: "4–5 godina",
    image: "/images/groups/srednja-vrticka.webp",
    imageAlt: "Deca pevaju uz gitaru i vaspitačicu",
    paragraphs: [
      "U srednjoj vrtićkoj grupi osnovni cilj jeste razvoj empatije medju decom, usvajanje lepog ponašanja i pravila bontona. Kako su deca usvojila kulturno-higijenske navike, radimo na njihovom poboljšanju.",
      "Kroz raznovrsne aktivnosti prilagodjene uzrastu i igre upoznajemo decu sa početnim matematičkim pojmovima, likovnim i muzičkim elementima, razvijamo govor i bogatimo rečnik, podstičemo fizički razvoj, krupnu i finu motoriku, upoznajemo okolinu i razvijamo kreativnost i maštu deteta.",
    ],
  },
  {
    id: "starija-vrticka-grupa",
    title: "Starija vrtićka grupa",
    age: "5–6 godina",
    image: "/images/groups/starija-vrticka.webp",
    imageAlt: "Dete i odrasla osoba istražuju brojeve uz računaljku",
    paragraphs: [
      "Aktivnosti koje realizujemo sa decom u starijoj vrtićkoj grupi imaju za cilj da podstiču sve aspekte razvoja ličnosti. Aktivnosti se realizuju kroz igru i različite projekte u skladu sa interesovanjima dece i imaju za cilj podsticanje kooperacije i zajedničke igre, samostalnosti i samopouzdanja. Realizujući projekte, deca usvajaju početne matematičke pojmove, razvijaju komunikaciju, otkrivaju kako funkcioniše svet oko njih i razvijaju svoje likovne, muzičke i fizičke sposobnosti.",
      "Zajednički donose i usvajaju pravila ponašanja, te ih tako poštuju. Pre svega, cilj nam je da podstičemo radoznalost i istraživački duh dece, želju za saznanjem kroz igru.",
    ],
  },
  {
    id: "predskolski-program",
    title: "Predškolski program",
    age: "6–7 godina",
    image: "/images/groups/predskolski-program.webp",
    imageAlt: "Deca crtaju i pišu za zajedničkim stolom",
    paragraphs: [
      "U pripremnoj predškolskoj grupi težimo da ostvarimo takav sadržaj aktivnosti koji omogućava deci da se potpuno izraze, da budu samosvesni i da sve obavljaju u svom tempu. Cilj nam je da deca usavrše motoriku u smislu preciznosti, brzine i fizičke spretnosti. Povećanje komunikativnih sposobnosti u ovom uzrastu je jasno povezano sa pripremom za početno čitanje i pisanje.",
      "Razvoj matematičkih pojmova i matematičkog mišljenja dobija na snazi u uzrastu od 6 do 7 godina, u skladu sa razvojem logičkog mišljenja, pa kroz raznovrsne aktivnosti podstičemo ovaj vid razvoja. Takodje, težimo da što više upoznamo dete sa svetom u kojem živi, razvijajući socijalne veštine u svakodnevnoj interakciji. Radimo na tome da dete bude samostalno i podstičemo samopouzdanje, što predstavlja osnov za polazak u prvi razred.",
    ],
  },
] as const;

export const groupFacts = [
  { label: "Ukupno u grupi", value: "14 dece", icon: "team" },
  { label: "Ishrana", value: "Iz naše kuhinje", icon: "heart" },
  { label: "Vreme boravka", value: "07–18 h", icon: "clock" },
] as const;
