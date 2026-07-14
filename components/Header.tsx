"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeNav = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="header">
      <a className="brand" href="#ana-sayfa" aria-label="Yıldız Kaporta Boya ana sayfa" onClick={closeNav}>
        <Image src="/logo.png" alt="" className="brand-logo" width={48} height={48} />
        <span className="brand-text">
          <span className="brand-name">Yıldız</span>
          <span className="brand-tag">Kaporta Boya</span>
        </span>
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
      </button>
      <nav className={`nav${open ? " is-open" : ""}`} id="nav" aria-label="Ana menü">
        <a href="#hizmetler" onClick={closeNav}>
          Hizmetler
        </a>
        <a href="#hakkimizda" onClick={closeNav}>
          Hakkımızda
        </a>
        <a href="#iletisim" onClick={closeNav}>
          İletişim
        </a>
        <a className="nav-cta" href="tel:+905396157996">
          Ara: 539 615 7996
        </a>
      </nav>
    </header>
  );
}
