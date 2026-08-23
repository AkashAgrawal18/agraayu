import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/utils';

import drHimanshu from '../assets/doctors/dr-himanshu.jpg';
import drAwdhesh from '../assets/doctors/dr-awdhesh.jpg';
import drSwati from '../assets/doctors/dr-swati.jpg';
import drSanjay from '../assets/doctors/dr-sanjay.jpeg';

export interface Doctor {
  slug: string;
  /** Fallback shown only if `photo` is not set. */
  initials: string;
  /** Portrait. Imported from src/assets so Astro optimises it. */
  photo?: ImageMetadata;
  name: Localized;
  role: Localized;
  qualifications: Localized;
  /** Omit when the number is not to hand. */
  registration?: string;
  /** Omit when unknown rather than guessing. */
  experienceYears?: number;
  specialities: Localized<string[]>;
  languages: Localized<string[]>;
  availability: Localized;
  bio: Localized<string[]>;
  /** A line the doctor is known for. Omit rather than inventing one. */
  quote?: Localized;
}

export const doctors: Doctor[] = [
  {
    slug: 'dr-himanshu-agrawal',
    initials: 'HA',
    photo: drHimanshu,
    name: { en: 'Dr. HIMANSHU AGRAWAL', hi: 'डॉ. हिमांशु अग्रवाल' },
    role: { en: 'Founder & Chief Physician', hi: 'संस्थापक एवं मुख्य चिकित्सक' },
    qualifications: { en: 'BAMS, ACCP (Panchakarma)', hi: 'बीएएमएस, एसीसीपी (पंचकर्म)' },
    registration: 'CG-AY-2023-05542',
    experienceYears: 2,
    specialities: {
      en: [
        'Panchakarma',
        'Joint and spine disorders',
        'Autoimmune conditions',
        'gastric disorders',
        'chronic diseases',
      ],
      hi: ['पंचकर्म', 'पुराने जोड़ों के रोग', 'स्वप्रतिरक्षित विकार', 'पाचन संबंधी रोग', 'मनो रोग'],
    },
    languages: { en: ['Hindi', 'English'], hi: ['हिन्दी', 'अंग्रेज़ी'] },
    availability: {
      en: 'Mon–Sat, 9 am – 5 pm',
      hi: 'सोम–शनि, प्रातः 9 – शाम 5',
    },
    bio: {
      en: [
        'Dr. Himanshu Agrawal completed his BAMS from Bharti Ayurvedic Medical College, Durg. With a strong desire to learn authentic, classical Panchkarma, he went to Nagpur for advanced clinical training under Dr. Dhanraj Gahukar Sir, a renowned practitioner with 40+ years of clinical Panchkarma experience.',
        'After training and practicing at his hospital for nearly a year, Dr. Himanshu witnessed remarkable results of authentic Ayurvedic treatment.',
        'Inspired by this experience, he returned to his native Raipur and founded AGRAAYU Holistic Ayurveda & Panchkarma Centre with a vision to bring authentic, classical Ayurveda and Panchkarma to people.',
      ],
      hi: [
        'डॉ. हिमांशु अग्रवाल ने दुर्ग के भारती आयुर्वेदिक मेडिकल कॉलेज से BAMS की पढ़ाई पूरी की। असली और पारंपरिक पंचकर्म सीखने की गहरी इच्छा के साथ, वे नागपुर गए और डॉ. धनराज गहुकर सर से एडवांस्ड क्लिनिकल ट्रेनिंग ली। डॉ. गहुकर पंचकर्म के क्षेत्र में 40 से ज़्यादा सालों का अनुभव रखने वाले जाने-माने डॉक्टर हैं।',
        'लगभग एक साल तक उनके अस्पताल में ट्रेनिंग और प्रैक्टिस करने के बाद, डॉ. हिमांशु ने असली आयुर्वेदिक इलाज के शानदार नतीजे देखे।',
        'इस अनुभव से प्रेरित होकर, वे अपने शहर रायपुर लौट आए और लोगों तक असली, पारंपरिक आयुर्वेद और पंचकर्म पहुँचाने के मकसद से ‘AGRAAYU आयुर्वेदिक पंचकर्म सेंटर’ की शुरुआत की।',
      ],
    },
    quote: {
      en: 'A joint that has hurt for ten years will not settle in ten days. Let us be honest about that from the start.',
      hi: 'जो संधि दस वर्ष से दुःख रही है, वह दस दिन में शांत नहीं होगी। आरंभ से ही यह स्पष्ट रहना चाहिए।',
    },
  },
  {
    slug: 'dr-awdhesh-prasad',
    initials: 'AP',
    photo: drAwdhesh,
    name: { en: 'Dr. Awdhesh Prasad', hi: 'डॉ. अवधेश प्रसाद' },
    role: { en: 'Senior Physician — Kayachikitsa', hi: 'वरिष्ठ चिकित्सक — कायचिकित्सा' },
    qualifications: { en: 'BAMS, MD (Dravyaguna)', hi: 'बीएएमएस, एमडी (द्रव्यगुण)' },
    registration: 'CG-AY-2018-04306',
    experienceYears: 7,
    specialities: {
      en: ['Infertility', 'Diabetes and metabolic care', 'Respiratory conditions', 'Geriatric care'],
      hi: ['बांझपन', 'मधुमेह एवं चयापचय', 'श्वसन रोग', 'वृद्धावस्था चिकित्सा'],
    },
    languages: { en: ['Hindi', 'English'], hi: ['हिन्दी', 'अंग्रेज़ी'] },
    availability: {
      en: 'Tue–Fri, 6 pm – 9 pm',
      hi: 'मंगलवार–शुक्रवार, शाम 6 बजे – रात 9 बजे',
    },
    bio: {
      en: [
        'Dr. Awdhesh Prasad brings 7+ years of Ayurvedic clinical experience to AGRAAYU. He manages a wide range of cases, with a special focus on metabolic disorders, Vaman Karma, and Shodhan therapy for long-standing health imbalances.',
        'He also coordinates AGRAAYU’s Ayurvedic diabetes care programme, combining classical Ayurvedic principles with personalized treatment.',
      ],
      hi: [
        'डॉ. अवधेश प्रसाद AGRAAYU में 7 साल से ज़्यादा का आयुर्वेदिक क्लिनिकल अनुभव लेकर आए हैं। वे कई तरह के मामलों को संभालते हैं, और मेटाबोलिक विकारों, वमन कर्म, और लंबे समय से चली आ रही स्वास्थ्य संबंधी समस्याओं के लिए शोधन थेरेपी पर खास ध्यान देते हैं।',
        'वे AGRAAYU के आयुर्वेदिक डायबिटीज़ केयर प्रोग्राम का भी संचालन करते हैं, जिसमें पारंपरिक आयुर्वेदिक सिद्धांतों को हर मरीज़ की ज़रूरतों के हिसाब से इलाज के साथ जोड़ा जाता है।',
      ],
    },
    quote: {
      en: 'If I cannot explain to you why you are unwell, I have not finished examining you.',
      hi: 'यदि मैं आपको यह न समझा सकूँ कि आप अस्वस्थ क्यों हैं, तो मेरी जाँच अभी अधूरी है।',
    },
  },
  {
    slug: 'dr-swati-chandrakar',
    initials: 'SC',
    photo: drSwati,
    name: { en: 'Dr. Swati Chandrakar', hi: 'डॉ. स्वाति चंद्राकर' },
    role: { en: 'Physician — Prasuti Tantra & Diet', hi: 'चिकित्सक — प्रसूति तंत्र एवं आहार' },
    qualifications: { en: 'BAMS, CCP (DHULE, KOPARGAON)', hi: 'बीएएमएस, सीसीपी (धुले, कोपरगांव)' },
    registration: 'CG-AY-2024-05783',
    experienceYears: 2,
    specialities: {
      en: [
        'PCOS and menstrual disorders',
        'Prenatal and postnatal care',
        'Fertility support',
        'Ayurvedic nutrition',
      ],
      hi: [
        'पीसीओएस एवं मासिक धर्म विकार',
        'गर्भावस्था एवं प्रसवोत्तर देखभाल',
        'प्रजनन सहायता',
        'आयुर्वेदिक पोषण',
      ],
    },
    languages: { en: ['Hindi', 'English'], hi: ['हिन्दी', 'अंग्रेज़ी'] },
    availability: {
      en: 'Mon–Sat, 6 pm – 9 pm',
      hi: 'सोम से शनि, शाम 6 बजे से रात 9 बजे तक',
    },
    bio: {
      en: [
        'Vd. Swati Chandrakar is an Ayurvedic physician with 2+ years of clinical experience, specializing in Panchkarma, infertility, gyeanec and chronic disease management.',
        'She has gained hands-on experience across reputed Ayurvedic Panchkarma centres, working with 500+ patients and developing expertise in conditions such as Skin disorders, varicose veins, PCOD, uterine fibroids, and other chronic disorders.',
        'At AGRAAYU, she focuses on personalized Ayurvedic care, Shodhan-based treatment, Prakriti assessment, and appropriate diet planning, with a strong emphasis on long-term patient recovery and wellness.',
      ],
      hi: [
        'डॉ. स्वाति चंद्राकर एक आयुर्वेदिक डॉक्टर हैं, जिन्हें 2 साल से ज़्यादा का क्लिनिकल अनुभव है। उन्हें पंचकर्म, इनफर्टिलिटी (बांझपन), गायनेकोलॉजी (महिलाओं से जुड़ी बीमारियों) और पुरानी बीमारियों के इलाज में महारत हासिल है।',
        'उन्होंने जाने-माने आयुर्वेदिक पंचकर्म सेंटर्स में 500 से ज़्यादा मरीज़ों का इलाज करते हुए व्यावहारिक अनुभव हासिल किया है। उन्हें स्किन की समस्याओं, वैरिकोज़ वेन्स, PCOD, यूटेरिन फाइब्रॉएड और दूसरी पुरानी बीमारियों के इलाज में विशेषज्ञता हासिल है।',
        'AGRAAYU में, वह हर मरीज़ की ज़रूरतों के हिसाब से आयुर्वेदिक देखभाल, शोधन-आधारित इलाज, प्रकृति का आकलन और सही डाइट प्लानिंग पर ध्यान देती हैं। साथ ही, वह मरीज़ के लंबे समय तक ठीक रहने और सेहतमंद जीवन जीने पर भी खास ज़ोर देती हैं।',
      ],
    },
    quote: {
      en: 'Most cycles correct themselves once digestion and sleep are fixed. We start there.',
      hi: 'पाचन और नींद ठीक होते ही अधिकांश मासिक चक्र स्वयं संतुलित हो जाते हैं। हम वहीं से आरंभ करते हैं।',
    },
  },
  {
    slug: 'dr-sanjay-verma',
    initials: 'SV',
    photo: drSanjay,
    name: { en: 'Dr. Sanjay Verma', hi: 'डॉ. संजय वर्मा' },
    role: {
      en: 'Ayurvedic Pediatrician',
      hi: 'आयुर्वेदिक बाल रोग चिकित्सक',
    },
    qualifications: {
      en: 'MD (Ayurveda) – Kaumarbhritya',
      hi: 'एमडी (आयुर्वेद) – कौमारभृत्य',
    },
    specialities: {
      en: [
        'Paediatrics',
        'Autism spectrum support',
        'Bala Panchakarma',
        'Child nutrition and daily routine',
        'Parent counselling',
      ],
      hi: [
        'बाल रोग',
        'ऑटिज़्म सहयोग',
        'बाल पंचकर्म',
        'बाल आहार एवं दिनचर्या',
        'माता-पिता काउंसलिंग',
      ],
    },
    languages: { en: ['Hindi', 'English'], hi: ['हिन्दी', 'अंग्रेज़ी'] },
    availability: {
      en: 'Sunday, 11 am – 5 pm',
      hi: 'रविवार, प्रातः 11 – सायं 5',
    },
    bio: {
      en: [
        'Dr. Sanjay Verma is an Ayurvedic Pediatrician with postgraduate specialization in Kaumarbhritya (Ayurvedic Pediatrics) from Government Ayurved College, Raipur, Chhattisgarh.',
        'His approach to child healthcare goes beyond treating an illness. He focuses on the child’s overall growth, development, nutrition, digestion, sleep, behavior, lifestyle and well-being.',
      ],
      hi: [
        'डॉ. संजय वर्मा आयुर्वेदिक बाल रोग चिकित्सक हैं, जिन्होंने शासकीय आयुर्वेद महाविद्यालय, रायपुर, छत्तीसगढ़ से कौमारभृत्य (आयुर्वेदिक बाल रोग) में स्नातकोत्तर विशेषज्ञता प्राप्त की है।',
        'बाल स्वास्थ्य के प्रति उनका दृष्टिकोण केवल रोग के उपचार तक सीमित नहीं है। वे बच्चे के समग्र विकास, वृद्धि, पोषण, पाचन, नींद, व्यवहार, जीवनशैली एवं समग्र कल्याण पर ध्यान केंद्रित करते हैं।',
      ],
    },
    quote: {
      en: 'Dedicated to your child’s health, development and happiness.',
      hi: 'आपके बच्चे के स्वास्थ्य, विकास एवं प्रसन्नता के प्रति समर्पित।',
    },
  },
];

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}
