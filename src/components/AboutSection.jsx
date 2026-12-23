import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  Users,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { TranscargoTruckIcon, TranscargoWarehouseIcon } from './TranscargoIcons';
import AIBadge from './AIBadge';
import { useContent } from '../hooks/useContent';

const VALUE_ICONS = { ShieldCheck, Users, TrendingUp };

export default function AboutSection() {
  const about = useContent('about');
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
      // After the scroll settles, ask TransportlogistikSection to sequence-highlight its cards.
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('pieper:highlight-transport-cards'));
      }, 650);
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
            <span className="about-eyebrow-text">{about.eyebrow}</span>
          </div>

          {/* Main Heading */}
          <h2 id="about-heading" className="about-heading">
            <span className="heading-line-dark">{about.headlinePart1}</span>
            <br />
            <span className="heading-line-dark">{about.headlinePart2}</span>
            <span className="heading-highlight-lime">{about.headlineHighlight}</span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="about-paragraph">{about.paragraph}</p>

          {/* Trust & Value Points */}
          <div className="about-value-points" role="list">
            {(about.values || []).map((val, i) => {
              const IconComp = VALUE_ICONS[val.icon] || ShieldCheck;
              return (
                <React.Fragment key={val.title + i}>
                  {i > 0 && <div className="value-divider" aria-hidden="true" />}
                  <div className="value-point-item" role="listitem">
                    <div className="value-icon-box">
                      <IconComp className="value-icon" size={24} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <h3 className="value-title">{val.title}</h3>
                    <p className="value-desc">{val.desc}</p>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="about-cta-wrapper">
            <a
              href="#services"
              onClick={handleScrollToServices}
              className="about-cta-button btn-slide-left"
              aria-label={about.ctaAriaLabel || about.ctaLabel}
            >
              <span>{about.ctaLabel}</span>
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
                src={about.images?.truck?.src || "./images/truck_highway_main.webp"}
                alt={about.images?.truck?.alt || "Pieper IVECO S-WAY LKW im Straßentransport auf der Autobahn"}
                className="about-card-img about-truck-img"
                width="1024"
                height="768"
              />
            </div>

            {/* Image 2: Linde E20 Forklift in Warehouse */}
            <div className="about-image-card about-card-warehouse">
              <AIBadge />
              <img loading="lazy" decoding="async"
                src={about.images?.warehouse?.src || "./images/linde_e20_lager.webp"}
                alt={about.images?.warehouse?.alt || "Linde E20 Gabelstapler mit Pieper-Logo im modernen Lagerhaus"}
                className="about-card-img about-warehouse-img"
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
          {(about.stats || []).map((stat, i) => {
            const Icon = i === 0 ? TranscargoTruckIcon : TranscargoWarehouseIcon;
            return (
              <React.Fragment key={stat.title + i}>
                {i > 0 && <div className="stat-divider" aria-hidden="true" />}
                <div className="stat-block">
                  <div className="stat-icon-wrapper">
                    <Icon className="stat-icon" size={54} />
                  </div>
                  <div className="stat-text-wrapper">
                    <span className="stat-highlight-title">{stat.title}</span>
                    <span className="stat-subtitle">{stat.subtitle}</span>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
