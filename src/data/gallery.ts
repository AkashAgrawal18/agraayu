import type { Localized } from '../i18n/utils';
import type { IconName } from '../lib/icons';

/**
 * Gallery tiles.
 *
 * `image` is intentionally null everywhere — each tile renders a generated
 * placeholder until you add real photographs. To use a real photo, drop the
 * file into `src/assets/gallery/` and set `image: 'reception.jpg'`. See the
 * README section "Adding real photographs" for the recommended dimensions.
 */
export interface GalleryItem {
  id: string;
  icon: IconName;
  /** Grid emphasis — `wide` spans two columns on large screens. */
  span: 'normal' | 'wide' | 'tall';
  image: string | null;
  title: Localized;
  caption: Localized;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'reception',
    icon: 'sun',
    span: 'wide',
    image: null,
    title: { en: 'Reception and waiting area', hi: 'स्वागत एवं प्रतीक्षा कक्ष' },
    caption: {
      en: 'Ground floor, with step-free access from the side entrance and seating for eight.',
      hi: 'भूतल पर, बग़ल के द्वार से बिना सीढ़ी पहुँच तथा आठ लोगों के बैठने की व्यवस्था।',
    },
  },
  {
    id: 'consultation',
    icon: 'stethoscope',
    span: 'normal',
    image: null,
    title: { en: 'Consultation room', hi: 'परामर्श कक्ष' },
    caption: {
      en: 'Where every first visit begins — an unhurried hour, with the door closed.',
      hi: 'यहीं से हर पहली भेंट आरंभ होती है — बिना जल्दबाज़ी का एक घंटा, बंद द्वार के साथ।',
    },
  },
  {
    id: 'droni',
    icon: 'droni',
    span: 'normal',
    image: null,
    title: { en: 'Therapy suite with Droni', hi: 'द्रोणी युक्त चिकित्सा कक्ष' },
    caption: {
      en: 'A traditional carved wooden Droni table, used for Abhyanga and Panchakarma procedures.',
      hi: 'पारंपरिक तराशी हुई काष्ठ द्रोणी, अभ्यंग एवं पंचकर्म क्रियाओं हेतु।',
    },
  },
  {
    id: 'shirodhara',
    icon: 'drop',
    span: 'tall',
    image: null,
    title: { en: 'Shirodhara room', hi: 'शिरोधारा कक्ष' },
    caption: {
      en: 'Sound-insulated and dimly lit, with temperature-controlled oil circulation.',
      hi: 'ध्वनिरोधी एवं मंद प्रकाश युक्त, तापमान नियंत्रित तेल संचरण के साथ।',
    },
  },
  {
    id: 'steam',
    icon: 'steam',
    span: 'normal',
    image: null,
    title: { en: 'Herbal steam chamber', hi: 'औषधीय स्वेदन कक्ष' },
    caption: {
      en: 'Steam generated from a fresh herbal decoction rather than plain water.',
      hi: 'साधारण जल के स्थान पर ताज़ा औषधीय क्वाथ से बनी भाप।',
    },
  },
  {
    id: 'dispensary',
    icon: 'mortar',
    span: 'normal',
    image: null,
    title: { en: 'In-house dispensary', hi: 'स्वयं की औषधशाला' },
    caption: {
      en: 'Oils, ghritas and churnas prepared on site, each batch tested for heavy metals.',
      hi: 'तेल, घृत एवं चूर्ण यहीं तैयार होते हैं, प्रत्येक बैच की भारी धातु जाँच के साथ।',
    },
  },
  {
    id: 'herbs',
    icon: 'leaf',
    span: 'wide',
    image: null,
    title: { en: 'Medicinal herb garden', hi: 'औषधीय उद्यान' },
    caption: {
      en: 'Tulsi, ashwagandha, brahmi and giloy growing in the central courtyard.',
      hi: 'मध्य आँगन में उगती तुलसी, अश्वगंधा, ब्राह्मी एवं गिलोय।',
    },
  },
  {
    id: 'hall',
    icon: 'lotus',
    span: 'normal',
    image: null,
    title: { en: 'Yoga and teaching hall', hi: 'योग एवं शिक्षण कक्ष' },
    caption: {
      en: 'Home to the free monthly session on Ayurvedic nutrition, open to everyone.',
      hi: 'यहीं आयुर्वेदिक पोषण पर निःशुल्क मासिक सत्र होता है, जो सभी के लिए खुला है।',
    },
  },
  {
    id: 'pharmacy-counter',
    icon: 'flask',
    span: 'normal',
    image: null,
    title: { en: 'Medicine counter', hi: 'औषधि वितरण' },
    caption: {
      en: 'Prescriptions are dispensed and explained here before you leave.',
      hi: 'जाने से पूर्व यहीं औषधियाँ दी जाती हैं और उनका प्रयोग समझाया जाता है।',
    },
  },
];
