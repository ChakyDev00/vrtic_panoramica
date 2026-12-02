import type { SitePage } from "../components/site-pages";
import type { IconName } from "../components/icons";
import type { LightboxPhoto } from "../components/photo-lightbox";

type MoreExperience = {
  id: string;
  page: Exclude<SitePage, "home" | "contact">;
  label: string;
  title: [string, string];
  introduction: string;
  heading: string;
  paragraphs: string[];
  closing: string;
  image: string;
  imageAlt: string;
  imageDemo: boolean;
  activityTitle: string;
  activityIntroduction: string;
  activities: { title: string; text: string; icon: IconName }[];
  photos: LightboxPhoto[];
  questions: { question: string; answer: string }[];
};

export const moreExperiencePages: MoreExperience[] = [
  {
    id: "biblioteka", page: "library", label: "Naša mala biblioteka",
    title: ["Naša mala biblioteka raste", "zajedno sa našom decom"],
    introduction: "U oba objekta Panoramice negujemo ljubav prema knjigama i čitanju. Deca biraju priče, pozajmljuju knjige i dele radost čitanja sa porodicom.",
    heading: "Ljubav prema knjigama od malih nogu",
    paragraphs: [
      "Sa željom da kod dece od najranijeg uzrasta razvijamo ljubav prema knjigama i čitanju, u okviru oba objekta vrtića Panoramica formirali smo „Našu malu biblioteku“ – prostor koji se neprestano razvija, raste i obogaćuje novim naslovima.",
      "Deca imaju mogućnost da samostalno biraju knjige, pozajmljuju ih, nose kući i uživaju u zajedničkom čitanju sa roditeljima. Takodje, podstičemo ih da poklanjanjem knjiga iz svojih kućnih biblioteka doprinesu bogaćenju naše zajedničke biblioteke, razvijajući na taj način osećaj zajedništva, odgovornosti, velikodušnosti i kulture darivanja.",
      "Posebnu pažnju posvećujemo očuvanju knjiga i razvijanju ekološke svesti. Stare i oštećene knjige koje više nisu pogodne za čitanje dobijaju novu namenu kroz kreativne radionice, reciklažu i izradu kolaža, čestitki, obeleživača za knjige i različitih dekorativnih i edukativnih materijala.",
      "Kroz aktivnosti u biblioteci podstičemo razvoj govora, bogaćenje rečnika, mašte, kreativnosti, pažnje i radoznalosti, ali i usvajanje navike čuvanja i poštovanja knjiga.",
      "U stvaranju i razvoju naše biblioteke učestvuju deca, roditelji i zaposleni, jer verujemo da zajedničkim doprinosom stvaramo podsticajno okruženje za učenje i odrastanje.",
    ],
    closing: "Naša mala biblioteka raste zajedno sa našom decom, a svaka nova knjiga otvara vrata jednog novog sveta.",
    image: "/images/library/biblioteka-1.webp",
    imageAlt: "Polica naše male biblioteke sa slikovnicama, bajkama i knjigama o životinjama",
    imageDemo: false,
    activityTitle: "Biramo, delimo i čuvamo knjige",
    activityIntroduction: "Naša biblioteka povezuje vrtić i dom, neguje kulturu darivanja i uči decu da brinu o knjigama i prirodi.",
    activities: [
      { icon: "chat", title: "Priče putuju kući", text: "Deca samostalno biraju i pozajmljuju knjige, nose ih kući i uživaju u zajedničkom čitanju sa roditeljima." },
      { icon: "heart", title: "Darujemo i rastemo zajedno", text: "Poklanjanjem knjiga iz kućnih biblioteka obogaćujemo zajedničku policu i razvijamo zajedništvo, odgovornost i velikodušnost." },
      { icon: "leaf", title: "Knjigama dajemo novi život", text: "Stare i oštećene knjige koje više nisu za čitanje koristimo za kolaže, čestitke, obeleživače i druge kreativne i edukativne materijale." },
    ],
    photos: [
      { src: "/images/library/biblioteka-1.webp", alt: "Bela polica sa dečjim knjigama i slikovnicama ispred vrata vrtića Panoramica", caption: "Svaka knjiga otvara novi svet", category: "Biblioteka", width: 1152, height: 2048 },
      { src: "/images/library/biblioteka-2.webp", alt: "Polica naše male biblioteke ispunjena šarenim bajkama, pričama i edukativnim knjigama", caption: "Naša polica raste sa decom", category: "Biblioteka", width: 1152, height: 2048 },
    ],
    questions: [
      { question: "Da li deca mogu da pozajme knjige i ponesu ih kući?", answer: "Da. Deca imaju mogućnost da samostalno biraju knjige iz naše male biblioteke, pozajme ih i ponesu kući kako bi uživala u zajedničkom čitanju sa roditeljima." },
      { question: "Kako porodice mogu da doprinesu biblioteci?", answer: "Deca i roditelji mogu da poklone knjige iz svojih kućnih biblioteka. Tako zajedno sa zaposlenima obogaćujemo našu zajedničku biblioteku i negujemo kulturu darivanja." },
      { question: "Šta radimo sa starim i oštećenim knjigama?", answer: "Knjige koje više nisu pogodne za čitanje dobijaju novu namenu kroz kreativne radionice i reciklažu. Koristimo ih za izradu kolaža, čestitki, obeleživača za knjige i dekorativnih i edukativnih materijala." },
    ],
  },
];
