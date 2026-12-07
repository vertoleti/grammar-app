/* היסודות · The basics: this and these, agreement, the definite article ה, adjectives with ה, את, יש and אין.
   Format: see shared/lines.js. Where an item lists one form per choice, the forms follow the choices in order. */
buildLine({
  id: 'he-basics', step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Basics right', autoParallel: true,
  kinds: ['zeh', 'zot', 'ele'],
  topics: {
    zeh: 'זה, זאת, אלה · this and these',
    gender: 'זכר ונקבה · agreement in gender and number',
    art: 'ה־ הידיעה · the, and no word for “a”',
    adj: 'הבית הגדול או הבית גדול · adjectives with ה',
    et: 'את · before a definite object',
    yesh: 'יש ואין · there is, I have'
  },
  levels: { zeh: 'A1', gender: 'A1', art: 'A1', adj: 'A1', et: 'A1', yesh: 'A1' },
  opts: {
    zeh: { name: 'זה · this (m.)', use: 'one masculine thing or person: זה הבית שלי' },
    zot: { name: 'זאת · this (f.)', use: 'one feminine thing or person: זאת אחותי (also זו)' },
    ele: { name: 'אלה · these', use: 'more than one, any gender: אלה החברים שלי' },
    ms: { name: 'זכר יחיד · one, masculine', use: 'no ending: גדול, חדש' },
    fs: { name: 'נקבה יחידה · one, feminine', use: 'ending -ה (or -ת): גדולה, חדשה' },
    mp: { name: 'זכר רבים · plural, masculine or mixed', use: 'ending -ים: גדולים; men and women together are masculine' },
    fp: { name: 'נקבה רבות · plural, feminine', use: 'ending -ות: גדולות' },
    def: { name: 'ה־ · the', use: 'a known, particular thing: הספר על השולחן' },
    none: { name: 'בלי ה־ · a, or none', use: 'Hebrew has no word for “a”: ספר = a book' },
    with: { name: 'ה + adjective · “the big house”', use: 'the noun has ה, so the adjective takes ה too: הבית הגדול' },
    without: { name: 'no ה · “the house is big”', use: 'an adjective without ה after a noun with ה means “is”: הבית גדול. After a noun without ה, no ה either: בית גדול' },
    et: { name: 'את + definite object', use: 'the object is definite (ה־, a name, שלי …): ראיתי את הסרט' },
    noet: { name: 'no את', use: 'the object is indefinite (ראיתי סרט), or it is the subject (הדלת פתוחה)' },
    yesh: { name: 'יש · there is, have', use: 'there is / are; יש לי = I have' },
    ein: { name: 'אין · there isn’t, don’t have', use: 'there isn’t / aren’t; אין לי = I don’t have' }
  },
  rules: {
    zeh: ['this: זה, זאת, אלה', 'זה points to one masculine thing, זאת (or זו) to one feminine thing, אלה to several of either gender. In a sentence like “This is my house” there is no word for “is”: זה הבית שלי. In everyday speech זה is also used loosely for anything (“זה טוב”), but before a feminine noun careful Hebrew says זאת.', 'זאת אחותי, ואלה ההורים שלי.'],
    agree: ['Agreement in gender and number', 'Every noun is masculine or feminine, and adjectives (and present-tense verbs) agree with it: masculine singular has no ending (גדול), feminine singular adds -ה (גדולה), masculine plural -ים (גדולים), feminine plural -ות (גדולות). Most nouns ending in -ה or -ת are feminine; some feminine nouns don’t look it: עיר, ארץ, אם. A group of men and women together is masculine plural.', 'הבית גדול, הדירה גדולה, החדרים גדולים, המכוניות גדולות.'],
    art: ['The article ה־', 'ה־ means “the” and is written joined to the word: ספר → הספר. There is no word for “a”: ספר means “a book”. Names of people and places never take ה: ירושלים, דנה. After ב, ל, כ the ה disappears into the vowel: בַּבית (in the house).', 'יש לי ספר. הספר על השולחן.'],
    adj: ['Adjectives with ה', 'An adjective comes after its noun and copies its ה: הבית הגדול = the big house. Without ה on the adjective, the sentence means “is”: הבית גדול = the house is big. A noun without ה takes an adjective without ה: בית גדול = a big house.', 'הבית הגדול שלנו. הבית שלנו גדול.'],
    et: ['את before a definite object', 'את marks a direct object that is definite: one with ה־, a name, or a word like שלי after it (את הספר, את דנה, את הספר שלי). An indefinite object takes no את (קניתי ספר), and the subject never does (הדלת פתוחה). את has no meaning of its own and isn’t translated.', 'ראיתי את הסרט. ראיתי סרט טוב.'],
    yesh: ['יש and אין', 'יש = there is / there are; אין = there isn’t / there aren’t. They don’t change for gender or number. To say “have”, add ל־ with the owner: יש לי (I have), אין לך (you don’t have), יש לדני (Danny has). In the past and future, היה / יהיה take their place.', 'יש לי אח. אין לי זמן.']
  },
  data: `
zeh|___ הבית שלי.|This is my house.||zeh;zot;ele|zeh|זה;זאת;אלה||zeh|הבית|בית is masculine.
zeh|___ אחותי, מיכל.|This is my sister, Michal.||zeh;zot;ele|zot|זה;זאת;אלה||zeh|אחותי|A sister is feminine: זאת (also זו).
zeh|___ החברים שלי מהעבודה.|These are my friends from work.||zeh;zot;ele|ele|זה;זאת;אלה||zeh|החברים|Several people: אלה.
zeh|מה ___? זה ספר.|What’s this? It’s a book.||zeh;zot;ele|zeh|זה;זאת;אלה||zeh|מה|A question about something you don’t know yet: מה זה?
zeh|___ העיר הכי יפה בארץ.|This is the most beautiful city in the country.||zeh;zot;ele|zot|זה;זאת;אלה||zeh|העיר|עיר is feminine, although it doesn’t end in -ה.
zeh|___ הנעליים החדשות שלי.|These are my new shoes.||zeh;zot;ele|ele|זה;זאת;אלה||zeh|הנעליים|
gender|הבית ___.|The house is big.|גדול|ms;fs;mp;fp|ms|גדול;גדולה;גדולים;גדולות||agree|הבית|
gender|הדירה ___.|The flat is small.|קטן|ms;fs;mp;fp|fs|קטן;קטנה;קטנים;קטנות||agree|הדירה|דירה ends in -ה: feminine.
gender|הילדים ___.|The children are tired.|עייף|ms;fs;mp;fp|mp|עייף;עייפה;עייפים;עייפות||agree|הילדים|
gender|הבנות ___ מאוד.|The girls are very happy.|שמח|ms;fs;mp;fp|fp|שמח;שמחה;שמחים;שמחות||agree|הבנות|
gender|העיר הזאת ___ מאוד.|This city is very old.|ישן|ms;fs;mp;fp|fs|ישן;ישנה;ישנים;ישנות||agree|העיר|עיר is feminine.
gender|השולחנות ___.|The tables are new.|חדש|ms;fs;mp;fp|mp|חדש;חדשה;חדשים;חדשות||agree|השולחנות|שולחן is masculine, even with the plural ending -ות: שולחנות חדשים.
gender|המכוניות ___.|The cars are expensive.|יקר|ms;fs;mp;fp|fp|יקר;יקרה;יקרים;יקרות||agree|המכוניות|
gender|דני ורותי ___.|Danny and Ruti are tall.|גבוה|ms;fs;mp;fp|mp|גבוה;גבוהה;גבוהים;גבוהות||agree|דני ורותי|A man and a woman together: masculine plural.
gender|הקפה ___!|The coffee is hot!|חם|ms;fs;mp;fp|ms|חם;חמה;חמים;חמות||agree|הקפה|
gender|השמלה ___.|The dress is new.|חדש|ms;fs;mp;fp|fs|חדש;חדשה;חדשים;חדשות||agree|השמלה|
art|___ על השולחן הוא שלי.|The book on the table is mine.|ספר|def;none|def|הספר;ספר||art|the book|A particular book: הספר.
art|יש לי ___ חדש.|I have a new phone.|טלפון|def;none|none|הטלפון;טלפון||art|a phone|There is no word for “a”: טלפון = a phone.
art|___ נוסעים מחר לירושלים.|The children are going to Jerusalem tomorrow.|ילדים|def;none|def|הילדים;ילדים||art|the children|
art|אני רוצה ___, בבקשה.|I’d like a coffee, please.|קפה|def;none|none|הקפה;קפה||art|a coffee|
art|איפה ___?|Where’s the station?|תחנה|def;none|def|התחנה;תחנה||art|the station|
art|הוא ___ בבית ספר.|He’s a teacher at a school.|מורה|def;none|none|המורה;מורה||art|a teacher|Jobs take no article: הוא מורה = he is a teacher.
art|ירושלים היא ___ עתיקה.|Jerusalem is an old city.|עיר|def;none|none|העיר;עיר||art|an old city|
art|אתה מכיר את ___ החדש?|Do you know the new neighbour?|שכן|def;none|def|השכן;שכן||art|את, החדש|את and החדש both show that the noun is definite.
adj|הבית ___ הוא שלנו.|The big house is ours.|גדול|with;without|with|הגדול;גדול||adj|הבית|The big house: both words take ה.
adj|הבית ___.|The house is big.|גדול|with;without|without|הגדול;גדול||adj|is|No ה on the adjective: “is big”.
adj|אתה רואה את המכונית ___?|Do you see the red car?|אדום|with;without|with|האדומה;אדומה||adj|המכונית|
adj|המכונית ___.|The car is red.|אדום|with;without|without|האדומה;אדומה||adj|is|
adj|הסטודנטים ___ גרים כאן.|The new students live here.|חדש|with;without|with|החדשים;חדשים||adj|הסטודנטים|
adj|הסטודנטים ___.|The students are new.|חדש|with;without|without|החדשים;חדשים||adj|are|
adj|יש לי שכנה ___.|I have a nice neighbour.|נחמד|with;without|without|הנחמדה;נחמדה||adj|שכנה|שכנה has no ה, so the adjective has none either.
adj|השיעור ___ מתחיל בשמונה.|The first lesson starts at eight.|ראשון|with;without|with|הראשון;ראשון||adj|השיעור|
et|ראיתי ___ אתמול.|I saw the film yesterday.|סרט|et;noet|et|את הסרט;הסרט||et|the film|
et|ראיתי ___ טוב אתמול.|I saw a good film yesterday.|סרט|et;noet|noet|את סרט;סרט||et|a film|Indefinite object: no את.
et|אני אוהב ___.|I love Tel Aviv.|תל אביב|et;noet|et|את תל אביב;תל אביב||et|Tel Aviv|Names count as definite.
et|היא קונה ___ כל בוקר.|She buys a newspaper every morning.|עיתון|et;noet|noet|את עיתון;עיתון||et|a newspaper|
et|אתה מכיר ___?|Do you know Dana?|דנה|et;noet|et|את דנה;דנה||et|Dana|
et|___ פתוחה.|The door is open.|דלת|et;noet|noet|את הדלת;הדלת||et|subject|הדלת is the subject: את only marks an object.
et|שתיתי ___ שלך בטעות.|I drank your coffee by mistake.|קפה|et;noet|et|את הקפה;הקפה||et|your coffee|
yesh|___ לי שני אחים.|I have two brothers.||yesh;ein|yesh|יש;אין||yesh|have|
yesh|סליחה, ___ לי זמן עכשיו.|Sorry, I don’t have time now.||yesh;ein|ein|יש;אין||yesh|don’t have|
yesh|___ כאן בית קפה טוב?|Is there a good café here?||yesh;ein|yesh|יש;אין||yesh|is there|A question is just the statement with a question mark.
yesh|במקרר ___ חלב, צריך לקנות.|There’s no milk in the fridge, we need to buy some.||yesh;ein|ein|יש;אין||yesh|no milk|
yesh|___ לך עט?|Do you have a pen?||yesh;ein|yesh|יש;אין||yesh|have|
yesh|___ בעיה, אני אעזור לך.|No problem, I’ll help you.||yesh;ein|ein|יש;אין||yesh|no problem|
`
});
