import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  Warehouse, 
  Package, 
  ArrowRight, 
  X, 
  CheckCircle2, 
  PhoneCall
} from 'lucide-react';
import AIBadge from './AIBadge';
import { useContent } from '../hooks/useContent';

// Custom SVG Icon: Dynamic truck heading right toward a factory with tall chimney (Produktionsversorgung)
function ProductionSupplyIcon({ size = 32, className = '' }) {
  return (
    <svg
      width={Math.round((size * 44) / 32)}
      height={size}
      viewBox="0 0 44 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Speed lines behind truck (motion) */}
      <path d="M0.5 15h2.5" opacity="0.55" />
      <path d="M0 18.5h3" opacity="0.75" />
      <path d="M0.5 22h2.5" opacity="0.55" />

      {/* Truck body, slightly italic for motion feel */}
      <g transform="skewX(-6)">
        <rect x="6" y="13" width="9.5" height="9.5" rx="0.8" />
        <path d="M15.5 15h3.6l2.0 2.4v4.9H15.5V15z" />
        <circle cx="9" cy="24" r="1.6" />
        <circle cx="13" cy="24" r="1.6" />
        <circle cx="18.5" cy="24" r="1.6" />
      </g>

      {/* Gap between truck and factory */}

      {/* Factory on the right with tall overhanging chimney */}
      <path d="M26 24V13l4.5 2.8V13l4.5 2.8V13l4.5 2.8V24H26z" />
      <path d="M38 15.8V2.5h2.6V24h-2.6" />
      {/* Chimney smoke puff */}
      <path d="M39.3 1.5c0.6-0.6 1.2-0.2 1.2 0.5" opacity="0.6" />
      {/* Factory windows */}
      <rect x="28" y="18.6" width="2.2" height="2.2" />
      <rect x="31.8" y="18.6" width="2.2" height="2.2" />
      <rect x="35.6" y="18.6" width="2.2" height="2.2" />
    </svg>
  );
}

// Same composition — truck leaving the factory to the left (Produktionsentsorgung)
function ProductionDisposalIcon({ size = 32, className = '' }) {
  return (
    <svg
      width={Math.round((size * 44) / 32)}
      height={size}
      viewBox="0 0 44 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Truck mirrored, pointing left; factory still on the right — shifted 3u left for larger gap */}
      <g transform="translate(23 0) scale(-1 1) skewX(-6)">
        <rect x="6" y="13" width="9.5" height="9.5" rx="0.8" />
        <path d="M15.5 15h3.6l2.0 2.4v4.9H15.5V15z" />
        <circle cx="9" cy="24" r="1.6" />
        <circle cx="13" cy="24" r="1.6" />
        <circle cx="18.5" cy="24" r="1.6" />
      </g>
      {/* Speed lines behind mirrored truck (motion to the left) — also shifted 3u left */}
      <path d="M19 15h2.5" opacity="0.55" />
      <path d="M19 18.5h3" opacity="0.75" />
      <path d="M19 22h2.5" opacity="0.55" />

      {/* Factory on the right (identical to Supply) */}
      <path d="M26 24V13l4.5 2.8V13l4.5 2.8V13l4.5 2.8V24H26z" />
      <path d="M38 15.8V2.5h2.6V24h-2.6" />
      <path d="M39.3 1.5c0.6-0.6 1.2-0.2 1.2 0.5" opacity="0.6" />
      <rect x="28" y="18.6" width="2.2" height="2.2" />
      <rect x="31.8" y="18.6" width="2.2" height="2.2" />
      <rect x="35.6" y="18.6" width="2.2" height="2.2" />
    </svg>
  );
}

