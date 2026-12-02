import Image from "next/image";

type VenueImageProps = {
  file: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function VenueImage({ file, alt, className = "", sizes = "(max-width: 760px) 90vw, 50vw", priority = false }: VenueImageProps) {
  return (
    <div className={`venue-image ${className}`}>
      <Image src={`/images/${file}`} alt={alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}
