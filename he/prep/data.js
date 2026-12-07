/* מילות יחס עם כינויים · Prepositions with personal endings: שלי, לי, בי, איתי, אותי, עליי, ממני.
   Format: see shared/lines.js. The forms follow the choices in order. שלך, לך … are the same in writing for a man and a
   woman (shelchá / shelách), so an item never offers both; ממנו is both “from him” and “from us”, so “us” is מאיתנו here. */
buildLine({
  id: 'he-prep', step1: 'Who?', step1Short: 'Person', scoreLabel: 'Endings right', autoParallel: true,
  kinds: ['1s', '2ms', '2fs', '3ms', '3fs', '1p', '2p', '3p'],
  topics: {
    shel: 'של · שלי, שלו, שלה',
    le: 'ל · לי, לו, לה',
    be: 'ב · בי, בו, בה',
    im: 'עם · איתי, איתו, איתה',
    et: 'את · אותי, אותו, אותה',
    al: 'על · עליי, עליו, עליה',
    me: 'מ · ממני, ממנו, ממנה'
  },
  levels: { shel: 'A1', le: 'A1', be: 'A2', im: 'A2', et: 'A2', al: 'A2', me: 'A2' },
  opts: {
    '1s': { name: 'אני · me, my', use: 'ending -י: שלי, לי, איתי, אותי' },
    '2ms': { name: 'אתה · you, your (m.)', use: 'ending -ך (-chá): שלך, לך, איתך' },
    '2fs': { name: 'את · you, your (f.)', use: 'ending -ך (-ach): שלך, לך, איתך' },
    '3ms': { name: 'הוא · him, his, it', use: 'ending -ו: שלו, לו, איתו, אותו' },
    '3fs': { name: 'היא · her, it', use: 'ending -ה: שלה, לה, איתה, אותה' },
    '1p': { name: 'אנחנו · us, our', use: 'ending -נו: שלנו, לנו, איתנו' },
    '2p': { name: 'אתם · you, your (pl.)', use: 'ending -כם (-כן for women only): שלכם, לכם' },
    '3p': { name: 'הם · them, their', use: 'ending -הם or -ם (-הן, -ן for women only): שלהם, להם, איתם' }
  },
  rules: {
    shel: ['של with endings: my, your, his', 'של means “of, belonging to”. With a person it takes an ending: שלי, שלך, שלך, שלו, שלה, שלנו, שלכם, שלהם. It comes after the noun, which usually has ה: הספר שלי = my book.', 'זה הספר שלי, וההורים שלהם גרים בחיפה.'],
    le: ['ל with endings: to me, for him', 'ל (to, for) with a person: לי, לך, לך, לו, לה, לנו, לכם, להם. It is also how Hebrew says “have”: יש לי, אין לנו.', 'תן לי את המלח. אין לנו זמן.'],
    be: ['ב with endings: in it, about her', 'ב (in, at; with some verbs it just marks the object: לגעת ב, לבחור ב, להאמין ב) with a person or thing: בי, בך, בך, בו, בה, בנו, בכם, בהם. Choose by the gender of the thing: הבית → בו, הדירה → בה.', 'זה הבית שגרתי בו. אני מאמין בה.'],
    im: ['עם with endings: with me', 'עם (with) takes its endings on the form אית־: איתי, איתך, איתך, איתו, איתה, איתנו, איתכם, איתם.', 'אתה בא איתי? רוצים לבוא איתנו?'],
    et: ['את with endings: me, him, her (objects)', 'את before a pronoun object becomes אות־: אותי, אותך, אותך, אותו, אותה, אותנו, אתכם, אותם. Choose by the gender of what it replaces: הספר → אותו, העוגה → אותה.', 'אתה זוכר אותי? קראתי אותו פעמיים.'],
    al: ['על with endings: about me, on him', 'על (on, about) with a person: עליי, עליך, עלייך, עליו, עליה, עלינו, עליכם, עליהם. It looks like a plural noun: עליו, like ספריו.', 'מה אתה יודע עליה? אל תכעס עליי.'],
    me: ['מ with endings: from me, than him', 'מ (from, than) with a person: ממני, ממך, ממך, ממנו, ממנה, מאיתנו (or ממנו), מכם, מהם. Comparisons use it too: גבוה ממני = taller than me.', 'הוא גבוה ממני. קיבלתי ממנה מכתב.']
  },
  data: `
shel|זה הספר ___, לא שלך.|This is my book, not yours.|של|1s;3ms;3fs;1p|1s|שלי;שלו;שלה;שלנו||shel|my|
shel|דני אוהב את הכלב ___.|Danny loves his dog.|של|1s;3ms;3fs;3p|3ms|שלי;שלו;שלה;שלהם||shel|his|
shel|רותי, איפה התיק ___?|Ruti, where’s your bag?|של|1s;2fs;3fs;1p|2fs|שלי;שלך;שלה;שלנו||shel|your|Talking to Ruti: שלך (shelach).
shel|הבית ___ קטן אבל נעים.|Our house is small but nice.|של|1s;3ms;1p;3p|1p|שלי;שלו;שלנו;שלהם||shel|our|
shel|ההורים ___ גרים בחיפה.|Their parents live in Haifa.|של|3ms;3fs;1p;3p|3p|שלו;שלה;שלנו;שלהם||shel|their|
shel|מיכל שכחה את הטלפון ___.|Michal forgot her phone.|של|1s;3ms;3fs;3p|3fs|שלי;שלו;שלה;שלהם||shel|her|
le|תן ___ את המלח, בבקשה.|Pass me the salt, please.|ל|1s;3ms;3fs;1p|1s|לי;לו;לה;לנו||le|me|
le|דני, יש ___ אחים?|Danny, do you have brothers?|ל|1s;2ms;3fs;3p|2ms|לי;לך;לה;להם||le|you|Talking to Danny: לך (lechá).
le|התקשרתי לרותי ואמרתי ___ שאני מאחר.|I called Ruti and told her I’m late.|ל|1s;3ms;3fs;1p|3fs|לי;לו;לה;לנו||le|her|
le|אין ___ זמן היום, אולי מחר.|We don’t have time today, maybe tomorrow.|ל|1s;3fs;1p;3p|1p|לי;לה;לנו;להם||le|we|
le|הילדים רעבים, תן ___ לאכול.|The children are hungry, give them something to eat.|ל|3ms;3fs;1p;3p|3p|לו;לה;לנו;להם||le|them|
le|חברים, מה קרה ___?|Guys, what happened to you?|ל|1s;3ms;2p;3p|2p|לי;לו;לכם;להם||le|you (pl.)|
be|אני מאמין ___.|I believe in her.|ב|1s;3ms;3fs;3p|3fs|בי;בו;בה;בהם||be|her|
be|זה הבית שגרתי ___.|This is the house I lived in.|ב|1s;3ms;3fs;1p|3ms|בי;בו;בה;בנו||be|הבית|בית is masculine: בו.
be|אל תיגע ___!|Don’t touch me!|ב|1s;3ms;3fs;1p|1s|בי;בו;בה;בנו||be|me|לגעת takes ב: נוגע בי.
be|הם בחרו ___.|They chose us.|ב|1s;3ms;1p;3p|1p|בי;בו;בנו;בהם||be|us|לבחור takes ב: בחרו בנו.
be|הכלים מלוכלכים, אל תשתמש ___.|The dishes are dirty, don’t use them.|ב|3ms;3fs;1p;3p|3p|בו;בה;בנו;בהם||be|them|להשתמש takes ב. For women or feminine things only: בהן.
im|אתה בא ___?|Are you coming with me?|עם|1s;3ms;3fs;3p|1s|איתי;איתו;איתה;איתם||im|me|
im|פגשתי את רון ודיברתי ___.|I met Ron and talked with him.|עם|1s;3ms;3fs;1p|3ms|איתי;איתו;איתה;איתנו||im|him|
im|רוצים לבוא ___ לים?|Do you want to come to the beach with us?|עם|1s;3fs;1p;3p|1p|איתי;איתה;איתנו;איתם||im|us|
im|החברים שלי? אני הולך ___ לסרט.|My friends? I’m going to the cinema with them.|עם|3ms;3fs;1p;3p|3p|איתו;איתה;איתנו;איתם||im|them|
im|אמא שלי? גרתי ___ עד גיל עשרים.|My mother? I lived with her until I was twenty.|עם|1s;3ms;3fs;3p|3fs|איתי;איתו;איתה;איתם||im|her|
et|אתה זוכר ___?|Do you remember me?|את|1s;3ms;3fs;1p|1s|אותי;אותו;אותה;אותנו||et|me|
et|ראית את דנה? לא ראיתי ___ היום.|Have you seen Dana? I haven’t seen her today.|את|1s;3ms;3fs;3p|3fs|אותי;אותו;אותה;אותם||et|her|
et|הספר הזה מעולה, קראתי ___ פעמיים.|This book is great, I’ve read it twice.|את|3ms;3fs;1p;3p|3ms|אותו;אותה;אותנו;אותם||et|it|ספר is masculine: אותו.
et|ההורים שלי מזמינים ___ לארוחת שבת.|My parents invite us to Shabbat dinner.|את|1s;3ms;1p;3p|1p|אותי;אותו;אותנו;אותם||et|us|
et|איפה המפתחות? אני לא מוצא ___.|Where are the keys? I can’t find them.|את|3ms;3fs;1p;3p|3p|אותו;אותה;אותנו;אותם||et|them|
al|מה אתה יודע ___?|What do you know about her?|על|1s;3ms;3fs;3p|3fs|עליי;עליו;עליה;עליהם||al|her|
al|שמעתי ___ הרבה, דוד.|I’ve heard a lot about you, David.|על|1s;2ms;3fs;1p|2ms|עליי;עליך;עליה;עלינו||al|you|
al|אל תכעס ___!|Don’t be angry with me!|על|1s;3ms;3fs;1p|1s|עליי;עליו;עליה;עלינו||al|me|לכעוס takes על.
al|הסרט? שמעתי ___ דברים טובים.|The film? I’ve heard good things about it.|על|3ms;3fs;1p;3p|3ms|עליו;עליה;עלינו;עליהם||al|it|סרט is masculine: עליו.
al|הם דיברו ___ כל הערב.|They talked about us all evening.|על|1s;3fs;1p;3p|1p|עליי;עליה;עלינו;עליהם||al|us|
me|הוא גבוה ___.|He’s taller than me.|מ|1s;3ms;3fs;1p|1s|ממני;ממנו;ממנה;מאיתנו||me|than me|
me|רותי? קיבלתי ___ מכתב.|Ruti? I got a letter from her.|מ|1s;3ms;3fs;3p|3fs|ממני;ממנו;ממנה;מהם||me|from her|
me|ההורים שלך נחמדים, קיבלנו ___ מתנה.|Your parents are nice, we got a present from them.|מ|3ms;3fs;1p;3p|3p|ממנו;ממנה;מאיתנו;מהם||me|from them|
me|הכלב? אל תפחד ___.|The dog? Don’t be afraid of it.|מ|1s;3ms;3fs;3p|3ms|ממני;ממנו;ממנה;מהם||me|it|לפחד takes מ; כלב is masculine.
me|מה אתם רוצים ___?|What do you want from us?|מ|1s;3ms;1p;3p|1p|ממני;ממנו;מאיתנו;מהם||me|from us|“From us” is ממנו or מאיתנו; מאיתנו can’t be mistaken for “from him”.
`
});
