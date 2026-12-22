/**
 * Pieper Internationale Transporte — Central Scene & Content Configuration.
 *
 * Reads from `src/data/content.json` so the Pieper dashboard can edit content
 * without touching JS code. Component-facing constants (SCENES, COMPANY_INFO,
 * NAV_LINKS) keep their existing shape — no component changes required.
 *
 * Four individual hero video sequences with dedicated desktop (16:9) & mobile (9:16) clips:
 *   Scene 0: Transportlogistik (Kofferauflieger sunset highway)
 *   Scene 1: Lagerlogistik (Linde E20 with high-vis driver straight warehouse aisle)
 *   Scene 2: Transportlogistik (Kofferauflieger Autobahn without Iveco branding)
 *   Scene 3: Lagerlogistik (Centered yellow forklift with level load in warehouse)
 */

import content from '../data/content.json';

/** Full content tree — available to any component that wants direct access. */
export const CONTENT = content;

/** Hero scenes — shape matches original SCENES exactly so Hero.jsx needs no changes. */
export const SCENES = content.scenes;

/** Company contact info — shape matches original COMPANY_INFO. */
export const COMPANY_INFO = content.company;

/** Top-level navigation entries. */
export const NAV_LINKS = content.navigation;

/**
 * Detects a mobile/touch environment where WhatsApp deeplinks should open the app
 * directly instead of showing the QR-code modal.
 */
export function isMobileWhatsAppEnvironment() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
}
