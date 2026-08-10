import type { Localized } from '../i18n/utils';
import type { IconName } from '../lib/icons';

/** Headline numbers on the homepage. */
export const stats: { value: string; labelKey: 'home.stats.years' | 'home.stats.patients' | 'home.stats.therapies' | 'home.stats.rating' }[] = [
  { value: '16+', labelKey: 'home.stats.years' },
  { value: '12,000+', labelKey: 'home.stats.patients' },
  { value: '20+', labelKey: 'home.stats.therapies' },
  { value: '4.8/5', labelKey: 'home.stats.rating' },
];

export const story: Localized<string[]> = {
  en: [
    'Agraayu began in 2009 in two rented rooms above a stationery shop in Civil Lines. There was one consulting table, a second-hand steam cabinet, and Dr. Meera Joshi seeing eleven patients in the first month.',
    'What the clinic had instead of scale was time. Consultations ran an hour because that is how long a proper Prakriti assessment takes, and word travelled through exactly the channel that matters in a city like Agra — one patient telling another that somebody had finally listened.',
    'Sixteen years later there are three doctors, six trained therapists, four therapy suites and an in-house dispensary where our own oils and formulations are prepared. The consulting room is bigger. The hour has not changed.',
  ],
  hi: [
    'अग्रायु का आरंभ 2009 में सिविल लाइंस की एक स्टेशनरी दुकान के ऊपर दो किराए के कमरों से हुआ। एक परामर्श मेज़, एक पुराना स्वेदन यंत्र, और पहले महीने में ग्यारह रोगियों को देखतीं डॉ. मीरा जोशी।',
    'क्लिनिक के पास आकार नहीं था, समय था। परामर्श एक घंटे चलता था क्योंकि उचित प्रकृति परीक्षण में उतना समय लगता ही है, और बात उसी माध्यम से फैली जो आगरा जैसे नगर में सबसे महत्वपूर्ण है — एक रोगी का दूसरे को यह बताना कि आख़िरकार किसी ने पूरी बात सुनी।',
    'सोलह वर्ष बाद यहाँ तीन चिकित्सक, छह प्रशिक्षित थेरेपिस्ट, चार चिकित्सा कक्ष तथा एक स्वयं की औषधशाला है जहाँ हमारे अपने तेल एवं योग तैयार होते हैं। परामर्श कक्ष बड़ा हो गया है। वह एक घंटा नहीं बदला।',
  ],
};

export const philosophy: { icon: IconName; title: Localized; body: Localized }[] = [
  {
    icon: 'stethoscope',
    title: { en: 'Diagnosis first, always', hi: 'सदैव पहले निदान' },
    body: {
      en: 'No medicine is prescribed and no therapy is booked before a full constitutional assessment. If that means turning away a same-day therapy request, we turn it away.',
      hi: 'पूर्ण प्रकृति परीक्षण से पूर्व न कोई औषधि दी जाती है, न कोई चिकित्सा बुक होती है। यदि इसके लिए उसी दिन की चिकित्सा का अनुरोध अस्वीकार करना पड़े, तो हम करते हैं।',
    },
  },
  {
    icon: 'leaf',
    title: { en: 'Classical, not commercial', hi: 'शास्त्रीय, व्यावसायिक नहीं' },
    body: {
      en: 'Our formulations follow the classical texts rather than market trends. We do not stock proprietary products with unverifiable ingredient lists.',
      hi: 'हमारे योग बाज़ार की प्रवृत्तियों का नहीं, शास्त्रों का अनुसरण करते हैं। हम ऐसे स्वामित्व वाले उत्पाद नहीं रखते जिनकी सामग्री सूची सत्यापित न हो।',
    },
  },
  {
    icon: 'balance',
    title: { en: 'Honest about limits', hi: 'सीमाओं पर स्पष्टता' },
    body: {
      en: 'Ayurveda is not the right answer to everything. When a case needs a surgeon, a cardiologist or an antibiotic, we say so and refer, without attempting treatment first.',
      hi: 'आयुर्वेद हर प्रश्न का उत्तर नहीं है। जब किसी रोगी को शल्य चिकित्सक, हृदय रोग विशेषज्ञ अथवा एंटीबायोटिक की आवश्यकता हो, तो हम पहले उपचार का प्रयास किए बिना यह स्पष्ट कहकर भेजते हैं।',
    },
  },
  {
    icon: 'hands',
    title: { en: 'Advice you can follow', hi: 'ऐसी सलाह जो निभाई जा सके' },
    body: {
      en: 'A diet plan that ignores your working hours and your kitchen will be abandoned in a week. We write for the life you actually live.',
      hi: 'जो आहार योजना आपके कार्य समय और आपकी रसोई को अनदेखा करे, वह एक सप्ताह में छूट जाती है। हम आपके वास्तविक जीवन के अनुसार लिखते हैं।',
    },
  },
];

