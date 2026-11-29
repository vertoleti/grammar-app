/* Складніша граматика: the conditional, дієприслівники, -но / -то and the passive, verb government, reported speech.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-adv', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    cond: 'Умовний спосіб · якби я мав, я б купив',
    part: 'Дієприслівники · читаючи, прочитавши',
    pass: '-но, -то і пасив · роботу зроблено, робота зроблена',
    gov: 'Керування · дякувати кому, сміятися з кого, хворіти на що',
    speech: 'Непряма мова · сказав, що працює'
  },
  levels: { cond: 'B1', part: 'B2', pass: 'B2', gov: 'B2', speech: 'B1' },
  subs: {
    cond: [['unreal', 'якби …, я б …', 'cond'], ['real', 'якщо + future', 'real']],
    pass: [['no', 'Роботу зроблено', 'no_to'], ['prt', 'Робота зроблена, будується', 'prt pass_sya']],
    speech: [['tense', 'Keep the tense', 'rep_tense'], ['req', 'Requests: щоб + past', 'rep_shchob']]
  },
  opts: {
    cond: { name: 'Умовний · would', use: 'past tense + б / би: я купив би, вона пішла б; after якби the plain past' },
    fut: { name: 'Майбутній · will', use: 'a real condition with якщо: the main clause is in the future' },
    ipf_dp: { name: '-учи, -ячи · while doing', use: 'an action at the same time as the main verb: читаючи, сидячи' },
    pf_dp: { name: '-вши, -ши · having done', use: 'an action finished before the main verb: прочитавши, повернувшись' },
    no_to: { name: '-но, -то · it has been done', use: 'impersonal, with the object in the accusative: роботу зроблено' },
    prt: { name: 'Дієприкметник · it is done', use: 'an adjective agreeing with the subject: робота зроблена' },
    sya: { name: '-ся · it is being done', use: 'an ongoing process: будується, обговорюється' },
    G: { name: 'Родовий · Genitive', use: 'сміятися з кого, навчати чого' },
    D: { name: 'Давальний · Dative', use: 'дякувати, допомагати, заважати кому; вдячний кому' },
    A: { name: 'Знахідний · Accusative', use: 'хворіти на що, опанувати що, вийти заміж за кого, голосувати за' },
    I: { name: 'Орудний · Instrumental', use: 'вибачатися перед ким, сумувати за ким, пишатися, оволодіти чим, одружитися з ким, згідно з чим' },
    tpres: { name: 'Теперішній · present', use: 'the original words were in the present' },
    tpast: { name: 'Минулий · past', use: 'the original words were in the past' },
    tfut: { name: 'Майбутній · future', use: 'the original words were in the future' },
    shchob: { name: 'щоб + минулий · request', use: 'a reported request or order' }
  },
  rules: {
    cond: ['Conditional: past + б / би', 'The past tense + б (after a vowel) or би (after a consonant): я пішов би, вона пішла б. For wishes, polite requests and unreal conditions: Якби я мав гроші, я купив би машину. After якби the verb takes no extra б: якби ти прийшов.', 'Я б хотів чаю, будь ласка.'],
    real: ['Real conditions: якщо + future', 'With якщо the condition can really happen: Якщо я матиму гроші, я куплю машину. The main clause is in the future (or the imperative), with no б.', 'Якщо ти прийдеш, ми повечеряємо разом.'],
    dp_ipf: ['-учи, -ючи, -ачи, -ячи: while doing', 'The imperfective дієприслівник comes from the вони-form of the present: ідуть → ідучи, готують → готуючи, сидять → сидячи, кричать → кричачи. Same subject, same time as the main verb.', 'Ідучи вулицею, я зустрів друга.'],
    dp_pf: ['-вши, -ши: having done', 'The perfective дієприслівник comes from the past tense: прочитав → прочитавши, склав → склавши; with -ся: повернувшись. Same subject, finished before the main verb.', 'Прочитавши книжку, він заснув.'],
    no_to: ['-но, -то: it has been done', 'Ukrainian often uses impersonal forms in -но / -то with the object in the accusative and no agent: Роботу зроблено. Цю церкву збудовано в XVII столітті. Книжку перекладено.', 'Роботу вже зроблено.'],
    prt: ['Participle: it is done', 'The passive participle (-ний, -тий) is an adjective agreeing with the subject in the nominative: Робота зроблена. Ця церква збудована. Виставка відкрита.', 'Ця книжка перекладена українською.'],
    pass_sya: ['-ся: it is being done', 'For a process still going on, use an imperfective verb with -ся: У місті будується нова лінія метро.', 'Зараз у місті будується нова лінія метро.'],
    gov: ['Verbs and their cases', 'Some verbs take a case English speakers don’t expect: дякувати, допомагати, заважати кому (D); сміятися з кого, навчати кого чого (G); хворіти на що, опанувати що, вийти заміж за кого (A); вибачатися перед ким, сумувати за ким, пишатися ким, оволодіти чим, одружитися з ким, згідно з чим (I).', 'Дякую вам за допомогу.'],
    rep_tense: ['Reported speech keeps the tense', 'Unlike English, Ukrainian keeps the tense of the original words: «Я працюю» → Він сказав, що працює (not працював). Only the person changes: «Я приїду» → Вона сказала, що приїде. Questions use чи.', 'Андрій сказав, що працює в банку.'],
    rep_shchob: ['Reported requests: щоб + past', 'A reported request or order uses щоб + the past tense: «Купи хліба!» → Мама сказала, щоб я купив хліба.', 'Тато попросив, щоб я зачинив вікно.']
  },
  data: `
cond|Якби я мав гроші, я ___ машину.|If I had the money, I’d buy a car.|купити|cond;fut|cond|купив би;куплю;купити б;купую||cond|Якби|
cond|Я ___ з тобою, але не можу.|I’d go with you, but I can’t.|піти|cond;fut|cond|пішов би;піду;пішов;йду||cond|але не можу|
cond|Я ___ чаю, будь ласка.|I’d like some tea, please.|хотіти|cond;fut|cond|хотів би;хочу б;захочу;хотіти б||cond|будь ласка|
cond|Чи не ___ ви мені допомогти?|Could you help me?|могти|cond;fut|cond|могли б;можете б;зможете б;могти б||cond|Чи не|
cond|Якби не дощ, ми ___ на пляж.|If it weren’t for the rain, we’d go to the beach.|піти|cond;fut|cond|пішли б;підемо;пішли;йдемо||cond|Якби не дощ|
cond|На твоєму місці я ___ з ним.|If I were you, I’d talk to him.|поговорити|cond;fut|cond|поговорив би;поговорю;поговорив;говорю||cond|На твоєму місці|
cond|Було б добре, якби ти ___ раніше.|It would be good if you came earlier.|прийти|cond;fut|cond|прийшов;прийдеш;приходиш;прийти||cond|якби|After якби just the past tense: б is already in якби.
cond|Я б на твоєму місці не ___ цього.|I wouldn’t do that if I were you.|робити|cond;fut|cond|робив;роблю;зроблю;робити||cond|Я б|б is already there: just the past tense.
cond|Якщо я матиму гроші, я ___ машину.|If I have the money, I’ll buy a car.|купити|cond;fut|fut|куплю;купив би;купив;купити||real|Якщо|
cond|Якщо ти прийдеш, ми ___ разом.|If you come, we’ll have dinner together.|повечеряти|cond;fut|fut|повечеряємо;повечеряли б;повечеряли;вечеряти||real|Якщо|
cond|Якщо завтра буде сонячно, ми ___ на пляж.|If it’s sunny tomorrow, we’ll go to the beach.|піти|cond;fut|fut|підемо;пішли б;пішли;йшли б||real|Якщо завтра|
cond|Якщо ти не поквапишся, ти ___ на поїзд.|If you don’t hurry, you’ll miss the train.|запізнитися|cond;fut|fut|запізнишся;запізнився б;запізнився;запізнюєшся||real|Якщо ти не|
part|___ книжку, він заснув.|Having read the book, he fell asleep.|прочитати|ipf_dp;pf_dp|pf_dp|Прочитавши;Читаючи;Прочитаючи;Прочитав||dp_pf|він заснув|
part|___ додому, я одразу ліг спати.|Having got home, I went straight to bed.|повернутися|ipf_dp;pf_dp|pf_dp|Повернувшись;Повертаючись;Повернувши;Повернувся||dp_pf|одразу ліг|
part|___ іспит, студенти пішли святкувати.|Having passed the exam, the students went off to celebrate.|скласти|ipf_dp;pf_dp|pf_dp|Склавши;Складаючи;Склали;Складений||dp_pf|пішли святкувати|
part|Не ___ ні слова, він вийшов.|Without saying a word, he left.|сказати|ipf_dp;pf_dp|pf_dp|сказавши;кажучи;сказаючи;сказав||dp_pf|він вийшов|
part|___ листа, вона заплакала.|When she got the letter, she burst into tears.|отримати|ipf_dp;pf_dp|pf_dp|Отримавши;Отримуючи;Отримала;Отриманий||dp_pf|заплакала|
part|___ двері, вона вимкнула світло.|After closing the door, she switched off the light.|зачинити|ipf_dp;pf_dp|pf_dp|Зачинивши;Зачиняючи;Зачинила;Зачинений||dp_pf|вимкнула світло|
part|___ вулицею, я зустрів друга.|Walking down the street, I met a friend.|іти|ipf_dp;pf_dp|ipf_dp|Ідучи;Йшовши;Ідучий;Ішов||dp_ipf|я зустрів|
part|Вона слухала музику, ___ вечерю.|She listened to music while cooking dinner.|готувати|ipf_dp;pf_dp|ipf_dp|готуючи;приготувавши;готуючий;готувала||dp_ipf|слухала музику|
part|Він говорив, не ___ на мене.|He spoke without looking at me.|дивитися|ipf_dp;pf_dp|ipf_dp|дивлячись;подивившись;дивлячи;дивився||dp_ipf|говорив|
part|___ у Києві, я часто гуляю Хрещатиком.|Living in Kyiv, I often walk along Khreshchatyk.|жити|ipf_dp;pf_dp|ipf_dp|Живучи;Поживши;Живучий;Жив||dp_ipf|часто гуляю|
part|Діти бігали подвір’ям, ___ і сміючись.|The children ran around the yard, shouting and laughing.|кричати|ipf_dp;pf_dp|ipf_dp|кричачи;закричавши;кричучи;кричали||dp_ipf|сміючись|
part|___ на дивані, він дивився телевізор.|Sitting on the sofa, he watched TV.|сидіти|ipf_dp;pf_dp|ipf_dp|Сидячи;Сівши;Сидючи;Сидів||dp_ipf|дивився|
pass|Роботу вже ___.|The work has already been done.|зробити|no_to;prt;sya|no_to|зроблено;зроблена;зробилася;зроблену||no_to|Роботу|
pass|Цю церкву ___ у сімнадцятому столітті.|This church was built in the seventeenth century.|збудувати|no_to;prt;sya|no_to|збудовано;збудована;збудувалася;збудовану||no_to|Цю церкву|
pass|Записку ___ олівцем.|The note was written in pencil.|написати|no_to;prt;sya|no_to|написано;написана;написалася;написану||no_to|Записку|
pass|Книжку ___ українською минулого року.|The book was translated into Ukrainian last year.|перекласти|no_to;prt;sya|no_to|перекладено;перекладена;переклалася;перекладену||no_to|Книжку|
pass|Виставку ___ вчора.|The exhibition was opened yesterday.|відкрити|no_to;prt;sya|no_to|відкрито;відкрита;відкрилася;відкриту||no_to|Виставку|
pass|Робота вже ___.|The work is already done.|зробити|no_to;prt;sya|prt|зроблена;зроблено;зроблену;зроблений||prt|Робота|
pass|Ця церква ___ у сімнадцятому столітті.|This church was built in the seventeenth century.|збудувати|no_to;prt;sya|prt|збудована;збудовано;збудовану;збудований||prt|Ця церква|
pass|Записка ___ олівцем.|The note is written in pencil.|написати|no_to;prt;sya|prt|написана;написано;написану;написаний||prt|Записка|
pass|Ця книжка ___ українською.|This book has been translated into Ukrainian.|перекласти|no_to;prt;sya|prt|перекладена;перекладено;перекладену;перекладений||prt|Ця книжка|
pass|Виставка ___ до кінця місяця.|The exhibition is open until the end of the month.|відкрити|no_to;prt;sya|prt|відкрита;відкрито;відкриту;відкритий||prt|Виставка|
pass|Зараз у місті ___ нова лінія метро.|A new metro line is being built in the city now.|будувати|no_to;prt;sya|sya|будується;збудовано;збудована;будована||pass_sya|Зараз|
pass|Зараз на зборах ___ це питання.|This question is being discussed at the meeting right now.|обговорювати|no_to;prt;sya|sya|обговорюється;обговорено;обговорене;обговорюване||pass_sya|Зараз на зборах|
gov|Дякую ___ за допомогу.|Thank you for your help.|ви|G;D;A;I|D|вам;вас;вами;ви||gov|Дякую|
gov|Не заважай ___, я працюю.|Don’t disturb me, I’m working.|я|G;D;A;I|D|мені;мене;мною;я||gov|Не заважай|
gov|Я дуже вдячний ___.|I’m very grateful to you.|ти|G;D;A;I|D|тобі;тебе;тобою;ти||gov|вдячний|
gov|Він завжди допомагає ___.|He always helps his parents.|батьки|G;D;A;I|D|батькам;батьків;батьками;батьки||gov|допомагає|
gov|Не смійся з ___!|Don’t laugh at me!|я|G;D;A;I|G|мене;мені;мною;я||gov|смійся з|
gov|Він навчає дітей ___.|He teaches children music.|музика|G;D;A;I|G|музики;музиці;музику;музикою||gov|навчає дітей|навчати кого чого: the subject in the genitive.
gov|Він часто хворіє на ___.|He often gets the flu.|грип|G;D;A;I|A|грип;грипу;грипом;грипі||gov|хворіє на|
gov|Він швидко опанував ___.|He quickly got to grips with the language.|мова|G;D;A;I|A|мову;мови;мовою;мові||gov|опанував|
gov|Вона вийшла заміж за ___.|She married Ivan.|Іван|G;D;A;I|A|Івана;Іваном;Іванові;Іван||gov|заміж за|
gov|Я голосуватиму за ___.|I’ll vote for this proposal.|ця пропозиція|G;D;A;I|A|цю пропозицію;цією пропозицією;цій пропозиції;ця пропозиція||gov|голосуватиму за|
gov|Я хочу вибачитися перед ___.|I want to apologise to you.|ти|G;D;A;I|I|тобою;тебе;тобі;ти||gov|вибачитися перед|
gov|Згідно з ___ поїзд прибуває о восьмій.|According to the timetable, the train arrives at eight.|розклад|G;D;A;I|I|розкладом;розкладу;розклад;розкладі||gov|Згідно з|
gov|Він дуже сумує за ___.|He misses home a lot.|дім|G;D;A;I|I|домом;дому;дім;домі||gov|сумує за|
gov|Ми дуже пишаємося ___.|We’re very proud of our son.|наш син|G;D;A;I|I|нашим сином;нашого сина;нашому синові;наш син||gov|пишаємося|
gov|Він швидко оволодів ___.|He quickly mastered the language.|мова|G;D;A;I|I|мовою;мову;мови;мові||gov|оволодів|
gov|Андрій одружився з ___.|Andrii married Olena.|Олена|G;D;A;I|I|Оленою;Олену;Олені;Олени||gov|одружився з|
speech|«Я працюю в банку», — сказав Андрій. → Андрій сказав, що ___ в банку.|“I work at a bank,” said Andrii. → Andrii said he worked at a bank.|працювати|tpres;tpast;tfut;shchob|tpres|працює;працював;працюватиме;працюю||rep_tense|«Я працюю в банку»|
speech|«Ми живемо в Харкові», — сказали вони. → Вони сказали, що ___ в Харкові.|“We live in Kharkiv,” they said. → They said they lived in Kharkiv.|жити|tpres;tpast;tfut;shchob|tpres|живуть;жили;житимуть;живемо||rep_tense|«Ми живемо в Харкові»|
speech|«Я не знаю відповіді», — сказала учениця. → Учениця сказала, що не ___ відповіді.|“I don’t know the answer,” said the pupil. → The pupil said she didn’t know the answer.|знати|tpres;tpast;tfut;shchob|tpres|знає;знала;знатиме;знаю||rep_tense|«Я не знаю відповіді»|
speech|«Я вже поїв», — сказав син. → Син сказав, що вже ___.|“I’ve already eaten,” said my son. → My son said he had already eaten.|поїсти|tpres;tpast;tfut;shchob|tpast|поїв;їсть;поїсть;поїв би||rep_tense|«Я вже поїв»|
speech|«Ти втомився?» — спитала мама. → Мама спитала, чи я ___.|“Are you tired?” Mum asked. → Mum asked if I was tired.|втомитися|tpres;tpast;tfut;shchob|tpast|втомився;втомлююся;втомлюся;втомився б||rep_tense|«Ти втомився?»|
speech|«Я загубив ключі», — сказав сусід. → Сусід сказав, що ___ ключі.|“I’ve lost my keys,” said the neighbour. → The neighbour said he had lost his keys.|загубити|tpres;tpast;tfut;shchob|tpast|загубив;губить;загубить;загублю||rep_tense|«Я загубив ключі»|
speech|«Я приїду завтра», — сказала Олена. → Олена сказала, що ___ завтра.|“I’ll come tomorrow,” said Olena. → Olena said she would come the next day.|приїхати|tpres;tpast;tfut;shchob|tfut|приїде;приїхала б;приїжджала;приїду||rep_tense|«Я приїду завтра»|
speech|«Я зателефоную ввечері», — пообіцяв Тарас. → Тарас пообіцяв, що ___ ввечері.|“I’ll call in the evening,” Taras promised. → Taras promised he would call in the evening.|зателефонувати|tpres;tpast;tfut;shchob|tfut|зателефонує;зателефонував;телефонує;зателефоную||rep_tense|«Я зателефоную ввечері»|
speech|«Ти будеш удома?» — спитав друг. → Друг спитав, чи я ___ вдома.|“Will you be at home?” my friend asked. → My friend asked if I would be at home.|бути|tpres;tpast;tfut;shchob|tfut|буду;був;є;будеш||rep_tense|«Ти будеш удома?»|
speech|«Купи хліба!» — сказала мама. → Мама сказала, щоб я ___ хліба.|“Buy some bread!” said Mum. → Mum told me to buy some bread.|купити|tpres;tpast;tfut;shchob|shchob|купив;куплю;купи;купити||rep_shchob|щоб я|
speech|«Зачини вікно», — попросив тато. → Тато попросив, щоб я ___ вікно.|“Close the window,” Dad asked. → Dad asked me to close the window.|зачинити|tpres;tpast;tfut;shchob|shchob|зачинив;зачиню;зачини;зачинити||rep_shchob|щоб я|
speech|«Не запізнюйся!» — сказав учитель. → Учитель сказав, щоб я не ___.|“Don’t be late!” said the teacher. → The teacher told me not to be late.|запізнюватися|tpres;tpast;tfut;shchob|shchob|запізнювався;запізнюйся;запізнююся;запізнюватися||rep_shchob|щоб я не|
speech|«Подзвони мені», — попросила Оля. → Оля попросила, щоб я ___ їй.|“Call me,” Olia asked. → Olia asked me to call her.|подзвонити|tpres;tpast;tfut;shchob|shchob|подзвонив;подзвоню;подзвони;подзвонити||rep_shchob|щоб я|
`
});
