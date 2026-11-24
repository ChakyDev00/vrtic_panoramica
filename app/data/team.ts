import type { IconName } from "../components/icons";

type TeamMember = { name: string; title: string; text: string; photo: string; photoPosition?: string };
type TeamGroup = { id: string; icon: IconName; profession: string; text: string; members: TeamMember[] };

// Demo names, biographies and stock portraits. Replace with the client's roster and photos.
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
      { photo: "/images/team-demo/demo-08.webp", name: "Tamara Đorđević", title: "Pedagog", text: "Podržava saradnju sa porodicom i prati dečje male i velike pomake." },
    ],
  },
  {
    id: "psiholozi", icon: "heart", profession: "Psiholozi",
    text: "Podrška emocionalnom razvoju, prvim prijateljstvima i razumevanju dečjih osećanja i potreba.",
    members: [
      { photo: "/images/team-demo/demo-09.webp", name: "Nevena Pavlović", title: "Psiholog", text: "Pomaže mališanima i porodicama da sa više sigurnosti prođu kroz nove razvojne korake." },
    ],
  },
  {
    id: "logopedi", icon: "chat", profession: "Logopedi",
    text: "Pažnja posvećena govoru, jeziku i komunikaciji, uz saradnju sa porodicom i vaspitačima.",
    members: [
      { photo: "/images/team-demo/demo-10.webp", name: "Aleksandra Ristić", title: "Logoped", text: "Kroz igre rečima, priče i razgovor podstiče razvoj dečjeg izražavanja." },
      { photo: "/images/team-demo/demo-11.webp", name: "Sara Lukić", title: "Logoped", text: "Prati komunikacijske veštine i pruža podršku kroz aktivnosti bliske detetu." },
    ],
  },
  {
    id: "doktori", icon: "team", profession: "Doktori",
    text: "Briga o zdravlju mališana i podrška timu i roditeljima u negovanju zdravih svakodnevnih navika.",
    members: [
      { photo: "/images/team-demo/demo-12.webp", name: "Dr Nikola Popović", title: "Doktor", text: "Pruža stručnu podršku timu i roditeljima u brizi o zdravlju i svakodnevnim navikama dece." },
    ],
  },
];
