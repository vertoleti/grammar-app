/* Прикметники: agreement, adjectives in the cases, comparing (кращий, найкращий, за / ніж), possessives and свій.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-adj', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Adjectives right',
  kinds: [],
  topics: {
    agree: 'Рід і число · новий, нова, нове, нові; синій, синя',
    cases: 'Відмінки · у новому будинку, білу сукню, з молодим лікарем',
    comp: 'Порівняння · дешевший, найкращий, старший за мене',
    poss: 'Присвійні · мій, його, свій, мамин'
  },
  levels: { agree: 'A1', cases: 'A2', comp: 'A2', poss: 'B1' },
  subs: {
    agree: [['hard', 'новий, нова, нове, нові', 'agr_hard'], ['soft', 'синій, синя, синє, сині', 'agr_soft']],
    cases: [['m', 'Masculine and neuter: нового, новому', 'cas_m'], ['f', 'Feminine: нової, нову', 'cas_f'], ['pl', 'Plural: нових, новими', 'cas_pl']],
    comp: [['comp', 'дешевший, кращий', 'comp_form'], ['sup', 'найкращий', 'sup'], ['than', 'за мене or ніж я', 'za_nizh']],
    poss: [['my', 'мій, його, її, їхній', 'poss_my poss_3'], ['sviy', 'свій: the subject’s own', 'sviy'], ['adj', 'мамин, батьків', 'poss_adj']]
  },
  opts: {
    m: { name: 'Чоловічий · masculine', use: 'новий, синій, мій: with masculine nouns (стіл, собака)' },
    f: { name: 'Жіночий · feminine', use: 'нова, синя, моя: with feminine nouns (книга, осінь, ніч)' },
    n: { name: 'Середній · neuter', use: 'нове, синє, моє: with neuter nouns (місто, море, кафе, метро)' },
    pl: { name: 'Множина · plural', use: 'нові, сині, мої: with plural nouns' },
    N: { name: 'Називний · Nominative', use: 'новий, нова, нове, нові' },
    G: { name: 'Родовий · Genitive', use: 'нового, нової, нових' },
    D: { name: 'Давальний · Dative', use: 'новому, новій, новим' },
    A: { name: 'Знахідний · Accusative', use: 'новий / нового, нову, нове, нові / нових' },
    I: { name: 'Орудний · Instrumental', use: 'новим, новою, новими' },
    L: { name: 'Місцевий · Locative', use: '(у) новому, новій, нових' },
    comp: { name: 'Вищий ступінь · comparative', use: 'дешевший, цікавіший, кращий, більш складний' },
    sup: { name: 'Найвищий ступінь · superlative', use: 'най- + comparative: найкращий, найдовший' },
    za: { name: 'за + знахідний · than', use: 'старший за мене, вищий за батька' },
    nizh: { name: 'ніж · than', use: 'ніж + the same case as the thing compared: вищий, ніж його батько' },
    my: { name: 'мій, твій, наш · agree', use: 'мій / моя / моє / мої agree with the noun' },
    yogo: { name: 'його, її, їхній · someone else’s', use: 'the owner is not the subject: його and її never change; їхній agrees' },
    sviy: { name: 'свій · one’s own', use: 'the owner is the subject of the clause: Він любить свою роботу' },
    adj: { name: 'мамин, батьків · of a person', use: 'adjectives made from a person: мамина сумка, батькова машина, Оленин брат' }
  },
  rules: {
    agr_hard: ['новий, нова, нове, нові', 'Most adjectives end in -ий (m), -а (f), -е (n), -і (pl) and take the gender of the noun: нова книга, новий стіл, нове місто. Watch nouns whose gender is not obvious: осінь, ніч (f); собака (m); кафе, метро, таксі (n).', 'У мене новий телефон.'],
    agr_soft: ['синій, синя, синє, сині', 'A small group of soft adjectives ends in -ій, -я, -є, -і: синій, останній, вечірній, літній, середній, справжній.', 'Яке синє небо!'],
    cas_m: ['Masculine and neuter in the cases', 'нового, новому, новим, (у) новому. Accusative: like the nominative for things (бачив цікавий фільм), like the genitive for people and animals (знаю високого хлопця).', 'Ми живемо в новому будинку.'],
    cas_f: ['Feminine in the cases', 'нової, новій, нову, новою, (у) новій.', 'Я купила білу сукню.'],
    cas_pl: ['Plural in the cases', 'нових, новим, новими, (у) нових. Accusative: like the nominative for things, like the genitive for people.', 'Я дала маленьким дітям цукерки.'],
    comp_form: ['Comparative: -іший, -ший', 'Add -іший (цікавіший, холодніший) or -ший (дешевший, старший). Irregular: добрий, гарний → кращий; поганий → гірший; великий → більший; малий → менший; високий → вищий; with г, ж, з, к: дорогий → дорожчий, важкий → важчий, близький → ближчий, легкий → легший. Or analytic: більш складний.', 'Цей телефон дешевший, ніж той.'],
    sup: ['Superlative: най-', 'най- + the comparative: найкращий, найбільший, найдовший, найдорожчий, найвищий.', 'Дніпро — найдовша річка в Україні.'],
    za_nizh: ['за + accusative, or ніж', 'Than: за + знахідний (старша за мене, вищий за батька), or ніж + the same case as the first thing (вищий, ніж його батько; старша, ніж я). Not *чим.', 'Моя сестра старша за мене.'],
    poss_my: ['мій, твій, наш, ваш', 'мій / моя / моє / мої, твій / твоя / твоє / твої, наш / наша / наше / наші agree with the noun like adjectives.', 'Це моя сестра.'],
    poss_3: ['його, її, їхній', 'його (his, its) and її (her) never change; їхній (their) agrees with the noun: їхній дім, їхня квартира. Use them when the owner is not the subject of the clause.', 'Я знаю Олену і її брата.'],
    sviy: ['свій: one’s own', 'When the owner is the subject of the clause, use свій, which agrees like мій: Він любить свою роботу. (Він любить його роботу = someone else’s.) With я, ти, ми, ви свій is the norm too, though мій, наш are heard.', 'Він любить свою роботу.'],
    poss_adj: ['мамин, батьків', 'Adjectives from a person: -ин / -їн from nouns in -а / -я (мама → мамин, мамина, мамине, мамині; Олена → Оленин), -ів / -їв from masculine nouns (батько → батьків, батькова, батькове; Андрій → Андріїв, Андрієва). They decline like adjectives: на Андрієвому весіллі.', 'Це мамина сумка.']
  },
  data: `
agree|У мене ___ телефон.|I have a new phone.|новий|m;f;n;pl|m|новий;нова;нове;нові||agr_hard|телефон|
agree|Це дуже ___ книга.|This is a very interesting book.|цікавий|m;f;n;pl|f|цікава;цікавий;цікаве;цікаві||agr_hard|книга|
agree|Мої батьки дуже ___.|My parents are very kind.|добрий|m;f;n;pl|pl|добрі;добрий;добра;добре||agr_hard|батьки|
agree|Сьогодні ___ погода.|The weather is lovely today.|гарний|m;f;n;pl|f|гарна;гарний;гарне;гарні||agr_hard|погода|
agree|Це дуже ___ місто.|This is a very old town.|старий|m;f;n;pl|n|старе;старий;стара;старі||agr_hard|місто|
agree|Мій брат дуже ___.|My brother is very tall.|високий|m;f;n;pl|m|високий;висока;високе;високі||agr_hard|брат|
agree|Твої ___ черевики дуже гарні.|Your new boots are very nice.|новий|m;f;n;pl|pl|нові;новий;нова;нове||agr_hard|черевики|
agree|___ море сьогодні тепле.|The Black Sea is warm today.|чорний|m;f;n;pl|n|Чорне;Чорний;Чорна;Чорні||agr_hard|море|
agree|Кафе сьогодні ___.|The café is closed today.|зачинений|m;f;n;pl|n|зачинене;зачинений;зачинена;зачинені||agr_hard|Кафе|кафе, метро, таксі are neuter.
agree|Кава ще ___.|The coffee is still hot.|гарячий|m;f;n;pl|f|гаряча;гарячий;гаряче;гарячі||agr_hard|Кава|
agree|Метро в Києві дуже ___.|The metro in Kyiv is very deep.|глибокий|m;f;n;pl|n|глибоке;глибокий;глибока;глибокі||agr_hard|Метро|
agree|Ці яблука дуже ___.|These apples are very sweet.|солодкий|m;f;n;pl|pl|солодкі;солодкий;солодка;солодке||agr_hard|яблука|
agree|___ осінь — моя улюблена пора року.|Golden autumn is my favourite season.|золотий|m;f;n;pl|f|Золота;Золотий;Золоте;Золоті||agr_hard|осінь|осінь is feminine.
agree|Була ___ ніч.|It was a quiet night.|тихий|m;f;n;pl|f|тиха;тихий;тихе;тихі||agr_hard|ніч|
agree|___ собака гавкає на сусідів.|The big dog barks at the neighbours.|великий|m;f;n;pl|m|Великий;Велика;Велике;Великі||agr_hard|собака|собака is masculine in Ukrainian.
agree|Яке ___ небо!|What a blue sky!|синій|m;f;n;pl|n|синє;синій;синя;сині||agr_soft|небо|
agree|Яка ___ сукня!|What a blue dress!|синій|m;f;n;pl|f|синя;синій;синє;сині||agr_soft|сукня|
agree|Це моя ___ спроба.|This is my last try.|останній|m;f;n;pl|f|остання;останній;останнє;останні||agr_soft|спроба|
agree|___ потяг відходить о десятій.|The evening train leaves at ten.|вечірній|m;f;n;pl|m|Вечірній;Вечірня;Вечірнє;Вечірні||agr_soft|потяг|
cases|Ми живемо в ___ будинку.|We live in a new building.|новий|N;G;D;A;I;L|L|новому;новий;нового;новим||cas_m|будинку|
cases|Учора я бачив дуже ___ фільм.|Yesterday I saw a very interesting film.|цікавий|N;G;D;A;I;L|A|цікавий;цікавого;цікавому;цікавим||cas_m|бачив|Things: the accusative looks like the nominative.
cases|Я знаю цього ___ хлопця.|I know this tall boy.|високий|N;G;D;A;I;L|A|високого;високий;високому;високим||cas_m|знаю цього|People: the accusative looks like the genitive.
cases|Ми говорили з ___ лікарем.|We talked to a young doctor.|молодий|N;G;D;A;I;L|I|молодим;молодий;молодого;молодому||cas_m|говорили з|
cases|Біля ___ парку є кафе.|There’s a café near the central park.|центральний|N;G;D;A;I;L|G|центрального;центральний;центральному;центральним||cas_m|Біля|
cases|Ми їхали до Львова ___ поїздом.|We went to Lviv on the night train.|нічний|N;G;D;A;I;L|I|нічним;нічний;нічного;нічному||cas_m|їхали|
cases|Він живе в ___ селі.|He lives in a small village.|невеликий|N;G;D;A;I;L|L|невеликому;невеликий;невеликого;невеликим||cas_m|селі|
cases|Учора я зустрів ___ знайомого.|Yesterday I met an old acquaintance.|старий|N;G;D;A;I;L|A|старого;старий;старому;старим||cas_m|зустрів|
cases|У мене немає ___ машини.|I don’t have a red car.|червоний|N;G;D;A;I;L|G|червоної;червона;червоній;червону||cas_f|немає|
cases|Я купила ___ сукню.|I bought a white dress.|білий|N;G;D;A;I;L|A|білу;біла;білої;білою||cas_f|купила|
cases|Я пишу тільки ___ ручкою.|I only write with a black pen.|чорний|N;G;D;A;I;L|I|чорною;чорна;чорну;чорної||cas_f|ручкою|
cases|Ми подарували ___ сестрі книжку.|We gave our younger sister a book.|молодший|N;G;D;A;I;L|D|молодшій;молодша;молодшу;молодшої||cas_f|подарували|
cases|На ___ вулиці багато магазинів.|There are many shops on the main street.|головний|N;G;D;A;I;L|L|головній;головна;головну;головної||cas_f|вулиці|
cases|Я живу у ___ квартирі.|I live in a big flat.|великий|N;G;D;A;I;L|L|великій;велика;велику;великої||cas_f|квартирі|
cases|Я люблю ___ каву.|I like strong coffee.|міцний|N;G;D;A;I;L|A|міцну;міцна;міцної;міцною||cas_f|люблю|
cases|Я дала ___ дітям цукерки.|I gave the little children sweets.|маленький|N;G;D;A;I;L|D|маленьким;маленькі;маленьких;маленькими||cas_pl|дітям|
cases|Вони розповідали про своїх ___ друзів.|They talked about their old friends.|старий|N;G;D;A;I;L|A|старих;старі;старим;старими||cas_pl|друзів|
cases|Ми розмовляли з дуже ___ людьми.|We talked to some very interesting people.|цікавий|N;G;D;A;I;L|I|цікавими;цікаві;цікавих;цікавим||cas_pl|людьми|
cases|У ___ містах завжди багато туристів.|There are always many tourists in big cities.|великий|N;G;D;A;I;L|L|великих;великі;великим;великими||cas_pl|містах|
comp|Київ ___ за Львів.|Kyiv is bigger than Lviv.|великий|comp;sup|comp|більший;великіший;найбільший;більше||comp_form|за Львів|
comp|Цей телефон ___, ніж той.|This phone is cheaper than that one.|дешевий|comp;sup|comp|дешевший;дешевіший;найдешевший;дешевше||comp_form|ніж той|
comp|Сьогодні ___, ніж учора.|It’s colder today than yesterday.|холодно|comp;sup|comp|холодніше;холодніший;найхолодніше;холодно||comp_form|ніж учора|
comp|Ця сумка ___ за ту.|This bag is heavier than that one.|важкий|comp;sup|comp|важча;важкіша;найважча;важче||comp_form|за ту|
comp|Моя квартира ___, ніж твоя.|My flat is smaller than yours.|малий|comp;sup|comp|менша;маліша;найменша;менше||comp_form|ніж твоя|
comp|Українська мова ___, ніж я думав.|Ukrainian is easier than I thought.|легкий|comp;sup|comp|легша;легкіша;найлегша;легше||comp_form|ніж я думав|
comp|Він говорить українською ___ за мене.|He speaks Ukrainian better than me.|добре|comp;sup|comp|краще;кращий;найкраще;добріше||comp_form|за мене|
comp|Цей тест ___ складний, ніж попередній.|This test is more difficult than the last one.|більш / більше|comp;sup|comp|більш;більше;найбільш;більший||comp_form|складний, ніж|Before an adjective: більш (більш складний), not більше.
comp|Дніпро — ___ річка в Україні.|The Dnipro is the longest river in Ukraine.|довгий|comp;sup|sup|найдовша;довша;довгіша;найдовший||sup|в Україні|
comp|Це ___ день у моєму житті!|This is the best day of my life!|добрий|comp;sup|sup|найкращий;кращий;найдобріший;добріший||sup|у моєму житті|
comp|Це ___ ресторан у місті.|This is the most expensive restaurant in town.|дорогий|comp;sup|sup|найдорожчий;дорожчий;найдорогіший;дорогіший||sup|у місті|
comp|Це ___ пісня, яку я чув.|This is the most beautiful song I’ve ever heard.|красивий|comp;sup|sup|найкрасивіша;красивіша;найкрасивіший;більш красива||sup|яку я чув|
comp|Говерла — ___ гора України.|Hoverla is the highest mountain in Ukraine.|високий|comp;sup|sup|найвища;вища;найвисокіша;висока||sup|гора України|
comp|Моя сестра старша ___ мене.|My sister is older than me.||za;nizh|za|за;ніж;від;чим||za_nizh|мене|ніж would need the nominative: старша, ніж я.
comp|Він вищий, ___ його батько.|He’s taller than his father.||za;nizh|nizh|ніж;за;від;чим||za_nizh|його батько|за would need the accusative: вищий за свого батька.
comp|Мій брат молодший ___ мене на два роки.|My brother is two years younger than me.||za;nizh|za|за;ніж;від;чим||za_nizh|мене на два роки|
comp|Олена розумніша ___ свою сестру.|Olena is cleverer than her sister.||za;nizh|za|за;ніж;від;чим||za_nizh|свою сестру|
poss|Це ___ сестра.|This is my sister.|мій|my;yogo;sviy|my|моя;мій;моє;мої||poss_my|сестра|
poss|Де ___ ключі?|Where are your keys?|твій|my;yogo;sviy|my|твої;твій;твоя;твоє||poss_my|ключі|
poss|___ місто дуже гарне.|Our town is very pretty.|наш|my;yogo;sviy|my|Наше;Наш;Наша;Наші||poss_my|місто|
poss|Я знаю Олену і ___ брата.|I know Olena and her brother.|вона|my;yogo;sviy|yogo|її;свого;його;їй||poss_3|Я знаю Олену|The subject is я, so her brother is її брат, not свій.
poss|Андрій прийшов з дружиною. Я давно знаю ___ дружину.|Andrii came with his wife. I’ve known his wife for a long time.|він|my;yogo;sviy|yogo|його;свою;її;йому||poss_3|Я давно знаю|
poss|Наші сусіди живуть у тому будинку. Це ___ дім.|Our neighbours live in that house. It’s their house.|вони|my;yogo;sviy|yogo|їхній;свій;їхня;їм||poss_3|Це|
poss|Він дуже любить ___ роботу.|He really loves his work.|свій / його|my;yogo;sviy|sviy|свою;його;свій;своєї||sviy|Він дуже любить|його роботу would mean someone else’s work.
poss|Я забула ___ телефон удома.|I left my phone at home.|свій / мій|my;yogo;sviy|sviy|свій;мій;своє;свого||sviy|Я забула|
poss|Оксана розповіла нам про ___ подорож.|Oksana told us about her trip.|свій / її|my;yogo;sviy|sviy|свою;її;свій;своєї||sviy|Оксана розповіла|
poss|Ми продали ___ стару машину.|We sold our old car.|свій / наш|my;yogo;sviy|sviy|свою;нашу;свій;своєї||sviy|Ми продали|
poss|Тарас подзвонив ___ мамі.|Taras phoned his mum.|свій / його|my;yogo;sviy|sviy|своїй;його;своя;свою||sviy|Тарас подзвонив|
poss|Вона живе зі ___ батьками.|She lives with her parents.|свій / її|my;yogo;sviy|sviy|своїми;її;свої;своїх||sviy|Вона живе|
poss|Діти показали нам ___ кімнату.|The children showed us their room.|свій / їхній|my;yogo;sviy|sviy|свою;їхню;свої;своєї||sviy|Діти показали|
poss|Це ___ сумка.|This is Mum’s bag.|мама|adj;yogo;sviy|adj|мамина;мамин;мамине;мамині||poss_adj|сумка|
poss|Я взяв ___ машину.|I took Dad’s car.|батько|adj;yogo;sviy|adj|батькову;батьків;батькова;батькове||poss_adj|машину|
poss|___ брат живе в Канаді.|Olena’s brother lives in Canada.|Олена|adj;yogo;sviy|adj|Оленин;Оленина;Оленине;Оленині||poss_adj|брат|
poss|Ми були на ___ весіллі.|We were at Andrii’s wedding.|Андрій|adj;yogo;sviy|adj|Андрієвому;Андріїв;Андрієва;Андрієве||poss_adj|весіллі|
poss|Це ___ кімната, а це моя.|This is my sister’s room, and this is mine.|сестра|adj;yogo;sviy|adj|сестрина;сестрин;сестрине;сестрині||poss_adj|кімната|
`
});
