import React, { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'pieper_cookie_consent_v1';
const CONSENT_EVENT = 'pieper:consent-changed';

function readConsent() {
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

function writeConsent(state) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: 1, ts: Date.now(), state })
    );
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  } catch {
    // localStorage disabled / private mode — accept-per-session only
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  }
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

  return state;
}

export default function CookieConsentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const show = useCallback(() => {
    setIsOpen(true);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const hide = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 280);
  }, []);

  useEffect(() => {
    if (readConsent() === null) show();
  }, [show]);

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

  const choose = (choice) => {
    writeConsent(choice);
    hide();
  };

  if (!isOpen) return null;

  return (
    <aside
      className={`pieper-cookie-banner${isVisible ? ' is-visible' : ''}`}
      role="dialog"
      aria-label="Hinweis zu Cookies und Datenschutz"
      aria-live="polite"
    >
      <div className="pieper-cookie-banner__inner">
        <h2 className="pieper-cookie-banner__title">Cookies &amp; Datenschutz</h2>
        <p className="pieper-cookie-banner__text">
          Diese Website nutzt ausschließlich technisch notwendige Speichermechanismen,
          um eure Auswahl (z. B. zu Cookies) zu merken. Erst mit eurer Zustimmung wird
          die Google-Maps-Karte im Kontaktbereich geladen; dabei werden Daten an Google
          übertragen. Details in unserer{' '}
          <a href="#datenschutz" onClick={hide}>Datenschutzerklärung</a>.
        </p>
        <div className="pieper-cookie-banner__actions">
          <button
            type="button"
            className="pieper-cookie-banner__btn pieper-cookie-banner__btn--primary"
            onClick={() => choose('all')}
          >
            Alle akzeptieren
          </button>
          <button
            type="button"
            className="pieper-cookie-banner__btn pieper-cookie-banner__btn--ghost"
            onClick={() => choose('essential')}
          >
            Nur notwendige
          </button>
        </div>
      </div>
    </aside>
  );
}
