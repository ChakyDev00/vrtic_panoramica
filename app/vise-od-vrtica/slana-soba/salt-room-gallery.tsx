"use client";

import { useRef, useState } from "react";
import Image from "../../components/site-image";
import { Icon } from "../../components/icons";
import { PhotoLightbox } from "../../components/photo-lightbox";
import { saltRoomPhotos } from "../../data/salt-room";
import shared from "../../components/inner-page.module.css";
import gallery from "../../components/activity-gallery.module.css";
import styles from "./salt-room.module.css";

export function SaltRoomGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return <section id="galerija-slane-sobe" className={`${shared.section} ${shared.white}`} aria-labelledby="salt-gallery-title">
    <div className="container">
      <div className={shared.sectionHeading}>
        <div><span className="eyebrow">Zavirite u naš kutak</span><h2 id="salt-gallery-title">Trenuci iz slane sobe<span className="accent-dot">.</span></h2></div>
        <p>Naš prostor, mali istraživači i igra koja nas okuplja.</p>
      </div>
      <p className={gallery.hint}><Icon name="expand" />Kliknite na fotografiju i pogledajte je izbliza.</p>
      <ul className={gallery.grid}>
        {saltRoomPhotos.map((photo, index) => <li className={gallery.card} key={photo.src}>
          <figure>
            <button type="button" className={`${gallery.photo} ${styles.galleryPhoto}`} aria-haspopup="dialog" aria-label={`Uvećaj fotografiju ${index + 1} od ${saltRoomPhotos.length}: ${photo.caption}`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 44vw, 380px" />
              <span className={gallery.expand} aria-hidden="true"><Icon name="expand" /></span>
            </button>
            <figcaption className={gallery.caption}><h3>{photo.caption}</h3></figcaption>
          </figure>
        </li>)}
      </ul>
      <PhotoLightbox photos={saltRoomPhotos} selected={selected} onSelect={setSelected} onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }} />
    </div>
  </section>;
}
