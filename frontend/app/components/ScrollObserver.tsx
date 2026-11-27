"use client";

import { useEffect } from "react";

export default function ScrollObserver() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".spaces-section, .experiences-section, .statement-section, .planning-section, .contact-strip, .service-section");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return null;
}
