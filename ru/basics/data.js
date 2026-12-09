/* Основы · The basics for the A1 course units: gender and мой / моя / моё / мои, adjectives that agree, the plural,
   the present tense of both conjugations, хотеть and мочь, the past tense, and у меня есть / нет.
   Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'basics', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    gender: 'Мой, моя, моё, мои · Gender and “my”',
    adj: 'Новый, новая, новое · Adjectives agree',
    plur: 'Книги, столы, окна · The plural',
    conj1: 'Читаю, читаешь · Present tense: 1st conjugation',
    conj2: 'Говорю, говоришь · Present tense: 2nd conjugation',
    want: 'Хочу, могу · хотеть and мочь',
    past: 'Был, была, были · The past tense',
    u: 'У меня есть, у меня нет · I have, I don’t have'
  },
  levels: { gender: 'A1', adj: 'A1', plur: 'A1', conj1: 'A1', conj2: 'A1', want: 'A1', past: 'A1', u: 'A1' },
  opts: {
    m: { name: 'Мужской род · Masculine', use: 'nouns ending in a consonant or -й (брат, дом, музей), most in -ь (словарь), and men in -а (папа); words with him: мой, новый, он был' },
    f: { name: 'Женский род · Feminine', use: 'nouns ending in -а, -я (мама, неделя) and many in -ь (дочь, ночь); words with them: моя, новая, она была' },
    n: { name: 'Средний род · Neuter', use: 'nouns ending in -о, -е (окно, море) and -мя (имя); words with them: моё, новое, оно было; also impersonal sentences: было холодно' },
    pl: { name: 'Множественное число · Plural', use: 'more than one, and always with вы and они: мои, новые, они были, вы были' },
    y: { name: '-ы · after a hard consonant', use: 'masculine and -а nouns after a hard consonant: стол → столы, машина → машины' },
    i: { name: '-и · after г, к, х, ж, ш, щ, ч, and soft endings', use: 'the spelling rule: never ы after г, к, х, ж, ш, щ, ч (книги, ключи); -й, -ь, -я also take -и (музеи, учители, недели)' },
    a: { name: '-а, -я · neuter and some masculine', use: 'neuter nouns: окно → окна, море → моря; a few masculine nouns: дом → дома, город → города' },
    ya: { name: 'я · I', use: 'the я form ends in -ю or -у: читаю, говорю, хочу' },
    ty: { name: 'ты · you (one person you know)', use: 'the ты form ends in -ешь (-ёшь) or -ишь: читаешь, говоришь' },
    on: { name: 'он, она · he, she', use: 'the он / она form ends in -ет (-ёт) or -ит: читает, говорит' },
    my: { name: 'мы · we', use: 'the мы form ends in -ем (-ём) or -им: читаем, говорим' },
    vy: { name: 'вы · you (polite, or several people)', use: 'the вы form ends in -ете (-ёте) or -ите: читаете, говорите' },
    oni: { name: 'они · they', use: 'the они form ends in -ют, -ут or -ят, -ат: читают, говорят' },
    G: { name: 'Родительный · Genitive', use: 'after у (у меня, у брата) and after нет (нет времени, нет машины)' },
    N: { name: 'Именительный · Nominative', use: 'the subject, and the thing you have after есть: у меня есть машина' },
    D: { name: 'Дательный · Dative', use: 'to or for someone: мне, тебе, ему (not after у)' },
    A: { name: 'Винительный · Accusative', use: 'the direct object of most verbs: я вижу машину' }
  },
  rules: {
    gender: ['Gender: мой, моя, моё, мои', 'Every noun is masculine, feminine or neuter, and you can usually tell from the ending: a consonant or -й is masculine, -а / -я is feminine, -о / -е is neuter. Words in -ь can be either: словарь is masculine, дочь is feminine. Men in -а (папа, дедушка) are masculine. “My” agrees with the noun: мой, моя, моё, and мои for the plural; твой, наш, ваш work the same way.', 'мой брат, моя сестра, моё письмо, мои родители'],
    adj: ['Adjectives agree with the noun', 'An adjective takes the gender and number of its noun: -ый / -ой for masculine (новый, большой), -ая for feminine, -ое for neuter, -ые for the plural. Soft adjectives have -ий, -яя, -ее, -ие (синий). After г, к, х, ж, ш, щ, ч write -и, not -ы: хороший, большие.', 'новый дом, новая квартира, новое окно, новые книги'],
    plur: ['The plural', 'Masculine nouns and nouns in -а add or change to -ы (стол → столы, мама → мамы). After г, к, х, ж, ш, щ, ч, and for -й, -ь, -я, write -и (книга → книги, музей → музеи). Neuter nouns change -о to -а and -е to -я (окно → окна, море → моря); a few masculine nouns take a stressed -а (дома, города).', 'столы, книги, окна, музеи'],
    conj1: ['Present tense: the 1st conjugation', 'Verbs in -ать, -ять, -еть and many others take the endings -ю (-у), -ешь, -ет, -ем, -ете, -ют (-ут). When the ending is stressed, е becomes ё: живёшь, пьёт. Some change the stem in every form: писать → пишу, пишешь; жить → живу.', 'я читаю, ты читаешь, они читают'],
    conj2: ['Present tense: the 2nd conjugation', 'Most verbs in -ить, and some in -еть and -ать, take -ю (-у), -ишь, -ит, -им, -ите, -ят (-ат). The я form alone may change its last consonant: видеть → вижу, сидеть → сижу, любить → люблю, готовить → готовлю. After ж, ш, ч, щ write -у and -ат: учу, учат.', 'я говорю, ты говоришь, они говорят'],
    want: ['хотеть and мочь', 'хотеть mixes both conjugations: хочу, хочешь, хочет, then хотим, хотите, хотят. мочь has г in the я and они forms and ж elsewhere: могу, можешь, может, можем, можете, могут. Both take an infinitive: я хочу спать, ты можешь прийти?', 'Я хочу кофе. Ты можешь мне помочь?'],
    past: ['The past tense', 'Take the infinitive, drop -ть and add -л for a man, -ла for a woman, -ло for neuter, -ли for the plural: читал, читала, читало, читали. It agrees with the subject, so я and ты depend on who is speaking. вы always takes -ли, even for one person.', 'Он был дома. Она была в театре. Мы были в Сочи.'],
    u: ['I have: у меня есть, у меня нет', 'Russian says “at me there is”: у + the genitive of the owner, then есть and the thing in the nominative (у меня есть брат). After у, the pronouns он, она, они take н: у него, у неё, у них. “I don’t have” is у меня нет + the genitive: у меня нет машины.', 'У меня есть сестра. У него нет времени.']
  },
  data: `
gender|Это ___ брат, Антон.|This is my brother, Anton.|брат|m;f;n;pl|m|мой;моя;моё;мои||gender|брат|брат ends in a consonant: masculine.
gender|Где ___ сумка?|Where is my bag?|сумка|m;f;n;pl|f|мой;моя;моё;мои||gender|сумка|-а: feminine.
gender|Вот ___ письмо.|Here is my letter.|письмо|m;f;n;pl|n|мой;моя;моё;мои||gender|письмо|-о: neuter.
gender|___ родители живут в Казани.|My parents live in Kazan.|родители|m;f;n;pl|pl|Мой;Моя;Моё;Мои||gender|родители|
gender|Это ___ папа.|This is my dad.|папа|m;f;n;pl|m|мой;моя;моё;мои||gender|папа|папа ends in -а but means a man: masculine.
gender|Это ___ дочь, Маша.|This is my daughter, Masha.|дочь|m;f;n;pl|f|мой;моя;моё;мои||gender|дочь|Words in -ь can be either gender; дочь is feminine.
gender|Где ___ ключи?|Where are my keys?|ключи|m;f;n;pl|pl|мой;моя;моё;мои||gender|ключи|
gender|___ словарь лежит на столе.|My dictionary is on the table.|словарь|m;f;n;pl|m|Мой;Моя;Моё;Мои||gender|словарь|словарь (dictionary) is masculine.
gender|Это ___ дом.|This is our house.|дом|m;f;n;pl|m|наш;наша;наше;наши||gender|дом|наш works like мой: наш, наша, наше, наши.
gender|Как ___ имя?|What is your name?|имя|m;f;n;pl|n|твой;твоя;твоё;твои||gender|имя|Nouns in -мя are neuter. (Как тебя зовут? is more common.)
adj|У нас ___ квартира.|We have a new flat.|новый|m;f;n;pl|f|новый;новая;новое;новые||adj|квартира|
adj|Это очень ___ фильм.|It’s a very interesting film.|интересный|m;f;n;pl|m|интересный;интересная;интересное;интересные||adj|фильм|
adj|Сегодня ___ погода.|The weather is nice today.|хороший|m;f;n;pl|f|хороший;хорошая;хорошее;хорошие||adj|погода|
adj|Какое ___ море!|What a blue sea!|синий|m;f;n;pl|n|синий;синяя;синее;синие||adj|море|синий is a soft adjective: синее, not синое.
adj|Это ___ книги.|These are old books.|старый|m;f;n;pl|pl|старый;старая;старое;старые||adj|книги|
adj|Мой брат — очень ___ человек.|My brother is a very kind person.|добрый|m;f;n;pl|m|добрый;добрая;доброе;добрые||adj|человек|
adj|Это ___ окно.|This is a big window.|большой|m;f;n;pl|n|большой;большая;большое;большие||adj|окно|
adj|У него ___ глаза.|He has blue eyes.|голубой|m;f;n;pl|pl|голубой;голубая;голубое;голубые||adj|глаза|
plur|Там стоят новые ___.|There are new tables there.|стол|y;i;a|y|столы;столи;стола||plur||After a hard consonant: -ы.
plur|Где мои ___?|Where are my keys?|ключ|y;i;a|i|ключы;ключи;ключа||plur||Never ы after ч: ключи.
plur|Все ___ закрыты.|All the windows are closed.|окно|y;i;a|a|окны;окни;окна||plur||Neuter -о → -а.
plur|Это мои ___.|These are my books.|книга|y;i;a|i|книгы;книги;книга||plur||After к: -и.
plur|Эти ___ очень старые.|These houses are very old.|дом|y;i;a|a|домы;доми;дома||plur||дом is one of the masculine nouns with -а: дома.
plur|Эти ___ дорогие.|These cars are expensive.|машина|y;i;a|y|машины;машини;машина||plur||
plur|В Москве есть интересные ___.|There are interesting museums in Moscow.|музей|y;i;a|i|музеы;музеи;музея||plur||-й → -и.
plur|Мои ___ тоже студентки.|My friends are students too.|подруга|y;i;a|i|подругы;подруги;подруга||plur||After г: -и.
plur|Наши ___ большие.|Our rooms are big.|комната|y;i;a|y|комнаты;комнати;комната||plur||
plur|На столе лежат ___.|There are letters on the table.|письмо|y;i;a|a|письмы;письми;письма||plur||
conj1|Что ты ___ вечером?|What are you doing this evening?|делать|ya;ty;on;vy|ty|делаю;делаешь;делает;делаете||conj1|ты|
conj1|Я не ___, где он живёт.|I don’t know where he lives.|знать|ya;ty;on;oni|ya|знаю;знаешь;знает;знают||conj1|Я|
conj1|Мы ___ в банке.|We work in a bank.|работать|ya;on;my;oni|my|работаю;работает;работаем;работают||conj1|Мы|
conj1|Вы ___ по-русски?|Do you understand Russian?|понимать|ty;my;vy;oni|vy|понимаешь;понимаем;понимаете;понимают||conj1|Вы|
conj1|Они ___ в Казани.|They live in Kazan.|жить|ya;ty;on;oni|oni|живу;живёшь;живёт;живут||conj1|Они|жить: жив- in every form, endings with ё: живу, живёшь, живут.
conj1|Она ___ письмо.|She is writing a letter.|писать|ya;ty;on;oni|on|пишу;пишешь;пишет;пишут||conj1|Она|писать changes с to ш in every form: пишу, пишет.
conj1|Что вы ___?|What are you reading?|читать|ya;on;vy;oni|vy|читаю;читает;читаете;читают||conj1|вы|
conj1|Я ___ кофе без сахара.|I drink coffee without sugar.|пить|ya;ty;on;oni|ya|пью;пьёшь;пьёт;пьют||conj1|Я|пить: пью, пьёшь, пьют.
conj1|Ты ___ танцевать?|Can you dance?|уметь|ya;ty;on;my|ty|умею;умеешь;умеет;умеем||conj1|Ты|
conj1|Мы ___ домой.|We’re going home.|идти|ya;on;my;oni|my|иду;идёт;идём;идут||conj1|Мы|
conj2|Я ___ по-английски.|I speak English.|говорить|ya;ty;on;oni|ya|говорю;говоришь;говорит;говорят||conj2|Я|
conj2|Ты ___ футбол?|Do you like football?|любить|ya;ty;on;my|ty|люблю;любишь;любит;любим||conj2|Ты|The extra л appears only in the я form: люблю, but любишь.
conj2|Я тебя не ___.|I can’t see you.|видеть|ya;ty;on;vy|ya|вижу;видишь;видит;видите||conj2|Я|д changes to ж only in the я form: вижу, видишь.
conj2|Они ___ телевизор.|They are watching TV.|смотреть|ya;on;my;oni|oni|смотрю;смотрит;смотрим;смотрят||conj2|Они|
conj2|Сколько ___ билет?|How much is the ticket?|стоить|ya;ty;on;oni|on|стою;стоишь;стоит;стоят||conj2|билет|билет is the subject: он form.
conj2|Мы ___ русский язык.|We are learning Russian.|учить|ya;ty;my;oni|my|учу;учишь;учим;учат||conj2|Мы|After ч: учу and учат.
conj2|Вы ___ по-немецки?|Do you speak German?|говорить|ty;my;vy;oni|vy|говоришь;говорим;говорите;говорят||conj2|Вы|
conj2|Я ___ маме каждый день.|I call my mum every day.|звонить|ya;on;my;oni|ya|звоню;звонит;звоним;звонят||conj2|Я|
conj2|Я ___ ужин.|I’m making dinner.|готовить|ya;ty;on;oni|ya|готовлю;готовишь;готовит;готовят||conj2|Я|An л appears in the я form: готовлю.
conj2|Он ___ в кресле.|He is sitting in the armchair.|сидеть|ya;ty;on;oni|on|сижу;сидишь;сидит;сидят||conj2|Он|
want|Я ___ чай.|I want tea.|хотеть|ya;ty;on;my|ya|хочу;хочешь;хочет;хотим||want|Я|
want|Что вы ___?|What would you like?|хотеть|ty;on;vy;oni|vy|хочешь;хочет;хотите;хотят||want|вы|
want|Мы ___ поехать в Петербург.|We want to go to St Petersburg.|хотеть|ya;on;my;oni|my|хочу;хочет;хотим;хотят||want|Мы|
want|Ты ___ мне помочь?|Can you help me?|мочь|ya;ty;on;oni|ty|могу;можешь;может;могут||want|Ты|
want|Я не ___ прийти сегодня.|I can’t come today.|мочь|ya;ty;on;my|ya|могу;можешь;может;можем||want|Я|
want|Они не ___ найти улицу.|They can’t find the street.|мочь|ya;on;vy;oni|oni|могу;может;можете;могут||want|Они|
want|Она ___ стать врачом.|She wants to become a doctor.|хотеть|ya;ty;on;oni|on|хочу;хочешь;хочет;хотят||want|Она|
want|Вы не ___ сказать, где метро?|Could you tell me where the metro is?|мочь|ty;my;vy;oni|vy|можешь;можем;можете;могут||want|Вы|A polite question: Вы не можете…?
past|Анна вчера ___ дома.|Anna was at home yesterday.|быть|m;f;n;pl|f|был;была;было;были||past|Анна|
past|Где ты ___ вчера, Иван?|Where were you yesterday, Ivan?|быть|m;f;n;pl|m|был;была;было;были||past|Иван|ты is Ivan, a man: был.
past|Вчера ___ холодно.|It was cold yesterday.|быть|m;f;n;pl|n|был;была;было;были||past|холодно|No subject (it was cold): the neuter -о.
past|Мы ___ в театре.|We were at the theatre.|быть|m;f;n;pl|pl|был;была;было;были||past|Мы|
past|Папа ___ газету.|Dad was reading the paper.|читать|m;f;n;pl|m|читал;читала;читало;читали||past|Папа|
past|Дети ___ во дворе.|The children were playing in the yard.|играть|m;f;n;pl|pl|играл;играла;играло;играли||past|Дети|
past|Мама ___ ужин.|Mum was making dinner.|готовить|m;f;n;pl|f|готовил;готовила;готовило;готовили||past|Мама|
past|Письмо ___ на столе.|The letter was lying on the table.|лежать|m;f;n;pl|n|лежал;лежала;лежало;лежали||past|Письмо|
past|Вы ___ в Сочи?|Have you been to Sochi?|быть|m;f;n;pl|pl|был;была;было;были||past|Вы|вы always takes -ли, even when you speak to one person.
past|Маша, ты ___ этот фильм?|Masha, have you seen this film?|смотреть|m;f;n;pl|f|смотрел;смотрела;смотрело;смотрели||past|Маша|ты is Masha, a woman: смотрела.
u|У ___ есть брат.|I have a brother.|я|G;N;D|G|меня;я;мне||u|У|After у: the genitive.
u|У ___ есть машина?|Do you have a car?|ты|G;N;D|G|тебя;ты;тебе||u|У|
u|У ___ есть собака.|He has a dog.|он|G;N;D|G|него;он;ему||u|У|After a preposition, его becomes него.
u|У ___ две сестры.|She has two sisters.|она|G;N;D|G|неё;она;ей||u|У|
u|У ___ нет времени.|We don’t have time.|мы|G;N;D|G|нас;мы;нам||u|У|
u|У меня нет ___.|I don’t have a car.|машина|G;N;A|G|машины;машина;машину||u|нет|нет + genitive: машины.
u|У нас нет ___.|We have no bread.|хлеб|G;N;D|G|хлеба;хлеб;хлебу||u|нет|
u|У вас есть ___?|Do you have any questions?|вопросы|N;G|N|вопросы;вопросов||u|есть|After есть the thing you have stays in the nominative.
u|У ___ много друзей.|They have a lot of friends.|они|G;N;D|G|них;они;им||u|У|
u|Сегодня у меня нет ___.|I have no lesson today.|урок|G;N;D|G|урока;урок;уроку||u|нет|
`
});
