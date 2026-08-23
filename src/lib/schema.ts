import { site, formattedAddress } from '../config/site';
import { services } from '../data/services';
import { faqs } from '../data/faqs';
import { doctors } from '../data/doctors';
import { pick, type Lang } from '../i18n/utils';

/**
 * Structured data builders. Everything derives from `src/config/site.ts` and the
 * data files, so updating the clinic details updates what search engines see.
 */

export function clinicSchema(lang: Lang, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${siteUrl}/#clinic`,
    name: site.name,
    description: site.tagline,
    url: siteUrl,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.establishedYear),
    medicalSpecialty: 'Ayurveda',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: site.hours.map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.days.map((day) => `https://schema.org/${day}`),
      opens: entry.opens,
      closes: entry.closes,
    })),
    sameAs: Object.values(site.social),
    availableService: services.map((service) => ({
      '@type': 'MedicalTherapy',
      name: pick(service.name, lang),
      description: pick(service.summary, lang),
      url: `${siteUrl}${lang === 'en' ? '' : `/${lang}`}/services/${service.slug}`,
    })),
  };
}

export function faqSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: pick(faq.question, lang),
      acceptedAnswer: {
        '@type': 'Answer',
        text: pick(faq.answer, lang),
      },
    })),
  };
}

export function serviceSchema(
  lang: Lang,
  siteUrl: string,
  service: (typeof services)[number],
  pageUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalTherapy',
    name: pick(service.name, lang),
    alternateName: service.sanskrit,
    description: pick(service.summary, lang),
    url: pageUrl,
    medicineSystem: 'https://schema.org/Ayurvedic',
    relevantSpecialty: 'Ayurveda',
    provider: { '@id': `${siteUrl}/#clinic` },
    indication: pick(service.helpsWith, lang).map((item) => ({
      '@type': 'MedicalIndication',
      name: item,
    })),
  };
}

export function blogPostingSchema(options: {
  siteUrl: string;
  pageUrl: string;
  title: string;
  description: string;
  published: Date;
  updated?: Date;
  author: string;
  tags: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: options.title,
    description: options.description,
    url: options.pageUrl,
    mainEntityOfPage: options.pageUrl,
    datePublished: options.published.toISOString(),
    dateModified: (options.updated ?? options.published).toISOString(),
    keywords: options.tags.join(', '),
    author: { '@type': 'Person', name: options.author },
    publisher: { '@id': `${options.siteUrl}/#clinic` },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Convenience for the contact page: a plain-text address line. */
export const addressLine = formattedAddress;

/**
 * Physician entries for the doctors page. Google surfaces these for medical
 * practices, and each links back to the clinic so the relationship is explicit.
 */
export function physiciansSchema(lang: Lang, siteUrl: string, pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: doctors.map((doctor, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Physician',
        name: pick(doctor.name, lang),
        jobTitle: pick(doctor.role, lang),
        description: pick(doctor.bio, lang)[0],
        medicalSpecialty: 'Ayurveda',
        knowsAbout: pick(doctor.specialities, lang),
        knowsLanguage: pick(doctor.languages, lang),
        url: pageUrl,
        worksFor: { '@id': `${siteUrl}/#clinic` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${site.address.line1}, ${site.address.line2}`,
          addressLocality: site.address.city,
          addressRegion: site.address.state,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
      },
    })),
  };
}
