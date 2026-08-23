import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/utils';

import clinicExterior from '../assets/clinic/clinic-exterior-frontage.jpg';
import clinicSignboard from '../assets/clinic/clinic-signboard-consultants.jpg';
import clinicReception from '../assets/clinic/clinic-reception-dispensary.jpg';
import clinicCorridor from '../assets/clinic/clinic-corridor-therapy-boards.jpg';
import clinicTherapyRoom from '../assets/clinic/clinic-therapy-room.jpg';
import clinicEntrance from '../assets/clinic/clinic-entrance-gate.jpg';
import clinicDispensary from '../assets/clinic/clinic-dispensary-shelves.jpg';
import clinicWaitingArea from '../assets/clinic/clinic-waiting-area-boards.jpg';
import campWide from '../assets/camp/camp-consultation-wide.jpg';
import campTables from '../assets/camp/camp-consultation-tables.jpg';
import campRegistration from '../assets/camp/camp-registration-desk.jpg';
import campBloodSample from '../assets/camp/camp-blood-sample-collection.jpg';
import campDoctorPatients from '../assets/camp/camp-doctor-with-patients.jpg';
import posterAutism from '../assets/posters/post-autism-ayurvedic-care.jpg';
import posterSpondylosis from '../assets/posters/post-lumbar-spondylosis.jpg';
import posterFattyLiver from '../assets/posters/post-fatty-liver.jpg';
import posterArthritis from '../assets/posters/post-rheumatoid-arthritis.jpg';

/**
 * Gallery tiles.
 *
 * Images are imported from `src/assets/` so Astro optimises them — converting
 * to WebP and generating responsive sizes at build time. To swap a photo,
 * change the import above; nothing else needs touching.
 *
 * `span` controls the grid emphasis: `wide` takes two columns on large screens,
 * `tall` takes two rows.
 */
export interface GalleryItem {
  id: string;
  span: 'normal' | 'wide' | 'tall';
  image: ImageMetadata;
  title: Localized;
  caption: Localized;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'exterior',
    span: 'wide',
    image: clinicExterior,
    title: { en: 'The clinic on Ravinagar', hi: 'रविनगर स्थित क्लिनिक' },
    caption: {
      en: 'Our building behind Shyam Plaza in Pandri, with the therapy board along the boundary wall.',
      hi: 'पंडरी में श्याम प्लाज़ा के पीछे हमारा भवन, चारदीवारी पर चिकित्सा विवरण पट्ट सहित।',
    },
  },
  {
    id: 'signboard',
    span: 'normal',
    image: clinicSignboard,
    title: { en: 'Our consultants', hi: 'हमारे चिकित्सक' },
    caption: {
      en: 'Consulting hours for each doctor are posted at the gate, so you always know who is in.',
      hi: 'प्रत्येक चिकित्सक का परामर्श समय द्वार पर लिखा है, जिससे आपको सदैव पता रहे कि कौन उपलब्ध हैं।',
    },
  },
  {
    id: 'reception',
    span: 'normal',
    image: clinicReception,
    title: { en: 'Reception and dispensary', hi: 'स्वागत एवं औषधशाला' },
    caption: {
      en: 'Medicines are dispensed and explained at the front desk before you leave.',
      hi: 'जाने से पूर्व स्वागत कक्ष में औषधियाँ दी जाती हैं और उनका प्रयोग समझाया जाता है।',
    },
  },
  {
    id: 'corridor',
    span: 'wide',
    image: clinicCorridor,
    title: { en: 'Therapy corridor', hi: 'चिकित्सा गलियारा' },
    caption: {
      en: 'Each therapy room is signed with what the treatment does — Nasya, Shirodhara, Basti.',
      hi: 'प्रत्येक चिकित्सा कक्ष पर उपचार का विवरण अंकित है — नस्य, शिरोधारा, बस्ति।',
    },
  },
  {
    id: 'therapy-room',
    span: 'tall',
    image: clinicTherapyRoom,
    title: { en: 'Panchakarma therapy room', hi: 'पंचकर्म चिकित्सा कक्ष' },
    caption: {
      en: 'A traditional wooden Droni table with the Shirodhara stand set up above it.',
      hi: 'पारंपरिक काष्ठ द्रोणी, ऊपर शिरोधारा यंत्र सहित।',
    },
  },
  {
    id: 'entrance',
    span: 'normal',
    image: clinicEntrance,
    title: { en: 'Entrance and gate', hi: 'प्रवेश द्वार' },
    caption: {
      en: 'Parking is inside the gate, and the consulting hours for each doctor are on the board outside.',
      hi: 'पार्किंग द्वार के भीतर है, और प्रत्येक चिकित्सक का परामर्श समय बाहर पट्ट पर अंकित है।',
    },
  },
  {
    id: 'dispensary',
    span: 'wide',
    image: clinicDispensary,
    title: { en: 'In-house dispensary', hi: 'स्वयं की औषधशाला' },
    caption: {
      en: 'Classical formulations kept in stock, so your prescription is dispensed before you leave.',
      hi: 'शास्त्रीय औषधियाँ यहीं उपलब्ध रहती हैं, जिससे जाने से पूर्व ही आपकी पर्ची की दवा मिल जाती है।',
    },
  },
  {
    id: 'waiting-area',
    span: 'normal',
    image: clinicWaitingArea,
    title: { en: 'Waiting area', hi: 'प्रतीक्षा कक्ष' },
    caption: {
      en: 'Abhyanga, Swedana and Vamana explained while you wait for your appointment.',
      hi: 'अपॉइंटमेंट की प्रतीक्षा के दौरान अभ्यंग, स्वेदन एवं वमन की जानकारी।',
    },
  },
  {
    id: 'camp-wide',
    span: 'normal',
    image: campWide,
    title: { en: 'Free health camp', hi: 'निःशुल्क स्वास्थ्य शिविर' },
    caption: {
      en: 'Our multispeciality Ayurvedic camp at Oxyzone Park, run with the Raipur Welfare Foundation Society.',
      hi: 'ऑक्सीज़ोन पार्क में हमारा मल्टीस्पेशलिटी आयुर्वेदिक शिविर, रायपुर वेलफेयर फाउंडेशन सोसाइटी के सहयोग से।',
    },
  },
  {
    id: 'camp-registration',
    span: 'normal',
    image: campRegistration,
    title: { en: 'Camp registration', hi: 'शिविर पंजीकरण' },
    caption: {
      en: 'Registration and case history taking at the start of the camp.',
      hi: 'शिविर के आरंभ में पंजीकरण एवं रोग विवरण लिया जाता है।',
    },
  },
  {
    id: 'camp-consultation',
    span: 'normal',
    image: campDoctorPatients,
    title: { en: 'Consultations in the open', hi: 'खुले में परामर्श' },
    caption: {
      en: 'Free consultation, blood pressure checks and a treatment plan for everyone who attends.',
      hi: 'आने वाले प्रत्येक व्यक्ति हेतु निःशुल्क परामर्श, रक्तचाप जाँच एवं उपचार योजना।',
    },
  },
  {
    id: 'camp-tests',
    span: 'normal',
    image: campBloodSample,
    title: { en: 'On-site health checks', hi: 'शिविर में स्वास्थ्य जाँच' },
    caption: {
      en: 'Blood sample collection at the camp, with concession on laboratory tests.',
      hi: 'शिविर में रक्त नमूना संग्रह, प्रयोगशाला जाँच में विशेष छूट के साथ।',
    },
  },
  {
    id: 'camp-tables',
    span: 'normal',
    image: campTables,
    title: { en: 'Camp in progress', hi: 'शिविर के दौरान' },
    caption: {
      en: 'Several doctors consulting side by side through the morning session.',
      hi: 'प्रातःकालीन सत्र में कई चिकित्सक साथ-साथ परामर्श देते हुए।',
    },
  },
];

