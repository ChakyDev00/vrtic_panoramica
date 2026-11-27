import type { SitePage } from "../components/site-pages";
import type { IconName } from "../components/icons";

type MoreExperience = {
  id: string;
  page: Exclude<SitePage, "home" | "contact">;
  label: string;
  title: [string, string];
  introduction: string;
  heading: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  imageDemo: boolean;
  activityTitle: string;
  activities: { title: string; text: string; icon: IconName }[];
  questions: { question: string; answer: string }[];
};

export const moreExperiencePages: MoreExperience[] = [
  {
    id: "biblioteka", page: "library", label: "Naša mala biblioteka",
    title: ["Male knjige.", "Svetovi bez kraja"],
    introduction: "Listamo, slušamo, pitamo i maštamo. Svaka nova priča je prilika da zajedno otkrijemo nešto o svetu i sebi.",
    heading: "Svaka knjiga je početak nove priče",
    paragraphs: [
      "Knjige su poziv da zastanemo, oslušnemo i zamislimo nešto novo. Listanje slikovnica i zajedničko čitanje otvaraju prostor za dečja pitanja, razgovor i stvaranje sopstvenih priča.",
      "U našoj maloj biblioteci negujemo radoznalost i ljubav prema pričama. Biramo sadržaje koji prate interesovanja dece i ostavljamo im vremena da posmatraju ilustracije, prepričavaju i podele ono što su doživela.",
    ],
    image: "/images/gallery-demo/storytime.webp",
    imageAlt: "Zajedničko čitanje slikovnice sa decom",
    imageDemo: true,
    activityTitle: "Priče nisu samo za slušanje",
    activities: [
      { icon: "chat", title: "Čitamo i razgovaramo", text: "Zastajemo kod zanimljive ilustracije, slušamo pitanja i razgovaramo o tome šta bi junaci mogli da osećaju ili urade." },
      { icon: "heart", title: "Smišljamo svoju priču", text: "Crtamo likove, pravimo male knjige i igramo uloge. Svaka dečja ideja može da postane početak nove avanture." },
      { icon: "team", title: "Povezujemo vrtić i dom", text: "Omiljena knjiga iz porodičnog kutka može da bude povod za razgovor u grupi. Razmenu knjiga unapred dogovaramo sa vaspitačem." },
    ],
    questions: [
      { question: "Kako biramo knjige za decu?", answer: "Izbor prati uzrast, dečja interesovanja i teme koje grupa istražuje. O knjigama i načinu korišćenja biblioteke razgovarajte sa našim timom." },
      { question: "Da li dete može da donese omiljenu slikovnicu?", answer: "O donošenju, čuvanju i razmeni knjiga razgovarajte sa vaspitačem. Način organizacije zavisi od dogovora grupe." },
      { question: "Kako da kod kuće nastavimo priču?", answer: "Zajedno pogledajte ilustracije, saslušajte detetove ideje i ostavite prostor da izabere priču kojoj želi da se vrati. Predloge za vašu grupu možete razmeniti sa vaspitačem." },
    ],
  },
];
