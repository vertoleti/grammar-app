/* Числівники: numbers with nouns, age, prices, два / дві / двоє, clock times and dates.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-numbers', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Numbers right',
  kinds: [],
  topics: {
    count: 'Число й іменник · один брат, два брати, п’ять братів',
    age: 'Вік · мені двадцять один рік, три роки, п’ять років',
    money: 'Ціни · гривня, гривні, гривень',
    two: 'два, дві, двоє · два квитки, дві сестри, двоє дітей',
    time: 'Котра година? · третя, о п’ятій, пів на дев’яту',
    date: 'Дати · п’яте травня, п’ятого травня, у 1991 році'
  },
  levels: { count: 'A1', age: 'A1', money: 'A2', two: 'A2', time: 'A2', date: 'B1' },
  subs: {
    count: [['one', '1, 21: один брат, одна книга', 'one'], ['few', '2–4: два брати, три книги', 'few'], ['many', '5 and up: п’ять братів', 'many']],
    time: [['kotra', 'Котра година? О котрій?', 't_kotra t_o'], ['piv', 'пів на третю, за чверть п’ята', 't_piv t_za']],
    date: [['day', 'п’яте травня, п’ятого травня', 'd_nom d_gen'], ['year', 'у 1991 році', 'd_loc']]
  },
  opts: {
    one: { name: '1, 21, 31 · singular', use: 'numbers ending in 1 (not 11): the noun stays singular and один / одна / одне agrees with it' },
    few: { name: '2, 3, 4 · nominative plural', use: 'numbers ending in 2, 3, 4 (not 12–14): nominative plural: два брати, три книги' },
    many: { name: '5+, 11–14 · genitive plural', use: '5–20 and numbers ending in 5–9 or 0: genitive plural: п’ять років, сто гривень' },
    m: { name: 'два · masculine, neuter', use: 'два квитки, два тижні, два вікна' },
    f: { name: 'дві · feminine', use: 'дві сестри, дві кімнати, дві кави' },
    coll: { name: 'двоє, троє · groups of people', use: 'collective numbers with діти, друзі, люди and for “… of us”: двоє дітей, троє друзів, нас було четверо' },
    kotra: { name: 'Третя · it’s … o’clock', use: 'the time now: ordinal in the feminine nominative: Зараз третя (година)' },
    o: { name: 'о третій · at …', use: 'at what time: о + ordinal in the locative: о п’ятій, о сьомій' },
    piv: { name: 'пів на третю · half past', use: 'minutes after the hour, counted towards the next one: пів на третю (2:30), десять хвилин на першу (12:10)' },
    za: { name: 'за чверть п’ята · to', use: 'minutes before the hour: за чверть п’ята (4:45)' },
    nom: { name: 'п’яте травня · the date', use: 'naming the date: neuter ordinal + month in the genitive: Сьогодні п’яте травня' },
    gen: { name: 'п’ятого травня · on a date', use: 'when something happens: ordinal in the genitive, no preposition: п’ятого травня' },
    loc: { name: 'у 1991 році · in a year', use: 'in a year: у + ordinal in the locative + році' }
  },
  rules: {
    one: ['1, 21, 31 …: один + singular', 'Numbers ending in 1 (except 11) keep the noun in the singular, and один agrees with it in gender and case: один брат, одна книга, одне вікно, двадцять одна гривня; in the accusative: одну книгу.', 'Мені двадцять один рік.'],
    few: ['2, 3, 4, 22 …: nominative plural', 'Numbers ending in 2, 3, 4 (except 12–14) take the nominative plural: два брати, три книги, чотири вікна, двадцять два гості. Not the Russian genitive singular (*два брата).', 'Моїй сестрі двадцять три роки.'],
    many: ['5 and up, 11–14: genitive plural', '5–20, and numbers ending in 5–9 or 0, take the genitive plural: п’ять років, одинадцять друзів, двадцять хвилин, сто гривень, тисяча років.', 'Кава коштує п’ятдесят гривень.'],
    two_m: ['два: masculine and neuter', 'два goes with masculine and neuter nouns: два квитки, два тижні, два вікна.', 'Я купив два квитки.'],
    two_f: ['дві: feminine', 'дві goes with feminine nouns: дві сестри, дві кімнати, дві кави.', 'У мене дві сестри.'],
    coll: ['двоє, троє, четверо: people in groups', 'The collective numbers двоє, троє, четверо, п’ятеро count people (діти, друзі, люди) and “… of us”, with the genitive plural: двоє дітей, троє друзів, нас було четверо.', 'У них двоє дітей.'],
    t_kotra: ['Котра година? — Третя.', 'The time now is an ordinal in the feminine nominative (година is understood): Зараз третя (година). Вже одинадцята.', 'Котра година? — Зараз третя.'],
    t_o: ['О котрій? — О п’ятій.', 'At what time: о + the ordinal in the locative: о першій, о другій, о п’ятій, о сьомій.', 'Фільм починається о сьомій.'],
    t_piv: ['пів на третю = 2:30', 'Ukrainian counts towards the coming hour, in the accusative after на: пів на третю = 2:30, десять хвилин на першу = 12:10.', 'Урок починається о пів на дев’яту.'],
    t_za: ['за чверть п’ята = 4:45', 'Before the hour: за + minutes + the coming hour in the nominative: за чверть п’ята = 4:45, за десять шоста = 5:50.', 'Зараз за чверть п’ята.'],
    d_nom: ['Сьогодні п’яте травня', 'The date itself is a neuter ordinal (число is understood) with the month in the genitive: Сьогодні перше вересня.', 'Завтра перше січня.'],
    d_gen: ['On a date: п’ятого травня', 'On a date: the ordinal in the genitive, with no preposition: народився дванадцятого березня; до тридцять першого серпня.', 'День Незалежності святкують двадцять четвертого серпня.'],
    d_loc: ['In a year: у 1991 році', 'In a year: у + the ordinal in the locative + році. Only the last word of the number changes: у тисяча дев’ятсот дев’яносто першому році, у дві тисячі п’ятнадцятому році.', 'Україна стала незалежною у тисяча дев’ятсот дев’яносто першому році.']
  },
  data: `
count|Я прочитав ___ цього тижня.|I read one book this week.|1 + книга (f)|one;few;many|one|одну книгу;один книгу;одна книги;одну книги||one|прочитав|
count|У мене вдома ___.|I have twenty-one books at home.|21 + книга (f)|one;few;many|one|двадцять одна книга;двадцять одна книги;двадцять один книга;двадцять одну книг||one|вдома|
count|Я з’їв тільки ___.|I only ate one apple.|1 + яблуко (n)|one;few;many|one|одне яблуко;один яблуко;одна яблуко;одне яблука||one|з’їв тільки|
count|У мене тільки ___.|I have only one sister.|1 + сестра (f)|one;few;many|one|одна сестра;один сестра;одна сестри;одне сестра||one|тільки|
count|У мене ___.|I have two brothers.|2 + брат (m)|one;few;many|few|два брати;два брата;два братів;дві брати||few|У мене|Russian says два брата; Ukrainian uses the nominative plural: два брати.
count|На верхній полиці стоять ___.|There are three books on the top shelf.|3 + книга (f)|one;few;many|few|три книги;три книг;три книга;трьох книг||few|стоять|
count|У кімнаті ___.|The room has four windows.|4 + вікно (n)|one;few;many|few|чотири вікна;чотири вікон;чотири вікно;чотирьох вікон||few|У кімнаті|
count|До центру ___.|It’s two kilometres to the centre.|2 + кілометр (m)|one;few;many|few|два кілометри;два кілометра;два кілометрів;дві кілометри||few|До центру|
count|Поїзд відходить через ___.|The train leaves in three minutes.|3 + хвилина (f)|one;few;many|few|три хвилини;три хвилин;три хвилина;трьох хвилин||few|через|
count|На вечірці було ___.|There were thirty-two guests at the party.|32 + гість (m)|one;few;many|few|тридцять два гості;тридцять два гостя;тридцять два гостей;тридцять дві гості||few|На вечірці|
count|Вона знає ___.|She knows three languages.|3 + мова (f)|one;few;many|few|три мови;три мов;три мова;трьох мов||few|знає|
count|У класі ___.|There are twenty-five students in the class.|25 + студент (m)|one;few;many|many|двадцять п’ять студентів;двадцять п’ять студенти;двадцять п’ять студента;двадцять п’ять студентам||many|У класі|
count|Я купила ___.|I bought five apples.|5 + яблуко (n)|one;few;many|many|п’ять яблук;п’ять яблука;п’ять яблуків;п’ять яблуко||many|купила|
count|У нашому будинку ___.|Our building has nine floors.|9 + поверх (m)|one;few;many|many|дев’ять поверхів;дев’ять поверхи;дев’ять поверха;дев’ять поверх||many|будинку|
count|Ми чекали ___.|We waited twenty minutes.|20 + хвилина (f)|one;few;many|many|двадцять хвилин;двадцять хвилини;двадцять хвилина;двадцять хвилинах||many|чекали|
count|У Тараса ___.|Taras has eleven friends.|11 + друг (m)|one;few;many|many|одинадцять друзів;одинадцять друзі;одинадцять друга;одинадцять друг||many|У Тараса|11–14 always take the genitive plural.
age|Мені ___.|I’m twenty-one.|21 + рік|one;few;many|one|двадцять один рік;двадцять один роки;двадцять один років;двадцять одна рік||one|Мені|
age|Нашому собаці ___.|Our dog is one year old.|1 + рік|one;few;many|one|один рік;одна рік;один роки;одного року||one|собаці|
age|Моїй сестрі ___.|My sister is twenty-three.|23 + рік|one;few;many|few|двадцять три роки;двадцять три років;двадцять три рік;двадцять три року||few|сестрі|
age|Синові вже ___.|My son is already two.|2 + рік|one;few;many|few|два роки;два року;два років;дві роки||few|Синові|
age|Їй ___.|She is forty-four.|44 + рік|one;few;many|few|сорок чотири роки;сорок чотири років;сорок чотири рік;сорок чотирьох років||few|Їй|
age|Дідусеві ___.|Grandad is seventy-five.|75 + рік|one;few;many|many|сімдесят п’ять років;сімдесят п’ять роки;сімдесят п’ять рік;сімдесят п’ять року||many|Дідусеві|
age|Скільки тобі років? — ___.|How old are you? — Eighteen.|18 + рік|one;few;many|many|Вісімнадцять років;Вісімнадцять роки;Вісімнадцять рік;Вісімнадцять року||many|Скільки тобі років|
age|Нашому місту ___.|Our city is a thousand years old.|1000 + рік|one;few;many|many|тисяча років;тисяча роки;тисяча рік;тисячі років||many|місту|тисяча is a noun: it takes the genitive plural.
age|Я вивчаю українську вже ___.|I’ve been learning Ukrainian for eleven months.|11 + місяць (m)|one;few;many|many|одинадцять місяців;одинадцять місяці;одинадцять місяць;одинадцять місяця||many|вже|
money|У гаманці лишилася ___.|There’s one hryvnia left in my wallet.|1 + гривня (f)|one;few;many|one|одна гривня;один гривня;одна гривні;одну гривень||one|лишилася|
money|Позич мені ___ на автобус.|Lend me one hryvnia for the bus.|1 + гривня (f)|one;few;many|one|одну гривню;одна гривня;один гривню;одну гривні||one|Позич мені|
money|Хліб коштує ___.|Bread costs twenty-two hryvnias.|22 + гривня (f)|one;few;many|few|двадцять дві гривні;двадцять два гривні;двадцять дві гривень;двадцять дві гривня||few|Хліб коштує|
money|Марка коштує ___.|A stamp costs three hryvnias.|3 + гривня (f)|one;few;many|few|три гривні;три гривень;три гривня;трьох гривень||few|Марка коштує|
money|Яблука по ___ за кілограм.|Apples are four hryvnias a kilo.|4 + гривня (f)|one;few;many|few|чотири гривні;чотири гривень;чотири гривня;чотирьох гривень||few|за кілограм|
money|Кава коштує ___.|Coffee costs fifty hryvnias.|50 + гривня (f)|one;few;many|many|п’ятдесят гривень;п’ятдесят гривні;п’ятдесят гривня;п’ятдесят гривнів||many|Кава коштує|
money|Квиток до Львова коштує ___.|A ticket to Lviv costs a hundred hryvnias.|100 + гривня (f)|one;few;many|many|сто гривень;сто гривні;сто гривня;ста гривень||many|Квиток до Львова|
money|Ці джинси коштують ___.|These jeans cost forty-five dollars.|45 + долар (m)|one;few;many|many|сорок п’ять доларів;сорок п’ять долари;сорок п’ять долара;сорок п’ять долар||many|джинси|
money|За таксі я заплатив ___.|I paid two hundred hryvnias for the taxi.|200 + гривня (f)|one;few;many|many|двісті гривень;двісті гривні;двісті гривня;двохсот гривень||many|заплатив|
money|Ваша решта — ___.|Your change is fifty kopecks.|50 + копійка (f)|one;few;many|many|п’ятдесят копійок;п’ятдесят копійки;п’ятдесят копійка;п’ятдесят копійків||many|решта|
two|У мене ___ сестри.|I have two sisters.|2 + сестра (f)|m;f;coll|f|дві;два;двоє;двох||two_f|сестри|
two|Квартира має ___ кімнати.|The flat has two rooms.|2 + кімната (f)|m;f;coll|f|дві;два;двоє;двох||two_f|кімнати|
two|До зупинки ___ хвилини пішки.|It’s two minutes’ walk to the stop.|2 + хвилина (f)|m;f;coll|f|дві;два;двоє;двох||two_f|хвилини|
two|___ кави, будь ласка.|Two coffees, please.|2 + кава (f)|m;f;coll|f|Дві;Два;Двоє;Двох||two_f|кави|
two|Я купив ___ квитки на концерт.|I bought two tickets for the concert.|2 + квиток (m)|m;f;coll|m|два;дві;двоє;двох||two_m|квитки|
two|Ми прожили там ___ тижні.|We stayed there for two weeks.|2 + тиждень (m)|m;f;coll|m|два;дві;двоє;двох||two_m|тижні|
two|___ вікна виходять на річку.|Two windows look out onto the river.|2 + вікно (n)|m;f;coll|m|Два;Дві;Двоє;Двох||two_m|вікна|
two|У них ___ дітей.|They have two children.|2 + діти|m;f;coll|coll|двоє;два;дві;двох||coll|дітей|
two|На фото ___ друзів.|There are three friends in the photo.|3 + друзі|m;f;coll|coll|троє;три;трьох;третій||coll|друзів|
two|Нас було ___.|There were four of us.|4|m;f;coll|coll|четверо;чотири;чотирьох;четвертий||coll|Нас було|
time|Котра година? — Зараз ___.|What time is it? — It’s three o’clock.|3|kotra;o;piv;za|kotra|третя;третій;третю;три||t_kotra|Котра година|
time|Вже ___ година, а його ще немає.|It’s already eleven and he still isn’t here.|11|kotra;o;piv;za|kotra|одинадцята;одинадцятій;одинадцяту;одинадцять||t_kotra|година|
time|Фільм починається о ___.|The film starts at seven.|7|kotra;o;piv;za|o|сьомій;сьома;сьому;семи||t_o|починається о|
time|Зустрінемося о ___.|Let’s meet at five.|5|kotra;o;piv;za|o|п’ятій;п’ята;п’яту;п’яти||t_o|Зустрінемося о|
time|Я встаю о ___.|I get up at six.|6|kotra;o;piv;za|o|шостій;шоста;шосту;шести||t_o|встаю о|
time|Магазин відчиняється о ___.|The shop opens at nine.|9|kotra;o;piv;za|o|дев’ятій;дев’ята;дев’яту;дев’яти||t_o|відчиняється о|
time|Урок починається о пів на ___.|The lesson starts at half past eight.|8:30|kotra;o;piv;za|piv|дев’яту;восьму;дев’ятій;дев’ята||t_piv|пів на|Ukrainian counts towards the coming hour: 8:30 = пів на дев’яту.
time|Зараз пів на ___.|It’s half past two.|2:30|kotra;o;piv;za|piv|третю;другу;третій;третя||t_piv|пів на|
time|Поїзд прибуває о пів на ___.|The train arrives at half past ten.|10:30|kotra;o;piv;za|piv|одинадцяту;десяту;одинадцятій;одинадцята||t_piv|прибуває о пів на|
time|Зараз десять хвилин на ___.|It’s ten past twelve.|12:10|kotra;o;piv;za|piv|першу;дванадцяту;першій;перша||t_piv|десять хвилин на|
time|Зараз за чверть ___.|It’s quarter to five.|4:45|kotra;o;piv;za|za|п’ята;четверта;п’ятій;п’яту||t_za|за чверть|
time|Вже за десять ___, ми запізнюємося!|It’s already ten to six, we’re late!|5:50|kotra;o;piv;za|za|шоста;п’ята;шостій;шосту||t_za|за десять|
date|Сьогодні ___ травня.|Today is the fifth of May.|5|nom;gen;loc|nom|п’яте;п’ятого;п’ятому;п’ять||d_nom|Сьогодні|
date|Завтра ___ січня.|Tomorrow is the first of January.|1|nom;gen;loc|nom|перше;першого;першому;один||d_nom|Завтра|
date|Яке сьогодні число? — ___ вересня.|What’s the date today? — The tenth of September.|10|nom;gen;loc|nom|Десяте;Десятого;Десятому;Десять||d_nom|Яке сьогодні число|
date|Я народився ___ березня.|I was born on the twelfth of March.|12|nom;gen;loc|gen|дванадцятого;дванадцяте;дванадцятому;дванадцять||d_gen|народився|
date|День Незалежності святкують ___ серпня.|Independence Day is celebrated on the 24th of August.|24|nom;gen;loc|gen|двадцять четвертого;двадцять четверте;двадцять четвертому;двадцять чотири||d_gen|святкують|
date|Ми приїдемо ___ липня.|We’ll arrive on the third of July.|3|nom;gen;loc|gen|третього;третє;третьому;трьох||d_gen|приїдемо|
date|Канікули тривають до ___ серпня.|The holidays last until the thirty-first of August.|31|nom;gen;loc|gen|тридцять першого;тридцять перше;тридцять першому;тридцяти одного||d_gen|до|
date|Україна стала незалежною у ___ році.|Ukraine became independent in 1991.|1991|nom;gen;loc|loc|тисяча дев’ятсот дев’яносто першому;тисяча дев’ятсот дев’яносто першого;тисяча дев’ятсот дев’яносто перший;тисяча дев’ятсот дев’яносто один||d_loc|році|
date|Він закінчив школу у ___ році.|He finished school in 2015.|2015|nom;gen;loc|loc|дві тисячі п’ятнадцятому;дві тисячі п’ятнадцятого;дві тисячі п’ятнадцятий;дві тисячі п’ятнадцять||d_loc|році|
date|Мої батьки одружилися у ___ році.|My parents got married in 1985.|1985|nom;gen;loc|loc|тисяча дев’ятсот вісімдесят п’ятому;тисяча дев’ятсот вісімдесят п’ятого;тисяча дев’ятсот вісімдесят п’ятий;тисяча дев’ятсот вісімдесят п’ять||d_loc|році|
date|Цей будинок збудували у ___ році.|This building was built in 1910.|1910|nom;gen;loc|loc|тисяча дев’ятсот десятому;тисяча дев’ятсот десятого;тисяча дев’ятсот десятий;тисяча дев’ятсот десять||d_loc|році|
`
});
