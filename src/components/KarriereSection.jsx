import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  Truck, 
  Warehouse, 
  Wrench, 
  ArrowRight,
  CheckCircle2,
  Sprout,
  Mail,
  Copy,
  Check,
  ExternalLink,
  X,
  Send
} from 'lucide-react';
import AIBadge from './AIBadge';
import { useContent } from '../hooks/useContent';

// Custom person-with-headset icon for Verwaltung & Organisation
function AdministrationHeadsetIcon({ size = 22, className = '' }) {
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
      <circle cx="12" cy="9" r="3.8" />
      <path d="M5.5 20.5a6.5 6.5 0 0 1 13 0" />
      <path d="M7.2 9.2V8.5a4.8 4.8 0 0 1 9.6 0v.7" />
      <rect x="6" y="8.2" width="1.8" height="3.2" rx="0.8" />
      <rect x="16.2" y="8.2" width="1.8" height="3.2" rx="0.8" />
      <path d="M17.2 11.4c0 1.4-1.2 2.2-3.2 2.3" />
    </svg>
  );
}

const BENEFITS = [
  'Teamgeist & faires Miteinander',
  'Sicherer Arbeitsplatz mit Perspektive',
  'Moderne Ausstattung & Fuhrpark',
  'Pünktliche & faire Vergütung'
];

const INITIATIVE_MESSAGE = [
  'Vielen Dank für Ihr Interesse an unserem Unternehmen.',
  'Zurzeit sind leider keine Stellen zu besetzen.',
  'Wir freuen uns trotzdem jederzeit über Initiativbewerbungen.'
];

const DRIVER_BILINGUAL_DATA = {
  de: {
    sections: [
      {
        heading: 'Deine Aufgaben:',
        items: [
          'termingerechte Auslieferung und Abholung von Waren',
          'Sicherung der Ladung gemäß Vorschriften'
        ]
      },
      {
        heading: 'Dein Profil:',
        items: [
          'gültiger Führerschein Klasse CE',
          'Fahrerkarte und gültiger 95er-Eintrag nach BKrFQG',
          'Zuverlässigkeit, Pünktlichkeit und Verantwortungsbewusstsein',
          'selbständige und sorgfältige Arbeitsweise'
        ]
      },
      {
        heading: 'Deine Benefits:',
        items: [
          'polnisch sprachiges Team',
          'familiäres und freundliches Arbeitsklima',
          'gute Verdienstmöglichkeiten und faire sowie pünktliche Bezahlung',
          'Willkommens-Bonus',
          'unbefristeter Arbeitsvertrag',
          'modernster Fuhrpark mit gehobener Ausstattung',
          'Anstellung in Vollzeit oder 3:1*-System',
          'mehrtägige Einarbeitung durch erfahrene Kollegen',
          'Arbeitskleidung',
          'regelmäßige Fahrerschulungen gem. BKrFQG',
          'Führerscheinverlängerung inkl. der ärztlichen Untersuchungen',
          'Verlängerung der Fahrerkarte'
        ]
      }
    ],
    footnote: '* 3 Arbeitswochen, 1 Freiwoche'
  },
  pl: {
    sections: [
      {
        heading: 'Twoje zadania:',
        items: [
          'Terminowa dostawa i odbiór towarów',
          'Zabezpieczenie ładunku zgodnie z przepisami'
        ]
      },
      {
        heading: 'Twój profil:',
        items: [
          'Ważne prawo jazdy kategorii CE',
          'Karta kierowcy oraz ważne uprawnienia 95 zgodnie z ustawą BKrFQG',
          'Rzetelność, punktualność i poczucie odpowiedzialności',
          'Samodzielność i staranność w pracy'
        ]
      },
      {
        heading: 'Twoje korzyści:',
        items: [
          'zespół mówiący po polsku',
          'rodzinna i przyjazna atmosfera pracy',
          'dobre możliwości zarobkowe oraz uczciwe i terminowe wynagrodzenie',
          'premia powitalna',
          'umowa o pracę na czas nieokreślony',
          'najnowocześniejsza flota pojazdów z wysokiej klasy wyposażeniem',
          'zatrudnienie w pełnym wymiarze godzin lub w systemie 3:1*',
          'kilkudniowe wdrożenie przez doświadczonych współpracowników',
          'odzież robocza',
          'regularne szkolenia dla kierowców zgodnie z BKrFQG',
          'przedłużenie prawa jazdy wraz z badaniami lekarskimi',
          'przedłużenie ważności karty kierowcy'
        ]
      }
    ],
    footnote: '* 3 tygodnie pracy, 1 tydzień wolny'
  }
};

