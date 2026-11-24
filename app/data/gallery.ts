import { locations } from "./locations";

export const galleryCategories = ["Prostor", "Aktivnosti", "Događaji"] as const;
export type GalleryCategory = typeof galleryCategories[number];
export const learningActivities = [
  { id: "eko-skola", label: "Eko-škola" },
  { id: "clil", label: "CLIL" },
] as const;
export type LearningActivity = typeof learningActivities[number]["id"];
export type GalleryLocation = typeof locations[number]["id"];
export const galleryLocations = locations.map(({ id, name }) => ({ id, name }));

export function galleryLocationName(id: GalleryLocation) {
  return galleryLocations.find(location => location.id === id)!.name;
}

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  locationId: GalleryLocation;
  isDemo?: boolean;
  activityIds?: LearningActivity[];
  activityDescription?: string;
  width?: number;
  height?: number;
  imagePosition?: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  // Object assignment is illustrative until the client identifies the photos.
  { id: "prostor-1", src: "/images/panoramica/gallery-1.webp", alt: "Zajednički prostor sa niskim stolićima i dečjim ormarićima", caption: "Prostor za male susrete", category: "Prostor", locationId: "panoramica" },
  { id: "slikanje", src: "/images/gallery-demo/painting.webp", alt: "Deca slikaju tokom kreativne radionice, demo fotografija", caption: "Kad mašta dobije boje", category: "Aktivnosti", locationId: "panoramica", isDemo: true, activityIds: ["clil"], activityDescription: "Boje i zajednička slika mogu da budu povod za upoznavanje novih reči na engleskom." },
  { id: "prostor-5", src: "/images/panoramica/gallery-5.webp", alt: "Prostrana sala za igru sa velikim prozorima", caption: "Mesto za pokret i igru", category: "Prostor", locationId: "panoramica-junior" },
  { id: "proslava", src: "/images/gallery-demo/celebration.webp", alt: "Rođendanski baloni i dekoracija za proslavu, demo fotografija", caption: "Mali povodi, velika radost", category: "Događaji", locationId: "panoramica", isDemo: true },
  { id: "soba-2", src: "/images/panoramica/room-2.webp", alt: "Svetla soba sa zelenim detaljima, stolovima i stolicama za decu", caption: "Kutak za nova otkrića", category: "Prostor", locationId: "panoramica-junior" },
  { id: "prostor-7", src: "/images/panoramica/gallery-7.webp", alt: "Žuti hodnik vrtića sa kružnim prozorima na vratima", caption: "Iza svakih vrata, novi svet", category: "Prostor", locationId: "panoramica-junior" },
  { id: "radionica", src: "/images/gallery-demo/creative-workshop.webp", alt: "Dete sa papirnom kapom slika šarenim bojama, demo fotografija", caption: "Svako otkriće je posebno", category: "Aktivnosti", locationId: "panoramica-junior", isDemo: true, activityIds: ["clil"], activityDescription: "Dok stvaramo, predmeti i postupci daju smisao kratkim uputstvima i razgovoru." },
  { id: "prostor-9", src: "/images/panoramica/gallery-9.webp", alt: "Trpezarija sa dečjim stolovima i kružnim plafonskim svetlima", caption: "Za zajedničkim stolom", category: "Prostor", locationId: "panoramica" },
  { id: "prostor-4", src: "/images/panoramica/gallery-4.webp", alt: "Pult sa logom Panoramice ispred dečjih ormarića", caption: "Dobro došli u Panoramicu", category: "Prostor", locationId: "panoramica" },
  { id: "rodjendan", src: "/images/gallery-demo/birthday.webp", alt: "Devojčica sa rođendanskom krunom pored balona, demo fotografija", caption: "Dan za lepe uspomene", category: "Događaji", locationId: "panoramica-junior", isDemo: true },
  { id: "prostor-8", src: "/images/panoramica/gallery-8.webp", alt: "Ilustracija Beograda na zidu u hodniku vrtića", caption: "Naš grad, naš mali svet", category: "Prostor", locationId: "panoramica" },
  { id: "prostor-6", src: "/images/panoramica/gallery-6.webp", alt: "Sala sa plavim krugom na podu i velikim prozorima", caption: "Dovoljno prostora za maštu", category: "Prostor", locationId: "panoramica-junior" },
  { id: "sadnja", src: "/images/gallery-demo/planting.webp", alt: "Dvoje dece zajedno priprema zemlju i sadi u saksiji, demo fotografija", caption: "Male ruke, nova biljka", category: "Aktivnosti", locationId: "panoramica", isDemo: true, activityIds: ["eko-skola"], activityDescription: "Sadnja je prilika da upoznamo zemlju, seme i negu koja je biljci potrebna.", width: 1200, height: 800 },
  { id: "prica", src: "/images/gallery-demo/storytime.webp", alt: "Vaspitačica čita slikovnicu grupi dece u učionici, demo fotografija", caption: "Priča nas okuplja", category: "Aktivnosti", locationId: "panoramica", isDemo: true, activityIds: ["clil"], activityDescription: "Slikovnica, pokret i razgovor pomažu da nove reči povežemo sa pričom.", width: 1200, height: 800 },
  { id: "priroda", src: "/images/gallery-demo/nature-discovery.webp", alt: "Dečak posmatra zelene listove u bašti, demo fotografija", caption: "Otkrivamo svet listova", category: "Aktivnosti", locationId: "panoramica-junior", isDemo: true, activityIds: ["eko-skola"], activityDescription: "Posmatramo prirodu izbliza, primećujemo detalje i postavljamo mala velika pitanja.", width: 1200, height: 800 },
  { id: "reciklaza", src: "/images/gallery-demo/recycling.webp", alt: "Dečak drži plastičnu bocu pored kutije za razvrstavanje, demo fotografija", caption: "Razvrstavamo i čuvamo", category: "Aktivnosti", locationId: "panoramica-junior", isDemo: true, activityIds: ["eko-skola"], activityDescription: "Razvrstavanje materijala povezuje igru sa malim navikama brige o okruženju.", width: 1200, height: 799, imagePosition: "75% center" },
];

// Both views select the same records. The future CMS will supply these topic links.
export function getActivityPhotos(activity: LearningActivity) {
  return galleryPhotos.filter(photo => photo.activityIds?.includes(activity));
}

// Keep the established eight-photo home composition and its order.
const homeIds = ["prostor-1", "prostor-5", "soba-2", "prostor-7", "prostor-9", "prostor-4", "prostor-8", "prostor-6"];
export const homeGalleryPhotos = homeIds.map(id => galleryPhotos.find(photo => photo.id === id)!);
