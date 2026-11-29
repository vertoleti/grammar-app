/* Время: time expressions and the cases they need. When? (days, months, weeks, seasons), dates,
   how long and how often, clock time, before / after / during.
   Format: see shared/lines.js. When the forms follow the cases one by one, leave “form answer” empty. */
buildLine({
  id: 'time', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Cases right', autoParallel: true, labels: true,
  kinds: ['G', 'D', 'A', 'I', 'P'],
  topics: {
    when: 'Когда? · Days, months, weeks, seasons',
    date: 'Число и год · Dates and years',
    dur: 'Как долго? Как часто? · How long, how often',
    clock: 'Который час? · Clock time',
    order: 'До, после, во время · Before, after, during'
  },
  levels: { when: 'A2', date: 'B1', dur: 'A2', clock: 'B1', order: 'B1' },
  opts: {
    N: { name: 'Именительный · Nominative', use: 'naming the date: Сегодня пятое мая' },
    G: { name: 'Родительный · Genitive', use: 'the date (пятого мая), the year in a full date, and after до, после, с, около, без, во время, в течение, накануне, в половине' },
    D: { name: 'Дательный · Dative', use: 'after к (“by”: к пяти часам, к вечеру) and по with a plural for “every” (по субботам, по утрам)' },
    A: { name: 'Винительный · Accusative', use: 'days (в понедельник), clock time (в три часа), how long with no preposition (всю ночь, каждый день), and after через, назад, за, на' },
    I: { name: 'Творительный · Instrumental', use: 'parts of the day and seasons with no preposition (утром, летом), and after перед and за (“over”: за ужином)' },
    P: { name: 'Предложный · Prepositional', use: 'в + month, year, century (в мае, в 2015 году, в XX веке), на + week (на этой неделе), в … часу' }
  },
  rules: {
    t_day: ['Days of the week: в + accusative', 'On a day of the week is в + accusative. Feminine days show it: в среду, в пятницу, в субботу.', 'в понедельник, в среду, во вторник'],
    t_month: ['Months: в + prepositional', 'In a month is в + prepositional: в январе, в мае, в сентябре. Months are masculine.', 'Он родился в мае.'],
    t_week: ['Weeks: на + prepositional', 'Weeks take на, not в: на этой неделе, на прошлой неделе, на следующей неделе.', 'На прошлой неделе я был в Москве.'],
    t_part: ['Parts of the day and seasons: instrumental, no preposition', 'утром, днём, вечером, ночью; весной, летом, осенью, зимой. With an adjective too: прошлым летом, ранней весной.', 'Летом мы ездим на дачу.'],
    t_year: ['Years, centuries, months with an adjective: в + prepositional', 'The ordinal number is an adjective in the prepositional: в 2015 (две тысячи пятнадцатом) году, в девятнадцатом веке, в следующем месяце. Note году, not годе.', 'Это было в двухтысячном году.'],
    d_date: ['The date: genitive, no preposition', 'On a date is the ordinal in the genitive, then the month in the genitive: пятого мая, первого сентября.', 'Мой день рождения пятого мая.'],
    d_today: ['Naming the date: nominative', 'To say what the date is, the ordinal is in the nominative (neuter, agreeing with число): Сегодня третье июня.', 'Какое сегодня число? — Сегодня первое мая.'],
    d_fullyear: ['A full date: the year is genitive too', 'Day, month and year: all genitive: десятого апреля тысяча девятьсот девяносто пятого года. Only the last word of the number changes.', 'Я родился пятого мая 1995 (девяносто пятого) года.'],
    d_from: ['с and до: genitive', 'From and until a date or year: с + genitive, до + genitive.', 'с первого января, до двадцатого августа, с 2010 года'],
    d_by: ['By a date: к + dative', 'к means “by, not later than”: к пятнадцатому числу, к понедельнику, к вечеру.', 'Сделай это к пятнице.'],
    d_na: ['Planned or moved to a date: на + accusative', 'For the date something is set for, moved to or booked for, use на + accusative: перенести на десятое, билеты на пятое мая.', 'Встречу перенесли на среду.'],
    u_dur: ['How long: accusative, no preposition', 'A stretch of time with no preposition is in the accusative: весь день, всю ночь, целый час, каждую неделю, неделю, месяц.', 'Я ждал тебя целый час.'],
    u_cherez: ['In (from now): через + accusative', 'через says how long until something happens: через неделю, через пять минут.', 'Я вернусь через неделю.'],
    u_nazad: ['Ago: accusative + назад', 'назад follows the time phrase, which is in the accusative: неделю назад, месяц назад, год назад.', 'Он уехал месяц назад.'],
    u_za: ['How long it took: за + accusative', 'за + accusative is the time needed to finish something (usually a perfective verb).', 'Он прочитал роман за неделю.'],
    u_na: ['For a planned period: на + accusative', 'на + accusative is how long a result or a plan is meant to last: приехать на неделю, взять книгу на месяц.', 'Мы сняли дачу на лето.'],
    u_po: ['Every …: по + dative plural', 'Regular days and times: по + dative plural: по понедельникам, по выходным, по утрам, по вечерам.', 'По субботам мы ходим в театр.'],
    u_vtech: ['During, for (formal): в течение + genitive', 'в течение + genitive means “during, over the course of”: в течение недели, в течение года.', 'В течение недели он не звонил.'],
    c_hour: ['At (clock time): в + accusative', 'в + accusative with the number: в два часа, в восемь часов. Numbers from five up have the same form as the nominative.', 'Урок начинается в восемь часов.'],
    c_half: ['Half past: в половине + genitive of the next hour', 'Russian counts towards the next hour: half past two is в половине третьего (genitive ordinal).', 'Встреча в половине третьего.'],
    c_quarter: ['Quarter past: четверть + genitive of the next hour', 'Quarter past four is четверть пятого: the ordinal of the next hour in the genitive.', 'Сейчас четверть пятого.'],
    c_bez: ['To (before the hour): без + genitive', 'без + genitive of the minutes, then the hour in the nominative: без пяти пять, без четверти три.', 'Сейчас без пяти пять.'],
    c_k: ['By (a time): к + dative', 'к + dative means “by, not later than”: к шести часам, к обеду.', 'Приходи к шести часам.'],
    c_sdo: ['From … to: с + genitive … до + genitive', 'Opening times and schedules: с девяти до шести, с утра до вечера.', 'Я работаю с девяти утра.'],
    c_okolo: ['About: около + genitive', 'около + genitive gives an approximate time: около десяти часов.', 'Он пришёл около десяти часов.'],
    c_chasu: ['Between two hours: в + prepositional + часу', 'в пятом часу means some time after four (in the fifth hour). The ordinal is prepositional, and час has the special form часу.', 'Я проснулся в пятом часу.'],
    o_posle: ['After: после + genitive', 'после + genitive: после работы, после обеда, после дождя.', 'Я позвоню после работы.'],
    o_do: ['Before, until: до + genitive', 'до + genitive: до обеда, до войны, до свидания.', 'До обеда ещё два часа.'],
    o_pered: ['Just before: перед + instrumental', 'перед + instrumental is “just before”: перед едой, перед экзаменом. до is any time before.', 'Перед едой мой руки.'],
    o_vovremya: ['During: во время + genitive', 'во время + genitive: во время урока, во время войны. For a span of time use в течение.', 'Во время урока нельзя разговаривать.'],
    o_za: ['Over (a meal): за + instrumental', 'за + instrumental means “at, over” a meal or an activity at a table: за ужином, за чаем, за работой.', 'Мы поговорим за ужином.'],
    o_k: ['By: к + dative', 'к + dative: к вечеру, к концу недели, к Новому году.', 'К вечеру всё будет готово.'],
    o_s: ['Since: с + genitive', 'с + genitive gives the starting point: с утра, с детства, с понедельника.', 'С утра я ничего не ел.'],
    o_nakanune: ['On the eve of: накануне + genitive', 'накануне + genitive is “the day before, on the eve of”: накануне экзамена, накануне праздника.', 'Накануне экзамена он заболел.']
  },
  data: `
when|Мы встретимся в ___.|We’ll meet on Monday.|понедельник||A|понедельника;понедельнику;понедельник;понедельником;понедельнике||t_day|встретимся в|
when|В ___ у меня экзамен.|I have an exam on Wednesday.|среда||A|среду;среде;среды;средой|среду|t_day|В|
when|Позвони мне в ___.|Call me on Friday.|пятница||A|пятницу;пятнице;пятницы;пятницей|пятницу|t_day|Позвони мне в|
when|Он родился в ___.|He was born in May.|май||P|мая;маю;май;маем;мае||t_month|родился в|
when|В ___ мы ездим на море.|In July we go to the seaside.|июль||P|июля;июлю;июль;июлем;июле||t_month|В|
when|Я был в Москве на ___.|I was in Moscow last week.|прошлая неделя||P|прошлой неделе;прошлую неделю;прошлой недели;прошлой неделей|прошлой неделе|t_week|на|
when|На ___ я очень занят.|I’m very busy this week.|эта неделя||P|этой неделе;эту неделю;этой недели;этой неделей|этой неделе|t_week|На|
when|___ мы гуляем в парке.|In the morning we walk in the park.|утро||I|Утра;Утру;Утро;Утром;Утре||t_part|мы гуляем|No preposition: the instrumental alone means “in the morning”.
when|___ здесь очень холодно.|It’s very cold here in winter.|зима||I|Зимой;Зиму;Зиме;Зимы|Зимой|t_part|здесь очень холодно|
when|Мы поедем в Италию ___.|We’ll go to Italy in the summer.|лето||I|лета;лету;лето;летом;лете||t_part|Мы поедем|
when|Мы переехали сюда ___.|We moved here last autumn.|прошлая осень||I|прошлой осенью;прошлую осень;прошлой осени|прошлой осенью|t_part|переехали|With an adjective it stays instrumental, still no preposition.
when|Это было в две тысячи ___ году.|It was in 2015.|пятнадцатый||P|пятнадцатого;пятнадцатому;пятнадцатый;пятнадцатым;пятнадцатом||t_year|году|
when|Это случилось в ___ веке.|It happened in the nineteenth century.|девятнадцатый||P|девятнадцатого;девятнадцатому;девятнадцатый;девятнадцатым;девятнадцатом||t_year|веке||B1
when|В ___ месяце я буду в отпуске.|Next month I’ll be on holiday.|следующий||P|следующего;следующему;следующий;следующим;следующем||t_year|месяце|
date|Мой день рождения ___ мая.|My birthday is on the fifth of May.|пятое||G|пятого;пятому;пятое;пятым;пятом||d_date|мая|
date|Он приехал ___ марта.|He arrived on the first of March.|первое||G|первого;первому;первое;первым;первом||d_date|марта|
date|Занятия начинаются ___ сентября.|Classes start on the first of September.|первое||G|первого;первому;первое;первым;первом||d_date|сентября|
date|Какое сегодня число? — Сегодня ___ июня.|What’s the date today? – It’s the third of June.|третье|N;G;D;A;I;P|N|третье;третьего;третьем;третьему|третье|d_today|Сегодня|
date|Я родился десятого апреля тысяча девятьсот девяносто ___ года.|I was born on the 10th of April 1995.|пятый||G|пятого;пятому;пятый;пятым;пятом||d_fullyear|года|
date|Магазин работает с ___ января.|The shop is open from the second of January.|второе||G|второго;второму;второе;вторым;втором||d_from|с|
date|Мы будем в отпуске до ___ августа.|We’ll be on holiday until the twentieth of August.|двадцатое||G|двадцатого;двадцатому;двадцатое;двадцатым;двадцатом||d_from|до|
date|Я живу здесь с две тысячи ___ года.|I’ve lived here since 2010.|десятый||G|десятого;десятому;десятый;десятым;десятом||d_from|с|
date|Документы нужны к ___ числу.|The documents are needed by the fifteenth.|пятнадцатое||D|пятнадцатого;пятнадцатому;пятнадцатое;пятнадцатым;пятнадцатом||d_by|к|
date|Встречу перенесли на ___ декабря.|The meeting was moved to the tenth of December.|десятое||A|десятого;десятому;десятое;десятым;десятом||d_na|перенесли на||B2
date|Он умер в тысяча восемьсот тридцать ___ году.|He died in 1837.|седьмой||P|седьмого;седьмому;седьмой;седьмым;седьмом||t_year|году|
date|У меня билет на ___ мая.|I have a ticket for the ninth of May.|девятое||A|девятого;девятому;девятое;девятым;девятом||d_na|билет на||B2
dur|Я ждал тебя ___.|I waited for you a whole hour.|целый час||A|целого часа;целому часу;целый час;целым часом;целом часе||u_dur|ждал тебя|
dur|Она спала ___.|She slept all night.|вся ночь||A|всю ночь;всей ночью;всей ночи;вся ночь|всю ночь|u_dur|спала|
dur|Мы ходим в бассейн ___.|We go to the pool every week.|каждая неделя||A|каждую неделю;каждой неделей;каждой недели;каждая неделя|каждую неделю|u_dur|ходим|
dur|Я учу русский уже ___.|I’ve been learning Russian for a whole year now.|целый год||A|целого года;целому году;целый год;целым годом;целом годе||u_dur|уже|
dur|Уже ___ идёт дождь.|It’s been raining for three days now (literally: the third day).|третий день||A|третьего дня;третьему дню;третий день;третьим днём;третьем дне||u_dur|Уже||B1
dur|Я вернусь через ___.|I’ll be back in a week.|неделя||A|неделю;недели;неделе;неделей|неделю|u_cherez|через|
dur|Он уехал ___ назад.|He left a month ago.|месяц||A|месяца;месяцу;месяц;месяцем;месяце||u_nazad|назад|
dur|Я сделал задание за ___.|I did the task in an hour.|час||A|часа;часу;час;часом;часе||u_za|за|
dur|Он прочитал роман за ___.|He read the novel in a week.|неделя||A|неделю;неделей;недели;неделе|неделю|u_za|за|
dur|Мы сняли дачу на ___.|We rented a summer house for the summer.|лето||A|лета;лету;лето;летом;лете||u_na|сняли дачу на|Compare: летом (in summer) and на лето (for the summer).
dur|Я взял книгу в библиотеке на ___.|I borrowed the book from the library for a month.|месяц||A|месяца;месяцу;месяц;месяцем;месяце||u_na|на|
dur|По ___ мы ходим в театр.|On Saturdays we go to the theatre.|субботы||D|суббот;субботам;субботы;субботами;субботах||u_po|По|
dur|По ___ я бегаю в парке.|I go running in the park in the mornings.|утра||D|утр;утрам;утра;утрами;утрах||u_po|По|
dur|В течение ___ он не звонил.|He didn’t call for a week.|неделя||G|недели;неделю;неделе;неделей|недели|u_vtech|В течение||B1
clock|Урок начинается в ___ часов.|The lesson starts at eight.|восемь||A|восемь;восьми;восемью|восемь|c_hour|начинается в|
clock|Поезд уходит в ___ часа.|The train leaves at two.|два||A|два;двух;двум;двумя|два|c_hour|уходит в|
clock|Позвоню тебе в ___.|I’ll call you at noon.|полдень||A|полудня;полудню;полдень;полднем;полдне||c_hour|Позвоню тебе в|
clock|Встреча в половине ___.|The meeting is at half past two.|третий||G|третьего;третьему;третий;третьим;третьем||c_half|в половине|Half past two = halfway to the third hour.
clock|Сейчас четверть ___.|It’s quarter past four.|пятый||G|пятого;пятому;пятый;пятым;пятом||c_quarter|четверть|
clock|Сейчас без ___ пять.|It’s five to five.|пять||G|пяти;пять;пятью|пяти|c_bez|без|
clock|Приходи к ___ часам.|Come by six.|шесть||D|шести;шесть;шестью|шести|c_k|к|
clock|Я работаю с ___ утра.|I work from nine in the morning.|девять||G|девяти;девять;девятью|девяти|c_sdo|с|
clock|Магазин открыт до ___ часов.|The shop is open until eleven.|одиннадцать||G|одиннадцати;одиннадцать;одиннадцатью|одиннадцати|c_sdo|до|
clock|Он пришёл около ___ часов.|He came at about ten.|десять||G|десяти;десять;десятью|десяти|c_okolo|около|
clock|Я проснулся в ___ часу.|I woke up some time after four.|пятый||P|пятого;пятому;пятый;пятым;пятом||c_chasu|часу||B2
clock|Мы вернулись после ___.|We got back after midnight.|полночь||G|полуночи;полночь;полночью|полуночи|o_posle|после|
order|Я позвоню после ___.|I’ll call after work.|работа||G|работы;работу;работе;работой|работы|o_posle|после|
order|После ___ мы пошли гулять.|After the rain we went for a walk.|дождь||G|дождя;дождю;дождь;дождём;дожде||o_posle|После|
order|До ___ ещё два часа.|It’s still two hours until lunch.|обед||G|обеда;обеду;обед;обедом;обеде||o_do|До|
order|До ___ он жил в Киеве.|Before the war he lived in Kyiv.|война||G|войны;войну;войне;войной|войны|o_do|До|
order|Перед ___ мой руки.|Wash your hands before eating.|еда||I|едой;еды;еду;еде|едой|o_pered|Перед|
order|Перед ___ я всегда волнуюсь.|I always get nervous before an exam.|экзамен||I|экзамена;экзамену;экзамен;экзаменом;экзамене||o_pered|Перед|
order|Во время ___ нельзя разговаривать.|You mustn’t talk during the lesson.|урок||G|урока;уроку;урок;уроком;уроке||o_vovremya|Во время|
order|Мы поговорим об этом за ___.|We’ll talk about it over dinner.|ужин||I|ужина;ужину;ужин;ужином;ужине||o_za|за|
order|К ___ всё будет готово.|Everything will be ready by the evening.|вечер||D|вечера;вечеру;вечер;вечером;вечере||o_k|К|
order|С ___ я ничего не ел.|I haven’t eaten anything since the morning.|утро||G|утра;утру;утро;утром;утре||o_s|С|
order|Мы знаем друг друга с ___.|We’ve known each other since childhood.|детство||G|детства;детству;детство;детством;детстве||o_s|с|
order|Накануне ___ он заболел.|On the eve of the exam he fell ill.|экзамен||G|экзамена;экзамену;экзамен;экзаменом;экзамене||o_nakanune|Накануне||B2
`
});
