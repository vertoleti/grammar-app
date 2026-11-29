/* Вид дієслова: imperfective or perfective, in the past, in the future, after other verbs and in the imperative.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-aspect', step1: 'Which aspect?', step1Short: 'Aspect', scoreLabel: 'Aspects right',
  kinds: ['ipf', 'pf'],
  topics: {
    past: 'Минулий час · читав or прочитав',
    fut: 'Майбутній час · буду читати or прочитаю',
    inf: 'Після дієслів · почав читати, треба прочитати',
    imp: 'Наказовий спосіб · сідайте, зачиніть, не відчиняй'
  },
  levels: { past: 'A2', fut: 'A2', inf: 'B1', imp: 'B1' },
  subs: {
    past: [['res', 'One finished result', 'res'], ['proc', 'Process and duration', 'proc'], ['rep', 'Habits and repetition', 'rep'], ['seq', 'Chains or parallel actions', 'seq simult'], ['fact', 'Did it ever happen?', 'fact']],
    inf: [['start', 'почати, перестати, любити + ipf', 'start like'], ['once', 'треба, можна, хочу + pf', 'once'], ['neg', 'не треба, не можна + ipf', 'neg_inf'], ['succ', 'встигнути, забути, вдатися + pf', 'succeed']]
  },
  opts: {
    ipf: { name: 'Недоконаний · imperfective', use: 'a process, its length, a habit or repetition, two actions at once, or just naming the action: читав, буду читати, читати' },
    pf: { name: 'Доконаний · perfective', use: 'one complete action with a result, or a chain of them: прочитав, прочитаю, прочитати' }
  },
  rules: {
    res: ['One finished result → perfective', 'A single action that reached its result, often with вже, нарешті, до кінця, за годину (time taken): прочитав, написала, купили. In the future: прочитаю, напишу.', 'Андрій нарешті прочитав цю книжку.'],
    proc: ['Process or length → imperfective', 'The action itself, or how long it went on: довго, весь день, цілий вечір, дві години. In the future: буду читати / читатиму.', 'Марія читала цілий вечір.'],
    rep: ['Habit, repetition → imperfective', 'Something done again and again: часто, щодня, щоранку, завжди, іноді, раніше, у дитинстві.', 'Щоранку Іван варив каву.'],
    seq: ['A chain of events → perfective', 'Actions one after the other, each completed before the next: прийшов, роздягнувся і сів.', 'Мама відчинила двері й увімкнула світло.'],
    simult: ['Actions at the same time → imperfective', 'Two processes running in parallel, often with поки, коли, в той час як: Поки Оля мила посуд, Тарас дивився телевізор.', 'Поки ми вечеряли, хтось подзвонив.'],
    fact: ['Did it ever happen? → imperfective', 'When you only ask or say whether an action took place at all (колись, ніколи, вже), not about its result, use the imperfective: Ти колись читав «Кобзар»?', 'Ви колись відпочивали в Карпатах?'],
    start: ['почати, закінчити, перестати + imperfective', 'Verbs of beginning, ending and continuing (почати, стати, закінчити, перестати, продовжувати) take only an imperfective infinitive.', 'Діти почали співати.'],
    like: ['любити, вміти, вчитися + imperfective', 'Liking, knowing how and learning take an imperfective infinitive: the activity in general.', 'Я люблю читати ввечері.'],
    once: ['треба, можна, хочу + perfective', 'For one specific action with a result, треба, можна, хочу, могти take a perfective infinitive.', 'Мені треба купити квитки сьогодні.'],
    neg_inf: ['не треба, не можна + imperfective', 'не треба, не варто (no need, not worth it) and не можна in the sense “not allowed” take an imperfective infinitive.', 'Не треба відчиняти вікно.'],
    succeed: ['встигнути, забути, вдатися + perfective', 'Verbs about whether a result was reached (встигнути, забути, вдатися, зуміти) take a perfective infinitive.', 'Я не встиг сісти на поїзд.'],
    imp_inv: ['Invitations → imperfective', 'A polite invitation, or telling someone to go ahead, is imperfective: Заходьте! Сідайте! Пригощайтеся!', 'Заходьте, сідайте, будь ласка!'],
    imp_req: ['One concrete request → perfective', 'Asking for one specific action with a result: Зачиніть вікно. Надішліть адресу.', 'Зачиніть, будь ласка, вікно.'],
    imp_neg: ['Не + imperfective: don’t do it', 'Telling someone not to do something uses не + the imperfective: Не відчиняй вікно! Не пийте цю воду!', 'Не відчиняй вікно.'],
    imp_warn: ['Не + perfective: watch out', 'A warning against an accident uses не + the perfective: Не впади! Не забудь ключі!', 'Обережно, не впади!']
  },
  data: `
past|Вчора Андрій ___ книжку до кінця.|Yesterday Andrii read the book to the end.|читати / прочитати||pf|прочитав;читав;прочитала;прочитає||res|до кінця|
past|Олена нарешті ___ листа.|Olena finally wrote the letter.|писати / написати||pf|написала;писала;написав;напише||res|нарешті|
past|Ми вже ___ квитки на поїзд.|We’ve already bought the train tickets.|купувати / купити||pf|купили;купували;купимо;купуємо||res|вже|
past|Хто ___ вікно? Холодно!|Who opened the window? It’s cold!|відчиняти / відчинити||pf|відчинив;відчиняв;відчинить;відчиняє||res|Холодно|The window is still open: the result counts.
past|Тарас ___ свій телефон у таксі.|Taras left his phone in the taxi.|забувати / забути||pf|забув;забував;забуде;забула||res|у таксі|
past|Вони ___ будинок за рік.|They built the house in a year.|будувати / побудувати||pf|побудували;будували;побудують;будуть будувати||res|за рік|за + a length = the time it took to reach the result.
past|Олена ___ мені свою адресу, тож я знайшов будинок.|Olena gave me her address, so I found the house.|давати / дати||pf|дала;давала;дав;дасть||res|тож я знайшов|
past|Сьогодні Петро ___ о шостій.|Today Petro got up at six.|вставати / встати||pf|встав;вставав;встала;встане||res|Сьогодні|
past|Учора Марія ___ цілий вечір.|Yesterday Mariia was reading all evening.|читати / прочитати||ipf|читала;прочитала;читав;читатиме||proc|цілий вечір|
past|Ми ___ дві години, але автобус так і не приїхав.|We waited for two hours, but the bus never came.|чекати / почекати||ipf|чекали;почекали;чекаємо;чекатимемо||proc|дві години|
past|Андрій довго ___ подарунок для мами.|Andrii spent a long time choosing a present for Mum.|вибирати / вибрати||ipf|вибирав;вибрав;вибирала;вибере||proc|довго|
past|Вони ___ про це весь вечір.|They talked about it all evening.|говорити / поговорити||ipf|говорили;поговорили;говорив;говоритимуть||proc|весь вечір|
past|Оксана в дитинстві часто ___ бабусю в селі.|As a child Oksana often visited her granny in the village.|відвідувати / відвідати||ipf|відвідувала;відвідала;відвідував;відвідає||rep|часто|
past|Щоранку Іван ___ каву.|Every morning Ivan made coffee.|варити / зварити||ipf|варив;зварив;варила;зварить||rep|Щоранку|
past|Влітку ми щодня ___ в морі.|In summer we swam in the sea every day.|плавати / поплавати||ipf|плавали;поплавали;плаваємо;пливли||rep|щодня|
past|Вона завжди ___ домашнє завдання вчасно.|She always did her homework on time.|робити / зробити||ipf|робила;зробила;робив;зробить||rep|завжди|
past|Раніше Петро ___ рано, а тепер спить до обіду.|Petro used to get up early, but now he sleeps till noon.|вставати / встати||ipf|вставав;встав;вставала;встане||rep|Раніше|
past|Вона ___ іспит тричі і нарешті склала.|She took the exam three times and finally passed.|складати / скласти||ipf|складала;склала;складав;складатиме||rep|тричі|складати іспит = to take an exam, скласти = to pass it.
past|Петро ___ додому, роздягнувся і сів вечеряти.|Petro came home, took off his coat and sat down to dinner.|приходити / прийти||pf|прийшов;приходив;прийшла;прийде||seq|роздягнувся і сів|
past|Мама ___ двері, увімкнула світло і побачила кота.|Mum opened the door, switched on the light and saw the cat.|відчиняти / відчинити||pf|відчинила;відчиняла;відчинив;відчинить||seq|увімкнула світло|
past|Поки Оля ___ посуд, Тарас дивився телевізор.|While Olia was washing up, Taras was watching TV.|мити / помити||ipf|мила;помила;мив;миє||simult|Поки|
past|Поки ми ___, хтось подзвонив у двері.|While we were having dinner, someone rang the doorbell.|вечеряти / повечеряти||ipf|вечеряли;повечеряли;вечеряємо;вечерятимемо||simult|Поки|
past|Ти колись ___ «Кобзар» Шевченка?|Have you ever read Shevchenko’s “Kobzar”?|читати / прочитати||ipf|читав;прочитав;читатимеш;прочитаєш||fact|колись|
past|Ви колись ___ у Карпатах?|Have you ever been on holiday in the Carpathians?|відпочивати / відпочити||ipf|відпочивали;відпочили;відпочиваєте;відпочинете||fact|колись|
past|Ти колись ___ вареники з вишнями?|Have you ever tried varenyky with cherries?|куштувати / скуштувати||ipf|куштував;скуштував;куштуєш;скуштуєш||fact|колись|
past|Ви колись ___ цей фільм?|Have you ever seen this film?|дивитися / подивитися||ipf|дивилися;подивилися;дивитеся;подивитеся||fact|колись|
fut|Я ___ листа і відразу тобі подзвоню.|I’ll write the letter and call you straight away.|писати / написати||pf|напишу;буду писати;пишу;написав||res|відразу тобі подзвоню|
fut|Наступного тижня ми ___ щодня.|Next week we’ll train every day.|тренуватися / потренуватися||ipf|будемо тренуватися;потренуємося;тренувалися;тренуємося||rep|щодня|
fut|Я ___ тебе весь вечір.|I’ll be waiting for you all evening.|чекати / почекати||ipf|чекатиму;почекаю;чекав;чекаю||proc|весь вечір|
fut|Коли ти ___ роботу, ми підемо гуляти.|When you’ve finished work, we’ll go for a walk.|закінчувати / закінчити||pf|закінчиш;будеш закінчувати;закінчуєш;закінчив||res|ми підемо|
fut|Не хвилюйся, я ___ це за п’ять хвилин.|Don’t worry, I’ll fix it in five minutes.|лагодити / полагодити||pf|полагоджу;буду лагодити;лагоджу;полагодив||res|за п’ять хвилин|
fut|Цього літа ми ___ в Одесі цілий місяць.|This summer we’ll spend a whole month on holiday in Odesa.|відпочивати / відпочити||ipf|відпочиватимемо;відпочинемо;відпочиваємо;відпочивали||proc|цілий місяць|
fut|Я тобі ___, як тільки приїду.|I’ll write to you as soon as I arrive.|писати / написати||pf|напишу;писатиму;пишу;написав||res|як тільки приїду|
fut|Він ___ англійську, поки не почне вільно говорити.|He’ll keep studying English until he speaks fluently.|вчити / вивчити||ipf|вчитиме;вивчить;вчить;вчив||proc|поки не почне|
fut|Відтепер я ___ тобі кожного вечора.|From now on I’ll write to you every evening.|писати / написати||ipf|писатиму;напишу;пишу;писав||rep|кожного вечора|
inf|Діти почали ___ пісню.|The children began to sing a song.|співати / заспівати||ipf|співати;заспівати;співали;співають||start|почали|
inf|Я вже закінчив ___ статтю.|I’ve finished writing the article.|писати / написати||ipf|писати;написати;пишу;написав||start|закінчив|
inf|Він перестав ___ два роки тому.|He stopped smoking two years ago.|палити / запалити||ipf|палити;запалити;палив;палить||start|перестав|
inf|Ми продовжуємо ___ українську.|We’re carrying on studying Ukrainian.|вивчати / вивчити||ipf|вивчати;вивчити;вивчаємо;вивчили||start|продовжуємо|
inf|Я люблю ___ книжки ввечері.|I love reading books in the evening.|читати / прочитати||ipf|читати;прочитати;читаю;прочитав||like|люблю|
inf|Мені треба ___ квитки сьогодні.|I need to buy the tickets today.|купувати / купити||pf|купити;купувати;купив;куплю||once|Мені треба|
inf|Можна ___ вікно? Тут душно.|May I open the window? It’s stuffy in here.|відчиняти / відчинити||pf|відчинити;відчиняти;відчинив;відчиняю||once|Можна|
inf|Я хочу ___ тобі одну таємницю.|I want to tell you a secret.|розповідати / розповісти||pf|розповісти;розповідати;розповім;розповідав||once|одну таємницю|
inf|Можна ___ вашу ручку на хвилинку?|Could I borrow your pen for a minute?|позичати / позичити||pf|позичити;позичати;позичу;позичав||once|на хвилинку|
inf|Не треба ___ вікно, вже холодно.|There’s no need to open the window, it’s cold already.|відчиняти / відчинити||ipf|відчиняти;відчинити;відчинив;відчиню||neg_inf|Не треба|
inf|У музеї не можна ___.|You’re not allowed to take photos in the museum.|фотографувати / сфотографувати||ipf|фотографувати;сфотографувати;фотографую;сфотографував||neg_inf|не можна|
inf|Не треба мені ___, я сам знаю.|You don’t need to tell me, I know myself.|казати / сказати||ipf|казати;сказати;кажу;сказав||neg_inf|Не треба|
inf|Не варто ___ йому про це.|It isn’t worth telling him about it.|розповідати / розповісти||ipf|розповідати;розповісти;розповідаю;розповів||neg_inf|Не варто|
inf|Я не встиг ___ на поїзд.|I didn’t manage to catch the train.|сідати / сісти||pf|сісти;сідати;сів;сяду||succeed|встиг|
inf|Не забудь ___ хліба.|Don’t forget to buy some bread.|купувати / купити||pf|купити;купувати;купив;куплю||succeed|Не забудь|
inf|Йому вдалося ___ іспит.|He managed to pass the exam.|складати / скласти||pf|скласти;складати;склав;складе||succeed|вдалося|
inf|Я забув ___ двері на ключ.|I forgot to lock the door.|зачиняти / зачинити||pf|зачинити;зачиняти;зачинив;зачиню||succeed|забув|
imp|Заходьте, будь ласка, ___!|Come in, please, sit down!|сідати / сісти||ipf|сідайте;сядьте;сідаєте;сядете||imp_inv|Заходьте|
imp|Проходьте до столу, ___!|Come to the table and help yourselves!|пригощатися / пригоститися||ipf|пригощайтеся;пригостіться;пригощаєтеся;пригоститеся||imp_inv|Проходьте|
imp|___, будь ласка, вікно.|Please close the window.|зачиняти / зачинити||pf|Зачиніть;Зачиняйте;Зачините;Зачиняєте||imp_req|вікно|
imp|___ мені, будь ласка, свою адресу.|Please send me your address.|надсилати / надіслати||pf|Надішліть;Надсилайте;Надішлете;Надсилаєте||imp_req|свою адресу|
imp|Не ___ вікно, у мене застуда.|Don’t open the window, I have a cold.|відчиняти / відчинити||ipf|відчиняй;відчини;відчиняєш;відчиниш||imp_neg|у мене застуда|
imp|Не ___ цю воду, вона брудна.|Don’t drink this water, it’s dirty.|пити / випити||ipf|пийте;випийте;п’єте;вип’єте||imp_neg|вона брудна|
imp|Не ___ ключі вдома!|Don’t forget your keys!|забувати / забути||pf|забудь;забувай;забудеш;забуваєш||imp_warn|ключі|
imp|Обережно, не ___! Тут слизько.|Careful, don’t fall! It’s slippery here.|падати / впасти||pf|впади;падай;впадеш;падаєш||imp_warn|Обережно|
`
});
