import React, { useEffect, useRef, useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  ArrowRight
} from 'lucide-react';
import { TranscargoTruckIcon, TranscargoWarehouseIcon } from './TranscargoIcons';
import AIBadge from './AIBadge';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleScrollToServices = (e) => {
    const target = document.getElementById('services');
    if (target) {
      e.preventDefault();
      const fixedHeight = window.innerWidth <= 768 ? 68 : 76;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className={`pieper-about-section ${isVisible ? 'is-revealed' : ''}`} 
      id="about" 
      aria-labelledby="about-heading"
    >
      {/* Background Watermark Monogram */}
      <div className="about-watermark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="watermark-svg">
          <path 
            d="M 30,30 L 110,30 C 145,30 165,50 165,85 C 165,120 145,140 110,140 L 70,140 L 50,180 L 25,180 L 50,140 L 30,140 Z M 70,60 L 70,110 L 105,110 C 125,110 135,100 135,85 C 135,70 125,60 105,60 Z" 
            fill="currentColor" 
          />
        </svg>
      </div>

      <div className="about-main-container">
        {/* Left Column: Company Introduction & Trust Points */}
        <div className="about-content-column">
          {/* Eyebrow with Lime Accent */}
          <div className="about-eyebrow-wrapper">
            <span className="about-eyebrow-line" aria-hidden="true" />
            <span className="about-eyebrow-text">ÜBER UNS</span>
          </div>

          {/* Main Heading */}
          <h2 id="about-heading" className="about-heading">
            <span className="heading-line-dark">Seit 1978.</span>
            <br />
            <span className="heading-line-dark">Ihr Partner in </span>
            <span className="heading-highlight-lime">der Logistik.</span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="about-paragraph">
            PIEPER Internationale Transporte steht für zuverlässige Transport- und 
            Lagerlogistik in Deutschland und Europa. Mit einem modernen Fuhrpark, flexiblen 
            Lagerlösungen und einem erfahrenen Team bieten wir maßgeschneiderte 
            Logistiklösungen aus einer Hand. Dabei bilden höchste Ansprüche an Qualität, 
            Zuverlässigkeit und Effizienz die Grundlage unseres täglichen Handelns.
          </p>

          {/* Trust & Value Points */}
          <div className="about-value-points" role="list">
            {/* Value Point 1: Zuverlässig */}
            <div className="value-point-item" role="listitem">
              <div className="value-icon-box">
                <ShieldCheck className="value-icon" size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="value-title">Zuverlässig</h3>
              <p className="value-desc">Planungssicherheit auf jeder Strecke.</p>
            </div>

            <div className="value-divider" aria-hidden="true" />

            {/* Value Point 2: Erfahren */}
            <div className="value-point-item" role="listitem">
              <div className="value-icon-box">
                <Users className="value-icon" size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="value-title">Erfahren</h3>
              <p className="value-desc">Ein starkes Team für starke Ergebnisse.</p>
            </div>

            <div className="value-divider" aria-hidden="true" />

            {/* Value Point 3: Effizient */}
            <div className="value-point-item" role="listitem">
              <div className="value-icon-box">
                <TrendingUp className="value-icon" size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="value-title">Effizient</h3>
              <p className="value-desc">Optimale Prozesse für Ihren Erfolg.</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="about-cta-wrapper">
            <a
              href="#services"
              onClick={handleScrollToServices}
              className="about-cta-button btn-slide-left"
              aria-label="Mehr über unsere Leistungen erfahren"
            >
              <span>Mehr über unsere Leistungen</span>
              <ArrowRight className="about-btn-arrow" size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: 2-Card Visual Showcase (Transport & Lagerlogistik) */}
        <div className="about-showcase-column">
          <div className="about-showcase-stack">
            {/* Image 1: Main Highway Transport Truck */}
            <div className="about-image-card about-card-truck">
              <AIBadge />
              <img loading="lazy" decoding="async"
                src="./images/truck_highway_main.webp"
                alt="Pieper IVECO S-WAY LKW im Straßentransport auf der Autobahn"
                className="about-card-img about-truck-img"
                loading="lazy"
                width="2043"
                height="591"
              />
            </div>

            {/* Image 2: Linde E20 Forklift in Warehouse */}
            <div className="about-image-card about-card-warehouse">
              <AIBadge />
              <img loading="lazy" decoding="async"
                src="./images/linde_e20_lager.webp"
                alt="Linde E20 Gabelstapler mit Pieper-Logo im modernen Lagerhaus"
                className="about-card-img about-warehouse-img"
                loading="lazy"
                width="1448"
                height="1086"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Statistics / Information Band */}
      <div className="about-stats-band" role="region" aria-label="Unternehmensfakten">
        {/* Background Landscape / Road Tint Overlay */}
        <div className="stats-bg-overlay" aria-hidden="true" />
        
        {/* Subtle Watermark Branding across band matching reference */}
        <div className="stats-watermark-text" aria-hidden="true">PIEPER</div>

        <div className="stats-band-container">
          {/* Card 1: Transportlösungen */}
          <div className="stat-block">
            <div className="stat-icon-wrapper">
              <TranscargoTruckIcon className="stat-icon" size={54} />
            </div>
            <div className="stat-text-wrapper">
              <span className="stat-highlight-title">Transportlösungen</span>
              <span className="stat-subtitle">Termintreue &amp; Präzision auf jeder Route</span>
            </div>
          </div>

          <div className="stat-divider" aria-hidden="true" />

          {/* Card 2: Lagerlösungen */}
          <div className="stat-block">
            <div className="stat-icon-wrapper">
              <TranscargoWarehouseIcon className="stat-icon" size={54} />
            </div>
            <div className="stat-text-wrapper">
              <span className="stat-highlight-title">Lagerlösungen</span>
              <span className="stat-subtitle">Moderne Lager- &amp; Umschlaglogistik</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
