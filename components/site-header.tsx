"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const sections = ["Rooms", "Dining", "Experiences", "Gallery"];

function PendingNavigation() {
  return <>{sections.map((label) => (
    <span key={label} aria-disabled="true" className="pending-link">
      {label}<span className="sr-only"> (coming in a later milestone)</span>
    </span>
  ))}</>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled || pathname !== "/" ? " site-header--solid" : ""}`}>
      <div className="header-inner page-width">
        <Link href="/" className="wordmark" aria-label="GRAY MÜN home">GRAY MÜN</Link>
        <nav className="desktop-nav" aria-label="Main navigation"><PendingNavigation /></nav>
        <span className="button button--outline pending-stay" aria-disabled="true">
          Find a stay<span className="sr-only"> (coming in milestone 5)</span>
        </span>
        <button ref={menuTrigger} className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={menuOpen}
          onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>Menu</button>
      </div>
      <dialog id="mobile-menu" className="mobile-menu" ref={dialog} aria-labelledby="menu-title"
        onClose={() => { setMenuOpen(false); menuTrigger.current?.focus(); }}>
        <div className="mobile-menu-top">
          <span id="menu-title" className="wordmark">GRAY MÜN</span>
          <button type="button" className="menu-toggle" onClick={() => dialog.current?.close()}>Close menu</button>
        </div>
        <nav aria-label="Mobile navigation"><PendingNavigation /></nav>
        <p>Rooms, dining and more are coming in the next milestones.</p>
        <Link href="/#preview" className="button button--outline" onClick={() => dialog.current?.close()}>View the homepage preview</Link>
      </dialog>
    </header>
  );
}
