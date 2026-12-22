import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useContent } from '../hooks/useContent';

const FIXED_NAV_HEIGHT = 76;

export default function Navbar() {
  const NAV_LINKS = useContent('navigation');
  const COMPANY_INFO = useContent('company');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [isFixed, setIsFixed] = useState(false);

  const dropdownRef = useRef(null);
  const navRef = useRef(null);

  // Determine whether a top-level nav item is active (Leistungen covers both #services and #lagerlogistik)
  const isNavItemActive = (link) => {
    if (link.dropdown) {
      return link.dropdown.some((sub) => sub.href === activeSection);
    }
    return activeSection === link.href;
  };

  // Scroll spy & fixed navbar state
  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const contactBar = document.querySelector('.contact-bar');
      const threshold = contactBar ? contactBar.offsetHeight : 38;
      setIsFixed(scrollY >= threshold);

      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 60) {
        setActiveSection('#kontakt');
        return;
      }

      const navHeight = navRef.current ? navRef.current.offsetHeight : FIXED_NAV_HEIGHT;
      const referenceY = navHeight + 90;
      const sectionIds = ['#home', '#about', '#services', '#lagerlogistik', '#karriere', '#kontakt'];
      let current = '#home';

      for (const id of sectionIds) {
        const el = document.querySelector(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= referenceY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLeistungenOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLeistungenOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToHref = useCallback((href) => {
    if (href === '#home' || href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const fixedHeight = window.innerWidth <= 768 ? 68 : FIXED_NAV_HEIGHT;
      const top = target.getBoundingClientRect().top + window.scrollY - fixedHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setActiveSection(href);
    setLeistungenOpen(false);
    setMobileMenuOpen(false);
    requestAnimationFrame(() => scrollToHref(href));
  };

  return (
    <>
      <div className={`navbar-slot ${isFixed ? 'is-fixed-slot' : ''}`}>
        <nav
          ref={navRef}
          className={`navbar ${isFixed ? 'navbar-fixed' : ''}`}
          aria-label="Hauptnavigation"
        >
          <div className="navbar-container">
            {/* Brand Logo - Left */}
            <a
              href="#home"
              className="navbar-brand"
              aria-label="Pieper Internationale Transporte - Startseite"
              onClick={(e) => handleNavClick(e, '#home')}
            >
              <img
                src="./images/pieper_logo_white.png"
                alt="Pieper Internationale Transporte"
                className="brand-logo-img"
                width="260"
                height="66"
              />
            </a>

            {/* Right-Aligned Navigation Links */}
            <div className="navbar-links-right">
              {NAV_LINKS.map((link) => {
                const isActive = isNavItemActive(link);

                if (link.dropdown) {
                  return (
                    <div
                      key={link.label}
                      className="nav-dropdown-wrapper"
                      ref={dropdownRef}
                    >
                      <button
                        type="button"
                        className={`nav-link nav-dropdown-trigger ${isActive ? 'active' : ''} ${leistungenOpen ? 'is-open' : ''}`}
                        onClick={() => setLeistungenOpen((prev) => !prev)}
                        aria-expanded={leistungenOpen}
                        aria-haspopup="menu"
                      >
                        <span className="nav-dropdown-label">
                          <span>{link.label}</span>
                          <ChevronDown
                            size={16}
                            strokeWidth={2.2}
                            className={`nav-dropdown-chevron ${leistungenOpen ? 'rotated' : ''}`}
                            aria-hidden="true"
                          />
                        </span>
                        {isActive && <span className="nav-active-line" aria-hidden="true" />}
                      </button>

                      {leistungenOpen && (
                        <div className="nav-dropdown-menu" role="menu" aria-label="Leistungen Untermenü">
                          {link.dropdown.map((sub) => {
                            const isSubActive = activeSection === sub.href;
                            return (
                              <a
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                className={`nav-dropdown-item ${isSubActive ? 'active' : ''}`}
                                onClick={(e) => handleNavClick(e, sub.href)}
                              >
                                <span className="nav-dropdown-dot" aria-hidden="true" />
                                <span>{sub.label}</span>
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="nav-active-line" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Navigation schließen' : 'Navigation öffnen'}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Panel / Drawer (rendered outside .navbar so backdrop-filter never clips/traps fixed positioning) */}
      <div
        id="mobile-nav-panel"
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-content">
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Navigation</span>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Menü schließen"
            >
              <X size={22} />
            </button>
          </div>

          <div className="mobile-links-list">
            {NAV_LINKS.map((link) => {
              const isActive = isNavItemActive(link);

              if (link.dropdown) {
                return (
                  <div key={link.label} className="mobile-dropdown-group">
                    <button
                      type="button"
                      className={`mobile-nav-link mobile-dropdown-toggle ${isActive ? 'active' : ''}`}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={18}
                        className={`nav-dropdown-chevron ${mobileServicesOpen ? 'rotated' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mobile-sublinks-list">
                        {link.dropdown.map((sub) => (
                          <a
                            key={sub.href}
                            href={sub.href}
                            className={`mobile-subnav-link ${activeSection === sub.href ? 'active' : ''}`}
                            onClick={(e) => handleNavClick(e, sub.href)}
                          >
                            <span>{sub.label}</span>
                            <span className="mobile-link-arrow">→</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  <span>{link.label}</span>
                  <span className="mobile-link-arrow">→</span>
                </a>
              );
            })}
          </div>

          <div className="mobile-drawer-footer">
            <div className="mobile-footer-label">Direkter Kontakt:</div>
            <a href={COMPANY_INFO.phoneHref} className="mobile-contact-pill">
              {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-contact-pill secondary"
              aria-label={`WhatsApp Chat öffnen: ${COMPANY_INFO.whatsappDisplay}`}
            >
              WhatsApp
            </a>
            <a href={COMPANY_INFO.emailHref} className="mobile-contact-pill secondary">
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Backdrop overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
