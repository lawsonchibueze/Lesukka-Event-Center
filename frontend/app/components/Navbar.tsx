"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [["Lounge", "/lounge"], ["Club", "/club"], ["Events", "/events"], ["Restaurant", "/restaurant"]];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const savedTheme = window.localStorage.getItem("lesukaa-theme");
    if (savedTheme === "light") {
      // Restore persisted UI preference after the browser becomes available.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLight(true);
      document.documentElement.dataset.theme = "light";
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const nextLight = !light;
    setLight(nextLight);
    document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    window.localStorage.setItem("lesukaa-theme", nextLight ? "light" : "dark");
  }

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <Link className="brand" href="/" aria-label="Lesukaa home">
          <span className="brand-mark"><Image src="/lesukaa-logo.jpg" alt="" width={30} height={30} /></span>
          <span>LESUKAA</span>
        </Link>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map(([label, href]) => <Link className={pathname === href ? "is-active" : ""} href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</Link>)}
          <Link className="nav-cta" href="/book" onClick={() => setMenuOpen(false)}>Book now <ArrowUpRight size={12} aria-hidden="true" /></Link>
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${light ? "dark" : "light"} mode`}>{light ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}</button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </nav>
    </header>
  );
}
