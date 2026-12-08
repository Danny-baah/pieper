import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ServiceSelectors() {
  const handleContactClick = (e) => {
    const target = document.getElementById('kontakt');
    if (target) {
      e.preventDefault();
      const fixedHeight = window.innerWidth <= 768 ? 68 : 76;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <div className="reference-actions-container">
      {/* Contact CTA Button */}
      <div className="hero-contact-row">
        <a
          href="#kontakt"
          onClick={handleContactClick}
          className="hero-contact-action-btn btn-slide-left"
          aria-label="Zur Kontaktseite gehen"
        >
          <span>Kontakt</span>
          <ArrowRight size={16} className="contact-btn-arrow" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
