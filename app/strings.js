/* Every word the app shows. To add a language, copy `en`, translate, and add it to LANGS.
 * DRAFT: `hi` was machine-drafted and has not been checked by a native speaker.
 * DRAFT: exam rules in every language need checking by the exam body or a disability-rights expert. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Strings = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var en = {
    app: 'Scribe Saathi', skip: 'Skip to main content', navLabel: 'Main', draft: 'DRAFT',
    demoBar: 'Demo with made-up people. Nothing is sent to anyone.',
    navHome: 'Home', navMine: 'My exams', navJoin: 'Volunteer', navDesk: 'Coordinator', navSettings: 'Settings',

    homeTitle: 'Get a scribe for your exam', homeLead: 'Tell us your exam. A coordinator finds a checked volunteer who fits the rules.',
    homeAsk: 'I need a scribe', homeAskSub: 'About 3 minutes. No name needed.',
    homeJoin: 'I can be a scribe', homeJoinSub: 'School and college students are needed most.',
    homeDesk: 'I am a coordinator', homeDeskSub: 'Match, confirm, remind and brief.',
    homeHow: 'How it works', how1: 'You tell us the exam, date, city and language.', how2: 'We check who is allowed to write it, and who is free.',
    how3: 'Your scribe learns how you like to work.', how4: 'A second scribe stays ready, in case the first cannot come.',

    askTitle: 'I need a scribe', stepOf: 'Step {n} of {total}', next: 'Next', back: 'Back', send: 'Save my request',
    step1: 'Your exam', step2: 'When and where', step3: 'How you like to work',
    qExamType: 'Which kind of exam?', cbse: 'CBSE board exam', competitive: 'Entrance or job exam', other: 'Another board or a college exam',
    qRoute: 'Who brings the scribe?', own: 'I bring my own', centre: 'The exam centre gives one', routeHelp: 'The rules are different for each. Ask your school if you are not sure.',
    ownLast: 'For these exams, the exam body gives you a scribe. You can bring your own only if it cannot. Ask first.',
    qLevel: 'Which class or year is the exam for?', qQual: 'What must you have passed to sit this exam?', qSubject: 'Which subject?', qLanguage: 'Which language will you speak your answers in?',
    qCity: 'Which city?', qDate: 'Exam date', qDuration: 'How long is the paper?', hours: '{h} hours',
    qHelp: 'What helps you? Choose any.', slow: 'I pause to think. Please wait.', repeat: 'Read my last line back when I ask.', spell: 'I may spell words my own way.',
    question: 'Read each question to me twice.', order: 'I may jump between questions.', quiet: 'Please do not chat or hurry me.',
    qTerms: 'Hard words or signs in this subject', termsHelp: 'Your scribe can practise these before the exam.',
    qMinor: 'I am under 18', consent: 'I agree to save this request on this device. If I am under 18, my parent or guardian agrees too.',
    noName: 'We do not ask for your name, school or phone number.', choose: 'Choose',

    mineTitle: 'My exams', mineEmpty: 'You have no requests yet.', mineAdd: 'Ask for a scribe', saved: 'Request {id} is saved.',
    daysLeft: '{n} days left', dayLeft1: '1 day left', today: 'Today', past: 'Exam date has passed',
    p_open: 'Looking for a scribe', p_invited: 'Asked a scribe, waiting', p_confirmed: 'Scribe confirmed', p_ready: 'Scribe is ready', p_closed: 'Finished',
    urgent: 'Urgent', backupYes: 'Backup scribe ready', backupNo: 'No backup yet',
    extra: 'Extra time', extraVal: '{m} more minutes', extraHelp: 'At least 20 minutes for each hour of the paper. Your school or exam body must approve it.',
    docs: 'Papers to get ready', doc_cert: 'Disability certificate from an approved hospital or body', doc_school: 'Ask your school to apply to CBSE for you',
    doc_annexb: 'Annexure-B: the form with your scribe’s details', doc_admit: 'Admit card', doc_meet: 'Meet your scribe. CBSE allows this two days before the exam.',
    doc_app1: 'Appendix-I: hospital certificate that you need a scribe', doc_app2: 'Appendix-II: your letter about your own scribe', doc_ask: 'Ask your board or college for its scribe rules in writing',
    seeBrief: 'See what your scribe is told', view: 'Open',

    joinTitle: 'I can be a scribe', joinLead: 'You write exactly what the student says. You do not need to be good at exams.',
    joinWhy: 'Most exams need a scribe who is studying below the student’s level. A Class 9 student can write for Class 10. A graduate often cannot.',
    qName: 'First name', qMyLevel: 'Which class or year are you in, or did you last finish?', qStudying: 'I am studying in it now',
    qSubjects: 'Subjects you know well', qLanguages: 'Languages you can write', qFrom: 'Free from', qTo: 'Free until',
    guardianOk: 'My parent or guardian agrees and will come with me', promise: 'I will write only what the student says. If I cannot come, I will tell the coordinator at once.',
    joinSave: 'Join as a volunteer', joinDone: 'Thank you, {name}. A coordinator must check your identity before you are matched.',

    deskTitle: 'Coordinator', deskNeed: 'Need a scribe', deskUrgent: 'Urgent', deskReady: 'Confirmed', deskDue: 'Reminders due', deskRequests: 'Exams', deskVols: 'Volunteers',
    toCheck: 'Waiting for your check', check: 'I checked their identity', checkNone: 'Nobody is waiting.', vetHelp: 'See the person and their identity card. For anyone under 18, speak to a parent too.',
    reqLine: '{subject}, {level}', inLang: 'Answers in {lang}', ref: 'Request {id}',
    whoCan: 'Who may write this exam', r_cbseOwn: 'CBSE: your own scribe must be one step below the student.', r_cbseCentre: 'CBSE: a centre scribe must have passed Class 10, and not be above the exam level.',
    r_competitive: 'Entrance and job exams: two to three years below the qualification needed.', r_unverified: 'We have not checked this board’s rules. We guessed one step below. Ask the board before you confirm anyone.', r_override: 'You set this range yourself.',
    allowed: 'Allowed: {a}', allowedTo: 'Allowed: {a} to {b}', change: 'The exam body told me a different rule', min: 'Lowest', max: 'Highest', saveRule: 'Use this rule', resetRule: 'Go back to the usual rule',
    slotScribe: 'Scribe', slotBackup: 'Backup', empty: 'Nobody yet', st_invited: 'Asked, waiting for a reply', st_confirmed: 'Confirmed',
    saidYes: 'Said yes', saidNo: 'Said no', cannot: 'Cannot come', movedUp: '{name} was the backup and is now the scribe. Brief them now.', nowOpen: 'This place is open again. Ask someone else.',
    offers: 'People who fit', noOffers: 'Nobody fits yet. Look at the near misses below, or ask partner groups.', rejected: 'People who do not fit, and why',
    noConflict: 'I asked: they are not a relative or teacher of the student, and are not taking this exam.', needConflict: 'Tick the box about relatives and teachers first.',
    askScribe: 'Ask {name}', askBackup: 'Ask {name} as backup', record: 'Came to {c} of {n} exams', recordNew: 'New volunteer', under18: 'Under 18: a guardian must come too',
    x_notVetted: 'Not checked yet', x_noGuardian: 'No guardian agreement', x_city: 'Other city', x_language: 'Does not write this language', x_levelHigh: 'Studying at too high a level', x_levelLow: 'Studying at too low a level',
    x_dates: 'Not free that day', x_busy: 'Already booked that day', x_declined: 'Said no before', x_subject: 'Does not know this subject’s signs and words', n_subjectNew: 'Subject is new to them', n_minor: 'Under 18',
    reminders: 'Reminders', remOn: '{n} days before', remOn1: '1 day before', rs_sent: 'Sent', rs_due: 'Send now', rs_skipped: 'Date passed', rs_later: 'Later', examDay: 'Exam', markSent: 'I sent it',
    message: 'Message to send', msgHelp: 'You choose who gets it. The app keeps no phone numbers.', copy: 'Copy', copied: 'Copied.', copyFail: 'Could not copy. Select the text and copy it.', whatsapp: 'Open WhatsApp', sms: 'Open SMS',
    msgInvite: 'Hello {name}. Can you be a scribe? {subject} exam ({level}), {city}, {date}. You will write in {lang}. Please reply YES or NO. Ref {id}.',
    msgRemind: 'Hello {name}. Reminder: you are the scribe for the {subject} exam in {city} on {date}. Bring your identity card. If you cannot come, tell us now. Ref {id}.',
    openBrief: 'Brief the scribe', after: 'After the exam', came: 'The scribe came', missed: 'The scribe did not come', stars: 'How was it for the student?', star5: 'Very good', star3: 'Okay', star1: 'Not good', closed: 'Saved. {name}’s record is updated.', afterLater: 'You can fill this in from the exam day.',

    briefTitle: 'Scribe briefing', briefLang: 'Language of this page', listen: 'Listen', stop: 'Stop', noVoice: 'This device has no voice for this language.', print: 'Print',
    briefDo: 'Do', briefDont: 'Do not', do1: 'Write every word exactly as the student says it.', do2: 'Keep mistakes. The marks are for the student’s own work.', do3: 'Ask “please say that again” if you did not hear.',
    do4: 'Read back what you wrote when the student asks.', do5: 'Tell the invigilator if there is a problem.', dont1: 'Do not correct spelling, grammar or sums.', dont2: 'Do not give hints, even with your face or voice.',
    dont3: 'Do not hurry the student. They have extra time.', dont4: 'Do not talk about the paper or the student afterwards.',
    briefHow: 'How this student works', briefTerms: 'Practise these', briefNone: 'Nothing added. Ask the student when you meet.', briefBefore: 'Before you go', before1: 'Bring your identity card.', before2: 'Come one hour early.', before3: 'If you cannot come, tell the coordinator at once.',
    quizTitle: 'Quick check', q1: 'The student says an answer you know is wrong.', q1a: 'Write what they said', q1b: 'Write the right answer', q2: 'You did not hear a word.', q2a: 'Ask them to say it again', q2b: 'Write your best guess',
    q3: 'You wake up ill on exam day.', q3a: 'Tell the coordinator at once', q3b: 'Send a friend', quizDone: 'Finish briefing', quizWrong: 'Look again at question {n}.', quizOk: 'Briefing done. The scribe is ready.', quizLocked: 'The quick check opens when a scribe is confirmed.',

    setTitle: 'Settings', setLang: 'Language', setSize: 'Text size', size1: 'Normal', size2: 'Large', size3: 'Very large', setSpace: 'More space between letters and lines', setData: 'Your data',
    dataWhere: 'Everything stays in this browser. Nothing is sent to a server.', export: 'Save a copy', import: 'Load a copy', imported: 'Copy loaded.', importBad: 'That file does not work here.', reset: 'Restart the demo', wipe: 'Delete everything',
    wipeAsk: 'Delete all requests and volunteers from this device? You cannot undo this.', resetAsk: 'Replace everything with the demo?', wiped: 'Everything is deleted.', resetDone: 'The demo is ready again.', saveFail: 'This browser could not save. Your changes will be lost when you close it.',

    err: 'Please check {n} answers', err1: 'Please check 1 answer', needCity: 'Type your city.', needDate: 'Choose a date.', pastDate: 'This date has passed.', needChoice: 'Choose one.', needOne: 'Choose at least one.', needConsent: 'We need this to save your request.', needName: 'Type a first name.', dateOrder: 'This must be after the first date.', needGuardian: 'Under 18, we need a guardian’s agreement.', needPromise: 'We need this promise.', badRange: 'The highest must not be below the lowest.',
    actionFail: 'That did not work. Something changed. Please look again.', notFound: 'We could not find that request.',

    L9: 'Class 9', L10: 'Class 10', L11: 'Class 11', L12: 'Class 12', L13: 'Degree year 1', L14: 'Degree year 2', L15: 'Degree year 3', L16: 'Postgraduate year 1', L17: 'Postgraduate year 2', Q12: 'Class 12', Q15: 'A degree', Q17: 'A postgraduate degree',
    s_maths: 'Maths', s_science: 'Science', s_physics: 'Physics', s_chemistry: 'Chemistry', s_biology: 'Biology', s_accounts: 'Accounts', s_computer: 'Computer science', s_social: 'Social science', s_economics: 'Economics', s_english: 'English', s_hindi: 'Hindi', s_general: 'General knowledge',
    l_en: 'English', l_hi: 'Hindi', l_mr: 'Marathi', l_kn: 'Kannada', l_ta: 'Tamil', l_te: 'Telugu', l_bn: 'Bengali', l_gu: 'Gujarati', l_ml: 'Malayalam', l_pa: 'Punjabi', l_or: 'Odia', l_ur: 'Urdu'
  };
  var hi = {
    app: 'स्क्राइब साथी', skip: 'मुख्य सामग्री पर जाएँ', navLabel: 'मुख्य', draft: 'मसौदा',
    demoBar: 'यह डेमो है। लोग काल्पनिक हैं। किसी को कुछ नहीं भेजा जाता।',
    navHome: 'होम', navMine: 'मेरी परीक्षाएँ', navJoin: 'स्वयंसेवक', navDesk: 'समन्वयक', navSettings: 'सेटिंग',

    homeTitle: 'अपनी परीक्षा के लिए लेखक पाएँ', homeLead: 'अपनी परीक्षा बताएँ। समन्वयक नियमों के अनुसार जाँचा हुआ स्वयंसेवक ढूँढेंगे।',
    homeAsk: 'मुझे लेखक चाहिए', homeAskSub: 'लगभग 3 मिनट। नाम नहीं चाहिए।',
    homeJoin: 'मैं लेखक बन सकता/सकती हूँ', homeJoinSub: 'स्कूल और कॉलेज के छात्रों की सबसे ज़्यादा ज़रूरत है।',
    homeDesk: 'मैं समन्वयक हूँ', homeDeskSub: 'मिलाएँ, पक्का करें, याद दिलाएँ और समझाएँ।',
    homeHow: 'यह कैसे काम करता है', how1: 'आप परीक्षा, तारीख, शहर और भाषा बताते हैं।', how2: 'हम देखते हैं कि कौन लिख सकता है और कौन खाली है।',
    how3: 'आपका लेखक सीखता है कि आप कैसे काम करते हैं।', how4: 'पहला लेखक न आ पाए तो दूसरा तैयार रहता है।',

    askTitle: 'मुझे लेखक चाहिए', stepOf: 'चरण {n} / {total}', next: 'आगे', back: 'पीछे', send: 'मेरा अनुरोध सहेजें',
    step1: 'आपकी परीक्षा', step2: 'कब और कहाँ', step3: 'आप कैसे काम करते हैं',
    qExamType: 'किस तरह की परीक्षा?', cbse: 'CBSE बोर्ड परीक्षा', competitive: 'प्रवेश या नौकरी की परीक्षा', other: 'दूसरा बोर्ड या कॉलेज परीक्षा',
    qRoute: 'लेखक कौन लाएगा?', own: 'मैं अपना लाऊँगा/लाऊँगी', centre: 'परीक्षा केंद्र देगा', routeHelp: 'दोनों के नियम अलग हैं। पक्का न हो तो स्कूल से पूछें।',
    ownLast: 'इन परीक्षाओं में परीक्षा संस्था लेखक देती है। वह न दे पाए तभी आप अपना ला सकते हैं। पहले पूछें।',
    qLevel: 'परीक्षा किस कक्षा या वर्ष की है?', qQual: 'इस परीक्षा के लिए क्या पास होना ज़रूरी है?', qSubject: 'कौन सा विषय?', qLanguage: 'आप उत्तर किस भाषा में बोलेंगे?',
    qCity: 'कौन सा शहर?', qDate: 'परीक्षा की तारीख', qDuration: 'पेपर कितने समय का है?', hours: '{h} घंटे',
    qHelp: 'आपको किससे मदद मिलती है? कोई भी चुनें।', slow: 'मैं सोचने के लिए रुकता/रुकती हूँ। कृपया रुकें।', repeat: 'मेरे कहने पर आखिरी पंक्ति पढ़कर सुनाएँ।', spell: 'मैं शब्दों के हिज्जे अपने ढंग से बोल सकता/सकती हूँ।',
    question: 'हर प्रश्न मुझे दो बार पढ़कर सुनाएँ।', order: 'मैं प्रश्नों का क्रम बदल सकता/सकती हूँ।', quiet: 'कृपया बातें न करें और जल्दी न कराएँ।',
    qTerms: 'इस विषय के कठिन शब्द या चिह्न', termsHelp: 'लेखक परीक्षा से पहले इनका अभ्यास कर सकता है।',
    qMinor: 'मेरी उम्र 18 से कम है', consent: 'मैं यह अनुरोध इस डिवाइस पर सहेजने के लिए सहमत हूँ। उम्र 18 से कम है तो मेरे माता-पिता या अभिभावक भी सहमत हैं।',
    noName: 'हम आपका नाम, स्कूल या फ़ोन नंबर नहीं पूछते।', choose: 'चुनें',

    mineTitle: 'मेरी परीक्षाएँ', mineEmpty: 'अभी कोई अनुरोध नहीं है।', mineAdd: 'लेखक माँगें', saved: 'अनुरोध {id} सहेजा गया।',
    daysLeft: '{n} दिन बाकी', dayLeft1: '1 दिन बाकी', today: 'आज', past: 'परीक्षा की तारीख निकल गई',
    p_open: 'लेखक ढूँढ रहे हैं', p_invited: 'लेखक से पूछा है, इंतज़ार है', p_confirmed: 'लेखक पक्का है', p_ready: 'लेखक तैयार है', p_closed: 'पूरा हुआ',
    urgent: 'तुरंत', backupYes: 'दूसरा लेखक तैयार है', backupNo: 'दूसरा लेखक अभी नहीं',
    extra: 'अतिरिक्त समय', extraVal: '{m} मिनट और', extraHelp: 'पेपर के हर घंटे पर कम से कम 20 मिनट। स्कूल या परीक्षा संस्था की मंज़ूरी ज़रूरी है।',
    docs: 'ये कागज़ तैयार रखें', doc_cert: 'मान्य अस्पताल या संस्था का दिव्यांगता प्रमाणपत्र', doc_school: 'स्कूल से कहें कि आपके लिए CBSE में आवेदन करे',
    doc_annexb: 'Annexure-B: लेखक की जानकारी का फ़ॉर्म', doc_admit: 'प्रवेश पत्र', doc_meet: 'अपने लेखक से मिलें। CBSE परीक्षा से दो दिन पहले इसकी अनुमति देता है।',
    doc_app1: 'Appendix-I: अस्पताल का प्रमाणपत्र कि आपको लेखक चाहिए', doc_app2: 'Appendix-II: अपने लेखक के बारे में आपका पत्र', doc_ask: 'अपने बोर्ड या कॉलेज से लेखक के नियम लिखित में माँगें',
    seeBrief: 'देखें कि लेखक को क्या बताया जाता है', view: 'खोलें',

    joinTitle: 'मैं लेखक बन सकता/सकती हूँ', joinLead: 'आप वही लिखते हैं जो छात्र बोलता है। परीक्षा में अच्छा होना ज़रूरी नहीं।',
    joinWhy: 'ज़्यादातर परीक्षाओं में लेखक छात्र से नीचे की कक्षा का होना चाहिए। कक्षा 9 का छात्र कक्षा 10 के लिए लिख सकता है। स्नातक अक्सर नहीं लिख सकते।',
    qName: 'पहला नाम', qMyLevel: 'आप किस कक्षा या वर्ष में हैं, या आखिरी कौन सा पूरा किया?', qStudying: 'मैं अभी इसमें पढ़ रहा/रही हूँ',
    qSubjects: 'जो विषय आप अच्छे से जानते हैं', qLanguages: 'जो भाषाएँ आप लिख सकते हैं', qFrom: 'कब से खाली हैं', qTo: 'कब तक खाली हैं',
    guardianOk: 'मेरे माता-पिता या अभिभावक सहमत हैं और साथ आएँगे', promise: 'मैं वही लिखूँगा/लिखूँगी जो छात्र बोलेगा। न आ सकूँ तो तुरंत समन्वयक को बताऊँगा/बताऊँगी।',
    joinSave: 'स्वयंसेवक बनें', joinDone: 'धन्यवाद, {name}। मिलाने से पहले समन्वयक आपकी पहचान जाँचेंगे।',

    deskTitle: 'समन्वयक', deskNeed: 'लेखक चाहिए', deskUrgent: 'तुरंत', deskReady: 'पक्के', deskDue: 'याद दिलाना है', deskRequests: 'परीक्षाएँ', deskVols: 'स्वयंसेवक',
    toCheck: 'आपकी जाँच बाकी है', check: 'मैंने पहचान जाँच ली', checkNone: 'कोई बाकी नहीं है।', vetHelp: 'व्यक्ति और पहचान पत्र देखें। 18 से कम उम्र हो तो माता-पिता से भी बात करें।',
    reqLine: '{subject}, {level}', inLang: 'उत्तर {lang} में', ref: 'अनुरोध {id}',
    whoCan: 'यह परीक्षा कौन लिख सकता है', r_cbseOwn: 'CBSE: अपना लेखक छात्र से एक स्तर नीचे होना चाहिए।', r_cbseCentre: 'CBSE: केंद्र का लेखक कक्षा 10 पास हो, और परीक्षा के स्तर से ऊपर न हो।',
    r_competitive: 'प्रवेश और नौकरी की परीक्षाएँ: ज़रूरी योग्यता से दो से तीन साल नीचे।', r_unverified: 'हमने इस बोर्ड के नियम नहीं जाँचे हैं। हमने एक स्तर नीचे माना है। किसी को पक्का करने से पहले बोर्ड से पूछें।', r_override: 'यह सीमा आपने खुद तय की है।',
    allowed: 'अनुमति: {a}', allowedTo: 'अनुमति: {a} से {b}', change: 'परीक्षा संस्था ने मुझे अलग नियम बताया', min: 'सबसे नीचे', max: 'सबसे ऊपर', saveRule: 'यह नियम लगाएँ', resetRule: 'सामान्य नियम पर लौटें',
    slotScribe: 'लेखक', slotBackup: 'दूसरा लेखक', empty: 'अभी कोई नहीं', st_invited: 'पूछा है, जवाब का इंतज़ार', st_confirmed: 'पक्का',
    saidYes: 'हाँ कहा', saidNo: 'ना कहा', cannot: 'नहीं आ सकते', movedUp: '{name} दूसरे लेखक थे और अब लेखक हैं। उन्हें अभी समझाएँ।', nowOpen: 'यह जगह फिर खाली है। किसी और से पूछें।',
    offers: 'जो लोग ठीक बैठते हैं', noOffers: 'अभी कोई ठीक नहीं बैठता। नीचे करीबी नाम देखें या साथी संस्थाओं से पूछें।', rejected: 'जो ठीक नहीं बैठते, और क्यों',
    noConflict: 'मैंने पूछा: वे छात्र के रिश्तेदार या शिक्षक नहीं हैं, और यह परीक्षा नहीं दे रहे।', needConflict: 'पहले रिश्तेदार और शिक्षक वाले खाने पर निशान लगाएँ।',
    askScribe: '{name} से पूछें', askBackup: '{name} से दूसरे लेखक के लिए पूछें', record: '{n} में से {c} परीक्षाओं में आए', recordNew: 'नए स्वयंसेवक', under18: '18 से कम: अभिभावक का साथ आना ज़रूरी',
    x_notVetted: 'अभी जाँच नहीं हुई', x_noGuardian: 'अभिभावक की सहमति नहीं', x_city: 'दूसरा शहर', x_language: 'यह भाषा नहीं लिखते', x_levelHigh: 'पढ़ाई का स्तर ज़्यादा ऊपर है', x_levelLow: 'पढ़ाई का स्तर ज़्यादा नीचे है',
    x_dates: 'उस दिन खाली नहीं', x_busy: 'उस दिन पहले से तय है', x_declined: 'पहले ना कहा था', x_subject: 'इस विषय के चिह्न और शब्द नहीं जानते', n_subjectNew: 'विषय उनके लिए नया है', n_minor: '18 से कम उम्र',
    reminders: 'याद दिलाना', remOn: '{n} दिन पहले', remOn1: '1 दिन पहले', rs_sent: 'भेजा', rs_due: 'अभी भेजें', rs_skipped: 'तारीख निकल गई', rs_later: 'बाद में', examDay: 'परीक्षा', markSent: 'मैंने भेज दिया',
    message: 'भेजने का संदेश', msgHelp: 'किसे भेजना है, आप चुनते हैं। ऐप कोई फ़ोन नंबर नहीं रखता।', copy: 'कॉपी करें', copied: 'कॉपी हो गया।', copyFail: 'कॉपी नहीं हुआ। लिखा हुआ चुनकर कॉपी करें।', whatsapp: 'WhatsApp खोलें', sms: 'SMS खोलें',
    msgInvite: 'नमस्ते {name}। क्या आप लेखक बन सकते हैं? {subject} परीक्षा ({level}), {city}, {date}। {lang} में लिखना है। कृपया हाँ या ना में जवाब दें। संदर्भ {id}।',
    msgRemind: 'नमस्ते {name}। याद रखें: {date} को {city} में {subject} परीक्षा के लेखक आप हैं। पहचान पत्र लाएँ। न आ सकें तो अभी बताएँ। संदर्भ {id}।',
    openBrief: 'लेखक को समझाएँ', after: 'परीक्षा के बाद', came: 'लेखक आए', missed: 'लेखक नहीं आए', stars: 'छात्र को कैसा लगा?', star5: 'बहुत अच्छा', star3: 'ठीक', star1: 'अच्छा नहीं', closed: 'सहेजा गया। {name} का रिकॉर्ड बदल गया।', afterLater: 'इसे परीक्षा के दिन से भर सकते हैं।',

    briefTitle: 'लेखक के लिए निर्देश', briefLang: 'इस पेज की भाषा', listen: 'सुनें', stop: 'रोकें', noVoice: 'इस डिवाइस में इस भाषा की आवाज़ नहीं है।', print: 'प्रिंट करें',
    briefDo: 'यह करें', briefDont: 'यह न करें', do1: 'हर शब्द ठीक वैसा लिखें जैसा छात्र बोले।', do2: 'गलतियाँ वैसी ही रहने दें। अंक छात्र के अपने काम के हैं।', do3: 'सुनाई न दे तो कहें “कृपया फिर से बोलें”।',
    do4: 'छात्र कहे तो लिखा हुआ पढ़कर सुनाएँ।', do5: 'कोई समस्या हो तो निरीक्षक को बताएँ।', dont1: 'हिज्जे, व्याकरण या हिसाब न सुधारें।', dont2: 'कोई इशारा न दें, चेहरे या आवाज़ से भी नहीं।',
    dont3: 'छात्र से जल्दी न कराएँ। उनके पास अतिरिक्त समय है।', dont4: 'बाद में पेपर या छात्र के बारे में बात न करें।',
    briefHow: 'यह छात्र कैसे काम करता है', briefTerms: 'इनका अभ्यास करें', briefNone: 'कुछ नहीं लिखा है। मिलने पर छात्र से पूछें।', briefBefore: 'जाने से पहले', before1: 'अपना पहचान पत्र लाएँ।', before2: 'एक घंटा पहले आएँ।', before3: 'न आ सकें तो तुरंत समन्वयक को बताएँ।',
    quizTitle: 'छोटी जाँच', q1: 'छात्र ऐसा उत्तर बोलता है जो आपको गलत लगता है।', q1a: 'जो बोला वही लिखें', q1b: 'सही उत्तर लिखें', q2: 'आपको एक शब्द सुनाई नहीं दिया।', q2a: 'फिर से बोलने को कहें', q2b: 'अंदाज़े से लिखें',
    q3: 'परीक्षा के दिन आप बीमार हैं।', q3a: 'तुरंत समन्वयक को बताएँ', q3b: 'दोस्त को भेज दें', quizDone: 'निर्देश पूरे करें', quizWrong: 'प्रश्न {n} फिर से देखें।', quizOk: 'निर्देश पूरे हुए। लेखक तैयार है।', quizLocked: 'लेखक पक्का होने पर यह जाँच खुलेगी।',

    setTitle: 'सेटिंग', setLang: 'भाषा', setSize: 'अक्षरों का आकार', size1: 'सामान्य', size2: 'बड़ा', size3: 'बहुत बड़ा', setSpace: 'अक्षरों और पंक्तियों के बीच ज़्यादा जगह', setData: 'आपका डेटा',
    dataWhere: 'सब कुछ इसी ब्राउज़र में रहता है। किसी सर्वर पर कुछ नहीं जाता।', export: 'एक कॉपी सहेजें', import: 'कॉपी लोड करें', imported: 'कॉपी लोड हो गई।', importBad: 'यह फ़ाइल यहाँ काम नहीं करती।', reset: 'डेमो फिर से शुरू करें', wipe: 'सब कुछ मिटाएँ',
    wipeAsk: 'इस डिवाइस से सभी अनुरोध और स्वयंसेवक मिटाएँ? यह वापस नहीं होगा।', resetAsk: 'सब कुछ हटाकर डेमो डालें?', wiped: 'सब कुछ मिटा दिया गया।', resetDone: 'डेमो फिर तैयार है।', saveFail: 'यह ब्राउज़र सहेज नहीं पाया। बंद करने पर बदलाव खो जाएँगे।',

    err: 'कृपया {n} उत्तर देखें', err1: 'कृपया 1 उत्तर देखें', needCity: 'अपना शहर लिखें।', needDate: 'तारीख चुनें।', pastDate: 'यह तारीख निकल गई है।', needChoice: 'एक चुनें।', needOne: 'कम से कम एक चुनें।', needConsent: 'अनुरोध सहेजने के लिए यह ज़रूरी है।', needName: 'पहला नाम लिखें।', dateOrder: 'यह पहली तारीख के बाद होनी चाहिए।', needGuardian: '18 से कम उम्र में अभिभावक की सहमति चाहिए।', needPromise: 'यह वादा ज़रूरी है।', badRange: 'सबसे ऊपर वाला सबसे नीचे वाले से कम नहीं हो सकता।',
    actionFail: 'यह नहीं हुआ। कुछ बदल गया है। फिर से देखें।', notFound: 'यह अनुरोध नहीं मिला।',

    L9: 'कक्षा 9', L10: 'कक्षा 10', L11: 'कक्षा 11', L12: 'कक्षा 12', L13: 'स्नातक वर्ष 1', L14: 'स्नातक वर्ष 2', L15: 'स्नातक वर्ष 3', L16: 'स्नातकोत्तर वर्ष 1', L17: 'स्नातकोत्तर वर्ष 2', Q12: 'कक्षा 12', Q15: 'स्नातक डिग्री', Q17: 'स्नातकोत्तर डिग्री',
    s_maths: 'गणित', s_science: 'विज्ञान', s_physics: 'भौतिकी', s_chemistry: 'रसायन', s_biology: 'जीव विज्ञान', s_accounts: 'लेखाशास्त्र', s_computer: 'कंप्यूटर विज्ञान', s_social: 'सामाजिक विज्ञान', s_economics: 'अर्थशास्त्र', s_english: 'अंग्रेज़ी', s_hindi: 'हिंदी', s_general: 'सामान्य ज्ञान',
    l_en: 'अंग्रेज़ी', l_hi: 'हिंदी', l_mr: 'मराठी', l_kn: 'कन्नड़', l_ta: 'तमिल', l_te: 'तेलुगु', l_bn: 'बांग्ला', l_gu: 'गुजराती', l_ml: 'मलयालम', l_pa: 'पंजाबी', l_or: 'ओड़िया', l_ur: 'उर्दू'
  };
  return {
    LANGS: [{ code: 'en', name: 'English', speech: 'en-IN' }, { code: 'hi', name: 'हिन्दी', speech: 'hi-IN', draft: true }],
    en: en, hi: hi
  };
});
