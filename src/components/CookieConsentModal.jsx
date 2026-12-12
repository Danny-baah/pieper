import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Cookie, ArrowLeft, ShieldCheck, X } from 'lucide-react';
import '../styles/CookieConsent.css';

const CONSENT_STORAGE_KEY = 'pieper_cookie_consent_v1';
const CONSENT_EVENT = 'pieper:consent-update';
const OPEN_EVENT = 'pieper:consent-open';

const DEFAULT_CONSENT = {
  necessary: true,
  maps: false,
  external: false,
  statistics: false,
};

const CONSENT_CATEGORIES_META = [
  {
    key: 'necessary',
    title: 'Notwendig',
    description:
      'Technisch erforderlich für den sicheren Betrieb der Website (z. B. Speicherung Ihrer Cookie-Auswahl und Sitzungsstatus). Kann nicht deaktiviert werden.',
    locked: true,
  },
  {
    key: 'maps',
    title: 'Externe Karten (Google Maps)',
    description:
      'Zeigt im Kontaktbereich die interaktive Anfahrtskarte für unseren Standort Mühlentannen 11–13 in Lathen an. Ohne Zustimmung bleibt die Karte blockiert.',
    locked: false,
  },
  {
    key: 'external',
    title: 'Externe Kommunikation (WhatsApp)',
    description:
      'Ermöglicht die Komfort-Funktionen für den direkten WhatsApp-Kontakt inklusive QR-Code-Vorschau im Kontakt- und Footer-Bereich.',
    locked: false,
  },
  {
    key: 'statistics',
    title: 'Statistik & Optimierung',
    description:
      'Hilft uns, Aufbau und Nutzerfreundlichkeit unserer Informationen rund um Transport- und Lagerlogistik weiter zu verbessern.',
    locked: false,
  },
];

function readRawConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function normalizeConsent(raw) {
  const source = raw?.categories && typeof raw.categories === 'object' ? raw.categories : raw;
  if (!source || typeof source !== 'object') return { ...DEFAULT_CONSENT };
  return {
    necessary: true,
    maps: Boolean(source.maps),
    external: Boolean(source.external),
    statistics: Boolean(source.statistics),
  };
}

function writeConsent(categories) {
  const normalized = normalizeConsent(categories);
  const payload = {
    version: 1,
    timestamp: Date.now(),
    ...normalized,
    categories: normalized,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures in private mode
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: normalized }));
  }
  return normalized;
}

