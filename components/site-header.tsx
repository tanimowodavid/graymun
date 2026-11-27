"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const sections = [
  { label: "Rooms", id: "rooms" },
  { label: "Dining", id: "dining" },
  { label: "Experiences", id: "experiences" },
  { label: "Gallery", id: "gallery" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const navigationTarget = useRef<string | null>(null);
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

  function closeAfterNavigation(id: string) {
    navigationTarget.current = id;
    dialog.current?.close();
  }

  function onClose() {
    setMenuOpen(false);
    const id = navigationTarget.current;
    navigationTarget.current = null;
    if (id) {
      // Wait for background scrolling to be restored before focusing the section.
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      });
    } else {
      menuTrigger.current?.focus();
    }
  }

  return (
    <header className={`site-header${scrolled || pathname !== "/" ? " site-header--solid" : ""}`}>
      <div className="header-inner page-width">
        <Link href="/" className="wordmark" aria-label="GRAY MÜN home">GRAY MÜN</Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(({ label, id }) => <Link key={id} href={`/#${id}`}>{label}</Link>)}
        </nav>
        <Link href="/#stay-search" className="button button--outline header-stay">Find a stay</Link>
        <button ref={menuTrigger} className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={menuOpen}
          onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>Menu</button>
      </div>
      <dialog id="mobile-menu" className="mobile-menu" ref={dialog} aria-labelledby="menu-title" onClose={onClose}>
        <div className="mobile-menu-top">
          <span id="menu-title" className="wordmark">GRAY MÜN</span>
          <button type="button" className="menu-toggle" onClick={() => dialog.current?.close()}>Close menu</button>
        </div>
        <nav aria-label="Mobile navigation">
          {sections.map(({ label, id }) => <Link key={id} href={`/#${id}`} onClick={() => closeAfterNavigation(id)}>{label}</Link>)}
        </nav>
        <Link href="/#stay-search" className="button button--solid" onClick={() => closeAfterNavigation("stay-search")}>Find a stay</Link>
      </dialog>
    </header>
  );
}
