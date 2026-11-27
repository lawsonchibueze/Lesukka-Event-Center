import Navbar from "./components/Navbar";
import HeroContent from "./components/HeroContent";
import LoadingImage from "./components/LoadingImage";
import ScrollObserver from "./components/ScrollObserver";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main id="top">
      <ScrollObserver />
      <Navbar />
      <section className="hero" aria-label="Lesukaa welcome">
        <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/lesukaa-hero.mp4" type="video/mp4" /></video>
        <div className="hero-overlay" /><HeroContent /><div className="hero-side-label">PORT HARCOURT · NIGERIA</div>
      </section>
      <section className="spaces-section scroll-reveal" id="about">
        <div className="spaces-copy"><p className="eyebrow">THE LESUKAA EXPERIENCE</p><h2>Where the night<br /><em>finds its rhythm</em></h2><p>Settle in at the lounge, eat well, dance late or host your biggest day. Each moment gets its own room.</p><a className="spaces-link" href="#experiences">Explore our spaces <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div className="spaces-gallery">
          <article className="space-card space-card-cocktail"><LoadingImage src="/lesukaa-cocktail.png" alt="Cocktail served at Lesukaa" className="space-image" /><div className="space-card-label"><span>01 / SIGNATURE DRINKS</span><strong>Cocktails</strong></div></article>
          <article className="space-card space-card-lounge" id="lounge"><LoadingImage src="/lesukaa-hall.jpg" alt="Lesukaa event hall dressed for a celebration" className="space-image" /><div className="space-card-label"><span>02 / GATHER TOGETHER</span><strong>Lounge &amp; events</strong></div></article>
        </div>
      </section>
      <section className="experiences-section" id="experiences"><div className="section-heading"><p className="eyebrow">FOUR WAYS TO SPEND YOUR TIME</p></div><div className="experience-cards"><article id="lounge"><LoadingImage src="/lesukaa-lounge.jpg" alt="Lesukaa lounge" className="experience-image" /><h3>The Lounge</h3><p>Deep seats, shisha and cocktails.</p></article><article id="club"><LoadingImage src="/lesukaa-club.jpg" alt="Lesukaa club" className="experience-image" /><h3>The Club</h3><p>DJs, bottle service, VIP booths.</p></article><article id="restaurant"><LoadingImage src="/lesukaa-food.jpg" alt="Lesukaa restaurant food" className="experience-image" /><h3>The Restaurant</h3><p>Grills, small plates, local classics.</p></article><article id="events"><LoadingImage src="/lesukaa-event-hall.jpg" alt="Lesukaa event center" className="experience-image" /><h3>Event Center</h3><p>A hall for up to 400 guests.</p></article></div></section>
      <section className="statement-section"><h2>Your go-to spot for nights out, game days, and every kind of celebration</h2></section>
      <section className="planning-section"><div className="planning-gallery"><LoadingImage src="/lesukaa-event-hall.jpg" alt="Lesukaa event hall setup" className="planning-image planning-main-image" /><LoadingImage src="/lesukaa-lounge.jpg" alt="Lesukaa lounge tables" className="planning-image planning-small-image" /></div><div className="planning-copy"><p className="eyebrow">EVENTS AT LESUKAA</p><h2>Your event, planned with you</h2><p>Tell us the date, the guest count and the mood. We handle seating, sound, lighting, catering and drinks, so you can enjoy your own occasion.</p><a className="button button-primary" href="/book">Plan an event <ArrowUpRight size={15} aria-hidden="true" /></a></div></section>
      <section className="contact-strip"><div><h3>Find us</h3><p>Port Harcourt, Nigeria</p></div><div><h3>Opening hours</h3><p>Mon–Sun · 12:00–late</p></div><div><h3>Contact</h3><p>hello@lesukaa.com</p></div></section>
      <footer id="contact"><span>LESUKAA</span><a href="mailto:hello@lesukaa.com">hello@lesukaa.com <ArrowUpRight size={14} aria-hidden="true" /></a><small>© 2026 Lesukaa Lounge &amp; Event Center</small></footer>
    </main>
  );
}
