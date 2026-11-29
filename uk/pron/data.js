/* Займенники і підрядні речення: personal pronouns (мене, у нього), який, ніхто не, хтось / будь-хто, що / щоб / чи / якщо / якби.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-pron', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Pronouns right',
  kinds: [],
  topics: {
    pers: 'Особові займенники · мене, мені, у нього, з нею',
    rel: 'який · яку ти бачив, у якому я живу',
    neg: 'Заперечення · ніхто не, нічого не, ніколи не',
    indef: 'хтось or будь-хто · щось, десь, будь-коли',
    conj: 'що, щоб, чи, якщо, якби'
  },
  levels: { pers: 'A2', rel: 'B1', neg: 'A2', indef: 'B1', conj: 'B1' },
  subs: {
    pers: [['plain', 'мене, тобі, їх', 'pers'], ['n', 'After a preposition: у нього, з нею', 'pers_n']],
    conj: [['that', 'що, щоб, чи', 'c_shcho c_shchob c_chy'], ['if', 'якщо or якби', 'c_yakshcho c_yakby']]
  },
  opts: {
    N: { name: 'Називний · Nominative', use: 'the subject of its clause: я, ти, він; який' },
    G: { name: 'Родовий · Genitive', use: 'after у, до, без, біля, від, для; after немає: мене, його / нього, яких' },
    D: { name: 'Давальний · Dative', use: 'to whom; мені подобається: мені, йому, їй, яким' },
    A: { name: 'Знахідний · Accusative', use: 'the direct object; про + …: мене, його / нього, її / неї, яку' },
    I: { name: 'Орудний · Instrumental', use: 'with з and as a tool: мною, ним, нею, ними, яким' },
    L: { name: 'Місцевий · Locative', use: 'after у / в, на: (у) мені, ньому, ній, якому' },
    nikhto: { name: 'ніхто · nobody', use: 'ніхто, нікого, нікому, ніким; ні з ким' },
    nishcho: { name: 'ніщо, нічого · nothing', use: 'нічого (object and after не), нічим' },
    nide: { name: 'ніде · nowhere (where)', use: 'ніде = in no place' },
    nikudy: { name: 'нікуди · nowhere (where to)', use: 'нікуди = to no place' },
    nikoly: { name: 'ніколи · never', use: 'ніколи не' },
    niyakyi: { name: 'ніякий · no … at all', use: 'ніякий, ніяка, ніяких agrees with the noun' },
    s: { name: '-сь · some', use: 'хтось, щось, десь, колись: a particular one the speaker doesn’t know or name' },
    bud: { name: 'будь- · any', use: 'будь-хто, будь-що, будь-де, будь-коли: any at all, it doesn’t matter which' },
    shcho: { name: 'що · that', use: 'what someone says, knows, thinks: знаю, що …' },
    shchob: { name: 'щоб · so that, to', use: 'after want, ask (+ past tense); purpose (+ infinitive)' },
    chy: { name: 'чи · whether', use: 'a yes / no question inside a sentence' },
    yakshcho: { name: 'якщо · if (real)', use: 'a real condition, with the present or future' },
    yakby: { name: 'якби · if (unreal)', use: 'an imagined condition, with the past tense and б / би' }
  },
  rules: {
    pers: ['Personal pronouns in the cases', 'я: мене, мені, мною; ти: тебе, тобі, тобою; він: його, йому, ним; вона: її, їй, нею; ми: нас, нам, нами; ви: вас, вам, вами; вони: їх, їм, ними.', 'Подзвони мені завтра.'],
    pers_n: ['After a preposition: н-', 'After a preposition, він, вона, воно, вони add н-: у нього, до неї, з ним, з нею, про неї, у них, з ними. Without a preposition: його, її, їх.', 'Як у нього справи?'],
    rel_case: ['який: gender from the noun, case from the clause', 'який takes its gender and number from the noun it refers to, and its case from its job in its own clause: дівчина, яку ти бачив (object → accusative); місто, у якому я народився (у + locative); люди, яким ми допомогли (допомагати + dative).', 'Дівчина, яку ти бачив, — моя сестра.'],
    neg: ['Double negation: ніхто не …', 'ні- words always come with не before the verb: Ніхто не прийшов. Я нічого не бачив. Я ніколи не був у Франції. They decline (нікого, нікому, нічим), and with a preposition they split: ні з ким, ні про що.', 'Я нічого не бачив.'],
    indef_s: ['-сь: some (unknown)', 'хтось, щось, десь, колись, кудись, якийсь: a particular person, thing, place or time that the speaker doesn’t know or doesn’t name.', 'Хтось дзвонив тобі вранці.'],
    indef_bud: ['будь-: any (free choice)', 'будь-хто, будь-що, будь-де, будь-коли, будь-куди, будь-який: any at all, it doesn’t matter which. хто-небудь, що-небудь are close, mostly in questions and requests.', 'Візьми будь-яку книжку.'],
    c_shcho: ['що: that', 'що introduces what someone says, knows or thinks: Я знаю, що він прийде.', 'Він сказав, що запізниться.'],
    c_shchob: ['щоб: so that, want someone to', 'щоб + the past tense after wanting, asking and demanding (Я хочу, щоб ти прийшов); щоб + infinitive for a purpose with the same subject (Я прийшов, щоб допомогти).', 'Я хочу, щоб ти прийшов.'],
    c_chy: ['чи: whether', 'чи turns a yes / no question into part of a sentence: Я не знаю, чи він прийде. Спитай, чи він має час.', 'Я не знаю, чи він прийде.'],
    c_yakshcho: ['якщо: if (real)', 'якщо for a real condition, with the present or future: Якщо буде дощ, ми залишимося вдома.', 'Якщо буде дощ, ми залишимося вдома.'],
    c_yakby: ['якби: if (unreal)', 'якби + the past tense for an imagined condition, with б / би in the main clause: Якби я мав час, я б допоміг. On its own: if only (Якби ти знав!).', 'Якби я мав час, я б тобі допоміг.']
  },
  data: `
pers|Я ___ добре чую.|I can hear you well.|ти|N;G;D;A;I|A|тебе;тобі;ти;тобою||pers|чую|
pers|Подзвони ___ завтра.|Call me tomorrow.|я|N;G;D;A;I|D|мені;мене;я;мною||pers|Подзвони|
pers|Мама попросила ___ допомогти.|Mum asked me to help.|я|N;G;D;A;I|A|мене;мені;я;мною||pers|попросила|
pers|___ подобається ця музика.|I like this music.|я|N;G;D;A;I|D|Мені;Мене;Я;Мною||pers|подобається|
pers|Скажи ___, що я прийду.|Tell her I’ll come.|вона|N;G;D;A;I|D|їй;її;ній;неї||pers|Скажи|
pers|Я дав ___ свою адресу.|I gave him my address.|він|N;G;D;A;I|D|йому;його;ньому;нього||pers|дав|
pers|Я знаю ___ дуже давно.|I’ve known them for ages.|вони|N;G;D;A;I|A|їх;них;їм;ними||pers|знаю|No preposition: їх.
pers|Ходи з ___!|Come with us!|ми|N;G;D;A;I|I|нами;нас;нам;ми||pers|Ходи з|
pers|Без ___ ми не впораємося.|We won’t manage without you.|ви|N;G;D;A;I|G|вас;вам;ви;вами||pers|Без|
pers|Що з ___? Ти захворів?|What’s wrong with you? Are you ill?|ти|N;G;D;A;I|I|тобою;тебе;тобі;ти||pers|Що з|
pers|Вони розмовляли про ___.|They were talking about us.|ми|N;G;D;A;I|A|нас;нам;нами;ми||pers|розмовляли про|
pers|Я давно не бачила Андрія. Як у ___ справи?|I haven’t seen Andrii for ages. How is he?|він|N;G;D;A;I|G|нього;його;ньому;ним||pers_n|Як у|After a preposition: н-. у нього, but його немає.
pers|Олена — моя подруга. Я часто думаю про ___.|Olena is my friend. I often think about her.|вона|N;G;D;A;I|A|неї;її;ній;нею||pers_n|думаю про|
pers|Де діти? Я хочу поговорити з ___.|Where are the children? I want to talk to them.|вони|N;G;D;A;I|I|ними;їх;ним;них||pers_n|поговорити з|
pers|Це Тарас. Ми з ___ давні друзі.|This is Taras. He and I are old friends.|він|N;G;D;A;I|I|ним;його;йому;нього||pers_n|Ми з|
pers|Ми їдемо до ___ в гості.|We’re going to visit them.|вони|N;G;D;A;I|G|них;їх;ним;ними||pers_n|їдемо до|
pers|Я сиджу біля ___ на уроках.|I sit next to him in lessons.|він|N;G;D;A;I|G|нього;його;йому;ним||pers_n|біля|
rel|Це мій друг, ___ живе в Одесі.|This is my friend who lives in Odesa.|який|N;G;D;A;I;L|N|який;якого;якому;яким||rel_case|живе|
rel|Дівчина, ___ ти бачив, — моя сестра.|The girl you saw is my sister.|яка|N;G;D;A;I;L|A|яку;яка;якої;якій||rel_case|ти бачив|
rel|Фільм, ___ ми дивилися вчора, був нудний.|The film we watched yesterday was boring.|який|N;G;D;A;I;L|A|який;якого;якому;яким||rel_case|ми дивилися|Things: accusative = nominative.
rel|Місто, у ___ я народився, дуже маленьке.|The town I was born in is very small.|яке|N;G;D;A;I;L|L|якому;яке;якого;яким||rel_case|у|
rel|Це будинок, в ___ ми живемо вже десять років.|This is the house we’ve lived in for ten years.|який|N;G;D;A;I;L|L|якому;який;якого;яким||rel_case|в|
rel|Хлопець, з ___ я розмовляла, — студент.|The boy I was talking to is a student.|який|N;G;D;A;I;L|I|яким;який;якого;якому||rel_case|з|
rel|Ось ручка, ___ я підписав договір.|Here’s the pen I signed the contract with.|яка|N;G;D;A;I;L|I|якою;яка;яку;якої||rel_case|підписав|
rel|Люди, ___ ми допомогли, дуже вдячні.|The people we helped are very grateful.|які|N;G;D;A;I;L|D|яким;які;яких;якими||rel_case|ми допомогли|
rel|Жінка, ___ я подарував квіти, — моя мама.|The woman I gave the flowers to is my mum.|яка|N;G;D;A;I;L|D|якій;яка;яку;якої||rel_case|подарував|
rel|Це людина, без ___ я не уявляю свого життя.|This is a person I can’t imagine my life without.|яка|N;G;D;A;I;L|G|якої;яка;якій;яку||rel_case|без|
rel|Студенти, ___ немає на уроці, отримають завдання поштою.|Students who aren’t in class will get the task by email.|які|N;G;D;A;I;L|G|яких;які;яким;якими||rel_case|немає|
rel|Ось книжка, про ___ я тобі розповідав.|Here’s the book I told you about.|яка|N;G;D;A;I;L|A|яку;яка;якій;якої||rel_case|про|
neg|___ не прийшов на урок.|Nobody came to the lesson.||nikhto;nishcho;nide;nikoly|nikhto|Ніхто;Ніщо;Ніде;Ніколи||neg|не прийшов|
neg|Не кажи про це ___!|Don’t tell anyone about it!||nikhto;nishcho;nide;nikoly|nikhto|нікому;ніхто;нікого;ніким||neg|Не кажи|казати кому: нікому.
neg|Я ___ не знаю в цьому місті.|I don’t know anyone in this city.||nikhto;nishcho;nide;nikoly|nikhto|нікого;ніхто;нікому;нічого||neg|не знаю|
neg|Він ні з ___ не розмовляє.|He doesn’t talk to anybody.||nikhto;nishcho;nide;nikoly|nikhto|ким;кого;кому;хто||neg|ні з|With a preposition the ні- word splits: ні з ким.
neg|Я ___ не бачив.|I didn’t see anything.||nikhto;nishcho;nide;nikoly|nishcho|нічого;ніхто;ніде;ніколи||neg|не бачив|
neg|Я ___ не боюся.|I’m not afraid of anything.||nikhto;nishcho;nide;nikoly|nishcho|нічого;ніщо;нічим;ніде||neg|не боюся|
neg|Він ___ не цікавиться.|He isn’t interested in anything.||nikhto;nishcho;nide;nikoly|nishcho|нічим;нічого;ніщо;нікого||neg|не цікавиться|цікавитися + instrumental: нічим.
neg|___ не трапилося, не хвилюйся.|Nothing happened, don’t worry.||nikhto;nishcho;nide;nikoly|nishcho|Нічого;Ніхто;Ніде;Ніколи||neg|не трапилося|
neg|Я ___ не був у Франції.|I’ve never been to France.||nikoly;nikudy;nide;nikhto|nikoly|ніколи;нікуди;ніде;ніхто||neg|не був|
neg|Ми ___ не їдемо цього літа.|We aren’t going anywhere this summer.||nikoly;nikudy;nide;nishcho|nikudy|нікуди;ніде;ніколи;нічого||neg|не їдемо|
neg|Я ___ не можу знайти свої ключі.|I can’t find my keys anywhere.||nikoly;nikudy;nide;nikhto|nide|ніде;нікуди;ніколи;ніхто||neg|не можу знайти|
neg|У нас немає ___ проблем.|We have no problems at all.||niyakyi;nikhto;nishcho;nide|niyakyi|ніяких;ніякі;нікого;нічого||neg|проблем|
indef|___ дзвонив тобі вранці.|Someone phoned you this morning.||s;bud|s|Хтось;Будь-хто;Ніхто;Дехто||indef_s|дзвонив|
indef|___ залишив тут свою парасольку.|Somebody has left their umbrella here.||s;bud|s|Хтось;Будь-хто;Ніхто;Хто-небудь||indef_s|залишив|
indef|Я ___ бачив цього чоловіка.|I’ve seen this man somewhere.||s;bud|s|десь;будь-де;ніде;де-небудь||indef_s|бачив|
indef|___ ти зрозумієш.|Some day you’ll understand.||s;bud|s|Колись;Будь-коли;Ніколи;Деколи||indef_s|зрозумієш|
indef|Мені треба ___ поїсти.|I need to eat something.||s;bud|s|щось;будь-що;ніщо;нічого||indef_s|поїсти|
indef|Він ___ сказав, але я не почув.|He said something, but I didn’t hear it.||s;bud|s|щось;будь-що;ніщо;що-небудь||indef_s|не почув|
indef|Візьми ___ книжку, яку хочеш.|Take any book you like.||s;bud|bud|будь-яку;якусь;деяку;ніяку||indef_bud|яку хочеш|
indef|Можеш подзвонити мені ___, я не сплю.|You can call me any time, I’m awake.||s;bud|bud|будь-коли;колись;ніколи;деколи||indef_bud|я не сплю|
indef|Це ___ знає!|Anybody knows that!||s;bud|bud|будь-хто;хтось;ніхто;дехто||indef_bud|знає|
indef|Я готовий поїхати ___ — хоч на край світу.|I’m ready to go anywhere — even to the end of the world.||s;bud|bud|будь-куди;кудись;нікуди;деінде||indef_bud|хоч на край світу|
conj|Я знаю, ___ він прийде.|I know he’ll come.||shcho;shchob;chy;yakshcho;yakby|shcho|що;щоб;чи;якщо||c_shcho|знаю|
conj|Він сказав, ___ запізниться.|He said he’d be late.||shcho;shchob;chy;yakshcho;yakby|shcho|що;щоб;чи;якби||c_shcho|сказав|
conj|Я хочу, ___ ти прийшов.|I want you to come.||shcho;shchob;chy;yakshcho;yakby|shchob|щоб;що;чи;якщо||c_shchob|хочу|
conj|Мама попросила, ___ я купив хліба.|Mum asked me to buy some bread.||shcho;shchob;chy;yakshcho;yakby|shchob|щоб;що;чи;якщо||c_shchob|попросила|
conj|Я прийшов, ___ допомогти тобі.|I came to help you.||shcho;shchob;chy;yakshcho;yakby|shchob|щоб;що;чи;якщо||c_shchob|допомогти|
conj|Я не знаю, ___ він прийде.|I don’t know whether he’ll come.||shcho;shchob;chy;yakshcho;yakby|chy|чи;щоб;якщо;якби||c_chy|не знаю|
conj|Спитай його, ___ він має час.|Ask him if he has time.||shcho;shchob;chy;yakshcho;yakby|chy|чи;якщо;що;щоб||c_chy|Спитай|
conj|Цікаво, ___ він уже приїхав.|I wonder if he’s arrived yet.||shcho;shchob;chy;yakshcho;yakby|chy|чи;щоб;якщо;якби||c_chy|Цікаво|
conj|___ буде дощ, ми залишимося вдома.|If it rains, we’ll stay at home.||shcho;shchob;chy;yakshcho;yakby|yakshcho|Якщо;Якби;Щоб;Чи||c_yakshcho|буде дощ|
conj|___ ти не проти, я відчиню вікно.|If you don’t mind, I’ll open the window.||shcho;shchob;chy;yakshcho;yakby|yakshcho|Якщо;Якби;Щоб;Чи||c_yakshcho|відчиню|
conj|___ я мав час, я б тобі допоміг.|If I had time, I’d help you.||shcho;shchob;chy;yakshcho;yakby|yakby|Якби;Якщо;Щоб;Що||c_yakby|я б|
conj|___ ти знав, як я сумую!|If only you knew how much I miss you!||shcho;shchob;chy;yakshcho;yakby|yakby|Якби;Якщо;Що;Чи||c_yakby|знав|
`
});
