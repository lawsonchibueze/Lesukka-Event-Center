"use client";

import Image from "next/image";
import { useState } from "react";

type LoadingImageProps = { src: string; alt: string; className?: string };

export default function LoadingImage({ src, alt, className = "" }: LoadingImageProps) {
  const [loaded, setLoaded] = useState(false);
  return <div className={`image-loader ${loaded ? "is-loaded" : ""} ${className}`}><span className="image-skeleton" aria-hidden="true" /><Image src={src} alt={alt} fill sizes="(max-width: 720px) 100vw, 50vw" onLoad={() => setLoaded(true)} /></div>;
}
