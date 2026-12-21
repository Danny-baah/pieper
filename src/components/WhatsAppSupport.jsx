import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { X, ExternalLink, Download, Smartphone } from 'lucide-react';
import { useContent } from '../hooks/useContent';
import '../styles/WhatsAppModal.css';

export function WhatsAppIcon({ size = 18, className = '' }) {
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

/**
 * Generates an inline data-URI QR code image for the WhatsApp chat URL.
 */
export function WhatsAppQrCode({ size = 180, className = '' }) {
  const COMPANY_INFO = useContent('company');
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(COMPANY_INFO.whatsappHref, {
      margin: 2,
      width: size * 2,
      color: {
        dark: '#061B18',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [size]);

  if (!dataUrl) {
    return (
      <div
        className={`wa-qr-placeholder ${className}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`wa-qr-svg-wrap ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={dataUrl}
        alt={`QR-Code für WhatsApp-Chat mit ${COMPANY_INFO.whatsappDisplay}`}
        width={size}
        height={size}
        style={{ display: 'block', width: '100%', height: '100%', borderRadius: 6 }}
      />
    </div>
  );
}

/**
 * Accessible desktop modal providing QR code scan, direct PC chat launch, and WhatsApp download.
 */
export function WhatsAppModal({ isOpen, onClose }) {
  const COMPANY_INFO = useContent('company');
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="wa-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="wa-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wa-modal-header">
          <div className="wa-modal-title-row">
            <span className="wa-modal-icon-circle" aria-hidden="true">
              <WhatsAppIcon size={20} />
            </span>
            <div>
              <h3 id="wa-modal-title" className="wa-modal-title">
                WhatsApp Kontakt
              </h3>
              <p className="wa-modal-number">{COMPANY_INFO.whatsappDisplay}</p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="wa-modal-close-btn"
            aria-label="Fenster schließen"
          >
            <X size={18} />
          </button>
        </div>

        <div className="wa-modal-body">
          {/* Scannable QR Code for Smartphone */}
          <div className="wa-qr-card">
            <WhatsAppQrCode size={176} />
            <p className="wa-qr-caption">
              <Smartphone size={15} aria-hidden="true" />
              <span>QR-Code mit dem Smartphone scannen, um den Chat direkt auf dem Handy zu öffnen.</span>
            </p>
          </div>

          {/* Direct PC Chat & Download Options */}
          <div className="wa-modal-actions">
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-action-btn wa-action-primary"
            >
              <WhatsAppIcon size={17} />
              <span>Chat direkt am PC öffnen</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <a
              href="https://www.whatsapp.com/download"
              target="_blank"
              rel="noopener noreferrer"
              className="wa-action-btn wa-action-secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>WhatsApp herunterladen (falls nicht installiert)</span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