const LAGER_SERVICES = [
  {
    id: 'warehouse-service',
    title: 'Lagerservice',
    subtitle: 'Lagerhaltung & Bestandsorganisation',
    description: 'Zuverlässige Lagerprozesse bilden die Grundlage einer funktionierenden Lieferkette. Unser Lagerservice unterstützt die strukturierte Lagerung und Organisation Ihrer Waren sowie effiziente Abläufe innerhalb der Logistik.',
    features: [
      'Moderne Lagerstrukturen und flexible Blocklagerflächen',
      'Transparente Bestandsführung und sichere Lagerung',
      'Höchste Sorgfalt bei Einlagerung und Auslagerung'
    ],
    icon: Warehouse,
  },
  {
    id: 'produktionsversorgung',
    title: 'Produktionsversorgung',
    subtitle: 'Zuführung & Just-in-Time-Logistik',
    description: 'Eine reibungslose Produktion braucht durchdachte Versorgungsprozesse. Wir unterstützen die strukturierte Zuführung Ihrer Rohstoffe und Materialien, damit betriebliche Abläufe effizient und unterbrechungsfrei bleiben.',
    features: [
      'Strukturierte Zuführung direkt an Ihren Produktionsstandort.',
      'Effiziente Taktung zur Vermeidung von Produktionsstillständen durch Materialengpässe',
      'Bedarfsgerechte Bereitstellung durch auftragsbezogene Sequenzierung und Just-in-time-Anlieferung am Produktionsstandort'
    ],
    icon: ProductionSupplyIcon,
  },
  {
    id: 'produktionsentsorgung',
    title: 'Produktionsentsorgung',
    subtitle: 'Abführung & Entsorgungslogistik',
    description: 'Eine reibungslose Produktion braucht durchdachte Entsorgungsprozesse. Wir unterstützen die strukturierte Abführung Ihrer Erzeugnisse, damit betriebliche Abläufe effizient und unterbrechungsfrei bleiben.',
    features: [
      'Strukturierte Abführung direkt an Ihrem Produktionsstandort zur Vermeidung von Lagerengpässen',
      'Effiziente Taktung durch flexible Bereitstellung von Laderaum zur Verhinderung von Produktionsstillständen',
      'Lagerung mit auftragsbezogener Kommissionierung und Auslieferung an den Endkunden'
    ],
    icon: ProductionDisposalIcon,
  },
  {
    id: 'kommissionierung-versand',
    title: 'Kommissionierung & Versand',
    subtitle: 'Kommissionierung & Verpackung',
    description: 'Von der Zusammenstellung der Waren bis zur Versandvorbereitung kommt es auf präzise Abläufe an. Wir führen die Kommissionierung und Versandvorbereitung so aus, dass jede Lieferung pünktlich und sicher auf den Weg gebracht wird.',
    features: [
      'Präzise Zusammenstellung nach Ihren Auftragsdaten.',
      'Moderne Lagerorganisation durch digitale Prozesse wie Pick-by-Scan',
      'Fachgerechte Verpackung, Palettierung und Etikettierung (Value Added Services)'
    ],
    icon: Package,
  }
];

const BRAND_VALUES = [
  'SICHER',
  'ORGANISIERT',
  'EFFIZIENT',
  'FLEXIBEL'
];

