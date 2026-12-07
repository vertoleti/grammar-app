/* הווה · The present tense: four forms, by gender and number (not by person), in each verb pattern.
   Format: see shared/lines.js. The forms follow the choices in order. In verbs ending in ה the masculine and
   feminine singular are spelled the same (קונה: koneh / konah), so those items offer one of them only. */
buildLine({
  id: 'he-pres', step1: 'Who is it?', step1Short: 'Form', scoreLabel: 'Present forms right', autoParallel: true, labels: true,
  kinds: ['ms', 'fs', 'mp', 'fp'],
  topics: {
    paal: 'פעל · כותב, לומד, הולך',
    ayin: 'פעל ע״ו · גר, קם, שר',
    lamedhe: 'פעל ל״ה · קונה, שותה, רואה',
    piel: 'פיעל · מדבר, מבשל',
    hifil: 'הפעיל · מזמין, מתחיל, מבין',
    hitpael: 'התפעל · מתלבש, מתקלח'
  },
  levels: { paal: 'A1', ayin: 'A1', lamedhe: 'A1', piel: 'A1', hifil: 'A1', hitpael: 'A2' },
  opts: {
    ms: { name: 'הוא · he (m. sg.)', use: 'one man or a masculine noun; also אני and אתה when said by or to a man' },
    fs: { name: 'היא · she (f. sg.)', use: 'one woman or a feminine noun; also אני and את when said by or to a woman' },
    mp: { name: 'הם · they (m. pl.)', use: 'several men, or men and women together; also אנחנו and אתם' },
    fp: { name: 'הן · they (f. pl.)', use: 'several women or feminine nouns only; also אנחנו and אתן' }
  },
  rules: {
    paal: ['Present tense: pa’al (כותב)', 'The present has four forms, chosen by gender and number; the person doesn’t matter (אני כותב, אתה כותב, הוא כותב). In the regular pattern: כותב, כותבת, כותבים, כותבות. With a guttural at the end the feminine is -ַעַת: שומע → שומעת.', 'דנה כותבת מכתב, ויוסי לומד באולפן.'],
    ayin: ['Present tense: verbs like גר', 'Verbs with a middle ו or י (לגור, לקום, לשיר) are short in the present: גר, גרה, גרים, גרות. The feminine ends in -ה, not -ת.', 'מיכל קמה בשש ושרה במקהלה.'],
    lamedhe: ['Present tense: verbs ending in ה (קונה)', 'Verbs whose infinitive ends in -ות (לקנות, לשתות, לראות) have קונה for both he and she (koneh / konah), and קונים, קונות in the plural.', 'אבא קונה לחם, והילדים שותים מים.'],
    piel: ['Present tense: pi’el (מדבר)', 'Pi’el verbs start with מ־ in the present: מדבר, מדברת, מדברים, מדברות. The infinitive is לְדַבֵּר: ל + the three root letters, often with י after the first in full spelling (דיבר in the past).', 'סבא מדבר חמש שפות.'],
    hifil: ['Present tense: hif’il (מזמין)', 'Hif’il verbs start with מ־ and have י before the last root letter: מזמין, מזמינה, מזמינים, מזמינות. The feminine singular ends in -ה.', 'אבי מזמין פיצה, והיא מבינה הכול.'],
    hitpael: ['Present tense: hitpa’el (מתלבש)', 'Hitpa’el verbs start with מת־: מתלבש, מתלבשת, מתלבשים, מתלבשות. They often mean doing something to yourself (מתלבש = gets dressed) or to each other.', 'הילד מתלבש לבד.']
  },
  data: `
paal|דנה ___ מכתב לסבתא.|Dana is writing a letter to her grandma.|לכתוב|ms;fs;mp;fp|fs|כותב;כותבת;כותבים;כותבות||paal|דנה|
paal|יוסי ___ עברית באולפן.|Yossi is learning Hebrew at the ulpan.|ללמוד|ms;fs;mp;fp|ms|לומד;לומדת;לומדים;לומדות||paal|יוסי|
paal|הסטודנטים ___ בספרייה עד הערב.|The students work in the library until the evening.|לעבוד|ms;fs;mp;fp|mp|עובד;עובדת;עובדים;עובדות||paal|הסטודנטים|
paal|הבנות ___ מוזיקה בחדר.|The girls are listening to music in the room.|לשמוע|ms;fs;mp;fp|fp|שומע;שומעת;שומעים;שומעות||paal|הבנות|
paal|אמא שלי ___ שוקולד.|My mother loves chocolate.|לאהוב|ms;fs;mp;fp|fs|אוהב;אוהבת;אוהבים;אוהבות||paal|אמא|
paal|אתה ___ עכשיו הביתה?|Are you going home now? (to a man)|ללכת|ms;fs;mp;fp|ms|הולך;הולכת;הולכים;הולכות||paal|אתה|
paal|דני ורותי ___ באוטובוס לעבודה.|Danny and Ruti go to work by bus.|לנסוע|ms;fs;mp;fp|mp|נוסע;נוסעת;נוסעים;נוסעות||paal|דני ורותי|A man and a woman together: masculine plural.
paal|את ___ איפה המפתחות?|Do you remember where the keys are? (to a woman)|לזכור|ms;fs;mp;fp|fs|זוכר;זוכרת;זוכרים;זוכרות||paal|את|
ayin|רון ___ בירושלים.|Ron lives in Jerusalem.|לגור|ms;fs;mp;fp|ms|גר;גרה;גרים;גרות||ayin|רון|
ayin|מיכל ___ כל בוקר בשש.|Michal gets up every morning at six.|לקום|ms;fs;mp;fp|fs|קם;קמה;קמים;קמות||ayin|מיכל|
ayin|הן ___ במקהלה.|They (f.) sing in a choir.|לשיר|ms;fs;mp;fp|fp|שר;שרה;שרים;שרות||ayin|הן|
ayin|הם ___ לאילת כל חורף.|They fly to Eilat every winter.|לטוס|ms;fs;mp;fp|mp|טס;טסה;טסים;טסות||ayin|הם|
ayin|את ___ מהר!|You run fast! (to a woman)|לרוץ|ms;fs;mp;fp|fs|רץ;רצה;רצים;רצות||ayin|את|
ayin|האורחים ___ בשמונה.|The guests are coming at eight.|לבוא|ms;fs;mp;fp|mp|בא;באה;באים;באות||ayin|האורחים|
lamedhe|אבא ___ לחם במכולת.|Dad buys bread at the corner shop.|לקנות|ms;mp;fp|ms|קונה;קונים;קונות||lamedhe|אבא|
lamedhe|הילדים ___ הרבה מים בקיץ.|The children drink a lot of water in summer.|לשתות|ms;mp;fp|mp|שותה;שותים;שותות||lamedhe|הילדים|
lamedhe|אתן ___ את הים מהחלון?|Can you (f. pl.) see the sea from the window?|לראות|ms;mp;fp|fp|רואה;רואים;רואות||lamedhe|אתן|
lamedhe|מה את ___ הערב?|What are you doing tonight? (to a woman)|לעשות|fs;mp;fp|fs|עושה;עושים;עושות||lamedhe|את|עושה is both oseh (he) and osah (she).
lamedhe|הם ___ בית חדש ליד הים.|They’re building a new house near the sea.|לבנות|ms;mp;fp|mp|בונה;בונים;בונות||lamedhe|הם|
lamedhe|המורה ___ על כל השאלות.|The teacher answers all the questions.|לענות|ms;mp;fp|ms|עונה;עונים;עונות||lamedhe|המורה|
piel|סבא ___ חמש שפות.|Grandpa speaks five languages.|לדבר|ms;fs;mp;fp|ms|מדבר;מדברת;מדברים;מדברות||piel|סבא|
piel|הן ___ ארוחת ערב.|They (f.) are cooking dinner.|לבשל|ms;fs;mp;fp|fp|מבשל;מבשלת;מבשלים;מבשלות||piel|הן|
piel|שירה ___ דירה בתל אביב.|Shira is looking for a flat in Tel Aviv.|לחפש|ms;fs;mp;fp|fs|מחפש;מחפשת;מחפשים;מחפשות||piel|שירה|
piel|הילדים ___ בחצר.|The children are playing in the yard.|לשחק|ms;fs;mp;fp|mp|משחק;משחקת;משחקים;משחקות||piel|הילדים|
piel|דוד ___ במזומן.|David is paying in cash.|לשלם|ms;fs;mp;fp|ms|משלם;משלמת;משלמים;משלמות||piel|דוד|
piel|נועה ___ בבית ספר.|Noa teaches at a school.|ללמד|ms;fs;mp;fp|fs|מלמד;מלמדת;מלמדים;מלמדות||piel|נועה|
hifil|אבי ___ פיצה לכולם.|Avi orders pizza for everyone.|להזמין|ms;fs;mp;fp|ms|מזמין;מזמינה;מזמינים;מזמינות||hifil|אבי|
hifil|את ___ אותי?|Do you understand me? (to a woman)|להבין|ms;fs;mp;fp|fs|מבין;מבינה;מבינים;מבינות||hifil|את|
hifil|הם ___ לעבוד בשמונה.|They start work at eight.|להתחיל|ms;fs;mp;fp|mp|מתחיל;מתחילה;מתחילים;מתחילות||hifil|הם|
hifil|הן ___ לשיר.|They (f.) carry on singing.|להמשיך|ms;fs;mp;fp|fp|ממשיך;ממשיכה;ממשיכים;ממשיכות||hifil|הן|
hifil|יעל ___ לי על ספר טוב.|Yael recommends a good book to me.|להמליץ|ms;fs;mp;fp|fs|ממליץ;ממליצה;ממליצים;ממליצות||hifil|יעל|
hitpael|הילד ___ לבד.|The boy gets dressed by himself.|להתלבש|ms;fs;mp;fp|ms|מתלבש;מתלבשת;מתלבשים;מתלבשות||hitpael|הילד|
hitpael|היא ___ בשבע.|She showers at seven.|להתקלח|ms;fs;mp;fp|fs|מתקלח;מתקלחת;מתקלחים;מתקלחות||hitpael|היא|
hitpael|התלמידים ___ למבחן.|The pupils are preparing for the test.|להתכונן|ms;fs;mp;fp|mp|מתכונן;מתכוננת;מתכוננים;מתכוננות||hitpael|התלמידים|
hitpael|הבנות ___ כל יום.|The girls work out every day.|להתעמל|ms;fs;mp;fp|fp|מתעמל;מתעמלת;מתעמלים;מתעמלות||hitpael|הבנות|
hitpael|אתה ___ לאמא כל יום?|Do you call Mum every day? (to a man)|להתקשר|ms;fs;mp;fp|ms|מתקשר;מתקשרת;מתקשרים;מתקשרות||hitpael|אתה|
`
});
