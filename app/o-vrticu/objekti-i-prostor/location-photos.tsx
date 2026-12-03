"use client";

import { useRef, useState } from "react";
import Image from "../../components/site-image";
import { Icon } from "../../components/icons";
import { PhotoLightbox } from "../../components/photo-lightbox";
import type { GalleryPhoto } from "../../data/gallery";
import styles from "./locations.module.css";

export function LocationPhotos({ locationName, photos }: { locationName: string; photos: GalleryPhoto[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  if (!photos.length) return null;

  return <>
    <ul className={styles.photos} aria-label={`Fotografije prostora: ${locationName}`}>
      {photos.map((photo, index) => <li key={photo.id}>
        <button type="button" aria-haspopup="dialog" aria-label={`Uvećaj fotografiju ${index + 1} od ${photos.length}: ${photo.alt}`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }}>
          <Image src={photo.src} alt={photo.alt} width={photo.width ?? 1000} height={photo.height ?? 667} sizes={index === 0 ? "(max-width: 750px) 90vw, 575px" : "(max-width: 750px) 28vw, 180px"} />
          <span className={styles.expand} aria-hidden="true"><Icon name="expand" /></span>
        </button>
      </li>)}
    </ul>
    <p className={styles.hint}>Kliknite na fotografiju i zavirite u naš prostor.</p>
    <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} showLocation onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }} />
  </>;
}
