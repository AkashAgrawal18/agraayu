/**
 * Every piece of interface text on the site.
 *
 * `en` is the source of truth: `hi` is typed as `Record<keyof typeof en, string>`,
 * so if you add an English key TypeScript will refuse to build until the Hindi
 * translation exists too. Longer, structured content (services, doctors, FAQs,
 * testimonials) lives in `src/data/` instead.
 */

const en = {
  // ── Navigation ────────────────────────────────────────────────────────────
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.services': 'Therapies',
  'nav.doctors': 'Our Doctors',
  'nav.testimonials': 'Testimonials',
  'nav.gallery': 'Gallery',
  'nav.blog': 'Journal',
  'nav.faq': 'FAQ',
  'nav.contact': 'Contact',
  'nav.appointment': 'Book Appointment',
  'nav.privacy': 'Privacy & Terms',
  'nav.menu': 'Menu',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',
  'nav.sections': 'Explore',
  'nav.company': 'Clinic',

  // ── Shared actions ────────────────────────────────────────────────────────
  'action.book': 'Book an appointment',
  'action.bookShort': 'Book now',
  'action.whatsapp': 'Book on WhatsApp',
  'action.call': 'Call the clinic',
  'action.email': 'Email us',
  'action.readMore': 'Read more',
  'action.learnMore': 'Learn more',
  'action.viewAll': 'View all',
  'action.viewAllServices': 'View all therapies',
  'action.viewAllPosts': 'Read the journal',
  'action.directions': 'Get directions',
  'action.viewOnMap': 'View on Google Maps',
  'action.backToBlog': 'Back to the journal',
  'action.backToServices': 'Back to all therapies',
  'action.skip': 'Skip to main content',

  // ── Theme & language ──────────────────────────────────────────────────────
  'theme.toggle': 'Switch between light and dark theme',
  'lang.switch': 'Switch language',
  'lang.toEnglish': 'Read this page in English',
  'lang.toHindi': 'इस पृष्ठ को हिन्दी में पढ़ें',

  // ── Home ──────────────────────────────────────────────────────────────────
  'home.title': 'Agraayu Holistic Ayurveda & Panchkarma Centre',
  'home.description':
    'A classical Ayurvedic clinic offering Panchakarma, personalised herbal treatment and lifestyle guidance. Consult experienced BAMS and MD (Ayurveda) doctors.',
  'home.hero.eyebrow': 'Rooted in classical Ayurveda',
  'home.hero.title': 'Healing that treats the cause, not just the symptom',
  'home.hero.subtitle':
    'Personalised Ayurvedic care built around your constitution — authentic Panchakarma therapies, classical herbal formulations and practical daily-life guidance from doctors who take the time to listen.',
  'home.hero.trustNote': 'Consultations in Hindi and English · Same-week appointments',

  'home.intro.eyebrow': 'Why Ayurveda',
  'home.intro.title': 'A 5,000-year-old system, practised the way the texts intended',
  'home.intro.body':
    'Ayurveda does not treat a disease in isolation. It looks at your digestion, your sleep, your season of life and the balance of your doshas, then corrects what has gone astray. Our approach stays close to the classical texts — the Charaka Samhita and Ashtanga Hridayam — while using modern diagnostics wherever they help us see more clearly.',
  'home.intro.point1.title': 'Diagnosis before prescription',
  'home.intro.point1.body':
    'Every first visit begins with a full Prakriti and Nadi Pariksha assessment. Nothing is prescribed until we understand your constitution.',
  'home.intro.point2.title': 'Classical, in-house medicines',
  'home.intro.point2.body':
    'Our formulations are prepared to classical specifications and tested for heavy metals, so you know exactly what you are taking.',
  'home.intro.point3.title': 'Treatment you can sustain',
  'home.intro.point3.body':
    'Diet and routine advice is written for the life you actually live — your work hours, your kitchen, your budget.',

  'home.services.eyebrow': 'Our therapies',
  'home.services.title': 'Treatments offered at the clinic',
  'home.services.subtitle':
    'From complete Panchakarma programmes to focused single therapies, each treatment is prescribed only after consultation.',

  'home.doshas.eyebrow': 'The three doshas',
  'home.doshas.title': 'Understanding your constitution',
  'home.doshas.subtitle':
    'Vata, Pitta and Kapha are the three functional energies that govern the body. Health is their balance; illness is their disturbance. Your unique ratio is your Prakriti.',
  'home.doshas.balance': 'When balanced',
  'home.doshas.aggravated': 'When aggravated',

  'home.doctors.eyebrow': 'Meet the team',
  'home.doctors.title': 'Doctors who take the time to listen',
  'home.doctors.subtitle':
    'Every consultation at Agraayu is at least forty minutes. Qualified, registered practitioners — never an assistant.',

  'home.testimonials.eyebrow': 'Patient stories',
  'home.testimonials.title': 'What our patients say',
  'home.testimonials.subtitle':
    'Outcomes vary from person to person. These are real experiences shared with permission.',

  'home.journal.eyebrow': 'From the journal',
  'home.journal.title': 'Ayurveda you can use at home',
  'home.journal.subtitle': 'Seasonal routines, diet notes and explanations of the therapies we offer.',

  'home.cta.title': 'Not sure which treatment you need?',
  'home.cta.body':
    'Start with a consultation. We will assess your constitution, explain what is out of balance and recommend a plan — with no obligation to begin treatment the same day.',

  // ── About ─────────────────────────────────────────────────────────────────
  'about.title': 'About the Clinic',
  'about.description':
    'Learn about Agraayu Ayurveda — our philosophy, our Panchakarma facility, our practitioners and the standards we hold ourselves to.',
  'about.hero.eyebrow': 'About us',
  'about.hero.title': 'A clinic built around unhurried, classical care',
  'about.hero.subtitle':
    'Agraayu began when a team of experienced Ayurvedic specialists, having worked across India for several years, recognized a growing need for authentic Panchakarma therapy in Raipur. United by a shared vision of healthier living, they came together to create Agraayu—a space dedicated to traditional Ayurvedic healing, personalized care, and lasting well-being.',
  'about.story.eyebrow': 'Our story',
  'about.story.title': 'How Agraayu started',
  'about.philosophy.eyebrow': 'Our philosophy',
  'about.philosophy.title': 'What we believe about healing',
  'about.facility.eyebrow': 'The facility',
  'about.facility.title': 'Purpose-built for Panchakarma',
  'about.facility.subtitle':
    'Therapy rooms, a steam chamber, a dedicated Shirodhara suite and an in-house dispensary — all under one roof.',
  'about.values.eyebrow': 'Our standards',
  'about.values.title': 'The promises we hold ourselves to',
  'about.credentials.title': 'Registrations & affiliations',

  // ── Services ──────────────────────────────────────────────────────────────
  'services.title': 'Ayurvedic Therapies & Treatments',
  'services.description':
    'Panchakarma, Abhyanga, Shirodhara, Basti, Nasya and more — authentic Ayurvedic therapies prescribed after a full constitutional assessment.',
  'services.hero.eyebrow': 'Therapies',
  'services.hero.title': 'Treatments offered at Agraayu',
  'services.hero.subtitle':
    'Each therapy below is performed by trained therapists under doctor supervision, using medicated oils prepared in our own dispensary. Prices are indicative — your final plan depends on your consultation.',
  'services.detail.overview': 'About this therapy',
  'services.detail.helpsWith': 'Commonly recommended for',
  'services.detail.benefits': 'What it does',
  'services.detail.procedure': 'How the session works',
  'services.detail.duration': 'Session length',
  'services.detail.course': 'Typical course',
  'services.detail.price': 'Indicative price',
  'services.detail.preparation': 'Before your session',
  'services.detail.aftercare': 'After your session',
  'services.detail.related': 'Often combined with',
  'services.detail.cta.title': 'Ready to begin this therapy?',
  'services.detail.cta.body':
    'This treatment is prescribed only after a consultation, so we can confirm it suits your constitution and current condition.',
  'services.category.panchakarma': 'Panchakarma',
  'services.category.bodywork': 'Bodywork & massage',
  'services.category.consultation': 'Consultation & diagnostics',
  'services.category.specialty': 'Specialty programmes',

  // ── Doctors ───────────────────────────────────────────────────────────────
  'doctors.title': 'Our Ayurvedic Doctors',
  'doctors.description':
    'Meet the registered BAMS and MD (Ayurveda) practitioners at Agraayu Ayurveda, their specialities and consulting hours.',
  'doctors.hero.eyebrow': 'Our doctors',
  'doctors.hero.title': 'Qualified, registered, and genuinely unhurried',
  'doctors.hero.subtitle':
    'You will always be seen by a qualified physician. First consultations run for forty to sixty minutes.',
  'doctors.label.qualifications': 'Qualifications',
  'doctors.label.experience': 'Experience',
  'doctors.label.specialities': 'Specialities',
  'doctors.label.languages': 'Speaks',
  'doctors.label.availability': 'Consulting hours',
  'doctors.label.registration': 'Registration',
  'doctors.years': 'years',
  'doctors.bookWith': 'Book with',

  // ── Testimonials ──────────────────────────────────────────────────────────
  'testimonials.title': 'Patient Testimonials',
  'testimonials.description':
    'Read what patients say about their treatment at Agraayu Ayurveda — recovery stories from Panchakarma, chronic pain and digestive care.',
  'testimonials.hero.eyebrow': 'Patient stories',
  'testimonials.hero.title': 'In our patients’ own words',
  'testimonials.hero.subtitle':
    'Shared with permission. Ayurvedic treatment is individual — results differ from person to person, and none of these are a promise of outcome.',
  'testimonials.treatedFor': 'Treated for',
  'testimonials.disclaimer':
    'These accounts are personal experiences, not clinical evidence. Please consult a doctor before starting any treatment.',

  // ── Gallery ───────────────────────────────────────────────────────────────
  'gallery.title': 'Clinic Gallery',
  'gallery.description':
    'A look inside Agraayu Ayurveda — our consultation rooms, Panchakarma therapy suites, herb dispensary and healing garden.',
  'gallery.hero.eyebrow': 'Gallery',
  'gallery.hero.title': 'A look inside the clinic',
  'gallery.posters.title': 'Health awareness posts',
  'gallery.posters.subtitle': 'What we publish on Facebook and Instagram, in Hindi, for anyone to read.',
  'gallery.hero.subtitle':
    'Calm, clean, and built for treatment. Visitors are welcome to look around before booking anything.',

  // ── Blog ──────────────────────────────────────────────────────────────────
  'blog.title': 'Ayurveda Journal',
  'blog.description':
    'Articles on seasonal routines, Ayurvedic diet, Panchakarma and daily habits — written by the doctors at Agraayu Ayurveda.',
  'blog.hero.eyebrow': 'The journal',
  'blog.hero.title': 'Ayurveda you can actually use',
  'blog.hero.subtitle':
    'Practical writing from our doctors on food, seasons, sleep and the therapies we practise.',
  'blog.readingTime': 'min read',
  'blog.publishedOn': 'Published',
  'blog.updatedOn': 'Updated',
  'blog.by': 'By',
  'blog.allTags': 'All topics',
  'blog.related': 'More from the journal',
  'blog.empty': 'No articles have been published yet. Please check back soon.',
  'blog.tagged': 'Tagged',

  // ── Appointment ───────────────────────────────────────────────────────────
  'appointment.title': 'Book an Appointment',
  'appointment.description':
    'Request an appointment at Agraayu Ayurveda. Send your details over WhatsApp and our front desk will confirm your slot.',
  'appointment.hero.eyebrow': 'Appointments',
  'appointment.hero.title': 'Book your consultation',
  'appointment.hero.subtitle':
    'Fill in the form and it will open WhatsApp with your details already written out. Our front desk confirms every request within one working day.',
  'appointment.form.title': 'Appointment request',
  'appointment.form.name': 'Full name',
  'appointment.form.namePlaceholder': 'e.g. Ananya Sharma',
  'appointment.form.phone': 'Mobile number',
  'appointment.form.phonePlaceholder': '10-digit mobile number',
  'appointment.form.phoneHint': 'We confirm appointments on this number over WhatsApp.',
  'appointment.form.service': 'What are you booking?',
  'appointment.form.servicePlaceholder': 'Select a therapy or consultation',
  'appointment.form.doctor': 'Preferred doctor',
  'appointment.form.doctorAny': 'No preference',
  'appointment.form.date': 'Preferred date',
  'appointment.form.time': 'Preferred time',
  'appointment.form.timeMorning': 'Morning (9 am – 12 pm)',
  'appointment.form.timeAfternoon': 'Afternoon (12 pm – 4 pm)',
  'appointment.form.timeEvening': 'Evening (4 pm – 7 pm)',
  'appointment.form.notes': 'Anything we should know?',
  'appointment.form.notesPlaceholder':
    'Briefly describe your concern, how long you have had it, and any medication you are taking.',
  'appointment.form.optional': 'optional',
  'appointment.form.required': 'required',
  'appointment.form.submit': 'Send request on WhatsApp',
  'appointment.form.emailInstead': 'Prefer email? Send the same details to',
  'appointment.form.privacy':
    'Nothing is stored on this website. Your details go straight into a WhatsApp message that you send yourself.',
  'appointment.form.errorRequired': 'Please fill in this field.',
  'appointment.form.errorPhone': 'Please enter a valid 10-digit Indian mobile number.',
  'appointment.form.opening': 'Opening WhatsApp…',
  'appointment.steps.title': 'What happens next',
  'appointment.steps.1.title': 'You send the request',
  'appointment.steps.1.body': 'The form opens WhatsApp with your details filled in. Review it and hit send.',
  'appointment.steps.2.title': 'We confirm the slot',
  'appointment.steps.2.body': 'Our front desk replies with a confirmed time, usually within a few hours.',
  'appointment.steps.3.title': 'Your first consultation',
  'appointment.steps.3.body':
    'Allow forty to sixty minutes. Bring any recent reports and a list of medicines you take.',
  'appointment.bring.title': 'What to bring',
  'appointment.emergency.title': 'Please note',
  'appointment.emergency.body':
    'This clinic does not provide emergency care. If you are experiencing a medical emergency, call 112 or go to your nearest hospital.',

  // ── Contact ───────────────────────────────────────────────────────────────
  'contact.title': 'Contact & Location',
  'contact.description':
    'Visit Agraayu Ayurveda in Agra. Find our address, clinic timings, phone number and directions.',
  'contact.hero.eyebrow': 'Contact',
  'contact.hero.title': 'Come and see us',
  'contact.hero.subtitle':
    'We are in Civil Lines, a few minutes from Sanjay Place. Parking is available at the rear of the building.',
  'contact.address': 'Clinic address',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.hours': 'Clinic timings',
  'contact.hours.closed': 'Closed',
  'contact.map.title': 'Map showing the location of the clinic',
  'contact.reach.title': 'Getting here',
  'contact.social.title': 'Follow the clinic',

  // ── FAQ ───────────────────────────────────────────────────────────────────
  'faq.title': 'Frequently Asked Questions',
  'faq.description':
    'Answers to common questions about Ayurvedic consultations, Panchakarma, treatment duration, costs and safety at Agraayu Ayurveda.',
  'faq.hero.eyebrow': 'Questions',
  'faq.hero.title': 'Frequently asked questions',
  'faq.hero.subtitle':
    'If your question is not answered here, call the clinic — we are happy to explain before you book anything.',
  'faq.category.general': 'General',
  'faq.category.treatment': 'Treatment & therapies',
  'faq.category.practical': 'Visiting & payment',
  'faq.stillAsking.title': 'Still have a question?',
  'faq.stillAsking.body': 'Call us or send a message on WhatsApp — a doctor will answer, not a chatbot.',

  // ── Privacy ───────────────────────────────────────────────────────────────
  'privacy.title': 'Privacy Policy & Terms',
  'privacy.description':
    'How Agraayu Ayurveda handles your information, and the terms under which this website is provided.',
  'privacy.hero.eyebrow': 'Legal',
  'privacy.hero.title': 'Privacy policy & terms of use',
  'privacy.lastUpdated': 'Last updated',

  // ── 404 ───────────────────────────────────────────────────────────────────
  '404.title': 'Page not found',
  '404.heading': 'This page seems to have wandered off',
  '404.body':
    'The page you were looking for does not exist or may have moved. Here are a few places worth trying instead.',
  '404.home': 'Go to the homepage',

  // ── Footer ────────────────────────────────────────────────────────────────
  'footer.about':
    'A classical Ayurvedic clinic and Panchakarma centre. Personalised treatment, prepared-in-house medicines and consultations that are never rushed.',
  'footer.hours': 'Clinic timings',
  'footer.contact': 'Get in touch',
  'footer.rights': 'All rights reserved.',
  'footer.builtNote': 'Established',
  'footer.disclaimer':
    'The content on this website is for general information only and is not a substitute for personal medical advice. Always consult a qualified practitioner before beginning any treatment.',
} as const;

