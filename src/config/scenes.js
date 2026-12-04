/**
 * Pieper Internationale Transporte - Central Scene Configuration
 * Using unified continuous video stream (IMG_3138.MOV desktop, IMG_3139.MOV mobile)
 * Timestamps:
 *   Scene 0: 0.0s - 10.0s (Transportlogistik)
 *   Scene 1: 10.0s - 20.0s (Lagerlogistik)
 *   Scene 2: 20.0s - 27.9s (Transportlogistik)
 */

export const COMBINED_VIDEOS = {
  desktop: './videos/IMG_3144.MOV',
  mobile: './videos/IMG_3145.MOV',
  duration: 25.83,
};

export const SCENES = [
  {
    id: 'transport-a',
    index: 0,
    startTime: 0.0,
    endTime: 9.9,
    serviceCategory: 'Transportlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Transportlogistik,',
    headlineSecondLinePrefix: 'die ',
    highlightWord: 'überzeugt.',
    supportingText: 'Zuverlässige Transporte.\nPräzise geplant. Sicher ans Ziel.',
  },
  {
    id: 'warehouse',
    index: 1,
    startTime: 9.9,
    endTime: 17.9,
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
    startTime: 17.9,
    endTime: 25.83,
    serviceCategory: 'Transportlogistik',
    overline: 'PIEPER INTERNATIONALE TRANSPORTE',
    headlinePrefix: 'Transportlogistik,',
    headlineSecondLinePrefix: 'auf die ',
    highlightWord: 'Verlass ist.',
    supportingText: 'Vom Start bis ans Ziel.\nIhr Partner für zuverlässige Transporte.',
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
