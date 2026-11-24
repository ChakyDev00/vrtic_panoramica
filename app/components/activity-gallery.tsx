"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "./site-image";
import { Icon } from "./icons";
import { PhotoLightbox } from "./photo-lightbox";
import type { GalleryPhoto } from "../data/gallery";
import shared from "./inner-page.module.css";
import styles from "./activity-gallery.module.css";

type Props = {
  title: string;
  description: string;
  photos: GalleryPhoto[];
};

export function ActivityGallery({ title, description, photos }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (!photos.length) return null;

  return <section id="galerija-aktivnosti" className={`${shared.section} ${shared.white}`} aria-labelledby="activity-gallery-title">
    <div className="container">
      <div className={shared.sectionHeading} data-reveal>
        <div><span className="eyebrow">Igra, istraživanje, otkrića</span><h2 id="activity-gallery-title">{title}<span className="accent-dot">.</span></h2></div>
        <p>{description}</p>
      </div>
      {photos.some(photo => photo.isDemo) && <div className={styles.demoNote}><span className={shared.demoBadge}>Demo fotografije</span><p>Ilustrativni primeri aktivnosti, do dodavanja fotografija iz Panoramice. Prikazana deca i prostori nisu iz našeg vrtića.</p></div>}
      <p className={styles.hint}><Icon name="expand" />Kliknite na fotografiju i pogledajte je izbliza.</p>
      <ul className={styles.grid}>
        {photos.map((photo, index) => <li className={styles.card} key={photo.id} data-reveal>
          <figure>
            <button type="button" className={styles.photo} data-photo-id={photo.id} aria-haspopup="dialog" aria-label={`Uvećaj fotografiju ${index + 1} od ${photos.length}: ${photo.caption}${photo.isDemo ? ", demo fotografija" : ""}`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }}>
              <Image src={photo.src} alt={photo.alt} width={photo.width ?? 1200} height={photo.height ?? 800} style={{ objectPosition: photo.imagePosition }} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 44vw, 380px" />
              {photo.isDemo && <span className={styles.demoTag}>Demo</span>}
              <span className={styles.expand} aria-hidden="true"><Icon name="expand" /></span>
            </button>
            <figcaption className={styles.caption}><h3>{photo.caption}</h3>{photo.activityDescription && <p>{photo.activityDescription}</p>}</figcaption>
          </figure>
        </li>)}
      </ul>
      <div className={styles.bottom}><Link className="text-link" href="/galerija/">Pogledajte celu galeriju<Icon name="arrow" /></Link></div>
      <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }} />
    </div>
  </section>;
}
