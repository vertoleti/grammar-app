/* עתיד ושם הפועל · The future tense and the infinitive.
   Format: see shared/lines.js. The forms follow the choices in order. In the future “you (m.)” and “she” share one form
   (תכתוב), so an item never offers both. */
buildLine({
  id: 'he-fut', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Future forms right', autoParallel: true,
  kinds: ['1s', '2ms', '2fs', '3ms', '3fs', '1p', '2p', '3p'],
  topics: {
    inf: 'שם הפועל · ללמוד, לדבר, לטוס',
    paal: 'פעל · אכתוב, יכתוב, נכתוב',
    lamedhe: 'פעל ל״ה · אקנה, יקנה, תשתי',
    piel: 'פיעל · אדבר, ידבר, תחכה',
    hifil: 'הפעיל · אזמין, יתחיל, תמליצי'
  },
  levels: { inf: 'A1', paal: 'A2', lamedhe: 'A2', piel: 'A2', hifil: 'B1' },
  opts: {
    '1s': { name: 'אני · I', use: 'prefix א־: אכתוב' },
    '2ms': { name: 'אתה · you (m.)', use: 'prefix ת־: תכתוב' },
    '2fs': { name: 'את · you (f.)', use: 'prefix ת־ and ending -י: תכתבי' },
    '3ms': { name: 'הוא · he, it', use: 'prefix י־: יכתוב' },
    '3fs': { name: 'היא · she, it', use: 'prefix ת־: תכתוב (the same as אתה)' },
    '1p': { name: 'אנחנו · we', use: 'prefix נ־: נכתוב' },
    '2p': { name: 'אתם, אתן · you (pl.)', use: 'prefix ת־ and ending -ו: תכתבו' },
    '3p': { name: 'הם, הן · they', use: 'prefix י־ and ending -ו: יכתבו' },
    inf: { name: 'שם הפועל · infinitive (to …)', use: 'after רוצה, צריך, יכול, אפשר, אסור, מתחיל: ל + the verb: ללמוד, לדבר' },
    pres: { name: 'הווה · present', use: 'something that happens now or regularly: לומד, מדבר' },
    fut: { name: 'עתיד · future', use: 'something that will happen: אלמד, ידבר' }
  },
  rules: {
    inf: ['The infinitive: ללמוד, לדבר', 'The infinitive starts with ל־ and is used after verbs and words like רוצה, צריך, יכול, מתחיל, אפשר, אסור, מותר: אני רוצה ללמוד. It never changes for the person. Each pattern has its own shape: לכתוב, לגור, לקנות, לדבר, להזמין, להתלבש.', 'אני רוצה ללמוד עברית, אבל אסור לעשן כאן.'],
    paal: ['Future tense: pa’al (אכתוב)', 'The future marks the person with a prefix, and for some persons an ending too: אכתוב, תכתוב, תכתבי, יכתוב, תכתוב, נכתוב, תכתבו, יכתבו. Most pa’al verbs have an o here and keep its ו: אכתוב, יסגור. Some have an a and are written without ו: ללמוד → אלמד, לשמוע → אשמע. Before -י and -ו the ו drops: תכתבי, יכתבו.', 'מחר אכתוב לך מכתב, והילדים ילמדו בבית ספר חדש.'],
    lamedhe: ['Future tense: verbs ending in ה (אקנה)', 'Verbs like לקנות end in -ה in the future: אקנה, תקנה, יקנה, נקנה; with -י and -ו the ה drops: תקני, תקנו, יקנו.', 'מחר אקנה מתנה, ואת תשתי קפה.'],
    piel: ['Future tense: pi’el (אדבר)', 'Pi’el in the future: אדבר, תדבר, תדברי, ידבר, נדבר, תדברו, ידברו. After מי, use the הוא form: מי ידבר?', 'אדבר איתו מחר. מי יבשל?'],
    hifil: ['Future tense: hif’il (אזמין)', 'Hif’il in the future keeps the י before the last root letter: אזמין, תזמין, תזמיני, יזמין, נזמין, תזמינו, יזמינו.', 'אזמין מונית, והשיעור יתחיל בעוד חמש דקות.']
  },
  data: `
inf|אני רוצה ___ עברית.|I want to learn Hebrew.|ללמוד|inf;pres;fut|inf|ללמוד;לומד;אלמד||inf|רוצה|After רוצה: the infinitive.
inf|אסור ___ כאן.|Smoking is forbidden here.|לעשן|inf;pres;fut|inf|לעשן;מעשן;אעשן||inf|אסור|
inf|הוא ___ עברית כל יום.|He studies Hebrew every day.|ללמוד|inf;pres;fut|pres|ללמוד;לומד;ילמד||inf|כל יום|Every day: the present.
inf|אפשר ___ בכרטיס?|Can I pay by card?|לשלם|inf;pres;fut|inf|לשלם;משלם;ישלם||inf|אפשר|
inf|בשבוע הבא אני ___ לאילת.|Next week I’m flying to Eilat.|לטוס|inf;pres;fut|fut|לטוס;טס;אטוס||inf|בשבוע הבא|Next week: the future. (In speech the present is also used for near plans: אני טס.)|A1|טס
inf|אנחנו צריכים ___ עכשיו.|We need to leave now.|לצאת|inf;pres;fut|inf|לצאת;יוצאים;נצא||inf|צריכים|
paal|מחר אני ___ לך מכתב.|Tomorrow I’ll write you a letter.|לכתוב|1s;3ms;1p;3p|1s|אכתוב;יכתוב;נכתוב;יכתבו||paal|אני|
paal|הוא ___ את החלון אם יהיה קר.|He’ll close the window if it’s cold.|לסגור|1s;3ms;1p;3p|3ms|אסגור;יסגור;נסגור;יסגרו||paal|הוא|
paal|אנחנו ___ את העבודה בעוד שעה.|We’ll finish the work in an hour.|לגמור|1s;3ms;1p;3p|1p|אגמור;יגמור;נגמור;יגמרו||paal|אנחנו|
paal|הילדים ___ בבית ספר חדש.|The children will study at a new school.|ללמוד|1s;3ms;1p;3p|3p|אלמד;ילמד;נלמד;ילמדו||paal|הילדים|
paal|את ___ אותי בעוד עשר שנים?|Will you remember me in ten years? (to a woman)|לזכור|1s;2fs;3ms;1p|2fs|אזכור;תזכרי;יזכור;נזכור||paal|את|
paal|אתם ___ גם בשבת?|Will you (pl.) work on Saturday too?|לעבוד|1s;3ms;2p;3p|2p|אעבוד;יעבוד;תעבדו;יעבדו||paal|אתם|
lamedhe|מחר אני ___ מתנה לאמא.|Tomorrow I’ll buy Mum a present.|לקנות|1s;3ms;1p;3p|1s|אקנה;יקנה;נקנה;יקנו||lamedhe|אני|
lamedhe|מה הם ___ בחופש?|What will they do in the holidays?|לעשות|1s;3ms;1p;3p|3p|אעשה;יעשה;נעשה;יעשו||lamedhe|הם|
lamedhe|אנחנו ___ את הים מהמלון.|We’ll see the sea from the hotel.|לראות|1s;3ms;1p;3p|1p|אראה;יראה;נראה;יראו||lamedhe|אנחנו|
lamedhe|הוא ___ לך מחר.|He’ll answer you tomorrow.|לענות|1s;3ms;1p;3p|3ms|אענה;יענה;נענה;יענו||lamedhe|הוא|
lamedhe|את ___ קפה?|Will you have a coffee? (to a woman)|לשתות|1s;2fs;3ms;1p|2fs|אשתה;תשתי;ישתה;נשתה||lamedhe|את|
piel|אני ___ איתו מחר.|I’ll talk to him tomorrow.|לדבר|1s;3ms;1p;3p|1s|אדבר;ידבר;נדבר;ידברו||piel|אני|
piel|מי ___ ארוחת ערב?|Who’ll cook dinner?|לבשל|1s;3ms;1p;3p|3ms|אבשל;יבשל;נבשל;יבשלו||piel|מי|After מי: the הוא form.
piel|אנחנו ___ בעוד שבוע.|We’ll pay in a week.|לשלם|1s;3ms;1p;3p|1p|אשלם;ישלם;נשלם;ישלמו||piel|אנחנו|
piel|הם ___ בחוץ אחרי בית הספר.|They’ll play outside after school.|לשחק|1s;3ms;1p;3p|3p|אשחק;ישחק;נשחק;ישחקו||piel|הם|
piel|אתה ___ לי בתחנה?|Will you wait for me at the station? (to a man)|לחכות|1s;2ms;1p;3p|2ms|אחכה;תחכה;נחכה;יחכו||piel|אתה|
hifil|אני ___ מונית.|I’ll order a taxi.|להזמין|1s;3ms;1p;3p|1s|אזמין;יזמין;נזמין;יזמינו||hifil|אני|
hifil|השיעור ___ בעוד חמש דקות.|The lesson will start in five minutes.|להתחיל|1s;3ms;1p;3p|3ms|אתחיל;יתחיל;נתחיל;יתחילו||hifil|השיעור|
hifil|הם ___ אותך.|They’ll understand you.|להבין|1s;3ms;1p;3p|3p|אבין;יבין;נבין;יבינו||hifil|הם|
hifil|אנחנו ___ מחר.|We’ll decide tomorrow.|להחליט|1s;3ms;1p;3p|1p|אחליט;יחליט;נחליט;יחליטו||hifil|אנחנו|
hifil|את ___ לי על ספר?|Will you recommend me a book? (to a woman)|להמליץ|1s;2fs;3ms;1p|2fs|אמליץ;תמליצי;ימליץ;נמליץ||hifil|את|
`
});
