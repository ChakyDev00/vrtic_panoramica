import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { galleryPhotos } from "../data/gallery";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = {
  title: "Foto i video galerija | Vrtić Panoramica",
  description: "Zavirite u svet Panoramice i Panoramice Junior. Galerija prostora, aktivnosti i dogadjaja sa filterima i uvećanjem fotografija.",
  openGraph: { title: "Foto i video galerija | Vrtić Panoramica", description: "Mali trenuci, velike uspomene. Zavirite u naš svet.", locale: "sr_RS", type: "website" },
};

export default function GalleryPage() {
  return <InnerPage page="gallery">
    <PageIntro label="Foto i video galerija" eyebrow="Panoramica & Panoramica Junior" title={<>Mali trenuci,<br /><Underline>velike uspomene</Underline></>}>Prostori za igru, radoznale ruke i radost druženja. Zavirite u naš mali svet, fotografiju po fotografiju.</PageIntro>
    <div id="fotografije"><GalleryGrid photos={galleryPhotos} /></div>
  </InnerPage>;
}
