import type { Localized } from '../i18n/utils';

export type FaqCategory = 'general' | 'treatment' | 'practical';

export interface Faq {
  id: string;
  category: FaqCategory;
  question: Localized;
  answer: Localized;
}

export const faqs: Faq[] = [
  // ── General ────────────────────────────────────────────────────────────────
  {
    id: 'what-is-ayurveda',
    category: 'general',
    question: {
      en: 'Is Ayurveda suitable for my condition?',
      hi: 'क्या आयुर्वेद मेरी समस्या के लिए उपयुक्त है?',
    },
    answer: {
      en: 'Ayurveda does well with chronic, recurring and constitutional problems — digestive disorders, skin conditions, joint pain, sleep and stress, hormonal imbalance. It is not the right first choice for acute emergencies, fractures, infections needing antibiotics, or conditions requiring surgery. If your case falls into the second group, we will tell you so at the consultation rather than take a booking.',
      hi: 'आयुर्वेद पुराने, बार-बार होने वाले तथा प्रकृति जन्य विकारों में अच्छा कार्य करता है — पाचन विकार, त्वचा रोग, संधि दर्द, नींद एवं तनाव, हार्मोन असंतुलन। तीव्र आपात स्थिति, अस्थि भंग, एंटीबायोटिक की आवश्यकता वाले संक्रमण अथवा शल्यक्रिया योग्य रोगों में यह प्रथम विकल्प नहीं है। यदि आपका रोग दूसरी श्रेणी में आता है तो हम बुकिंग लेने के बजाय परामर्श में ही स्पष्ट बता देंगे।',
    },
  },
  {
    id: 'alongside-allopathy',
    category: 'general',
    question: {
      en: 'Can I continue my allopathic medicines during treatment?',
      hi: 'क्या मैं उपचार के दौरान अपनी एलोपैथिक दवाएँ जारी रख सकता हूँ?',
    },
    answer: {
      en: 'Yes, and you should not stop them on your own. Bring your full prescription list to the consultation so we can space the timings correctly — Ayurvedic medicines are usually given at a gap from allopathic ones. If your reports improve over time, any reduction should be made by the doctor who prescribed them, not by us and not by you.',
      hi: 'हाँ, और उन्हें अपने मन से बंद न करें। परामर्श में अपनी पूरी दवा सूची लाएँ ताकि हम समय का सही अंतर रख सकें — आयुर्वेदिक औषधियाँ प्रायः एलोपैथिक दवाओं से अंतर रखकर दी जाती हैं। यदि समय के साथ आपकी रिपोर्ट सुधरती है तो मात्रा घटाने का निर्णय उन्हीं चिकित्सक का होगा जिन्होंने वह दवा लिखी है — न हमारा, न आपका।',
    },
  },
  {
    id: 'how-long',
    category: 'general',
    question: {
      en: 'How long before I see results?',
      hi: 'परिणाम दिखने में कितना समय लगेगा?',
    },
    answer: {
      en: 'It depends on how long you have had the problem. As a rough guide, acute complaints often respond within one to two weeks; chronic conditions of several years usually need three to six months of consistent treatment. Therapies like Shirodhara and Abhyanga produce a noticeable effect from the first few sessions, but that is symptomatic relief, not a cure. We will give you a realistic timeline at the consultation.',
      hi: 'यह इस पर निर्भर करता है कि समस्या कितनी पुरानी है। मोटे तौर पर, नई शिकायतें प्रायः एक-दो सप्ताह में प्रतिक्रिया देती हैं; कई वर्षों पुराने रोगों में सामान्यतः तीन से छह महीने का नियमित उपचार आवश्यक होता है। शिरोधारा एवं अभ्यंग जैसी चिकित्साओं का प्रभाव पहले कुछ सत्रों से ही अनुभव होता है, किंतु वह लक्षण शमन है, रोग निवारण नहीं। परामर्श में हम आपको वास्तविक समय-सीमा बताएँगे।',
    },
  },
  {
    id: 'side-effects',
    category: 'general',
    question: {
      en: 'Do Ayurvedic medicines have side effects?',
      hi: 'क्या आयुर्वेदिक औषधियों के दुष्प्रभाव होते हैं?',
    },
    answer: {
      en: 'Any substance strong enough to change the body can cause harm if wrongly used. Correctly prescribed Ayurvedic medicine is well tolerated, but self-medication, unregulated products bought online, and certain metal-based preparations taken without supervision are genuinely risky. Our formulations are prepared to classical specifications and batch-tested for heavy metals; the reports are available at the clinic if you would like to see them.',
      hi: 'जो भी पदार्थ शरीर को बदलने में समर्थ है, गलत प्रयोग से हानि कर सकता है। सही ढंग से दी गई आयुर्वेदिक औषधि सुगमता से सहन होती है, किंतु स्वयं औषधि लेना, ऑनलाइन खरीदे अनियंत्रित उत्पाद तथा बिना देखरेख ली गई कुछ धातु आधारित औषधियाँ वास्तव में जोखिमपूर्ण हैं। हमारी औषधियाँ शास्त्रीय विधि से बनती हैं और प्रत्येक बैच की भारी धातु जाँच होती है; आप चाहें तो क्लिनिक में रिपोर्ट देख सकते हैं।',
    },
  },

  // ── Treatment ──────────────────────────────────────────────────────────────
  {
    id: 'panchakarma-necessary',
    category: 'treatment',
    question: {
      en: 'Do I need Panchakarma, or will medicines be enough?',
      hi: 'क्या मुझे पंचकर्म चाहिए, या औषधियाँ पर्याप्त होंगी?',
    },
    answer: {
      en: 'Most patients do not need Panchakarma. It is indicated when toxins have accumulated deep in the tissues and oral medicine alone cannot shift them — typically in long-standing skin, joint and autoimmune conditions. If medicines and dietary correction will do the job, that is what we will prescribe. We do not sell Panchakarma as a wellness package.',
      hi: 'अधिकांश रोगियों को पंचकर्म की आवश्यकता नहीं होती। यह तब दिया जाता है जब विष ऊतकों में गहराई तक जम चुके हों और केवल मुख से ली गई औषधि उन्हें हटा न सके — प्रायः पुराने त्वचा, संधि एवं स्वप्रतिरक्षित रोगों में। यदि औषधि एवं आहार सुधार से कार्य हो जाएगा तो हम वही देंगे। हम पंचकर्म को कल्याण पैकेज के रूप में नहीं बेचते।',
    },
  },
  {
    id: 'therapy-comfort',
    category: 'treatment',
    question: {
      en: 'Are the therapies painful or uncomfortable?',
      hi: 'क्या ये चिकित्साएँ कष्टप्रद होती हैं?',
    },
    answer: {
      en: 'Abhyanga, Shirodhara and Kati Basti are comfortable — most patients fall asleep. Udvartana is a firm rub and you will feel it. Nasya is briefly unpleasant for the first two or three days as the sinuses clear. Virechana and Vamana are medical procedures with real effects and are always done under supervision, with the doctor present. Nothing is done without explaining it to you first.',
      hi: 'अभ्यंग, शिरोधारा एवं कटि बस्ति आरामदायक हैं — अधिकांश रोगी सो जाते हैं। उद्वर्तन में दृढ़ मर्दन होता है और वह महसूस होता है। नस्य पहले दो-तीन दिन साइनस साफ़ होते समय कुछ असहज लगता है। विरेचन एवं वमन वास्तविक चिकित्सकीय क्रियाएँ हैं और सदैव चिकित्सक की उपस्थिति में देखरेख में की जाती हैं। कुछ भी आपको समझाए बिना नहीं किया जाता।',
    },
  },
  {
    id: 'male-female-therapist',
    category: 'treatment',
    question: {
      en: 'Will the therapist be the same gender as me?',
      hi: 'क्या चिकित्सक मेरे ही लिंग के होंगे?',
    },
    answer: {
      en: 'Always. Female patients are treated by female therapists and male patients by male therapists, without exception. Therapy rooms are private and single-occupancy, and you are draped throughout. If you would prefer a family member to wait outside the room, that is entirely fine.',
      hi: 'सदैव। महिला रोगियों की चिकित्सा महिला चिकित्सक तथा पुरुष रोगियों की पुरुष चिकित्सक करते हैं, इसमें कोई अपवाद नहीं। चिकित्सा कक्ष निजी एवं एकल हैं तथा पूरे समय आप वस्त्र से ढके रहते हैं। यदि आप चाहें कि कोई परिजन कक्ष के बाहर प्रतीक्षा करे, तो यह पूर्णतः स्वीकार्य है।',
    },
  },
  {
    id: 'pregnancy-children',
    category: 'treatment',
    question: {
      en: 'Do you treat children and pregnant women?',
      hi: 'क्या आप बच्चों एवं गर्भवती महिलाओं का उपचार करते हैं?',
    },
    answer: {
      en: 'Yes. We see children from the age of two for digestive, respiratory and immunity-related complaints, with doses adjusted by weight. Dr. Varma runs a Garbha Sanskar programme for expecting mothers covering diet, gentle therapy and postnatal care. Several therapies — including Udvartana and most Panchakarma procedures — are not given during pregnancy.',
      hi: 'हाँ। दो वर्ष की आयु से बच्चों को पाचन, श्वसन एवं रोग प्रतिरोधक क्षमता संबंधी शिकायतों हेतु देखा जाता है, मात्रा भार के अनुसार निर्धारित होती है। डॉ. वर्मा गर्भवती माताओं हेतु गर्भ संस्कार कार्यक्रम चलाती हैं जिसमें आहार, मृदु चिकित्सा एवं प्रसवोत्तर देखभाल सम्मिलित है। उद्वर्तन तथा अधिकांश पंचकर्म क्रियाएँ गर्भावस्था में नहीं दी जातीं।',
    },
  },

  // ── Practical ──────────────────────────────────────────────────────────────
  {
    id: 'first-visit',
    category: 'practical',
    question: {
      en: 'What should I bring to my first appointment?',
      hi: 'पहली भेंट पर क्या साथ लाऊँ?',
    },
    answer: {
      en: 'Any blood reports, scans or discharge summaries from the last year, a written list of every medicine and supplement you take with doses, and a rough note of when the problem started and what makes it better or worse. Come on a light stomach if you can — pulse reading is clearer. Allow a full hour.',
      hi: 'पिछले एक वर्ष की कोई भी रक्त जाँच, स्कैन अथवा डिस्चार्ज रिपोर्ट, मात्रा सहित सभी औषधियों एवं सप्लीमेंट की लिखित सूची, तथा यह संक्षिप्त विवरण कि समस्या कब आरंभ हुई और किससे घटती-बढ़ती है। यदि संभव हो तो हल्के पेट आएँ — नाड़ी अधिक स्पष्ट रहती है। पूरे एक घंटे का समय रखें।',
    },
  },
  {
    id: 'booking',
    category: 'practical',
    question: {
      en: 'How do I book, and how far in advance?',
      hi: 'बुकिंग कैसे करें और कितने पहले?',
    },
    answer: {
      en: 'Use the appointment form on this website — it opens WhatsApp with your details filled in — or simply call the clinic during working hours. Consultations are usually available within three to four days. Panchakarma programmes need more notice, typically two weeks, because therapy slots and therapists are blocked for the full course.',
      hi: 'इस वेबसाइट का अपॉइंटमेंट फ़ॉर्म प्रयोग करें — वह आपकी जानकारी के साथ व्हाट्सएप खोल देता है — अथवा कार्य समय में क्लिनिक पर कॉल करें। परामर्श प्रायः तीन-चार दिनों में उपलब्ध हो जाता है। पंचकर्म कार्यक्रम हेतु अधिक समय चाहिए, सामान्यतः दो सप्ताह, क्योंकि पूरे क्रम के लिए चिकित्सक एवं कक्ष आरक्षित करने होते हैं।',
    },
  },
  {
    id: 'payment',
    category: 'practical',
    question: {
      en: 'What payment methods do you accept, and is insurance covered?',
      hi: 'भुगतान के कौन-से माध्यम स्वीकार्य हैं, और क्या बीमा मान्य है?',
    },
    answer: {
      en: 'Cash, UPI, and all major debit and credit cards. Therapy courses can be paid in two instalments if that helps. Some insurers now reimburse AYUSH treatment at registered clinics — we can provide an itemised bill, prescription and treatment summary for your claim, but you should confirm coverage with your insurer before starting.',
      hi: 'नकद, यूपीआई तथा सभी प्रमुख डेबिट एवं क्रेडिट कार्ड। यदि सुविधा हो तो चिकित्सा क्रम का शुल्क दो किस्तों में दिया जा सकता है। कुछ बीमा कंपनियाँ अब पंजीकृत क्लिनिकों में आयुष उपचार की प्रतिपूर्ति करती हैं — हम आपके दावे हेतु विस्तृत बिल, पर्ची एवं उपचार विवरण दे सकते हैं, किंतु आरंभ करने से पूर्व अपनी बीमा कंपनी से पुष्टि अवश्य कर लें।',
    },
  },
  {
    id: 'outstation',
    category: 'practical',
    question: {
      en: 'I live outside Agra. Can I still be treated here?',
      hi: 'मैं आगरा से बाहर रहता हूँ। क्या फिर भी उपचार संभव है?',
    },
    answer: {
      en: 'Yes. Many patients come from Delhi, Mathura and Firozabad. Medicines can be couriered after an in-person first consultation, and follow-up reviews can be done over a phone or video call. Therapy courses do require you to be here daily — the front desk can suggest nearby guest houses, and we try to group sessions to reduce the number of trips.',
      hi: 'हाँ। अनेक रोगी दिल्ली, मथुरा एवं फ़िरोज़ाबाद से आते हैं। प्रत्यक्ष पहले परामर्श के बाद औषधियाँ कूरियर से भेजी जा सकती हैं और पुनः जाँच फ़ोन अथवा वीडियो कॉल पर हो सकती है। चिकित्सा क्रम हेतु प्रतिदिन आना आवश्यक है — हमारा कार्यालय पास के अतिथि गृह बता सकता है, और हम सत्रों को इस प्रकार जोड़ते हैं कि यात्राएँ कम पड़ें।',
    },
  },
];

export const faqCategories: {
  id: FaqCategory;
  labelKey: 'faq.category.general' | 'faq.category.treatment' | 'faq.category.practical';
}[] = [
  { id: 'general', labelKey: 'faq.category.general' },
  { id: 'treatment', labelKey: 'faq.category.treatment' },
  { id: 'practical', labelKey: 'faq.category.practical' },
];
