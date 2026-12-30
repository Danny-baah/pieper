import React from 'react';
import { TranscargoTruckIcon, TranscargoWarehouseIcon } from './TranscargoIcons';
import '../styles/ServiceBridge.css';

export default function ServiceBridge({ activeServiceCategory }) {
  const scrollToService = (targetId) => (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const fixedHeight = window.innerWidth <= 768 ? 68 : 76;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const isTransportActive = activeServiceCategory === 'Transportlogistik';
  const isLagerActive = activeServiceCategory === 'Lagerlogistik';

  return (
    <section
      className="pieper-service-bridge-section"
      aria-label="Schnellzugriff auf Leistungsbereiche"
    >
      <div className="service-bridge-container">
        {/* Subtle Watermark Branding across band matching reference */}
        <div className="service-bridge-watermark" aria-hidden="true">
          PIEPER
        </div>

        {/* Item 1: Transportlogistik -> Scrolls to #services */}
        <a
          href="#services"
          onClick={scrollToService('services')}
          className={`service-bridge-item ${isTransportActive ? 'is-sequence-active' : ''}`}
          aria-label="Zu Transportlogistik scrollen"
        >
          <div className="service-bridge-icon-wrap" aria-hidden="true">
            <TranscargoTruckIcon size={50} className="service-bridge-icon" />
          </div>
          <span className="service-bridge-title">Transportlogistik</span>
        </a>

        {/* Center Vertical Divider Line */}
        <div className="service-bridge-divider" aria-hidden="true" />

        {/* Item 2: Lagerlogistik -> Scrolls to #lagerlogistik */}
        <a
          href="#lagerlogistik"
          onClick={scrollToService('lagerlogistik')}
          className={`service-bridge-item ${isLagerActive ? 'is-sequence-active' : ''}`}
          aria-label="Zu Lagerlogistik scrollen"
        >
          <div className="service-bridge-icon-wrap" aria-hidden="true">
            <TranscargoWarehouseIcon size={50} className="service-bridge-icon" />
          </div>
          <span className="service-bridge-title">Lagerlogistik</span>
        </a>
      </div>
    </section>
  );
}
