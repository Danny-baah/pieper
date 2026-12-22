import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useContent } from '../hooks/useContent';

function WhatsAppIcon({ size = 14, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export default function ContactBar() {
  const COMPANY_INFO = useContent('company');
  return (
    <header className="contact-bar" aria-label="Unternehmenskontakt">
      <div className="contact-bar-container">
        {/* All contact items left-aligned: Address (Google Maps), Phone, WhatsApp, Email */}
        <div className="contact-bar-left">
          <div className="contact-item address-item">
            <MapPin className="contact-icon" size={14} aria-hidden="true" />
            <a
              href={COMPANY_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
              aria-label={`Standort auf Google Maps öffnen: ${COMPANY_INFO.address}`}
            >
              {COMPANY_INFO.address}
            </a>
          </div>

          <span className="contact-divider" aria-hidden="true">·</span>

          <div className="contact-item phone-item">
            <Phone className="contact-icon" size={14} aria-hidden="true" />
            <a
              href={COMPANY_INFO.phoneHref}
              className="contact-link"
              aria-label={`Telefon: ${COMPANY_INFO.phoneDisplay}`}
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          <span className="contact-divider" aria-hidden="true">·</span>

          <div className="contact-item whatsapp-item">
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp-btn"
              aria-label={`WhatsApp Chat öffnen: ${COMPANY_INFO.whatsappDisplay}`}
            >
              <WhatsAppIcon className="contact-icon whatsapp-icon" size={14} />
              <span>WhatsApp</span>
            </a>
          </div>

          <span className="contact-divider" aria-hidden="true">·</span>

          <div className="contact-item email-item">
            <Mail className="contact-icon" size={14} aria-hidden="true" />
            <a
              href={COMPANY_INFO.emailHref}
              className="contact-link"
              aria-label={`E-Mail: ${COMPANY_INFO.email}`}
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
