/* Прийменники: в / на with the locative or accusative, з / від / до, other prepositions, and в or у, з, із or зі.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-prep', step1: 'Which preposition?', step1Short: 'Preposition', scoreLabel: 'Prepositions right',
  kinds: [],
  topics: {
    where: 'Де? Куди? · у театрі, на роботу',
    dir: 'Звідки? До кого? · з Києва, від мами, до лікаря',
    other: 'Інші прийменники · для, без, про, через, між',
    vu: 'в or у, з, із or зі · милозвучність'
  },
  levels: { where: 'A1', dir: 'A2', other: 'A2', vu: 'B1' },
  subs: {
    where: [['de', 'Where: у театрі, на роботі', 'loc_v loc_na'], ['kudy', 'Where to: у театр, на роботу', 'acc_v acc_na']],
    dir: [['z', 'з: out of, from a place', 'from_z'], ['vid', 'від: from a person, away from', 'from_vid'], ['do', 'до: to a person, up to', 'to_do']],
    vu: [['vu', 'в or у', 'vu_v vu_u'], ['z', 'з, із or зі', 'z_z z_iz z_zi']]
  },
  opts: {
    v_loc: { name: 'в / у + місцевий · where', use: 'inside a place: у театрі, в університеті, у кишені, в Україні' },
    na_loc: { name: 'на + місцевий · where', use: 'on a surface, at events and some places: на стільці, на роботі, на пошті, на вокзалі, на концерті, на морі' },
    v_acc: { name: 'в / у + знахідний · where to', use: 'into a place, after a verb of moving or putting: у театр, в Україну, у кишеню' },
    na_acc: { name: 'на + знахідний · where to', use: 'onto a surface, to events and на-places: на стілець, на роботу, на пошту, на концерт, на море' },
    z: { name: 'з + родовий · out of, from', use: 'out of a place, back from a place: з роботи, з Харкова, із сумки' },
    vid: { name: 'від + родовий · from a person, away', use: 'from a person (лист від мами), away from something (від вікна)' },
    do: { name: 'до + родовий · to, up to', use: 'to a person (до лікаря, до бабусі), up to a thing (до дошки), until (до вечора)' },
    dlya: { name: 'для + родовий · for', use: 'for someone or something: для мами, для тебе' },
    bez: { name: 'без + родовий · without', use: 'without: без кави, без цукру' },
    bilya: { name: 'біля + родовий · near', use: 'near, next to: біля метро, біля дому' },
    pislya: { name: 'після + родовий · after', use: 'after: після обіду, після уроку' },
    pid_chas: { name: 'під час + родовий · during', use: 'during: під час уроку, під час війни' },
    cherez: { name: 'через + знахідний · through, because of', use: 'through or via (через Житомир), because of (через дощ), in (time from now: через годину)' },
    pro: { name: 'про + знахідний · about', use: 'about: про тебе, про подорож (not о + місцевий)' },
    za: { name: 'за + знахідний · for (in return)', use: 'for, in exchange: дякую за допомогу, платити за квиток' },
    pid: { name: 'під + орудний · under', use: 'under: під диваном, під столом' },
    nad: { name: 'над + орудний · above', use: 'above, over: над містом, над столом' },
    mizh: { name: 'між + орудний · between', use: 'between: між банком і поштою' },
    pered: { name: 'перед + орудний · in front of, before', use: 'in front of (перед кінотеатром), just before (перед уроком)' },
    v: { name: 'в · after a vowel', use: 'between vowels (жила в Одесі), after a vowel before most consonants (працює в банку), at the start before a vowel' },
    u: { name: 'у · between consonants', use: 'between consonants (брат у школі), at the start before a consonant (У школі …), and always before в, ф, льв, св, тв, хв (у вівторок, у Франції, у Львові)' },
    zz: { name: 'з · the usual form', use: 'before a vowel, after a vowel, and at the start of a sentence: з Одеси, З Києва …' },
    iz: { name: 'із · between consonants', use: 'between two consonants, especially before з, с, ц, ш: приїхав із села, телефон із сумки' },
    zi: { name: 'зі · before з, с, ш, щ + consonant', use: 'before clusters starting with з, с, ш, щ, and in зі мною: зі школи, зі стола, зі мною' }
  },
  rules: {
    loc_v: ['в / у + locative: inside', 'Де? Inside a place, the місцевий після в / у: у театрі, в університеті, у кишені, в Україні.', 'Вчора ми були у театрі.'],
    loc_na: ['на + locative: on, at', 'Де? On a surface, at events, and with на-places: на стільці, на концерті, на роботі, на пошті, на вокзалі, на морі.', 'Тато ще на роботі.'],
    acc_v: ['в / у + accusative: into', 'Куди? After verbs of moving and putting, в / у takes the знахідний: іду в театр, поклади в кишеню. Countries: в Україну, в Україні (на Україну is old-fashioned).', 'Увечері ми йдемо у театр.'],
    acc_na: ['на + accusative: onto, to', 'Куди? на + знахідний for на-places and events: на роботу, на пошту, на вокзал, на концерт, на море; on to a surface: на стілець.', 'Я йду на роботу.'],
    from_z: ['з + genitive: out of, back from', 'з (із, зі) + родовий: out of something or back from a place you were in or at: з Харкова, з роботи, із сумки, зі школи.', 'Я щойно повернувся з роботи.'],
    from_vid: ['від + genitive: from a person, away from', 'від + родовий: from a person (лист від мами, подарунок від друзів), or away from a thing (відійди від вікна).', 'Це лист від мами.'],
    to_do: ['до + genitive: to a person, up to', 'до + родовий: to a person (до лікаря, до бабусі), up to something (підійди до дошки), until (до вечора). Also with towns: поїхати до Києва.', 'Я йду до стоматолога.'],
    dlya: ['для + genitive: for', 'для = for someone’s benefit: для мами, для тебе.', 'Це подарунок для тебе.'],
    bez: ['без + genitive: without', 'без = without: без кави, без дружини.', 'Я не можу жити без кави.'],
    bilya: ['біля + genitive: near', 'біля = near, next to: біля метро, біля школи.', 'Ми живемо біля метро.'],
    pislya: ['після + genitive: after', 'після = after: після обіду, після роботи.', 'Після обіду ми помили посуд.'],
    pidchas: ['під час + genitive: during', 'під час = during: під час уроку, під час відпустки.', 'Під час уроку не можна користуватися телефоном.'],
    cherez: ['через + accusative', 'через = through or via (через Житомир), because of (через дощ), and in (after a time from now: через годину).', 'Ми спізнилися через дощ.'],
    pro: ['про + accusative: about', 'про takes the знахідний: про тебе, про подорож, про Україну. Not *о тобі.', 'Ми говорили про тебе.'],
    za_acc: ['за + accusative: for, in return', 'дякувати за, платити за, голосувати за take за + знахідний: дякую за допомогу.', 'Дякую за допомогу.'],
    place_ins: ['над, під, перед, між + instrumental', 'Position takes the орудний: над містом, під диваном, перед кінотеатром, між банком і поштою.', 'Зустрінемося перед кінотеатром.'],
    vu_v: ['в: after a vowel', 'в is used between vowels (вона в Одесі), and after a vowel before most consonants (мама працює в банку).', 'Вона довго жила в Одесі.'],
    vu_u: ['у: between consonants', 'у is used between consonants (брат у школі), at the start of a sentence before a consonant (У школі …), and always before в, ф and the clusters льв, св, тв, хв (у вівторок, у Франції, у Львові).', 'Брат зараз у Львові.'],
    z_z: ['з: the usual form', 'з before a vowel, after a vowel, and at the start of a sentence: з Одеси, приїхала з Одеси, З Києва до Львова …', 'Вона приїхала з Одеси.'],
    z_iz: ['із: between consonants', 'із between two consonants, especially before з, с, ц, ш, ж, ч: приїхав із села, дістав телефон із сумки.', 'Тарас приїхав із села.'],
    z_zi: ['зі: before з, с, ш, щ + consonant', 'зі before clusters beginning with з, с, ш, щ (зі школи, зі стола, зі студентами) and in зі мною.', 'Ходи зі мною.']
  },
  data: `
where|Я працюю ___.|I work at the post office.|пошта (f)|v_loc;na_loc;v_acc;na_acc|na_loc|на пошті;в пошті;на пошту;в пошту||loc_na|працюю|
where|Ми йдемо ___ по посилку.|We’re going to the post office for a parcel.|пошта (f)|v_loc;na_loc;v_acc;na_acc|na_acc|на пошту;на пошті;в пошту;в пошті||acc_na|йдемо|
where|Вона живе ___.|She lives in Lviv.|Львів (m)|v_loc;na_loc;v_acc;na_acc|v_loc|у Львові;на Львові;у Львів;на Львів||loc_v|живе|
where|Поклади сумку ___.|Put the bag on the chair.|стілець (m)|v_loc;na_loc;v_acc;na_acc|na_acc|на стілець;на стільці;в стілець;в стільці||acc_na|Поклади|
where|Твоя сумка лежить ___.|Your bag is on the chair.|стілець (m)|v_loc;na_loc;v_acc;na_acc|na_loc|на стільці;на стілець;в стільці;в стілець||loc_na|лежить|
where|Увечері ми йдемо ___.|This evening we’re going to the theatre.|театр (m)|v_loc;na_loc;v_acc;na_acc|v_acc|у театр;у театрі;на театр;на театрі||acc_v|йдемо|
where|Вчора ми були ___.|Yesterday we were at the theatre.|театр (m)|v_loc;na_loc;v_acc;na_acc|v_loc|у театрі;у театр;на театрі;на театр||loc_v|були|
where|Батьки поїхали ___ на два тижні.|My parents have gone to the seaside for two weeks.|море (n)|v_loc;na_loc;v_acc;na_acc|na_acc|на море;на морі;в море;в морі||acc_na|поїхали|на море = to the seaside; в море = out to sea.
where|Ми відпочиваємо ___.|We’re on holiday by the sea.|море (n)|v_loc;na_loc;v_acc;na_acc|na_loc|на морі;на море;в морі;в море||loc_na|відпочиваємо|
where|Студенти сидять ___.|The students are sitting in the lecture hall.|аудиторія (f)|v_loc;na_loc;v_acc;na_acc|v_loc|в аудиторії;на аудиторії;в аудиторію;на аудиторію||loc_v|сидять|
where|Щоранку я йду ___.|Every morning I go to work.|робота (f)|v_loc;na_loc;v_acc;na_acc|na_acc|на роботу;на роботі;в роботу;в роботі||acc_na|йду|
where|Тато ще ___.|Dad is still at work.|робота (f)|v_loc;na_loc;v_acc;na_acc|na_loc|на роботі;на роботу;в роботі;в роботу||loc_na|ще|
where|Я хочу поїхати ___.|I want to go to Ukraine.|Україна (f)|v_loc;na_loc;v_acc;na_acc|v_acc|в Україну;на Україну;в Україні;на Україні||acc_v|поїхати|Ukraine takes в / у: в Україну, в Україні.
where|Мій дід народився ___.|My grandad was born in Ukraine.|Україна (f)|v_loc;na_loc;v_acc;na_acc|v_loc|в Україні;на Україні;в Україну;на Україну||loc_v|народився|
where|Ми з дружиною познайомилися ___.|My wife and I met at a concert.|концерт (m)|v_loc;na_loc;v_acc;na_acc|na_loc|на концерті;на концерт;в концерті;в концерт||loc_na|познайомилися|
where|Ти підеш з нами ___?|Will you come with us to the concert?|концерт (m)|v_loc;na_loc;v_acc;na_acc|na_acc|на концерт;на концерті;в концерт;в концерті||acc_na|підеш|
where|Ключі ___.|The keys are in my pocket.|кишеня (f)|v_loc;na_loc;v_acc;na_acc|v_loc|у кишені;на кишені;у кишеню;на кишеню||loc_v|Ключі|
where|Поклади ключі ___.|Put the keys in your pocket.|кишеня (f)|v_loc;na_loc;v_acc;na_acc|v_acc|у кишеню;у кишені;на кишеню;на кишені||acc_v|Поклади ключі|
where|Мій брат вчиться ___.|My brother studies at university.|університет (m)|v_loc;na_loc;v_acc;na_acc|v_loc|в університеті;на університеті;в університет;на університет||loc_v|вчиться|
where|Ми їдемо ___, у нас поїзд о восьмій.|We’re going to the station, our train is at eight.|вокзал (m)|v_loc;na_loc;v_acc;na_acc|na_acc|на вокзал;на вокзалі;у вокзал;у вокзалі||acc_na|їдемо|
where|Я чекаю тебе ___.|I’m waiting for you at the station.|вокзал (m)|v_loc;na_loc;v_acc;na_acc|na_loc|на вокзалі;на вокзал;у вокзалі;у вокзал||loc_na|чекаю тебе|
dir|Я щойно повернувся ___.|I’ve just come back from work.|робота (f)|z;vid;do|z|з роботи;від роботи;до роботи;з роботою||from_z|повернувся|
dir|Вона приїхала ___ вчора.|She came from Kharkiv yesterday.|Харків (m)|z;vid;do|z|з Харкова;від Харкова;до Харкова;з Харків||from_z|приїхала|
dir|Я дістав телефон ___.|I took my phone out of the bag.|сумка (f)|z;vid;do|z|із сумки;від сумки;до сумки;із сумкою||from_z|дістав телефон|
dir|Діти повертаються ___ о другій.|The children come back from school at two.|школа (f)|z;vid;do|z|зі школи;від школи;до школи;зі школою||from_z|повертаються|
dir|Це лист ___.|This is a letter from Mum.|мама (f)|z;vid;do|vid|від мами;з мами;до мами;від мамі||from_vid|лист|
dir|Тримайся подалі ___.|Keep away from the fire.|вогонь (m)|z;vid;do|vid|від вогню;з вогню;до вогню;від вогонь||from_vid|подалі|
dir|Відійди ___, там протяг.|Move away from the window, there’s a draught.|вікно (n)|z;vid;do|vid|від вікна;з вікна;до вікна;від вікно||from_vid|Відійди|
dir|Я отримав подарунок ___.|I got a present from my friends.|друзі (pl)|z;vid;do|vid|від друзів;з друзів;до друзів;від друзям||from_vid|отримав подарунок|
dir|Я йду ___.|I’m going to the dentist.|стоматолог (m)|z;vid;do|do|до стоматолога;від стоматолога;з стоматолога;до стоматолог||to_do|йду|
dir|На вихідні ми їдемо ___.|At the weekend we’re going to Granny’s.|бабуся (f)|z;vid;do|do|до бабусі;від бабусі;з бабусі;до бабусю||to_do|їдемо|
dir|Підійди, будь ласка, ___.|Come up to the board, please.|дошка (f)|z;vid;do|do|до дошки;від дошки;з дошки;до дошку||to_do|Підійди|
dir|Ми гуляли в парку ___.|We walked in the park until the evening.|вечір (m)|z;vid;do|do|до вечора;від вечора;з вечора;до вечір||to_do|гуляли в парку|
other|Я купив квіти ___.|I bought flowers for Mum.|мама (f)|dlya;bez;pro;bilya|dlya|для мами;без мами;про маму;біля мами||dlya|купив квіти|
other|Цей подарунок ___.|This present is for you.|ти|dlya;bez;pro;bilya|dlya|для тебе;для тобі;про тебе;без тебе||dlya|подарунок|
other|Я не можу жити ___.|I can’t live without coffee.|кава (f)|dlya;bez;pro;bilya|bez|без кави;для кави;про каву;біля кави||bez|не можу жити|
other|Я пішов на вечірку ___.|I went to the party without my wife.|дружина (f)|bez;dlya;pro;nad|bez|без дружини;для дружини;про дружину;над дружиною||bez|пішов на вечірку|
other|Ми живемо ___.|We live near the metro.|метро (n)|bilya;pislya;cherez;dlya|bilya|біля метро;після метро;через метро;для метро||bilya|живемо|
other|___ ми помили посуд.|After lunch we washed the dishes.|обід (m)|pislya;pid_chas;bilya;dlya|pislya|Після обіду;Під час обіду;Біля обіду;Для обіду||pislya|помили посуд|
other|___ не можна користуватися телефоном.|You can’t use your phone during the lesson.|урок (m)|pid_chas;pislya;cherez;dlya|pid_chas|Під час уроку;Після уроку;Через урок;Для уроку||pidchas|не можна|
other|Ми спізнилися ___.|We were late because of the rain.|дощ (m)|cherez;dlya;bez;pro|cherez|через дощ;для дощу;без дощу;про дощ||cherez|спізнилися|
other|Ми їхали до Києва ___.|We drove to Kyiv via Zhytomyr.|Житомир (m)|cherez;pro;za;bilya|cherez|через Житомир;про Житомир;за Житомир;біля Житомира||cherez|до Києва|
other|Розкажи мені ___.|Tell me about your trip.|подорож (f)|pro;dlya;za;cherez|pro|про подорож;про подорожі;для подорожі;за подорож||pro|Розкажи мені|
other|Ми говорили ___.|We were talking about you.|ти|pro;dlya;bez;cherez|pro|про тебе;про тобі;для тебе;без тебе||pro|говорили|про takes the accusative: про тебе (not *о тобі).
other|Дякую ___!|Thank you for your help!|допомога (f)|za;dlya;pro;cherez|za|за допомогу;для допомоги;про допомогу;через допомогу||za_acc|Дякую|
other|Кіт сховався ___.|The cat hid under the sofa.|диван (m)|pid;nad;pered;pro|pid|під диваном;над диваном;перед диваном;про диван||place_ins|сховався|
other|Аптека знаходиться ___.|The chemist’s is between the bank and the post office.|банк, пошта|mizh;bilya;pered;za|mizh|між банком і поштою;між банку і пошти;біля банком і поштою;між банк і пошта||place_ins|знаходиться|
other|___ літають літаки.|Planes fly over the city.|місто (n)|nad;pid;pro;dlya|nad|Над містом;Під містом;Про місто;Для міста||place_ins|літають|
other|Зустрінемося ___ о сьомій.|Let’s meet in front of the cinema at seven.|кінотеатр (m)|pered;nad;pid;pro|pered|перед кінотеатром;над кінотеатром;під кінотеатром;про кінотеатр||place_ins|Зустрінемося|
vu|Вона довго жила ___.|She lived in Odesa for a long time.|Одеса (f)|v;u|v|в Одесі;у Одесі;в Одесу;у Одесу||vu_v|жила|
vu|Я ніколи не була ___.|I’ve never been to Italy.|Італія (f)|v;u|v|в Італії;у Італії;в Італію;у Італію||vu_v|була|
vu|Мама працює ___.|Mum works in a bank.|банк (m)|v;u|v|в банку;у банку;в банк;у банк||vu_v|Мама працює|After a vowel, before a consonant: в.
vu|Діти все літо були ___.|The children spent the whole summer in the village.|село (n)|v;u|v|в селі;у селі;в село;у село||vu_v|були|
vu|Брат зараз ___.|My brother is in Lviv now.|Львів (m)|v;u|u|у Львові;в Львові;у Львів;в Львів||vu_u|зараз|
vu|Ми приїхали ___.|We arrived on Tuesday.|вівторок (m)|v;u|u|у вівторок;в вівторок;у вівторку;в вівторку||vu_u|приїхали|Before в always у: у вівторок, у вересні.
vu|___ сьогодні свято.|There’s a celebration at school today.|школа (f)|v;u|u|У школі;В школі;У школу;В школу||vu_u|сьогодні свято|
vu|Торік ми відпочивали ___.|Last year we were on holiday in France.|Франція (f)|v;u|u|у Франції;в Франції;у Францію;в Францію||vu_u|відпочивали|
vu|Сестра щойно повернулася ___.|My sister has just got back from school.|школа (f)|zz;iz;zi|zi|зі школи;з школи;із школи;зі школою||z_zi|повернулася|
vu|Ходи ___!|Come with me!|я|zz;iz;zi|zi|зі мною;з мною;із мною;зі мене||z_zi|Ходи|
vu|Вона приїхала ___.|She came from Odesa.|Одеса (f)|zz;iz;zi|zz|з Одеси;зі Одеси;із Одеси;з Одесою||z_z|приїхала|
vu|___ до Львова п’ять годин поїздом.|From Kyiv to Lviv it’s five hours by train.|Київ (m)|zz;iz;zi|zz|З Києва;Із Києва;Зі Києва;З Київ||z_z|до Львова|
vu|Тарас приїхав ___.|Taras has come from the village.|село (n)|zz;iz;zi|iz|із села;з села;зі села;із селом||z_iz|Тарас приїхав|
vu|Він вийшов ___, не попрощавшись.|He left the room without saying goodbye.|кімната (f)|zz;iz;zi|iz|із кімнати;з кімнати;зі кімнати;із кімнатою||z_iz|вийшов|
`
});
