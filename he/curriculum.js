/* The Hebrew course, written by hand in teaching order (A1 to B1).
   lessons: grammar lessons. t = title (English, makes sense on its own), ex = a Hebrew example, lv = CEFR level,
     g = grammar guide section, d = drills ('line:topic'), tab = table practice.
   units: the course. Each unit has a can-do goal, its grammar lessons in order, a words theme, a main text (with a culture note),
     extra reading, a phrasebook dialogue, a writing task, a pronunciation set and a checkpoint badge.
   Same shape as de/curriculum.js; see shared/curric.js. */
window.CURRICULUM = {
  lang: 'he',
  lessons: {
    // A1
    h01: { t: 'This and these: זה, זאת, אלה', ex: 'זה הבית שלי. זאת אחותי.', lv: 'A1', g: 'zeh', d: ['he-basics:zeh'] },
    h02: { t: 'Masculine and feminine: adjectives agree', ex: 'הבית גדול, הדירה גדולה', lv: 'A1', g: 'gender', d: ['he-basics:gender'] },
    h03: { t: 'The present tense: כותב, כותבת', ex: 'דנה כותבת, יוסי לומד', lv: 'A1', g: 'present', d: ['he-pres:paal'], tab: 'pres' },
    h04: { t: 'The article ה, and no word for “a”', ex: 'ספר, הספר', lv: 'A1', g: 'article', d: ['he-basics:art'] },
    h05: { t: 'The big house, the house is big', ex: 'הבית הגדול, הבית גדול', lv: 'A1', g: 'adj', d: ['he-basics:adj'] },
    h06: { t: 'There is, I have: יש and אין', ex: 'יש לי אח. אין לי זמן.', lv: 'A1', g: 'yesh', d: ['he-basics:yesh'] },
    h07: { t: 'My, your, his: שלי, שלך, שלו', ex: 'הספר שלי, הבית שלנו', lv: 'A1', g: 'prep', d: ['he-prep:shel'], tab: 'prep' },
    h08: { t: 'Present tense: verbs ending in ה', ex: 'קונה, שותה, רואה', lv: 'A1', g: 'present-patterns', d: ['he-pres:lamedhe'] },
    h09: { t: 'Numbers with masculine and feminine nouns', ex: 'שלושה ילדים, שלוש ילדות', lv: 'A1', g: 'numbers', d: ['he-smix:num'] },
    h10: { t: 'את before a definite object', ex: 'ראיתי את הסרט.', lv: 'A1', g: 'et', d: ['he-basics:et'] },
    h11: { t: 'Need, want, can, may', ex: 'אני רוצה ללמוד. אפשר לשבת?', lv: 'A1', g: 'modal', d: ['he-syntax:modal'] },
    h12: { t: 'Present tense: pi’el', ex: 'מדבר, מבשלת, מחפשים', lv: 'A1', g: 'present-patterns', d: ['he-pres:piel'], tab: 'pres' },
    h13: { t: 'Present tense: hif’il and hitpa’el', ex: 'מזמין, מבינה, מתלבש', lv: 'A1', g: 'present-patterns', d: ['he-pres:hifil', 'he-pres:hitpael'], tab: 'pres' },
    h14: { t: 'Asking questions', ex: 'איפה? לאן? מתי? כמה?', lv: 'A1', g: 'questions', d: ['he-syntax:q'] },
    h15: { t: 'Present tense: גר, קם, בא', ex: 'רון גר בירושלים.', lv: 'A1', g: 'present-patterns', d: ['he-pres:ayin'] },
    h16: { t: 'To me, for him: ל with endings', ex: 'תן לי, אמרתי לה', lv: 'A1', g: 'prep', d: ['he-prep:le'], tab: 'prep' },
    // A2
    h17: { t: 'The past tense: כתבתי, כתב', ex: 'אתמול כתבתי מכתב.', lv: 'A2', g: 'past', d: ['he-past:paal'], tab: 'past' },
    h18: { t: 'Was, were, had: היה', ex: 'היה לי כלב. המסיבה הייתה מעולה.', lv: 'A2', g: 'haya', d: ['he-past:haya'], tab: 'past' },
    h19: { t: 'Past tense: verbs ending in ה', ex: 'קניתי, קנתה, ראיתם', lv: 'A2', g: 'past-patterns', d: ['he-past:lamedhe'], tab: 'past' },
    h20: { t: 'Past tense: pi’el and hif’il', ex: 'דיברתי, הזמנתי, התחיל', lv: 'A2', g: 'past-patterns', d: ['he-past:piel', 'he-past:hifil'], tab: 'past' },
    h21: { t: 'In it, with me: ב and עם with endings', ex: 'בו, בה, איתי, איתנו', lv: 'A2', g: 'prep', d: ['he-prep:be', 'he-prep:im'], tab: 'prep' },
    h22: { t: 'Me, him, her as objects: אותי, אותו', ex: 'אתה זוכר אותי?', lv: 'A2', g: 'prep', d: ['he-prep:et'], tab: 'prep' },
    h23: { t: 'Two nouns together: the construct state', ex: 'עוגת שוקולד, בית הספר', lv: 'A2', g: 'smichut', d: ['he-smix:smichut'] },
    h24: { t: 'The infinitive: ללמוד, לדבר', ex: 'אני רוצה ללמוד עברית.', lv: 'A2', g: 'infinitive', d: ['he-fut:inf'] },
    h25: { t: 'The future tense: אכתוב, יכתוב', ex: 'מחר אכתוב לך.', lv: 'A2', g: 'future', d: ['he-fut:paal'], tab: 'fut' },
    h26: { t: 'Future: verbs ending in ה, and pi’el', ex: 'אקנה, נראה, אדבר', lv: 'A2', g: 'future', d: ['he-fut:lamedhe', 'he-fut:piel'], tab: 'fut' },
    h27: { t: 'That, because, if, when: ש, כי, אם, כש', ex: 'אני חושב שהוא צודק.', lv: 'A2', g: 'conj', d: ['he-syntax:conj'] },
    h28: { t: 'Saying no: לא, אין, אל', ex: 'אני לא מבין. אל תדאג!', lv: 'A2', g: 'neg', d: ['he-syntax:neg'] },
    h29: { t: 'About me, from her: על and מ with endings', ex: 'עליי, ממנה', lv: 'A2', g: 'prep', d: ['he-prep:al', 'he-prep:me'], tab: 'prep' },
    // B1
    h30: { t: 'One root, several patterns: learn or teach', ex: 'לומד, מלמד; רואה, מראה', lv: 'B1', g: 'binyanim', d: ['he-binyan:act'] },
    h31: { t: 'Hitpa’el: doing it to yourself', ex: 'התלבש, הלביש; התעורר', lv: 'B1', g: 'binyanim', d: ['he-binyan:refl', 'he-past:hitpael'] },
    h32: { t: 'Comparing: יותר, פחות, הכי', ex: 'תל אביב יותר גדולה מחיפה.', lv: 'B1', g: 'comp', d: ['he-syntax:comp'] },
    h33: { t: 'The passive: נכתב, נבנה, הוחלט', ex: 'הבית נבנה לפני מאה שנה.', lv: 'B1', g: 'passive', d: ['he-binyan:pass'] },
    h34: { t: 'Future tense: hif’il', ex: 'אזמין, יתחיל, תמליצי', lv: 'B1', g: 'future', d: ['he-fut:hifil'], tab: 'fut' }
  },
  // topic areas: lessons in teaching order jump between areas, so every lesson names its area (shown on the Grammar tab and in “Up next”)
  areas: {
    nouns: { name: 'Nouns, adjectives and numbers', short: 'Nouns', lessons: 'h01 h02 h04 h05 h09 h23' },
    verbs: { name: 'Verbs and tenses', short: 'Verbs', lessons: 'h03 h08 h12 h13 h15 h17 h18 h19 h20 h24 h25 h26 h34' },
    patterns: { name: 'Verb patterns (binyanim)', short: 'Patterns', lessons: 'h30 h31 h33' },
    prep: { name: 'Prepositions with endings', short: 'Prepositions', lessons: 'h07 h16 h21 h22 h29' },
    sent: { name: 'Sentences', short: 'Sentences', lessons: 'h06 h10 h11 h14 h27 h28 h32' }
  },
  units: [
    { id: 'u1', lv: 'A1', title: 'Shalom! I’m new here', can: 'Say who you are, where you’re from and what you do',
      lessons: ['h01', 'h02', 'h03'], words: { theme: 'people', label: 'People' }, read: 'he-a1-shalom', dialog: 'meet',
      write: 'he-w-intro', pron: 'p1', badge: { name: 'First words', icon: '👋' } },
    { id: 'u2', lv: 'A1', title: 'Family and home', can: 'Talk about your family and describe your home',
      lessons: ['h04', 'h05', 'h06', 'h07'], words: { theme: 'home', label: 'Home' }, read: 'he-a1-mishpacha',
      write: 'he-w-family', pron: 'p2', badge: { name: 'At home', icon: '🏠' } },
    { id: 'u3', lv: 'A1', title: 'The café and the shuk', can: 'Order in a café, buy food at the market and pay',
      lessons: ['h08', 'h09', 'h10', 'h11'], words: { theme: 'food', label: 'Food' }, read: 'he-a1-shuk', extra: ['he-a1-kafe'], dialog: 'cafe',
      write: 'he-w-shopping', pron: 'p3', badge: { name: 'Market day', icon: '🍋' } },
    { id: 'u4', lv: 'A1', title: 'My day', can: 'Describe your daily routine and ask simple questions',
      lessons: ['h12', 'h13', 'h14', 'h15', 'h16'], words: { theme: 'time', label: 'Time and days' }, read: 'he-a1-yom', dialog: 'shop',
      write: 'he-w-day', pron: 'p4', badge: { name: 'Every day', icon: '⏰' } },
    { id: 'u5', lv: 'A2', title: 'Last weekend', can: 'Tell someone what you did and where you were',
      lessons: ['h17', 'h18', 'h19', 'h20'], words: { theme: 'leisure', label: 'Free time' }, read: 'he-a2-shabbat', extra: ['he-a2-kibbutz'],
      write: 'he-w-weekend', pron: 'p5', badge: { name: 'Storyteller', icon: '🏕️' } },
    { id: 'u6', lv: 'A2', title: 'In the city', can: 'Ask the way, give directions and talk about places',
      lessons: ['h21', 'h22', 'h23'], words: { theme: 'city', label: 'The city' }, read: 'he-a2-telaviv', dialog: 'directions',
      write: 'he-w-directions', pron: 'p6', badge: { name: 'City walker', icon: '🗺️' } },
    { id: 'u7', lv: 'A2', title: 'Plans and travel', can: 'Talk about plans and get around by bus and train',
      lessons: ['h24', 'h25', 'h26'], words: { theme: 'travel', label: 'Travel' }, read: 'he-a2-tiyul', dialog: 'transport',
      write: 'he-w-plans', badge: { name: 'On the road', icon: '🚌' } },
    { id: 'u8', lv: 'A2', title: 'Health', can: 'Say what’s wrong, explain why, and understand advice',
      lessons: ['h27', 'h28', 'h29'], words: { theme: 'health', label: 'Health' }, read: 'he-a2-rofe', dialog: 'doctor',
      write: 'he-w-sick', badge: { name: 'Feeling better', icon: '🩺' } },
    { id: 'u9', lv: 'B1', title: 'Work and study', can: 'Talk about your work, your studies and your plans for them',
      lessons: ['h30', 'h31', 'h32'], words: { theme: 'work', label: 'Work' }, read: 'he-b1-avoda', dialog: 'interview',
      write: 'he-w-job', badge: { name: 'Hired', icon: '💼' } },
    { id: 'u10', lv: 'B1', title: 'Hebrew and Israel today', can: 'Read about society and history and give your opinion',
      lessons: ['h33', 'h34'], words: { theme: 'society', label: 'Society' }, read: 'he-b1-ivrit',
      write: 'he-w-opinion', badge: { name: 'Ivrit!', icon: '📜' } }
  ]
};
