"use client";

import Image from "./site-image";
import { useRef, useState } from "react";
import { Icon } from "./icons";
import { PhotoLightbox } from "./photo-lightbox";
import type { GalleryPhoto } from "../data/gallery";

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  function open(index: number) {
    lastTriggerRef.current = galleryRef.current?.querySelector<HTMLButtonElement>(`[data-photo-index="${index}"]:not([data-copy])`) ?? null;
    setSelected(index);
  }
  return <>
    <div ref={galleryRef} className={`gallery-marquee${selected !== null ? " is-paused" : ""}`} data-reveal>
      {[0, 1].filter(row => row === 0 || photos.length > 4).map((row) => <div className={`gallery-row gallery-row-${row + 1}`} key={row} role="group" aria-label={`${row + 1}. red fotografija`} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.scrollLeft = 0; }}>
        <div className="gallery-track">
          {[0, 1].map((copy) => <div className="gallery-group" key={copy}>
            {photos.slice(row * 4, row * 4 + 4).map((photo, position) => {
              const index = row * 4 + position;
              return <button key={photo.id} type="button" className={`gallery-photo gallery-photo-${index + 1}`} data-photo-index={index} data-copy={copy ? "true" : undefined} aria-hidden={copy ? true : undefined} tabIndex={copy ? -1 : 0} aria-label={`Uvećaj fotografiju ${index + 1} od ${photos.length}: ${photo.alt}`} aria-haspopup="dialog" onClick={() => open(index)} onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }); }}>
                <Image src={photo.src} alt={copy ? "" : photo.alt} width={1000} height={667} style={{ objectPosition: photo.imagePosition }} sizes="(max-width: 600px) 200px, (max-width: 1100px) 275px, 300px" /><span className="gallery-expand"><Icon name="expand" /></span><span className="gallery-caption">{photo.caption}</span>
              </button>;
            })}
          </div>)}
        </div>
      </div>)}
    </div>
    <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => { setSelected(null); lastTriggerRef.current?.focus({ preventScroll: true }); }} />
  </>;
}
