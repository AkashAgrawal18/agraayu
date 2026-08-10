import type { Localized } from '../i18n/utils';

export interface Testimonial {
  id: string;
  initials: string;
  name: Localized;
  location: Localized;
  /** The condition treated — shown as a small label. */
  treatedFor: Localized;
  /** Service slug this relates to, used to show quotes on the therapy page. */
  service: string;
  rating: 4 | 5;
  /** Short pull-quote for cards and sliders. */
  short: Localized;
  /** Full story for the testimonials page. */
  full: Localized;
  featured: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 'kavita-s',
    initials: 'KS',
    name: { en: 'Kavita S.', hi: 'कविता एस.' },
    location: { en: 'Agra', hi: 'आगरा' },
    treatedFor: { en: 'Psoriasis', hi: 'सोरायसिस' },
    service: 'panchakarma',
    rating: 5,
    featured: true,
    short: {
      en: 'Fourteen years of psoriasis, and this is the first time anyone asked about my digestion before writing a prescription.',
      hi: 'चौदह वर्ष से सोरायसिस है, और यह पहली बार हुआ कि किसी ने पर्ची लिखने से पहले मेरे पाचन के बारे में पूछा।',
    },
    full: {
      en: 'I had been managing psoriasis for fourteen years with steroid creams that worked for a few weeks and then stopped. Dr. Joshi spent nearly an hour on my first visit and barely looked at my skin for the first twenty minutes — she asked about my digestion, my sleep, my work. I did a twelve-day Panchakarma programme in the winter and then eight weeks of medicines. The patches on my elbows have not returned in two years. It is not magic and it was not quick, but it is the only thing that has held.',
      hi: 'चौदह वर्षों से मैं स्टेरॉयड क्रीम से सोरायसिस सँभाल रही थी, जो कुछ सप्ताह काम करती और फिर बंद हो जाती। पहली भेंट में डॉ. जोशी ने लगभग एक घंटा दिया और पहले बीस मिनट तो त्वचा देखी ही नहीं — वे मेरे पाचन, नींद और काम के बारे में पूछती रहीं। शीत ऋतु में मैंने बारह दिन का पंचकर्म किया और फिर आठ सप्ताह औषधि ली। कोहनियों के दाग़ दो वर्ष से नहीं लौटे। यह कोई चमत्कार नहीं था और न ही शीघ्र हुआ, किंतु यही एकमात्र उपचार है जो टिका।',
    },
  },
  {
    id: 'rajesh-m',
    initials: 'RM',
    name: { en: 'Rajesh M.', hi: 'राजेश एम.' },
    location: { en: 'Mathura', hi: 'मथुरा' },
    treatedFor: { en: 'Lumbar disc pain', hi: 'कटि डिस्क दर्द' },
    service: 'kati-basti',
    rating: 5,
    featured: true,
    short: {
      en: 'I was booked for surgery. After fourteen days of Kati Basti I could sit through a full workday again.',
      hi: 'मेरी शल्यक्रिया तय हो चुकी थी। चौदह दिन की कटि बस्ति के बाद मैं फिर पूरा दिन बैठकर काम कर सका।',
    },
    full: {
      en: 'A disc bulge at L4-L5 had me on painkillers for eight months and a surgeon had given me a date. My brother-in-law insisted I try one course here first. Dr. Raghav looked at my MRI and was very clear that surgery might still be needed, which honestly made me trust him more. I did fourteen days of Kati Basti with Abhyanga. By day six I could stand up from a chair without holding the table. I have not cancelled the surgery, but I have not needed it either, and that was three years ago.',
      hi: 'एल4-एल5 की डिस्क उभार के कारण मैं आठ महीने से दर्द निवारक ले रहा था और शल्य चिकित्सक ने तिथि भी दे दी थी। मेरे साले ने ज़ोर दिया कि पहले यहाँ एक क्रम कर लूँ। डॉ. राघव ने मेरी एमआरआई देखी और स्पष्ट कहा कि शल्यक्रिया की आवश्यकता फिर भी पड़ सकती है — सच कहूँ तो इसी से मेरा विश्वास बढ़ा। मैंने अभ्यंग के साथ चौदह दिन कटि बस्ति की। छठे दिन तक मैं मेज़ पकड़े बिना कुर्सी से उठ पा रहा था। मैंने शल्यक्रिया रद्द नहीं की, पर उसकी आवश्यकता भी नहीं पड़ी — और यह तीन वर्ष पहले की बात है।',
    },
  },
  {
    id: 'anjali-t',
    initials: 'AT',
    name: { en: 'Anjali T.', hi: 'अंजली टी.' },
    location: { en: 'Agra', hi: 'आगरा' },
    treatedFor: { en: 'Insomnia and anxiety', hi: 'अनिद्रा एवं चिंता' },
    service: 'shirodhara',
    rating: 5,
    featured: true,
    short: {
      en: 'I slept through the night on the fourth day of Shirodhara. I had not done that in three years.',
      hi: 'शिरोधारा के चौथे दिन मैं पूरी रात सोई। तीन वर्षों में ऐसा नहीं हुआ था।',
    },
    full: {
      en: 'I work in a call centre on rotating shifts and my sleep had completely broken down — two or three hours a night, and constant low-level panic. I was reluctant to start sleeping tablets at thirty-one. Dr. Joshi put me on a seven-day Shirodhara course with some changes to when I eat. I fell asleep on the table during the second session, which apparently is normal. By the fourth night I slept through. I still have bad weeks when my shifts change, but I now know what to do about them.',
      hi: 'मैं बदलती पाली में कॉल सेंटर में काम करती हूँ और मेरी नींद पूरी तरह बिगड़ चुकी थी — रात में दो-तीन घंटे और लगातार घबराहट। इकतीस वर्ष की आयु में नींद की गोलियाँ आरंभ करने में मुझे झिझक थी। डॉ. जोशी ने सात दिन का शिरोधारा क्रम दिया और भोजन के समय में कुछ बदलाव बताए। दूसरे सत्र में मैं मेज़ पर ही सो गई, जो कि सामान्य बात है। चौथी रात तक मैं पूरी रात सोई। पाली बदलने पर आज भी कुछ सप्ताह कठिन जाते हैं, पर अब मुझे पता है कि क्या करना है।',
    },
  },
  {
    id: 'suresh-b',
    initials: 'SB',
    name: { en: 'Suresh B.', hi: 'सुरेश बी.' },
    location: { en: 'Firozabad', hi: 'फ़िरोज़ाबाद' },
    treatedFor: { en: 'Chronic sinusitis', hi: 'पुराना साइनस' },
    service: 'nasya',
    rating: 5,
    featured: true,
    short: {
      en: 'Two nasal sprays a day for six years. After a Nasya course I have not touched one in eighteen months.',
      hi: 'छह वर्ष तक रोज़ दो बार नासिका स्प्रे। नस्य क्रम के बाद अठारह महीने से मैंने उसे छुआ तक नहीं।',
    },
    full: {
      en: 'The glass factory dust here is hard on the sinuses and mine had been blocked for years. I was using a steroid spray twice daily and had stopped noticing smell altogether. Fourteen days of Nasya was uncomfortable for the first three days — a lot came out — and then things began to open up. My sense of smell came back gradually over about a month. I go back for a week of Nasya every autumn now as maintenance.',
      hi: 'यहाँ काँच कारखानों की धूल साइनस के लिए बहुत कष्टकर है और मेरी नाक वर्षों से बंद थी। मैं दिन में दो बार स्टेरॉयड स्प्रे ले रहा था और गंध आना पूरी तरह बंद हो चुका था। चौदह दिन का नस्य पहले तीन दिन कष्टप्रद रहा — बहुत कुछ निकला — फिर धीरे-धीरे खुलना आरंभ हुआ। लगभग एक महीने में गंध शक्ति लौट आई। अब मैं हर शरद ऋतु में एक सप्ताह नस्य कराने आता हूँ।',
    },
  },
  {
    id: 'pooja-n',
    initials: 'PN',
    name: { en: 'Pooja N.', hi: 'पूजा एन.' },
    location: { en: 'Agra', hi: 'आगरा' },
    treatedFor: { en: 'PCOS', hi: 'पीसीओएस' },
    service: 'consultation',
    rating: 5,
    featured: false,
    short: {
      en: 'Dr. Varma changed four things about how I eat. My cycle came back in five months.',
      hi: 'डॉ. वर्मा ने मेरे खानपान में चार बातें बदलीं। पाँच महीनों में मेरा चक्र लौट आया।',
    },
    full: {
      en: 'I was diagnosed with PCOS at twenty-four and had cycles maybe three times a year. Dr. Varma did not start with medicines at all — she changed four specific things about how and when I eat, gave me a walking target, and asked me to come back in six weeks. Medicines came later, once my digestion had settled. My cycle became regular by the fifth month and has stayed regular. What I appreciated most was that she explained why each change mattered instead of just handing me a list.',
      hi: 'चौबीस वर्ष की आयु में मुझे पीसीओएस बताया गया और वर्ष में शायद तीन बार ही चक्र आता था। डॉ. वर्मा ने औषधि से आरंभ किया ही नहीं — उन्होंने मेरे खानपान के समय एवं ढंग में चार विशिष्ट बदलाव बताए, चलने का लक्ष्य दिया और छह सप्ताह बाद आने को कहा। औषधियाँ बाद में आईं, जब पाचन ठीक हो गया। पाँचवें महीने तक चक्र नियमित हो गया और तब से नियमित है। सबसे अच्छा यह लगा कि उन्होंने केवल सूची नहीं थमाई, हर बदलाव का कारण भी समझाया।',
    },
  },
  {
    id: 'harish-g',
    initials: 'HG',
    name: { en: 'Harish G.', hi: 'हरीश जी.' },
    location: { en: 'Agra', hi: 'आगरा' },
    treatedFor: { en: 'Knee osteoarthritis', hi: 'घुटने का संधिवात' },
    service: 'kati-basti',
    rating: 4,
    featured: false,
    short: {
      en: 'At sixty-eight I did not expect to climb stairs comfortably again. Janu Basti gave me most of that back.',
      hi: 'अड़सठ की आयु में मुझे आशा नहीं थी कि सीढ़ियाँ आराम से चढ़ पाऊँगा। जानु बस्ति ने वह काफ़ी हद तक लौटा दिया।',
    },
    full: {
      en: 'Both knees, grade three arthritis, and I had been told replacement was the only option. I did twenty-one days of Janu Basti and have repeated it twice since. I will not claim the cartilage grew back — Dr. Raghav was clear it would not — but the pain reduced enough that I stopped daily painkillers and I manage stairs at home without help. For my age, that is what I wanted. Four stars only because the daily visits for three weeks were difficult to arrange.',
      hi: 'दोनों घुटनों में तीसरे स्तर का संधिवात था और मुझे बताया गया था कि प्रत्यारोपण ही एकमात्र उपाय है। मैंने इक्कीस दिन जानु बस्ति की और उसके बाद दो बार दोहराई। मैं यह दावा नहीं करूँगा कि उपास्थि वापस आ गई — डॉ. राघव ने स्पष्ट कहा था कि ऐसा नहीं होगा — किंतु दर्द इतना घटा कि रोज़ की दर्द निवारक बंद हो गई और घर की सीढ़ियाँ बिना सहारे चढ़ लेता हूँ। इस आयु में मुझे यही चाहिए था। चार तारे केवल इसलिए कि तीन सप्ताह प्रतिदिन आना कठिन था।',
    },
  },
  {
    id: 'nadia-f',
    initials: 'NF',
    name: { en: 'Nadia F.', hi: 'नादिया एफ.' },
    location: { en: 'Delhi', hi: 'दिल्ली' },
    treatedFor: { en: 'Burnout and fatigue', hi: 'मानसिक थकावट एवं शिथिलता' },
    service: 'abhyanga',
    rating: 5,
    featured: false,
    short: {
      en: 'I came for a massage and left with a diet plan, a sleep schedule and an explanation of why I was so tired.',
      hi: 'मैं मालिश के लिए आई थी और आहार योजना, नींद का क्रम तथा अपनी थकान का कारण लेकर लौटी।',
    },
    full: {
      en: 'I drove down from Delhi expecting a spa-type experience and was politely told I would need a consultation first. That irritated me at the time and I am grateful for it now. My haemoglobin was low, I was eating one proper meal a day, and I was sleeping at 2 am. The Abhyanga course helped immediately with the body ache, but it was the boring advice about meal timing that actually fixed the fatigue over three months.',
      hi: 'मैं दिल्ली से स्पा जैसे अनुभव की आशा में आई थी और मुझे शिष्टता से बताया गया कि पहले परामर्श आवश्यक है। उस समय यह खला, अब आभार है। मेरा हीमोग्लोबिन कम था, दिन में एक ही ढंग का भोजन करती थी और रात दो बजे सोती थी। अभ्यंग क्रम से शरीर दर्द में तुरंत लाभ हुआ, किंतु थकान वास्तव में भोजन के समय संबंधी उस साधारण सलाह से ठीक हुई, तीन महीनों में।',
    },
  },
  {
    id: 'vikram-d',
    initials: 'VD',
    name: { en: 'Vikram D.', hi: 'विक्रम डी.' },
    location: { en: 'Agra', hi: 'आगरा' },
    treatedFor: { en: 'Weight and prediabetes', hi: 'भार एवं मधुमेह पूर्व स्थिति' },
    service: 'udvartana',
    rating: 4,
    featured: false,
    short: {
      en: 'Eleven kilos over eight months, and my fasting sugar came down from 118 to 96.',
      hi: 'आठ महीनों में ग्यारह किलो, और मेरा उपवास शर्करा 118 से घटकर 96 हो गया।',
    },
    full: {
      en: 'My reports showed prediabetes and my doctor suggested I try lifestyle change before starting metformin. I did a month of Udvartana here alongside the diet Dr. Raghav wrote. The therapy itself is not relaxing — it is a hard rub and you feel it — but combined with the diet it worked. Eleven kilos over eight months and fasting sugar down to 96. The clinic was clear that the therapy alone would have done very little without the diet, which I respected.',
      hi: 'मेरी रिपोर्ट में मधुमेह पूर्व स्थिति आई और चिकित्सक ने मेटफ़ॉर्मिन से पहले जीवनशैली बदलने का सुझाव दिया। डॉ. राघव द्वारा लिखे आहार के साथ मैंने यहाँ एक महीना उद्वर्तन कराया। यह चिकित्सा आरामदायक नहीं है — कठोर मर्दन होता है और महसूस होता है — किंतु आहार के साथ यह काम कर गई। आठ महीनों में ग्यारह किलो और उपवास शर्करा 96। क्लिनिक ने स्पष्ट कहा था कि आहार के बिना अकेली चिकित्सा से बहुत कम लाभ होता, जो मुझे अच्छा लगा।',
    },
  },
];

export const featuredTestimonials = testimonials.filter((t) => t.featured);

export function testimonialsForService(slug: string): Testimonial[] {
  return testimonials.filter((t) => t.service === slug);
}
