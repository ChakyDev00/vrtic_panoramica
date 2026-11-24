"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Image from "../components/site-image";
import { Icon } from "../components/icons";
import { PhotoLightbox } from "../components/photo-lightbox";
import { galleryCategories, galleryLocations, galleryLocationName, learningActivities, type GalleryLocation, type GalleryCategory, type GalleryPhoto } from "../data/gallery";
import shared from "../components/inner-page.module.css";
import styles from "./gallery.module.css";

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<"Sve" | GalleryCategory>("Sve");
  const [location, setLocation] = useState<"all" | GalleryLocation>("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const locationPhotos = location === "all" ? photos : photos.filter(photo => photo.locationId === location);
  const filtered = filter === "Sve" ? locationPhotos : locationPhotos.filter(photo => photo.category === filter);
  const categories = galleryCategories.filter(category => locationPhotos.some(photo => photo.category === category));
  const availableLocations = galleryLocations.filter(item => photos.some(photo => photo.locationId === item.id));
  const hasActiveFilters = location !== "all" || filter !== "Sve";
  const activeFilterCount = Number(location !== "all") + Number(filter !== "Sve");

  function chooseLocation(id: "all" | GalleryLocation) {
    setLocation(id);
    if (filter !== "Sve" && !photos.some(photo => (id === "all" || photo.locationId === id) && photo.category === filter)) setFilter("Sve");
  }

  return <section className={styles.section} aria-labelledby="gallery-grid-title"><div className="container">
    <div className={styles.toolbar}><div><span className="eyebrow">Svaka fotografija, jedna priča</span><h2 id="gallery-grid-title">Naš svet u slikama<span className="accent-dot">.</span></h2></div><p>Kliknite na fotografiju i pogledajte je izbliza.</p></div>
    <section className={styles.filterPanel} data-expanded={filtersOpen} aria-labelledby="gallery-filters-title">
      <div className={styles.filterHeader}>
        <div className={styles.filterTitle}><span className={styles.filterIcon}><Icon name="filter" /></span><div><h3 id="gallery-filters-title">Filteri galerije</h3><p>Izaberite objekat i sadržaj koji vas zanima.</p></div></div>
        <button type="button" className={styles.filterToggle} aria-expanded={filtersOpen} aria-controls="gallery-filter-controls" onClick={() => setFiltersOpen(open => !open)}><span className={styles.filterIcon}><Icon name="filter" /></span><span className={styles.mobileFilterCopy}><span className={styles.mobileFilterTitle}>Filteri galerije{hasActiveFilters && <span className={styles.filterBadge} aria-label={`Primenjenih filtera: ${activeFilterCount}`}>{activeFilterCount}</span>}</span><span className={styles.mobileFilterSummary}>{filtered.length} fotografija{hasActiveFilters ? " · Filtriran prikaz" : " · Izaberite šta vas zanima"}</span></span><Icon name="chevron" /></button>
        <button type="button" className={styles.resetFilters} disabled={!hasActiveFilters} aria-controls="gallery-results" onClick={() => { setLocation("all"); setFilter("Sve"); }}><Icon name="close" />Poništi filtere</button>
      </div>
      <div id="gallery-filter-controls" className={styles.filterContent}>
      <div className={styles.filterBody}>
        <div className={styles.filterRow}><span id="location-filter-label">Objekat</span><div className={styles.filterOptions} role="group" aria-labelledby="location-filter-label"><button type="button" aria-pressed={location === "all"} aria-controls="gallery-results" onClick={() => chooseLocation("all")}>Svi objekti<span>{photos.length}</span></button>{availableLocations.map(item => <button type="button" key={item.id} aria-pressed={location === item.id} aria-controls="gallery-results" onClick={() => chooseLocation(item.id)}>{item.name}<span>{photos.filter(photo => photo.locationId === item.id).length}</span></button>)}</div></div>
        <div className={styles.filterRow}><span id="category-filter-label">Vrsta sadržaja</span><div className={styles.filterOptions} role="group" aria-labelledby="category-filter-label">{(["Sve", ...categories] as const).map(category => <button type="button" key={category} aria-pressed={filter === category} aria-controls="gallery-results" onClick={() => setFilter(category)}>{category}<span>{category === "Sve" ? locationPhotos.length : locationPhotos.filter(photo => photo.category === category).length}</span></button>)}</div></div>
      </div>
      <div className={styles.filterSummary} role="status" aria-live="polite" aria-atomic="true"><p className={styles.selection}>{location === "all" ? "Svi objekti" : galleryLocationName(location)}<span aria-hidden="true"> · </span>{filter === "Sve" ? "Svi sadržaji" : filter}</p><p className={styles.count}>Prikazano {filtered.length} od {photos.length} fotografija</p></div>
      </div>
    </section>
    <div className={styles.demoNote}><span className={shared.demoBadge}>Demo galerija</span><p>Fotografije prostora su iz arhive; raspodela po objektima je demo. Aktivnosti i događaji su ilustrativni primeri, označeni sa „Demo”, do dostavljanja vaših materijala.</p></div>
    <div id="gallery-results" className={styles.grid}>{filtered.map((photo, index) => <button type="button" className={styles.photo} key={photo.id} data-photo-id={photo.id} data-location={photo.locationId} aria-label={`Uvećaj fotografiju ${index + 1} od ${filtered.length}: ${photo.caption}, ${galleryLocationName(photo.locationId)}${photo.isDemo ? ", demo fotografija" : ""}`} aria-haspopup="dialog" onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }}>
      <Image src={photo.src} alt={photo.alt} width={photo.width ?? 1200} height={photo.height ?? 800} style={{ objectPosition: photo.imagePosition }} sizes="(max-width: 600px) 44vw, (max-width: 1000px) 44vw, 380px" />
      <span className={styles.photoTags}><span>{photo.category}</span>{photo.activityIds?.map(id => <span key={id}>{learningActivities.find(activity => activity.id === id)!.label}</span>)}{photo.isDemo && <span className={styles.demoTag}>Demo</span>}</span><span className={styles.expand}><Icon name="expand" /></span><span className={styles.caption}><span><small>{galleryLocationName(photo.locationId)}</small>{photo.caption}</span><Icon name="arrow" /></span>
    </button>)}</div>
    {!filtered.length && <p className={styles.empty}>Fotografije tek stižu. Zavirite ponovo uskoro.</p>}
    <div className={styles.bottom}><span>Fotografije čuvaju trenutke. Priče im daju glas.</span><Link className="text-link" href="/novosti/">Pročitajte naše priče<Icon name="arrow" /></Link></div>
    <PhotoLightbox photos={filtered} selected={selected} onSelect={setSelected} showLocation onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }} />
  </div></section>;
}
