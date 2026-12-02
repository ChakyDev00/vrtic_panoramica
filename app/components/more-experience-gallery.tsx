"use client";

import { useRef, useState } from "react";
import Image from "./site-image";
import { Icon } from "./icons";
import { PhotoLightbox, type LightboxPhoto } from "./photo-lightbox";
import shared from "./inner-page.module.css";
import gallery from "./activity-gallery.module.css";
import styles from "./more-experience-page.module.css";

export function MoreExperienceGallery({ photos }: { photos: LightboxPhoto[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return <section id="galerija-biblioteke" className={`${shared.section} ${shared.white}`} aria-labelledby="library-gallery-title">
    <div className="container">
      <div className={shared.centerHeading}>
        <span className="eyebrow">Zavirite medju naše knjige</span>
        <h2 id="library-gallery-title">Naša mala biblioteka<span className="accent-dot">.</span></h2>
        <p>Police pune priča, slikovnica i novih svetova koje otkrivamo zajedno.</p>
      </div>
      <p className={gallery.hint}><Icon name="expand" />Kliknite na fotografiju i pogledajte je izbliza.</p>
      <ul className={`${gallery.grid} ${styles.photos}`}>
        {photos.map((photo, index) => <li className={gallery.card} key={photo.src}>
          <figure>
            <button type="button" className={`${gallery.photo} ${styles.photo}`} aria-haspopup="dialog" aria-label={`Uvećaj fotografiju ${index + 1} od ${photos.length}: ${photo.caption}`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 600px) 90vw, 400px" />
              <span className={gallery.expand} aria-hidden="true"><Icon name="expand" /></span>
            </button>
            <figcaption className={gallery.caption}><h3>{photo.caption}</h3></figcaption>
          </figure>
        </li>)}
      </ul>
      <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }} />
    </div>
  </section>;
}
