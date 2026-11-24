"use client";

import { useEffect, useId, useRef } from "react";
import Image from "./site-image";
import { Icon } from "./icons";
import { galleryLocationName, type GalleryPhoto } from "../data/gallery";
import styles from "./photo-lightbox.module.css";

export type LightboxPhoto = Pick<GalleryPhoto, "src" | "alt" | "caption" | "category" | "isDemo"> & {
  locationId?: GalleryPhoto["locationId"];
  width?: number;
  height?: number;
};

type Props = {
  photos: LightboxPhoto[];
  selected: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
  showLocation?: boolean;
};

export function PhotoLightbox({ photos, selected, onSelect, onClose, showLocation = false }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const photo = selected === null ? undefined : photos[selected];

  useEffect(() => {
    if (selected !== null && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
      closeRef.current?.focus();
    }
  }, [selected]);

  function move(direction: number) {
    if (selected !== null) onSelect((selected + direction + photos.length) % photos.length);
  }

  return <dialog className="lightbox" ref={dialogRef} aria-labelledby={titleId} onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
    onKeyDown={event => {
      if (event.key === "Tab") {
        const controls = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    }}>
    <div className="lightbox-content"><div className="lightbox-top"><span>Naš mali svet{photo?.isDemo ? " · demo fotografija" : ""}</span><button ref={closeRef} className="lightbox-control" type="button" onClick={() => dialogRef.current?.close()} aria-label="Zatvori uvećanu fotografiju"><Icon name="close" /></button></div>
      {photo && <><Image className="lightbox-image" src={photo.src} width={photo.width ?? 1200} height={photo.height ?? 800} sizes="(max-width: 800px) 92vw, 1000px" alt={photo.alt} /><div className="lightbox-bottom"><div className={styles.caption} aria-live="polite" aria-atomic="true"><h2 className={styles.title} id={titleId}>{photo.caption}</h2><span>{selected! + 1} / {photos.length} · {photo.category}{showLocation && photo.locationId ? ` · ${galleryLocationName(photo.locationId)}` : ""}</span></div>{photos.length > 1 && <div className="lightbox-arrows"><button type="button" className="lightbox-control previous" onClick={() => move(-1)} aria-label="Prethodna fotografija"><Icon name="arrow" /></button><button type="button" className="lightbox-control" onClick={() => move(1)} aria-label="Sledeća fotografija"><Icon name="arrow" /></button></div>}</div></>}
    </div>
  </dialog>;
}