export const facilityFeatures: { icon: IconName; title: Localized; body: Localized }[] = [
  {
    icon: 'droni',
    title: { en: 'Four therapy suites', hi: 'चार चिकित्सा कक्ष' },
    body: {
      en: 'Private single-occupancy rooms, each with a traditional wooden Droni table and its own changing area.',
      hi: 'निजी एकल कक्ष, प्रत्येक में पारंपरिक काष्ठ द्रोणी एवं अलग वस्त्र परिवर्तन स्थान।',
    },
  },
  {
    icon: 'steam',
    title: { en: 'Herbal steam chamber', hi: 'औषधीय स्वेदन कक्ष' },
    body: {
      en: 'A traditional Swedana chamber where the steam is generated from a fresh herbal decoction, not plain water.',
      hi: 'पारंपरिक स्वेदन कक्ष, जहाँ भाप साधारण जल से नहीं, ताज़ा औषधीय क्वाथ से बनती है।',
    },
  },
  {
    icon: 'drop',
    title: { en: 'Dedicated Shirodhara room', hi: 'समर्पित शिरोधारा कक्ष' },
    body: {
      en: 'Sound-insulated and dimly lit, with a temperature-controlled oil circulation system for an unbroken stream.',
      hi: 'ध्वनिरोधी एवं मंद प्रकाश युक्त, अविरल धारा हेतु तापमान नियंत्रित तेल संचरण प्रणाली के साथ।',
    },
  },
  {
    icon: 'mortar',
    title: { en: 'In-house dispensary', hi: 'स्वयं की औषधशाला' },
    body: {
      en: 'Oils, ghritas and churnas prepared on site to classical specifications, with heavy-metal test reports for every batch.',
      hi: 'तेल, घृत एवं चूर्ण यहीं शास्त्रीय विधि से बनते हैं, प्रत्येक बैच की भारी धातु जाँच रिपोर्ट सहित।',
    },
  },
  {
    icon: 'leaf',
    title: { en: 'Medicinal herb garden', hi: 'औषधीय उद्यान' },
    body: {
      en: 'A courtyard garden of tulsi, ashwagandha, brahmi and giloy, used for teaching and for fresh preparations.',
      hi: 'तुलसी, अश्वगंधा, ब्राह्मी एवं गिलोय का आँगन उद्यान, शिक्षण तथा ताज़ी औषधि निर्माण हेतु।',
    },
  },
  {
    icon: 'sun',
    title: { en: 'Yoga and consultation hall', hi: 'योग एवं परामर्श कक्ष' },
    body: {
      en: 'Used for the monthly open nutrition session and for teaching patients the specific asanas in their plan.',
      hi: 'मासिक निःशुल्क पोषण सत्र तथा रोगियों को उनकी योजना के विशिष्ट आसन सिखाने हेतु।',
    },
  },
];

export const timeline: { year: string; title: Localized; body: Localized }[] = [
  {
    year: '2009',
    title: { en: 'The clinic opens', hi: 'क्लिनिक का आरंभ' },
    body: {
      en: 'Dr. Meera Joshi begins practice in two rented rooms in Civil Lines with a single consulting table.',
      hi: 'डॉ. मीरा जोशी सिविल लाइंस के दो किराए के कमरों में एक परामर्श मेज़ के साथ चिकित्सा आरंभ करती हैं।',
    },
  },
  {
    year: '2013',
    title: { en: 'Panchakarma unit added', hi: 'पंचकर्म इकाई की स्थापना' },
    body: {
      en: 'Two therapy suites and a steam chamber are built, and Dr. Anil Raghav joins from government service.',
      hi: 'दो चिकित्सा कक्ष एवं स्वेदन कक्ष बनते हैं, और डॉ. अनिल राघव सरकारी सेवा से जुड़ते हैं।',
    },
  },
  {
    year: '2016',
    title: { en: 'In-house dispensary', hi: 'स्वयं की औषधशाला' },
    body: {
      en: 'The clinic begins preparing its own oils and formulations rather than buying commercial products.',
      hi: 'क्लिनिक व्यावसायिक उत्पाद खरीदने के स्थान पर अपने तेल एवं योग स्वयं बनाना आरंभ करता है।',
    },
  },
  {
    year: '2019',
    title: { en: 'Move to the current premises', hi: 'वर्तमान भवन में स्थानांतरण' },
    body: {
      en: 'A purpose-designed building on Tulsi Marg with four therapy suites, a herb garden and a teaching hall.',
      hi: 'तुलसी मार्ग पर विशेष रूप से बना भवन — चार चिकित्सा कक्ष, औषधीय उद्यान एवं शिक्षण कक्ष सहित।',
    },
  },
  {
    year: '2021',
    title: { en: 'Women’s health department', hi: 'स्त्री स्वास्थ्य विभाग' },
    body: {
      en: 'Dr. Sneha Varma joins and establishes the PCOS, fertility and Garbha Sanskar programmes.',
      hi: 'डॉ. स्नेहा वर्मा जुड़ती हैं और पीसीओएस, प्रजनन तथा गर्भ संस्कार कार्यक्रम स्थापित करती हैं।',
    },
  },
  {
    year: '2024',
    title: { en: '12,000 patients', hi: '12,000 रोगी' },
    body: {
      en: 'The clinic crosses twelve thousand registered patients, with consultations still running a full hour.',
      hi: 'क्लिनिक बारह हज़ार पंजीकृत रोगियों को पार करता है, और परामर्श आज भी पूरे एक घंटे का है।',
    },
  },
];