export function useCookieConsent() {
  const [consent, setConsent] = useState(() => normalizeConsent(readRawConsent()));

  useEffect(() => {
    const handleUpdate = (e) => {
      if (e?.detail) {
        setConsent(normalizeConsent(e.detail));
      } else {
        setConsent(normalizeConsent(readRawConsent()));
      }
    };
    const handleStorage = (e) => {
      if (e.key === CONSENT_STORAGE_KEY) {
        setConsent(normalizeConsent(readRawConsent()));
      }
    };
    window.addEventListener(CONSENT_EVENT, handleUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CONSENT_EVENT, handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return consent;
}

export default function CookieConsentModal() {
  const consent = useCookieConsent();
  const [hasMadeChoice, setHasMadeChoice] = useState(() => readRawConsent() !== null);
  const [isModalOpen, setIsModalOpen] = useState(() => readRawConsent() === null);
  const [view, setView] = useState('overview');
  const [draftCategories, setDraftCategories] = useState(() => consent);
  const dialogRef = useRef(null);

  const openModal = useCallback(
    (initialView = 'overview') => {
      setView(initialView);
      setDraftCategories(normalizeConsent(readRawConsent()));
      setIsModalOpen(true);
    },
    []
  );

  const closeModal = useCallback(() => {
    if (hasMadeChoice) {
      setIsModalOpen(false);
    }
  }, [hasMadeChoice]);

  useEffect(() => {
    const handleOpenEvent = (e) => {
      openModal(e?.detail?.view || 'settings');
    };
    const handleDocumentClick = (e) => {
      const trigger = e.target?.closest?.('[data-open-cookie-banner]');
      if (trigger) {
        e.preventDefault();
        openModal('settings');
      }
    };
    window.addEventListener(OPEN_EVENT, handleOpenEvent);
    document.addEventListener('click', handleDocumentClick);
    return () => {
      window.removeEventListener(OPEN_EVENT, handleOpenEvent);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [openModal]);

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      if (dialogRef.current) {
        dialogRef.current.focus();
      }
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && hasMadeChoice) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, hasMadeChoice]);

  const commitCategories = (next) => {
    const saved = writeConsent(next);
    setDraftCategories(saved);
    setHasMadeChoice(true);
    setIsModalOpen(false);
    setView('overview');
  };

  const acceptAll = () =>
    commitCategories({
      necessary: true,
      maps: true,
      external: true,
      statistics: true,
    });

  const acceptNecessaryOnly = () =>
    commitCategories({
      necessary: true,
      maps: false,
      external: false,
      statistics: false,
    });

  const handleToggle = (key) => {
    setDraftCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {isModalOpen && (
        <div
          className="pieper-cc-backdrop"
          role="presentation"
          onClick={hasMadeChoice ? closeModal : undefined}
        >
          <div
            ref={dialogRef}
            className="pieper-cc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pieper-cc-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            {hasMadeChoice && (
              <button
                type="button"
                onClick={closeModal}
                className="pieper-cc-close-btn"
                aria-label="Cookie-Einstellungen schließen"
              >
                <X size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>
            )}

            {view === 'overview' ? (
              <div className="pieper-cc-view">
                <div className="pieper-cc-brand-row">
                  <div className="pieper-cc-icon-badge" aria-hidden="true">
                    <Cookie size={20} strokeWidth={2} />
                  </div>
                  <span className="pieper-cc-eyebrow">DATENSCHUTZ &amp; COOKIES</span>
                </div>

                <h2 id="pieper-cc-title" className="pieper-cc-title">
                  Cookies &amp; Datenschutz
                </h2>

                <p className="pieper-cc-text">
                  Wir nutzen notwendige Technologien für den Betrieb dieser Website sowie optionale
                  externe Dienste wie <strong>Google Maps</strong> (Anfahrtskarte) und{' '}
                  <strong>WhatsApp</strong> (Direktkontakt). Externe Inhalte wie die Standortkarte
                  werden nur mit Ihrer Einwilligung geladen. Sie können Ihre Auswahl jederzeit über das
                  Cookie-Symbol links unten anpassen.
                </p>

                <div className="pieper-cc-actions">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="pieper-cc-btn pieper-cc-btn--primary"
                  >
                    Alle Cookies akzeptieren
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDraftCategories(normalizeConsent(readRawConsent()));
                      setView('settings');
                    }}
                    className="pieper-cc-btn pieper-cc-btn--outline"
                  >
                    Weitere Einstellungen
                  </button>

                  <button
                    type="button"
                    onClick={acceptNecessaryOnly}
                    className="pieper-cc-btn pieper-cc-btn--ghost"
                  >
                    Nur notwendige verwenden
                  </button>
                </div>

                <p className="pieper-cc-meta">
                  <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                  <span>PIEPER Internationale Transporte GmbH &amp; Co. KG · Lathen</span>
                </p>
              </div>
            ) : (
              <div className="pieper-cc-view">
                <button
                  type="button"
                  onClick={() => setView('overview')}
                  className="pieper-cc-back-btn"
                >
                  <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>Zurück</span>
                </button>

                <h2 id="pieper-cc-title" className="pieper-cc-title">
                  Cookie-Einstellungen
                </h2>

                <p className="pieper-cc-text pieper-cc-text--compact">
                  Wählen Sie aus, welche externen Inhalte und Kategorien Sie zulassen möchten.
                  Notwendige Einstellungen bleiben für die Grundfunktionen stets aktiv.
                </p>

                <div className="pieper-cc-cats" role="list" aria-label="Cookie-Kategorien">
                  {CONSENT_CATEGORIES_META.map((cat) => {
                    const checked = cat.locked ? true : Boolean(draftCategories[cat.key]);
                    const inputId = `pieper-cc-toggle-${cat.key}`;
                    return (
                      <div key={cat.key} className="pieper-cc-cat" role="listitem">
                        <div className="pieper-cc-cat-body">
                          <label htmlFor={inputId} className="pieper-cc-cat-name">
                            {cat.title}
                            {cat.locked && (
                              <span className="pieper-cc-cat-pill">Immer aktiv</span>
                            )}
                          </label>
                          <p className="pieper-cc-cat-desc">{cat.description}</p>
                        </div>

                        <label className="pieper-cc-switch" aria-label={`${cat.title} umschalten`}>
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={checked}
                            disabled={cat.locked}
                            onChange={() => handleToggle(cat.key)}
                          />
                          <span className="pieper-cc-switch-ui" />
                        </label>
                      </div>
                    );
                  })}
                </div>

                <div className="pieper-cc-actions">
                  <button
                    type="button"
                    onClick={() => commitCategories(draftCategories)}
                    className="pieper-cc-btn pieper-cc-btn--primary"
                  >
                    Auswahl speichern
                  </button>

                  <button
                    type="button"
                    onClick={acceptAll}
                    className="pieper-cc-btn pieper-cc-btn--outline"
                  >
                    Alle Cookies akzeptieren
                  </button>
                </div>

                <p className="pieper-cc-meta">
                  <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Auswahl wird lokal in Ihrem Browser gespeichert</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Persistent Floating Cookie Icon on Bottom-Left (icon-only, no label text) */}
      {hasMadeChoice && !isModalOpen && (
        <button
          type="button"
          onClick={() => openModal('settings')}
          className="pieper-cookie-pill"
          aria-label="Cookie-Einstellungen öffnen"
        >
          <Cookie size={21} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </>,
    document.body
  );
}