const JOB_CATEGORIES = [
  {
    id: 'berufskraftfahrer',
    title: 'Berufskraftfahrer (m/w/d)',
    icon: Truck,
    isBilingualListing: true,
  },
  {
    id: 'lager-logistik',
    title: 'Lager & Logistik (m/w/d)',
    icon: Warehouse,
    isBilingualListing: false,
  },
  {
    id: 'technik-werkstatt',
    title: 'Technik & Werkstatt (m/w/d)',
    icon: Wrench,
    isBilingualListing: false,
  },
  {
    id: 'verwaltung-organisation',
    title: 'Verwaltung & Organisation (m/w/d)',
    icon: AdministrationHeadsetIcon,
    isBilingualListing: false,
  }
];

export default function KarriereSection() {
  const karriere = useContent('karriere');
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [activeJobId, setActiveJobId] = useState(null);
  const [applySubject, setApplySubject] = useState('Bewerbung bei Pieper Internationale Transporte');
  const [applyRole, setApplyRole] = useState('');
  const [copied, setCopied] = useState(false);
  const [seqHighlightIdx, setSeqHighlightIdx] = useState(null);

  const cardRefs = useRef({});
  const lastFocusedCardRef = useRef(null);
  const jobModalCloseBtnRef = useRef(null);
  const seqTimersRef = useRef([]);

  const email = 'job@pieper-spedition.com';
  const roleText = applyRole ? `als ${applyRole}` : 'für eine Position';
  const body = `Sehr geehrte Damen und Herren,\n\nanbei sende ich Ihnen meinen Lebenslauf sowie mein Bewerbungsschreiben für meine Bewerbung ${roleText} bei PIEPER Internationale Transporte.\n\nMit freundlichen Grüßen\n`;

  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(applySubject)}&body=${encodeURIComponent(body)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(applySubject)}&body=${encodeURIComponent(body)}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=${encodeURIComponent(applySubject)}&body=${encodeURIComponent(body)}`;

  const activeJob = JOB_CATEGORIES.find((j) => j.id === activeJobId) || null;

  const clearSequenceTimers = useCallback(() => {
    seqTimersRef.current.forEach((t) => clearTimeout(t));
    seqTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearSequenceTimers();
  }, [clearSequenceTimers]);

  // Scroll into view first, then sequential highlight animation across the 4 job cards
  const triggerCardSequence = useCallback(() => {
    const isMobile = window.innerWidth <= 768;
    const target = document.getElementById(isMobile ? 'stellenangebote' : 'karriere');
    const delayStart = 450;
    if (target) {
      const fixedHeight = isMobile ? 68 : 76;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
    clearSequenceTimers();
    const stepMs = 420;
    JOB_CATEGORIES.forEach((_, idx) => {
      const t = setTimeout(() => {
        setSeqHighlightIdx(idx);
      }, delayStart + idx * stepMs);
      seqTimersRef.current.push(t);
    });
    const endTimer = setTimeout(() => {
      setSeqHighlightIdx(null);
    }, delayStart + JOB_CATEGORIES.length * stepMs);
    seqTimersRef.current.push(endTimer);
  }, [clearSequenceTimers]);

  const openJobModal = useCallback((id) => {
    lastFocusedCardRef.current = cardRefs.current[id] || null;
    setActiveJobId(id);
  }, []);

  const closeJobModal = useCallback(() => {
    setActiveJobId(null);
    if (lastFocusedCardRef.current) {
      lastFocusedCardRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const anyModalOpen = isEmailModalOpen || Boolean(activeJobId);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isEmailModalOpen) {
          setIsEmailModalOpen(false);
        } else if (activeJobId) {
          closeJobModal();
        }
      }
    };

    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      if (activeJobId && !isEmailModalOpen) {
        setTimeout(() => {
          if (jobModalCloseBtnRef.current) {
            jobModalCloseBtnRef.current.focus();
          }
        }, 50);
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEmailModalOpen, activeJobId, closeJobModal]);

  const handleApplyClick = (customSubject, roleTitle = '') => (e) => {
    e.preventDefault();
    const nextSubject = customSubject || 'Bewerbung bei Pieper Internationale Transporte';
    setApplySubject(nextSubject);
    setApplyRole(roleTitle);
    setActiveJobId(null);
    setIsEmailModalOpen(true);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section 
      id="karriere" 
      className="pieper-karriere-section"
      aria-labelledby="karriere-main-heading"
    >
      <div className="karriere-main-container">
        {/* ==================================================================
            1. UPPER HERO SPLIT: INTRO & CLEAN IMAGE
            ================================================================== */}
        <div className="karriere-hero-split">
          {/* Left Column: Intro Copy, Benefits & Action */}
          <div className="karriere-left-column">
            {/* Eyebrow */}
            <div className="karriere-eyebrow-wrapper">
              <span className="karriere-eyebrow-line" aria-hidden="true" />
              <span className="karriere-eyebrow-text">{karriere.eyebrow}</span>
            </div>

            {/* Main Headline */}
            <h2 id="karriere-main-heading" className="karriere-heading">
              <span className="karriere-heading-dark">{karriere.headlinePart1}</span>
              <br />
              <span className="karriere-heading-dark">{karriere.headlinePart2}</span>
              <span className="karriere-heading-lime">{karriere.headlineHighlight}</span>
            </h2>

            {/* Supporting Copy */}
            <p className="karriere-intro-paragraph">
              Werde Teil unseres Teams. Bei Pieper Internationale Transporte erwarten 
              dich sichere Perspektiven, ein moderner Fuhrpark und ein verlässliches 
              Miteinander.
            </p>

            {/* Compact Key Benefits */}
            <div className="karriere-benefits-compact" aria-label="Ihre Vorteile">
              {BENEFITS.map((benefit) => (
                <div key={benefit} className="karriere-benefit-pill">
                  <CheckCircle2 size={16} className="karriere-benefit-check" aria-hidden="true" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Primary CTA Button triggers sequential card highlight */}
            <div className="karriere-cta-wrapper">
              <button
                type="button"
                onClick={triggerCardSequence}
                className="karriere-primary-cta btn-slide-left"
                aria-label="Offene Stellen nacheinander hervorheben"
              >
                <span>{karriere.exploreJobsCta}</span>
                <ArrowRight size={17} strokeWidth={2.2} className="karriere-cta-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean, Authentic Single Image */}
          <div className="karriere-right-column">
            <div className="karriere-image-frame">
              <AIBadge />
              <img decoding="async"
                src={karriere.image?.src || "./images/karriere_hero_simple.webp"}
                alt={karriere.image?.alt || "Pieper Team in Warnwesten vor IVECO LKW am Tor"}
                className="karriere-hero-photo"
                loading="lazy"
                width="1677"
                height="938"
              />
              <div className="karriere-photo-overlay" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* ==================================================================
            2. OFFENE STELLEN (CLEAN 4-CARD OVERVIEW OPENING JOB MODALS)
            ================================================================== */}
        <div id="stellenangebote" className="karriere-jobs-wrapper">
          <div className="karriere-jobs-header">
            <div className="karriere-jobs-eyebrow-row">
              <span className="karriere-jobs-lime-line" aria-hidden="true" />
              <h3 className="karriere-jobs-headline">{karriere.jobsHeadline}</h3>
            </div>
            <p className="karriere-jobs-subtitle">
              Vielfältige Aufgaben. Starke Perspektiven.
            </p>
          </div>

          <div className="karriere-jobs-grid" role="list" aria-label="Offene Stellen">
            {JOB_CATEGORIES.map((job, idx) => {
              const IconComponent = job.icon;
              const isSeqHighlighted = seqHighlightIdx === idx;

              return (
                <div
                  key={job.id}
                  ref={(el) => { cardRefs.current[job.id] = el; }}
                  role="button"
                  tabIndex={0}
                  onClick={() => openJobModal(job.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openJobModal(job.id);
                    }
                  }}
                  className={`karriere-job-card ${isSeqHighlighted ? 'is-seq-highlighted' : ''}`}
                  aria-haspopup="dialog"
                  aria-label={`${job.title} Details anzeigen`}
                >
                  <div className="karriere-card-content">
                    <div className="karriere-card-icon-box" aria-hidden="true">
                      <IconComponent size={32} strokeWidth={1.8} className="karriere-card-icon" />
                    </div>

                    <h4 className="karriere-card-title">
                      <span className="karriere-card-title-text">{job.title}</span>
                    </h4>

                    <div className="karriere-card-arrow-wrap" aria-hidden="true">
                      <ArrowRight size={15} strokeWidth={2} className="karriere-card-arrow" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================================================================
            3. SUSTAINABILITY & DIRECT APPLICATION BANNER
            ================================================================== */}
        <div className="karriere-sustainability-panel">
          <div className="karriere-sustainability-left">
            <div className="karriere-sprout-icon-box" aria-hidden="true">
              <Sprout size={26} strokeWidth={1.8} className="karriere-sprout-icon" />
            </div>
            <div className="karriere-sustainability-text">
              <h4 className="karriere-sustainability-title">{karriere.sustainabilityTitle}</h4>
              <p className="karriere-sustainability-desc">
                Wir investieren in Menschen – für eine starke Zukunft in der Logistik.
              </p>
            </div>
          </div>

          <div className="karriere-sustainability-right">
            <button 
              type="button"
              onClick={handleApplyClick('Bewerbung bei Pieper Internationale Transporte')}
              className="karriere-outline-cta btn-slide-right"
              aria-label="Jetzt per E-Mail bewerben"
            >
              <span>{karriere.applyCta}</span>
              <ArrowRight size={16} strokeWidth={2.2} className="karriere-outline-arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================
          JOB DETAIL MODAL DIALOG (PORTALED TO BODY)
          ================================================================== */}
      {activeJob && typeof document !== 'undefined' && createPortal(
        <div
          className="karriere-detail-backdrop"
          onClick={closeJobModal}
          role="presentation"
        >
          <div
            className={`karriere-detail-dialog ${activeJob.isBilingualListing ? 'is-wide' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="karriere-job-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Clean dark header with Pieper logo + job category icon (no photos) */}
            <div className="karriere-detail-banner">
              <div className="karriere-detail-banner-gradient" aria-hidden="true" />

              <div className="karriere-detail-badge" aria-hidden="true">
                <activeJob.icon size={24} strokeWidth={2} className="karriere-detail-badge-icon" />
              </div>

              <img loading="lazy" decoding="async"
                src="./images/pieper_logo_white.png"
                alt="Pieper Internationale Transporte"
                className="karriere-detail-logo"
              />

              <button
                ref={jobModalCloseBtnRef}
                type="button"
                onClick={closeJobModal}
                className="karriere-detail-close-btn"
                aria-label="Modal schließen"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="karriere-detail-body">
              <div className="karriere-detail-header-meta">
                <span className="karriere-detail-category">KARRIERE</span>
                <h3 id="karriere-job-modal-title" className="karriere-detail-title">
                  {activeJob.title}
                </h3>
                <div className="karriere-detail-lime-bar" aria-hidden="true" />
              </div>

              {activeJob.isBilingualListing ? (
                <div className="karriere-bilingual-grid">
                  {['de', 'pl'].map((langKey) => {
                    const langBlock = DRIVER_BILINGUAL_DATA[langKey];
                    return (
                      <div key={langKey} className="karriere-bilingual-col" lang={langKey}>
                        {langBlock.sections.map((sec) => (
                          <div key={sec.heading} className="karriere-bilingual-block">
                            <h4 className="karriere-bilingual-heading">{sec.heading}</h4>
                            <ul className="karriere-bilingual-list">
                              {sec.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <p className="karriere-bilingual-footnote">{langBlock.footnote}</p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="karriere-initiative-box">
                  {INITIATIVE_MESSAGE.map((line) => (
                    <p key={line} className="karriere-initiative-line">
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {/* Modal Actions */}
              <div className="karriere-detail-actions">
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(`Bewerbung: ${activeJob.title}`)}`}
                  onClick={handleApplyClick(`Bewerbung: ${activeJob.title}`, activeJob.title)}
                  className="karriere-detail-apply-cta"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{karriere.applyCta}</span>
                </a>
                <button
                  type="button"
                  onClick={closeJobModal}
                  className="karriere-detail-dismiss-btn"
                >
                  Schließen
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Direct Application & Email Options Modal (portaled above fixed navbar) */}
      {isEmailModalOpen && typeof document !== 'undefined' && createPortal(
        <div 
          className="karriere-modal-overlay" 
          onClick={() => setIsEmailModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="karriere-modal-title"
        >
          <div 
            className="karriere-modal-card" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="karriere-modal-header">
              <div className="karriere-modal-icon-wrap" aria-hidden="true">
                <Mail size={22} className="karriere-modal-icon" />
              </div>
              <div className="karriere-modal-titles">
                <h3 id="karriere-modal-title" className="karriere-modal-title">
                  Bewerbung senden
                </h3>
                <p className="karriere-modal-subtitle">
                  Direkt an <strong>{email}</strong>
                </p>
              </div>
              <button 
                type="button" 
                onClick={() => setIsEmailModalOpen(false)}
                className="karriere-modal-close"
                aria-label="Modal schließen"
              >
                <X size={18} />
              </button>
            </div>

            {/* Email Launch Options */}
            <div className="karriere-modal-options">
              {/* Option 1: Standard Mail Client */}
              <a 
                href={mailtoUrl}
                className="karriere-modal-opt-btn"
              >
                <div className="karriere-opt-left">
                  <div className="karriere-opt-icon-circle">
                    <Send size={18} />
                  </div>
                  <div className="karriere-opt-texts">
                    <span className="karriere-opt-name">Standard E-Mail-Programm</span>
                    <span className="karriere-opt-hint">Outlook, Apple Mail, Thunderbird</span>
                  </div>
                </div>
                <ArrowRight size={16} className="karriere-opt-arrow" />
              </a>

              {/* Option 2: Gmail Webmail */}
              <a 
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="karriere-modal-opt-btn"
              >
                <div className="karriere-opt-left">
                  <div className="karriere-opt-icon-circle gmail-circle">
                    <Mail size={18} />
                  </div>
                  <div className="karriere-opt-texts">
                    <span className="karriere-opt-name">In Gmail öffnen</span>
                    <span className="karriere-opt-hint">Öffnet neues Browser-Tab mit vorbereiteter E-Mail</span>
                  </div>
                </div>
                <ExternalLink size={16} className="karriere-opt-arrow" />
              </a>

              {/* Option 3: Outlook Web */}
              <a 
                href={outlookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="karriere-modal-opt-btn"
              >
                <div className="karriere-opt-left">
                  <div className="karriere-opt-icon-circle outlook-circle">
                    <Mail size={18} />
                  </div>
                  <div className="karriere-opt-texts">
                    <span className="karriere-opt-name">In Outlook Web öffnen</span>
                    <span className="karriere-opt-hint">outlook.live.com / office.com</span>
                  </div>
                </div>
                <ExternalLink size={16} className="karriere-opt-arrow" />
              </a>

              {/* Option 4: Copy Email */}
              <button 
                type="button"
                onClick={handleCopyEmail}
                className="karriere-modal-opt-btn copy-btn"
              >
                <div className="karriere-opt-left">
                  <div className="karriere-opt-icon-circle copy-circle">
                    {copied ? <Check size={18} className="karriere-check-icon" /> : <Copy size={18} />}
                  </div>
                  <div className="karriere-opt-texts">
                    <span className="karriere-opt-name">
                      {copied ? 'E-Mail-Adresse kopiert!' : 'E-Mail-Adresse kopieren'}
                    </span>
                    <span className="karriere-opt-hint">{email}</span>
                  </div>
                </div>
                {copied ? (
                  <span className="karriere-copied-badge">{karriere.copiedBadge}</span>
                ) : (
                  <Copy size={16} className="karriere-opt-arrow" />
                )}
              </button>
            </div>

            {/* Footer / Alternate */}
            <div className="karriere-modal-footer">
              <a 
                href="#kontakt" 
                onClick={() => setIsEmailModalOpen(false)}
                className="karriere-modal-alt-link"
              >
                Oder direkt zum Kontaktbereich wechseln →
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
