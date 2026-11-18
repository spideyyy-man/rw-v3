/* =============================================================================
   Rightway Matriculation School · v3 · common.js
   Shared behaviour for every page. Page agents: DO NOT EDIT (ask in REQUESTS.md).
   Load with <script src="assets/js/common.js" defer></script>; page scripts load after it.
   Public API: window.RW (documented in CONTRACT.md §5).
   ========================================================================== */
(function () {
  'use strict';
  const d = document, w = window, root = d.documentElement;
  const $ = (s, c) => (c || d).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || d).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const emit = (name, detail) => d.dispatchEvent(new CustomEvent('rw:' + name, { detail: detail || {} }));
  const ss = { get: (k) => { try { return w.sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { w.sessionStorage.setItem(k, v); } catch (e) {} }, del: (k) => { try { w.sessionStorage.removeItem(k); } catch (e) {} } };

  /* base URL of the site (so pages in sub-folders, e.g. lab/, still find assets) */
  const SCRIPT = d.currentScript || $('script[src*="assets/js/common.js"]');
  const BASE = SCRIPT ? SCRIPT.src.replace(/assets\/js\/common\.js.*$/, '') : '';
  const PAGE = (d.body && d.body.getAttribute('data-page')) || '';

  /* ------------------------------------------------------------ the school -- */
  /* The one place for the school's facts in script. Pages and scripts read RW.school; the static HTML
     copies are checked against this object by lab/facts.cjs. */
  const MAPS_QUERY = 'Rightway Matriculation School, Rightway 2nd Street, Nethaji Nagar, Avaniyapuram, Madurai 625012';
  const SCHOOL = {
    name: 'Rightway Matriculation School',
    place: 'Avaniyapuram, Madurai',
    since: '2011',
    classes: 'LKG to Class X',
    curriculum: 'Tamil Nadu Matriculation',
    hours: '8:50 AM – 4:10 PM',
    phone: '+91 77080 50500',
    tel: '+917708050500',
    wa: '917708050500',              /* UNCONFIRMED: tag every use with data-supply */
    email: 'rightwayislamicschool@gmail.com',
    address: 'Flat No. 93, 94, 95, Rightway 2nd Street, Nethaji Nagar, Avaniyapuram, Madurai 625012, Tamil Nadu',
    trust: 'Alhidhaya Educational Trust',
    correspondent: 'Alhaj Abdul Azeez',
    mapsQuery: MAPS_QUERY,
    maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAPS_QUERY),
    instagram: 'https://www.instagram.com/rightway_islamic_school',
    youtube: 'https://www.youtube.com/@rightwayislamicschool-madurai',
    channel: 'https://whatsapp.com/channel/0029VbBDHnt1NCrNDB7fKv2E',
    /* Tamil DRAFT forms of the facts above */
    ta: { place: 'அவனியாபுரம், மதுரை', classes: 'LKG முதல் 10ஆம் வகுப்பு வரை', curriculum: 'தமிழ்நாடு மெட்ரிகுலேஷன்', hours: 'காலை 8:50 – மாலை 4:10' }
  };
  const WA_SUPPLY = 'Confirm the WhatsApp number (' + SCHOOL.phone + '?)';

  /* -------------------------------------------- shared Tamil DRAFT strings -- */
  /* Drafts only: rewritten by a Tamil writer and approved by the school before launch. */
  const TA_COMMON = {
    'skip.content': 'உள்ளடக்கத்துக்குச் செல்லவும்',
    'strip.hours': SCHOOL.ta.hours, 'strip.notices': 'அறிவிப்புகள்',
    'pref.title': 'வாசிப்பு அமைப்புகள்', 'pref.lang': 'மொழி', 'pref.size': 'எழுத்து அளவு',
    'pref.calm': 'அமைதி முறை', 'pref.calmSub': 'எதுவும் தானாக நகராது, மங்காது. உங்கள் சாதனம் குறைந்த அசைவைக் கேட்டால் இது தானாகவே இயங்கும்.',
    'pref.save': 'தரவு சேமிப்பு', 'pref.saveSub': 'நிலைப் படங்கள் மட்டும். நீங்கள் தொட்டால் மட்டுமே காணொளிகள் ஏறும்.',
    'nav.main': 'முதன்மை', 'nav.menu': 'பட்டியல்', 'nav.home': 'முகப்பு', 'nav.about': 'எங்களைப் பற்றி', 'nav.classes': 'வகுப்புகள்',
    'nav.academics': 'கல்வி', 'nav.islamic': 'இஸ்லாமியக் கல்வி', 'nav.activities': 'செயல்பாடுகள்',
    'nav.achievements': 'சாதனைகள்', 'nav.faculty': 'ஆசிரியர்கள்', 'nav.contact': 'தொடர்புக்கு', 'nav.admissions': 'சேர்க்கை',
    'nav.ouryears': 'எங்கள் ஆண்டுகள்', 'nav.curriculum': 'பாடத்திட்டம் & வகுப்புகள்', 'nav.activitiesLong': 'இணைச் செயல்பாடுகள் & வசதிகள்',
    'nav.facultyLong': 'ஆசிரியர்கள் & தலைமை', 'nav.faq': 'கேள்விகளும் பதில்களும்', 'nav.events': 'நிகழ்வுகள் & அறிவிப்புகள்',
    'nav.glance': 'பள்ளி ஒரு பார்வையில்', 'nav.work': 'எங்களுடன் பணியாற்ற',
    'foot.managed': 'அல்ஹிதாயா கல்வி அறக்கட்டளையால் நிர்வகிக்கப்படுகிறது', 'foot.since': SCHOOL.since + '-இல் தொடங்கப்பட்டது', 'foot.corr': 'தாளாளர்',
    'foot.formerly': 'முந்தைய பெயர்', 'foot.contact': 'தொடர்புக்கு', 'foot.hours': 'பள்ளி நேரம்', 'foot.office': 'அலுவலக நேரம்',
    'foot.pages': 'பக்கங்கள்', 'foot.follow': 'எங்களைப் பின்தொடர', 'foot.channel': 'வாட்ஸ்அப் சேனல்', 'foot.policies': 'கொள்கைகள்',
    'foot.privacy': 'தனியுரிமை அறிவிப்பு', 'foot.images': 'குழந்தைகளின் படங்கள் பற்றிய கொள்கை', 'foot.a11y': 'அணுகல்தன்மை அறிக்கை',
    'foot.dated': 'இந்தத் தளத்தில் உள்ள ஒவ்வொரு காணொளியிலும் அது படமாக்கப்பட்ட தேதி இருக்கும்.',
    'foot.removal': 'குழந்தையின் படத்தை நீக்கும்படி குடும்பத்தினர் கேட்கலாம்.',
    'foot.checked': 'தகவல்கள் கடைசியாகச் சரிபார்க்கப்பட்டது', 'foot.proto': 'வடிவமைப்பு முன்மாதிரி v3 · பள்ளியின் பார்வைக்கு',
    'qa.label': 'விரைவுச் செயல்கள்', 'qa.call': 'அழைக்க', 'qa.wa': 'வாட்ஸ்அப்', 'qa.dir': 'வழி', 'qa.enq': 'விசாரிக்க',
    'ui.close': 'மூடு', 'ui.closeMenu': 'பட்டியலை மூடு', 'ui.copy': 'நகலெடு', 'ui.share': 'பகிர்',
    'menu.search': 'பக்கங்களிலும் கேள்விகளிலும் தேடுங்கள்', 'menu.pages': 'எல்லாப் பக்கங்களும்',
    'menu.home': 'ரைட்வேயின் ஒரு நாள் வழியே ஒரு நடை', 'menu.about': 'நாங்கள் யார்: ' + SCHOOL.since + 'இல் தொடங்கப்பட்டது, அல்ஹிதாயா கல்வி அறக்கட்டளை நிர்வகிக்கிறது',
    'menu.ouryears': 'தேதியிட்ட எங்கள் படங்களும் காணொளிகளும்', 'menu.curriculum': SCHOOL.ta.classes + ', ' + SCHOOL.ta.curriculum,
    'menu.academics': 'குழந்தைகள் கற்கும் விதம்; 2023 தேசிய அறிவியல் கண்காட்சி', 'menu.islamic': 'பள்ளி வாழ்வில் இறைநம்பிக்கை',
    'menu.activities': 'சிலம்பம், கராத்தே, ஜிம்னாஸ்டிக்ஸ், பேட்மிண்டன், வாலிபால், கலை', 'menu.achievements': 'வுஷு, கிராப்ளிங், அறிவியலில் தேசிய அளவில்',
    'menu.faculty': 'எங்கள் தாளாளரும் 50+ ஆசிரியர்களும்', 'menu.admissions': 'விசாரணை, வகுப்பைக் கண்டறிதல், கேள்விகளுக்குப் பதில்கள்',
    'menu.contact': 'அழைப்பு, வாட்ஸ்அப், மின்னஞ்சல், வழி', 'menu.events': 'குடும்பங்களுக்கான தேதிகள்', 'menu.ask': 'வாட்ஸ்அப்பில் கேளுங்கள்',
    'answers.h': 'விரைவுப் பதில்கள்', 'answers.all': 'எல்லா விரைவுப் பதில்களும்',
    'answers.timings': 'நேரம்', 'answers.timingsA': SCHOOL.ta.hours, 'answers.classes': 'வகுப்புகள்', 'answers.classesA': SCHOOL.ta.classes,
    'answers.curriculum': 'பாடத்திட்டம்', 'answers.curriculumA': SCHOOL.ta.curriculum, 'answers.where': 'இடம்', 'answers.whereA': 'நேதாஜி நகர், அவனியாபுரம், மதுரை 625012',
    'answers.timingsQ': 'பள்ளி நேரம் என்ன?', 'answers.timingsL': 'காலை 8:50 முதல் மாலை 4:10 வரை.',
    'answers.classesQ': 'பள்ளியில் எந்த வகுப்புகள் உள்ளன?', 'answers.classesL': 'LKG முதல் 10ஆம் வகுப்பு வரை.',
    'answers.curriculumQ': 'பள்ளி எந்தப் பாடத்திட்டத்தைப் பின்பற்றுகிறது?', 'answers.curriculumL': 'தமிழ்நாடு மெட்ரிகுலேஷன்.',
    'answers.whereQ': 'பள்ளி எங்கே உள்ளது?', 'answers.whereL': 'Flat No. 93, 94, 95, ரைட்வே 2வது தெரு, நேதாஜி நகர், அவனியாபுரம், மதுரை 625012, தமிழ்நாடு.',
    'ask.h': 'அலுவலகத்திடம் கேளுங்கள்', 'ask.lede': 'இந்தப் பதில்களைப் பள்ளி இங்கே சேர்க்கும். அதுவரை அலுவலகம் வாட்ஸ்அப்பில் பதில் அளிக்கும்.',
    'ask.medium': 'பயிற்று மொழி', 'ask.boysgirls': 'மாணவர்களும் மாணவிகளும்', 'ask.prayer': 'தொழுகையும் வெள்ளிக்கிழமையும்', 'ask.days': 'வேலை நாட்கள்',
    'ask.care': 'அழைத்துச் செல்லுதல், உணவு, கவனிப்பு', 'ask.transport': 'போக்குவரத்து', 'ask.fees': 'கட்டணம்', 'ask.docs': 'சேர்க்கைக்கான ஆவணங்கள்',
    'glance.open': 'குடும்பத்தினருக்கு அனுப்புங்கள்', 'glance.lede': 'வாட்ஸ்அப்பில் அனுப்ப, பள்ளியைப் பற்றிய ஒரு சுருக்கம். இதில் குழந்தைகளின் படங்கள் இல்லை.',
    'glance.wa': 'வாட்ஸ்அப்பில் பகிர்', 'glance.copy': 'உரையை நகலெடு', 'glance.page': 'அட்டைப் பக்கத்தைத் திற',
    'enq.h': 'சேர்க்கை விசாரணை', 'enq.lede': 'ஐந்து சிறு விவரங்கள். அனுப்பினால் உங்கள் செய்தியுடன் வாட்ஸ்அப் திறக்கும்; நீங்கள் Send அழுத்துங்கள்.',
    'enq.name': 'பெற்றோர் பெயர்', 'enq.nameErr': 'உங்கள் பெயரை எழுதுங்கள்.', 'enq.phone': 'கைபேசி எண்',
    'enq.phoneHint': '10 இலக்கக் கைபேசி எண். அலுவலகம் இந்த எண்ணில் அழைக்கும் அல்லது பதில் அனுப்பும்.',
    'enq.phoneErr': 'எண்ணைச் சரிபாருங்கள்: 6, 7, 8 அல்லது 9-இல் தொடங்கும் 10 இலக்கங்கள்.',
    'enq.child': 'உங்கள் குழந்தை: பிறந்த தேதி அல்லது வகுப்பு', 'enq.dob': 'பிறந்த தேதி', 'enq.or': 'அல்லது', 'enq.class': 'வகுப்பு',
    'enq.classPick': 'வகுப்பைத் தேர்ந்தெடுங்கள்', 'enq.childErr': 'பிறந்த தேதியைக் கொடுங்கள் அல்லது வகுப்பைத் தேர்ந்தெடுங்கள்.',
    'enq.reply': 'பதில் தர வேண்டிய மொழி', 'enq.time': 'அழைக்க ஏற்ற நேரம்', 'enq.timeAny': 'எப்போது வேண்டுமானாலும்', 'enq.timeAm': 'காலை',
    'enq.timePm': 'மதியம்', 'enq.timeEve': 'மாலை', 'enq.send': 'வாட்ஸ்அப்பில் அனுப்புக', 'enq.mail': 'வாட்ஸ்அப் இல்லையா? மின்னஞ்சலில் அனுப்புங்கள்',
    'enq.doneH': 'உங்கள் செய்தியுடன் வாட்ஸ்அப் திறந்துள்ளது.', 'enq.doneP': 'அலுவலகத்தை அடைய வாட்ஸ்அப்பில் Send அழுத்துங்கள். திறக்கவில்லை என்றால் கீழே உள்ள பொத்தானைப் பயன்படுத்துங்கள்.',
    'enq.again': 'வாட்ஸ்அப்பை மீண்டும் திற', 'enq.another': 'இன்னொன்று அனுப்பு',
    'priv.h': 'உங்கள் விவரங்களும் தனியுரிமையும்', 'priv.what': '<b>என்ன:</b> மேலே உள்ள ஐந்து விவரங்கள் மட்டும்.',
    'priv.why': '<b>ஏன்:</b> உங்கள் சேர்க்கை விசாரணைக்கு அலுவலகம் பதில் அளிக்க.',
    'priv.how': '<b>எப்படிச் செல்கிறது:</b> உங்கள் கைபேசியிலிருந்து நேரடியாகப் பள்ளியின் வாட்ஸ்அப்புக்கு, அல்லது மின்னஞ்சலில். இந்த இணையதளம் அதைச் சேமிப்பதில்லை.',
    'priv.who': '<b>யார் பார்ப்பார்கள்:</b> பள்ளி அலுவலகம்.',
    'priv.delete': '<b>நீக்கக் கேட்க:</b> ' + SCHOOL.phone + ' என்ற எண்ணில் அழையுங்கள் அல்லது ' + SCHOOL.email + ' க்கு மின்னஞ்சல் அனுப்புங்கள்.',
    'priv.full': 'முழுத் தனியுரிமை அறிவிப்பைப் படியுங்கள்',
    'finder.h': 'என் குழந்தைக்கு எந்த வகுப்பு?', 'finder.lede': 'பிறந்த தேதியை அனுப்புங்கள்; எந்த வகுப்பு என்று நாங்கள் சொல்கிறோம்.',
    'finder.dob': 'உங்கள் குழந்தையின் பிறந்த தேதி', 'finder.send': 'வாட்ஸ்அப்பில் அனுப்புக',
    'listen.close': 'மூடி நிறுத்து', 'listen.play': 'இயக்கு', 'listen.ready': 'கேட்க, இயக்கு பொத்தானை அழுத்துங்கள். இது ஒருமுறை, தொடக்கம் முதல் முடிவு வரை ஒலிக்கும்.',
    'listen.again': 'மீண்டும் தொடங்கு', 'listen.arabic': 'அரபு', 'listen.ta': 'தமிழில் பொருள்', 'listen.en': 'ஆங்கிலத்தில் பொருள்', 'listen.tr': 'எழுத்து வடிவம்',
    'listen.note': 'இந்தத் தளத்தில் ஓதுதல் எப்போதும் முழுமையாக ஒலிக்கும்; சுருக்கப்படுவதோ, மீண்டும் மீண்டும் ஒலிப்பதோ, இசையுடன் சேர்க்கப்படுவதோ இல்லை.'
  };
  const TA = Object.assign({}, TA_COMMON, w.RW_TA || {});

  /* strings used by JS (English + Tamil draft) */
  const STR = {
    copied: ['Copied', 'நகலெடுக்கப்பட்டது'],
    copyFail: ['Could not copy. Please select the text and copy it.', 'நகலெடுக்க முடியவில்லை. உரையைத் தேர்ந்தெடுத்து நகலெடுங்கள்.'],
    results: ['{n} results', '{n} முடிவுகள்'],
    oneResult: ['1 result', '1 முடிவு'],
    noMatch: ['No match on the site. Ask the office on WhatsApp', 'தளத்தில் பொருத்தம் இல்லை. அலுவலகத்திடம் வாட்ஸ்அப்பில் கேளுங்கள்'],
    hello: ['Hello Rightway, ', 'வணக்கம் ரைட்வே, '],
    askQ: ['Hello Rightway, I have a question: {q}', 'வணக்கம் ரைட்வே, எனக்கு ஒரு கேள்வி: {q}'],
    finderNone: ['Please choose the date of birth.', 'பிறந்த தேதியைத் தேர்ந்தெடுங்கள்.'],
    finderFuture: ['That date is in the future. Please check it.', 'அந்தத் தேதி எதிர்காலத்தில் உள்ளது. சரிபாருங்கள்.'],
    finderOld: ['Please check the year: Rightway teaches LKG to Class X.', 'ஆண்டைச் சரிபாருங்கள்: ரைட்வேயில் LKG முதல் 10ஆம் வகுப்பு வரை உள்ளது.'],
    finderMsg: ['Hello Rightway, my child was born on {date}. Which class would my child join?', 'வணக்கம் ரைட்வே, என் குழந்தை {date} அன்று பிறந்தது. எந்த வகுப்பில் சேரலாம்?'],
    finderDone: ['WhatsApp is opening with the date of birth ({date}). The office will reply with the class.', 'பிறந்த தேதியுடன் ({date}) வாட்ஸ்அப் திறக்கிறது. எந்த வகுப்பு என்று அலுவலகம் பதில் அளிக்கும்.'],
    finderAgain: ['Did it not open? Send on WhatsApp', 'திறக்கவில்லையா? வாட்ஸ்அப்பில் அனுப்புக'],
    finderEnq: ['Use it in an enquiry', 'விசாரணையில் பயன்படுத்துக'],
    enqIntro: ['Hello Rightway, I would like to enquire about admission.', 'வணக்கம் ரைட்வே, சேர்க்கை பற்றி விசாரிக்க விரும்புகிறேன்.'],
    enqParent: ['Parent', 'பெற்றோர்'], enqPhone: ['Phone', 'கைபேசி'], enqChildDob: ['Child’s date of birth', 'குழந்தையின் பிறந்த தேதி'],
    enqChildCls: ['Class', 'வகுப்பு'], enqReply: ['Please reply in', 'பதில் தர வேண்டிய மொழி'], enqTime: ['Best time to call', 'அழைக்க ஏற்ற நேரம்'],
    enqFrom: ['(Sent from the school website)', '(பள்ளி இணையதளத்திலிருந்து அனுப்பப்பட்டது)'],
    enqSubject: ['Admission enquiry', 'சேர்க்கை விசாரணை'],
    playing: ['Playing. It plays once, to the end.', 'ஒலிக்கிறது. முடிவு வரை ஒருமுறை ஒலிக்கும்.'],
    paused: ['Paused. Press Play to resume.', 'இடைநிறுத்தப்பட்டது. தொடர இயக்கு அழுத்துங்கள்.'],
    played: ['Played in full · Start again', 'முழுமையாக ஒலித்தது · மீண்டும் தொடங்கு'],
    opening: ['Opening…', 'திறக்கிறது…'],
    audioErr: ['This recording could not be loaded.', 'இந்தப் பதிவை ஏற்ற முடியவில்லை.'],
    play: ['Play', 'இயக்கு'], pause: ['Pause', 'இடைநிறுத்து'], resume: ['Resume', 'தொடர்'],
    moreFacts: ['Show all {n} facts', 'எல்லா {n} தகவல்களையும் காட்டு'], allFacts: ['All facts', 'எல்லாத் தகவல்களும்'],
    film: ['Play film', 'காணொளியை இயக்கு'], loadsYt: ['loads YouTube', 'YouTube ஏறும்'],
    filmNote: ['Prototype: at launch, films play only once captioned in Tamil and English.', 'முன்மாதிரி: தமிழ், ஆங்கில வசனங்கள் சேர்த்த பிறகே காணொளிகள் இயங்கும்.'],
    taDraft: ['Tamil draft – to be rewritten by a Tamil writer and approved by the school.', 'தமிழ் வரைவு – தமிழ் எழுத்தாளர் மீண்டும் எழுதி, பள்ளி ஒப்புதல் அளிக்க வேண்டும்.']
  };

  /* -------------------------------------------------------------- prefs ---- */
  const PKEY = 'rw3-prefs';
  let prefs = { size: 'md', calm: null, save: false, lang: 'en' };
  try { Object.assign(prefs, JSON.parse(w.localStorage.getItem(PKEY) || '{}') || {}); } catch (e) {}
  const urlLang = /[?&]lang=(en|ta)\b/.exec(location.search);
  if (urlLang) prefs.lang = urlLang[1];
  const mqReduce = w.matchMedia('(prefers-reduced-motion: reduce)');
  const mqPhone = w.matchMedia('(max-width: 767.98px)');
  const savePrefs = () => { try { w.localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) {} };
  const isCalm = () => (prefs.calm === true || prefs.calm === false) ? prefs.calm : mqReduce.matches;
  const isSave = () => !!prefs.save || !!(navigator.connection && navigator.connection.saveData);
  const lang = () => (prefs.lang === 'ta' ? 'ta' : 'en');
  const s = (k, vars) => { let v = (STR[k] || [k, k])[lang() === 'ta' ? 1 : 0]; if (vars) Object.keys(vars).forEach((n) => { v = v.split('{' + n + '}').join(vars[n]); }); return v; };
  const t = (key, en) => (lang() === 'ta' && TA[key] != null ? TA[key] : (en != null ? en : key));

  function setAttr(name, on) { if (on) root.setAttribute(name, ''); else root.removeAttribute(name); }
  function applyPrefs(silent) {
    if (prefs.size === 'lg' || prefs.size === 'xl') root.setAttribute('data-size', prefs.size); else root.removeAttribute('data-size');
    setAttr('data-calm', isCalm());
    setAttr('data-save', isSave());
    $$('[data-pref-size]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-pref-size') === (prefs.size || 'md'))));
    $$('[data-pref-toggle="calm"]').forEach((i) => { i.checked = isCalm(); });
    $$('[data-pref-toggle="save"]').forEach((i) => { i.checked = isSave(); });
    if (!silent) { refit(); emit('prefs', { prefs: Object.assign({}, prefs), calm: isCalm(), save: isSave() }); }
  }
  function setPref(k, v) {
    prefs[k] = v; savePrefs();
    if (k === 'lang') applyLang(); else applyPrefs();
  }

  function ensureCss(id, href) {
    if (d.getElementById(id)) return;
    const l = d.createElement('link'); l.rel = 'stylesheet'; l.id = id; l.href = href;
    l.addEventListener('load', () => { const re = () => { refit(); emit('fonts', {}); }; re(); if (d.fonts && d.fonts.ready) d.fonts.ready.then(re); });
    d.head.appendChild(l);
  }

  /* ---------------------------------------------------------------- i18n --- */
  function applyLang() {
    const ta = lang() === 'ta';
    root.lang = ta ? 'ta' : 'en';
    if (ta) { root.setAttribute('data-lang', 'ta'); ensureCss('rw-font-ta', BASE + 'assets/fonts/hind-madurai.css'); }
    else root.removeAttribute('data-lang');
    $$('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (el.__rwEn == null) el.__rwEn = el.innerHTML;
      if (ta && TA[k] != null) {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = TA[k]; else el.textContent = TA[k];
        if (el.getAttribute('lang') === 'en') el.removeAttribute('lang');
      } else {
        el.innerHTML = el.__rwEn;
        if (ta && !el.closest('[lang="en"]:not(html)')) el.setAttribute('lang', 'en'); else if (!ta && el.getAttribute('lang') === 'en') el.removeAttribute('lang');
      }
    });
    $$('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const p = pair.split(':'); const a = (p[0] || '').trim(), k = (p[1] || '').trim(); if (!a || !k) return;
        const store = '__rwAttr_' + a;
        if (el[store] == null) el[store] = el.getAttribute(a) || '';
        el.setAttribute(a, ta && TA[k] != null ? TA[k] : el[store]);
      });
    });
    $$('[data-lang-pick]').forEach((a) => { if (a.getAttribute('data-lang-pick') === lang()) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    syncWa();
    rerenderPlates();
    fillGlance();
    if (REVIEW) syncReviewTa();
    refit();
    emit('lang', { lang: lang() });
  }

  /* ------------------------------------------------------------ review ----- */
  let REVIEW = root.hasAttribute('data-review');
  if (/[?&]review=1\b/.test(location.search)) { REVIEW = true; ss.set('rw3-review', '1'); }
  if (/[?&]review=0\b/.test(location.search)) { REVIEW = false; ss.del('rw3-review'); }
  setAttr('data-review', REVIEW);

  function revealSupply(scope) {
    if (!REVIEW) return;
    $$('[data-supply]', scope).forEach((el) => {
      if (el.classList.contains('rw-supply') || el.hasAttribute('data-supply-live')) return;
      if (el.hasAttribute('hidden')) { el.removeAttribute('hidden'); el.classList.add('rw-supply'); }
      else { el.setAttribute('data-supply-live', ''); if (!el.title) el.title = 'School to supply: ' + el.getAttribute('data-supply'); }
    });
  }
  function buildReviewBar() {
    if (!REVIEW) return;
    let bar = $('.rw-reviewbar');
    const items = $$('[data-supply], .rw-review-only, [data-draft]').filter((el) => !el.closest('.rw-reviewbar'));
    const where = (el) => {
      const o = el.closest('.ovl'); if (o) { const h = $('.ovl__title', o); return ' (in the “' + (h ? h.textContent.trim() : o.id) + '” panel)'; }
      if (el.closest('.qbar')) return ' (quick-action bar)';
      if (el.closest('.hdr, .strip')) return ' (header)';
      if (el.closest('.foot')) return ' (footer)';
      return '';
    };
    const seen = {}; const list = [];
    items.forEach((el) => {
      const label = el.getAttribute('data-supply') || (el.hasAttribute('data-draft') ? 'Draft wording to approve: ' + (el.getAttribute('data-draft') || el.textContent.trim().slice(0, 60)) : ('Review only: ' + el.getAttribute('data-review-why')));
      const key = label + where(el);
      if (seen[key]) return; seen[key] = 1; list.push({ el: el, label: label, where: where(el) });
    });
    if (!bar) {
      bar = d.createElement('aside'); bar.className = 'rw-reviewbar'; bar.setAttribute('aria-label', 'Review notes');
      const main = $('main'); if (main) main.parentNode.insertBefore(bar, main); else d.body.appendChild(bar);
    }
    const lu = new URL(location.href); lu.searchParams.set('review', '0'); const leave = lu.pathname + lu.search + lu.hash;
    bar.innerHTML = '<div class="rw-reviewbar__in"><p><b>Review mode.</b> ' + list.length + ' item' + (list.length === 1 ? '' : 's') +
      ' on this page wait for the school. Dashed boxes are hidden on the public site until they are supplied; blue outlines mark frames still to be filmed. <a href="' + esc(leave) + '">Leave review mode</a></p>' +
      '<details><summary>Show the list</summary><ol>' + list.map((it, i) => '<li><button type="button" data-rw-goto="' + i + '">' + esc(it.label) + '</button>' + esc(it.where) + '</li>').join('') + '</ol></details>' +
      '<p class="rw-reviewbar__ta" data-review-ta hidden>' + esc(STR.taDraft[0]) + '</p></div>';
    bar.__items = list;
    if (!bar.__rw) bar.__rw = 1, bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rw-goto]'); if (!b) return;
      const it = bar.__items[+b.getAttribute('data-rw-goto')]; if (!it) return;
      const o = it.el.closest('.ovl'); if (o) { openDialog(o.id, b); }
      it.el.scrollIntoView({ block: 'center' });
      it.el.classList.add('rw-flash'); setTimeout(() => it.el.classList.remove('rw-flash'), 1600);
    });
    syncReviewTa();
  }
  function syncReviewTa() { const p = $('[data-review-ta]'); if (p) p.hidden = lang() !== 'ta'; }

  /* ---------------------------------------------------------- WhatsApp ---- */
  const wa = {
    link: (text) => 'https://wa.me/' + SCHOOL.wa + (text ? '?text=' + encodeURIComponent(text) : ''),
    share: (text) => 'https://wa.me/?text=' + encodeURIComponent(text)
  };
  function syncWa(scope) {
    $$('[data-wa]', scope).forEach((a) => {
      const txt = (lang() === 'ta' && a.getAttribute('data-wa-ta')) || a.getAttribute('data-wa');
      a.href = wa.link(txt);
      if (!a.target) a.target = '_blank';
      a.rel = 'noopener';
      if (!a.hasAttribute('data-supply')) a.setAttribute('data-supply', WA_SUPPLY);
    });
    $$('[data-wa-share]', scope).forEach((a) => { a.href = wa.share(a.getAttribute('data-wa-share')); a.target = '_blank'; a.rel = 'noopener'; });
  }

  /* -------------------------------------------------------- copy + toast -- */
  let toastTimer = 0;
  function toast(msg) {
    const el = $('[data-toast]'); if (!el) return;
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; el.textContent = ''; }, 3200);
  }
  function copy(text) {
    const done = () => toast(s('copied'));
    if (navigator.clipboard && w.isSecureContext) return navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text));
    return Promise.resolve(fallbackCopy(text));
    function fallbackCopy(tx) {
      const ta = d.createElement('textarea'); ta.value = tx; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      d.body.appendChild(ta); ta.select(); let ok = false; try { ok = d.execCommand('copy'); } catch (e) {}
      ta.remove(); toast(ok ? s('copied') : s('copyFail'));
    }
  }
  function textFrom(spec, el) {
    if (!spec) return '';
    let node = null;
    if (spec.indexOf('closest:') === 0) node = el.closest(spec.slice(8)); else node = $(spec);
    if (!node) return '';
    const q = $('.qa__q', node), a = $('.qa__a', node);
    const body = (q && a) ? q.textContent.trim() + '\n' + a.textContent.trim() : node.innerText.trim();
    return body + '\n— ' + SCHOOL.name + ', ' + SCHOOL.phone;
  }

  /* ----------------------------------------------------------- dialogs ---- */
  const stack = [];
  const hdr = $('.hdr');
  function setOvlTop() {
    const top = hdr ? Math.max(0, Math.round(hdr.getBoundingClientRect().bottom)) : 0;
    root.style.setProperty('--ovl-top', top + 'px');
  }
  function setInert(on, dlg) {
    Array.prototype.forEach.call(d.body.children, (el) => {
      if (el === dlg || el === hdr || el.classList.contains('qbar') || el.classList.contains('toast') || el.tagName === 'SCRIPT' || el.tagName === 'svg') return;
      if (on) { if (!el.inert) { el.inert = true; el.setAttribute('data-rw-inert', ''); } }
      else if (el.hasAttribute('data-rw-inert')) { el.inert = false; el.removeAttribute('data-rw-inert'); }
    });
    if (!hdr) return;
    $$('.hdr__in > :not(.hdr__tools), .hdr__tools > *', hdr).forEach((el) => {
      const keep = el.hasAttribute('data-keep-live') || (dlg && dlg.id === 'rw-menu' && el.hasAttribute('data-menu-toggle'));
      if (on && !keep) { if (!el.inert) { el.inert = true; el.setAttribute('data-rw-inert', ''); } }
      else if (el.hasAttribute('data-rw-inert')) { el.inert = false; el.removeAttribute('data-rw-inert'); }
    });
  }
  function expanded(id, on) { $$('[aria-controls="' + id + '"]').forEach((b) => b.setAttribute('aria-expanded', String(on))); }
  function focusIn(dlg) {
    const target = $('[autofocus]', dlg) || $('.ovl__title', dlg) || $('button, a, input', dlg);
    if (target) target.focus({ preventScroll: true });
  }
  function openDialog(id, opener) {
    const dlg = typeof id === 'string' ? d.getElementById(id) : id;
    if (!dlg) { console.warn('RW: no dialog #' + id); return; }
    closeAa();
    let back = opener || d.activeElement;
    const top = stack[stack.length - 1];
    if (top) {
      if (top.el === dlg) return;
      top.el.hidden = true; expanded(top.el.id, false); onClose(top.el);
      back = top.opener; stack.pop();
    }
    stack.push({ el: dlg, opener: back });
    setOvlTop();
    dlg.hidden = false;
    root.classList.add('rw-locked');
    setInert(false);
    setInert(true, dlg);
    expanded(dlg.id, true);
    focusIn(dlg);
    emit('dialog-open', { id: dlg.id, el: dlg });
  }
  function closeDialog() {
    const top = stack.pop(); if (!top) return;
    top.el.hidden = true; expanded(top.el.id, false); onClose(top.el);
    setInert(false);
    root.classList.remove('rw-locked');
    const o = top.opener;
    if (o && o.isConnected && !o.closest('[inert]') && typeof o.focus === 'function') o.focus({ preventScroll: true });
    emit('dialog-close', { id: top.el.id, el: top.el });
  }
  function onClose(el) { if (el.id === 'rw-listen') stopAudio(); if (el.id === 'rw-menu') resetMenuSearch(); }
  const currentDialog = () => (stack.length ? stack[stack.length - 1].el : null);

  /* Aa popover (laptop) */
  const aaPanel = $('#rw-aa');
  function openAa(btn) {
    if (!aaPanel) return;
    aaPanel.hidden = false; expanded('rw-aa', true);
    if (btn && btn.closest('.strip')) { const first = $('button', aaPanel); if (first) first.focus(); }
  }
  function closeAa(returnFocus) {
    if (!aaPanel || aaPanel.hidden) return;
    aaPanel.hidden = true; expanded('rw-aa', false);
    if (returnFocus) { const b = $('.tool--aa'); if (b) b.focus(); }
  }

  /* --------------------------------------------------- generic sheet ----- */
  function openSheet(opts, opener) {
    const sh = $('#rw-sheet'); if (!sh) return;
    $('[data-sheet-title]', sh).textContent = opts.title || '';
    const body = $('[data-sheet-body]', sh); body.innerHTML = '';
    if (opts.node) body.appendChild(opts.node); else body.innerHTML = opts.html || '';
    syncWa(body); revealSupply(body);
    openDialog(sh, opener);
  }

  /* ----------------------------------------------------- listening view -- */
  let audio = null;
  const L = (sel) => $('[data-listen-' + sel + ']');
  const fmt = (sec) => { if (!isFinite(sec)) return '–:–'; sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
  function setPlayIcon(state) {
    const b = L('play'); if (!b) return;
    const icon = state === 'pause' ? 'i-pause' : state === 'again' ? 'i-restart' : 'i-play';
    b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#' + icon + '"/></svg>';
    b.setAttribute('aria-label', state === 'pause' ? s('pause') : state === 'again' ? t('listen.again', 'Start again') : state === 'resume' ? s('resume') : s('play'));
  }
  function stopAudio() { if (audio) { audio.pause(); try { audio.currentTime = 0; } catch (e) {} } }
  function openListen(item, opener) {
    if (typeof item === 'string') item = (w.RW_LISTEN || {})[item];
    if (!item) { console.warn('RW.listen: no item'); return; }
    ensureCss('rw-font-ar', BASE + 'assets/fonts/amiri.css');
    const ta = lang() === 'ta';
    L('title').textContent = (ta && item.titleTa) || item.title || 'Listen';
    const plate = L('plate'); plate.textContent = (ta && item.plateTa) || item.plate || ''; plate.hidden = !plate.textContent || !!item.print;
    const pr = L('print'); pr.innerHTML = '';
    if (item.print) { const f = d.createElement('figure'); f.className = 'print print--xs'; f.setAttribute('data-print', item.print); f.setAttribute('data-use', item.use || PAGE); pr.appendChild(f); renderPrints(pr); }
    L('ar').textContent = item.arabic || ''; L('ar-wrap').hidden = !item.arabic;
    L('ta').textContent = item.ta || ''; L('en').textContent = item.en || ''; L('tr').textContent = item.transcript || '';
    L('ta').closest('section').hidden = !item.ta; L('en').closest('section').hidden = !item.en; L('tr').closest('section').hidden = !item.transcript;
    stopAudio();
    audio = new Audio(); audio.preload = 'none'; if (item.src) audio.src = item.src;
    audio.loop = false;
    L('elapsed').textContent = '0:00'; L('total').textContent = item.total || '–:–';
    L('status').textContent = t('listen.ready', 'Press Play to listen. It plays once, from start to end.');
    setPlayIcon('play');
    audio.addEventListener('loadedmetadata', () => { L('total').textContent = fmt(audio.duration); });
    audio.addEventListener('timeupdate', () => { L('elapsed').textContent = fmt(audio.currentTime); });
    audio.addEventListener('ended', () => { L('status').textContent = s('played'); setPlayIcon('again'); });
    audio.addEventListener('error', () => { if (audio.getAttribute('src')) L('status').textContent = s('audioErr'); setPlayIcon('play'); });
    openDialog('rw-listen', opener);
  }
  function listenPlay() {
    if (!audio || !audio.getAttribute('src')) { L('status').textContent = s('audioErr'); return; }
    if (audio.ended) { audio.currentTime = 0; }
    if (audio.paused) {
      L('status').textContent = s('opening');
      audio.play().then(() => { L('status').textContent = s('playing'); setPlayIcon('pause'); }).catch(() => { L('status').textContent = s('audioErr'); });
    } else { audio.pause(); L('status').textContent = s('paused'); setPlayIcon('resume'); }
  }
  function listenRestart() { if (!audio || !audio.getAttribute('src')) return; audio.currentTime = 0; if (audio.paused) listenPlay(); }

  /* ------------------------------------------------------ class finder --- */
  const ymd = (v) => { const p = String(v).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const iso = (dt) => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const longDate = (v) => ymd(v).toLocaleDateString(lang() === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
  const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  const MIN_DOB = new Date(TODAY.getFullYear() - 18, TODAY.getMonth(), TODAY.getDate());
  function checkDob(v) {
    if (!v) return s('finderNone');
    const dt = ymd(v); if (isNaN(dt)) return s('finderNone');
    if (dt > TODAY) return s('finderFuture');
    if (dt < MIN_DOB) return s('finderOld');
    return '';
  }
  function fieldErr(input, msg) {
    const f = input.closest('.field'); const e = f && $('.field__err', f);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (!e) return;
    const span = $('[data-finder-err]', e); if (span && msg) span.textContent = msg;
    e.hidden = !msg;
    if (!e.id) e.id = (input.id || 'f' + Math.random().toString(36).slice(2)) + '-err';
    describedBy(input, e.id, !!msg);
  }
  /* add or remove one id in an element's aria-describedby list */
  function describedBy(el, id, on) {
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((x) => x && x !== id);
    if (on) ids.push(id);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
  }
  function initFinders(scope) {
    $$('[data-finder]', scope).forEach((form) => {
      if (form.__rw) return; form.__rw = 1;
      const input = $('input[type="date"]', form), out = $('[data-finder-out]', form);
      input.max = iso(TODAY); input.min = iso(MIN_DOB);
      const saved = ss.get('rw3-dob'); if (saved && !input.value) input.value = saved;
      input.addEventListener('change', () => { if (!checkDob(input.value)) { ss.set('rw3-dob', input.value); syncDobEverywhere(input); fieldErr(input, ''); } });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = checkDob(input.value);
        fieldErr(input, err);
        if (err) { input.focus(); out.innerHTML = ''; return; }
        ss.set('rw3-dob', input.value); syncDobEverywhere(input);
        const date = longDate(input.value);
        const link = wa.link(s('finderMsg', { date: date }));
        w.open(link, '_blank', 'noopener');
        out.innerHTML = '<div class="status"><p>' + esc(s('finderDone', { date: date })) + '</p><p class="cluster">' +
          '<a class="btn btn--secondary btn--sm" href="' + esc(link) + '" target="_blank" rel="noopener" data-supply="' + esc(WA_SUPPLY) + '">' + esc(s('finderAgain')) + '</a>' +
          '<button class="btn btn--quiet btn--sm" type="button" data-open="rw-enquiry">' + esc(s('finderEnq')) + ' <span class="arr" aria-hidden="true">→</span></button></p></div>';
        revealSupply(out);
      });
    });
  }
  function syncDobEverywhere(src) {
    const v = ss.get('rw3-dob') || '';
    $$('[data-finder] input[type="date"], [data-enquiry] input[name="dob"]').forEach((i) => { if (i !== src && !i.value) i.value = v; });
  }

  /* ---------------------------------------------------- enquiry form ----- */
  const PHONE_OK = (v) => /^[6-9]\d{9}$/.test(String(v).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''));
  function enquiryMessage(form) {
    const f = (n) => form.elements[n];
    const lines = [s('enqIntro')];
    lines.push(s('enqParent') + ': ' + (f('pname').value.trim() || '—'));
    lines.push(s('enqPhone') + ': ' + (f('phone').value.trim() || '—'));
    if (f('dob').value) lines.push(s('enqChildDob') + ': ' + longDate(f('dob').value));
    if (f('cls').value) lines.push(s('enqChildCls') + ': ' + f('cls').value);
    const r = form.querySelector('input[name="reply"]:checked'); if (r) lines.push(s('enqReply') + ': ' + (lang() === 'ta' ? (r.value === 'Tamil' ? 'தமிழ்' : 'English') : r.value));
    const tsel = f('time'); if (tsel && tsel.value) lines.push(s('enqTime') + ': ' + tsel.options[tsel.selectedIndex].text.trim());
    lines.push(s('enqFrom'));
    return lines.join('\n');
  }
  function initEnquiries(scope) {
    $$('[data-enquiry]', scope).forEach((form) => {
      if (form.__rw) return; form.__rw = 1;
      const wrap = form.parentNode;
      const done = $('[data-enq-done]', wrap), mail = $('[data-enq-mail]', form);
      const dob = form.elements.dob, cls = form.elements.cls, name = form.elements.pname, phone = form.elements.phone;
      dob.max = iso(TODAY); dob.min = iso(MIN_DOB);
      const saved = ss.get('rw3-dob'); if (saved && !dob.value) dob.value = saved;
      const sync = () => { if (mail) mail.href = 'mailto:' + SCHOOL.email + '?subject=' + encodeURIComponent(s('enqSubject')) + '&body=' + encodeURIComponent(enquiryMessage(form)); };
      const childErr = () => {
        const set = form.querySelector('.field--pair'); const e = set && $('.field__err', set);
        const none = !dob.value && !cls.value; const dobMsg = dob.value ? checkDob(dob.value) : '';
        if (e) {
          const base = $('span[data-i18n]', e); let alt = $('[data-dob-err]', e);
          if (!alt && base) { alt = d.createElement('span'); alt.setAttribute('data-dob-err', ''); base.after(alt); }
          if (base) base.hidden = !!dobMsg;
          if (alt) { alt.hidden = !dobMsg; alt.textContent = dobMsg; }
          e.hidden = !(none || dobMsg);
          if (!e.id) e.id = (dob.id || 'enq') + '-child-err';
        }
        const bad = none || !!dobMsg;
        [dob, cls].forEach((el) => {
          const on = el === dob ? bad : none;
          el.setAttribute('aria-invalid', String(on));
          if (e) describedBy(el, e.id, on);
        });
        return bad;
      };
      const checks = [
        [name, () => !name.value.trim()],
        [phone, () => !PHONE_OK(phone.value)]
      ];
      checks.forEach(([el, bad]) => {
        el.addEventListener('blur', () => { if (el.value) fieldErr(el, bad() ? 'x' : ''); });
        el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true' && !bad()) fieldErr(el, ''); });
      });
      form.addEventListener('input', sync); form.addEventListener('change', () => { sync(); if (dob.value && !checkDob(dob.value)) ss.set('rw3-dob', dob.value); if (dob.getAttribute('aria-invalid') === 'true') childErr(); });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let first = null;
        checks.forEach(([el, bad]) => { const b = bad(); fieldErr(el, b ? 'x' : ''); if (b && !first) first = el; });
        if (childErr() && !first) first = dob;
        if (first) { first.focus(); return; }
        const link = wa.link(enquiryMessage(form));
        w.open(link, '_blank', 'noopener');
        if (done) { const again = $('[data-enq-wa]', done); if (again) again.href = link; form.hidden = true; done.hidden = false; done.focus(); }
      });
      if (done) { const rs = $('[data-enq-reset]', done); if (rs) rs.addEventListener('click', () => { form.reset(); const v = ss.get('rw3-dob'); if (v) dob.value = v; done.hidden = true; form.hidden = false; name.focus(); sync(); }); }
      sync();
    });
  }
  function openEnquiry(prefill, opener) {
    const form = $('#rw-enquiry [data-enquiry]');
    if (form && prefill) {
      if (prefill.cls) form.elements.cls.value = prefill.cls;
      if (prefill.dob) { form.elements.dob.value = prefill.dob; ss.set('rw3-dob', prefill.dob); }
    }
    if (form) { const v = ss.get('rw3-dob'); if (v && !form.elements.dob.value) form.elements.dob.value = v; const f = $('#rw-enquiry [data-enq-done]'); if (f && !f.hidden) { f.hidden = true; form.hidden = false; } }
    openDialog('rw-enquiry', opener);
  }

  /* ---------------------------------------------- glance ("Send to family") */
  function glanceText() {
    const url = new URL('glance.html' + (lang() === 'ta' ? '?lang=ta' : ''), BASE || location.href).href;
    if (lang() === 'ta') {
      const T = SCHOOL.ta;
      return [SCHOOL.name, T.place + ' · ' + SCHOOL.since + ' முதல்', T.classes + ' · ' + T.curriculum, 'பள்ளி நேரம்: ' + T.hours,
        'அழைக்க: ' + SCHOOL.phone, 'முகவரி: ' + SCHOOL.address, 'வரைபடம்: ' + SCHOOL.maps, 'மேலும்: ' + url].join('\n');
    }
    return [SCHOOL.name, SCHOOL.place + ' · Since ' + SCHOOL.since, SCHOOL.classes + ' · ' + SCHOOL.curriculum, 'School hours: ' + SCHOOL.hours,
      'Call: ' + SCHOOL.phone, 'Address: ' + SCHOOL.address, 'Map: ' + SCHOOL.maps, 'More: ' + url].join('\n');
  }
  function fillGlance() {
    const pre = $('[data-glance-text]'); if (!pre) return;
    const txt = glanceText(); pre.textContent = txt;
    const a = $('[data-glance-wa]'); if (a) a.href = wa.share(txt);
  }

  /* ------------------------------------------------ add to calendar ------ */
  function icsDate(dt) { return dt.getFullYear() + String(dt.getMonth() + 1).padStart(2, '0') + String(dt.getDate()).padStart(2, '0'); }
  function foldIcs(line) { const enc = new TextEncoder(); let out = '', cur = '', n = 0; for (const ch of line) { const b = enc.encode(ch).length; if (n + b > 75) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; } return out + cur; }
  const icsEsc = (x) => String(x || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  /* RW.ics({ title, date:'2026-12-18', end?:'2026-12-19', time?:'09:00', endTime?:'12:00', location?, description? }) */
  function ics(ev) {
    if (!ev || !ev.title || !ev.date) { console.warn('RW.ics: title and date are required'); return; }
    const start = ymd(ev.date), last = ev.end ? ymd(ev.end) : start;
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rightway Matriculation School//Events//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + icsDate(start) + '-' + ev.title.replace(/\W+/g, '-').toLowerCase() + '@rightway-school',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')];
    if (ev.time) {
      const tt = (x) => x.replace(':', '') + '00';
      lines.push('DTSTART;TZID=Asia/Kolkata:' + icsDate(start) + 'T' + tt(ev.time));
      lines.push('DTEND;TZID=Asia/Kolkata:' + icsDate(last) + 'T' + tt(ev.endTime || ev.time));
    } else {
      const endEx = new Date(last); endEx.setDate(endEx.getDate() + 1);
      lines.push('DTSTART;VALUE=DATE:' + icsDate(start), 'DTEND;VALUE=DATE:' + icsDate(endEx));
    }
    lines.push('SUMMARY:' + icsEsc(ev.title + ' · Rightway'), 'LOCATION:' + icsEsc(ev.location || (SCHOOL.name + ', ' + SCHOOL.address)));
    if (ev.description) lines.push('DESCRIPTION:' + icsEsc(ev.description));
    lines.push('END:VEVENT', 'END:VCALENDAR');
    const body = lines.map(foldIcs).join('\r\n');
    const a = d.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'rightway-' + ev.title.replace(/\W+/g, '-').toLowerCase().replace(/^-|-$/g, '') + '.ics';
    d.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  function eventShareText(ev) {
    const when = ymd(ev.date).toLocaleDateString(lang() === 'ta' ? 'ta-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
    return ev.title + ' · ' + when + (ev.time ? ', ' + ev.time : '') + '\n' + SCHOOL.name + ', ' + SCHOOL.place + (ev.description ? '\n' + ev.description : '') + '\n' + location.href.split('#')[0];
  }
  const evFrom = (el) => ({ title: el.getAttribute('data-title'), date: el.getAttribute('data-date'), end: el.getAttribute('data-end'), time: el.getAttribute('data-time'), endTime: el.getAttribute('data-end-time'), location: el.getAttribute('data-loc'), description: el.getAttribute('data-desc') });

  /* ------------------------------------------- prints + films (plates) --- */
  let platesP = null;
  function plates() {
    if (!platesP) platesP = fetch(BASE + 'assets/archive/plates.json').then((r) => r.json()).catch((e) => { console.warn('RW: plates.json not loaded', e); return { videos: {} }; });
    return platesP;
  }
  function useStatus(v, use) {
    if (v.thumbnail === false) return { s: 'no', why: 'This thumbnail must never be shown' };
    if ((v.uses.allowed || []).indexOf(use) > -1) return { s: 'ok' };
    if (v.uses.review && v.uses.review[use]) return { s: 'review', why: v.uses.review[use] };
    return { s: 'no', why: 'Not allowed on "' + use + '" under the footage rules' };
  }
  function plateParts(v) {
    const ta = lang() === 'ta' && v.plateTa;
    const full = ta ? v.plateTa : v.plate;
    const parts = full.split(' · ');
    const nWhat = v.what.split(' · ').length, n = nWhat + v.when.split(' · ').length;
    /* one line when there is no note; otherwise What / When · note (brief §3.2: at most two lines) */
    if (parts.length <= n) return { full: full, line1: full, line2: '' };
    return { full: full, line1: parts.slice(0, nWhat).join(' · '), line2: parts.slice(nWhat).join(' · ') };
  }
  const PLATE_NW = /(\d{1,2} [A-Za-z\u0B80-\u0BFF]+ \d{4}|\d{1,4}–\d{1,4}|\d{4})/g;
  /* years and dates never break ("2025–" / "26"), and a "·" never starts a line (R8, D12) */
  const plateTxt = (t) => esc(t).replace(PLATE_NW, '<span class="nw">$1</span>').split(' · ').join('\u00A0· ');
  function plateHtml(v) { const p = plateParts(v); return plateTxt(p.line1) + (p.line2 ? '<span class="plate__era">' + plateTxt(p.line2) + '</span>' : ''); }
  const blurHtml = (v) => (v.blur || []).map((b) => '<span class="print__blur" style="left:' + b.left + '%;top:' + b.top + '%;width:' + b.width + '%;height:' + b.height + '%" aria-hidden="true"></span>').join('');
  function markReviewOnly(el, why) {
    el.classList.add('rw-review-only');
    el.setAttribute('data-review-why', why);
    if (REVIEW) { el.hidden = false; el.classList.add('rw-supply'); } else el.hidden = true;
  }
  function renderPrint(fig, P) {
    const id = fig.getAttribute('data-print'), v = P.videos[id];
    if (!v) { console.warn('RW: unknown print ' + id); fig.hidden = true; return; }
    const use = fig.getAttribute('data-use') || PAGE;
    const st = useStatus(v, use);
    if (st.s === 'no') { fig.hidden = true; fig.setAttribute('data-blocked', st.why); console.info('RW: print ' + id + ' not shown: ' + st.why); return; }
    fig.classList.add('print');
    fig.style.setProperty('--ar', v.crop.ratio);
    fig.style.setProperty('--pos', v.crop.position);
    fig.style.setProperty('--pw', v.crop.nativeWidth + 'px');
    const p = plateParts(v);
    const blur = blurHtml(v);
    fig.innerHTML = '<div class="print__pic"><img src="' + esc(BASE + v.file) + '" width="480" height="360" alt="' + esc(v.alt + ', ' + p.full) + '" loading="lazy" decoding="async">' + blur + '</div>' +
      '<figcaption class="plate" aria-hidden="true">' + plateHtml(v) + '</figcaption>';
    if (st.s === 'review') markReviewOnly(fig, st.why);
  }
  function renderFilm(fig, P) {
    const id = fig.getAttribute('data-yt'), v = P.videos[id];
    if (!v) { console.warn('RW: unknown film ' + id); fig.hidden = true; return; }
    if (v.embed === 'never') { fig.hidden = true; console.info('RW: film ' + id + ' never embedded: ' + v.embedWhy); return; }
    const use = fig.getAttribute('data-use') || PAGE;
    const thumbOk = useStatus(v, use).s === 'ok';
    const p = plateParts(v);
    fig.classList.add('print', 'print--film');
    /* the poster is cropped and blurred exactly like the print (R6); the film itself plays at 16:9 */
    fig.style.setProperty('--ar', thumbOk ? v.crop.ratio : '16 / 9');
    fig.style.setProperty('--pos', v.crop.position);
    fig.style.setProperty('--pw', '480px');
    const label = s('film') + ': ' + p.line1 + ' (' + v.duration + ', ' + s('loadsYt') + ')';
    const blur = thumbOk ? blurHtml(v) : '';
    /* only the play disc sits on the picture; the words are on the mat, under the plate (brief §3.3) */
    fig.innerHTML = '<div class="print__pic"><div class="yt' + (thumbOk ? '' : ' yt--type') + '" aria-hidden="true">' +
      (thumbOk ? '<img src="' + esc(BASE + v.file) + '" alt="" width="480" height="360" loading="lazy" decoding="async">' : '') + blur +
      '<span class="yt__play"><svg class="ic"><use href="#i-play"/></svg></span></div></div>' +
      '<figcaption class="plate" aria-hidden="true">' + plateHtml(v) + '</figcaption>' +
      '<button type="button" class="btn btn--secondary btn--sm yt__go" aria-label="' + esc(label) + '"><svg class="ic" aria-hidden="true"><use href="#i-play"/></svg><span>' + esc(s('film')) + '</span><small>' + esc(v.duration + ' · ' + s('loadsYt')) + '</small></button>' +
      '<p class="note note--proto" style="margin-top:10px">' + esc(s('filmNote')) + '</p>';
    const play = () => {
      if ($('iframe', fig)) return;
      const f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.youtube + '?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1&hl=' + lang();
      f.title = p.line1 + ' · ' + v.when; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      fig.style.setProperty('--ar', '16 / 9');
      const pic = $('.print__pic', fig); pic.innerHTML = ''; pic.appendChild(f);
      const go = $('.yt__go', fig); if (go) go.remove();
      f.focus();
    };
    $('.yt', fig).addEventListener('click', play);
    $('.yt__go', fig).addEventListener('click', play);
    if (v.embed === 'review-only') markReviewOnly(fig, v.embedWhy);
  }
  function renderPrints(scope) {
    const figs = $$('[data-print]', scope), films = $$('[data-yt]', scope);
    if (!figs.length && !films.length) return Promise.resolve();
    return plates().then((P) => { figs.forEach((f) => renderPrint(f, P)); films.forEach((f) => { if (!$('iframe', f)) renderFilm(f, P); }); alternate(); });
  }
  function rerenderPlates() { if (platesP) renderPrints(d); }

  /* ------------------------------------------------- chips "+N" (phone) -- */
  function fitChips() {
    $$('[data-chips-fit]').forEach((ul) => {
      const old = $('.chip-more-li', ul); if (old) old.remove();
      ul.classList.remove('chips--tight');
      /* chips that wait for the school ([data-supply] still hidden) are never counted, shown or cloned (R1/R3/R10) */
      const all = $$(':scope > li', ul);
      all.forEach((li) => { if (li.hasAttribute('data-chip-folded')) { li.hidden = false; li.removeAttribute('data-chip-folded'); } });
      const items = all.filter((li) => !li.hidden);
      const phone = mqPhone.matches;
      ul.classList.toggle('chips--row', phone);
      if (!phone || ul.scrollWidth <= ul.clientWidth + 1) return;
      const li = d.createElement('li'); li.className = 'chip-more-li';
      const btn = d.createElement('button'); btn.type = 'button'; btn.className = 'chip-more';
      const pill = d.createElement('span'); pill.className = 'chip-more__pill'; const sr = d.createElement('span'); sr.className = 'sr-only';
      btn.append(pill, sr); li.appendChild(btn); ul.appendChild(li);
      let n = 0;
      for (let i = items.length - 1; i > 0 && ul.scrollWidth > ul.clientWidth + 1; i--) { items[i].hidden = true; items[i].setAttribute('data-chip-folded', ''); n++; pill.textContent = '+' + n; }
      pill.textContent = '+' + n;
      /* even one chip is too wide (Tamil A++): let it wrap rather than run off the screen */
      if (ul.scrollWidth > ul.clientWidth + 1) ul.classList.add('chips--tight');
      sr.textContent = ', ' + s('moreFacts', { n: items.length });
      btn.addEventListener('click', () => {
        const list = d.createElement('ul'); list.className = 'chips';
        items.forEach((x) => { const c = x.cloneNode(true); c.hidden = false; c.removeAttribute('data-chip-folded'); list.appendChild(c); });
        openSheet({ title: ul.getAttribute('data-chips-title') || s('allFacts'), node: list }, btn);
      });
    });
  }

  /* -------------------------------------------------- header nav fit ----- */
  function fitNav() {
    const nav = $('.hdr__nav'); if (!nav) return;
    const items = $$('li', nav);
    items.forEach((li) => { li.hidden = false; });
    if (getComputedStyle(nav).display === 'none') { nav.classList.remove('is-folded'); return; }
    const ul = $('ul', nav);
    /* fold from the end, but the last link (Contact, a top task) folds last: serial position */
    const order = items.slice(0, -1).reverse().concat(items.slice(-1));
    for (let i = 0; i < order.length && ul.scrollWidth > nav.clientWidth + 1; i++) order[i].hidden = true;
    nav.classList.toggle('is-folded', items.some((li) => li.hidden));
  }
  function refit() { fitNav(); fitChips(); }
  /* refit the nav and the "+N" chip rows whenever their text changes size without a window resize:
     web fonts arriving, browser text zoom, user text-spacing styles (WCAG 1.4.12). Settles in one extra frame. */
  function watchFit() {
    if (!('ResizeObserver' in w)) return;
    let q = 0;
    const ro = new ResizeObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; refit(); }); });
    const ul = $('.hdr__nav ul'); if (ul) ro.observe(ul);
    $$('[data-chips-fit] > li.chip').forEach((li) => ro.observe(li));
  }

  /* ------------------------------------------------ sections alternate --- */
  function alternate() {
    let i = 0;
    $$('main > .sec').forEach((sec) => {
      if (sec.hidden) return;
      if (sec.hasAttribute('data-tone')) { i++; return; }
      sec.classList.toggle('sec--sand', i % 2 === 1); i++;
    });
  }

  /* ------------------------------------------------------- footer fold --- */
  function syncFoot() {
    $$('.foot__sec').forEach((det) => {
      const sum = $('summary', det);
      if (mqPhone.matches) { det.open = det.hasAttribute('data-foot-open'); sum.removeAttribute('tabindex'); }
      else { det.open = true; sum.setAttribute('tabindex', '-1'); }
    });
  }

  /* ------------------------------------------------------------- tabs ---- */
  function initTabs(scope) {
    $$('[data-tabs]', scope).forEach((box) => {
      if (box.__rw) return; box.__rw = 1;
      const tabs = $$('[role="tab"]', box).filter((tb) => !tb.closest('[hidden]') || REVIEW);
      const panels = tabs.map((tb) => d.getElementById(tb.getAttribute('aria-controls')));
      panels.forEach((p) => { if (p && !p.hasAttribute('tabindex')) p.tabIndex = 0; });
      const select = (i, focus, push) => {
        tabs.forEach((tb, j) => { const on = j === i; tb.setAttribute('aria-selected', String(on)); tb.tabIndex = on ? 0 : -1; if (panels[j]) panels[j].hidden = !on; });
        if (focus) tabs[i].focus();
        if (push && box.hasAttribute('data-tabs-hash') && panels[i]) history.replaceState(null, '', location.pathname + location.search + '#' + panels[i].id);
        emit('tab', { box: box, index: i, tab: tabs[i], panel: panels[i] });
      };
      tabs.forEach((tb, i) => {
        tb.addEventListener('click', () => select(i, false, true));
        tb.addEventListener('keydown', (e) => {
          const k = e.key; let n = null;
          if (k === 'ArrowRight' || k === 'ArrowDown') n = i + 1; else if (k === 'ArrowLeft' || k === 'ArrowUp') n = i - 1; else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
          if (n == null) return; e.preventDefault(); select((n + tabs.length) % tabs.length, true, true);
        });
      });
      const hash = location.hash.slice(1);
      const hi = panels.findIndex((p) => p && p.id === hash);
      const start = tabs.findIndex((tb) => tb.getAttribute('aria-selected') === 'true');
      if (tabs.length) select(hi > -1 ? hi : Math.max(0, start), false, false);
    });
  }

  /* ---------------------------------------------------------- filters ---- */
  function initFilters(scope) {
    $$('[data-filter-group]', scope).forEach((group) => {
      if (group.__rw) return; group.__rw = 1;
      const name = group.getAttribute('data-filter-group');
      const btns = $$('[data-filter]', group);
      const run = (b) => {
        const v = b.getAttribute('data-filter');
        btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        let shown = 0;
        $$('[data-filter-item="' + name + '"]').forEach((it) => {
          const cats = (it.getAttribute('data-cats') || '').split(/\s+/);
          const ok = v === 'all' || cats.indexOf(v) > -1;
          it.classList.toggle('is-filtered', !ok); if (ok && !it.hidden) shown++;
        });
        const empty = $('[data-filter-empty="' + name + '"]'); if (empty) empty.hidden = shown > 0;
        const st = $('[data-filter-status="' + name + '"]'); if (st) st.textContent = shown === 1 ? s('oneResult') : s('results', { n: shown });
        emit('filter', { group: name, value: v, shown: shown });
      };
      btns.forEach((b) => b.addEventListener('click', () => run(b)));
      const pressed = btns.find((b) => b.getAttribute('aria-pressed') === 'true'); if (pressed) run(pressed);
    });
  }

  /* -------------------------------------------------------- FAQ search --- */
  const SYN = { van: 'transport', vans: 'transport', bus: 'transport', fee: 'fees', cost: 'fees', costs: 'fees', time: 'hours', timing: 'hours', timings: 'hours',
    syllabus: 'curriculum', board: 'curriculum', state: 'matriculation', age: 'birth', dob: 'birth', location: 'where', address: 'where', map: 'where', classes: 'class', girls: 'girl', boys: 'boy' };
  const STOP = { the: 1, a: 1, an: 1, is: 1, do: 1, does: 1, you: 1, of: 1, for: 1, school: 1, my: 1, what: 1, how: 1, are: 1, to: 1, in: 1, and: 1, i: 1, can: 1, there: 1 };
  function initFaq(scope) {
    $$('[data-faq]', scope).forEach((box) => {
      if (box.__rw) return; box.__rw = 1;
      const input = $('[data-faq-input]', box), none = $('[data-faq-none]', box), ask = $('[data-faq-ask]', box), count = $('[data-faq-count]', box);
      const items = () => $$('.acc', box).filter((x) => !x.hidden);
      const run = () => {
        const q = input.value.trim().toLowerCase();
        const words = q.split(/[\s,?.!]+/).filter((x) => x && !STOP[x]);
        let hits = 0;
        items().forEach((det) => {
          const tx = det.textContent.toLowerCase();
          const ok = !words.length || words.every((x) => tx.indexOf(x) > -1 || (SYN[x] && tx.indexOf(SYN[x]) > -1) || (x.length > 4 && tx.indexOf(x.slice(0, -1)) > -1));
          det.classList.toggle('is-hidden', !ok); if (ok) hits++;
        });
        if (none) none.hidden = hits > 0;
        if (ask) { ask.href = wa.link(s('askQ', { q: input.value.trim() })); ask.target = '_blank'; ask.rel = 'noopener'; }
        if (count) count.textContent = q ? (hits === 1 ? s('oneResult') : s('results', { n: hits })) : '';
      };
      if (input) { input.addEventListener('input', run); const f = input.closest('form'); if (f) f.addEventListener('submit', (e) => e.preventDefault()); }
      run();
    });
    const h = location.hash; if (h.length > 1) { const el = d.getElementById(decodeURIComponent(h.slice(1))); if (el && el.tagName === 'DETAILS') el.open = true; }
  }

  /* ---------------------------------------------------------- menu search */
  const INDEX = [
    { u: 'index.html', t: 'Home', k: 'nav.home', dk: 'menu.home', d: 'A walk through one Rightway day', x: 'walk gate day home' },
    { u: 'about.html', t: 'About', k: 'nav.about', dk: 'menu.about', d: 'Who we are: founded in ' + SCHOOL.since + ', managed by ' + SCHOOL.trust, x: 'trust correspondent alhaj abdul azeez history name founded ' + SCHOOL.since + ' tamil thai vazhthu' },
    { u: 'our-years.html', t: 'Our Years', k: 'nav.ouryears', dk: 'menu.ouryears', d: 'Our dated pictures and films', x: 'archive films videos history annual day world arabic day sports meet graduation' },
    { u: 'curriculum.html', t: 'Curriculum & Classes', k: 'nav.curriculum', dk: 'menu.curriculum', d: SCHOOL.classes + ', ' + SCHOOL.curriculum, x: 'classes stages kg primary middle secondary syllabus board timings day class finder' },
    { u: 'academics.html', t: 'Academics', k: 'nav.academics', dk: 'menu.academics', d: 'How children learn, and the 2023 National Science Fair', x: 'learning science fair teachers results' },
    { u: 'islamic-education.html', t: 'Islamic Education', k: 'nav.islamic', dk: 'menu.islamic', d: 'How faith is part of school life', x: 'quran qirat hadith arabic faith islamic world arabic day listening' },
    { u: 'activities.html', t: 'Extracurriculars & Facilities', k: 'nav.activitiesLong', dk: 'menu.activities', d: 'Silambam, Karate, Gymnastics, Badminton, Volleyball, Arts', x: 'sports silambam karate gymnastics badminton volleyball arts creativity wushu grappling facilities' },
    { u: 'achievements.html', t: 'Achievements', k: 'nav.achievements', dk: 'menu.achievements', d: 'National level in Wushu, Grappling and science', x: 'national wushu grappling science fair 2023 medals' },
    { u: 'faculty.html', t: 'Faculty & Leadership', k: 'nav.facultyLong', dk: 'menu.faculty', d: 'Our Correspondent and 50+ teachers', x: 'teachers staff correspondent principal leadership' },
    { u: 'admissions.html', t: 'Admissions', k: 'nav.admissions', dk: 'menu.admissions', d: 'Enquire, find the class, questions answered', x: 'admission enquiry apply join seats fees documents age class finder visit' },
    { u: 'admissions.html#faq', t: 'Questions and answers', k: 'nav.faq', d: 'Searchable answers for parents', x: 'faq questions answers' },
    { u: 'contact.html', t: 'Contact', k: 'nav.contact', dk: 'menu.contact', d: 'Call, WhatsApp, email and directions', x: 'phone call whatsapp email address map directions location instagram youtube' },
    { u: 'events.html', t: 'Events & notices', k: 'nav.events', dk: 'menu.events', d: 'Dates for families', x: 'events notices calendar holidays circulars exams' },
    { u: 'glance.html', t: 'School at a glance', k: 'nav.glance', d: 'A short card to send to family', x: 'summary card share family' },
    { u: 'privacy.html', t: 'Privacy, images and accessibility', d: 'Privacy notice, children’s images policy, accessibility statement', x: 'privacy data consent images removal accessibility' },
    { u: '#answers', t: 'Timings', k: 'answers.timings', d: SCHOOL.hours, dk: 'answers.timingsA', x: 'hours time timings', open: 'rw-answers' },
    { u: '#answers', t: 'Classes', k: 'answers.classes', d: SCHOOL.classes, dk: 'answers.classesA', x: 'classes lkg ukg standard', open: 'rw-answers' },
    { u: '#answers', t: 'Curriculum', k: 'answers.curriculum', d: SCHOOL.curriculum, dk: 'answers.curriculumA', x: 'syllabus board state', open: 'rw-answers' },
    { u: '#answers', t: 'Where', k: 'answers.where', d: 'Nethaji Nagar, Avaniyapuram, Madurai 625012', dk: 'answers.whereA', x: 'address location map directions', open: 'rw-answers' }
  ].concat(w.RW_SEARCH || []);
  function menuSearch(q) {
    const list = $('[data-menu-results]'), st = $('[data-menu-status]'), pages = $('.menu__pages');
    if (!list) return;
    q = q.trim().toLowerCase();
    if (!q) { list.hidden = true; list.innerHTML = ''; if (pages) pages.closest('nav').hidden = false; if (st) st.textContent = ''; return; }
    const words = q.split(/\s+/).filter((x) => x && !STOP[x]);
    const hits = INDEX.filter((it) => {
      const hay = [it.t, it.d, it.x, it.k && TA[it.k], it.dk && TA[it.dk]].join(' ').toLowerCase();
      return words.every((x) => hay.indexOf(x) > -1 || (SYN[x] && hay.indexOf(SYN[x]) > -1));
    }).slice(0, 8);
    if (pages) pages.closest('nav').hidden = true;
    list.hidden = false;
    list.innerHTML = hits.length ? hits.map((it) => '<li><a href="' + esc(it.u) + '"' + (it.open ? ' data-open="' + it.open + '"' : '') + '><b>' + esc(it.k ? t(it.k, it.t) : it.t) + '</b><span>' + esc(it.dk ? t(it.dk, it.d) : it.d) + '</span></a></li>').join('')
      : '<li class="menu__none"><p>' + esc(s('noMatch')) + '</p><p style="margin-top:.75rem"><a class="btn btn--wa btn--sm" href="' + esc(wa.link(s('askQ', { q: q }))) + '" target="_blank" rel="noopener" data-supply="' + esc(WA_SUPPLY) + '">WhatsApp</a></p></li>';
    revealSupply(list);
    if (st) st.textContent = hits.length === 1 ? s('oneResult') : s('results', { n: hits.length });
  }
  function resetMenuSearch() { const i = $('#rw-menu-q'); if (i && i.value) { i.value = ''; menuSearch(''); } }

  /* ----------------------------------------------- nav aria-current ------ */
  function markCurrent() {
    if (!PAGE) return;
    $$('[data-nav="' + PAGE + '"]').forEach((a) => a.setAttribute('aria-current', 'page'));
    const here = location.pathname.split('/').pop() || 'index.html';
    $$('.foot a[href]').forEach((a) => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });
  }

  /* ------------------------------------------- on-screen keyboard (phone) */
  const TEXTY = /^(text|tel|email|search|number|url|password)$/;
  d.addEventListener('focusin', (e) => {
    const el = e.target;
    if (!w.matchMedia('(pointer: coarse)').matches) return;
    if ((el.tagName === 'INPUT' && TEXTY.test(el.type)) || el.tagName === 'TEXTAREA') root.classList.add('rw-kbd');
  });
  d.addEventListener('focusout', () => { setTimeout(() => { const a = d.activeElement; if (!a || !((a.tagName === 'INPUT' && TEXTY.test(a.type)) || a.tagName === 'TEXTAREA')) root.classList.remove('rw-kbd'); }, 60); });

  /* ------------------------------------------------- global delegation --- */
  d.addEventListener('click', (e) => {
    const tgt = e.target;
    const op = tgt.closest('[data-open]');
    if (op) {
      e.preventDefault();
      const id = op.getAttribute('data-open');
      const cur = currentDialog();
      if (cur && cur.id === id) { closeDialog(); return; }
      if (id === 'rw-enquiry') openEnquiry(op.hasAttribute('data-prefill-class') ? { cls: op.getAttribute('data-prefill-class') } : null, op);
      else openDialog(id, op);
      return;
    }
    if (tgt.closest('[data-close]') && tgt.closest('.ovl')) { e.preventDefault(); closeDialog(); return; }
    const aa = tgt.closest('[data-aa-toggle]');
    if (aa) { e.stopPropagation(); if (aaPanel && aaPanel.hidden) openAa(aa); else closeAa(); return; }
    if (aaPanel && !aaPanel.hidden && !tgt.closest('#rw-aa')) closeAa();
    const lp = tgt.closest('[data-lang-pick]');
    if (lp) {
      e.preventDefault();
      const l = lp.getAttribute('data-lang-pick');
      const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      setPref('lang', l);
      if (REVIEW && l === 'ta') toast(STR.taDraft[0]);
      return;
    }
    const ps = tgt.closest('[data-pref-size]'); if (ps) { setPref('size', ps.getAttribute('data-pref-size')); return; }
    const cp = tgt.closest('[data-copy]'); if (cp) { e.preventDefault(); copy(cp.getAttribute('data-copy')); return; }
    const cf = tgt.closest('[data-copy-from]'); if (cf) { e.preventDefault(); copy(textFrom(cf.getAttribute('data-copy-from'), cf)); return; }
    const sf = tgt.closest('[data-wa-share-from]'); if (sf) { sf.href = wa.share(textFrom(sf.getAttribute('data-wa-share-from'), sf)); sf.target = '_blank'; sf.rel = 'noopener'; return; }
    const ic = tgt.closest('[data-ics]'); if (ic) { e.preventDefault(); ics(evFrom(ic)); return; }
    const es = tgt.closest('[data-event-share]'); if (es) { es.href = wa.share(eventShareText(evFrom(es))); es.target = '_blank'; es.rel = 'noopener'; return; }
    const ls = tgt.closest('[data-listen]'); if (ls) { e.preventDefault(); openListen(ls.getAttribute('data-listen'), ls); return; }
    if (tgt.closest('[data-listen-play]')) { listenPlay(); return; }
    if (tgt.closest('[data-listen-restart]')) { listenRestart(); return; }
    if (tgt.closest('[data-glance-copy]')) { copy(glanceText()); return; }
    const fs = tgt.closest('.foot__sec > summary'); if (fs && !mqPhone.matches) { e.preventDefault(); return; }
    const inMenu = tgt.closest('#rw-menu a[href]');
    if (inMenu && !inMenu.hasAttribute('data-open') && !inMenu.target) {
      const href = inMenu.getAttribute('href');
      if (href.indexOf('#') !== 0 && href.split('#')[0] === location.pathname.split('/').pop()) closeDialog();
    }
  });
  d.addEventListener('change', (e) => {
    const tg = e.target.closest('[data-pref-toggle]'); if (!tg) return;
    setPref(tg.getAttribute('data-pref-toggle'), tg.checked);
  });
  d.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (aaPanel && !aaPanel.hidden) { closeAa(true); return; }
    if (stack.length) { e.preventDefault(); closeDialog(); }
  });
  const mq = $('#rw-menu-q');
  if (mq) { mq.addEventListener('input', () => menuSearch(mq.value)); const f = mq.closest('form'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const a = $('[data-menu-results] a'); if (a) a.click(); }); }

  let rT = 0;
  w.addEventListener('resize', () => { cancelAnimationFrame(rT); rT = requestAnimationFrame(() => { refit(); if (stack.length) setOvlTop(); }); });
  w.addEventListener('scroll', () => { if (stack.length) setOvlTop(); }, { passive: true });
  const onMq = (mql, fn) => { if (mql.addEventListener) mql.addEventListener('change', fn); else mql.addListener(fn); };
  onMq(mqPhone, () => { syncFoot(); fitChips(); if (aaPanel) closeAa(); });
  onMq(mqReduce, () => { if (prefs.calm == null) applyPrefs(); });
  d.addEventListener('rw:dialog-open', (e) => { if (e.detail.id === 'rw-glance') fillGlance(); });

  /* ------------------------------------------------------------- init ---- */
  markCurrent();
  applyPrefs(true);
  applyLang();
  syncWa();
  initFinders(); initEnquiries(); initTabs(); initFilters(); initFaq();
  syncFoot();
  revealSupply();
  alternate();
  renderPrints(d).then(() => { revealSupply(); buildReviewBar(); });
  buildReviewBar();
  fitChips();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(refit);
  fitNav();
  watchFit();
  w.addEventListener('load', refit);

  /* -------------------------------------------------------- public API --- */
  w.RW = {
    version: '3.0.0',
    school: SCHOOL,
    base: BASE,
    page: PAGE,
    prefs: { get: () => Object.assign({ calmActive: isCalm(), saveActive: isSave() }, prefs), set: setPref },
    isCalm: isCalm, isSave: isSave,
    lang: lang,
    t: t,
    i18n: { add: (dict) => { Object.assign(TA, dict || {}); applyLang(); }, apply: applyLang },
    review: () => REVIEW,
    revealSupply: (scope) => { revealSupply(scope); buildReviewBar(); },
    dialog: { open: openDialog, close: closeDialog, current: currentDialog },
    sheet: { open: openSheet },
    listen: { open: openListen },
    enquiry: { open: openEnquiry },
    finder: { open: (opener) => openDialog('rw-finder', opener) },
    answers: { open: (opener) => openDialog('rw-answers', opener) },
    glance: { open: (opener) => openDialog('rw-glance', opener), text: glanceText },
    menu: { open: (opener) => openDialog('rw-menu', opener) },
    wa: { link: wa.link, share: wa.share, sync: syncWa },
    copy: copy,
    toast: toast,
    ics: ics,
    eventShareText: eventShareText,
    plates: plates,
    renderPrints: renderPrints,
    init: (scope) => { syncWa(scope); initFinders(scope); initEnquiries(scope); initTabs(scope); initFilters(scope); initFaq(scope); revealSupply(scope); renderPrints(scope); applyLang(); alternate(); buildReviewBar(); },
    initTabs: initTabs, initFilters: initFilters, initFaq: initFaq,
    alternate: alternate, fitNav: fitNav, fitChips: fitChips,
    on: (name, fn) => d.addEventListener('rw:' + name, (e) => fn(e.detail))
  };
  emit('ready', { page: PAGE });
})();
