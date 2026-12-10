import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail
} from 'lucide-react';
import { COMPANY_INFO, isMobileWhatsAppEnvironment } from '../config/scenes';
import {
  WhatsAppIcon,
  WhatsAppQrCode,
  WhatsAppModal,
} from './WhatsAppSupport';

export default function Footer() {
  const [isWaModalOpen, setIsWaModalOpen] = useState(false);

  const handleWhatsAppClick = (e) => {
    if (!isMobileWhatsAppEnvironment()) {
      e.preventDefault();
      setIsWaModalOpen(true);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pieper-footer" aria-label="Website-Fußzeile">
      {/* ====================================================================
          1. MAIN FOOTER CONTENT
          ==================================================================== */}
      <div className="footer-top-container">
        {/* Top-Right Stapler mit Logo Banner with Dark Angle Overlay */}
        <div className="footer-facility-banner-wrap">
          <img loading="lazy" decoding="async" 
            src="./images/stapler_mit_logo.webp" 
            alt="Gabelstapler mit Pieper Logo und Palette"
            className="footer-facility-sunset-photo"
            loading="lazy"
            width="1306"
            height="531"
          />
          <div className="footer-facility-gradient-overlay" />
        </div>

        {/* Content Layout across Brand & Kontakt Column */}
        <div className="footer-main-content-grid">
          {/* Left Column: Brand Logo & Mission Copy */}
          <div className="footer-brand-column">
            <div className="footer-brand-header">
              <a
                href="#home"
                onClick={handleLogoClick}
                className="footer-brand-link"
                aria-label="Pieper Internationale Transporte Startseite"
              >
                <img loading="lazy" decoding="async" 
                  src="./images/pieper_logo_white.png" 
                  alt="Pieper Internationale Transporte"
                  className="footer-brand-logo"
                  width="220"
                  height="56"
                />
              </a>
              <span className="footer-brand-lime-line" aria-hidden="true" />
              <p className="footer-brand-description">
                Ihr Partner für Transport, Lagerlogistik und individuelle Lösungen 
                in Deutschland und Europa.
              </p>
            </div>
          </div>

          {/* Right Area: Kontakt & Standort + WhatsApp with QR Code (Öffnungszeiten removed) */}
          <div className="footer-contact-row-wrapper">
            <div className="footer-contact-col">
              <div className="footer-contact-col-header">
                <div className="footer-col-icon-circle" aria-hidden="true">
                  <MapPin size={18} strokeWidth={2} className="footer-col-icon" />
                </div>
                <h3 className="footer-col-title">Kontakt &amp; Standort</h3>
              </div>
              <div className="footer-col-body">
                <p className="footer-col-company">PIEPER Internationale Transporte GmbH &amp; Co. KG</p>
                <a
                  href={COMPANY_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-street footer-col-street-link"
                >
                  Mühlentannen 11–13 · 49762 Lathen
                </a>
                
                <div className="footer-direct-links">
                  <a 
                    href="tel:+49593393900" 
                    className="footer-col-link footer-contact-inline"
                    aria-label="Telefonnummer anrufen: +49 (0) 5933 - 93900"
                  >
                    <Phone size={14} className="footer-inline-icon" aria-hidden="true" />
                    <span>+49 (0) 5933 - 93900</span>
                  </a>

                  <a 
                    href="mailto:info@pieper-spedition.com" 
                    className="footer-col-link footer-contact-inline"
                    aria-label="E-Mail schreiben an info@pieper-spedition.com"
                  >
                    <Mail size={14} className="footer-inline-icon" aria-hidden="true" />
                    <span>info@pieper-spedition.com</span>
                  </a>

                  <div className="footer-whatsapp-block">
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleWhatsAppClick}
                      className="footer-col-link footer-contact-inline footer-whatsapp-link"
                      aria-label={`WhatsApp Kontakt mit QR-Code: ${COMPANY_INFO.whatsappDisplay}`}
                    >
                      <WhatsAppIcon size={15} className="footer-inline-icon" />
                      <span>WhatsApp ({COMPANY_INFO.whatsappDisplay})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsWaModalOpen(true)}
                      className="footer-qr-card-btn"
                      aria-label="WhatsApp QR-Code vergrößern"
                      title="Klicken zum Vergrößern oder mit dem Smartphone scannen"
                    >
                      <WhatsAppQrCode size={72} className="footer-qr-code-box" />
                      <span className="footer-qr-hint">QR-Code scannen</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. BOTTOM COPYRIGHT & LEGAL BAR
          ==================================================================== */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p className="footer-copyright-text">
            &copy; 2026 PIEPER Internationale Transporte GmbH &amp; Co. KG. Alle Rechte vorbehalten.
          </p>

          <span className="footer-bottom-divider" aria-hidden="true" />

          <p className="footer-credit-text">
            Webdesign by{' '}
            <a
              href="https://emancopys.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-brand"
            >
              EmanCopys
            </a>
          </p>

          <span className="footer-bottom-divider" aria-hidden="true" />

          <div className="footer-legal-links">
            <a href="#impressum" className="footer-legal-link">Impressum</a>
            <span className="footer-legal-separator" aria-hidden="true">|</span>
            <a href="#datenschutz" className="footer-legal-link">Datenschutz</a>
            <span className="footer-legal-separator" aria-hidden="true">|</span>
            <a href="#" data-open-cookie-banner className="footer-legal-link">Cookie-Einstellungen</a>
          </div>
        </div>
      </div>

      <WhatsAppModal isOpen={isWaModalOpen} onClose={() => setIsWaModalOpen(false)} />
    </footer>
  );
}
