import type { Localized } from '../i18n/utils';

/**
 * Privacy policy and terms.
 *
 * This is honest boilerplate describing a static site that stores nothing —
 * which is what this website actually does. If you later add analytics, a
 * newsletter or a server-side form, update these sections to match, and have
 * a lawyer review the result before publishing.
 */

export const lastUpdated = '2026-03-01';

export interface LegalSection {
  heading: Localized;
  paragraphs: Localized<string[]>;
}

export const legalSections: LegalSection[] = [
  {
    heading: { en: 'What this website collects', hi: 'यह वेबसाइट क्या एकत्र करती है' },
    paragraphs: {
      en: [
        'This website is a set of static pages. It has no user accounts, no database and no server-side form handling. It does not set cookies, and it does not run analytics or advertising scripts.',
        'The only information stored on your device is your light or dark theme preference, kept in your browser’s local storage. It never leaves your device and you can clear it at any time by clearing site data in your browser.',
      ],
      hi: [
        'यह वेबसाइट स्थिर पृष्ठों का समूह है। इसमें न कोई उपयोगकर्ता खाता है, न डेटाबेस, न सर्वर पर फ़ॉर्म प्रक्रिया। यह कुकीज़ सेट नहीं करती और न ही कोई एनालिटिक्स या विज्ञापन स्क्रिप्ट चलाती है।',
        'आपके उपकरण पर केवल आपकी हल्की या गहरी थीम की पसंद संग्रहीत होती है, जो आपके ब्राउज़र के लोकल स्टोरेज में रहती है। यह कभी आपके उपकरण से बाहर नहीं जाती और आप ब्राउज़र में साइट डेटा हटाकर इसे कभी भी मिटा सकते हैं।',
      ],
    },
  },
  {
    heading: { en: 'The appointment form', hi: 'अपॉइंटमेंट फ़ॉर्म' },
    paragraphs: {
      en: [
        'The appointment form does not submit anything to this website. When you press the button, your browser composes a WhatsApp message containing what you typed and opens it in WhatsApp. Nothing is sent until you press send yourself, and nothing is recorded here either way.',
        'Once you send that message, it is handled under WhatsApp’s own privacy terms, and the clinic then holds it in the same way it holds any other patient enquiry.',
      ],
      hi: [
        'अपॉइंटमेंट फ़ॉर्म इस वेबसाइट पर कुछ भी नहीं भेजता। बटन दबाने पर आपका ब्राउज़र आपकी लिखी जानकारी से एक व्हाट्सएप संदेश बनाकर उसे व्हाट्सएप में खोल देता है। जब तक आप स्वयं भेजें नहीं, कुछ नहीं जाता, और किसी भी स्थिति में यहाँ कुछ दर्ज नहीं होता।',
        'संदेश भेजने के बाद वह व्हाट्सएप की अपनी गोपनीयता शर्तों के अंतर्गत आता है, और तत्पश्चात क्लिनिक उसे उसी प्रकार रखता है जैसे किसी अन्य रोगी पूछताछ को।',
      ],
    },
  },
  {
    heading: { en: 'Clinic records', hi: 'क्लिनिक अभिलेख' },
    paragraphs: {
      en: [
        'Records created during your treatment — case history, prescriptions, therapy notes and any reports you provide — are held at the clinic as confidential medical records. They are used to treat you and are not shared with anyone else without your consent, except where the law requires it.',
        'You may ask to see your own records, ask for a copy, or ask us to correct an error in them at any time. Speak to the front desk or write to the email address below.',
      ],
      hi: [
        'आपके उपचार के दौरान बने अभिलेख — रोग विवरण, पर्चियाँ, चिकित्सा टिप्पणियाँ तथा आपके द्वारा दी गई रिपोर्टें — क्लिनिक में गोपनीय चिकित्सकीय अभिलेख के रूप में रखे जाते हैं। इनका उपयोग केवल आपके उपचार हेतु होता है और आपकी सहमति के बिना किसी को नहीं दिए जाते, सिवाय उन स्थितियों के जहाँ विधि द्वारा आवश्यक हो।',
        'आप कभी भी अपने अभिलेख देखने, उनकी प्रति लेने अथवा उनमें किसी त्रुटि का सुधार कराने का अनुरोध कर सकते हैं। कार्यालय से बात करें अथवा नीचे दिए ईमेल पर लिखें।',
      ],
    },
  },
  {
    heading: { en: 'External links and embeds', hi: 'बाहरी लिंक एवं एम्बेड' },
    paragraphs: {
      en: [
        'The contact page embeds a map from OpenStreetMap, and some buttons link to WhatsApp and to our social media pages. Once you interact with those, you are on a third-party service governed by its own privacy policy, over which we have no control.',
      ],
      hi: [
        'संपर्क पृष्ठ पर ओपनस्ट्रीटमैप का मानचित्र एम्बेड किया गया है, तथा कुछ बटन व्हाट्सएप एवं हमारे सोशल मीडिया पृष्ठों से जोड़ते हैं। उनसे संपर्क करते ही आप एक तृतीय पक्ष सेवा पर पहुँच जाते हैं, जो अपनी गोपनीयता नीति से संचालित होती है और जिस पर हमारा कोई नियंत्रण नहीं है।',
      ],
    },
  },
  {
    heading: { en: 'Medical disclaimer', hi: 'चिकित्सकीय अस्वीकरण' },
    paragraphs: {
      en: [
        'Everything on this website — including the journal articles, the therapy descriptions and the indicative prices — is general information. It is not personal medical advice and it is not a diagnosis. No doctor-patient relationship is created by reading this site.',
        'Do not begin, change or stop any treatment on the basis of what you read here. Ayurvedic medicines can interact with other medication, and some therapies are unsafe in pregnancy or in particular conditions. Always consult a qualified practitioner in person first.',
        'This clinic does not provide emergency care. In a medical emergency, call 112 or go to your nearest hospital.',
      ],
      hi: [
        'इस वेबसाइट पर दी गई सभी सामग्री — लेख, चिकित्सा विवरण तथा संकेतात्मक मूल्य सहित — सामान्य जानकारी है। यह व्यक्तिगत चिकित्सकीय सलाह नहीं है और न ही कोई निदान। इस वेबसाइट को पढ़ने मात्र से कोई चिकित्सक-रोगी संबंध नहीं बनता।',
        'यहाँ पढ़ी बातों के आधार पर कोई उपचार न आरंभ करें, न बदलें, न बंद करें। आयुर्वेदिक औषधियाँ अन्य दवाओं से क्रिया कर सकती हैं, तथा कुछ चिकित्साएँ गर्भावस्था अथवा विशेष स्थितियों में सुरक्षित नहीं हैं। सदैव पहले किसी योग्य चिकित्सक से प्रत्यक्ष परामर्श लें।',
        'यह क्लिनिक आपातकालीन सेवा नहीं देता। किसी चिकित्सकीय आपातस्थिति में 112 पर कॉल करें अथवा निकटतम अस्पताल जाएँ।',
      ],
    },
  },
  {
    heading: { en: 'Terms of use', hi: 'उपयोग की शर्तें' },
    paragraphs: {
      en: [
        'The text, images and design of this website belong to the clinic. You are welcome to read, print and share pages for your own use. Republishing the content elsewhere, in whole or in part, requires our written permission.',
        'Prices shown are indicative and subject to change. Your final treatment plan and cost are confirmed at consultation, in writing, before a course begins.',
        'We may update this page from time to time. The date below shows when it was last changed.',
      ],
      hi: [
        'इस वेबसाइट का पाठ, चित्र एवं डिज़ाइन क्लिनिक की संपत्ति हैं। आप इन पृष्ठों को अपने उपयोग हेतु पढ़, मुद्रित कर तथा साझा कर सकते हैं। सामग्री को पूर्णतः अथवा आंशिक रूप से अन्यत्र पुनः प्रकाशित करने हेतु हमारी लिखित अनुमति आवश्यक है।',
        'दर्शाए गए मूल्य संकेतात्मक हैं और परिवर्तनीय हैं। आपकी अंतिम उपचार योजना एवं व्यय क्रम आरंभ होने से पूर्व परामर्श में लिखित रूप से निश्चित किए जाते हैं।',
        'हम इस पृष्ठ को समय-समय पर अद्यतन कर सकते हैं। नीचे दी गई तिथि अंतिम परिवर्तन दर्शाती है।',
      ],
    },
  },
  {
    heading: { en: 'Contact about this policy', hi: 'इस नीति के विषय में संपर्क' },
    paragraphs: {
      en: [
        'For any question about this policy, your records, or a correction you would like made, write to us at the email address in the footer, or speak to the front desk in person.',
      ],
      hi: [
        'इस नीति, आपके अभिलेखों अथवा किसी सुधार के विषय में कोई भी प्रश्न हो तो फ़ुटर में दिए ईमेल पर लिखें, अथवा कार्यालय से प्रत्यक्ष बात करें।',
      ],
    },
  },
];
