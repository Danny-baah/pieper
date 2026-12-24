import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  ArrowRight, 
  Truck, 
  Boxes, 
  X, 
  CheckCircle2, 
  PhoneCall 
} from 'lucide-react';
import AIBadge from './AIBadge';
import { useContent } from '../hooks/useContent';

function SonderloesungenChecklistIcon({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="19" rx="2" />
      <path d="M9 3.5h6v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2z" />
      <path d="M8.5 10l1.2 1.2 2-2.2" />
      <line x1="13.5" y1="10.2" x2="16.5" y2="10.2" />
      <path d="M8.5 14l1.2 1.2 2-2.2" />
      <line x1="13.5" y1="14.2" x2="16.5" y2="14.2" />
      <path d="M8.5 18l1.2 1.2 2-2.2" />
      <line x1="13.5" y1="18.2" x2="16.5" y2="18.2" />
    </svg>
  );
}

const BRAND_VALUES = [
  'DEUTSCHLAND',
  'EUROPA',
  'ZUVERLÄSSIG',
  'PÜNKTLICH',
  'EFFIZIENT'
];

const SERVICE_ITEMS = [
  {
    id: 'teil-komplett',
    title: 'Teil- und Komplettladungen',
    subtitle: 'LTL & FTL Transportlogistik',
    description: 'Flexible Transportlösungen für Teil- und Komplettladungen. Wir unterstützen Sie bei der zuverlässigen Planung und Durchführung Ihrer Transporte, abgestimmt auf Ihre Sendungsgröße und logistischen Anforderungen.',
    features: [
      'Nationale und europaweite Relationen',
      'Direkttransporte ohne unnötige Umschlagsprozesse',
      'Planungssicherheit mit moderner Disposition'
    ],
    icon: Truck,
  },
  {
    id: 'sammelgut',
    title: 'Sammelgut',
    subtitle: 'Wirtschaftliche Stückgutlogistik',
    description: 'Effiziente Sammelgutlösungen für kleinere Sendungen. Durch die Bündelung geeigneter Transporte ermöglichen wir eine wirtschaftliche und zuverlässige Abwicklung Ihrer Warenbewegungen.',
    features: [
      'Optimale Auslastung durch intelligente Frachtbündelung',
      'Feste Fahrpläne und verlässliche Regellaufzeiten',
      'Sorgfältiges Warenhandling im Umschlag'
    ],
    icon: Boxes,
  },
  {
    id: 'sonderloesungen',
    title: 'Sonderlösungen',
    subtitle: 'Maßgeschneiderte Spezialtransporte',
    description: 'Nicht jede Transportaufgabe ist gleich. Wir entwickeln individuelle Transportlösungen, die auf besondere Anforderungen, spezielle Abläufe und Ihre logistischen Herausforderungen abgestimmt sind.',
    features: [
      'Individuelle Streckenkonzepte und Zeitfenster',
      'Passgenaue Fahrzeug- und Laderaumlösungen',
      'Persönlicher Ansprechpartner für Ihr Vorhaben'
    ],
    icon: SonderloesungenChecklistIcon,
  }
];

