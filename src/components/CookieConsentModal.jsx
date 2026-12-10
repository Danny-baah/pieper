import React, { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'pieper_cookie_consent_v1';
const CONSENT_EVENT = 'pieper:consent-changed';

// Internal shape:
// { v: 1, ts: <epoch ms>, state: 'all' | 'essential' | { maps: boolean } }
// For backward compatibility, 'all' / 'essential' are still accepted.

function readRaw() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state ?? null;
  } catch {
    return null;
  }
}

function normalize(state) {
  if (state === 'all') return { maps: true };
  if (state === 'essential') return { maps: false };
  if (state && typeof state === 'object') return { maps: !!state.maps };
  return null;
}

export function readConsent() {
  return normalize(readRaw());
}

function writeConsent(state) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: 1, ts: Date.now(), state })
    );
  } catch {
    // localStorage disabled / private mode — accept-per-session only
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: normalize(state) }));
}

function clearConsent() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}

export function useCookieConsent() {
  const [state, setState] = useState(() => readConsent());

  useEffect(() => {
    const handler = (e) => setState(e.detail ?? null);
    window.addEventListener(CONSENT_EVENT, handler);
    return () => window.removeEventListener(CONSENT_EVENT, handler);
  }, []);

  return state; // null | { maps: boolean }
}

export default function CookieConsentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [view, setView] = useState('intro'); // 'intro' | 'settings'
  const [mapsAllowed, setMapsAllowed] = useState(false);

  const show = useCallback(() => {
    setView('intro');
    const existing = readRaw();
    const normalized = normalize(existing);
    setMapsAllowed(normalized ? normalized.maps : false);
    setIsOpen(true);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const hide = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 260);
  }, []);

  // Open automatically if no stored consent
  useEffect(() => {
    if (readRaw() === null) show();
  }, [show]);

  // Scroll-Lock while open (prevents interacting with the page before choice)
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Any element with [data-open-cookie-banner] re-opens the modal
  useEffect(() => {
    const onReopen = (e) => {
      e.preventDefault();
      clearConsent();
      show();
    };
    const triggers = document.querySelectorAll('[data-open-cookie-banner]');
    triggers.forEach((el) => el.addEventListener('click', onReopen));
    return () => triggers.forEach((el) => el.removeEventListener('click', onReopen));
  }, [show]);

  const commit = (nextState) => {
    writeConsent(nextState);
    hide();
  };

  if (!isOpen) return null;

  return (
    <div
      className={`pieper-cookie-overlay${isVisible ? ' is-visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pieper-cookie-title"
    >
      <div className="pieper-cookie-modal">
        {view === 'intro' ? (
          <>
            <h2 id="pieper-cookie-title" className="pieper-cookie-modal__title">
              Cookies &amp; Datenschutz
            </h2>
            <p className="pieper-cookie-modal__text">
              Diese Website nutzt ausschließlich technisch notwendige Speichermechanismen,
              um eure Auswahl zu merken. Für die Anzeige der Google-Maps-Karte im Kontaktbereich
              werden erst nach eurer Zustimmung Daten an Google übertragen. Details in unserer{' '}
              <a href="#datenschutz" onClick={hide}>Datenschutzerklärung</a>.
            </p>
            <div className="pieper-cookie-modal__actions">
              <button
                type="button"
                className="pieper-cookie-modal__btn pieper-cookie-modal__btn--primary"
                onClick={() => commit('all')}
              >
                Alle akzeptieren
              </button>
              <button
                type="button"
                className="pieper-cookie-modal__btn pieper-cookie-modal__btn--ghost"
                onClick={() => commit('essential')}
              >
                Nur notwendige
              </button>
              <button
                type="button"
                className="pieper-cookie-modal__btn pieper-cookie-modal__btn--link"
                onClick={() => setView('settings')}
              >
                Einstellungen
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="pieper-cookie-title" className="pieper-cookie-modal__title">
              Einstellungen
            </h2>
            <p className="pieper-cookie-modal__text">
              Wählt gezielt aus, welche externen Dienste geladen werden dürfen.
            </p>

            <div className="pieper-cookie-modal__option">
              <div className="pieper-cookie-modal__option-head">
                <div>
                  <div className="pieper-cookie-modal__option-title">Technisch notwendig</div>
                  <div className="pieper-cookie-modal__option-desc">
                    Speicherung eurer Cookie-Auswahl in eurem Browser. Immer aktiv.
                  </div>
                </div>
                <span className="pieper-cookie-modal__toggle pieper-cookie-modal__toggle--locked" aria-label="Immer aktiv">
                  <span className="pieper-cookie-modal__toggle-dot" />
                </span>
              </div>
            </div>

            <div className="pieper-cookie-modal__option">
              <div className="pieper-cookie-modal__option-head">
                <div>
                  <div className="pieper-cookie-modal__option-title">Google Maps</div>
                  <div className="pieper-cookie-modal__option-desc">
                    Lädt den interaktiven Kartenausschnitt im Kontaktbereich.
                    Dabei werden Daten an Google übertragen.
                  </div>
                </div>
                <button
                  type="button"
                  className={`pieper-cookie-modal__toggle${mapsAllowed ? ' is-on' : ''}`}
                  onClick={() => setMapsAllowed((v) => !v)}
                  aria-pressed={mapsAllowed}
                  aria-label={`Google Maps ${mapsAllowed ? 'aktiviert' : 'deaktiviert'}`}
                >
                  <span className="pieper-cookie-modal__toggle-dot" />
                </button>
              </div>
            </div>

            <div className="pieper-cookie-modal__actions">
              <button
                type="button"
                className="pieper-cookie-modal__btn pieper-cookie-modal__btn--primary"
                onClick={() => commit({ maps: mapsAllowed })}
              >
                Auswahl speichern
              </button>
              <button
                type="button"
                className="pieper-cookie-modal__btn pieper-cookie-modal__btn--link"
                onClick={() => setView('intro')}
              >
                Zurück
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
