/* עבר · The past tense: endings by person, in each verb pattern, and היה.
   Format: see shared/lines.js. The forms follow the choices in order. כתבת is both “you (m.)” and “you (f.)” wrote
   (katavta / katavt), so an item never offers both. */
buildLine({
  id: 'he-past', step1: 'Who did it?', step1Short: 'Person', scoreLabel: 'Past forms right', autoParallel: true,
  kinds: ['1s', '2ms', '2fs', '3ms', '3fs', '1p', '2p', '3p'],
  topics: {
    paal: 'פעל · כתבתי, כתב, כתבה',
    haya: 'היה · was, were, had',
    lamedhe: 'פעל ל״ה · קניתי, קנה, קנתה',
    piel: 'פיעל · דיברתי, דיבר',
    hifil: 'הפעיל · הזמנתי, הזמין',
    hitpael: 'התפעל · התלבשתי, התלבש'
  },
  levels: { paal: 'A2', haya: 'A2', lamedhe: 'A2', piel: 'A2', hifil: 'A2', hitpael: 'B1' },
  opts: {
    '1s': { name: 'אני · I', use: 'ending -תי: כתבתי, דיברתי' },
    '2ms': { name: 'אתה · you (m.)', use: 'ending -ת (-tá): כתבת' },
    '2fs': { name: 'את · you (f.)', use: 'ending -ת (-t): כתבת' },
    '3ms': { name: 'הוא · he, it', use: 'the bare form: כתב, דיבר, הזמין' },
    '3fs': { name: 'היא · she, it', use: 'ending -ה: כתבה, דיברה' },
    '1p': { name: 'אנחנו · we', use: 'ending -נו: כתבנו' },
    '2p': { name: 'אתם, אתן · you (pl.)', use: 'ending -תם (or -תן for women only): כתבתם' },
    '3p': { name: 'הם, הן · they', use: 'ending -ו, the same for men and women: כתבו' }
  },
  rules: {
    paal: ['Past tense: pa’al (כתבתי)', 'The past is the root with an ending for the person: כתבתי, כתבת, כתבת, כתב, כתבה, כתבנו, כתבתם / כתבתן, כתבו. Because the ending shows the person, אני, אתה … can be left out: כתבתי מכתב. הוא has no ending at all.', 'אתמול כתבתי מכתב, ורותי למדה באולפן.'],
    haya: ['היה: was, were, had', 'להיות has no present (אני מורה = I am a teacher), but a full past: הייתי, היית, היה, הייתה, היינו, הייתם, היו. In “had” (היה לי) and “there was” (היה) the verb agrees with the thing you had: היה לי כלב, הייתה לי עבודה, היו לי בעיות.', 'אתמול היה יום יפה, והמסיבה הייתה מעולה.'],
    lamedhe: ['Past tense: verbs ending in ה (קניתי)', 'Verbs like לקנות have -י- before the endings: קניתי, קנית, קנה, קנתה (with ת), קנינו, קניתם, קנו.', 'קניתי נעליים, והיא קנתה שמלה.'],
    piel: ['Past tense: pi’el (דיברתי)', 'Pi’el in the past: דיברתי, דיברת, דיבר, דיברה, דיברנו, דיברתם, דיברו. In full spelling a י follows the first root letter: דיבר, בישל, שילם, חיפש.', 'אתמול דיברתי עם אמא, וסבתא בישלה מרק.'],
    hifil: ['Past tense: hif’il (הזמנתי)', 'Hif’il starts with ה־ in the past. With הוא, היא and הם the י stays (הזמין, הזמינה, הזמינו); with the other persons it goes (הזמנתי, הזמנו, הזמנתם).', 'הזמנתי שולחן, והסרט התחיל באיחור.'],
    hitpael: ['Past tense: hitpa’el (התלבשתי)', 'Hitpa’el starts with הת־ in the past: התלבשתי, התלבשת, התלבש, התלבשה, התלבשנו, התלבשתם, התלבשו.', 'הוא התלבש מהר ויצא.']
  },
  data: `
paal|אתמול אני ___ מכתב לחבר.|Yesterday I wrote a letter to a friend.|לכתוב|1s;3ms;3fs;1p|1s|כתבתי;כתב;כתבה;כתבנו||paal|אני|
paal|דני ___ עד מאוחר בלילה.|Danny worked until late at night.|לעבוד|1s;3ms;3fs;3p|3ms|עבדתי;עבד;עבדה;עבדו||paal|דני|
paal|רותי ___ עברית באולפן.|Ruti studied Hebrew at the ulpan.|ללמוד|3ms;3fs;1p;3p|3fs|למד;למדה;למדנו;למדו||paal|רותי|
paal|אנחנו ___ את הדלת.|We closed the door.|לסגור|1s;3fs;1p;3p|1p|סגרתי;סגרה;סגרנו;סגרו||paal|אנחנו|
paal|הם ___ את כל העוגה!|They ate the whole cake!|לאכול|3ms;3fs;1p;3p|3p|אכל;אכלה;אכלנו;אכלו||paal|הם|
paal|אתם ___ את החדשות?|Did you (pl.) hear the news?|לשמוע|1s;3ms;2p;3p|2p|שמעתי;שמע;שמעתם;שמעו||paal|אתם|
paal|את ___ את המפתחות בבית?|Did you forget the keys at home? (to a woman)|לשכוח|1s;2fs;3fs;1p|2fs|שכחתי;שכחת;שכחה;שכחנו||paal|את|
haya|אתמול ___ יום יפה.|Yesterday was a beautiful day.|להיות|1p;3ms;3fs;3p|3ms|היינו;היה;הייתה;היו||haya|יום|יום is masculine.
haya|המסיבה ___ מעולה.|The party was great.|להיות|1s;3ms;3fs;3p|3fs|הייתי;היה;הייתה;היו||haya|המסיבה|מסיבה is feminine.
haya|איפה ___ אתמול בערב, דני?|Where were you last night, Danny?|להיות|1s;2ms;3ms;1p|2ms|הייתי;היית;היה;היינו||haya|דני|Talking to Danny: אתה היית.
haya|אנחנו ___ בירושלים בשבוע שעבר.|We were in Jerusalem last week.|להיות|1s;3fs;1p;3p|1p|הייתי;הייתה;היינו;היו||haya|אנחנו|
haya|___ לי כלב כשהייתי ילד.|I had a dog when I was a child.|להיות|1s;3ms;3fs;3p|3ms|הייתי;היה;הייתה;היו||haya|כלב|“Had” agrees with the thing you had: כלב is masculine.
haya|___ לנו הרבה בעיות.|We had a lot of problems.|להיות|1p;3ms;3fs;3p|3p|היינו;היה;הייתה;היו||haya|בעיות|בעיות is plural: היו.
lamedhe|אני ___ נעליים חדשות.|I bought new shoes.|לקנות|1s;3ms;3fs;3p|1s|קניתי;קנה;קנתה;קנו||lamedhe|אני|
lamedhe|היא ___ קפה בבוקר.|She drank coffee in the morning.|לשתות|3ms;3fs;1p;3p|3fs|שתה;שתתה;שתינו;שתו||lamedhe|היא|
lamedhe|אתם ___ את הסרט החדש?|Have you (pl.) seen the new film?|לראות|1s;3ms;2p;3p|2p|ראיתי;ראה;ראיתם;ראו||lamedhe|אתם|
lamedhe|מה הוא ___ אתמול?|What did he do yesterday?|לעשות|1s;3ms;3fs;1p|3ms|עשיתי;עשה;עשתה;עשינו||lamedhe|הוא|
lamedhe|הם לא ___ לטלפון.|They didn’t answer the phone.|לענות|3ms;3fs;1p;3p|3p|ענה;ענתה;ענינו;ענו||lamedhe|הם|
piel|אתמול אני ___ עם אמא בטלפון.|Yesterday I talked to Mum on the phone.|לדבר|1s;3ms;3fs;3p|1s|דיברתי;דיבר;דיברה;דיברו||piel|אני|
piel|סבתא ___ מרק עוף.|Grandma cooked chicken soup.|לבשל|3ms;3fs;1p;3p|3fs|בישל;בישלה;בישלנו;בישלו||piel|סבתא|
piel|כמה אתם ___ על הכרטיסים?|How much did you (pl.) pay for the tickets?|לשלם|1s;3ms;2p;3p|2p|שילמתי;שילם;שילמתם;שילמו||piel|אתם|
piel|הילדים ___ בחוץ כל היום.|The children played outside all day.|לשחק|3ms;3fs;1p;3p|3p|שיחק;שיחקה;שיחקנו;שיחקו||piel|הילדים|
piel|אנחנו ___ דירה חודשיים.|We looked for a flat for two months.|לחפש|1s;3fs;1p;3p|1p|חיפשתי;חיפשה;חיפשנו;חיפשו||piel|אנחנו|
hifil|אני ___ שולחן לשמונה.|I booked a table for eight o’clock.|להזמין|1s;3ms;3fs;3p|1s|הזמנתי;הזמין;הזמינה;הזמינו||hifil|אני|
hifil|הסרט ___ באיחור.|The film started late.|להתחיל|3ms;3fs;1p;3p|3ms|התחיל;התחילה;התחלנו;התחילו||hifil|הסרט|
hifil|היא לא ___ את השאלה.|She didn’t understand the question.|להבין|3ms;3fs;1p;3p|3fs|הבין;הבינה;הבנו;הבינו||hifil|היא|
hifil|הם ___ לנו על מסעדה טובה.|They recommended a good restaurant to us.|להמליץ|3ms;3fs;1p;3p|3p|המליץ;המליצה;המלצנו;המליצו||hifil|הם|
hifil|אנחנו ___ לנסוע ברכבת.|We decided to go by train.|להחליט|1s;3fs;1p;3p|1p|החלטתי;החליטה;החלטנו;החליטו||hifil|אנחנו|
hitpael|הוא ___ מהר ויצא.|He got dressed quickly and went out.|להתלבש|3ms;3fs;1p;3p|3ms|התלבש;התלבשה;התלבשנו;התלבשו||hitpael|הוא|
hitpael|אני ___ אליך שלוש פעמים!|I called you three times!|להתקשר|1s;3ms;3fs;3p|1s|התקשרתי;התקשר;התקשרה;התקשרו||hitpael|אני|
hitpael|הן ___ בחדר הכושר כל בוקר.|They (f.) worked out at the gym every morning.|להתעמל|3ms;3fs;1p;3p|3p|התעמל;התעמלה;התעמלנו;התעמלו||hitpael|הן|
hitpael|היא ___ ממנו לפני שנה.|She divorced him a year ago.|להתגרש|3ms;3fs;1p;3p|3fs|התגרש;התגרשה;התגרשנו;התגרשו||hitpael|היא|
hitpael|אנחנו ___ מאוד מהמתנה.|We were very moved by the present.|להתרגש|1s;3fs;1p;3p|1p|התרגשתי;התרגשה;התרגשנו;התרגשו||hitpael|אנחנו|
`
});
