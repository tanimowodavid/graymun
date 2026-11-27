"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AssetImage } from "@/components/asset-image";
import { assets } from "@/data/assets";
import { categories, galleryItems, type GalleryCategory } from "./gallery-items";
import styles from "./gallery.module.css";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const items = galleryItems.filter(item => category === "All" || item.category === category);
  const active = activeIndex === null ? null : items[activeIndex];
  const opened = activeIndex !== null;

  useEffect(() => {
    if (!opened) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [opened]);

  function step(direction: number) {
    setActiveIndex(index => index === null ? null : (index + direction + items.length) % items.length);
  }

  function navigate(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <>
      <div className="page-width">
        <div className={styles.filters} role="group" aria-label="Filter gallery">
          {categories.map(filter => <button type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter}</button>)}
        </div>
        <p role="status" className={styles.count}>{items.length} views{category !== "All" ? ` / ${category}` : ""}</p>
        <ul className={styles.masonry} aria-label={`${category} gallery`}>
          {items.map((item, index) => <li key={item.id}><figure>
            <button type="button" className={styles.tile} aria-label={`View ${assets[item.id].alt}`} aria-haspopup="dialog"
              onClick={event => { trigger.current = event.currentTarget; setActiveIndex(index); dialog.current?.showModal(); }}>
              <AssetImage id={item.id} sizes="(max-width: 35rem) 100vw, (max-width: 64rem) 48vw, 30vw" decorative />
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure></li>)}
        </ul>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="viewer-title" aria-describedby="viewer-help" onKeyDown={navigate}
        onClose={() => { setActiveIndex(null); trigger.current?.focus(); }}>
        <div className={styles.viewerTop}><h2 id="viewer-title">A closer look</h2><button type="button" onClick={() => dialog.current?.close()}>Close viewer</button></div>
        <p id="viewer-help" className="sr-only">Use the left and right arrow keys to browse. Escape closes the viewer.</p>
        <div className={styles.viewerBody}>
          {active && <figure style={{ width: `min(100%, calc((100dvh - 14rem) * ${assets[active.id].aspectRatio}))` }}>
            <AssetImage id={active.id} sizes="90vw" decorative />
            <figcaption aria-live="polite"><strong>{active.caption}</strong><p>{assets[active.id].alt}</p></figcaption>
          </figure>}
        </div>
        <div className={styles.viewerControls}>
          <button type="button" onClick={() => step(-1)} disabled={items.length < 2}>Previous</button>
          <span aria-live="polite">{activeIndex === null ? "" : `${activeIndex + 1} of ${items.length}`}</span>
          <button type="button" onClick={() => step(1)} disabled={items.length < 2}>Next</button>
        </div>
      </dialog>
    </>
  );
}
