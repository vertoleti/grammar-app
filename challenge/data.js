/* Harder tasks for Russian. Format: see shared/challenge.js. */
window.CHALLENGE = {
  id: 'chal',
  topics: {
    mixcase: 'Several cases at once',
    verbs: 'Aspect, tense and motion together',
    numbers: 'Numbers in full sentences',
    rewrite: 'Rewrite: participles, verbal adverbs, reported speech',
    fix: 'Find the mistake'
  },
  levels: { mixcase: 'B1', verbs: 'B1', numbers: 'B2', rewrite: 'B2', fix: 'B1' },
  data: `
= mixcase | B1 | gaps
> Я подарил {1} {2} о {3}.
~ I gave my older brother a new book about Russian history.
1 | старшему брату | cases:Dative | The receiver of подарить is in the dative. | старшего брата = case:Genitive ; старший брат = case:Nominative ; старшим братом = case:Instrumental
2 | новую книгу | cases:Accusative | The thing given is the direct object: accusative, -ую / -у. | новая книга = case:Nominative ; новой книги = case:Genitive ; новой книгой = case:Instrumental
3 | русской истории | cases:Prepositional | о (“about”) takes the prepositional. | русская история = case:Nominative ; русскую историю = case:Accusative ; русской историей = case:Instrumental

= mixcase | B1 | gaps
> В субботу мы ездили к {1} на {2} и видели там много {3}.
~ On Saturday we went to see Grandma at the dacha and saw lots of birds there.
1 | бабушке | prep:Dative | к + dative: to someone’s place. | бабушку = case:Accusative ; бабушки = case:Genitive ; бабушкой = case:Instrumental
2 | дачу | prep:Accusative | Direction (куда?): на + accusative. | даче = case:Prepositional ; дача = case:Nominative ; дачи = case:Genitive
3 | птиц | numbers:Genitive plural | After много the noun is genitive plural; птица has no ending: птиц. | птицы = num:Nominative plural ; птицам = case:Dative ; птицах = case:Prepositional

= mixcase | B1 | gaps
> Мой друг познакомил меня со {1}, {2} работает {3}.
~ My friend introduced me to his sister, who works as a doctor.
1 | своей сестрой | pron:свой, Instrumental | The sister belongs to the subject (друг): свой. с(о) + instrumental. | его сестрой = svoj:его ; своей сестре = case:Dative ; свою сестру = case:Accusative
2 | которая | pron:Nominative | который is the subject of работает: nominative, feminine like сестра. | которой = case:Instrumental ; которую = case:Accusative ; который = agree:masculine
3 | врачом | cases:Instrumental | A job after работать: instrumental. | врач = case:Nominative ; врача = case:Genitive ; врачу = case:Dative

= mixcase | B1 | gaps
> У {1} нет {2}, поэтому он часто просит {3} подвезти его.
~ My brother has no car, so he often asks the neighbour to give him a lift.
1 | моего брата | cases:Genitive | у + genitive for the owner. | мой брат = case:Nominative ; моему брату = case:Dative ; моим братом = case:Instrumental
2 | машины | cases:Genitive | нет + genitive. | машина = case:Nominative ; машину = case:Accusative ; машиной = case:Instrumental
3 | соседа | cases:Accusative | The person asked is the object; animate masculine: accusative = genitive. | сосед = anim:inanimate form ; соседу = case:Dative ; соседом = case:Instrumental

= mixcase | B1 | gaps
> Мы живём в {1} недалеко от {2}, рядом с {3}.
~ We live in a big house not far from the centre, next to a park.
1 | большом доме | cases:Prepositional | Where? в + prepositional. | большой дом = case:Accusative ; большого дома = case:Genitive ; большим домом = case:Instrumental
2 | центра | prep:Genitive | от + genitive. | центр = case:Nominative ; центре = case:Prepositional ; центру = case:Dative
3 | парком | prep:Instrumental | рядом с + instrumental. | парк = case:Accusative ; парка = case:Genitive ; парке = case:Prepositional

= mixcase | B2 | gaps
> Я часто вспоминаю {1}, с {2} мы учились в {3}.
~ I often think of the guys I went to school with.
1 | тех ребят | cases:Accusative | Animate plural: accusative = genitive. | те ребята = anim:inanimate form ; тем ребятам = case:Dative ; теми ребятами = case:Instrumental
2 | которыми | pron:Instrumental | с + instrumental; plural like ребята. | которые = case:Nominative ; которых = case:Genitive ; которым = case:Dative
3 | одной школе | cases:Prepositional | Where? в + prepositional. | одну школу = case:Accusative ; одна школа = case:Nominative ; одной школой = case:Instrumental

= mixcase | B1 | gaps
> Анна позвонила {1} и попросила {2} помочь {3} с переездом.
~ Anna called her friend and asked her friend’s husband to help them with the move.
1 | подруге | cases:Dative | звонить + dative. | подругу = case:Accusative ; подруги = case:Genitive ; подругой = case:Instrumental
2 | её мужа | pron:его / её, Accusative | The husband is the friend’s, not Anna’s: её. The object of попросить: accusative, animate. | своего мужа = svoj:свой ; её муж = anim:inanimate form ; её мужу = case:Dative
3 | им | cases:Dative | помогать + dative. | их = case:Accusative ; ими = case:Instrumental ; они = case:Nominative

= mixcase | B1 | gaps
> Преподаватель объяснил {1} новое правило и дал {2} несколько {3}.
~ The teacher explained the new rule to the students and gave us a few examples.
1 | студентам | cases:Dative | The receiver of объяснить: dative plural -ам. | студентов = case:Genitive ; студенты = case:Nominative ; студентами = case:Instrumental
2 | нам | cases:Dative | The receiver of дать: dative. | нас = case:Accusative ; нами = case:Instrumental ; мы = case:Nominative
3 | примеров | numbers:Genitive plural | After несколько: genitive plural. | примера = num:Genitive singular ; примеры = num:Nominative plural ; примерам = case:Dative

= verbs | B1 | gaps
> Вчера я {1} письмо два часа и наконец {2} его.
~ Yesterday I spent two hours writing the letter and finally finished it.
1 | писал | aspect:imperfective | A process that lasted (два часа): imperfective. | написал = aspect:perfective ; пишу = tense:present ; напишу = tense:future
2 | написал | aspect:perfective | One finished result (наконец): perfective. | писал = aspect:imperfective ; напишу = tense:future ; пишу = tense:present

= verbs | B1 | gaps
> Каждое утро он {1} на работу пешком, но сегодня {2} на такси.
~ Every morning he walks to work, but today he went by taxi.
1 | ходит | vom:ходить | Repeated trips: ходить. On foot (пешком), not ездить. | идёт = vom:идти (one trip) ; ездит = vom:ездить (by transport) ; ходил = tense:past
2 | поехал | vom:поехать | One trip by transport, today: поехал (set off). | ездил = vom:ездить (round trip) ; пошёл = vom:on foot ; едет = tense:present

= verbs | B1 | gaps
> Когда я {1} домой, я {2} старого друга.
~ As I was walking home, I met an old friend.
1 | шёл | vom:идти, past | One direction, in progress (the background): шёл. | ходил = vom:ходить ; пошёл = aspect:perfective ; иду = tense:present
2 | встретил | aspect:perfective | One event that happened during the walk: perfective. | встречал = aspect:imperfective ; встречу = tense:future ; встречаю = tense:present

= verbs | B1 | gaps
> Завтра я {1} тебе, как только {2} домой.
~ Tomorrow I’ll call you as soon as I get home.
1 | позвоню | aspect:perfective future | One action in the future: perfective. | звоню = tense:present ; буду звонить = aspect:imperfective ; позвонил = tense:past
2 | приду | vom:при- (arrive) | Arriving: при-; one completed action in the future: perfective. | прихожу = aspect:imperfective ; уйду = vprefix:у- (leave) ; пойду = vprefix:по- (set off)

= verbs | B1 | gaps
> Не {1} эту книгу, она скучная. — Поздно, я её уже {2} за два дня.
~ Don’t read this book, it’s boring. — Too late, I read it in two days.
1 | читай | aspect:imperfective imperative | A negative imperative (don’t …) is usually imperfective. | прочитай = aspect:perfective ; читаешь = tense:present ; прочитаешь = tense:future
2 | прочитала / прочитал | aspect:perfective | за два дня (finished within a time): perfective. | читала = aspect:imperfective ; читаю = tense:present ; прочитаю = tense:future

= verbs | B1 | gaps
> Он {1} из комнаты, {2} дверь и {3} по лестнице.
~ He came out of the room, shut the door and went down the stairs.
1 | вышел | vom:вы- (out of) | Leaving a room: вы- + из. | вошёл = vprefix:в- (into) ; выходил = aspect:imperfective ; прошёл = vprefix:про- (past, through)
2 | закрыл | aspect:perfective | A chain of finished actions: perfective. | закрывал = aspect:imperfective ; закроет = tense:future ; закрыт = short:short participle
3 | спустился | aspect:perfective, -ся | спуститься (to go down) needs -ся here: there is no object. | спускался = aspect:imperfective ; спустил = sya:missing -ся ; спустится = tense:future

= verbs | B1 | gaps
> Летом мы {1} в Италию. Мы {2} там две недели и каждый день {3} на море.
~ In summer we went to Italy. We were there two weeks and went to the sea every day.
1 | ездили | vom:ездить (round trip) | A trip there and back in the past: ездили. | ехали = vom:ехать (one way, in progress) ; ходили = vom:on foot ; ездим = tense:present
2 | были | aspect:past of быть | Past: были. | будем = tense:future ; бывали = aspect:repeated ; есть = tense:present
3 | ходили | vom:ходить (repeated) | Every day, there and back: ходили. | шли = vom:идти (one way) ; пошли = vom:set off once ; ходим = tense:present

= verbs | B1 | gaps
> Если ты {1} задание до пятницы, мы {2} в кино.
~ If you finish the task by Friday, we’ll go to the cinema.
1 | сделаешь | aspect:perfective future | Russian uses the future after если for the future (English uses the present). | делаешь = tense:present ; будешь делать = aspect:imperfective ; сделал = tense:past
2 | пойдём | vom:пойти (future) | One trip in the future: пойдём. | ходим = vom:ходить ; пошли = tense:past ; будем идти = aspect:imperfective

= numbers | B2 | gaps
> В нашей группе {1} и {2}.
~ Our group has two new (male) students and five new (female) students.
1 | два новых студента | numbers:2–4 | 2–4: noun in the genitive singular, adjective (masculine) in the genitive plural. | два новые студенты = num:Nominative plural ; два новый студент = num:Nominative singular ; два новых студентов = num:Genitive plural
2 | пять новых студенток | numbers:5+ | 5 and above: everything in the genitive plural. | пять новые студентки = num:Nominative plural ; пять новых студентки = num:Genitive singular ; пять новой студентки = num:singular

= numbers | B1 | gaps
> Билет стоит {1}, а у меня только {2}.
~ The ticket costs twenty-one roubles, and I only have eighteen roubles.
1 | двадцать один рубль | numbers:1 | The last word is один: nominative singular. | двадцать один рубля = num:Genitive singular ; двадцать один рублей = num:Genitive plural ; двадцать одного рубля = case:Genitive
2 | восемнадцать рублей | numbers:5+ | 5–20: genitive plural. | восемнадцать рубля = num:Genitive singular ; восемнадцать рубли = num:Nominative plural ; восемнадцать рублях = case:Prepositional

= numbers | B1 | gaps
> Моему деду {1}, а бабушке {2}.
~ My grandfather is eighty-four and my grandmother is seventy-nine.
1 | восемьдесят четыре года | numbers:2–4 | Ends in 4: год → года. | восемьдесят четыре лет = num:Genitive plural ; восемьдесят четыре год = num:Nominative singular ; восемьдесят четыре годов = num:wrong genitive plural
2 | семьдесят девять лет | numbers:5+ | Ends in 9: лет (the genitive plural of год). | семьдесят девять года = num:Genitive singular ; семьдесят девять годов = num:wrong genitive plural ; семьдесят девять год = num:Nominative singular

= numbers | B2 | gaps
> Мы стояли в пробке больше {1}, а потом ехали ещё {2}.
~ We were stuck in traffic for more than two hours, and then drove for another forty minutes.
1 | двух часов | numbers:Genitive | больше + genitive, and the number declines too: двух часов. | два часа = num:numeral not declined ; двух часа = num:Genitive singular ; двумя часами = case:Instrumental
2 | сорок минут | numbers:Accusative (how long) | Duration without a preposition: accusative, which for сорок looks like the nominative. | сорока минут = case:Genitive ; сорок минуты = num:Genitive singular ; сорока минутами = case:Instrumental

= numbers | B1 | gaps
> Я купил {1} яблок и {2} молока.
~ I bought a kilo of apples and two litres of milk.
1 | килограмм | numbers:Accusative | The object of купил: accusative (= nominative for килограмм). | килограмма = num:Genitive singular ; килограммом = case:Instrumental ; килограмме = case:Prepositional
2 | два литра | numbers:2–4 | 2–4 + genitive singular. | два литров = num:Genitive plural ; два литр = num:Nominative singular ; двух литров = case:Genitive

= numbers | C1 | gaps
> В этом городе живёт около {1}.
~ About three hundred thousand people live in this town.
1 | трёхсот тысяч человек | numbers:Genitive | около + genitive: every part of the number declines; after numbers, человек (not людей). | триста тысяч человек = num:numeral not declined ; трёхсот тысяч людей = num:людей after a number ; трёхсот тысячи человек = num:Genitive singular

= numbers | B2 | gaps
> Он позвонил {1} и пригласил их на день рождения.
~ He called five friends and invited them to his birthday party.
1 | пяти друзьям | numbers:Dative | звонить + dative: both the number and the noun are dative. | пять друзьям = num:numeral not declined ; пяти друзей = case:Genitive ; пятью друзьями = case:Instrumental

= rewrite | B2 | transform | Replace the который-clause with a participle.
< Студент, который сдал экзамен, получил стипендию.
> Студент, {1} экзамен, получил стипендию.
~ The student who passed the exam got a grant.
1 | сдавший | advanced:active past participle | The student did the action, in the past: active past participle in -вший, agreeing with студент. | сдающий = part:present participle ; сданный = voice:passive ; сдав = part:verbal adverb

= rewrite | B2 | transform | Replace the который-clause with a participle.
< Книга, которую написал мой дед, вышла в 1990 году.
> Книга, {1} моим дедом, вышла в 1990 году.
~ The book written by my grandfather came out in 1990.
1 | написанная | advanced:passive past participle | The book was written by someone: passive past participle -нн-, feminine nominative like книга. | написавшая = voice:active ; написанную = agree:Accusative ; написанный = agree:masculine

= rewrite | B2 | transform | Use a verbal adverb.
< Когда он вернулся домой, он сразу лёг спать.
> {1} домой, он сразу лёг спать.
~ Having come home, he went straight to bed.
1 | Вернувшись | advanced:perfective verbal adverb | A finished action before the main one: perfective verbal adverb -вшись. | Возвращаясь = aspect:imperfective verbal adverb ; Вернувшийся = part:participle ; Вернулся = part:a normal verb

= rewrite | B2 | transform | Use a verbal adverb.
< Он слушал музыку и одновременно читал газету.
> {1} музыку, он читал газету.
~ Listening to music, he read the paper.
1 | Слушая | advanced:imperfective verbal adverb | At the same time as the main action: imperfective verbal adverb -я. | Послушав = aspect:perfective (before) ; Слушающий = part:participle ; Слушав = form:wrong form

= rewrite | B2 | transform | Replace the который-clause with a participle.
< Мы живём в доме, который построили в прошлом веке.
> Мы живём в доме, {1} в прошлом веке.
~ We live in a house built in the last century.
1 | построенном | advanced:passive past participle | Passive participle agreeing with доме: masculine prepositional. | построенный = agree:Nominative ; построившем = voice:active ; построенным = agree:Instrumental

= rewrite | B2 | transform | Put a participle phrase before the noun.
< Девочка, которая играет во дворе, — моя дочь.
> {1} во дворе девочка — моя дочь.
~ The girl playing in the yard is my daughter.
1 | Играющая | advanced:active present participle | She is doing it now: active present participle -щий, feminine. | Игравшая = tense:past participle ; Играя = part:verbal adverb ; Играемая = voice:passive

= rewrite | B1 | transform | Report what he said.
< Он сказал: «Я приду завтра».
> Он сказал, что {1} завтра.
~ He said he would come tomorrow.
1 | придёт | pron:он + future | я becomes он, and Russian keeps the original tense: the future stays future. | пришёл = speech:tense moved back ; приду = speech:person not changed ; придут = agree:plural

= rewrite | B2 | transform | Report the question.
< Она спросила меня: «Ты был в Москве?»
> Она спросила меня, {1} я в Москве.
~ She asked me whether I had been to Moscow.
1 | был ли | pron:ли | A yes/no question → ли, straight after the verb. | если был = mood:если ; ли был = order:ли before the word ; что был = mood:что

= rewrite | B2 | transform | Report the request.
< Мама сказала мне: «Купи хлеба».
> Мама сказала мне, {1} я {2} хлеба.
~ Mum told me to buy some bread.
1 | чтобы | pron:чтобы | A request with a new subject → чтобы. | что = mood:что ; ли = mood:ли ; если = mood:если
2 | купил | pron:past form after чтобы | After чтобы the verb is in the past form. | куплю = mood:future after чтобы ; купи = speech:imperative kept ; купить = form:infinitive

= rewrite | B2 | transform | Make it unreal: “If I had time …”
< У меня нет времени, поэтому я не еду с вами.
> Если бы у меня {1} время, я {2} с вами.
~ If I had time, I would go with you.
1 | было | advanced:если бы + past | Unreal condition: если бы + past form. | есть = mood:real condition ; будет = mood:real future ; было бы = form:бы twice
2 | поехал бы | advanced:past + бы | The result also needs бы + past form. | поеду = mood:real future ; еду = tense:present ; поехал = mood:бы missing

= fix | B1 | fix
> Вчера я позвонил {1} и всё рассказал.
~ Yesterday I called my brother and told him everything.
1 | брату | cases:Dative | звонить + dative. | брата = case:Accusative ; брат = case:Nominative ; братом = case:Instrumental

= fix | B1 | fix
> Мы долго ждали {1}, но она не пришла.
~ We waited a long time for Anna, but she didn’t come.
1 | Анну | cases:Accusative | ждать + a particular person: accusative. | Анне = case:Dative ; Анна = case:Nominative ; Анной = case:Instrumental

= fix | A2 | fix
> У меня нет {1} брата.
~ I don’t have a younger brother.
1 | младшего | cases:Genitive | нет + genitive: the adjective agrees, -его. | младший = case:Nominative ; младшему = case:Dative ; младшим = case:Instrumental

= fix | A2 | fix
> Я вижу {1} каждый день.
~ I see the neighbour every day.
1 | соседа | cases:Accusative | Animate masculine object: accusative = genitive. | сосед = anim:inanimate form ; соседу = case:Dative ; соседом = case:Instrumental

= fix | A2 | fix
> Он {1} в университет каждый день.
~ He goes to university every day.
1 | ходит | vom:ходить | каждый день = repeated trips: ходить. | идёт = vom:идти (one trip) ; ходил = tense:past ; пойдёт = tense:future

= fix | A2 | fix
> В комнате было пять {1}.
~ There were five chairs in the room.
1 | стульев | numbers:Genitive plural | 5+ takes the genitive plural. | стула = num:Genitive singular ; стулья = num:Nominative plural ; стульям = case:Dative

= fix | B1 | fix
> Антон рассказал мне о {1} поездке.
~ Anton told me about his (own) trip.
1 | своей | pron:свой | Anton is the subject and the owner: свой. | его = svoj:его ; своя = case:Nominative ; свою = case:Accusative

= fix | B1 | fix
> Каждое лето я {1} у бабушки.
~ Every summer I had a holiday at my grandmother’s.
1 | отдыхал | aspect:imperfective | Repeated (каждое лето): imperfective. | отдохнул = aspect:perfective ; отдыхаю = tense:present ; отдохну = tense:future

= fix | B2 | fix
> Я хочу, чтобы ты {1} со мной.
~ I want you to come with me.
1 | поехал | pron:past form after чтобы | After чтобы with a new subject: the past form. | поедешь = mood:future after чтобы ; поехать = form:infinitive ; едешь = tense:present

= fix | B1 | fix
> Эта задача {1} той.
~ This task is harder than that one.
1 | труднее | compare:short comparative | Comparing with a genitive (той) needs the short comparative. | более трудная = comp:более + adjective ; самая трудная = comp:superlative ; трудная = comp:no comparison
`
};
