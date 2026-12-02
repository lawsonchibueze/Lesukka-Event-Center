"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "../../../app/providers";

const links = [
  { href: "/spaces", label: "Spaces" },
  { href: "/menu", label: "Menu" },
  { href: "/live", label: "Live & Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const solid = !isHome || scrolled || menuOpen;

  return (
    <header className={`site-header ${solid ? "is-solid" : ""}`}>
      <nav className="container nav-inner" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Lesukaa home">
          <span className="brand-mark"><Image src="/images/lesukaa-logo.jpg" alt="" width={34} height={34} /></span>
          <span className="brand-name">LESUKAA<span className="brand-caption">LOUNGE &amp; EVENT CENTRE</span></span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link className="nav-link" href={link.href} aria-current={pathname === link.href ? "page" : undefined} key={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="button button-primary button-small" href="/book">Book now <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>

        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div className={`mobile-nav ${menuOpen ? "is-open" : ""}`}>
        {links.map((link) => (
          <Link className="nav-link" href={link.href} aria-current={pathname === link.href ? "page" : undefined} key={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link className="button button-primary" href="/book" onClick={() => setMenuOpen(false)}>Book now <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}
