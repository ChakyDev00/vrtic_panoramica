import { siteRoutes } from "../../lib/site-routes";

import type { IconName } from "../components/icons";

type ProgramActivity = { icon: IconName; title: string; text: string };

export type Program = {
  slug: string;
  art: "blocks" | "flower" | "colors" | "book";
  age: string;
  title: string;
  label: string;
  description: string;
  className: string;
  intro: string;
  heading: string;
  paragraphs: string[];
  goals: string[];
  activities: ProgramActivity[];
  family: string;
};

// Working copy for the concept. Final program names, ages and activities await client approval.
export const programs: Program[] = [
  {
    slug: "prvi-mali-koraci",
    art: "blocks",
    age: "12–24 meseca",
    title: "Prvi mali koraci",
    label: "Mladji jasleni uzrast",
    description: "Pažnja, nežnost i istraživanje sveta kroz čula i igru.",
    className: "program-yellow",
    intro: "Prvi susreti sa vrtićem, novi glasovi i mnogo malih otkrića. Uz blisku podršku odraslih, dete upoznaje svoj mali svet, korak po korak.",
    heading: "Sigurnost za prve pokušaje",
    paragraphs: [
      "U najmladjem uzrastu upoznavanje vrtića počinje odnosom poverenja. Dajemo prostor detetu da upozna vaspitače, novu sredinu i ritam dana, uz uvažavanje njegovih navika i potreba.",
      "Igra je jednostavna, čulna i puna ponavljanja koja detetu donose radost. Kroz pokret, zvuk, dodir i zajedničke trenutke podstičemo radoznalost, komunikaciju i prve male korake ka samostalnosti.",
    ],
    goals: ["Osećaj sigurnosti i pripadanja", "Istraživanje čulima i slobodan pokret", "Prvi oblici komunikacije i zajedničke igre", "Upoznavanje svakodnevnih rutina"],
    activities: [
      { icon: "heart", title: "Dodir, zvuk i boje", text: "Istražujemo bezbedne predmete različitih tekstura, slušamo zvuke i primećujemo boje. Dete otkriva svojim tempom, uz prisustvo vaspitača." },
      { icon: "sun", title: "Pokretom upoznajemo svet", text: "Puzanje, hodanje, kotrljanje lopte i jednostavne igre pokreta otvaraju prostor za nove pokušaje i radost otkrivanja." },
      { icon: "chat", title: "Male priče, veliki osmesi", text: "Pesmice, slikovnice, imenovanje predmeta i igre oponašanja daju prilike za slušanje, pokazivanje i prve reči." },
    ],
    family: "Razmenjujemo informacije o detetovim navikama, interesovanjima i reakcijama na novu sredinu. Zajedno pratimo prilagodjavanje, kako bi prvi dani imali što više poznatih i sigurnih oslonaca.",
  },
  {
    slug: "mali-istrazivaci",
    art: "flower",
    age: "24–36 meseci",
    title: "Mali istraživači",
    label: "Stariji jasleni uzrast",
    description: "Otkrivamo, povezujemo se i radujemo prvim samostalnim koracima.",
    className: "program-mint",
    intro: "Sve više reči, sve više ideja i ono važno: „Mogu ja!“ Podržavamo male istraživače dok otkrivaju svoje mogućnosti i svet drugih ljudi.",
    heading: "Sve mogu da pokušam",
    paragraphs: [
      "Radoznalost vodi dete ka novim iskustvima, a siguran odnos sa odraslima daje mu oslonac da pokuša. Pratimo njegova interesovanja i nudimo podsticaje za igru, govor, pokret i stvaranje.",
      "Svakodnevne situacije postaju prilike da dete nešto izabere, zatraži pomoć ili uradi samo. Uz podršku upoznaje osećanja, prve dogovore i radost igre sa vršnjacima.",
    ],
    goals: ["Razvoj govora i izražavanje potreba", "Samostalnost u malim svakodnevnim radnjama", "Upoznavanje osećanja i odnosa sa drugima", "Radoznalost, pokret i kreativno izražavanje"],
    activities: [
      { icon: "chat", title: "Reči koje povezuju", text: "Razgovaramo uz slikovnice, pesmice i poznate predmete. Imenovanjem, pitanjima i slušanjem podržavamo dečju želju da se izrazi." },
      { icon: "team", title: "Hajde da se igramo", text: "Igre kuvanja, gradjenja i oponašanja svakodnevice donose prve zajedničke ideje, male dogovore i upoznavanje drugih." },
      { icon: "leaf", title: "Mala otkrića oko nas", text: "Posmatramo list, istražujemo vodu i pravimo tragove bojom. Jednostavni materijali postaju početak mnogih pitanja i novih pokušaja." },
    ],
    family: "Delimo zapažanja o novim rečima, interesovanjima i malim uspesima. Razgovaramo o podršci samostalnosti, uz poštovanje ritma deteta i navika porodice.",
  },
  {
    slug: "velika-radoznalost",
    art: "colors",
    age: "3–5,5 godina",
    title: "Velika radoznalost",
    label: "Vrtićki uzrast",
    description: "Prostor za ideje, prijateljstva i učenje kroz zajednička iskustva.",
    className: "program-peach",
    intro: "Šta bi bilo kad bismo probali? Dečja pitanja, mašta i zajedničke ideje vode nas u istraživanja koja povezuju igru, stvaranje i prijateljstva.",
    heading: "Od jednog pitanja do novih otkrića",
    paragraphs: [
      "U vrtićkom uzrastu deca povezuju iskustva, smišljaju priče i sve više istražuju zajedno. Gradimo okruženje u kome njihove ideje mogu da se čuju, isprobaju i razvijaju kroz igru.",
      "Razgovor, umetnost, pokret, gradjenje i susreti sa prirodom prepliću se u svakodnevnim aktivnostima. Vaspitač prati interesovanja grupe i podržava decu da postavljaju pitanja, saradjuju i pronalaze svoja rešenja.",
    ],
    goals: ["Istraživanje, postavljanje pitanja i povezivanje ideja", "Saradnja, prijateljstvo i zajednički dogovori", "Mašta i različiti načini izražavanja", "Samostalnost i poverenje u sopstvene mogućnosti"],
    activities: [
      { icon: "sun", title: "Istražujemo i isprobavamo", text: "Posmatramo senke, uporedjujemo materijale i gradimo male konstrukcije. Razgovaramo o tome šta primećujemo i šta bismo sledeće mogli da pokušamo." },
      { icon: "heart", title: "Ideje u svim bojama", text: "Crtanje, modelovanje, muzika i pokret daju deci različite načine da izraze misli, osećanja i priče koje žele da podele." },
      { icon: "team", title: "Zajedno stvaramo priču", text: "Igramo uloge, dogovaramo pravila i gradimo zajedničke svetove. Učimo da slušamo drugoga i pronadjemo mesto za različite ideje." },
    ],
    family: "Dečja pitanja često putuju iz vrtića kući i vraćaju se kao nova ideja. Razmenom iskustava sa porodicom bolje upoznajemo interesovanja deteta i zajedno podržavamo njegov razvoj.",
  },
  {
    slug: "spremni-za-novi-svet",
    art: "book",
    age: "5,5–7 godina",
    title: "Spremni za novi svet",
    label: "Predškolski program",
    description: "Gradimo samopouzdanje i samostalnost za korak ka školi.",
    className: "program-green",
    intro: "Novi svet je pred nama, a igra je i dalje naš važan saputnik. Negujemo radoznalost, samostalnost i poverenje u sebe za naredni veliki korak.",
    heading: "Pripremni predškolski program",
    paragraphs: [
      "Pripremu za polazak u školu posmatramo kao kontinuiran proces koji se odvija tokom čitavog predškolskog perioda. U skladu sa Osnovama programa „Godine uzleta“, podstičemo celovit razvoj deteta, proširivanje iskustava i sticanje novih znanja o sebi, drugima i svetu koji ga okružuje.",
      "Posebnu pažnju posvećujemo razvoju samostalnosti, samopouzdanja, socio-emocionalnih kompetencija, fizičkih i saznajnih sposobnosti, negujući radoznalost, kreativnost i individualnost svakog deteta.",
      "Kroz igru, istraživanje i neposredno iskustvo razvijamo motivaciju za učenje i stvaramo temelje za uspešan i siguran prelazak iz vrtića u školu.",
    ],
    goals: ["Samopouzdanje i samostalnost u novim situacijama", "Pažnja, istrajnost i rešavanje problema", "Govor, slušanje i početna jezička i matematička iskustva", "Saradnja, dogovor i odgovornost prema grupi"],
    activities: [
      { icon: "chat", title: "Priče, glasovi i znakovi", text: "Prepričavamo, smišljamo završetke priča i igramo se glasovima. Otkrivamo čemu služe poruke, knjige i znakovi u našem okruženju." },
      { icon: "sun", title: "Brojimo, poredimo, rešavamo", text: "Kroz društvene igre, nizove, merenje i gradjenje istražujemo količine i odnose. Tražimo više načina da dodjemo do rešenja." },
      { icon: "team", title: "Naš zajednički poduhvat", text: "Dogovaramo mali projekat, delimo zadatke i predstavljamo šta smo otkrili. Vežbamo da saslušamo, doprinesemo i istrajemo zajedno." },
    ],
    family: "Razgovaramo o očekivanjima, interesovanjima i pitanjima koja prate prelazak u školu. Zajedno podržavamo samostalnost i pozitivan odnos prema učenju, bez poredjenja i požurivanja.",
  },
];

export function programHref(program: Pick<Program, "slug">) {
  return `${siteRoutes.programs}${program.slug}/`;
}
