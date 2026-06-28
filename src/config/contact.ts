/**
 * Single source of truth for all contact / company info.
 * Imported by: index.html (via Vite HTML transform), App.tsx, footer, contact form, chatbot, JSON-LD.
 * Edit values here ONLY — never inline.
 */

export const SITE_URL = 'https://www.lj-consulting.de';
export const SITE_URL_DE = `${SITE_URL}/de/`;
export const SITE_URL_EN = `${SITE_URL}/en/`;

export const COMPANY = {
  legalName: 'L.J. Consulting',
  founder: 'Liridon Jetullahu',
  foundingYear: 2024,
  email: 'L.jetullahu@outlook.de',
  phone: '+49-176-62976768',
  phoneDisplay: '+49 176 62976768',
  whatsapp: '4917662976768', // E.164 without +, for wa.me link
  address: {
    street: 'Haidlenstr. 10',
    locality: 'Stuttgart',
    postalCode: '70597',
    country: 'DE',
  },
  geo: { lat: 48.749, lng: 9.1685 },
  hours: {
    de: 'Mo–Fr 09:00–18:00 (CET)',
    en: 'Mon–Fri 09:00–18:00 (CET)',
  },
  languages: ['German', 'Albanian', 'English'] as const,
} as const;

export const SOCIAL = {
  // Add real handles here as they go live. Leave empty strings to hide.
  linkedin: '',
  xing: '',
  facebook: '',
  instagram: '',
} as const;

/** Generates a `tel:`-safe link from phone. */
export const telLink = (): string => `tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`;

/** Generates a `mailto:` link with optional pre-filled subject. */
export const mailtoLink = (subject?: string): string =>
  `mailto:${COMPANY.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

/** Generates a `https://wa.me/<number>` link with optional pre-filled text. */
export const whatsappLink = (text?: string): string =>
  `https://wa.me/${COMPANY.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Stable Google Maps directions link. */
export const mapsLink = (): string =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${COMPANY.address.street}, ${COMPANY.address.postalCode} ${COMPANY.address.locality}, ${COMPANY.address.country}`,
  )}`;