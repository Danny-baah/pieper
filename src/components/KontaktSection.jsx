import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  ArrowRight
} from 'lucide-react';
import { useContent } from '../hooks/useContent';
import { isMobileWhatsAppEnvironment } from '../config/scenes';
import { WhatsAppIcon, WhatsAppModal } from './WhatsAppSupport';
import { useCookieConsent } from './CookieConsentModal';

export default function KontaktSection() {
  const COMPANY_INFO = useContent('company');
  const [isWaModalOpen, setIsWaModalOpen] = useState(false);
  const [mapsLoadedByClick, setMapsLoadedByClick] = useState(false);
  const consent = useCookieConsent();
  const mapsAllowed = consent?.maps === true || mapsLoadedByClick;

  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=M%C3%BChlentannen+11-13,+49762+Lathen,+Germany";
  // Koordinaten: Industriegebäude zwischen Hausnummer 11 und 13 (Pieper-Firmensitz, OSM way/1071897488)
  // z=19, ohne Adresse im q=: verhindert Google-Place-Panel/Infobox im iframe
  const mapsEmbedUrl = "https://maps.google.com/maps?ll=52.868029,7.335304&q=loc:52.868029,7.335304&z=17&t=m&ie=UTF8&output=embed";

  const handleWhatsAppClick = (e) => {
    if (!isMobileWhatsAppEnvironment()) {
      e.preventDefault();
      setIsWaModalOpen(true);
    }
  };

  return (
    <section 
      id="kontakt" 
      className="pieper-kontakt-section"
      aria-labelledby="kontakt-main-heading"
    >
      <div className="kontakt-main-container">
        {/* ==================================================================
            1. TOP ROW: DIRECT CONTACT CALL-TO-ACTION (LEFT) + TITLE & TEXT (RIGHT)
            ================================================================== */}
        <div className="kontakt-top-grid">
          {/* Left Column: Call to Action Card with Direct Phone, Email & WhatsApp */}
          <div className="kontakt-cta-panel">
            <div className="kontakt-cta-badge">
              <span className="kontakt-cta-badge-dot" aria-hidden="true" />
              <span>DIREKTER KONTAKT</span>
            </div>

            <h3 className="kontakt-cta-title">
              Sie planen einen Transport?
              <br />
              Sie planen eine Auslagerung?
            </h3>

            <div className="kontakt-cta-actions">
              <a 
                href="tel:+49593393900" 
                className="kontakt-cta-phone-card btn-slide-left"
                aria-label="Telefonnummer direkt anrufen: +49 (0) 5933 - 93900"
              >
                <div className="kontakt-cta-phone-icon-circle" aria-hidden="true">
                  <PhoneCall size={22} strokeWidth={2.2} />
                </div>
                <div className="kontakt-cta-phone-text">
                  <span className="kontakt-cta-phone-label">Jetzt direkt anrufen</span>
                  <span className="kontakt-cta-phone-number">+49 (0) 5933 - 93900</span>
                </div>
                <div className="kontakt-cta-phone-arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2.4} />
                </div>
              </a>

              <a 
                href={COMPANY_INFO.emailHref} 
                className="kontakt-cta-phone-card btn-slide-left"
                aria-label={`E-Mail schreiben an ${COMPANY_INFO.email}`}
              >
                <div className="kontakt-cta-phone-icon-circle" aria-hidden="true">
                  <Mail size={21} strokeWidth={2.2} />
                </div>
                <div className="kontakt-cta-phone-text">
                  <span className="kontakt-cta-phone-label">Jetzt direkt mailen</span>
                  <span className="kontakt-cta-phone-number">{COMPANY_INFO.email}</span>
                </div>
                <div className="kontakt-cta-phone-arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2.4} />
                </div>
              </a>

              <a 
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="kontakt-cta-phone-card btn-slide-left"
                aria-label={`Jetzt direkt per WhatsApp Kontakt aufnehmen: ${COMPANY_INFO.whatsappDisplay}`}
              >
                <div className="kontakt-cta-phone-icon-circle" aria-hidden="true">
                  <WhatsAppIcon size={22} />
                </div>
                <div className="kontakt-cta-phone-text">
                  <span className="kontakt-cta-phone-label">Jetzt direkt per WhatsApp Kontakt aufnehmen</span>
                  <span className="kontakt-cta-phone-number">WhatsApp-Verlinkung ({COMPANY_INFO.whatsappDisplay})</span>
                </div>
                <div className="kontakt-cta-phone-arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2.4} />
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Title, Eyebrow & Supporting Text */}
          <div className="kontakt-title-col">
            <div className="kontakt-eyebrow-wrapper">
              <span className="kontakt-eyebrow-line" aria-hidden="true" />
              <span className="kontakt-eyebrow-text">KONTAKT</span>
            </div>

            <h2 id="kontakt-main-heading" className="kontakt-heading">
              <span className="kontakt-heading-dark">Kontaktieren Sie</span>
              <br />
              <span className="kontakt-heading-lime">uns gerne.</span>
            </h2>

            <p className="kontakt-intro-paragraph">
              Wir finden die passende Lösung für Sie.
            </p>
          </div>
        </div>

        {/* ==================================================================
            2. FULL-WIDTH CLEAN INTERACTIVE GOOGLE MAP EMBED & OVERLAY CARD
            ================================================================== */}
        <div className="kontakt-map-fullwidth-wrap" role="region" aria-label="Standortkarte Lathen">
          <div className="kontakt-map-card">
            {mapsAllowed ? (
              <iframe
                title="Standortkarte PIEPER Internationale Transporte Lathen"
                src={mapsEmbedUrl}
                className="kontakt-map-iframe"
                loading="lazy"
                allowFullScreen=""
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="kontakt-map-consent-placeholder" role="group" aria-label="Google-Maps-Karte laden">
                <div className="kontakt-map-consent-placeholder__box">
                  <h3 className="kontakt-map-consent-placeholder__title">Google-Maps-Karte laden</h3>
                  <p className="kontakt-map-consent-placeholder__text">
                    Zum Anzeigen der Karte werden Daten an Google übertragen.
                    Mehr Infos in unserer <a href="#datenschutz" style={{color: 'inherit', textDecoration: 'underline'}}>Datenschutzerklärung</a>.
                  </p>
                  <button
                    type="button"
                    className="kontakt-map-consent-placeholder__btn"
                    onClick={() => setMapsLoadedByClick(true)}
                  >
                    Karte anzeigen
                  </button>
                </div>
              </div>
            )}

            {/* Clean Location Info Card Overlay */}
            <div className="kontakt-map-info-card">
              <div className="kontakt-map-info-dot-row">
                <span className="kontakt-map-info-dot" aria-hidden="true" />
                <span className="kontakt-map-info-title">PIEPER INTERNATIONALE TRANSPORTE</span>
              </div>
              <a
                href={COMPANY_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="kontakt-map-info-address-link"
                aria-label="Standort auf Google Maps öffnen"
              >
                Mühlentannen 11–13, 49762 Lathen, Deutschland
              </a>
              <a 
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kontakt-map-info-route-btn"
                aria-label="Route zu PIEPER auf Google Maps planen"
              >
                <span>Route planen</span>
                <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <WhatsAppModal isOpen={isWaModalOpen} onClose={() => setIsWaModalOpen(false)} />
    </section>
  );
}