export default function LagerlogistikSection() {
  const lager = useContent('lager');
  const [activeModalId, setActiveModalId] = useState(null);
  const [seqHighlightIdx, setSeqHighlightIdx] = useState(null);
  const cardRefs = useRef({});
  const lastFocusedCardRef = useRef(null);
  const modalCloseBtnRef = useRef(null);
  const seqTimersRef = useRef([]);

  const activeService = LAGER_SERVICES.find((s) => s.id === activeModalId) || null;

  const clearSequenceTimers = useCallback(() => {
    seqTimersRef.current.forEach((t) => clearTimeout(t));
    seqTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearSequenceTimers();
  }, [clearSequenceTimers]);

  // Scroll to cards first, then trigger sequential highlight across the 4 service cards
  const triggerCardSequence = useCallback(() => {
    const isMobile = window.innerWidth <= 768;
    const target = document.getElementById(isMobile ? 'lager-cards' : 'lagerlogistik');
    const delayStart = 450;
    if (target) {
      const fixedHeight = isMobile ? 68 : 76;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
    clearSequenceTimers();
    const stepMs = 420;
    LAGER_SERVICES.forEach((_, idx) => {
      const t = setTimeout(() => {
        setSeqHighlightIdx(idx);
      }, delayStart + idx * stepMs);
      seqTimersRef.current.push(t);
    });
    const endTimer = setTimeout(() => {
      setSeqHighlightIdx(null);
    }, delayStart + LAGER_SERVICES.length * stepMs);
    seqTimersRef.current.push(endTimer);
  }, [clearSequenceTimers]);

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

  // Handle ESC key and lock body scroll when modal is active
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
      id="lagerlogistik" 
      className="pieper-lager-section"
      aria-labelledby="lager-heading"
    >
      {/* ====================================================================
          1. UPPER SECTION: ASYMMETRIC SPLIT COMPOSITION (IMAGE ON LEFT, CONTENT ON RIGHT)
          ==================================================================== */}
      <div className="lager-hero-split-stage">
        <div className="lager-hero-container">
          {/* Left Column: Prominent Angled Warehouse Photograph (Opposite of Transport) */}
          <div className="lager-hero-image-col">
            <div className="lager-image-frame">
              <AIBadge />
              <img decoding="async"
                src={lager.image?.src || "./images/lagerlogistik_hero.webp"}
                alt={lager.image?.alt || "Pieper Linde Gabelstapler in Lagerhalle"}
                className="lager-forklift-photo"
                width="1446"
                height="1087"
                loading="lazy"
              />
              <div className="lager-lighting-overlay" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Intro Copy, CTA & Brand Values */}
          <div className="lager-hero-content-col">
            {/* Eyebrow */}
            <div className="lager-eyebrow-wrapper">
              <span className="lager-eyebrow-line" aria-hidden="true" />
              <span className="lager-eyebrow-text">{lager.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h2 id="lager-heading" className="lager-heading">
              <span className="lager-heading-dark">{lager.headlineDark}</span>
              <br />
              <span className="lager-heading-dark">{lager.headlineConnector}</span>
              <span className="lager-heading-lime">{lager.headlineLime}</span>
            </h2>

            {/* Supporting Copy */}
            <p className="lager-supporting-text">{lager.supportingText}</p>

            {/* Bottom Row: CTA Button + Divider + Brand Values List */}
            <div className="lager-action-brand-row">
              {/* CTA Button triggers sequential highlight across the 4 cards */}
              <button
                type="button"
                onClick={triggerCardSequence}
                className="lager-cta-button btn-slide-left"
                aria-label="Unsere Serviceleistungen nacheinander hervorheben"
              >
                <span>{lager.ctaLabel}</span>
                <ArrowRight size={16} strokeWidth={2.4} className="lager-btn-arrow" aria-hidden="true" />
              </button>

              {/* Vertical low-contrast divider */}
              <div className="lager-brand-divider" aria-hidden="true" />

              {/* Compact Brand Values List */}
              <ul className="lager-brand-values-list" aria-label="Lagerlogistik Werte">
                {BRAND_VALUES.map((val) => (
                  <li key={val} className="lager-brand-value-item">
                    {val}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. FOUR COMPACT SERVICE CARDS (4 COLUMNS, NO IMAGES AS REQUESTED)
          ==================================================================== */}
      <div id="lager-cards" className="lager-cards-section-wrapper">
        <div className="lager-cards-container">
          <div className="lager-cards-grid" role="list" aria-label="Lagerlogistik Dienstleistungen">
            {LAGER_SERVICES.map((service, idx) => {
              const IconComp = service.icon;
              const isSeqHighlighted = seqHighlightIdx === idx;
              return (
                <div
                  key={service.id}
                  ref={(el) => { cardRefs.current[service.id] = el; }}
                  className={`lager-service-card lager-card-${service.id} ${isSeqHighlighted ? 'is-seq-highlighted' : ''}`}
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
                  {/* Subtle dark gradient overlay - NO background image & NO numbering */}
                  <div className="lager-card-dark-gradient" aria-hidden="true" />

                  {/* Card Interactive Content Area */}
                  <div className="lager-card-foreground">
                    <div className="lager-card-title-group">
                      {/* Lime Line Icon */}
                      <div className="lager-card-icon-box" aria-hidden="true">
                        <IconComp size={32} strokeWidth={1.8} className="lager-card-icon" />
                      </div>

                      {/* Card Title */}
                      <h3 className="lager-card-title">{service.title}</h3>

                      {/* Lime Accent Line */}
                      <div className="lager-card-accent-line" aria-hidden="true" />
                    </div>

                    {/* Lower-Right Circular Arrow Button */}
                    <div className="lager-card-action-box" aria-hidden="true">
                      <div className="lager-card-circle-btn">
                        <ArrowRight size={18} strokeWidth={2} className="lager-card-arrow-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================================================================
          3. ACCESSIBLE SERVICE DETAIL MODAL DIALOG (PORTALED TO BODY)
          ================================================================== */}
      {activeService && typeof document !== 'undefined' && createPortal(
        <div 
          className="lager-modal-backdrop" 
          onClick={closeModal}
          role="presentation"
        >
          <div 
            className="lager-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lager-modal-title"
            aria-describedby="lager-modal-desc"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Banner (Clean dark header with Pieper logo + service icon, no photos) */}
            <div className="lager-modal-banner">
              <div className="lager-modal-banner-gradient" aria-hidden="true" />

              {/* Service Icon Badge */}
              <div className="lager-modal-badge" aria-hidden="true">
                <activeService.icon size={26} strokeWidth={2} className="lager-modal-badge-icon" />
              </div>

              {/* Clean Pieper Logo in Header */}
              <img loading="lazy" decoding="async"
                src="./images/pieper_logo_white.png"
                alt="Pieper Internationale Transporte"
                className="lager-modal-logo"
              />

              {/* Close Button */}
              <button 
                ref={modalCloseBtnRef}
                type="button" 
                onClick={closeModal} 
                className="lager-modal-close-btn btn-slide-right"
                aria-label="Modal schließen"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="lager-modal-body">
              <div className="lager-modal-header-meta">
                <span className="lager-modal-category">{lager.modalCategory}</span>
                <h3 id="lager-modal-title" className="lager-modal-title">
                  {activeService.title}
                </h3>
                <div className="lager-modal-lime-bar" aria-hidden="true" />
              </div>

              {/* Verified German Description from prompt */}
              <p id="lager-modal-desc" className="lager-modal-description">
                {activeService.description}
              </p>

              {/* Key Features Checklist */}
              <div className="lager-modal-features">
                <h4 className="lager-modal-features-heading">{lager.modalFeaturesHeading}</h4>
                <ul className="lager-features-list">
                  {activeService.features.map((feat) => (
                    <li key={feat} className="lager-feature-item">
                      <CheckCircle2 size={18} className="lager-feature-icon" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal Actions */}
              <div className="lager-modal-actions">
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
                  className="lager-modal-contact-cta btn-slide-left"
                >
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>{lager.modalCta}</span>
                </a>
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="lager-modal-dismiss-btn btn-slide-right"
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
