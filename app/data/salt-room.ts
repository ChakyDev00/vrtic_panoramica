import type { LightboxPhoto } from "../components/photo-lightbox";

// Source: https://www.panoramica.rs/slana-soba/ — see docs/ASSETS.md.
// These photographs belong to this page and do not assign a Junior location.
export const saltRoomPhotos: (LightboxPhoto & { width: number; height: number })[] = [
  { src: "/images/salt-room/room-1.webp", alt: "Deca sa kanticama i lopaticama u osvetljenoj slanoj sobi Panoramice", caption: "Osmesi u našem slanom kutku", category: "Prostor", width: 1400, height: 1050 },
  { src: "/images/salt-room/room-2.webp", alt: "Grupa dece zajedno se igra na slanoj podlozi sa kanticama, lopaticama i kamionom", caption: "Igra je lepša kada je delimo", category: "Prostor", width: 1400, height: 1050 },
  { src: "/images/salt-room/room-3.webp", alt: "Mališani sede na slanoj podlozi i istražuju kroz igru sa kamionima i kanticama", caption: "Male ruke, velika otkrića", category: "Prostor", width: 1400, height: 1050 },
  { src: "/images/salt-room/room-4.webp", alt: "Šarene lopatice, kofica i kalupi na podu prekrivenom solju", caption: "Sve je spremno za novu igru", category: "Prostor", width: 1200, height: 1600 },
  { src: "/images/salt-room/room-5.webp", alt: "Ambijent slane sobe sa stolicama, igračkama, dečjim motivima i Panoramica znakom", caption: "Prostor osmišljen za mališane", category: "Prostor", width: 1400, height: 1498 },
  { src: "/images/salt-room/room-6.webp", alt: "Deca sa igračkama ispred osvetljenog znaka Panoramice u slanoj sobi", caption: "Zajedno stvaramo lepe trenutke", category: "Prostor", width: 1400, height: 1050 },
];
