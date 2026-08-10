/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT ME FIRST
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every phone number, address and opening hour on the website comes from this
 *  one file. Replace the placeholder values below with the real clinic details
 *  and the whole site updates — including the WhatsApp booking link, the map,
 *  the footer and the structured data Google reads.
 */

export const site = {
  /** Shown in the header, the footer and every page title. */
  name: 'Agraayu Ayurveda',
  /** Sits under the logo. Keep it short. */
  tagline: 'Classical Ayurveda, practised with care',

  /**
   * Digits only, with country code and no "+", spaces or dashes.
   * This exact value is used to build https://wa.me/<whatsapp> links.
   */
  whatsapp: '919876543210',
  /** Human-readable, used for the visible tel: link. */
  phone: '+91 98765 43210',
  /** Second line, e.g. a landline. Set to null to hide it. */
  phoneAlt: '+91 562 400 1234',
  email: 'care@agraayu.com',

  address: {
    line1: '12 Tulsi Marg, Civil Lines',
    line2: 'Near Sanjay Place Crossing',
    city: 'Agra',
    state: 'Uttar Pradesh',
    postalCode: '282002',
    country: 'IN',
    countryName: 'India',
  },

  /** Used for the map embed and for the geo tags in structured data. */
  geo: {
    latitude: 27.1985,
    longitude: 78.0059,
  },

  /**
   * Opening hours. `days` uses schema.org day names so the same array feeds
   * both the visible table and the structured data.
   */
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' },
    { days: ['Saturday'], opens: '09:00', closes: '17:00' },
    { days: ['Sunday'], opens: '10:00', closes: '13:00' },
  ],

  social: {
    facebook: 'https://facebook.com/agraayu',
    instagram: 'https://instagram.com/agraayu',
    youtube: 'https://youtube.com/@agraayu',
  },

  /** Registration / licence line printed in the footer. */
  registration: 'Reg. No. AY-UP-2009-4471 · Board of Indian Medicine, Uttar Pradesh',
  /** Year the clinic opened — used for the "since" line and the copyright range. */
  establishedYear: 2009,

  /** Open Graph fallback image, relative to /public. */
  ogImage: '/og-image.svg',
} as const;

/** Single-line postal address, used in the footer and structured data. */
export const formattedAddress = [
  site.address.line1,
  site.address.line2,
  `${site.address.city}, ${site.address.state} ${site.address.postalCode}`,
].join(', ');

/** `tel:` href with all formatting stripped. */
export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

/** OpenStreetMap embed — no API key and no third-party tracker. */
export const mapEmbedUrl = (() => {
  const { latitude: lat, longitude: lon } = site.geo;
  const d = 0.008;
  const bbox = [lon - d, lat - d / 2, lon + d, lat + d / 2].join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
})();

/** "Open in maps" link for directions. */
export const mapLinkUrl = `https://www.openstreetmap.org/?mlat=${site.geo.latitude}&mlon=${site.geo.longitude}#map=17/${site.geo.latitude}/${site.geo.longitude}`;

/**
 * Builds a WhatsApp deep link with a pre-filled message.
 * Used by the booking form and every "Book on WhatsApp" button.
 */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
