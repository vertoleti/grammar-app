/* Дієслова: present tense (I and II conjugation, дати, їсти, -вісти), past, future, -ся verbs and the imperative.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-verbs', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Verb forms right',
  kinds: [],
  topics: {
    pres: 'Теперішній час · читаю, говорю, їм',
    past: 'Минулий час · читав, читала, ніс, могла',
    fut: 'Майбутній час · буду читати, прочитаю',
    refl: 'Дієслова на -ся · вчу or вчуся',
    imp: 'Наказовий спосіб · читай, пишіть, ходімо'
  },
  levels: { pres: 'A1', past: 'A1', fut: 'A2', refl: 'A2', imp: 'A2' },
  subs: {
    pres: [['e1', 'I дієвідміна: читаю, пишеш', 'e1'], ['e2', 'II дієвідміна: говорю, ходжу', 'e2'], ['irr', 'дати, їсти, -вісти', 'irr']],
    past: [['reg', 'читав, читала, читали', 'past'], ['cons', 'ніс, міг, ліг, пішов', 'past_irr']],
    fut: [['ipf', 'буду робити, робитиму', 'fut_ipf'], ['pf', 'зроблю, прочитаю', 'fut_pf']],
    imp: [['ty', 'ти: читай, пиши', 'imp_ty'], ['vy', 'ви: читайте, пишіть', 'imp_vy'], ['mo', 'let’s: ходімо, читаймо', 'imp_mo']]
  },
  opts: {
    e1: { name: 'I дієвідміна · -еш, -уть', use: 'ти-form in -еш / -єш, вони-form in -уть / -ють: читаю, читаєш, читають; пишу, пишеш, пишуть; also хочу, можу' },
    e2: { name: 'II дієвідміна · -иш, -ать', use: 'ти-form in -иш / -їш, вони-form in -ать / -ять: говорю, говориш, говорять; люблю, любиш; ходжу, ходиш' },
    irr: { name: 'Irregular · дам, їм, відповім', use: 'дати, їсти and the verbs in -вісти have their own endings: дам, даси, дасть, дадуть; їм, їси, їсть, їдять' },
    m: { name: 'він · -в', use: 'a masculine subject, or я / ти when the speaker or listener is a man: читав, ніс, міг' },
    f: { name: 'вона · -ла', use: 'a feminine subject, or я / ти when the speaker or listener is a woman: читала, несла' },
    n: { name: 'воно · -ло', use: 'a neuter subject: сонце світило, таксі приїхало' },
    pl: { name: 'вони · -ли', use: 'a plural subject, and ми, ви: читали, несли' },
    ipf: { name: 'Недоконаний · буду робити', use: 'a process, a habit or repetition in the future: буду працювати = працюватиму' },
    pf: { name: 'Доконаний · зроблю', use: 'one action with a result in the future: the perfective verb conjugated like a present: зроблю, напишу' },
    sya: { name: 'З -ся · вчуся', use: 'no direct object: the action stays with the subject or is shared (вчуся, відкривається, зустрічаються)' },
    nosya: { name: 'Без -ся · вчу', use: 'the verb has a direct object in the accusative: вчу слова, відкриваю вікно' },
    ty: { name: 'ти · читай', use: 'one person you call ти: читай, пиши, сядь' },
    vy: { name: 'ви · читайте', use: 'several people, or one person you call ви: читайте, пишіть, сядьте' },
    mo: { name: 'ми · читаймо', use: 'let’s: читаймо, ходімо, пишімо' }
  },
  rules: {
    e1: ['I дієвідміна', 'Verbs whose ти-form ends in -еш / -єш: читати → читаю, читаєш, читає, читаємо, читаєте, читають; писати → пишу, пишеш, пише, пишемо, пишете, пишуть. Verbs in -увати / -ювати swap it for -у- / -ю-: працювати → працюю. хотіти (хочу, хочеш) and могти (можу, можеш) belong here too.', 'Я читаю, а ти пишеш.'],
    e2: ['II дієвідміна', 'Verbs whose ти-form ends in -иш / -їш: говорити → говорю, говориш, говорить, говоримо, говорите, говорять. In the я-form only, б, п, в, м, ф add л (люблю, сплю) and д → дж, т → ч, с → ш, з → ж, ст → щ (ходжу, плачу, прошу, вожу). Both вони-forms end in -ать / -ять (люблять, ходять).', 'Я люблю каву, а ти любиш чай.'],
    irr: ['дати, їсти, -вісти', 'дати: дам, даси, дасть, дамо, дасте, дадуть. їсти: їм, їси, їсть, їмо, їсте, їдять. відповісти, розповісти: -вім, -віси, -вість, -вімо, -вісте, -відять. дати and the -вісти verbs are perfective, so these forms mean the future.', 'Що ти їси? Я їм борщ.'],
    past: ['Past tense: -в, -ла, -ло, -ли', 'The past tense shows gender and number, not person: drop -ти and add -в (він), -ла (вона), -ло (воно), -ли (вони, ми, ви). я and ти take the gender of the person: ти читала? (to a woman).', 'Вчора Олена читала, а Андрій писав.'],
    past_irr: ['Past: ніс, міг, ліг, пішов', 'When the stem ends in a consonant (нести, могти, лягти, пекти, везти) the masculine has no -в: ніс, міг, ліг, пік, віз, and the о / е in it turns into і; the other forms keep the stem: несла, могла, лягла, пекла. іти: йшов, йшла, йшли; піти: пішов, пішла.', 'Він не міг прийти, а вона могла.'],
    fut_ipf: ['Future of imperfective verbs', 'буду, будеш, буде, будемо, будете, будуть + the imperfective infinitive, or the infinitive + -му, -меш, -ме, -мемо, -мете, -муть: буду читати = читатиму. For a process, a habit or repetition.', 'Завтра я буду працювати весь день.'],
    fut_pf: ['Future of perfective verbs', 'A perfective verb conjugated like the present has a future meaning: прочитаю, напишу, зроблю. Never буду + a perfective infinitive (not *буду зробити).', 'Я зроблю це завтра.'],
    refl: ['-ся: no direct object', '-ся is added after the ending: вчуся, вчишся, вчиться, вчимося, вчитеся, вчаться (in speech often -сь after a vowel: вчусь). A verb with -ся takes no object in the accusative: я вчуся, but я вчу слова; магазин відкривається, but я відкриваю магазин.', 'Магазин відкривається о дев’ятій.'],
    imp_ty: ['Imperative: ти', 'Built from the вони-form: читають → читай, пишуть → пиши, сидять → сиди, допоможуть → допоможи. After a vowel: -й (читай, стій); after a consonant and with stress on the ending: -и (пиши, неси); otherwise often -ь (сядь, стань, будь).', 'Читай уголос, будь ласка.'],
    imp_vy: ['Imperative: ви', 'Add -те to the ти-form: читай → читайте, сядь → сядьте; -и becomes -іть: пиши → пишіть, скажи → скажіть. For several people, and to be polite to one.', 'Пане Петре, сідайте, будь ласка.'],
    imp_mo: ['Imperative: let’s', 'Add -мо to the ти-form: читай → читаймо, поїдь → поїдьмо; -и becomes -імо: ходи → ходімо, пиши → пишімо. Speech often uses давай(те) + the future instead: давайте подумаємо.', 'Ходімо в кіно!']
  },
  data: `
pres|Я ___ книжку щовечора.|I read a book every evening.|читати|e1;e2;irr|e1|читаю;читаєш;читає;читають||e1|Я|
pres|Ти ___ листа мамі?|Are you writing a letter to Mum?|писати|e1;e2;irr|e1|пишеш;пишу;пише;писаєш||e1|Ти|писати changes с → ш in every present form: пишу, пишеш, пишуть.
pres|Ми ___ у Києві.|We live in Kyiv.|жити|e1;e2;irr|e1|живемо;живете;живуть;живе||e1|Ми|
pres|Вони ___ на заводі.|They work at a factory.|працювати|e1;e2;irr|e1|працюють;працює;працюєте;працювають||e1|Вони|-ува- becomes -у-: працювати → працюю, працюють.
pres|Діти ___ пісню.|The children are singing a song.|співати|e1;e2;irr|e1|співають;співає;співаєте;співуть||e1|Діти|
pres|Я не ___, де він живе.|I don’t know where he lives.|знати|e1;e2;irr|e1|знаю;знаєш;знає;знають||e1|Я не|
pres|Ти ___ піти з нами?|Do you want to come with us?|хотіти|e1;e2;irr|e1|хочеш;хотиш;хоче;хочете||e1|Ти|хотіти belongs to the first conjugation: хочу, хочеш, хоче, хочуть.
pres|Він не ___ прийти сьогодні.|He can’t come today.|могти|e1;e2;irr|e1|може;можеш;можуть;можемо||e1|Він не|
pres|Ми ___ автобус уже пів години.|We’ve been waiting for the bus for half an hour.|чекати|e1;e2;irr|e1|чекаємо;чекаєте;чекають;чекає||e1|Ми|
pres|Я ___ каву без цукру.|I drink coffee without sugar.|пити|e1;e2;irr|e1|п’ю;п’єш;пию;п’є||e1|Я|The apostrophe stays in every form: п’ю, п’єш, п’ють.
pres|Вона ___ сукню в магазині.|She’s choosing a dress in the shop.|вибирати|e1;e2;irr|e1|вибирає;вибираєш;вибирають;вибирать||e1|Вона|
pres|Ви ___ українську мову?|Are you studying Ukrainian?|вивчати|e1;e2;irr|e1|вивчаєте;вивчаєш;вивчають;вивчаємо||e1|Ви|
pres|Вони ___ нову квартиру.|They’re looking for a new flat.|шукати|e1;e2;irr|e1|шукають;шукає;шукаєте;шукаємо||e1|Вони|
pres|Я ___ картину для бабусі.|I’m painting a picture for Granny.|малювати|e1;e2;irr|e1|малюю;малюєш;малює;малювую||e1|Я|
pres|Ви ___ українською?|Do you speak Ukrainian?|говорити|e1;e2;irr|e2|говорите;говорить;говорять;говориш||e2|Ви|
pres|Я дуже ___ каву.|I love coffee.|любити|e1;e2;irr|e2|люблю;любю;любиш;люблять||e2|Я дуже|б adds л in the я-form only: люблю, but любиш.
pres|Що ти ___ у вікні?|What can you see out of the window?|бачити|e1;e2;irr|e2|бачиш;бачу;бачить;бачите||e2|ти|
pres|Я щодня ___ на роботу пішки.|I walk to work every day.|ходити|e1;e2;irr|e2|ходжу;ходю;ходиш;ходить||e2|Я щодня|д → дж in the я-form only: ходжу, but ходиш.
pres|Діти вже ___.|The children are already asleep.|спати|e1;e2;irr|e2|сплять;спить;сплю;спите||e2|Діти|
pres|Я ___ за квитки.|I’m paying for the tickets.|платити|e1;e2;irr|e2|плачу;платю;платиш;платить||e2|Я|т → ч in the я-form: плачу, платиш.
pres|Він ___ біля вікна.|He’s sitting by the window.|сидіти|e1;e2;irr|e2|сидить;сидиш;сиджу;сидять||e2|Він|
pres|Ми ___ вас прийти раніше.|We ask you to come earlier.|просити|e1;e2;irr|e2|просимо;просите;прошу;просять||e2|Ми|
pres|Що ви ___ сьогодні ввечері?|What are you doing this evening?|робити|e1;e2;irr|e2|робите;робиш;роблю;роблять||e2|ви|
pres|Я завтра ___ до Львова.|I’m flying to Lviv tomorrow.|летіти|e1;e2;irr|e2|лечу;летю;летиш;летить||e2|Я завтра|т → ч in the я-form: лечу, летиш.
pres|Вони ___ на зупинці.|They’re standing at the bus stop.|стояти|e1;e2;irr|e2|стоять;стоїть;стою;стоїте||e2|Вони|
pres|Я ___ сина плавати.|I’m teaching my son to swim.|вчити|e1;e2;irr|e2|вчу;вчиш;вчить;вчать||e2|Я|
pres|Ти ___ дуже швидко!|You run very fast!|бігти|e1;e2;irr|e2|біжиш;біжить;біжу;біжите||e2|Ти|бігти is second conjugation: біжу, біжиш, біжать.
pres|Що ти ___ на сніданок?|What do you eat for breakfast?|їсти|e1;e2;irr|irr|їси;їш;їсиш;їсть||irr|ти|
pres|Ми ___ о сьомій вечора.|We eat at seven in the evening.|їсти|e1;e2;irr|irr|їмо;їдимо;їсимо;їдять||irr|Ми|
pres|Діти ___ морозиво.|The children are eating ice cream.|їсти|e1;e2;irr|irr|їдять;їсть;їдуть;їсять||irr|Діти|їдуть is from їхати (to ride): діти їдуть додому.
pres|Він завжди ___ борщ на обід.|He always has borshch for lunch.|їсти|e1;e2;irr|irr|їсть;їсе;їдить;їси||irr|Він завжди|
pres|Я ___ тобі книжку завтра.|I’ll give you the book tomorrow.|дати|e1;e2;irr|irr|дам;даси;дасть;дадуть||irr|Я|
pres|Вони ___ нам гроші в понеділок.|They’ll give us the money on Monday.|дати|e1;e2;irr|irr|дадуть;дасть;дамо;дате||irr|Вони|
pres|Ти ___ мені ручку?|Will you give me a pen?|дати|e1;e2;irr|irr|даси;дасиш;дасть;дам||irr|Ти|
pres|Хто ___ на це питання?|Who will answer this question?|відповісти|e1;e2;irr|irr|відповість;відповіде;відповідить;відповісте||irr|Хто|
pres|Я ___ вам про свою подорож.|I’ll tell you about my trip.|розповісти|e1;e2;irr|irr|розповім;розповіду;розповіси;розповість||irr|Я|
past|Вчора Олена ___ цілий день.|Yesterday Olena worked all day.|працювати|m;f;n;pl|f|працювала;працював;працювали;працювало||past|Олена|
past|Андрій ___ листа.|Andrii wrote a letter.|написати|m;f;n;pl|m|написав;написала;написали;написало||past|Андрій|
past|Ми довго ___ на автобус.|We waited a long time for the bus.|чекати|m;f;n;pl|pl|чекали;чекав;чекала;чекало||past|Ми|
past|Сонце ___ весь день.|The sun shone all day.|світити|m;f;n;pl|n|світило;світив;світила;світили||past|Сонце|
past|Мамо, ти вже ___?|Mum, have you had lunch yet?|обідати|m;f;n;pl|f|обідала;обідав;обідали;обідало||past|Мамо|ти takes the gender of the person you speak to: to a woman ти обідала.
past|Діти ___ у дворі.|The children were playing in the yard.|гратися|m;f;n;pl|pl|гралися;грався;гралася;гралося||past|Діти|
past|Таксі ___ вчасно.|The taxi arrived on time.|приїхати|m;f;n;pl|n|приїхало;приїхав;приїхала;приїхали||past|Таксі|таксі, кафе, метро are neuter: таксі приїхало.
past|Тату, ти ___ ключі?|Dad, did you take the keys?|взяти|m;f;n;pl|m|взяв;взяла;взяли;взяло||past|Тату|
past|Вона ___ мене на вокзалі.|She met me at the station.|зустріти|m;f;n;pl|f|зустріла;зустрів;зустріли;зустріло||past|Вона|
past|Мої батьки ___ в Одесі.|My parents lived in Odesa.|жити|m;f;n;pl|pl|жили;жив;жила;жило||past|батьки|
past|Він не ___ прийти.|He couldn’t come.|могти|m;f;n;pl|m|міг;могв;могла;могли||past_irr|Він не|
past|Вона ___ нам торт.|She brought us a cake.|принести|m;f;n;pl|f|принесла;приніс;принесли;принесло||past_irr|Вона|
past|Хлопець ___ важку сумку.|The boy was carrying a heavy bag.|нести|m;f;n;pl|m|ніс;несв;несла;несли||past_irr|Хлопець|
past|Дідусь рано ___ спати.|Grandad went to bed early.|лягти|m;f;n;pl|m|ліг;лягв;лягла;лягли||past_irr|Дідусь|
past|Мама ___ пиріг.|Mum baked a pie.|спекти|m;f;n;pl|f|спекла;спік;спекли;спекло||past_irr|Мама|
past|Студенти ___ додому о п’ятій.|The students went home at five.|піти|m;f;n;pl|pl|пішли;пішов;пішла;пішло||past_irr|Студенти|
past|Оксана ___ на роботу пішки.|Oksana was walking to work.|іти|m;f;n;pl|f|йшла;йшов;йшли;йшло||past_irr|Оксана|
past|Автобус ___ нас до центру.|The bus took us to the centre.|довезти|m;f;n;pl|m|довіз;довезв;довезла;довезли||past_irr|Автобус|
fut|Завтра я ___ весь день.|Tomorrow I’ll be working all day.|працювати / попрацювати|ipf;pf|ipf|буду працювати;буду попрацювати;працював;працюю||fut_ipf|весь день|
fut|Влітку ми ___ англійську щодня.|In summer we’ll study English every day.|вчити / вивчити|ipf;pf|ipf|будемо вчити;будемо вивчити;вчили;вчимо||fut_ipf|щодня|
fut|Що ти ___ на вихідних — відпочивати чи працювати?|What will you do at the weekend — rest or work?|робити / зробити|ipf;pf|ipf|будеш робити;будеш зробити;робив;робити||fut_ipf|відпочивати чи працювати|
fut|Наступного року вони ___ у Львові.|Next year they’ll live in Lviv.|жити|ipf;pf|ipf|житимуть;будуть прожити;живуть;жили||fut_ipf|Наступного року|житимуть = будуть жити.
fut|Я ___ тобі щовечора.|I’ll call you every evening.|дзвонити / подзвонити|ipf;pf|ipf|дзвонитиму;буду подзвонити;дзвоню;дзвонив||fut_ipf|щовечора|дзвонитиму = буду дзвонити.
fut|Ми ___ на тебе біля входу.|We’ll be waiting for you by the entrance.|чекати|ipf;pf|ipf|будемо чекати;будемо почекати;чекали;чекати||fut_ipf|біля входу|
fut|Діти ___ в парку до вечора.|The children will play in the park until evening.|гратися / погратися|ipf;pf|ipf|будуть гратися;будуть погратися;гралися;граються||fut_ipf|до вечора|
fut|Я ___ тобі завтра.|I’ll give you a ring tomorrow.|дзвонити / подзвонити|ipf;pf|pf|подзвоню;буду подзвонити;подзвонив;подзвонить||fut_pf|завтра|
fut|Вона ___ листа до вечора.|She’ll have written the letter by the evening.|писати / написати|ipf;pf|pf|напише;буде написати;написала;пише||fut_pf|до вечора|
fut|Коли ви ___ ремонт?|When will you finish the renovation?|закінчувати / закінчити|ipf;pf|pf|закінчите;будете закінчити;закінчили;закінчуєте||fut_pf|Коли ви|
fut|Я обов’язково ___ цю проблему.|I’ll definitely solve this problem.|вирішувати / вирішити|ipf;pf|pf|вирішу;буду вирішити;вирішив;вирішую||fut_pf|обов’язково|
fut|Ми ___ квитки сьогодні ввечері.|We’ll buy the tickets this evening.|купувати / купити|ipf;pf|pf|купимо;будемо купити;купили;купити||fut_pf|сьогодні ввечері|
fut|Він ___ тобі книжку в п’ятницю.|He’ll give you the book back on Friday.|повертати / повернути|ipf;pf|pf|поверне;буде повернути;повернув;повернути||fut_pf|в п’ятницю|
fut|Почекай, я зараз ___!|Wait, I’ll be right there!|приходити / прийти|ipf;pf|pf|прийду;буду прийти;прийшов;прийти||fut_pf|зараз|
refl|Я ___ в університеті.|I study at university.|вчити(ся)|sya;nosya|sya|вчуся;вчу;вчиться;вчишся||refl|в університеті|With no object, “to study somewhere” is вчитися.
refl|Я ___ нові слова.|I’m learning new words.|вчити(ся)|sya;nosya|nosya|вчу;вчуся;вчить;вчимося||refl|нові слова|
refl|Магазин ___ о дев’ятій.|The shop opens at nine.|відкривати(ся)|sya;nosya|sya|відкривається;відкриває;відкриваються;відкриваєшся||refl|Магазин|
refl|Продавець ___ магазин о дев’ятій.|The shopkeeper opens the shop at nine.|відкривати(ся)|sya;nosya|nosya|відкриває;відкривається;відкривають;відкриваюся||refl|магазин|
refl|Як ___ ця вулиця?|What is this street called?|називати(ся)|sya;nosya|sya|називається;називає;називаються;називаєшся||refl|ця вулиця|
refl|Чому ти ___?|Why are you laughing?|сміятися|sya;nosya|sya|смієшся;смієш;сміється;сміюся||refl|ти|
refl|Урок ___ о восьмій.|The lesson starts at eight.|починати(ся)|sya;nosya|sya|починається;починає;починаються;починаюся||refl|Урок|
refl|Вчитель ___ урок о восьмій.|The teacher starts the lesson at eight.|починати(ся)|sya;nosya|nosya|починає;починається;починають;починаюся||refl|урок|
refl|Ми ___ щоранку холодною водою.|We wash with cold water every morning.|вмивати(ся)|sya;nosya|sya|вмиваємося;вмиваємо;вмиваються;вмиваєтеся||refl|Ми|
refl|Мама ___ дитину.|Mum washes the child’s face.|вмивати(ся)|sya;nosya|nosya|вмиває;вмивається;вмивають;вмиваюся||refl|дитину|
refl|Вони ___ біля театру.|They meet by the theatre.|зустрічати(ся)|sya;nosya|sya|зустрічаються;зустрічають;зустрічається;зустрічаємося||refl|Вони|
refl|Я ___ футболом.|I’m interested in football.|цікавити(ся)|sya;nosya|sya|цікавлюся;цікавлю;цікавиться;цікавишся||refl|футболом|цікавитися + instrumental: цікавлюся музикою.
imp|Сашку, ___ двері, будь ласка.|Sashko, close the door, please.|зачинити|ty;vy;mo|ty|зачини;зачиніть;зачинімо;зачинити||imp_ty|Сашку|
imp|Мамо, ___ мені, будь ласка!|Mum, help me, please!|допомогти|ty;vy;mo|ty|допоможи;допоможіть;допоможімо;допомогти||imp_ty|Мамо|
imp|Олю, не ___ так голосно, дитина спить.|Olia, don’t shout so loudly, the baby’s asleep.|кричати|ty;vy;mo|ty|кричи;кричіть;кричімо;кричати||imp_ty|Олю|
imp|Олю, ___ сюди!|Olia, come here!|іти|ty;vy;mo|ty|іди;ідіть;ідімо;іти||imp_ty|Олю, |
imp|Тарасе, ___ уважно.|Taras, listen carefully.|слухати|ty;vy;mo|ty|слухай;слухайте;слухаймо;слухати||imp_ty|Тарасе|
imp|Андрію, ___ мені свій номер, будь ласка.|Andrii, give me your number, please.|дати|ty;vy;mo|ty|дай;дайте;даймо;дати||imp_ty|Андрію|
imp|Діти, ___ підручники.|Children, open your textbooks.|відкрити|ty;vy;mo|vy|відкрийте;відкрий;відкриймо;відкрити||imp_vy|Діти|
imp|Пане Петре, ___, будь ласка.|Mr Petro, please sit down.|сідати|ty;vy;mo|vy|сідайте;сідай;сідаймо;сідати||imp_vy|Пане Петре|
imp|Пані Олено, ___ мені завтра.|Mrs Olena, call me tomorrow.|подзвонити|ty;vy;mo|vy|подзвоніть;подзвони;подзвонімо;подзвонити||imp_vy|Пані Олено|
imp|Студенти, ___ ці слова в зошит.|Students, write these words down in your notebooks.|записати|ty;vy;mo|vy|запишіть;запиши;запишімо;записати||imp_vy|Студенти|
imp|Друзі, не ___, ми встигнемо.|Don’t worry, friends, we’ll make it.|хвилюватися|ty;vy;mo|vy|хвилюйтеся;хвилюйся;хвилюймося;хвилюватися||imp_vy|Друзі|
imp|Вибачте, ___, будь ласка, де вокзал?|Excuse me, could you tell me where the station is?|сказати|ty;vy;mo|vy|скажіть;скажи;скажімо;сказати||imp_vy|Вибачте|
imp|Друзі, ___ разом у кіно!|Friends, let’s go to the cinema together!|ходити|ty;vy;mo|mo|ходімо;ходи;ходіть;ходити||imp_mo|разом|
imp|___ разом цю пісню!|Let’s sing this song together!|заспівати|ty;vy;mo|mo|Заспіваймо;Заспівай;Заспівайте;Заспівати||imp_mo|разом|
imp|Уже пізно, ___ разом додому.|It’s late, let’s go home together.|поїхати|ty;vy;mo|mo|поїдьмо;поїдь;поїдьте;поїхати||imp_mo|разом|
imp|___ разом цей текст.|Let’s read this text together.|прочитати|ty;vy;mo|mo|Прочитаймо;Прочитай;Прочитайте;Прочитати||imp_mo|разом|
`
});
