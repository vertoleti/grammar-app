/* Вирази часу: days, months, seasons, цього тижня; тому, через, за, на; з, до, поки не, відколи.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-time', step1: 'Which expression?', step1Short: 'Expression', scoreLabel: 'Expressions right',
  kinds: [],
  topics: {
    when: 'Коли? · у понеділок, у січні, взимку, цього тижня',
    long: 'Як довго? · два роки тому, через годину, за день, на тиждень',
    from: 'З якого часу? До якого? · з 2019 року, до вечора, поки не, відколи'
  },
  levels: { when: 'A1', long: 'A2', from: 'B1' },
  subs: {
    when: [['day', 'у понеділок, по понеділках', 'w_day w_habit'], ['month', 'у січні, взимку, вранці', 'w_month w_adv'], ['gen', 'цього тижня, минулого року', 'w_gen']],
    long: [['ago', 'тому or через', 'l_tomu l_cherez'], ['za', 'за, на or no preposition', 'l_za l_na l_acc']],
    from: [['z', 'з … до …', 'f_z f_do'], ['clause', 'поки не, відколи', 'f_poky f_vidkoly']]
  },
  opts: {
    day: { name: 'у + знахідний · days', use: 'у понеділок, у середу, у п’ятницю' },
    habit: { name: 'по + місцевий мн. · every …', use: 'a weekly habit: по понеділках, по середах' },
    month: { name: 'у + місцевий · months', use: 'у січні, у березні, у серпні' },
    adv: { name: 'взимку, вранці · adverbs', use: 'seasons and parts of the day: взимку, навесні, влітку, восени; вранці, вдень, ввечері, вночі' },
    gen: { name: 'цього тижня · genitive', use: 'with цей, минулий, наступний: цього тижня, минулого року, наступного місяця' },
    tomu: { name: '… тому · ago', use: 'a length + тому with a past tense: два роки тому' },
    cherez: { name: 'через · in, later', use: 'after a length of time from now: через годину' },
    za: { name: 'за · in (time taken), before', use: 'how long it took (за два дні); за … до = so long before (за десять хвилин до початку)' },
    na: { name: 'на · for (planned)', use: 'a planned length: на тиждень, на вихідні' },
    acc: { name: 'no preposition · for', use: 'how long an action lasted: чекав годину, жив три роки' },
    z: { name: 'з + родовий · since, from', use: 'з 2019 року, з дитинства, з дев’ятої' },
    do: { name: 'до + родовий · until', use: 'до вечора, до понеділка, з дев’ятої до шостої' },
    poky: { name: 'поки не · until (a clause)', use: 'until something happens: чекай, поки я не повернуся' },
    vidkoly: { name: 'відколи · since (a clause)', use: 'since something happened: відколи він переїхав' }
  },
  rules: {
    w_day: ['у + accusative: days', 'Days of the week take у / в + знахідний: у понеділок, у середу, у п’ятницю, у неділю.', 'Ми зустрінемося у понеділок.'],
    w_habit: ['по + locative plural: every …', 'A weekly habit: по понеділках, по середах, по вихідних (= щопонеділка, щосереди).', 'По вівторках і четвергах у нас англійська.'],
    w_month: ['у + locative: months', 'Months take у / в + місцевий: у січні, у березні, у липні, у серпні.', 'Я народилася у січні.'],
    w_adv: ['взимку, вранці: adverbs', 'Seasons and parts of the day are adverbs: взимку, навесні, влітку, восени; вранці, вдень, ввечері, вночі.', 'Взимку тут дуже холодно.'],
    w_gen: ['цього тижня: genitive', 'With цей, минулий, наступний the time word goes in the genitive, without a preposition: цього тижня, минулого року, наступного місяця.', 'Минулого року ми їздили в Карпати.'],
    l_tomu: ['… тому: ago', 'A length + тому, with a past tense: два роки тому, тиждень тому.', 'Я приїхав сюди два роки тому.'],
    l_cherez: ['через: in, after', 'через + a length = after that time from now (or from a moment in a story): через годину, через місяць.', 'Поїзд відходить через десять хвилин.'],
    l_za: ['за: time taken; за … до: before', 'за + a length = how long it took to complete something: прочитав за два дні. за … до = so long before: за п’ятнадцять хвилин до початку.', 'Я прочитав книжку за два дні.'],
    l_na: ['на: a planned length', 'на + a length = for how long you plan to go or keep something: на тиждень, на вихідні.', 'Ми їдемо до Львова на тиждень.'],
    l_acc: ['No preposition: for how long', 'How long an action went on: the length in the accusative, without a preposition: чекав годину, жив три роки, гралися цілий день.', 'Я чекав тебе годину!'],
    f_z: ['з + genitive: since, from', 'з + родовий = since, from a point in time: з 2019 року, з дитинства, з першого серпня.', 'Я живу тут з 2019 року.'],
    f_do: ['до + genitive: until', 'до + родовий = until: до вечора, до понеділка; з дев’ятої до шостої.', 'Зачекайте до понеділка.'],
    f_poky: ['поки не: until (a clause)', 'поки (or доки) + не + a verb = until something happens: Чекай, поки я не повернуся.', 'Я не піду спати, поки не закінчу роботу.'],
    f_vidkoly: ['відколи: since (a clause)', 'відколи + a verb = since something happened: Відколи він переїхав, ми не бачилися.', 'Відколи ми знайомі, він жодного разу не запізнився.']
  },
  data: `
when|Ми зустрінемося ___.|We’ll meet on Monday.|понеділок (m)|day;month;adv;gen|day|у понеділок;у понеділку;в понеділка;понеділком||w_day|зустрінемося|
when|Я буду вдома ___.|I’ll be at home on Friday.|п’ятниця (f)|day;month;adv;gen|day|у п’ятницю;у п’ятниці;в п’ятниця;п’ятницею||w_day|буду вдома|
when|Що ти робиш ___?|What are you doing on Saturday?|субота (f)|day;month;adv;gen|day|у суботу;у суботі;в субота;суботою||w_day|робиш|
when|___ і четвергах у нас англійська.|We have English on Tuesdays and Thursdays.|вівторок (m)|day;habit;month;adv|habit|По вівторках;У вівторок;У вівторках;Вівторками||w_habit|четвергах|
when|Я ходжу в спортзал ___ і п’ятницях.|I go to the gym on Wednesdays and Fridays.|середа (f)|day;habit;month;adv|habit|по середах;у середу;у середах;середами||w_habit|п’ятницях|
when|Я народилася ___.|I was born in January.|січень (m)|day;month;adv;gen|month|у січні;у січень;в січня;січнем||w_month|народилася|
when|___ ми поїдемо до моря.|In July we’ll go to the seaside.|липень (m)|day;month;adv;gen|month|У липні;У липень;В липня;Липнем||w_month|поїдемо до моря|
when|Конференція відбудеться ___.|The conference will take place in March.|березень (m)|day;month;adv;gen|month|у березні;у березень;в березня;березнем||w_month|відбудеться|
when|У нас відпустка ___.|We have our holiday in August.|серпень (m)|day;month;adv;gen|month|у серпні;у серпень;в серпня;серпнем||w_month|відпустка|
when|___ тут дуже холодно.|It’s very cold here in winter.|зима (f)|day;month;adv;gen|adv|Взимку;У зиму;У зимі;На зиму||w_adv|холодно|
when|___ я п’ю каву.|In the morning I drink coffee.|ранок (m)|day;month;adv;gen|adv|Вранці;У ранок;В ранку;На ранок||w_adv|п’ю каву|
when|___ ми гуляємо в парку.|In the evening we walk in the park.|вечір (m)|day;month;adv;gen|adv|Ввечері;У вечір;У вечорі;На вечір||w_adv|гуляємо|
when|Ми одружилися ___.|We got married in the autumn.|осінь (f)|day;month;adv;gen|adv|восени;в осінь;в осені;на осінь||w_adv|одружилися|
when|Він працює ___.|He works at night.|ніч (f)|day;month;adv;gen|adv|вночі;у ніч;в ночі;на ніч||w_adv|працює|
when|___ тут дуже гарно.|It’s very beautiful here in spring.|весна (f)|day;month;adv;gen|adv|Навесні;У весну;У весні;На весну||w_adv|гарно|
when|___ ми їздили в Карпати.|Last year we went to the Carpathians.|минулий рік|day;month;adv;gen|gen|Минулого року;У минулий рік;Минулим роком;На минулий рік||w_gen|їздили|
when|___ в мене багато роботи.|This week I have a lot of work.|цей тиждень|day;month;adv;gen|gen|Цього тижня;У цей тиждень;Цим тижнем;На цей тиждень||w_gen|багато роботи|
when|___ я поїду до Львова.|Next month I’ll go to Lviv.|наступний місяць|day;month;adv;gen|gen|Наступного місяця;У наступний місяць;Наступним місяцем;На наступний місяць||w_gen|поїду|
when|___ я зовсім не мав часу.|Last week I had no time at all.|минулий тиждень|day;month;adv;gen|gen|Минулого тижня;У минулий тиждень;Минулим тижнем;На минулий тиждень||w_gen|не мав часу|
long|Я приїхав сюди ___.|I came here two years ago.|два роки|tomu;cherez;za;na;acc|tomu|два роки тому;через два роки;за два роки;на два роки||l_tomu|приїхав|
long|Ми познайомилися ___.|We met five years ago.|п’ять років|tomu;cherez;za;na;acc|tomu|п’ять років тому;через п’ять років;за п’ять років;на п’ять років||l_tomu|познайомилися|
long|Лист прийшов ще ___.|The letter came a whole week ago.|тиждень|tomu;cherez;za;na;acc|tomu|тиждень тому;через тиждень;за тиждень;на тиждень||l_tomu|ще|
long|Поїзд відходить ___.|The train leaves in ten minutes.|десять хвилин|tomu;cherez;za;na;acc|cherez|через десять хвилин;десять хвилин тому;на десять хвилин;десять хвилин||l_cherez|відходить|
long|Я повернуся ___.|I’ll be back in an hour.|година (f)|tomu;cherez;za;na;acc|cherez|через годину;годину тому;на годину;годину||l_cherez|повернуся|
long|Ремонт закінчиться ___.|The repairs will be finished in a month.|місяць|tomu;cherez;za;na;acc|cherez|через місяць;місяць тому;на місяць;місяць||l_cherez|закінчиться|
long|Я прочитав книжку ___.|I read the book in two days.|два дні|tomu;cherez;za;na;acc|za|за два дні;через два дні;два дні тому;на два дні||l_za|прочитав|
long|Він вивчив українську ___.|He learned Ukrainian in a year.|рік|tomu;cherez;za;na;acc|za|за рік;через рік;рік тому;на рік||l_za|вивчив|
long|Ми зробили все ___.|We did everything in three hours.|три години|tomu;cherez;za;na;acc|za|за три години;через три години;три години тому;на три години||l_za|зробили все|
long|Приходьте ___ до початку.|Come fifteen minutes before the start.|п’ятнадцять хвилин|tomu;cherez;za;na;acc|za|за п’ятнадцять хвилин;через п’ятнадцять хвилин;п’ятнадцять хвилин тому;на п’ятнадцять хвилин||l_za|до початку|
long|Ми їдемо до Львова ___.|We’re going to Lviv for a week.|тиждень|tomu;cherez;za;na;acc|na|на тиждень;за тиждень;через тиждень;тиждень тому||l_na|їдемо|
long|Можна взяти твою машину ___?|Can I borrow your car for the weekend?|вихідні|tomu;cherez;za;na;acc|na|на вихідні;за вихідні;через вихідні;вихідні тому||l_na|взяти|
long|Він поїхав у відрядження ___ і повернеться в п’ятницю.|He’s gone on a three-day business trip and will be back on Friday.|три дні|tomu;cherez;za;na;acc|na|на три дні;за три дні;три дні;на три дня||l_na|у відрядження|
long|Я чекав тебе ___!|I waited for you for an hour!|година (f)|tomu;cherez;za;na;acc|acc|годину;на годину;через годину;годину тому||l_acc|чекав тебе|
long|Діти гралися надворі ___.|The children played outside all day.|цілий день|tomu;cherez;za;na;acc|acc|цілий день;на цілий день;через цілий день;за цілий день||l_acc|гралися|
long|Я жив у Києві ___.|I lived in Kyiv for three years.|три роки|tomu;cherez;za;na;acc|acc|три роки;на три роки;за три роки;через три роки||l_acc|жив|
from|Я живу тут ___.|I’ve lived here since 2019.|2019 рік|z;do;poky;vidkoly|z|з 2019 року;до 2019 року;з 2019 рік;у 2019 році||f_z|живу тут|
from|Ми знайомі ___.|We’ve known each other since childhood.|дитинство (n)|z;do;poky;vidkoly|z|з дитинства;до дитинства;у дитинстві;з дитинство||f_z|знайомі|
from|Відпустка починається ___.|The holiday starts on the first of August.|1 серпня|z;do;poky;vidkoly|z|з першого серпня;до першого серпня;на першого серпня;з перше серпня||f_z|починається|
from|Я сьогодні працюю ___.|Today I’m working until the evening.|вечір (m)|z;do;poky;vidkoly|do|до вечора;з вечора;до вечір;на вечір||f_do|працюю|
from|Офіс працює з дев’ятої ___.|The office is open from nine to six.|шоста|z;do;poky;vidkoly|do|до шостої;з шостої;на шосту;по шосту||f_do|з дев’ятої|
from|Зачекайте ___.|Wait until Monday.|понеділок (m)|z;do;poky;vidkoly|do|до понеділка;з понеділка;на понеділок;до понеділок||f_do|Зачекайте|
from|Чекай тут, ___ я не повернуся.|Wait here until I come back.||z;do;poky;vidkoly|poky|поки;відколи;з;до||f_poky|не повернуся|
from|Я не піду спати, ___ не закінчу роботу.|I won’t go to bed until I’ve finished my work.||z;do;poky;vidkoly|poky|поки;відколи;з;до||f_poky|не закінчу|
from|Ми сиділи в кафе, ___ не почався дощ.|We sat in the café until it started to rain.||z;do;poky;vidkoly|poky|поки;відколи;з;до||f_poky|не почався|
from|___ він переїхав, ми не бачилися.|We haven’t seen each other since he moved.||z;do;poky;vidkoly|vidkoly|Відколи;Поки;З;До||f_vidkoly|переїхав|
from|___ я почав вивчати українську, я читаю лише українською.|Since I started learning Ukrainian, I only read in Ukrainian.||z;do;poky;vidkoly|vidkoly|Відколи;Поки;З;До||f_vidkoly|почав вивчати|
from|___ ми знайомі, він жодного разу не запізнився.|In all the time we’ve known each other, he has never been late.||z;do;poky;vidkoly|vidkoly|Відколи;Поки;З;До||f_vidkoly|знайомі|
`
});
