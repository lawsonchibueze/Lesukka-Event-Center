"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function HeroContent() {
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = contentRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add("is-visible"); observer.disconnect(); }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="hero-content reveal-on-scroll" ref={contentRef}>
      <p className="eyebrow">THE CITY&apos;S FINEST NIGHT OUT</p>
      <h1>LESUKAA</h1>
      <p className="hero-subtitle">Lounge, club, restaurant and event center<br className="desktop-break" /> under one roof.</p>
      <div className="hero-actions"><Link className="button button-primary" href="/book">Reserve a table <span>↗</span></Link><a className="button button-ghost" href="#about">What we offer</a></div>
      <a className="scroll-cue" href="#about"><span className="scroll-line" /> Scroll to explore</a>
    </div>
  );
}