export const values: { title: Localized; body: Localized }[] = [
  {
    title: { en: 'No treatment without consultation', hi: 'बिना परामर्श कोई उपचार नहीं' },
    body: {
      en: 'Therapies are medical procedures. They are prescribed, not purchased.',
      hi: 'चिकित्साएँ वैद्यकीय क्रियाएँ हैं। वे निर्धारित होती हैं, खरीदी नहीं जातीं।',
    },
  },
  {
    title: { en: 'A qualified doctor, every visit', hi: 'हर भेंट पर योग्य चिकित्सक' },
    body: {
      en: 'You will never be assessed by an assistant or a receptionist, on any visit.',
      hi: 'किसी भी भेंट पर आपकी जाँच कोई सहायक अथवा कार्यालय कर्मी नहीं करेगा।',
    },
  },
  {
    title: { en: 'Tested medicines', hi: 'जाँची हुई औषधियाँ' },
    body: {
      en: 'Every batch from our dispensary carries a heavy-metal test report you may ask to see.',
      hi: 'हमारी औषधशाला के प्रत्येक बैच के साथ भारी धातु जाँच रिपोर्ट होती है, जिसे आप देख सकते हैं।',
    },
  },
  {
    title: { en: 'Clear pricing', hi: 'स्पष्ट मूल्य' },
    body: {
      en: 'You are told the full cost of a course before it begins. Nothing is added midway.',
      hi: 'क्रम आरंभ होने से पूर्व आपको उसका पूरा व्यय बता दिया जाता है। बीच में कुछ नहीं जोड़ा जाता।',
    },
  },
  {
    title: { en: 'Same-gender therapists', hi: 'समान लिंग चिकित्सक' },
    body: {
      en: 'Without exception, in private single-occupancy rooms.',
      hi: 'बिना किसी अपवाद, निजी एकल कक्षों में।',
    },
  },
  {
    title: { en: 'Referral when needed', hi: 'आवश्यकता पर संदर्भण' },
    body: {
      en: 'If your condition needs modern medicine or surgery, we say so at the first visit.',
      hi: 'यदि आपके रोग में आधुनिक चिकित्सा अथवा शल्यक्रिया आवश्यक है, तो हम पहली भेंट में ही बता देते हैं।',
    },
  },
];

export const credentials: Localized<string[]> = {
  en: [
    'Registered with the Board of Indian Medicine, Uttar Pradesh',
    'Recognised AYUSH treatment centre',
    'Member, All India Ayurvedic Congress',
    'Dispensary compliant with GMP standards for Ayurvedic preparations',
  ],
  hi: [
    'भारतीय चिकित्सा परिषद, उत्तर प्रदेश में पंजीकृत',
    'मान्यता प्राप्त आयुष चिकित्सा केंद्र',
    'सदस्य, अखिल भारतीय आयुर्वेद महासम्मेलन',
    'औषधशाला आयुर्वेदिक निर्माण हेतु जीएमपी मानकों के अनुरूप',
  ],
};

/** What to bring to a first appointment — used on the appointment page. */
export const whatToBring: Localized<string[]> = {
  en: [
    'Blood reports, scans or discharge summaries from the last year',
    'A written list of all medicines and supplements, with doses',
    'A note of when the problem began and what makes it better or worse',
    'Loose, comfortable clothing if a therapy session is scheduled',
  ],
  hi: [
    'पिछले एक वर्ष की रक्त जाँच, स्कैन अथवा डिस्चार्ज रिपोर्ट',
    'मात्रा सहित सभी औषधियों एवं सप्लीमेंट की लिखित सूची',
    'यह विवरण कि समस्या कब आरंभ हुई और किससे घटती-बढ़ती है',
    'यदि चिकित्सा सत्र निर्धारित है तो ढीले, सुविधाजनक वस्त्र',
  ],
};

/** Directions, shown on the contact page. */
export const gettingHere: Localized<string[]> = {
  en: [
    'Ten minutes by auto from Agra Fort railway station.',
    'Five minutes’ walk from the Sanjay Place crossing bus stop.',
    'Free parking for cars and two-wheelers at the rear of the building.',
    'Ground-floor consultation room and a ramp at the side entrance for wheelchair access.',
  ],
  hi: [
    'आगरा फ़ोर्ट रेलवे स्टेशन से ऑटो द्वारा दस मिनट।',
    'संजय प्लेस चौराहा बस स्टॉप से पाँच मिनट पैदल।',
    'भवन के पीछे कार एवं दोपहिया हेतु निःशुल्क पार्किंग।',
    'भूतल पर परामर्श कक्ष तथा व्हीलचेयर हेतु बग़ल के द्वार पर रैंप।',
  ],
};
