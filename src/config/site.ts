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
  name: 'Agraayu Holistic Ayurveda & Panchkarma Centre',
  /** Used as the <title> suffix — the full name eats the ~60 char budget. */
  shortName: 'Agraayu Ayurveda',
  /** Sits under the logo. Keep it short. */
  tagline: 'Healing Life, The Ancient Way',

  /**
   * Digits only, with country code and no "+", spaces or dashes.
   * This exact value is used to build https://wa.me/<whatsapp> links.
   */
  whatsapp: '919266210893',
  /** Human-readable, used for the visible tel: link. */
  phone: '+91 9266210893',
  /** Second line, e.g. a landline. Set to null to hide it. */
  phoneAlt: '+91 9754486901',
  email: 'agraayu26@gmail.com',

  address: {
    line1: 'Infront of Makhija Tower, B-6',
    line2: 'Behind Shyam Plaza, Ravinagar, Pandri',
    city: 'Raipur',
    state: 'Chhattisgarh',
    postalCode: '492004',
    country: 'IN',
    countryName: 'India',
  },

  /** Used for the map embed and for the geo tags in structured data. */
  geo: {
    latitude: 21.2489527,
    longitude: 81.6463616,
  },

  /**
   * The clinic’s own Google Maps listing. “View on Google Maps” uses this
   * verbatim so visitors land on the verified business page rather than a bare
   * pin. The volatile `entry`/`g_ep` session parameters Google appends when you
   * copy a link are stripped — they expire and are not needed.
   *
   * Set to '' to fall back to a plain coordinate pin built from `geo`.
   */
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Agraayu+Panchkarma/@21.2489527,81.6463616,17z/data=!3m1!4b1!4m6!3m5!1s0x3a28dd007e4de95f:0x30c4ae1ddf10ee09!8m2!3d21.2489527!4d81.6463616!16s%2Fg%2F11zblw7j9q',

  /**
   * Opening hours. `days` uses schema.org day names so the same array feeds
   * both the visible table and the structured data.
   */
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' },
    { days: ['Sunday'], opens: '11:00', closes: '15:00' },
  ],

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61591596716670&sk=about',
    instagram: 'https://www.instagram.com/agraayu_panchkarma?igsi=M3puOG92MXNobG15',
  },

  /** Registration / licence line printed in the footer. */
  registration: 'Reg. No. AYU-CG-2023-05542 · Board of Indian Medicine, Chhattisgarh',
  /** Year the clinic opened — used for the "since" line and the copyright range. */
  establishedYear: 2026,

  /** Open Graph fallback image, relative to /public. */
  ogImage: '/og-image.jpg',

  /** Search-focused keywords for local SEO and indexability. */
  keywords: [
    'Ayurvedic clinic in Raipur',
    'best Ayurvedic clinic in Raipur',
    'Ayurveda clinic in Chhattisgarh',
    'Panchakarma treatment in Raipur',
    'best Panchakarma centre in Raipur',
    'Ayurvedic doctor in Raipur',
    'Ayurvedic treatment in Raipur',
    'Ayurveda hospital in Raipur',
    'Ayurveda for digestion',
    'Ayurveda for chronic pain',
    'Ayurveda for stress relief',
    'Ayurvedic consultation in Raipur',
    'Herbal medicine clinic in Raipur',
    'Classical Ayurveda centre',
    'Ayurvedic wellness centre',
    'Panchakarma therapy in India',
    'Ayurvedic healing in Raipur',
    'Agraayu Ayurveda',
    'Agraayu Panchkarma',
  ],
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
  // Tighter box so the clinic pin dominates the shorter map frame.
  const d = 0.004;
  const bbox = [lon - d, lat - d / 2, lon + d, lat + d / 2].join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
})();

/** "Open in maps" link for directions. */
export const mapLinkUrl = `https://www.openstreetmap.org/?mlat=${site.geo.latitude}&mlon=${site.geo.longitude}#map=17/${site.geo.latitude}/${site.geo.longitude}`;

/**
 * Google Maps links built from the coordinates above. Update `geo` and both
 * of these follow — there is no map URL hard-coded anywhere else.
 */

const coordinatePinUrl = `https://www.google.com/maps/search/?api=1&query=${site.geo.latitude}%2C${site.geo.longitude}`;

/** Used by every "View on Google Maps" button. */
export const googleMapsUrl: string = site.mapsPlaceUrl || coordinatePinUrl;

/** Turn-by-turn directions to the clinic from wherever the visitor is. */
export const googleDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.latitude}%2C${site.geo.longitude}`;

/**
 * Builds a WhatsApp deep link with a pre-filled message.
 * Used by the booking form and every "Book on WhatsApp" button.
 */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
