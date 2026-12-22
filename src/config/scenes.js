/**
 * Pieper Internationale Transporte - Central Scene Configuration
 * Four individual hero video sequences with dedicated desktop (16:9) & mobile (9:16) clips:
 *   Scene 0: Transportlogistik (Kofferauflieger sunset highway)
 *   Scene 1: Lagerlogistik (Linde E20 with high-vis driver straight warehouse aisle)
 *   Scene 2: Transportlogistik (Kofferauflieger Autobahn without Iveco branding)
 *   Scene 3: Lagerlogistik (Centered yellow forklift with level load in warehouse)
 */

export const SCENES = [
  {
    id: 'transport-a',
    index: 0,
    videoSrc: './videos/seq1_updated.mp4',
    mobileVideoSrc: './videos/seq1_mobile.mp4',
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
    serviceCategory: 'Transportlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Transportlogistik,',
    headlineSecondLinePrefix: 'die ',
    highlightWord: 'überzeugt.',
    supportingText: 'Zuverlässige Transporte.\nPräzise geplant. Sicher ans Ziel.',
  },
  {
    id: 'warehouse-a',
    index: 1,
    videoSrc: './videos/vid2.mp4',
    mobileVideoSrc: './videos/vid2_mob.mp4',
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
    serviceCategory: 'Lagerlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Lagerlogistik,',
    headlineSecondLinePrefix: 'die ',
    highlightWord: 'Flexibilität bietet.',
    supportingText: 'Effiziente Lagerprozesse.\nDurchdacht organisiert. Reibungslos umgesetzt.',
  },
  {
    id: 'transport-b',
    index: 2,
    videoSrc: './videos/seq3_updated.mp4',
    mobileVideoSrc: './videos/seq3_mob.mp4',
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
    serviceCategory: 'Transportlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Transportlogistik,',
    headlineSecondLinePrefix: 'auf die ',
    highlightWord: 'Verlass ist.',
    supportingText: 'Vom Start bis ans Ziel.\nIhr Partner für zuverlässige Transporte.',
  },
  {
    id: 'warehouse-b',
    index: 3,
    videoSrc: './videos/vid4.mp4',
    mobileVideoSrc: './videos/vid4_mob.mp4',
    objectPosition: 'center center',
    mobileObjectPosition: 'center center',
    serviceCategory: 'Lagerlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Lagerlogistik,',
    headlineSecondLinePrefix: 'die ',
    highlightWord: 'Platz für Wachstum schafft.',
    supportingText: 'Vom Wareneingang bis zur pünktlichen Auslieferung.\nIhr Partner für eine perfekt organisierte Zukunft.',
  },
];

export const COMPANY_INFO = {
  name: 'Pieper Internationale Transporte',
  address: 'Mühlentannen 11 – 13 · 49762 Lathen',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=M%C3%BChlentannen+11-13,+49762+Lathen,+Germany',
  phoneDisplay: '05933 - 93900',
  phoneHref: 'tel:0593393900',
  whatsappDisplay: '0049 5933 939051',
  whatsappHref: 'https://wa.me/495933939051',
  email: 'info@pieper-spedition.com',
  emailHref: 'mailto:info@pieper-spedition.com',
};

export function isMobileWhatsAppEnvironment() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
}

export const NAV_LINKS = [
  { label: 'Start', href: '#home', isActiveDefault: true },
  { label: 'Über uns', href: '#about' },
  {
    label: 'Leistungen',
    href: '#services',
    dropdown: [
      { label: 'Transportlogistik', href: '#services' },
      { label: 'Lagerlogistik', href: '#lagerlogistik' },
    ],
  },
  { label: 'Karriere', href: '#karriere' },
  { label: 'Kontakt', href: '#kontakt' },
];
