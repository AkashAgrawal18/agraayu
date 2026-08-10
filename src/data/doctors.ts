import type { Localized } from '../i18n/utils';

export interface Doctor {
  slug: string;
  /** Initials shown in the portrait placeholder until you add a real photo. */
  initials: string;
  name: Localized;
  role: Localized;
  qualifications: Localized;
  registration: string;
  experienceYears: number;
  specialities: Localized<string[]>;
  languages: Localized<string[]>;
  availability: Localized;
  bio: Localized<string[]>;
  /** A line the doctor is known for, shown on the card. */
  quote: Localized;
}

export const doctors: Doctor[] = [
  {
    slug: 'dr-meera-joshi',
    initials: 'MJ',
    name: { en: 'Dr. Meera Joshi', hi: 'डॉ. मीरा जोशी' },
    role: { en: 'Founder & Chief Physician', hi: 'संस्थापक एवं मुख्य चिकित्सक' },
    qualifications: { en: 'BAMS, MD (Panchakarma)', hi: 'बीएएमएस, एमडी (पंचकर्म)' },
    registration: 'UP-AY-2004-11827',
    experienceYears: 21,
    specialities: {
      en: ['Panchakarma', 'Chronic skin disorders', 'Autoimmune conditions', 'Women’s health'],
      hi: ['पंचकर्म', 'पुराने त्वचा रोग', 'स्वप्रतिरक्षित विकार', 'स्त्री रोग'],
    },
    languages: { en: ['Hindi', 'English', 'Marathi'], hi: ['हिन्दी', 'अंग्रेज़ी', 'मराठी'] },
    availability: {
      en: 'Mon–Fri, 10 am – 2 pm · Sat by appointment',
      hi: 'सोम–शुक्र, प्रातः 10 – दोपहर 2 · शनिवार अपॉइंटमेंट पर',
    },
    bio: {
      en: [
        'Dr. Meera Joshi trained at Tilak Ayurved Mahavidyalaya, Pune, and completed her MD in Panchakarma before spending four years at a residential Panchakarma hospital in Kerala — the experience that shaped how therapy is practised at Agraayu today.',
        'She founded the clinic in 2009 with a single consulting room. Her work focuses on chronic conditions where conventional treatment has stalled: psoriasis, rheumatoid arthritis, and long-standing digestive disorders. She is unusually strict about not prescribing before a full assessment, and equally strict about telling patients when Ayurveda is not the right answer.',
      ],
      hi: [
        'डॉ. मीरा जोशी ने तिलक आयुर्वेद महाविद्यालय, पुणे से शिक्षा प्राप्त की और पंचकर्म में एमडी करने के पश्चात चार वर्ष केरल के एक आवासीय पंचकर्म चिकित्सालय में कार्य किया — यही अनुभव आज अग्रायु की चिकित्सा पद्धति का आधार है।',
        'उन्होंने 2009 में एक ही परामर्श कक्ष से इस क्लिनिक की स्थापना की। उनका कार्य उन पुराने रोगों पर केंद्रित है जहाँ प्रचलित चिकित्सा रुक जाती है: सोरायसिस, आमवात एवं दीर्घकालीन पाचन विकार। वे पूर्ण जाँच से पूर्व औषधि न देने के विषय में अत्यंत कठोर हैं, और यह बताने में भी उतनी ही स्पष्ट कि कब आयुर्वेद उचित उत्तर नहीं है।',
      ],
    },
    quote: {
      en: 'If I cannot explain to you why you are unwell, I have not finished examining you.',
      hi: 'यदि मैं आपको यह न समझा सकूँ कि आप अस्वस्थ क्यों हैं, तो मेरी जाँच अभी अधूरी है।',
    },
  },
  {
    slug: 'dr-anil-raghav',
    initials: 'AR',
    name: { en: 'Dr. Anil Raghav', hi: 'डॉ. अनिल राघव' },
    role: { en: 'Senior Physician — Kayachikitsa', hi: 'वरिष्ठ चिकित्सक — कायचिकित्सा' },
    qualifications: { en: 'BAMS, MD (Kayachikitsa)', hi: 'बीएएमएस, एमडी (कायचिकित्सा)' },
    registration: 'UP-AY-2010-20514',
    experienceYears: 14,
    specialities: {
      en: ['Joint and spine disorders', 'Diabetes and metabolic care', 'Respiratory conditions', 'Geriatric care'],
      hi: ['संधि एवं मेरुदंड विकार', 'मधुमेह एवं चयापचय', 'श्वसन रोग', 'वृद्धावस्था चिकित्सा'],
    },
    languages: { en: ['Hindi', 'English', 'Braj'], hi: ['हिन्दी', 'अंग्रेज़ी', 'ब्रज'] },
    availability: {
      en: 'Mon–Sat, 3 pm – 7 pm',
      hi: 'सोम–शनि, अपराह्न 3 – सायं 7',
    },
    bio: {
      en: [
        'Dr. Anil Raghav handles the clinic’s musculoskeletal and metabolic caseload. He came to Agraayu in 2013 after seven years in government Ayurvedic service, where he ran a district-level joint disorders clinic and saw a volume of cases few private practitioners encounter.',
        'He is the doctor most patients meet for Kati Basti and Basti courses, and he takes a particular interest in reducing long-term painkiller use in older patients. He co-ordinates the clinic’s diabetes programme with a visiting dietitian.',
      ],
      hi: [
        'डॉ. अनिल राघव क्लिनिक के संधि एवं चयापचय संबंधी रोगियों को देखते हैं। सरकारी आयुर्वेदिक सेवा में सात वर्ष कार्य करने के पश्चात, जहाँ उन्होंने ज़िला स्तरीय संधि रोग क्लिनिक संचालित किया, वे 2013 में अग्रायु से जुड़े।',
        'कटि बस्ति एवं बस्ति क्रम के लिए अधिकांश रोगी इन्हीं से मिलते हैं। वृद्ध रोगियों में दीर्घकालीन दर्द निवारक दवाओं की मात्रा घटाने में उनकी विशेष रुचि है। वे एक आगंतुक आहार विशेषज्ञ के साथ क्लिनिक का मधुमेह कार्यक्रम संचालित करते हैं।',
      ],
    },
    quote: {
      en: 'A joint that has hurt for ten years will not settle in ten days. Let us be honest about that from the start.',
      hi: 'जो संधि दस वर्ष से दुःख रही है, वह दस दिन में शांत नहीं होगी। आरंभ से ही यह स्पष्ट रहना चाहिए।',
    },
  },
  {
    slug: 'dr-sneha-varma',
    initials: 'SV',
    name: { en: 'Dr. Sneha Varma', hi: 'डॉ. स्नेहा वर्मा' },
    role: { en: 'Physician — Prasuti Tantra & Diet', hi: 'चिकित्सक — प्रसूति तंत्र एवं आहार' },
    qualifications: { en: 'BAMS, MS (Prasuti Tantra evam Stri Roga)', hi: 'बीएएमएस, एमएस (प्रसूति तंत्र एवं स्त्री रोग)' },
    registration: 'UP-AY-2016-31946',
    experienceYears: 9,
    specialities: {
      en: ['PCOS and menstrual disorders', 'Prenatal and postnatal care', 'Fertility support', 'Ayurvedic nutrition'],
      hi: ['पीसीओएस एवं मासिक धर्म विकार', 'गर्भावस्था एवं प्रसवोत्तर देखभाल', 'प्रजनन सहायता', 'आयुर्वेदिक पोषण'],
    },
    languages: { en: ['Hindi', 'English'], hi: ['हिन्दी', 'अंग्रेज़ी'] },
    availability: {
      en: 'Tue–Sat, 11 am – 5 pm',
      hi: 'मंगल–शनि, प्रातः 11 – सायं 5',
    },
    bio: {
      en: [
        'Dr. Sneha Varma leads women’s health at the clinic, with a caseload weighted towards PCOS, irregular cycles and fertility support. She also writes the clinic’s dietary protocols — the reason patients here receive food advice specific to their region and season rather than a photocopied chart.',
        'She runs the Garbha Sanskar programme for expecting mothers and holds a monthly open session on Ayurvedic nutrition, which is free to attend and open to non-patients.',
      ],
      hi: [
        'डॉ. स्नेहा वर्मा क्लिनिक में स्त्री स्वास्थ्य विभाग का नेतृत्व करती हैं, जिसमें पीसीओएस, अनियमित मासिक चक्र एवं प्रजनन सहायता प्रमुख हैं। वे क्लिनिक के आहार निर्देश भी तैयार करती हैं — यही कारण है कि यहाँ रोगियों को छपा हुआ चार्ट नहीं, बल्कि उनके क्षेत्र एवं ऋतु के अनुसार आहार सलाह मिलती है।',
        'वे गर्भवती माताओं हेतु गर्भ संस्कार कार्यक्रम संचालित करती हैं तथा प्रतिमाह आयुर्वेदिक पोषण पर एक खुला सत्र लेती हैं, जो निःशुल्क है और सभी के लिए खुला है।',
      ],
    },
    quote: {
      en: 'Most cycles correct themselves once digestion and sleep are fixed. We start there.',
      hi: 'पाचन और नींद ठीक होते ही अधिकांश मासिक चक्र स्वयं संतुलित हो जाते हैं। हम वहीं से आरंभ करते हैं।',
    },
  },
];

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}
