import type { Localized } from '../i18n/utils';
import type { IconName } from '../lib/icons';

export type ServiceCategory = 'consultation' | 'panchakarma' | 'bodywork' | 'specialty';

export interface ProcedureStep {
  title: Localized;
  body: Localized;
}

export interface Service {
  slug: string;
  category: ServiceCategory;
  icon: IconName;
  /** Shown on the homepage grid. */
  featured: boolean;
  name: Localized;
  sanskrit: string;
  tagline: Localized;
  summary: Localized;
  overview: Localized<string[]>;
  helpsWith: Localized<string[]>;
  benefits: Localized<string[]>;
  procedure: ProcedureStep[];
  duration: Localized;
  course: Localized;
  price: Localized;
  preparation: Localized<string[]>;
  aftercare: Localized<string[]>;
  /** Slugs of related services. */
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'consultation',
    category: 'consultation',
    icon: 'stethoscope',
    featured: true,
    name: { en: 'Ayurvedic Consultation', hi: 'आयुर्वेदिक परामर्श' },
    sanskrit: 'Nadi Pariksha',
    tagline: {
      en: 'Where every treatment plan begins',
      hi: 'यहीं से हर उपचार योजना आरंभ होती है',
    },
    summary: {
      en: 'A full constitutional assessment — pulse reading, history and examination — that establishes your Prakriti and identifies exactly which dosha has gone out of balance.',
      hi: 'संपूर्ण प्रकृति परीक्षण — नाड़ी परीक्षा, रोग इतिहास एवं शारीरिक जाँच — जिससे आपकी प्रकृति निर्धारित होती है और पता चलता है कि कौन-सा दोष असंतुलित है।',
    },
    overview: {
      en: [
        'Nothing at Agraayu is prescribed from a symptom alone. Your first visit is a proper consultation lasting forty to sixty minutes, in which the doctor reads your pulse, examines your tongue, eyes and skin, and takes a detailed history of your digestion, sleep, energy, menstrual cycle and stress.',
        'From that picture we determine your Prakriti — the constitution you were born with — and your Vikriti, the imbalance you are carrying right now. Only then is a treatment plan written, combining therapy, medicines and changes to diet and routine that fit your actual life.',
      ],
      hi: [
        'अग्रायु में केवल लक्षण देखकर कोई औषधि नहीं दी जाती। आपकी पहली भेंट चालीस से साठ मिनट का पूर्ण परामर्श होती है, जिसमें चिकित्सक आपकी नाड़ी देखते हैं, जिह्वा, नेत्र एवं त्वचा की जाँच करते हैं, तथा पाचन, नींद, ऊर्जा, मासिक चक्र एवं मानसिक तनाव का विस्तृत विवरण लेते हैं।',
        'इसी आधार पर आपकी प्रकृति — जन्मजात स्वभाव — और विकृति — वर्तमान असंतुलन — निर्धारित की जाती है। उसके बाद ही उपचार योजना बनती है, जिसमें चिकित्सा, औषधि तथा आपके वास्तविक जीवन के अनुरूप आहार-दिनचर्या के परिवर्तन सम्मिलित होते हैं।',
      ],
    },
    helpsWith: {
      en: [
        'Long-standing complaints that have no clear diagnosis',
        'Deciding which Panchakarma therapy is appropriate',
        'Reviewing and simplifying a long list of medicines',
        'Preventive care and seasonal adjustment',
        'Second opinions before starting a treatment course',
      ],
      hi: [
        'पुरानी शिकायतें जिनका स्पष्ट निदान नहीं हुआ',
        'कौन-सा पंचकर्म उपयुक्त है, यह तय करना',
        'लंबी दवा सूची की समीक्षा एवं सरलीकरण',
        'रोग निवारण एवं ऋतु अनुसार परिवर्तन',
        'उपचार आरंभ करने से पूर्व दूसरी राय',
      ],
    },
    benefits: {
      en: [
        'A written plan you can take home and follow',
        'Clarity on which imbalance is causing which symptom',
        'Diet advice built around your kitchen, not a generic chart',
        'An honest view of how long treatment will realistically take',
      ],
      hi: [
        'लिखित योजना जिसे आप घर ले जाकर अपना सकें',
        'कौन-सा असंतुलन कौन-सा लक्षण उत्पन्न कर रहा है, यह स्पष्टता',
        'सामान्य चार्ट नहीं, आपकी रसोई के अनुसार आहार सलाह',
        'उपचार में वास्तव में कितना समय लगेगा, इसका स्पष्ट आकलन',
      ],
    },
    procedure: [
      {
        title: { en: 'History and complaint', hi: 'इतिहास एवं शिकायत' },
        body: {
          en: 'We begin by listening. You describe the problem in your own words, and we ask about digestion, sleep, appetite, bowel habit, energy and stress.',
          hi: 'हम सुनने से आरंभ करते हैं। आप अपनी समस्या अपने शब्दों में बताते हैं, और हम पाचन, नींद, भूख, मल प्रवृत्ति, ऊर्जा एवं तनाव के बारे में पूछते हैं।',
        },
      },
      {
        title: { en: 'Nadi Pariksha', hi: 'नाड़ी परीक्षा' },
        body: {
          en: 'The doctor reads the pulse at the wrist with three fingers, assessing the movement of Vata, Pitta and Kapha and the strength of your digestive fire.',
          hi: 'चिकित्सक कलाई पर तीन अंगुलियों से नाड़ी देखते हैं, जिससे वात, पित्त एवं कफ की गति तथा आपकी अग्नि की शक्ति का आकलन होता है।',
        },
      },
      {
        title: { en: 'Physical examination', hi: 'शारीरिक परीक्षण' },
        body: {
          en: 'Tongue, eyes, nails, skin and abdomen are examined. Blood pressure and weight are recorded, and any reports you have brought are reviewed.',
          hi: 'जिह्वा, नेत्र, नख, त्वचा एवं उदर की जाँच होती है। रक्तचाप एवं वज़न लिया जाता है और आपकी लाई गई रिपोर्टें देखी जाती हैं।',
        },
      },
      {
        title: { en: 'The plan', hi: 'योजना' },
        body: {
          en: 'You leave with a written plan: medicines with timings, dietary do’s and don’ts, any therapy recommended, and a date for review.',
          hi: 'आप एक लिखित योजना के साथ जाते हैं: समय सहित औषधियाँ, पथ्य-अपथ्य, सुझाई गई चिकित्सा और पुनः जाँच की तिथि।',
        },
      },
    ],
    duration: { en: '40–60 minutes', hi: '40–60 मिनट' },
    course: { en: 'Review every 3–4 weeks', hi: 'हर 3–4 सप्ताह में पुनः जाँच' },
    price: { en: '₹300 first visit · ₹200 follow-up', hi: '₹300 पहली भेंट · ₹200 पुनः जाँच' },
    preparation: {
      en: [
        'Come on a light stomach if possible — pulse reading is clearest before a heavy meal.',
        'Bring any blood reports, scans or prescriptions from the last year.',
        'Make a list of every medicine and supplement you currently take.',
      ],
      hi: [
        'यदि संभव हो तो हल्के पेट आएँ — भारी भोजन से पहले नाड़ी स्पष्ट रहती है।',
        'पिछले एक वर्ष की रक्त जाँच, स्कैन या पर्ची साथ लाएँ।',
        'वर्तमान में ली जा रही सभी औषधियों एवं सप्लीमेंट की सूची बनाएँ।',
      ],
    },
    aftercare: {
      en: [
        'Begin the dietary changes immediately — they matter as much as the medicine.',
        'Keep a simple daily note of symptoms until your review appointment.',
        'Do not stop any allopathic medication without speaking to the prescribing doctor.',
      ],
      hi: [
        'आहार संबंधी परिवर्तन तुरंत आरंभ करें — वे औषधि जितने ही महत्वपूर्ण हैं।',
        'पुनः जाँच तक लक्षणों की एक साधारण दैनिक टिप्पणी रखें।',
        'किसी भी एलोपैथिक दवा को चिकित्सक से पूछे बिना बंद न करें।',
      ],
    },
    related: ['panchakarma', 'abhyanga'],
  },

  {
    slug: 'panchakarma',
    category: 'panchakarma',
    icon: 'lotus',
    featured: true,
    name: { en: 'Panchakarma Programme', hi: 'पंचकर्म कार्यक्रम' },
    sanskrit: 'Panchakarma',
    tagline: {
      en: 'The complete classical detoxification',
      hi: 'संपूर्ण शास्त्रीय शोधन प्रक्रिया',
    },
    summary: {
      en: 'A supervised multi-day programme of five cleansing procedures that removes accumulated toxins from the tissues, rather than merely suppressing symptoms.',
      hi: 'पाँच शोधन क्रियाओं का बहु-दिवसीय पर्यवेक्षित कार्यक्रम, जो लक्षणों को दबाने के बजाय ऊतकों में जमा विषों को शरीर से बाहर निकालता है।',
    },
    overview: {
      en: [
        'Panchakarma means "five actions" — Vamana, Virechana, Basti, Nasya and Raktamokshana. It is the deepest treatment Ayurveda offers, and it is not a massage package. A genuine programme runs in three stages: preparation, the cleansing procedure itself, and a carefully staged return to normal diet.',
        'Because it is a real medical intervention, we do not sell fixed packages online. Which of the five procedures you receive, and for how many days, is decided by the doctor after assessing your strength, age, season and condition. Programmes here typically run between seven and twenty-one days.',
      ],
      hi: [
        'पंचकर्म का अर्थ है "पाँच क्रियाएँ" — वमन, विरेचन, बस्ति, नस्य एवं रक्तमोक्षण। यह आयुर्वेद की सबसे गहन चिकित्सा है, कोई मालिश पैकेज नहीं। वास्तविक कार्यक्रम तीन चरणों में चलता है: पूर्वकर्म, प्रधानकर्म तथा सामान्य आहार पर सावधानीपूर्वक वापसी।',
        'चूँकि यह एक वास्तविक चिकित्सकीय प्रक्रिया है, हम ऑनलाइन निश्चित पैकेज नहीं बेचते। आपको पाँच में से कौन-सी क्रिया और कितने दिन दी जाएगी, यह चिकित्सक आपके बल, आयु, ऋतु एवं रोग को देखकर तय करते हैं। यहाँ कार्यक्रम प्रायः सात से इक्कीस दिनों का होता है।',
      ],
    },
    helpsWith: {
      en: [
        'Chronic skin conditions such as psoriasis and eczema',
        'Long-standing joint pain and rheumatic disorders',
        'Persistent digestive disorders and metabolic imbalance',
        'Chronic sinusitis, allergies and respiratory complaints',
        'Fatigue and burnout that has not responded to rest',
      ],
      hi: [
        'सोरायसिस एवं एक्ज़िमा जैसे पुराने त्वचा रोग',
        'पुराना जोड़ों का दर्द एवं आमवात संबंधी विकार',
        'लगातार पाचन विकार एवं चयापचय असंतुलन',
        'पुराना साइनस, एलर्जी एवं श्वसन संबंधी शिकायतें',
        'थकान एवं मानसिक शिथिलता जो विश्राम से ठीक न हुई हो',
      ],
    },
    benefits: {
      en: [
        'Removes accumulated Ama from deep tissue, not just the gut',
        'Restores digestive fire, so medicines start working better',
        'Often reduces dependence on symptomatic medication over time',
        'Resets sleep, appetite and energy in a way single therapies rarely do',
      ],
      hi: [
        'केवल आँतों से नहीं, गहरे ऊतकों से जमा आम को निकालता है',
        'अग्नि को पुनः स्थापित करता है, जिससे औषधियाँ बेहतर काम करती हैं',
        'समय के साथ लक्षणात्मक दवाओं पर निर्भरता प्रायः घटती है',
        'नींद, भूख एवं ऊर्जा को इस प्रकार पुनः स्थापित करता है जो एकल चिकित्सा से कम ही होता है',
      ],
    },
    procedure: [
      {
        title: { en: 'Purva Karma — preparation', hi: 'पूर्वकर्म — तैयारी' },
        body: {
          en: 'Three to seven days of internal ghee therapy (Snehapana) with daily oil massage and steam, which loosens toxins and moves them toward the digestive tract.',
          hi: 'तीन से सात दिन की स्नेहपान चिकित्सा, साथ में प्रतिदिन अभ्यंग एवं स्वेदन, जिससे विष ढीले होकर पाचन मार्ग की ओर आते हैं।',
        },
      },
      {
        title: { en: 'Pradhana Karma — the main procedure', hi: 'प्रधानकर्म — मुख्य क्रिया' },
        body: {
          en: 'The cleansing procedure chosen for you — most commonly Virechana (therapeutic purgation) or Basti (medicated enema) — carried out under direct supervision.',
          hi: 'आपके लिए चुनी गई शोधन क्रिया — प्रायः विरेचन अथवा बस्ति — प्रत्यक्ष चिकित्सकीय देखरेख में की जाती है।',
        },
      },
      {
        title: { en: 'Paschat Karma — recovery', hi: 'पश्चातकर्म — पुनर्स्थापन' },
        body: {
          en: 'A staged diet (Samsarjana Krama) rebuilds digestive strength over several days, beginning with thin gruel and returning gradually to normal food.',
          hi: 'संसर्जन क्रम द्वारा कई दिनों में अग्नि पुनः सशक्त की जाती है — पतली पेया से आरंभ कर धीरे-धीरे सामान्य आहार तक।',
        },
      },
      {
        title: { en: 'Rasayana — rejuvenation', hi: 'रसायन — पुनर्योवन' },
        body: {
          en: 'Once cleansed, the body absorbs rejuvenative formulations far better. A four to eight week Rasayana course consolidates the results.',
          hi: 'शोधन के बाद शरीर रसायन औषधियों को कहीं बेहतर ग्रहण करता है। चार से आठ सप्ताह का रसायन क्रम परिणामों को स्थिर करता है।',
        },
      },
    ],
    duration: { en: '7–21 days, residential or daily visits', hi: '7–21 दिन, आवासीय अथवा प्रतिदिन आना' },
    course: { en: 'Usually once or twice a year', hi: 'सामान्यतः वर्ष में एक या दो बार' },
    price: { en: 'From ₹18,000 for a 7-day programme', hi: '7-दिवसीय कार्यक्रम ₹18,000 से' },
    preparation: {
      en: [
        'A consultation is mandatory — Panchakarma cannot be booked without one.',
        'Keep the days free. This is treatment, not a spa visit you fit around work.',
        'Stop alcohol and heavy, oily or fermented food a week beforehand.',
      ],
      hi: [
        'परामर्श अनिवार्य है — इसके बिना पंचकर्म बुक नहीं किया जा सकता।',
        'ये दिन खाली रखें। यह चिकित्सा है, काम के बीच में की जाने वाली स्पा भेंट नहीं।',
        'एक सप्ताह पूर्व से मद्य तथा भारी, तैलीय व खमीरयुक्त भोजन बंद कर दें।',
      ],
    },
    aftercare: {
      en: [
        'Follow the Samsarjana diet exactly — rushing back to normal food undoes the work.',
        'Avoid daytime sleep, cold water and strenuous exercise for two weeks.',
        'Attend the follow-up so the Rasayana course can be adjusted to your response.',
      ],
      hi: [
        'संसर्जन क्रम का ठीक-ठीक पालन करें — जल्दी सामान्य भोजन पर लौटना पूरा परिश्रम व्यर्थ कर देता है।',
        'दो सप्ताह तक दिवास्वप्न, ठंडा जल एवं कठिन व्यायाम से बचें।',
        'पुनः जाँच अवश्य कराएँ ताकि रसायन क्रम आपकी प्रतिक्रिया अनुसार निर्धारित हो सके।',
      ],
    },
    related: ['basti', 'abhyanga', 'consultation'],
  },

  {
    slug: 'abhyanga',
    category: 'bodywork',
    icon: 'hands',
    featured: true,
    name: { en: 'Abhyanga', hi: 'अभ्यंग' },
    sanskrit: 'Abhyanga',
    tagline: {
      en: 'Warm medicated oil, applied with purpose',
      hi: 'औषधीय गर्म तेल, सोच-समझकर लगाया गया',
    },
    summary: {
      en: 'A full-body massage with warm herbal oil chosen for your constitution, worked along the direction of the tissues and hair follicles to calm Vata and nourish the body.',
      hi: 'आपकी प्रकृति के अनुसार चुने गए गर्म औषधीय तेल से पूर्ण शरीर अभ्यंग, जो ऊतकों एवं रोमकूपों की दिशा में किया जाता है — वात शमन एवं शरीर पोषण हेतु।',
    },
    overview: {
      en: [
        'Abhyanga is the therapy people most often recognise, and the one most often done badly. It is not a generic oil massage: the oil itself is medicated and selected for your dosha, it is warmed to a specific temperature, and the strokes follow the direction of the body’s channels rather than the therapist’s convenience.',
        'Done properly, and followed by steam, it is the foundation of most treatment plans at the clinic — both as a preparation for Panchakarma and as a standalone therapy for stress, stiffness and poor sleep.',
      ],
      hi: [
        'अभ्यंग वह चिकित्सा है जिसे लोग सबसे अधिक जानते हैं और जो सबसे अधिक गलत ढंग से की जाती है। यह साधारण तेल मालिश नहीं है: तेल स्वयं औषधीय होता है और आपके दोष अनुसार चुना जाता है, उसे एक निश्चित तापमान पर गर्म किया जाता है, और गति शरीर के स्रोतों की दिशा में होती है।',
        'सही ढंग से किया जाए और उसके बाद स्वेदन हो, तो यह क्लिनिक की अधिकांश उपचार योजनाओं का आधार है — पंचकर्म की तैयारी के रूप में भी और तनाव, जकड़न व नींद की कमी के लिए स्वतंत्र चिकित्सा के रूप में भी।',
      ],
    },
    helpsWith: {
      en: [
        'Muscular stiffness, cramps and general body ache',
        'Poor sleep and a restless, overactive mind',
        'Dry skin and Vata-type fatigue',
        'Recovery from long working hours and travel',
        'Preparation before any Panchakarma procedure',
      ],
      hi: [
        'मांसपेशियों की जकड़न, ऐंठन एवं सामान्य शरीर दर्द',
        'नींद की कमी एवं अशांत, अति सक्रिय मन',
        'रूखी त्वचा एवं वात-जन्य थकान',
        'लंबे कार्य घंटों एवं यात्रा से उबरना',
        'किसी भी पंचकर्म क्रिया से पूर्व तैयारी',
      ],
    },
    benefits: {
      en: [
        'Settles aggravated Vata, which underlies most pain and anxiety',
        'Improves circulation and lymphatic movement',
        'Softens and nourishes the skin without commercial cosmetics',
        'Noticeably deeper sleep, usually from the first session',
      ],
      hi: [
        'बढ़े हुए वात को शांत करता है, जो अधिकांश दर्द एवं चिंता का मूल है',
        'रक्त संचार एवं लसीका प्रवाह सुधारता है',
        'बिना किसी सौंदर्य प्रसाधन के त्वचा को कोमल एवं पोषित करता है',
        'प्रायः पहले ही सत्र से नींद स्पष्ट रूप से गहरी होती है',
      ],
    },
    procedure: [
      {
        title: { en: 'Oil selection', hi: 'तेल का चयन' },
        body: {
          en: 'The therapist confirms the oil prescribed for you — commonly Mahanarayana, Ksheerabala or Dhanwantharam — and warms it to body temperature.',
          hi: 'चिकित्सक आपके लिए निर्धारित तेल — प्रायः महानारायण, क्षीरबला अथवा धन्वंतरम — की पुष्टि कर उसे शरीर के तापमान तक गर्म करते हैं।',
        },
      },
      {
        title: { en: 'The massage', hi: 'अभ्यंग' },
        body: {
          en: 'Long strokes along the limbs and circular strokes over the joints, working from the head downwards, by one or two therapists depending on the plan.',
          hi: 'हाथ-पैरों पर लंबी गति एवं संधियों पर वृत्ताकार गति, सिर से नीचे की ओर, योजना अनुसार एक या दो चिकित्सकों द्वारा।',
        },
      },
      {
        title: { en: 'Marma points', hi: 'मर्म बिंदु' },
        body: {
          en: 'Specific Marma points are held with gentle sustained pressure to release deeper tension along the affected channels.',
          hi: 'विशिष्ट मर्म बिंदुओं पर हल्का स्थिर दबाव दिया जाता है जिससे प्रभावित स्रोतों की गहरी जकड़न खुलती है।',
        },
      },
      {
        title: { en: 'Swedana — steam', hi: 'स्वेदन — भाप' },
        body: {
          en: 'Fifteen minutes in the herbal steam chamber lets the oil penetrate and opens the channels so loosened toxins can move.',
          hi: 'पंद्रह मिनट औषधीय स्वेदन कक्ष में रहने से तेल भीतर तक पहुँचता है और स्रोत खुलते हैं जिससे ढीले हुए विष गति कर सकें।',
        },
      },
    ],
    duration: { en: '60 minutes, plus 15 minutes steam', hi: '60 मिनट, साथ 15 मिनट स्वेदन' },
    course: { en: '7, 14 or 21 consecutive days', hi: '7, 14 अथवा 21 लगातार दिन' },
    price: { en: '₹1,600 per session · ₹9,800 for 7 days', hi: '₹1,600 प्रति सत्र · ₹9,800 सात दिन के लिए' },
    preparation: {
      en: [
        'Do not eat for at least two hours before the session.',
        'Empty the bladder beforehand — the session runs an hour without a break.',
        'Tell the therapist about any recent injury, surgery or skin lesion.',
      ],
      hi: [
        'सत्र से कम से कम दो घंटे पूर्व कुछ न खाएँ।',
        'पहले से मूत्र त्याग कर लें — सत्र एक घंटा बिना विराम चलता है।',
        'किसी भी हाल की चोट, शल्यक्रिया अथवा त्वचा घाव की जानकारी अवश्य दें।',
      ],
    },
    aftercare: {
      en: [
        'Rest for thirty minutes; do not rush straight back into traffic or work.',
        'Take a warm — never cold — shower, and leave a little oil on the skin.',
        'Eat something warm and light within the next two hours.',
      ],
      hi: [
        'तीस मिनट विश्राम करें; तुरंत यातायात अथवा काम में न लौटें।',
        'गुनगुने जल से स्नान करें — कभी ठंडे से नहीं — और त्वचा पर थोड़ा तेल रहने दें।',
        'अगले दो घंटों में कुछ गर्म एवं हल्का खाएँ।',
      ],
    },
    related: ['shirodhara', 'udvartana', 'panchakarma'],
  },

  {
    slug: 'shirodhara',
    category: 'bodywork',
    icon: 'drop',
    featured: true,
    name: { en: 'Shirodhara', hi: 'शिरोधारा' },
    sanskrit: 'Shirodhara',
    tagline: {
      en: 'A continuous stream, for a mind that will not settle',
      hi: 'अविरल धारा, उस मन के लिए जो शांत नहीं होता',
    },
    summary: {
      en: 'A steady stream of warm medicated oil poured across the forehead for thirty to forty-five minutes — the classical treatment for anxiety, insomnia and mental exhaustion.',
      hi: 'तीस से पैंतालीस मिनट तक मस्तक पर गर्म औषधीय तेल की स्थिर धारा — चिंता, अनिद्रा एवं मानसिक थकान की शास्त्रीय चिकित्सा।',
    },
    overview: {
      en: [
        'In Shirodhara, warm oil, medicated milk or buttermilk is poured in an unbroken stream onto the forehead from a fixed height, moving slowly from side to side. The rhythm and the sustained pressure on the forehead settle the nervous system in a way that is difficult to describe and easy to feel.',
        'It is our most requested therapy for people who sleep badly, think too much at night, or have been running on stress for years. Most patients fall asleep during the session itself.',
      ],
      hi: [
        'शिरोधारा में गर्म तेल, औषधीय दुग्ध अथवा तक्र को एक निश्चित ऊँचाई से मस्तक पर अविरल धारा के रूप में डाला जाता है, जो धीरे-धीरे इधर-उधर चलती है। इसकी लय एवं मस्तक पर बना रहने वाला दबाव स्नायुतंत्र को इस प्रकार शांत करता है जिसे बताना कठिन और अनुभव करना सरल है।',
        'नींद न आने, रात में अधिक सोचने अथवा वर्षों से तनाव में रहने वाले लोगों के लिए यह हमारी सर्वाधिक माँगी जाने वाली चिकित्सा है। अधिकांश रोगी सत्र के दौरान ही सो जाते हैं।',
      ],
    },
    helpsWith: {
      en: [
        'Insomnia and disturbed, non-refreshing sleep',
        'Anxiety, restlessness and racing thoughts',
        'Tension headaches and migraine',
        'Burnout and chronic mental fatigue',
        'Hair fall and scalp dryness associated with stress',
      ],
      hi: [
        'अनिद्रा एवं अशांत, अपूर्ण नींद',
        'चिंता, बेचैनी एवं दौड़ते हुए विचार',
        'तनाव जन्य सिरदर्द एवं अधकपारी',
        'मानसिक थकावट एवं दीर्घकालीन शिथिलता',
        'तनाव से जुड़ा केश पतन एवं शुष्क शिरोत्वचा',
      ],
    },
    benefits: {
      en: [
        'Quietens an overactive nervous system without sedation',
        'Deepens sleep, often measurably within three sessions',
        'Relieves the forehead and scalp tension behind many headaches',
        'Improves concentration and emotional steadiness',
      ],
      hi: [
        'बिना किसी नशीली औषधि के अति सक्रिय स्नायुतंत्र को शांत करता है',
        'नींद गहरी करता है, प्रायः तीन सत्रों में स्पष्ट अंतर',
        'अनेक सिरदर्दों के मूल — मस्तक एवं शिरोत्वचा की जकड़न — से राहत',
        'एकाग्रता एवं भावनात्मक स्थिरता बढ़ाता है',
      ],
    },
    procedure: [
      {
        title: { en: 'Head and shoulder massage', hi: 'शिरो एवं स्कंध अभ्यंग' },
        body: {
          en: 'A short massage of the head, neck and shoulders prepares the area and begins to release tension before the pouring starts.',
          hi: 'धारा आरंभ होने से पूर्व सिर, गर्दन एवं कंधों का संक्षिप्त अभ्यंग क्षेत्र को तैयार करता है और जकड़न खोलना आरंभ करता है।',
        },
      },
      {
        title: { en: 'Positioning', hi: 'स्थिति निर्धारण' },
        body: {
          en: 'You lie on the Droni table with the eyes covered and a channel set to collect the oil. The vessel is fixed roughly four inches above the forehead.',
          hi: 'आप द्रोणी पर लेटते हैं, नेत्र ढके जाते हैं और तेल एकत्र करने की व्यवस्था की जाती है। पात्र मस्तक से लगभग चार अंगुल ऊपर स्थिर किया जाता है।',
        },
      },
      {
        title: { en: 'The dhara', hi: 'धारा' },
        body: {
          en: 'Warm oil flows continuously across the forehead in a slow side-to-side rhythm for thirty to forty-five minutes, kept at an even temperature throughout.',
          hi: 'गर्म तेल तीस से पैंतालीस मिनट तक मस्तक पर धीमी लय से इधर-उधर अविरल बहता है, तापमान पूरे समय समान रखा जाता है।',
        },
      },
      {
        title: { en: 'Rest', hi: 'विश्राम' },
        body: {
          en: 'The oil is left in the hair, the head is wrapped, and you rest quietly for twenty minutes before a warm wash.',
          hi: 'तेल केशों में छोड़ दिया जाता है, सिर बाँध दिया जाता है और गुनगुने जल से धोने से पूर्व आप बीस मिनट शांत विश्राम करते हैं।',
        },
      },
    ],
    duration: { en: '45 minutes, plus rest', hi: '45 मिनट, साथ विश्राम' },
    course: { en: '7 to 14 consecutive days', hi: '7 से 14 लगातार दिन' },
    price: { en: '₹2,200 per session · ₹13,500 for 7 days', hi: '₹2,200 प्रति सत्र · ₹13,500 सात दिन के लिए' },
    preparation: {
      en: [
        'Come with clean, dry hair and no styling product.',
        'Avoid caffeine for three hours beforehand.',
        'Plan a quiet evening afterwards — this is not a therapy to follow with a meeting.',
      ],
      hi: [
        'स्वच्छ, सूखे केशों के साथ आएँ, किसी प्रसाधन के बिना।',
        'तीन घंटे पूर्व से चाय-कॉफी से बचें।',
        'बाद की संध्या शांत रखें — इस चिकित्सा के बाद बैठक उचित नहीं।',
      ],
    },
    aftercare: {
      en: [
        'Keep the head covered and stay out of wind for the rest of the day.',
        'Do not wash the hair with cold water or harsh shampoo.',
        'Avoid screens for an hour to let the effect settle.',
      ],
      hi: [
        'शेष दिन सिर ढका रखें और हवा से बचें।',
        'केश ठंडे जल अथवा तीव्र शैंपू से न धोएँ।',
        'प्रभाव स्थिर होने देने हेतु एक घंटे तक स्क्रीन से दूर रहें।',
      ],
    },
    related: ['abhyanga', 'nasya', 'consultation'],
  },

  {
    slug: 'basti',
    category: 'panchakarma',
    icon: 'flask',
    featured: false,
    name: { en: 'Basti Therapy', hi: 'बस्ति चिकित्सा' },
    sanskrit: 'Basti',
    tagline: {
      en: 'Considered half of all treatment',
      hi: 'समस्त चिकित्सा का आधा माना गया',
    },
    summary: {
      en: 'Medicated oil or decoction administered rectally — the classical texts call Basti "ardha chikitsa", half of all treatment, because of its effect on Vata disorders.',
      hi: 'औषधीय तेल अथवा काढ़े का गुदा मार्ग से प्रयोग — शास्त्र बस्ति को "अर्ध चिकित्सा" कहते हैं, क्योंकि वात विकारों पर इसका प्रभाव अद्वितीय है।',
    },
    overview: {
      en: [
        'The colon is the primary seat of Vata, and Vata is the dosha behind most chronic pain, neurological complaints and stubborn constipation. Basti works directly at that seat, which is why classical texts rate it so highly — Charaka calls it half of all treatment.',
        'Two forms are used: Anuvasana (oil-based, nourishing) and Niruha or Asthapana (decoction-based, cleansing). They are usually given in an alternating sequence over eight, sixteen or thirty days, always under supervision.',
      ],
      hi: [
        'बृहदान्त्र वात का प्रमुख स्थान है, और वात ही अधिकांश पुराने दर्द, स्नायु विकार एवं ज़िद्दी कब्ज़ का कारण है। बस्ति सीधे उसी स्थान पर कार्य करती है, इसीलिए शास्त्रों में इसका इतना महत्व है — चरक इसे समस्त चिकित्सा का आधा कहते हैं।',
        'दो प्रकार प्रयुक्त होते हैं: अनुवासन (तेल आधारित, पोषक) तथा निरूह अथवा आस्थापन (काढ़ा आधारित, शोधक)। इन्हें प्रायः आठ, सोलह अथवा तीस दिनों के क्रम में एकांतर रूप से, सदैव देखरेख में दिया जाता है।',
      ],
    },
    helpsWith: {
      en: [
        'Sciatica, lower back pain and cervical spondylosis',
        'Rheumatoid arthritis and osteoarthritis',
        'Chronic constipation and irritable bowel',
        'Neurological complaints including neuropathy',
        'Gynaecological disorders driven by Vata',
      ],
      hi: [
        'गृध्रसी, कमर दर्द एवं ग्रीवा स्पंडिलोसिस',
        'आमवात एवं संधिवात',
        'पुरानी कब्ज़ एवं संग्रहणी',
        'स्नायु संबंधी विकार, न्यूरोपैथी सहित',
        'वात जन्य स्त्री रोग',
      ],
    },
    benefits: {
      en: [
        'Acts directly on the seat of Vata rather than on symptoms',
        'Relieves chronic pain that has not responded to oral medicine alone',
        'Restores normal bowel rhythm without habit-forming laxatives',
        'Nourishes the tissues when the oil-based form is used',
      ],
      hi: [
        'लक्षणों पर नहीं, सीधे वात के स्थान पर कार्य करती है',
        'ऐसे पुराने दर्द में राहत जो केवल औषधि से ठीक न हुआ हो',
        'बिना आदत बनाने वाले जुलाब के मल प्रवृत्ति सामान्य करती है',
        'तेल आधारित रूप में ऊतकों का पोषण करती है',
      ],
    },
    procedure: [
      {
        title: { en: 'Assessment', hi: 'आकलन' },
        body: {
          en: 'The doctor confirms the type, the formulation and the quantity, and checks that there is no contraindication such as acute fever or diarrhoea.',
          hi: 'चिकित्सक प्रकार, योग एवं मात्रा निर्धारित करते हैं और देखते हैं कि ज्वर या अतिसार जैसी कोई निषेध स्थिति तो नहीं।',
        },
      },
      {
        title: { en: 'Local oleation', hi: 'स्थानिक स्नेहन' },
        body: {
          en: 'Abhyanga and steam over the abdomen and lower back prepare the area and relax the tissues before administration.',
          hi: 'प्रयोग से पूर्व उदर एवं कटि पर अभ्यंग तथा स्वेदन क्षेत्र को तैयार करते और ऊतकों को शिथिल करते हैं।',
        },
      },
      {
        title: { en: 'Administration', hi: 'बस्ति प्रयोग' },
        body: {
          en: 'The prepared medicine, warmed to body temperature, is administered slowly while you lie in the left lateral position. This takes only a few minutes.',
          hi: 'शरीर के तापमान तक गर्म की गई औषधि धीरे-धीरे दी जाती है, जब आप बायीं करवट लेटे होते हैं। इसमें कुछ ही मिनट लगते हैं।',
        },
      },
      {
        title: { en: 'Retention and observation', hi: 'धारण एवं निरीक्षण' },
        body: {
          en: 'You rest while the medicine is retained for the prescribed period. The doctor records the return and adjusts the next day’s dose accordingly.',
          hi: 'निर्धारित समय तक औषधि धारण करते हुए आप विश्राम करते हैं। चिकित्सक प्रत्यागमन का विवरण लेकर अगले दिन की मात्रा निर्धारित करते हैं।',
        },
      },
    ],
    duration: { en: '45–60 minutes including preparation', hi: 'तैयारी सहित 45–60 मिनट' },
    course: { en: 'Yoga Basti 8 days · Kala Basti 16 days', hi: 'योग बस्ति 8 दिन · काल बस्ति 16 दिन' },
    price: { en: '₹1,900 per sitting · ₹13,500 for 8 days', hi: '₹1,900 प्रति बार · ₹13,500 आठ दिन के लिए' },
    preparation: {
      en: [
        'Anuvasana Basti is given after food; Niruha Basti on an empty stomach — follow the timing you are given exactly.',
        'Empty the bowels naturally before arriving if you can.',
        'Report any fever, loose motion or acute illness before the session — it must be postponed.',
      ],
      hi: [
        'अनुवासन बस्ति भोजन के बाद और निरूह बस्ति खाली पेट दी जाती है — बताए गए समय का ठीक पालन करें।',
        'यदि संभव हो तो आने से पूर्व स्वाभाविक रूप से मल त्याग कर लें।',
        'ज्वर, पतले दस्त अथवा किसी तीव्र रोग की सूचना पहले दें — ऐसे में सत्र स्थगित करना होगा।',
      ],
    },
    aftercare: {
      en: [
        'Rest lying down until the doctor confirms the session is complete.',
        'Eat warm, light, freshly cooked food for the rest of the day.',
        'Avoid travel, cold exposure and daytime sleep during the course.',
      ],
      hi: [
        'जब तक चिकित्सक सत्र पूर्ण न बताएँ, लेटे रहकर विश्राम करें।',
        'शेष दिन गर्म, हल्का एवं ताज़ा बना भोजन लें।',
        'क्रम के दौरान यात्रा, ठंड एवं दिवास्वप्न से बचें।',
      ],
    },
    related: ['panchakarma', 'kati-basti', 'consultation'],
  },

  {
    slug: 'nasya',
    category: 'panchakarma',
    icon: 'leaf',
    featured: false,
    name: { en: 'Nasya', hi: 'नस्य' },
    sanskrit: 'Nasya',
    tagline: {
      en: 'The nose is the doorway to the head',
      hi: 'नासा हि शिरसो द्वारम्',
    },
    summary: {
      en: 'Medicated oil or juice administered through the nostrils to clear and treat everything above the collarbone — sinuses, headaches, and disorders of the head and neck.',
      hi: 'नासिका द्वारा औषधीय तेल अथवा स्वरस का प्रयोग, जिससे कंठ से ऊपर के सभी विकार — साइनस, सिरदर्द तथा शिरो-ग्रीवा रोग — शुद्ध एवं उपचारित होते हैं।',
    },
    overview: {
      en: [
        '"Nasa hi shiraso dwaram" — the nose is the doorway to the head. Ayurveda treats the head, sinuses, eyes, ears and throat through the nasal passage, because medicine delivered there reaches the region directly.',
        'It is a short procedure, usually ten to fifteen minutes, but it is one of the five Panchakarma actions and is given as a proper course rather than a one-off, most often for sinusitis, migraine and cervical complaints.',
      ],
      hi: [
        '"नासा हि शिरसो द्वारम्" — नासिका सिर का द्वार है। आयुर्वेद सिर, साइनस, नेत्र, कर्ण एवं कंठ का उपचार नासिका मार्ग से करता है, क्योंकि वहाँ दी गई औषधि सीधे उस क्षेत्र तक पहुँचती है।',
        'यह छोटी प्रक्रिया है, प्रायः दस से पंद्रह मिनट की, किंतु यह पंचकर्म की पाँच क्रियाओं में से एक है और एक बार नहीं, पूरे क्रम के रूप में दी जाती है — प्रायः साइनस, अधकपारी एवं ग्रीवा विकारों हेतु।',
      ],
    },
    helpsWith: {
      en: [
        'Chronic sinusitis and nasal blockage',
        'Migraine and recurring headaches',
        'Cervical spondylosis and neck stiffness',
        'Allergic rhinitis and loss of smell',
        'Premature greying and hair fall',
      ],
      hi: [
        'पुराना साइनस एवं नासिका अवरोध',
        'अधकपारी एवं बार-बार होने वाला सिरदर्द',
        'ग्रीवा स्पंडिलोसिस एवं गर्दन की जकड़न',
        'एलर्जिक राइनाइटिस एवं गंध शक्ति का ह्रास',
        'असमय केश श्वेत होना एवं केश पतन',
      ],
    },
    benefits: {
      en: [
        'Clears the sinuses without dependence on decongestant sprays',
        'Reduces the frequency and severity of migraine attacks',
        'Improves clarity of the senses — smell, sight and hearing',
        'Relieves the neck and shoulder tension linked to head complaints',
      ],
      hi: [
        'बिना नासिका स्प्रे पर निर्भर हुए साइनस साफ़ करता है',
        'अधकपारी के आक्रमण की आवृत्ति एवं तीव्रता घटाता है',
        'इंद्रियों की स्पष्टता बढ़ाता है — गंध, दृष्टि एवं श्रवण',
        'सिर के विकारों से जुड़ी गर्दन एवं कंधे की जकड़न में राहत',
      ],
    },
    procedure: [
      {
        title: { en: 'Face and neck massage', hi: 'मुख एवं ग्रीवा अभ्यंग' },
        body: {
          en: 'Gentle massage over the face, forehead, nose and neck, followed by mild steam to soften and loosen the accumulated Kapha.',
          hi: 'मुख, ललाट, नासिका एवं ग्रीवा पर मृदु अभ्यंग, तत्पश्चात हल्का स्वेदन जिससे संचित कफ ढीला होता है।',
        },
      },
      {
        title: { en: 'Positioning', hi: 'स्थिति निर्धारण' },
        body: {
          en: 'You lie down with the head tilted slightly back so the medicine can travel along the nasal passage rather than run out.',
          hi: 'आप लेटते हैं और सिर थोड़ा पीछे झुकाया जाता है ताकि औषधि बाहर न बहकर नासिका मार्ग में जाए।',
        },
      },
      {
        title: { en: 'Instillation', hi: 'औषधि प्रयोग' },
        body: {
          en: 'Prescribed drops of warm medicated oil — commonly Anu Taila or Shadbindu Taila — are placed in each nostril while you inhale gently.',
          hi: 'निर्धारित मात्रा में गर्म औषधीय तेल — प्रायः अणु तैल अथवा षड्बिंदु तैल — प्रत्येक नासिका छिद्र में डाला जाता है और आप धीरे से श्वास लेते हैं।',
        },
      },
      {
        title: { en: 'Clearing', hi: 'निष्कासन' },
        body: {
          en: 'You are asked to spit out anything that reaches the throat, and warm water gargling follows. Expect the sinuses to run for a while — that is the point.',
          hi: 'कंठ में जो भी आए उसे थूकने को कहा जाता है, फिर गर्म जल से गरारा कराया जाता है। कुछ समय नाक बहना स्वाभाविक है — यही उद्देश्य है।',
        },
      },
    ],
    duration: { en: '30 minutes including preparation', hi: 'तैयारी सहित 30 मिनट' },
    course: { en: '7 or 14 consecutive mornings', hi: '7 अथवा 14 लगातार प्रातःकाल' },
    price: { en: '₹900 per session · ₹5,600 for 7 days', hi: '₹900 प्रति सत्र · ₹5,600 सात दिन के लिए' },
    preparation: {
      en: [
        'Nasya is given in the morning, at least two hours after a light breakfast.',
        'Do not use any nasal spray on the day of the session.',
        'Tell the doctor if you have a fever, a blocked ear or are menstruating — it may be deferred.',
      ],
      hi: [
        'नस्य प्रातःकाल दिया जाता है, हल्के जलपान के कम से कम दो घंटे बाद।',
        'सत्र के दिन कोई नासिका स्प्रे प्रयोग न करें।',
        'ज्वर, कान बंद होना अथवा मासिक धर्म की स्थिति में चिकित्सक को बताएँ — इसे टाला जा सकता है।',
      ],
    },
    aftercare: {
      en: [
        'Do not go out into wind, dust or air conditioning for two hours.',
        'Avoid cold water, cold drinks and head bath for the rest of the day.',
        'A mild headache or nasal discharge on the first day is expected and settles.',
      ],
      hi: [
        'दो घंटे तक हवा, धूल अथवा वातानुकूलन में न जाएँ।',
        'शेष दिन ठंडा जल, ठंडे पेय एवं सिर स्नान से बचें।',
        'पहले दिन हल्का सिरदर्द अथवा नाक बहना स्वाभाविक है और स्वयं शांत हो जाता है।',
      ],
    },
    related: ['shirodhara', 'panchakarma', 'consultation'],
  },

  {
    slug: 'kati-basti',
    category: 'specialty',
    icon: 'spine',
    featured: true,
    name: { en: 'Kati Basti & Janu Basti', hi: 'कटि बस्ति एवं जानु बस्ति' },
    sanskrit: 'Kati / Janu Basti',
    tagline: {
      en: 'Warm oil held exactly where the pain is',
      hi: 'गर्म तेल, ठीक वहीं जहाँ दर्द है',
    },
    summary: {
      en: 'Warm medicated oil pooled inside a dough ring over the lower back or knee for thirty minutes — targeted relief for localised, long-standing joint and spinal pain.',
      hi: 'कमर अथवा घुटने पर आटे के घेरे में तीस मिनट तक गर्म औषधीय तेल रोका जाता है — स्थानिक, पुराने संधि एवं मेरुदंड दर्द में लक्षित राहत।',
    },
    overview: {
      en: [
        'These are localised oil-retention therapies. A ring of black gram dough is built on the lower back (Kati Basti), the knee (Janu Basti), the neck (Greeva Basti) or over the heart (Hridaya Basti), and warm medicated oil is poured in and kept at temperature for about half an hour.',
        'Because the oil sits directly over the affected joint at a sustained temperature, penetration is far deeper than massage alone achieves. It is our most effective single therapy for disc-related back pain and early osteoarthritis of the knee.',
      ],
      hi: [
        'ये स्थानिक तेल-धारण चिकित्साएँ हैं। उड़द के आटे का घेरा कमर (कटि बस्ति), घुटने (जानु बस्ति), गर्दन (ग्रीवा बस्ति) अथवा हृदय स्थान (हृदय बस्ति) पर बनाया जाता है, और उसमें गर्म औषधीय तेल डालकर लगभग आधा घंटा उसी तापमान पर रखा जाता है।',
        'चूँकि तेल सीधे प्रभावित संधि पर स्थिर तापमान में रहता है, इसका प्रवेश केवल अभ्यंग से कहीं अधिक गहरा होता है। डिस्क जन्य कमर दर्द एवं घुटने के प्रारंभिक संधिवात में यह हमारी सर्वाधिक प्रभावी एकल चिकित्सा है।',
      ],
    },
    helpsWith: {
      en: [
        'Lumbar disc prolapse and chronic lower back pain',
        'Osteoarthritis of the knee, especially early stages',
        'Cervical spondylosis and neck stiffness',
        'Sciatica and referred leg pain',
        'Stiffness after long hours of sitting or driving',
      ],
      hi: [
        'कटि डिस्क विकार एवं पुराना कमर दर्द',
        'घुटने का संधिवात, विशेषकर प्रारंभिक अवस्था में',
        'ग्रीवा स्पंडिलोसिस एवं गर्दन की जकड़न',
        'गृध्रसी एवं पैर तक जाने वाला दर्द',
        'लंबे समय बैठने अथवा वाहन चलाने से होने वाली जकड़न',
      ],
    },
    benefits: {
      en: [
        'Relief that is felt locally, often from the second or third session',
        'Improves flexibility of the spine and joint without manipulation',
        'Nourishes and strengthens the ligaments around the joint',
        'Reduces the need for regular painkillers in many patients',
      ],
      hi: [
        'स्थानिक राहत, प्रायः दूसरे या तीसरे सत्र से ही अनुभव होती है',
        'बिना किसी झटके के मेरुदंड एवं संधि का लचीलापन बढ़ाता है',
        'संधि के आसपास की स्नायुओं को पोषण एवं बल देता है',
        'अनेक रोगियों में नियमित दर्द निवारक की आवश्यकता घटती है',
      ],
    },
    procedure: [
      {
        title: { en: 'Building the ring', hi: 'घेरा बनाना' },
        body: {
          en: 'A ring of black gram dough is shaped and sealed over the affected area so it can hold oil without leaking.',
          hi: 'प्रभावित स्थान पर उड़द के आटे का घेरा बनाकर बंद किया जाता है ताकि वह बिना बहे तेल रोक सके।',
        },
      },
      {
        title: { en: 'Filling', hi: 'तेल भरना' },
        body: {
          en: 'Warm medicated oil — usually Sahacharadi or Mahanarayana — is poured in to fill the well.',
          hi: 'गर्म औषधीय तेल — प्रायः सहचरादि अथवा महानारायण — डालकर घेरा भरा जाता है।',
        },
      },
      {
        title: { en: 'Maintaining temperature', hi: 'तापमान बनाए रखना' },
        body: {
          en: 'As the oil cools it is drawn off and replaced with fresh warm oil, keeping the temperature constant for twenty-five to thirty minutes.',
          hi: 'तेल ठंडा होते ही निकालकर ताज़ा गर्म तेल डाला जाता है, जिससे पच्चीस से तीस मिनट तापमान स्थिर रहता है।',
        },
      },
      {
        title: { en: 'Massage and steam', hi: 'अभ्यंग एवं स्वेदन' },
        body: {
          en: 'The dough is removed and the area is massaged and given localised steam to complete the treatment.',
          hi: 'घेरा हटाकर उस स्थान पर अभ्यंग एवं स्थानिक स्वेदन कर चिकित्सा पूर्ण की जाती है।',
        },
      },
    ],
    duration: { en: '45 minutes', hi: '45 मिनट' },
    course: { en: '7 to 14 consecutive days', hi: '7 से 14 लगातार दिन' },
    price: { en: '₹1,400 per session · ₹8,500 for 7 days', hi: '₹1,400 प्रति सत्र · ₹8,500 सात दिन के लिए' },
    preparation: {
      en: [
        'Bring any X-ray or MRI report of the affected joint or spine.',
        'Wear loose clothing that allows access to the lower back or knee.',
        'Do not apply any pain balm or spray on the area that morning.',
      ],
      hi: [
        'प्रभावित संधि अथवा मेरुदंड की कोई भी एक्स-रे या एमआरआई रिपोर्ट साथ लाएँ।',
        'ढीले वस्त्र पहनें जिससे कमर अथवा घुटने तक पहुँच सुगम हो।',
        'उस प्रातः उस स्थान पर कोई दर्द निवारक बाम या स्प्रे न लगाएँ।',
      ],
    },
    aftercare: {
      en: [
        'Avoid bending, lifting and long drives for the rest of the day.',
        'Keep the area warm and covered; no cold water on it.',
        'Do the prescribed strengthening exercises only once the course is complete.',
      ],
      hi: [
        'शेष दिन झुकने, भार उठाने एवं लंबी यात्रा से बचें।',
        'उस स्थान को गर्म एवं ढका रखें; उस पर ठंडा जल न डालें।',
        'निर्धारित बलवर्धक व्यायाम क्रम पूर्ण होने के बाद ही आरंभ करें।',
      ],
    },
    related: ['abhyanga', 'basti', 'panchakarma'],
  },

  {
    slug: 'udvartana',
    category: 'bodywork',
    icon: 'sparkles',
    featured: false,
    name: { en: 'Udvartana', hi: 'उद्वर्तन' },
    sanskrit: 'Udvartana',
    tagline: {
      en: 'Herbal powder massage for Kapha and weight',
      hi: 'कफ एवं स्थौल्य हेतु औषधीय चूर्ण मर्दन',
    },
    summary: {
      en: 'A vigorous upward massage using warm herbal powders instead of oil — the classical treatment for excess Kapha, sluggish metabolism and stubborn weight.',
      hi: 'तेल के स्थान पर गर्म औषधीय चूर्ण से किया जाने वाला ऊर्ध्वगामी सशक्त मर्दन — बढ़े हुए कफ, मंद चयापचय एवं ज़िद्दी स्थौल्य की शास्त्रीय चिकित्सा।',
    },
    overview: {
      en: [
        'Udvartana reverses the direction and the medium of Abhyanga. Instead of oil applied downward, dry or lightly oiled herbal powders — Triphala, Kolakulathadi and others — are worked firmly upward, against the direction of the hair follicles.',
        'The friction generates heat, stimulates the subcutaneous fat and improves lymphatic drainage. It is prescribed as part of a weight management or metabolic programme, never on its own as a cosmetic treatment.',
      ],
      hi: [
        'उद्वर्तन अभ्यंग की दिशा एवं माध्यम दोनों को उलट देता है। नीचे की ओर तेल लगाने के बजाय सूखे अथवा हल्के तैलयुक्त औषधीय चूर्ण — त्रिफला, कोलकुलत्थादि आदि — रोमकूपों की विपरीत दिशा में ऊपर की ओर दृढ़ता से रगड़े जाते हैं।',
        'इस घर्षण से ऊष्मा उत्पन्न होती है, मेद धातु उत्तेजित होती है और लसीका प्रवाह सुधरता है। यह भार प्रबंधन अथवा चयापचय कार्यक्रम के अंग रूप में दिया जाता है, कभी अकेले सौंदर्य उपचार के रूप में नहीं।',
      ],
    },
    helpsWith: {
      en: [
        'Excess weight with a sluggish metabolism',
        'Cellulite and heaviness in the limbs',
        'Kapha-type lethargy and daytime drowsiness',
        'Poor skin texture and blocked pores',
        'Fluid retention and puffiness',
      ],
      hi: [
        'मंद चयापचय के साथ बढ़ा हुआ भार',
        'शरीर में भारीपन एवं मेद संचय',
        'कफ जन्य आलस्य एवं दिन में नींद',
        'त्वचा की खुरदुरी बनावट एवं बंद रोमछिद्र',
        'शरीर में जल संचय एवं सूजन',
      ],
    },
    benefits: {
      en: [
        'Stimulates metabolism and mobilises stored Kapha',
        'Firms and tones the skin without any cosmetic product',
        'Reduces the heaviness and lethargy of a Kapha imbalance',
        'Improves lymphatic drainage and circulation',
      ],
      hi: [
        'चयापचय को उत्तेजित कर संचित कफ को गतिशील करता है',
        'बिना किसी प्रसाधन के त्वचा को कसाव एवं निखार देता है',
        'कफ असंतुलन के भारीपन एवं आलस्य को घटाता है',
        'लसीका प्रवाह एवं रक्त संचार सुधारता है',
      ],
    },
    procedure: [
      {
        title: { en: 'Powder preparation', hi: 'चूर्ण तैयारी' },
        body: {
          en: 'The prescribed herbal powder is warmed. For dry skin it is mixed with a small quantity of oil; for heavy Kapha it is used dry.',
          hi: 'निर्धारित औषधीय चूर्ण गर्म किया जाता है। रूखी त्वचा हेतु उसमें थोड़ा तेल मिलाया जाता है; अधिक कफ में उसे सूखा ही प्रयोग करते हैं।',
        },
      },
      {
        title: { en: 'Upward strokes', hi: 'ऊर्ध्वगामी मर्दन' },
        body: {
          en: 'Two therapists work the powder upward over the limbs and trunk with firm, rhythmic pressure for about forty minutes.',
          hi: 'दो चिकित्सक लगभग चालीस मिनट तक दृढ़, लयबद्ध दबाव से हाथ-पैरों एवं धड़ पर चूर्ण को ऊपर की ओर रगड़ते हैं।',
        },
      },
      {
        title: { en: 'Steam', hi: 'स्वेदन' },
        body: {
          en: 'Herbal steam follows, opening the pores and helping the mobilised Kapha leave the body through sweat.',
          hi: 'उसके बाद औषधीय स्वेदन होता है, जिससे रोमछिद्र खुलते हैं और गतिशील हुआ कफ स्वेद द्वारा बाहर निकलता है।',
        },
      },
      {
        title: { en: 'Warm wash', hi: 'गुनगुना स्नान' },
        body: {
          en: 'A warm shower with green gram flour rather than soap removes the powder and leaves the skin clean and smooth.',
          hi: 'साबुन के स्थान पर मूँग के आटे से गुनगुना स्नान चूर्ण हटाता है और त्वचा स्वच्छ एवं कोमल छोड़ता है।',
        },
      },
    ],
    duration: { en: '50 minutes, plus steam', hi: '50 मिनट, साथ स्वेदन' },
    course: { en: '14 to 28 days alongside diet correction', hi: 'आहार सुधार के साथ 14 से 28 दिन' },
    price: { en: '₹1,500 per session · ₹18,900 for 14 days', hi: '₹1,500 प्रति सत्र · ₹18,900 चौदह दिन के लिए' },
    preparation: {
      en: [
        'Come on an empty stomach or at least three hours after eating.',
        'Not suitable during pregnancy, or over broken or inflamed skin.',
        'This therapy works only alongside dietary correction — expect that conversation.',
      ],
      hi: [
        'खाली पेट अथवा भोजन के कम से कम तीन घंटे बाद आएँ।',
        'गर्भावस्था में अथवा कटी-फटी या सूजी हुई त्वचा पर उपयुक्त नहीं।',
        'यह चिकित्सा केवल आहार सुधार के साथ ही कार्य करती है — इस चर्चा के लिए तैयार रहें।',
      ],
    },
    aftercare: {
      en: [
        'Drink warm water through the day, not cold.',
        'Avoid curd, cheese and heavy sweets, which rebuild Kapha immediately.',
        'Some light exercise the same evening improves the result.',
      ],
      hi: [
        'दिन भर गुनगुना जल पिएँ, ठंडा नहीं।',
        'दही, पनीर एवं भारी मिष्ठान से बचें, जो कफ तुरंत पुनः बढ़ाते हैं।',
        'उसी संध्या हल्का व्यायाम परिणाम बेहतर करता है।',
      ],
    },
    related: ['abhyanga', 'consultation', 'panchakarma'],
  },
];

export const serviceCategories: {
  id: ServiceCategory;
  labelKey: 'services.category.consultation' | 'services.category.panchakarma' | 'services.category.bodywork' | 'services.category.specialty';
}[] = [
  { id: 'consultation', labelKey: 'services.category.consultation' },
  { id: 'panchakarma', labelKey: 'services.category.panchakarma' },
  { id: 'bodywork', labelKey: 'services.category.bodywork' },
  { id: 'specialty', labelKey: 'services.category.specialty' },
];

export const featuredServices = services.filter((s) => s.featured);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