export default function TransportlogistikSection() {
  const transport = useContent('transport');
  const [activeModalId, setActiveModalId] = useState(null);
  const [seqHighlightIdx, setSeqHighlightIdx] = useState(null);
  const cardRefs = useRef({});
  const lastFocusedCardRef = useRef(null);
  const modalCloseBtnRef = useRef(null);
  const seqTimersRef = useRef([]);

  const clearSequenceTimers = useCallback(() => {
    seqTimersRef.current.forEach((t) => clearTimeout(t));
    seqTimersRef.current = [];
  }, []);

  useEffect(() => () => clearSequenceTimers(), [clearSequenceTimers]);

  // Allow the About-Section CTA to trigger the card highlight-sequence here.
  useEffect(() => {
    const handler = () => {
      clearSequenceTimers();
      const stepMs = 420;
      SERVICE_ITEMS.forEach((_, idx) => {
        const t = setTimeout(() => setSeqHighlightIdx(idx), idx * stepMs);
        seqTimersRef.current.push(t);
      });
      const endT = setTimeout(() => setSeqHighlightIdx(null), SERVICE_ITEMS.length * stepMs);
      seqTimersRef.current.push(endT);
    };
    window.addEventListener('pieper:highlight-transport-cards', handler);
    return () => window.removeEventListener('pieper:highlight-transport-cards', handler);
  }, [clearSequenceTimers]);

  const scrollAndHighlight = useCallback((e) => {
    if (e) e.preventDefault();
    const isMobile = window.innerWidth <= 768;
    const target = document.getElementById(isMobile ? 'transport-cards' : 'services');
    if (!target) return;
    const fixedHeight = isMobile ? 68 : 76;
    const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    clearSequenceTimers();
    const stepMs = 420;
    const delayStart = 450;
    SERVICE_ITEMS.forEach((_, idx) => {
      const t = setTimeout(() => setSeqHighlightIdx(idx), delayStart + idx * stepMs);
      seqTimersRef.current.push(t);
    });
    const endT = setTimeout(() => setSeqHighlightIdx(null), delayStart + SERVICE_ITEMS.length * stepMs);
    seqTimersRef.current.push(endT);
  }, [clearSequenceTimers]);

  const activeService = SERVICE_ITEMS.find((s) => s.id === activeModalId) || null;

  const openModal = useCallback((id) => {
    lastFocusedCardRef.current = cardRefs.current[id] || null;
    setActiveModalId(id);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalId(null);
    if (lastFocusedCardRef.current) {
      lastFocusedCardRef.current.focus();
    }
  }, []);

  // Handle ESC key and prevent body scroll when modal is open
  useEffect(() => {
    if (!activeModalId) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    // Focus close button in modal when opened
    setTimeout(() => {
      if (modalCloseBtnRef.current) {
        modalCloseBtnRef.current.focus();
      }
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalId, closeModal]);

  return (
    <section 
      id="services" 
      className="pieper-v2-transport-section"
      aria-labelledby="transport-v2-heading"
    >
      {/* ====================================================================
          1. UPPER SECTION: ASYMMETRIC SPLIT COMPOSITION (TEXT LEFT + FULL 4:3 TRUCK RIGHT)
          ==================================================================== */}
      <div className="v2-hero-split-stage">
        <div className="v2-hero-container">
          {/* Left Column: Intro Copy, CTA & Brand Values */}
          <div className="v2-hero-content-col">
            {/* Eyebrow */}
            <div className="v2-eyebrow-wrapper">
              <span className="v2-eyebrow-line" aria-hidden="true" />
              <span className="v2-eyebrow-text">{transport.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h2 id="transport-v2-heading" className="v2-heading">
              <span className="v2-heading-dark">{transport.headlineDark}</span>
              <br />
              <span className="v2-heading-dark">{transport.headlineConnector}</span>
              <span className="v2-heading-lime">{transport.headlineLime}</span>
            </h2>

            {/* Supporting Copy */}
            <p className="v2-supporting-text">{transport.supportingText}</p>

            {/* Bottom Row: CTA Button + Divider + Brand Values List */}
            <div className="v2-action-brand-row">
              {/* CTA Button */}
              <a
                href="#transport-cards"
                onClick={scrollAndHighlight}
                className="v2-cta-button btn-slide-left"
                aria-label="Unsere Serviceleistungen nacheinander hervorheben"
              >
                <span>{transport.ctaLabel}</span>
                <ArrowRight size={16} strokeWidth={2.4} className="v2-btn-arrow" aria-hidden="true" />
              </a>

              {/* Vertical low-contrast divider */}
              <div className="v2-brand-divider" aria-hidden="true" />

              {/* Compact Brand Values List */}
              <ul className="v2-brand-values-list" aria-label="Unternehmenswerte">
                {(transport.brandValues || BRAND_VALUES).map((val) => (
                  <li key={val} className="v2-brand-value-item">
                    {val}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Full-Width & Full-Height 4:3 Truck Photograph */}
          <div className="v2-hero-image-col">
            <div className="v2-truck-frame">
              <AIBadge />
              <img decoding="async"
                src={transport.image?.src || "./images/transportlogistik_hero.webp"}
                alt={transport.image?.alt || "Pieper LKW"}
                className="v2-truck-photo"
                width="1200"
                height="1310"
                loading="eager"
              />
              <div className="v2-truck-lighting-overlay" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. THREE COMPACT SERVICE CARDS (NAMES, ICONS & ARROWS ONLY)
          ==================================================================== */}
      <div id="transport-cards" className="v2-cards-section-wrapper">
        <div className="v2-cards-container">
          <div className="v2-cards-grid" role="list" aria-label="Transportlogistik Dienstleistungen">
            {SERVICE_ITEMS.map((service, idx) => {
              const IconComp = service.icon;
              const isSeqHighlighted = seqHighlightIdx === idx;
              return (
                <div
                  key={service.id}
                  ref={(el) => { cardRefs.current[service.id] = el; }}
                  className={`v2-service-card v2-card-${service.id} ${isSeqHighlighted ? 'is-seq-highlighted' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => openModal(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openModal(service.id);
                    }
                  }}
                  aria-haspopup="dialog"
                  aria-label={`${service.title} Details anzeigen`}
                >
                  {/* Solid Dark Background Layer (matching Lagerlogistik boxes, no photos or numbering) */}
                  <div className="v2-card-dark-gradient" aria-hidden="true" />

                  {/* Card Interactive Content Area */}
                  <div className="v2-card-foreground">
                    <div className="v2-card-title-group">
                      {/* Lime Line Icon */}
                      <div className="v2-card-icon-box" aria-hidden="true">
                        <IconComp size={32} strokeWidth={1.8} className="v2-card-icon" />
                      </div>

                      {/* Card Title */}
                      <h3 className="v2-card-title">{service.title}</h3>

                      {/* Lime Accent Line */}
                      <div className="v2-card-accent-line" aria-hidden="true" />
                    </div>

                    {/* Lower-Right Circular Arrow Button */}
                    <div className="v2-card-action-box" aria-hidden="true">
                      <div className="v2-card-circle-btn">
                        <ArrowRight size={18} strokeWidth={2} className="v2-card-arrow-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ====================================================================
          3. ACCESSIBLE SERVICE DETAIL MODAL DIALOG (PORTALED TO BODY)
          ==================================================================== */}
      {activeService && typeof document !== 'undefined' && createPortal(
        <div 
          className="v2-modal-backdrop" 
          onClick={closeModal}
          role="presentation"
        >
          <div 
            className="v2-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-service-title"
            aria-describedby="modal-service-desc"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Banner (Logo + Service Icon, no photos) */}
            <div className="v2-modal-banner">
              <div className="v2-modal-banner-gradient" aria-hidden="true" />

              {/* Service Icon Badge */}
              <div className="v2-modal-badge" aria-hidden="true">
                <activeService.icon size={26} strokeWidth={2} className="v2-modal-badge-icon" />
              </div>

              {/* Clean Pieper Logo in Header */}
              <img loading="lazy" decoding="async"
                src="./images/pieper_logo_white.png"
                alt="Pieper Internationale Transporte"
                className="v2-modal-logo"
              />

              {/* Close Button */}
              <button 
                ref={modalCloseBtnRef}
                type="button" 
                onClick={closeModal} 
                className="v2-modal-close-btn btn-slide-right"
                aria-label="Modal schließen"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="v2-modal-body">
              <div className="v2-modal-header-meta">
                <span className="v2-modal-category">{transport.modalCategory}</span>
                <h3 id="modal-service-title" className="v2-modal-title">
                  {activeService.title}
                </h3>
                <div className="v2-modal-lime-bar" aria-hidden="true" />
              </div>

              {/* Professional Description */}
              <p id="modal-service-desc" className="v2-modal-description">
                {activeService.description}
              </p>

              {/* Service Features Checklist */}
              <div className="v2-modal-features">
                <h4 className="v2-modal-features-heading">{transport.modalFeaturesHeading}</h4>
                <ul className="v2-features-list">
                  {activeService.features.map((feat) => (
                    <li key={feat} className="v2-feature-item">
                      <CheckCircle2 size={18} className="v2-feature-icon" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal Actions */}
              <div className="v2-modal-actions">
                <a 
                  href="#kontakt" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.body.style.overflow = '';
                    setActiveModalId(null);
                    requestAnimationFrame(() => {
                      const target = document.getElementById('kontakt');
                      if (target) {
                        const fixedHeight = window.innerWidth <= 768 ? 68 : 76;
                        const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
                        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                      }
                    });
                  }}
                  className="v2-modal-contact-cta btn-slide-left"
                >
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>{transport.modalCta}</span>
                </a>
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="v2-modal-dismiss-btn btn-slide-right"
                >
                  Schließen
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
