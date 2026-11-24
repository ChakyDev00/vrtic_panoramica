import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { galleryPhotos } from "../data/gallery";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = {
  title: "Galerija | Vrtić Panoramica",
  description: "Zavirite u svet Panoramice i Panoramice Junior. Galerija prostora, aktivnosti i događaja sa filterima i uvećanjem fotografija. Demo prikaz.",
  openGraph: { title: "Galerija | Vrtić Panoramica", description: "Mali trenuci, velike uspomene. Zavirite u naš svet.", locale: "sr_RS", type: "website" },
};

export default function GalleryPage() {
  return <InnerPage page="gallery" label="Galerija">
    <PageIntro label="Galerija" eyebrow="Panoramica & Panoramica Junior" title={<>Mali trenuci,<br /><Underline>velike uspomene</Underline></>}>Prostori za igru, radoznale ruke i radost druženja. Zavirite u naš mali svet, fotografiju po fotografiju.</PageIntro>
    <GalleryGrid photos={galleryPhotos} />
  </InnerPage>;
}
