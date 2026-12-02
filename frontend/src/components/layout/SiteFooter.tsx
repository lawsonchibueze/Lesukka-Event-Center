import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="app-footer">
      <div>
        <Link className="brand" href="/" aria-label="Lesukaa home">
          <span className="brand-mark"><Image src="/images/lesukaa-logo.jpg" alt="" width={34} height={34} /></span>
          <span className="brand-name">LESUKAA<span className="brand-caption">LOUNGE &amp; EVENT CENTRE</span></span>
        </Link>
        <p>Sports bar · Lounge · Club · Event centre · Restaurant</p>
      </div>
      <div>
        <h3>Visit us</h3>
        <p>Plot 337 Peter Odili Road<br />Trans Amadi, Port Harcourt</p>
        <p>Open every day from 12 PM</p>
      </div>
      <div>
        <h3>Reservations</h3>
        <div className="footer-list">
          <a href="tel:08188591010">0818 859 1010</a>
          <a href="tel:09161091171">0916 109 1171</a>
          <Link href="/contact">Contact &amp; directions</Link>
        </div>
      </div>
      <div>
        <h3>Follow &amp; manage</h3>
        <div className="footer-list">
          <a href="https://instagram.com/lesukaaphc" target="_blank" rel="noreferrer">@lesukaaphc</a>
          <Link href="/staff">Staff portal</Link>
        </div>
      </div>
    </footer>
  );
}
