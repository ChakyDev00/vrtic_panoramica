import type { Metadata } from "next";
import { InnerPage, PageIntro, Underline } from "../../components/inner-page";
import { getGalleryContent } from "../../../lib/sanity/content";
import { ContentNotice } from "../../components/content-notice";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = {
  title: "Foto i video galerija | Vrtić Panoramica",
  description: "Zavirite u svet Panoramice i Panoramice Junior. Galerija prostora, aktivnosti i dogadjaja sa filterima i uvećanjem fotografija.",
  openGraph: { title: "Foto i video galerija | Vrtić Panoramica", description: "Mali trenuci, velike uspomene. Zavirite u naš svet.", locale: "sr_RS", type: "website" },
};

export default async function GalleryPage() {
  const gallery = await getGalleryContent();
  return <InnerPage page="gallery">
    <PageIntro parent={{ label: "Život u vrtiću" }} label="Foto i video galerija" eyebrow="Panoramica & Panoramica Junior" title={<>Mali trenuci,<br /><Underline>velike uspomene</Underline></>}>Prostori za igru, radoznale ruke i radost druženja. Zavirite u naš mali svet, fotografiju po fotografiju.</PageIntro>
    <div id="fotografije">{gallery.error ? <div className="container"><ContentNotice error /></div> : <GalleryGrid photos={gallery.data.photos} />}</div>
  </InnerPage>;
}
