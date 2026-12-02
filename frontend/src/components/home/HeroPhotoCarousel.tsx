"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "sign.jpg", title: "A night at Lesukaa", alt: "Lesukaa lounge illuminated for the evening" },
  { src: "room.jpg", title: "Dining room", alt: "The restaurant and dining room" },
  { src: "flowers.jpg", title: "Celebrations", alt: "A celebration setup at Lesukaa" },
  { src: "cups.jpg", title: "Drinks with friends", alt: "Drinks served at Lesukaa" },
  { src: "hall.jpg", title: "Main event hall", alt: "Lesukaa main event hall" },
];

export function HeroPhotoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function goTo(index: number) {
    const element = track.current;
    if (!element) return;
    const next = (index + photos.length) % photos.length;
    const slide = element.children.item(next) as HTMLElement | null;
    if (!slide) return;
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollTo({ left: next * (slide.getBoundingClientRect().width + gap), behavior: "smooth" });
    setActive(next);
  }

  function syncActive() {
    const element = track.current;
    if (!element) return;
    const slide = element.firstElementChild as HTMLElement | null;
    if (!slide) return;
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    const step = slide.getBoundingClientRect().width + gap;
    setActive(Math.max(0, Math.min(photos.length - 1, Math.round(element.scrollLeft / step))));
  }

  return (
    <div className="hero-carousel" aria-label="Lesukaa photo highlights">
      <button className="hero-carousel-arrow" type="button" onClick={() => goTo(active - 1)} aria-label="Previous photo">
        <ChevronLeft size={19} aria-hidden="true" />
      </button>
      <div className="hero-carousel-track" ref={track} onScroll={syncActive}>
        {photos.map((photo) => (
          <figure className="hero-carousel-slide" key={photo.src}>
            <Image src={`/images/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 760px) 72vw, 210px" />
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <button className="hero-carousel-arrow" type="button" onClick={() => goTo(active + 1)} aria-label="Next photo">
        <ChevronRight size={19} aria-hidden="true" />
      </button>
      <div className="hero-carousel-dots" aria-label="Choose a photo">
        {photos.map((photo, index) => (
          <button
            className={active === index ? "active" : ""}
            type="button"
            aria-label={`Show photo ${index + 1}: ${photo.title}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => goTo(index)}
            key={photo.src}
          />
        ))}
      </div>
    </div>
  );
}
