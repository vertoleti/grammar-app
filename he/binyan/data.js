/* בניינים · Verb patterns: one root, several patterns, each with its own meaning (learn / teach, see / show,
   wear / get dressed / dress someone, write / be written). Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'he-binyan', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right', autoParallel: true,
  kinds: ['paal', 'piel', 'hifil', 'hitpael', 'nifal'],
  topics: {
    act: 'פעל, פיעל, הפעיל · learn or teach, see or show',
    refl: 'התפעל · to yourself: התלבש, התעורר',
    pass: 'סביל · נכתב, נבנה, נוקה, הוחלט'
  },
  levels: { act: 'B1', refl: 'B1', pass: 'B1' },
  opts: {
    paal: { name: 'פעל · pa’al', use: 'the basic meaning: לומד (learns), רואה (sees), לובש (wears)' },
    piel: { name: 'פיעל · pi’el', use: 'often a stronger or causing meaning: מלמד (teaches), מגדל (raises)' },
    hifil: { name: 'הפעיל · hif’il', use: 'making someone do it: מראה (shows = makes see), מאכיל (feeds), מלביש (dresses someone)' },
    hitpael: { name: 'התפעל · hitpa’el', use: 'doing it to yourself or each other: מתלבש (gets dressed), מתעורר (wakes up)' },
    nifal: { name: 'נפעל · nif’al', use: 'the passive of pa’al, or something that happens by itself: נכתב (was written), נפתחה (opened)' },
    pual: { name: 'פועל · pu’al', use: 'the passive of pi’el: נוקה (was cleaned), סופר (was told)' },
    hufal: { name: 'הופעל · huf’al', use: 'the passive of hif’il: הוחלט (was decided), הוזמן (was ordered)' }
  },
  rules: {
    act: ['One root, several patterns', 'A root of three letters carries a core meaning; the pattern (בניין) adds who does what. ל־מ־ד: לומד (learns, pa’al), מלמד (teaches, pi’el). ר־א־ה: רואה (sees), מראה (shows, hif’il: makes someone see). ג־ד־ל: גדל (grows), מגדל (raises). א־כ־ל: אוכל (eats), מאכיל (feeds).', 'הילדים לומדים, והמורה מלמד אותם.'],
    refl: ['Hitpa’el: to yourself', 'Hitpa’el often means doing the action to yourself: לבש (wore) → התלבש (got dressed); and hif’il does it to someone else: הלביש (dressed someone). Likewise ע־ו־ר: התעורר (woke up) and העיר (woke someone up).', 'הוא התלבש מהר. אמא הלבישה את התינוק.'],
    pass: ['The passive: נפעל, פועל, הופעל', 'Each active pattern has a passive. Pa’al → nif’al: כתב → נכתב (was written), בנה → נבנה. Pi’el → pu’al: ניקה → נוקה (was cleaned). Hif’il → huf’al: החליט → הוחלט (was decided). Nif’al also describes something that happens by itself: הדלת נפתחה (the door opened).', 'המכתב נכתב אתמול, וההחלטה הוחלטה מהר.']
  },
  data: `
act|דני ___ עברית באולפן.|Danny is learning Hebrew at the ulpan.|ל־מ־ד|paal;piel|paal|לומד;מלמד||act|learning|
act|המורה שלי ___ עברית כבר עשרים שנה.|My teacher has been teaching Hebrew for twenty years.|ל־מ־ד|paal;piel|piel|לומד;מלמד||act|teaching|
act|דני ___ את הים מהחלון.|Danny can see the sea from the window.|ר־א־ה|paal;hifil|paal|רואה;מראה||act|sees|
act|דני ___ לי תמונות מהטיול.|Danny is showing me photos from the trip.|ר־א־ה|paal;hifil|hifil|רואה;מראה||act|shows|Showing = making someone see: hif’il.
act|הילדים ___ מהר.|Children grow up fast.|ג־ד־ל|paal;piel|paal|גדלים;מגדלים||act|grow up|
act|הם ___ שלושה ילדים.|They’re raising three children.|ג־ד־ל|paal;piel|piel|גדלים;מגדלים||act|raising|
act|אבא ___ את התינוק.|Dad is feeding the baby.|א־כ־ל|paal;hifil|hifil|אוכל;מאכיל||act|feeding|Feeding = making someone eat: hif’il.
act|התינוק כבר ___ לבד.|The baby already eats by himself.|א־כ־ל|paal;hifil|paal|אוכל;מאכיל||act|eats|
refl|הילד ___ לבד.|The boy got dressed by himself.|ל־ב־ש|paal;hifil;hitpael|hitpael|לבש;הלביש;התלבש||refl|got dressed|
refl|אמא ___ את התינוק.|Mum dressed the baby.|ל־ב־ש|paal;hifil;hitpael|hifil|לבשה;הלבישה;התלבשה||refl|dressed (someone)|
refl|היא ___ שמלה אדומה.|She wore a red dress.|ל־ב־ש|paal;hifil;hitpael|paal|לבשה;הלבישה;התלבשה||refl|wore|
refl|הוא ___ מאוחר היום.|He woke up late today.|ע־ו־ר|hifil;hitpael|hitpael|העיר;התעורר||refl|woke up|
refl|אמא ___ אותי בשבע.|Mum woke me up at seven.|ע־ו־ר|hifil;hitpael|hifil|העירה;התעוררה||refl|woke (someone)|
pass|המכתב ___ אתמול.|The letter was written yesterday.|כ־ת־ב|paal;nifal|nifal|כתב;נכתב||pass|was written|
pass|הסופר ___ את הספר בשנה אחת.|The author wrote the book in one year.|כ־ת־ב|paal;nifal|paal|כתב;נכתב||pass|wrote|
pass|הבית ___ לפני מאה שנה.|The house was built a hundred years ago.|ב־נ־ה|paal;nifal|nifal|בנה;נבנה||pass|was built|
pass|הדלת ___ פתאום.|The door suddenly opened.|פ־ת־ח|paal;nifal|nifal|פתחה;נפתחה||pass|opened (by itself)|Nobody opened it: nif’al.
pass|החדר ___ לפני שהאורחים הגיעו.|The room was cleaned before the guests arrived.|נ־ק־ה|piel;pual|pual|ניקה;נוקה||pass|was cleaned|
pass|הם ___ את החדר.|They cleaned the room.|נ־ק־ה|piel;pual|piel|ניקו;נוקו||pass|cleaned|
pass|ההחלטה ___ אתמול.|The decision was made yesterday.|ח־ל־ט|hifil;hufal|hufal|החליטה;הוחלטה||pass|was made|
pass|הממשלה ___ להעלות מסים.|The government decided to raise taxes.|ח־ל־ט|hifil;hufal|hifil|החליטה;הוחלטה||pass|decided|
pass|הכרטיסים ___ תוך שעה.|The tickets were sold within an hour.|מ־כ־ר|paal;nifal|nifal|מכרו;נמכרו||pass|were sold|
`
});