/**
 * Health-awareness posters the clinic publishes on social media.
 *
 * These are graphics rather than photographs, so they render in their own
 * square-ish grid on the gallery page and are shown whole (`object-contain`)
 * rather than cropped — cropping would cut off the text.
 */
export interface PosterItem {
  id: string;
  image: ImageMetadata;
  title: Localized;
  caption: Localized;
}

export const posterItems: PosterItem[] = [
  {
    id: 'autism',
    image: posterAutism,
    title: { en: 'Ayurvedic care in autism', hi: 'ऑटिज़्म के लिए आयुर्वेदिक उपचार' },
    caption: {
      en: 'Our Sunday paediatric clinic — diet, Bala Panchakarma and parent counselling.',
      hi: 'हमारा रविवार बाल रोग क्लिनिक — आहार, बाल पंचकर्म एवं माता-पिता परामर्श।',
    },
  },
  {
    id: 'spondylosis',
    image: posterSpondylosis,
    title: { en: 'Lumbar spondylosis', hi: 'लम्बर स्पॉन्डिलोसिस' },
    caption: {
      en: 'Back pain, stiffness or tingling in the legs — when to take it seriously.',
      hi: 'कमर दर्द, जकड़न या पैरों में झनझनाहट — कब गंभीरता से लें।',
    },
  },
  {
    id: 'fatty-liver',
    image: posterFattyLiver,
    title: { en: 'Fatty liver', hi: 'फैटी लिवर' },
    caption: {
      en: 'How Ayurveda reads liver health, and the herbs used to support it.',
      hi: 'आयुर्वेद यकृत स्वास्थ्य को कैसे देखता है, और इसमें प्रयुक्त औषधियाँ।',
    },
  },
  {
    id: 'arthritis',
    image: posterArthritis,
    title: { en: 'Rheumatoid arthritis', hi: 'रुमेटाइड आर्थराइटिस' },
    caption: {
      en: 'RA is not simply joint pain — it is an autoimmune condition worth treating early.',
      hi: 'आरए केवल जोड़ों का दर्द नहीं — यह एक स्वप्रतिरक्षित रोग है, समय पर उपचार आवश्यक।',
    },
  },
];
