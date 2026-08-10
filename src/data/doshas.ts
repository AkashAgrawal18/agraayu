import type { Localized } from '../i18n/utils';
import type { IconName } from '../lib/icons';

export interface Dosha {
  id: 'vata' | 'pitta' | 'kapha';
  icon: IconName;
  /** Tailwind token pair used to tint the card. */
  tint: 'brand' | 'terracotta' | 'accent';
  name: Localized;
  elements: Localized;
  summary: Localized;
  balanced: Localized<string[]>;
  aggravated: Localized<string[]>;
}

export const doshas: Dosha[] = [
  {
    id: 'vata',
    icon: 'wind',
    tint: 'brand',
    name: { en: 'Vata', hi: 'वात' },
    elements: { en: 'Air & Ether', hi: 'वायु एवं आकाश' },
    summary: {
      en: 'The principle of movement. Vata governs breathing, circulation, nerve impulses and every elimination the body performs.',
      hi: 'गति का सिद्धांत। वात श्वास, रक्त संचार, स्नायु संवेदन तथा शरीर की प्रत्येक निष्कासन क्रिया को संचालित करता है।',
    },
    balanced: {
      en: ['Quick, creative thinking', 'Easy digestion and regular elimination', 'Light, restful sleep', 'Enthusiasm and adaptability'],
      hi: ['तीव्र, सृजनशील विचार', 'सुगम पाचन एवं नियमित मल प्रवृत्ति', 'हल्की, विश्रामदायक नींद', 'उत्साह एवं अनुकूलनशीलता'],
    },
    aggravated: {
      en: ['Anxiety, restlessness and racing thoughts', 'Constipation, bloating and gas', 'Dry skin and cracking joints', 'Broken sleep and waking at 2–4 am'],
      hi: ['चिंता, बेचैनी एवं दौड़ते विचार', 'कब्ज़, अफ़ारा एवं वायु', 'रूखी त्वचा एवं संधियों में कड़कड़ाहट', 'टूटी हुई नींद, रात 2–4 बजे जागना'],
    },
  },
  {
    id: 'pitta',
    icon: 'flame',
    tint: 'terracotta',
    name: { en: 'Pitta', hi: 'पित्त' },
    elements: { en: 'Fire & Water', hi: 'अग्नि एवं जल' },
    summary: {
      en: 'The principle of transformation. Pitta governs digestion, metabolism, body temperature and the sharpness of the intellect.',
      hi: 'रूपांतरण का सिद्धांत। पित्त पाचन, चयापचय, शरीर के ताप तथा बुद्धि की तीक्ष्णता को संचालित करता है।',
    },
    balanced: {
      en: ['Strong appetite and sharp digestion', 'Clear, decisive thinking', 'Warm skin with a healthy glow', 'Natural leadership and focus'],
      hi: ['तीव्र भूख एवं सशक्त पाचन', 'स्पष्ट, निर्णायक विचार', 'गर्म त्वचा एवं स्वस्थ आभा', 'स्वाभाविक नेतृत्व एवं एकाग्रता'],
    },
    aggravated: {
      en: ['Acidity, heartburn and loose stools', 'Irritability, impatience and anger', 'Skin rashes, acne and inflammation', 'Excess heat and profuse sweating'],
      hi: ['अम्लपित्त, जलन एवं पतले दस्त', 'चिड़चिड़ापन, अधीरता एवं क्रोध', 'त्वचा पर चकत्ते, मुँहासे एवं शोथ', 'अधिक ऊष्मा एवं अत्यधिक स्वेद'],
    },
  },
  {
    id: 'kapha',
    icon: 'mountain',
    tint: 'accent',
    name: { en: 'Kapha', hi: 'कफ' },
    elements: { en: 'Earth & Water', hi: 'पृथ्वी एवं जल' },
    summary: {
      en: 'The principle of structure. Kapha governs stability, lubrication of the joints, immunity and the substance of the tissues.',
      hi: 'संरचना का सिद्धांत। कफ स्थिरता, संधियों की स्निग्धता, रोग प्रतिरोधक क्षमता तथा ऊतकों के सार को संचालित करता है।',
    },
    balanced: {
      en: ['Steady strength and stamina', 'Calm, patient temperament', 'Smooth skin and strong immunity', 'Deep, uninterrupted sleep'],
      hi: ['स्थिर बल एवं सहनशक्ति', 'शांत, धैर्यवान स्वभाव', 'चिकनी त्वचा एवं सशक्त रोग प्रतिरोध', 'गहरी, अखंड नींद'],
    },
    aggravated: {
      en: ['Weight gain and sluggish metabolism', 'Daytime drowsiness and heaviness', 'Congestion, mucus and frequent colds', 'Attachment and resistance to change'],
      hi: ['भार वृद्धि एवं मंद चयापचय', 'दिन में नींद एवं भारीपन', 'कफ संचय, बलगम एवं बार-बार सर्दी', 'आसक्ति एवं परिवर्तन से बचाव'],
    },
  },
];
