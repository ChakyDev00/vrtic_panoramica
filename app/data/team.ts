import type { IconName } from "../components/icons";

type TeamMember = { name: string; title: string; text: string; photo: string; photoPosition?: string };
type TeamSupport = { icon: IconName; title: string; label: string; text: string };
type TeamGroup = { id: string; icon: IconName; profession: string; text: string; members: TeamMember[]; support?: TeamSupport[] };

// Names, biographies and stock portraits are demo content until the client supplies the roster.
// Support descriptions are adapted from panoramica.rs/logoped-u-vrticu/ and panoramica.rs/doktor/.
export const teamGroups: TeamGroup[] = [
  {
    id: "vaspitaci", icon: "team", profession: "Vaspitači",
    text: "Naši svakodnevni saputnici. Grade bliske odnose, podstiču igru i stvaralaštvo i u saradnji sa stručnim timom prate potrebe svakog deteta.",
    members: [
      { photo: "/images/team-demo/demo-01.webp", name: "Ana Petrović", title: "Vaspitač", text: "Kroz priče i zajedničku igru podstiče radoznalost i samostalnost mališana." },
      { photo: "/images/team-demo/demo-02.webp", name: "Marija Jovanović", title: "Vaspitač", text: "Voli kreativne radionice, male eksperimente i velike dečje ideje." },
      { photo: "/images/team-demo/demo-03.webp", name: "Jelena Nikolić", title: "Vaspitač", text: "Pažljivo prati prve vrtićke korake i stvara prostor za nova prijateljstva." },
      { photo: "/images/team-demo/demo-04.webp", name: "Milica Ilić", title: "Vaspitač", text: "Pokret, muzika i likovno izražavanje njeni su omiljeni putevi do učenja." },
      { photo: "/images/team-demo/demo-05.webp", name: "Ivana Marković", title: "Vaspitač", text: "Ohrabruje male samostalne pokušaje i svakodnevna istraživanja." },
      { photo: "/images/team-demo/demo-06.webp", name: "Jovana Savić", title: "Vaspitač", text: "Povezuje igru i pripremu za nove izazove, uz puno podrške i razumevanja." },
    ],
  },
  {
    id: "pedagozi", icon: "certificate", profession: "Pedagozi",
    text: "Podrška učenju kroz igru, razvoju interesovanja i osmišljavanju podsticajnog okruženja za odrastanje.",
    members: [
      { photo: "/images/team-demo/demo-07.webp", name: "Katarina Stojanović", title: "Pedagog", text: "Sa vaspitačima osmišljava aktivnosti koje prate interesovanja i potrebe dece." },
      { photo: "/images/team-demo/demo-08.webp", name: "Tamara Djordjević", title: "Pedagog", text: "Podržava saradnju sa porodicom i prati dečje male i velike pomake." },
    ],
  },
  {
    id: "psiholozi", icon: "heart", profession: "Psiholozi",
    text: "Podrška emocionalnom razvoju, prvim prijateljstvima i razumevanju dečjih osećanja i potreba.",
    members: [
      { photo: "/images/team-demo/demo-09.webp", name: "Nevena Pavlović", title: "Psiholog", text: "Pomaže mališanima i porodicama da sa više sigurnosti prodju kroz nove razvojne korake." },
    ],
  },
  {
    id: "logopedi", icon: "chat", profession: "Logopedi",
    text: "Pažljivo pratimo razvoj govora i jezika, kako bismo na vreme prepoznali potrebu za podrškom i podstakli dete da se slobodno izražava.",
    support: [
      { icon: "chat", title: "Pravovremena podrška", label: "Praćenje razvoja govora", text: "Rano prepoznavanje odstupanja u razvoju govora omogućava da se na vreme započne sa logopedskim vežbama i pruži podrška detetu pred polazak u školu." },
      { icon: "sun", title: "Kroz igru do jasnijeg govora", label: "Pristup prilagodjen detetu", text: "Logoped osmišljava kreativne aktivnosti prema potrebama svakog deteta, sa pažnjom posvećenom izgovoru glasova i razvoju govornih sposobnosti." },
      { icon: "team", title: "Zajedno sa roditeljima", label: "Podsticaj i kod kuće", text: "Razgovor, pričanje priča i strpljivo slušanje deo su svakodnevne podrške. Dajemo detetu vremena da izrazi svoje misli i ohrabrujemo svaki pokušaj." },
    ],
    members: [
      { photo: "/images/team-demo/demo-10.webp", name: "Aleksandra Ristić", title: "Logoped", text: "Kroz igre rečima, priče i razgovor podstiče razvoj dečjeg izražavanja." },
      { photo: "/images/team-demo/demo-11.webp", name: "Sara Lukić", title: "Logoped", text: "Prati komunikacijske veštine i pruža podršku kroz aktivnosti bliske detetu." },
    ],
  },
  {
    id: "doktori", icon: "heart", profession: "Doktori",
    text: "Stručna medicinska lica brinu o zdravlju dece i prate njihov rast i razvoj kroz redovne posete i specijalističke preglede u našem vrtiću.",
    support: [
      { icon: "heart", title: "Pedijatar u vrtiću", label: "Jednom nedeljno", text: "Saradnja sa Domom zdravlja Vizim omogućava da stručno lice iz oblasti pedijatrije jednom nedeljno dolazi u naš vrtić." },
      { icon: "certificate", title: "Specijalistički pregledi", label: "Jednom godišnje", text: "Organizujemo godišnje preglede fizijatara i stomatologa, koji prate zdravlje dece i njihov napredak u rastu i razvoju." },
    ],
    members: [],
  },
];
