import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TranscargoTruckIcon, TranscargoWarehouseIcon } from './TranscargoIcons';

const HERO_SERVICES = [
  {
    category: 'Transportlogistik',
    targetSceneIndex: 0,
    Icon: TranscargoTruckIcon,
  },
  {
    category: 'Lagerlogistik',
    targetSceneIndex: 1,
    Icon: TranscargoWarehouseIcon,
  },
];

export default function ServiceSelectors({ activeServiceCategory, onSelectService }) {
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

      {/* Transparent Transcargo Service Icons with White Labels Underneath (glow green when active) */}
      <div className="reference-service-selectors" role="group" aria-label="Leistungssequenz wählen">
        {HERO_SERVICES.map(({ category, targetSceneIndex, Icon }) => {
          const isActive = activeServiceCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`reference-service-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectService && onSelectService(targetSceneIndex)}
              aria-pressed={isActive}
              aria-label={`Sequenz ${category} anzeigen`}
            >
              <span className="reference-icon-container">
                <Icon size={58} className="reference-icon" />
              </span>
              <span className="reference-service-label">{category}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
