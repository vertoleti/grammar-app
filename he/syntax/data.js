/* משפטים · Sentences: need, want, can; question words; ש, כי, אם, כש; לא, אין, אל; comparison.
   Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'he-syntax', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Words right', autoParallel: true,
  kinds: ['need', 'want', 'can'],
  topics: {
    modal: 'צריך, רוצה, יכול, אפשר, אסור',
    q: 'מילות שאלה · מה, מי, איפה, לאן, מתי',
    conj: 'מילות קישור · ש, כי, אם, כש, אבל',
    neg: 'שלילה · לא, אין, אל',
    comp: 'השוואה · יותר, פחות, הכי, כמו'
  },
  levels: { modal: 'A1', q: 'A1', conj: 'A2', neg: 'A2', comp: 'B1' },
  opts: {
    need: { name: 'צריך · need to, have to', use: 'צריך, צריכה, צריכים, צריכות + infinitive' },
    want: { name: 'רוצה · want', use: 'רוצה, רוצים, רוצות + infinitive or a noun' },
    can: { name: 'יכול · can, be able to', use: 'יכול, יכולה, יכולים, יכולות + infinitive' },
    may: { name: 'אפשר, מותר · it’s possible, allowed', use: 'no person: אפשר לשבת כאן? = may I / can one sit here?' },
    mustnot: { name: 'אסור · it’s forbidden', use: 'no person: אסור לעשן = no smoking' },
    ma: { name: 'מה · what', use: 'asks for a thing: מה זה?' }, mi: { name: 'מי · who', use: 'asks for a person: מי זה?' }, eifo: { name: 'איפה · where', use: 'where something is' },
    lean: { name: 'לאן · where to', use: 'with movement: לאן אתה הולך?' }, meeifo: { name: 'מאיפה · where from', use: 'asks where someone or something comes from: מאיפה אתה?' },
    matai: { name: 'מתי · when', use: 'asks for a time: מתי השיעור?' }, lama: { name: 'למה · why', use: 'asks for a reason: למה את לא באה?' }, kama: { name: 'כמה · how much, how many', use: 'asks for an amount or a price: כמה זה עולה?' }, eich: { name: 'איך · how', use: 'asks for a way or manner: איך מגיעים?' },
    she: { name: 'ש־ · that, who, which', use: 'joined to the next word: אני חושב שהוא צודק; הספר שקניתי' },
    ki: { name: 'כי · because', use: 'a reason: לא באתי כי הייתי חולה' },
    im: { name: 'אם · if', use: 'a condition: אם יהיה חם, נלך לים' },
    kshe: { name: 'כש־ · when', use: 'joined to the next word, for a time: כשהייתי ילד' },
    aval: { name: 'אבל · but', use: 'a contrast' },
    lo: { name: 'לא · not', use: 'before a verb, adjective or noun: אני לא מבין' },
    ein: { name: 'אין · there is no, have no', use: 'there isn’t / don’t have: אין לי כסף' },
    al: { name: 'אל · don’t (an order)', use: 'with the future form: אל תדאג, אל תשכח' },
    more: { name: 'יותר · more, -er', use: 'יותר גדול מ… = bigger than' },
    less: { name: 'פחות · less', use: 'פחות מהיר מ… = slower than' },
    most: { name: 'הכי · most, -est', use: 'הכי טוב = the best' },
    as: { name: 'כמו · as, like', use: 'גבוה כמו אבא שלו = as tall as his father' }
  },
  rules: {
    modal: ['Need, want, can', 'צריך (need), רוצה (want) and יכול (can) agree like adjectives (צריכה, רוצים, יכולות) and take an infinitive: אני צריך ללכת. אפשר (it’s possible), מותר (allowed) and אסור (forbidden) never change and need no person: אפשר לשבת? אסור לעשן.', 'דני צריך ללכת, ורותי יכולה לשחות.'],
    q: ['Question words', 'A question word comes first and the rest of the sentence stays as it is: איפה אתה גר? מתי השיעור מתחיל? Where something is: איפה; where to: לאן; where from: מאיפה. A name: איך קוראים לך? or מה השם שלך?', 'איפה אתה גר? לאן את נוסעת? מאיפה אתם?'],
    conj: ['ש, כי, אם, כש, אבל', 'ש (that, who, which) and כש (when) are written joined to the next word: אני חושב שהוא צודק; כשהייתי ילד. כי = because, אם = if, אבל = but stand on their own. After אם the future is used for the future: אם יהיה חם.', 'אני חושב שהוא צודק. לא באתי כי הייתי חולה.'],
    neg: ['לא, אין, אל', 'לא makes a verb, adjective or noun negative: אני לא מבין, זה לא טוב. אין says there is no / I have no: אין לי כסף, אין כאן אף אחד. אל + the future form gives an order not to do something: אל תדאג!', 'אני לא מבין. אין לי כסף. אל תשכח!'],
    comp: ['Comparing: יותר, פחות, הכי, כמו', 'יותר before the adjective, and מ before what you compare with: יותר גדולה מחיפה. פחות = less. הכי = the most: הכי טוב. כמו = as, like: גבוה כמו אבא שלו. The adjective itself never changes its form.', 'תל אביב יותר גדולה מחיפה, אבל ירושלים הכי עתיקה.']
  },
  data: `
modal|דני ___ ללכת עכשיו, יש לו פגישה.|Danny has to go now, he has a meeting.||need;want;can|need|צריך;רוצה;יכול||modal|יש לו פגישה|
modal|___ לעשן במסעדה.|You mustn’t smoke in the restaurant.||mustnot;may;need|mustnot|אסור;מותר;צריך||modal||
modal|___ לשבת כאן?|May I sit here?||may;mustnot;need|may|אפשר;אסור;צריך||modal||You can also ask מותר לשבת כאן? (is it allowed?)
modal|רותי ___ לשחות מצוין.|Ruti can swim very well.||can;want;need|can|יכולה;רוצה;צריכה||modal||
modal|הילדים ___ גלידה!|The children want ice cream!||want;can;need|want|רוצים;יכולים;צריכים||modal||
modal|אתן ___ לבוא מחר?|Can you (f. pl.) come tomorrow?||can;want;need|can|יכולות;רוצות;צריכות||modal||
q|___ אתה גר?|Where do you live?||eifo;lean;meeifo;matai|eifo|איפה;לאן;מאיפה;מתי||q||
q|___ את נוסעת מחר?|Where are you going tomorrow? (to a woman)||eifo;lean;meeifo;matai|lean|איפה;לאן;מאיפה;מתי||q||Movement towards a place: לאן.
q|___ אתם?|Where are you (pl.) from?||eifo;lean;meeifo;mi|meeifo|איפה;לאן;מאיפה;מי||q||
q|___ זה עולה?|How much does it cost?||kama;ma;eich;lama|kama|כמה;מה;איך;למה||q||
q|___ קוראים לך?|What’s your name?||ma;mi;eich;kama|eich|מה;מי;איך;כמה||q||Literally “how do they call you?”: איך קוראים לך. Also heard: מה השם שלך?
q|___ זה? זה אח שלי.|Who’s that? It’s my brother.||mi;ma;eifo;lama|mi|מי;מה;איפה;למה||q||
q|___ השיעור מתחיל? בשמונה.|When does the lesson start? At eight.||matai;eifo;kama;lama|matai|מתי;איפה;כמה;למה||q||
q|___ את לא באה? אני חולה.|Why aren’t you coming? I’m ill.||lama;matai;eich;mi|lama|למה;מתי;איך;מי||q||
q|___ מגיעים לתחנה?|How do you get to the station?||eich;ma;kama;lean|eich|איך;מה;כמה;לאן||q||
conj|אני חושב ___הוא צודק.|I think (that) he’s right.||she;ki;im;kshe|she|ש;כי;אם;כש||conj||ש is joined to the next word: שהוא.
conj|לא באתי ___ הייתי חולה.|I didn’t come because I was ill.||she;ki;im;aval|ki|ש;כי;אם;אבל||conj||
conj|___ יהיה חם, נלך לים.|If it’s hot, we’ll go to the beach.||im;ki;kshe;aval|im|אם;כי;כש;אבל||conj||
conj|___אני הייתי ילד, גרנו בחיפה.|When I was a child, we lived in Haifa.||kshe;im;ki;she|kshe|כש;אם;כי;ש||conj||כש is joined to the next word: כשאני.
conj|הוא נחמד, ___ קצת עצלן.|He’s nice, but a bit lazy.||aval;ki;im;she|aval|אבל;כי;אם;ש||conj||
conj|זה הספר ___קניתי אתמול.|This is the book (that) I bought yesterday.||she;kshe;ki;im|she|ש;כש;כי;אם||conj||In English “that” can be left out; ש can’t.
conj|תתקשר אליי ___אתה מגיע.|Call me when you arrive.||kshe;im;she;aval|kshe|כש;אם;ש;אבל||conj||
neg|אני ___ מבין.|I don’t understand.||lo;ein;al|lo|לא;אין;אל||neg||
neg|___ לי כסף.|I don’t have any money.||lo;ein;al|ein|לא;אין;אל||neg||
neg|___ תדאג, הכול בסדר.|Don’t worry, everything’s fine.||lo;ein;al|al|לא;אין;אל||neg||
neg|הסרט ___ היה טוב.|The film wasn’t good.||lo;ein;al|lo|לא;אין;אל||neg||
neg|___ כאן אף אחד.|There’s nobody here.||lo;ein;al|ein|לא;אין;אל||neg||
neg|___ תשכח את המפתחות!|Don’t forget the keys!||lo;ein;al|al|לא;אין;אל||neg||
neg|היא ___ גרה כאן יותר.|She doesn’t live here any more.||lo;ein;al|lo|לא;אין;אל||neg||
comp|תל אביב ___ גדולה מחיפה.|Tel Aviv is bigger than Haifa.||more;most;less;as|more|יותר;הכי;פחות;כמו||comp||
comp|זה הסרט ___ טוב שראיתי.|It’s the best film I’ve seen.||more;most;less;as|most|יותר;הכי;פחות;כמו||comp||
comp|הוא גבוה ___ אבא שלו.|He’s as tall as his father.||more;most;less;as|as|יותר;הכי;פחות;כמו||comp||
comp|האוטובוס ___ מהיר מהרכבת.|The bus is slower than the train.||more;most;less;as|less|יותר;הכי;פחות;כמו||comp||Literally “less fast than”.
comp|היא התלמידה ___ חכמה בכיתה.|She’s the cleverest pupil in the class.||more;most;less;as|most|יותר;הכי;פחות;כמו||comp||
comp|בחורף ___ קר בירושלים מאשר בתל אביב.|In winter it’s colder in Jerusalem than in Tel Aviv.||more;most;less;as|more|יותר;הכי;פחות;כמו||comp||Before a word with ב, “than” is מאשר.
`
});