const hi: Record<keyof typeof en, string> = {
  // ── Navigation ────────────────────────────────────────────────────────────
  'nav.home': 'मुख्य पृष्ठ',
  'nav.about': 'हमारे बारे में',
  'nav.services': 'चिकित्सा',
  'nav.doctors': 'हमारे चिकित्सक',
  'nav.testimonials': 'रोगी अनुभव',
  'nav.gallery': 'गैलरी',
  'nav.blog': 'लेख',
  'nav.faq': 'सामान्य प्रश्न',
  'nav.contact': 'संपर्क',
  'nav.appointment': 'अपॉइंटमेंट बुक करें',
  'nav.privacy': 'गोपनीयता एवं शर्तें',
  'nav.menu': 'मेन्यू',
  'nav.openMenu': 'नेविगेशन मेन्यू खोलें',
  'nav.closeMenu': 'नेविगेशन मेन्यू बंद करें',
  'nav.sections': 'पृष्ठ',
  'nav.company': 'क्लिनिक',

  // ── Shared actions ────────────────────────────────────────────────────────
  'action.book': 'अपॉइंटमेंट बुक करें',
  'action.bookShort': 'बुक करें',
  'action.whatsapp': 'व्हाट्सएप पर बुक करें',
  'action.call': 'क्लिनिक को कॉल करें',
  'action.email': 'ईमेल भेजें',
  'action.readMore': 'और पढ़ें',
  'action.learnMore': 'अधिक जानें',
  'action.viewAll': 'सभी देखें',
  'action.viewAllServices': 'सभी चिकित्साएँ देखें',
  'action.viewAllPosts': 'सभी लेख पढ़ें',
  'action.directions': 'रास्ता देखें',
  'action.viewOnMap': 'गूगल मैप पर देखें',
  'action.backToBlog': 'लेखों पर वापस जाएँ',
  'action.backToServices': 'सभी चिकित्साओं पर वापस जाएँ',
  'action.skip': 'मुख्य सामग्री पर जाएँ',

  // ── Theme & language ──────────────────────────────────────────────────────
  'theme.toggle': 'हल्की और गहरी थीम बदलें',
  'lang.switch': 'भाषा बदलें',
  'lang.toEnglish': 'Read this page in English',
  'lang.toHindi': 'इस पृष्ठ को हिन्दी में पढ़ें',

  // ── Home ──────────────────────────────────────────────────────────────────
  'home.title': 'आयुर्वेदिक क्लिनिक एवं पंचकर्म केंद्र',
  'home.description':
    'शास्त्रीय आयुर्वेद पर आधारित क्लिनिक — पंचकर्म, व्यक्तिगत औषधि एवं जीवनशैली परामर्श। अनुभवी बीएएमएस एवं एमडी (आयुर्वेद) चिकित्सकों से परामर्श लें।',
  'home.hero.eyebrow': 'शास्त्रीय आयुर्वेद में निहित',
  'home.hero.title': 'ऐसा उपचार जो लक्षण नहीं, कारण को ठीक करता है',
  'home.hero.subtitle':
    'आपकी प्रकृति के अनुसार व्यक्तिगत आयुर्वेदिक चिकित्सा — प्रामाणिक पंचकर्म, शास्त्रीय औषधियाँ और व्यावहारिक दिनचर्या सलाह, ऐसे चिकित्सकों से जो आपकी बात पूरी सुनते हैं।',
  'home.hero.trustNote': 'हिन्दी और अंग्रेज़ी में परामर्श · उसी सप्ताह अपॉइंटमेंट',

  'home.intro.eyebrow': 'आयुर्वेद क्यों',
  'home.intro.title': '5,000 वर्ष पुरानी पद्धति, जैसी शास्त्रों में बताई गई है',
  'home.intro.body':
    'आयुर्वेद किसी रोग को अलग करके नहीं देखता। वह आपकी पाचन शक्ति, नींद, आयु की अवस्था और दोषों के संतुलन को देखता है, और जो बिगड़ा है उसे ठीक करता है। हमारी पद्धति चरक संहिता तथा अष्टांग हृदय के निकट रहती है, साथ ही जहाँ आवश्यक हो वहाँ आधुनिक जाँच का भी उपयोग करती है।',
  'home.intro.point1.title': 'औषधि से पहले निदान',
  'home.intro.point1.body':
    'प्रत्येक पहली भेंट प्रकृति परीक्षण एवं नाड़ी परीक्षा से आरंभ होती है। आपकी प्रकृति समझे बिना कोई औषधि नहीं दी जाती।',
  'home.intro.point2.title': 'शास्त्रीय, स्वयं निर्मित औषधियाँ',
  'home.intro.point2.body':
    'हमारी औषधियाँ शास्त्रीय विधि से बनाई जाती हैं और भारी धातुओं के लिए जाँची जाती हैं, ताकि आप जानें कि आप क्या ले रहे हैं।',
  'home.intro.point3.title': 'ऐसा उपचार जो निभाया जा सके',
  'home.intro.point3.body':
    'आहार और दिनचर्या की सलाह आपके वास्तविक जीवन के अनुसार दी जाती है — आपके काम के घंटे, आपकी रसोई, आपका बजट।',

  'home.services.eyebrow': 'हमारी चिकित्साएँ',
  'home.services.title': 'क्लिनिक में उपलब्ध उपचार',
  'home.services.subtitle':
    'संपूर्ण पंचकर्म कार्यक्रम से लेकर विशिष्ट एकल चिकित्सा तक — प्रत्येक उपचार परामर्श के बाद ही निर्धारित किया जाता है।',

  'home.doshas.eyebrow': 'त्रिदोष',
  'home.doshas.title': 'अपनी प्रकृति को समझें',
  'home.doshas.subtitle':
    'वात, पित्त और कफ शरीर को संचालित करने वाली तीन ऊर्जाएँ हैं। इनका संतुलन ही स्वास्थ्य है और असंतुलन ही रोग। इनका आपका अपना अनुपात ही आपकी प्रकृति है।',
  'home.doshas.balance': 'संतुलित अवस्था में',
  'home.doshas.aggravated': 'बढ़ी हुई अवस्था में',

  'home.doctors.eyebrow': 'हमारी टीम',
  'home.doctors.title': 'ऐसे चिकित्सक जो पूरी बात सुनते हैं',
  'home.doctors.subtitle':
    'अग्रायु में प्रत्येक परामर्श कम से कम चालीस मिनट का होता है। योग्य एवं पंजीकृत चिकित्सक — कभी कोई सहायक नहीं।',

  'home.testimonials.eyebrow': 'रोगियों के अनुभव',
  'home.testimonials.title': 'हमारे रोगी क्या कहते हैं',
  'home.testimonials.subtitle':
    'परिणाम हर व्यक्ति में अलग होते हैं। ये अनुभव अनुमति लेकर साझा किए गए हैं।',

  'home.journal.eyebrow': 'लेखों से',
  'home.journal.title': 'आयुर्वेद जो आप घर पर अपना सकें',
  'home.journal.subtitle': 'ऋतुचर्या, आहार संबंधी सुझाव और हमारी चिकित्साओं की सरल व्याख्या।',

  'home.cta.title': 'समझ नहीं आ रहा कौन-सा उपचार लें?',
  'home.cta.body':
    'परामर्श से आरंभ करें। हम आपकी प्रकृति की जाँच करेंगे, बताएँगे कि क्या असंतुलित है और एक योजना सुझाएँगे — उसी दिन उपचार आरंभ करना आवश्यक नहीं।',

  // ── About ─────────────────────────────────────────────────────────────────
  'about.title': 'क्लिनिक के बारे में',
  'about.description':
    'अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र के बारे में जानें — हमारा दृष्टिकोण, हमारा पंचकर्म केंद्र, हमारे चिकित्सक और हमारे मानक।',
  'about.hero.eyebrow': 'हमारे बारे में',
  'about.hero.title': 'बिना जल्दबाज़ी, शास्त्रीय चिकित्सा के लिए बना क्लिनिक',
  'about.hero.subtitle':
    'अग्रायु की शुरुआत अनुभवी आयुर्वेद विशेषज्ञों की एक टीम के साथ हुई, जिन्होंने कई वर्षों तक भारत के विभिन्न हिस्सों में कार्य करते हुए रायपुर में प्रामाणिक पंचकर्म चिकित्सा की आवश्यकता को महसूस किया। स्वस्थ और संतुलित जीवन की साझा दृष्टि के साथ, उन्होंने मिलकर अग्रायु की स्थापना की—एक ऐसा स्थान, जो पारंपरिक आयुर्वेदिक चिकित्सा, व्यक्तिगत देखभाल और दीर्घकालिक स्वास्थ्य एवं कल्याण के लिए समर्पित है।',
  'about.story.eyebrow': 'हमारी कहानी',
  'about.story.title': 'अग्रायु की शुरुआत कैसे हुई',
  'about.philosophy.eyebrow': 'हमारा दृष्टिकोण',
  'about.philosophy.title': 'उपचार के विषय में हमारी मान्यता',
  'about.facility.eyebrow': 'हमारा केंद्र',
  'about.facility.title': 'पंचकर्म के लिए विशेष रूप से निर्मित',
  'about.facility.subtitle':
    'चिकित्सा कक्ष, स्वेदन कक्ष, समर्पित शिरोधारा कक्ष और स्वयं की औषधशाला — सब एक ही स्थान पर।',
  'about.values.eyebrow': 'हमारे मानक',
  'about.values.title': 'वे वचन जिनका हम पालन करते हैं',
  'about.credentials.title': 'पंजीकरण एवं संबद्धताएँ',

  // ── Services ──────────────────────────────────────────────────────────────
  'services.title': 'आयुर्वेदिक चिकित्सा एवं उपचार',
  'services.description':
    'पंचकर्म, अभ्यंग, शिरोधारा, बस्ति, नस्य और अन्य — प्रकृति परीक्षण के बाद निर्धारित प्रामाणिक आयुर्वेदिक चिकित्साएँ।',
  'services.hero.eyebrow': 'चिकित्साएँ',
  'services.hero.title': 'अग्रायु में उपलब्ध उपचार',
  'services.hero.subtitle':
    'नीचे दी गई प्रत्येक चिकित्सा प्रशिक्षित चिकित्सकों की देखरेख में, हमारी अपनी औषधशाला में तैयार तेलों से की जाती है। मूल्य केवल संकेतात्मक हैं — आपकी अंतिम योजना परामर्श पर निर्भर करती है।',
  'services.detail.overview': 'इस चिकित्सा के बारे में',
  'services.detail.helpsWith': 'सामान्यतः किन स्थितियों में',
  'services.detail.benefits': 'इससे क्या लाभ होता है',
  'services.detail.procedure': 'सत्र कैसे होता है',
  'services.detail.duration': 'सत्र की अवधि',
  'services.detail.course': 'सामान्य कोर्स',
  'services.detail.price': 'संकेतात्मक मूल्य',
  'services.detail.preparation': 'सत्र से पहले',
  'services.detail.aftercare': 'सत्र के बाद',
  'services.detail.related': 'प्रायः इनके साथ',
  'services.detail.cta.title': 'क्या आप यह चिकित्सा आरंभ करना चाहते हैं?',
  'services.detail.cta.body':
    'यह उपचार परामर्श के बाद ही निर्धारित किया जाता है, ताकि हम सुनिश्चित कर सकें कि यह आपकी प्रकृति और वर्तमान स्थिति के अनुकूल है।',
  'services.category.panchakarma': 'पंचकर्म',
  'services.category.bodywork': 'अभ्यंग एवं मालिश',
  'services.category.consultation': 'परामर्श एवं निदान',
  'services.category.specialty': 'विशेष कार्यक्रम',

  // ── Doctors ───────────────────────────────────────────────────────────────
  'doctors.title': 'हमारे आयुर्वेदिक चिकित्सक',
  'doctors.description':
    'अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र के पंजीकृत बीएएमएस एवं एमडी (आयुर्वेद) चिकित्सकों, उनकी विशेषज्ञता एवं परामर्श समय के बारे में जानें।',
  'doctors.hero.eyebrow': 'हमारे चिकित्सक',
  'doctors.hero.title': 'योग्य, पंजीकृत और बिना जल्दबाज़ी',
  'doctors.hero.subtitle':
    'आपको सदैव एक योग्य चिकित्सक ही देखेंगे। पहला परामर्श चालीस से साठ मिनट तक चलता है।',
  'doctors.label.qualifications': 'योग्यता',
  'doctors.label.experience': 'अनुभव',
  'doctors.label.specialities': 'विशेषज्ञता',
  'doctors.label.languages': 'भाषाएँ',
  'doctors.label.availability': 'परामर्श समय',
  'doctors.label.registration': 'पंजीकरण',
  'doctors.years': 'वर्ष',
  'doctors.bookWith': 'इनके साथ बुक करें',

  // ── Testimonials ──────────────────────────────────────────────────────────
  'testimonials.title': 'रोगियों के अनुभव',
  'testimonials.description':
    'जानें कि रोगी अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र में अपने उपचार के बारे में क्या कहते हैं — पंचकर्म, पुराने दर्द एवं पाचन संबंधी चिकित्सा के अनुभव।',
  'testimonials.hero.eyebrow': 'रोगियों के अनुभव',
  'testimonials.hero.title': 'हमारे रोगियों के अपने शब्दों में',
  'testimonials.hero.subtitle':
    'अनुमति लेकर साझा किया गया। आयुर्वेदिक उपचार व्यक्तिगत होता है — परिणाम भिन्न हो सकते हैं और यह किसी परिणाम का वचन नहीं है।',
  'testimonials.treatedFor': 'किसका उपचार',
  'testimonials.disclaimer':
    'ये व्यक्तिगत अनुभव हैं, चिकित्सकीय प्रमाण नहीं। कोई भी उपचार आरंभ करने से पहले चिकित्सक से परामर्श अवश्य लें।',

  // ── Gallery ───────────────────────────────────────────────────────────────
  'gallery.title': 'क्लिनिक गैलरी',
  'gallery.description':
    'अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र की एक झलक — परामर्श कक्ष, पंचकर्म चिकित्सा कक्ष, औषधशाला एवं औषधीय उद्यान।',
  'gallery.hero.eyebrow': 'गैलरी',
  'gallery.hero.title': 'क्लिनिक की एक झलक',
  'gallery.posters.title': 'स्वास्थ्य जागरूकता पोस्ट',
  'gallery.posters.subtitle': 'फ़ेसबुक एवं इंस्टाग्राम पर हिन्दी में प्रकाशित सामग्री, सभी के पढ़ने हेतु।',
  'gallery.hero.subtitle':
    'शांत, स्वच्छ और उपचार के लिए बना हुआ। बुकिंग से पहले आप आकर देख सकते हैं।',

  // ── Blog ──────────────────────────────────────────────────────────────────
  'blog.title': 'आयुर्वेद लेख',
  'blog.description':
    'ऋतुचर्या, आयुर्वेदिक आहार, पंचकर्म एवं दैनिक आदतों पर लेख — अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र के चिकित्सकों द्वारा लिखित।',
  'blog.hero.eyebrow': 'लेख',
  'blog.hero.title': 'आयुर्वेद जिसे आप वास्तव में अपना सकें',
  'blog.hero.subtitle':
    'हमारे चिकित्सकों द्वारा आहार, ऋतु, नींद और हमारी चिकित्साओं पर व्यावहारिक लेखन।',
  'blog.readingTime': 'मिनट का पठन',
  'blog.publishedOn': 'प्रकाशित',
  'blog.updatedOn': 'अद्यतन',
  'blog.by': 'लेखक',
  'blog.allTags': 'सभी विषय',
  'blog.related': 'और लेख',
  'blog.empty': 'अभी कोई लेख प्रकाशित नहीं हुआ है। कृपया शीघ्र ही पुनः देखें।',
  'blog.tagged': 'विषय',

  // ── Appointment ───────────────────────────────────────────────────────────
  'appointment.title': 'अपॉइंटमेंट बुक करें',
  'appointment.description':
    'अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र में अपॉइंटमेंट का अनुरोध करें। अपनी जानकारी व्हाट्सएप पर भेजें और हमारा कार्यालय आपका समय निर्धारित कर देगा।',
  'appointment.hero.eyebrow': 'अपॉइंटमेंट',
  'appointment.hero.title': 'अपना परामर्श बुक करें',
  'appointment.hero.subtitle':
    'फ़ॉर्म भरें — व्हाट्सएप आपकी जानकारी के साथ स्वयं खुल जाएगा। हमारा कार्यालय प्रत्येक अनुरोध की पुष्टि एक कार्यदिवस के भीतर करता है।',
  'appointment.form.title': 'अपॉइंटमेंट अनुरोध',
  'appointment.form.name': 'पूरा नाम',
  'appointment.form.namePlaceholder': 'जैसे अनन्या शर्मा',
  'appointment.form.phone': 'मोबाइल नंबर',
  'appointment.form.phonePlaceholder': '10 अंकों का मोबाइल नंबर',
  'appointment.form.phoneHint': 'हम इसी नंबर पर व्हाट्सएप द्वारा पुष्टि करते हैं।',
  'appointment.form.service': 'आप क्या बुक कर रहे हैं?',
  'appointment.form.servicePlaceholder': 'चिकित्सा या परामर्श चुनें',
  'appointment.form.doctor': 'पसंदीदा चिकित्सक',
  'appointment.form.doctorAny': 'कोई भी',
  'appointment.form.date': 'पसंदीदा दिनांक',
  'appointment.form.time': 'पसंदीदा समय',
  'appointment.form.timeMorning': 'प्रातः (9 – 12 बजे)',
  'appointment.form.timeAfternoon': 'दोपहर (12 – 4 बजे)',
  'appointment.form.timeEvening': 'सायं (4 – 7 बजे)',
  'appointment.form.notes': 'कुछ और बताना चाहेंगे?',
  'appointment.form.notesPlaceholder':
    'अपनी समस्या, वह कितने समय से है और कोई भी चल रही दवा संक्षेप में लिखें।',
  'appointment.form.optional': 'वैकल्पिक',
  'appointment.form.required': 'आवश्यक',
  'appointment.form.submit': 'व्हाट्सएप पर अनुरोध भेजें',
  'appointment.form.emailInstead': 'ईमेल पसंद करते हैं? यही जानकारी यहाँ भेजें',
  'appointment.form.privacy':
    'इस वेबसाइट पर कुछ भी संग्रहीत नहीं होता। आपकी जानकारी सीधे एक व्हाट्सएप संदेश में जाती है जिसे आप स्वयं भेजते हैं।',
  'appointment.form.errorRequired': 'कृपया यह जानकारी भरें।',
  'appointment.form.errorPhone': 'कृपया 10 अंकों का वैध भारतीय मोबाइल नंबर दर्ज करें।',
  'appointment.form.opening': 'व्हाट्सएप खोला जा रहा है…',
  'appointment.steps.title': 'आगे क्या होगा',
  'appointment.steps.1.title': 'आप अनुरोध भेजते हैं',
  'appointment.steps.1.body': 'फ़ॉर्म व्हाट्सएप को आपकी जानकारी के साथ खोलता है। जाँच लें और भेज दें।',
  'appointment.steps.2.title': 'हम समय की पुष्टि करते हैं',
  'appointment.steps.2.body': 'हमारा कार्यालय प्रायः कुछ ही घंटों में निश्चित समय बता देता है।',
  'appointment.steps.3.title': 'आपका पहला परामर्श',
  'appointment.steps.3.body':
    'चालीस से साठ मिनट का समय रखें। कोई भी हाल की जाँच रिपोर्ट और दवाओं की सूची साथ लाएँ।',
  'appointment.bring.title': 'क्या साथ लाएँ',
  'appointment.emergency.title': 'कृपया ध्यान दें',
  'appointment.emergency.body':
    'यह क्लिनिक आपातकालीन सेवा नहीं देता। किसी चिकित्सकीय आपातस्थिति में 112 पर कॉल करें या निकटतम अस्पताल जाएँ।',

  // ── Contact ───────────────────────────────────────────────────────────────
  'contact.title': 'संपर्क एवं स्थान',
  'contact.description':
    'आगरा में अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र पधारें। हमारा पता, क्लिनिक समय, फ़ोन नंबर और रास्ता यहाँ देखें।',
  'contact.hero.eyebrow': 'संपर्क',
  'contact.hero.title': 'हमसे मिलने आइए',
  'contact.hero.subtitle':
    'हम सिविल लाइंस में, संजय प्लेस से कुछ ही मिनट की दूरी पर हैं। भवन के पीछे पार्किंग उपलब्ध है।',
  'contact.address': 'क्लिनिक का पता',
  'contact.phone': 'फ़ोन',
  'contact.email': 'ईमेल',
  'contact.hours': 'क्लिनिक समय',
  'contact.hours.closed': 'बंद',
  'contact.map.title': 'क्लिनिक का स्थान दर्शाता मानचित्र',
  'contact.reach.title': 'यहाँ कैसे पहुँचें',
  'contact.social.title': 'क्लिनिक से जुड़ें',

  // ── FAQ ───────────────────────────────────────────────────────────────────
  'faq.title': 'सामान्य प्रश्न',
  'faq.description':
    'आयुर्वेदिक परामर्श, पंचकर्म, उपचार अवधि, शुल्क एवं सुरक्षा से जुड़े सामान्य प्रश्नों के उत्तर।',
  'faq.hero.eyebrow': 'प्रश्न',
  'faq.hero.title': 'अक्सर पूछे जाने वाले प्रश्न',
  'faq.hero.subtitle':
    'यदि आपका प्रश्न यहाँ नहीं है तो क्लिनिक पर कॉल करें — बुकिंग से पहले समझाने में हमें प्रसन्नता होगी।',
  'faq.category.general': 'सामान्य',
  'faq.category.treatment': 'उपचार एवं चिकित्सा',
  'faq.category.practical': 'आना-जाना एवं भुगतान',
  'faq.stillAsking.title': 'अब भी कोई प्रश्न है?',
  'faq.stillAsking.body': 'हमें कॉल करें या व्हाट्सएप पर संदेश भेजें — उत्तर एक चिकित्सक देंगे, कोई चैटबॉट नहीं।',

  // ── Privacy ───────────────────────────────────────────────────────────────
  'privacy.title': 'गोपनीयता नीति एवं शर्तें',
  'privacy.description':
    'अग्रायु समग्र आयुर्वेद एवं पंचकर्म केंद्र आपकी जानकारी का उपयोग किस प्रकार करता है, और यह वेबसाइट किन शर्तों पर उपलब्ध है।',
  'privacy.hero.eyebrow': 'कानूनी',
  'privacy.hero.title': 'गोपनीयता नीति एवं उपयोग की शर्तें',
  'privacy.lastUpdated': 'अंतिम अद्यतन',

  // ── 404 ───────────────────────────────────────────────────────────────────
  '404.title': 'पृष्ठ नहीं मिला',
  '404.heading': 'यह पृष्ठ कहीं खो गया लगता है',
  '404.body':
    'आप जिस पृष्ठ को खोज रहे हैं वह मौजूद नहीं है या हटाया जा चुका है। इनमें से कोई पृष्ठ देखें।',
  '404.home': 'मुख्य पृष्ठ पर जाएँ',

  // ── Footer ────────────────────────────────────────────────────────────────
  'footer.about':
    'एक शास्त्रीय आयुर्वेदिक क्लिनिक एवं पंचकर्म केंद्र। व्यक्तिगत उपचार, स्वयं निर्मित औषधियाँ और कभी न जल्दबाज़ी वाला परामर्श।',
  'footer.hours': 'क्लिनिक समय',
  'footer.contact': 'संपर्क करें',
  'footer.rights': 'सर्वाधिकार सुरक्षित।',
  'footer.builtNote': 'स्थापना',
  'footer.disclaimer':
    'इस वेबसाइट की सामग्री केवल सामान्य जानकारी हेतु है और व्यक्तिगत चिकित्सकीय सलाह का विकल्प नहीं है। कोई भी उपचार आरंभ करने से पूर्व योग्य चिकित्सक से परामर्श अवश्य लें।',
};

export const ui = { en, hi } as const;

export type UIKey = keyof typeof en;
