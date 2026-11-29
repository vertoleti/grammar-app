/* Harder tasks for Ukrainian. Format: see shared/challenge.js. Areas get uk- added (cases → uk-cases).
   In a fix task the first wrong option is the mistake shown in the sentence. */
window.CHALLENGE = {
  id: 'uk-chal',
  topics: {
    mix: 'Several rules in one sentence',
    rewrite: 'Rewrite: aspect, cases, numbers, reported speech',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A2 | gaps
> Учора я {1} до {2}, а потім ми разом пішли в {3}.
~ Yesterday I went to see my brother, and then we went to the park together.
1 | ходив | motion:ходив = there and back | A trip there and back in the past: ходив. | йшов = motion:one way, in progress ; піду = tense:future ; ходжу = tense:present
2 | брата | cases:до + genitive | до takes the genitive: до брата. | брат = case:nominative ; братові = case:dative ; братом = case:instrumental
3 | парк | cases:в + accusative (where to) | Where to after a verb of motion: в + accusative. | парку = case:genitive or locative ; парком = case:instrumental ; парки = num:plural

= mix | A2 | gaps
> У моєї {1} є {2} і три {3}.
~ My sister has two cats and three dogs.
1 | сестри | cases:у + genitive | у + genitive for the owner: у моєї сестри. | сестра = case:nominative ; сестрі = case:dative or locative ; сестру = case:accusative
2 | два коти | numbers:2 + nominative plural | 2 takes the nominative plural: два коти. | два кота = num:Russian genitive singular ; дві коти = agree:feminine два ; двох котів = num:genitive plural
3 | собаки | numbers:3 + nominative plural | 3 takes the nominative plural: три собаки. | собак = num:genitive plural ; собака = num:singular ; собаками = case:instrumental

= mix | A2 | gaps
> Олено, ти вже {1} цю книжку? — Ні, я {2} її весь вечір, але ще не {3}.
~ Olena, have you finished reading this book? — No, I was reading it all evening, but haven’t finished yet.
1 | прочитала | aspect:perfective: the result | Asking about the result: perfective. | читала = aspect:imperfective ; прочитав = agree:masculine ; прочитаєш = tense:future
2 | читала | aspect:imperfective: all evening | The process lasted all evening: imperfective. | прочитала = aspect:perfective ; читаю = tense:present ; читав = agree:masculine
3 | дочитала | aspect:perfective: finished | Finishing = a result: perfective (до- = to the end). | дочитувала = aspect:imperfective ; дочитаю = tense:future ; дочитав = agree:masculine

= mix | A2 | gaps
> Я живу {1} Києві, а працюю {2} заводі, тому щодня {3} на роботу метро.
~ I live in Kyiv and work at a factory, so every day I take the metro to work.
1 | у / в | prep:у / в + locative | In a city: у / в + locative. | на = prep:на with a city ; до = prep:до (to) ; з = prep:з (from)
2 | на | prep:на заводі | Factories, the post office, work take на. | в = prep:в with завод ; у = prep:у with завод ; до = prep:до (to)
3 | їжджу | motion:їздити = every day | A habit: різноспрямований їздити, я-form їжджу. | їду = motion:one trip now ; їздю = form:wrong я-form ; ходжу = motion:on foot

= mix | B1 | gaps
> Мені {1} цей фільм, тому я подарую {2} квиток на {3} сеанс.
~ I like this film, so I’ll give my friend a ticket for the evening showing.
1 | подобається | verbs:мені подобається | The film is the subject: подобається (it pleases me). | подобаюся = form:я-form ; люблю = pronoun:needs я, not мені ; подобаються = agree:plural
2 | другові / другу | cases:dative: to whom | подарувати кому: dative. | друга = case:genitive or accusative ; друг = case:nominative ; другом = case:instrumental
3 | вечірній | adj:soft adjective, accusative = nominative | сеанс is masculine and a thing: вечірній. | вечірня = agree:feminine ; вечірнього = case:animate accusative ; вечірнім = case:instrumental

= mix | B1 | gaps
> Якщо ти {1} завтра, ми {2} разом до {3}.
~ If you come tomorrow, we’ll go to Granny’s together.
1 | прийдеш | adv:якщо + future | A real condition: future. | прийшов би = tense:conditional ; приходиш = tense:present ; прийшов = tense:past
2 | поїдемо | adv:future in the main clause | The main clause of a real condition: future. | поїхали б = tense:conditional ; їздимо = motion:habit ; їдемо б = form:wrong conditional
3 | бабусі | cases:до + genitive | до takes the genitive: до бабусі. | бабуся = case:nominative ; бабусю = case:accusative or vocative ; бабусею = case:instrumental

= mix | B1 | gaps
> Тарасе, ти не знаєш, {1} Оксана прийде? Я хочу, {2} вона познайомилася з {3}.
~ Taras, do you know whether Oksana is coming? I want her to meet my parents.
1 | чи | pron:чи = whether | A yes / no question inside a sentence: чи. | що = pronoun:що (that) ; якщо = pronoun:якщо (if, condition) ; щоб = pronoun:щоб
2 | щоб | pron:хочу, щоб + past | Wanting someone else to do something: щоб + past. | що = pronoun:що ; чи = pronoun:чи ; якби = pronoun:якби
3 | моїми батьками | cases:з + instrumental plural | з = together with: instrumental plural. | моїх батьків = case:genitive ; мої батьки = case:nominative ; моїм батькам = case:dative

= mix | B1 | gaps
> Він любить {1} роботу, але {2} не подобається {3} начальник.
~ He loves his work, but he doesn’t like his boss.
1 | свою | adj:свій = his own | The owner is the subject: свою. | його = pronoun:його (someone else’s) ; свій = agree:masculine ; своєї = case:genitive
2 | йому | pron:dative: to him | подобатися кому: йому. | він = case:nominative ; його = case:genitive or accusative ; ним = case:instrumental
3 | його | adj:його when the owner isn’t the subject | The subject is начальник, the owner is he: його. | свій = pronoun:свій (the subject’s own) ; їхній = pronoun:their ; її = pronoun:her

= mix | A2 | gaps
> Нам {1} двадцять {2}, а нашому синові {3}.
~ We’re twenty-five, and our son is two.
1 | по | numbers:по + age for each | “Each of us”: по (нам по двадцять п’ять). | за = prep:за ; на = prep:на ; до = prep:до
2 | п’ять років | numbers:5 + genitive plural | 5 takes the genitive plural: п’ять років. | п’ять роки = num:nominative plural ; п’ять рік = num:singular ; п’ятеро років = num:collective number
3 | два роки | numbers:2 + nominative plural | 2 takes the nominative plural: два роки. | два року = num:Russian genitive singular ; дві роки = agree:feminine ; два років = num:genitive plural

= mix | B2 | gaps
> {1} додому, вона відчинила вікно, бо в кімнаті було {2}, і довго сиділа, {3} на місто.
~ Having come home, she opened the window because it was stuffy in the room, and sat for a long time looking at the city.
1 | Повернувшись | adv:perfective дієприслівник: before | Finished before the main action: -вшись. | Повертаючись = aspect:at the same time ; Повернувши = form:missing -сь ; Повернулася = form:finite verb
2 | душно | adj:adverb after було | It was stuffy: an adverb (state). | душна = agree:adjective ; душне = agree:adjective ; душніше = form:comparative
3 | дивлячись | adv:imperfective дієприслівник: while | At the same time as sitting: -ячи. | подивившись = aspect:perfective ; дивилася = form:finite verb ; дивлячи = form:missing -сь

= rewrite | A2 | transform | Put the sentence in the past tense (the subject is Olena).
< Олена несе важку сумку.
> Олена {1} важку сумку.
~ Olena was carrying a heavy bag.
1 | несла | verbs:past of нести | нести: ніс, несла, несли. | ніс = agree:masculine ; несли = agree:plural ; неслася = form:with -ся

= rewrite | A2 | transform | Put the sentence in the future, keeping the habit.
< Щодня я читаю газету.
> Щодня я {1} газету.
~ I’ll read the paper every day.
1 | буду читати / читатиму | aspect:imperfective future | A habit stays imperfective: буду читати or читатиму. | прочитаю = aspect:perfective ; буду прочитати = form:буду + perfective ; читав = tense:past

= rewrite | B1 | transform | Put the sentence in the plural: two friends.
< У мене є один друг у Львові.
> У мене є {1} у Львові.
~ I have two friends in Lviv.
1 | два друзі | numbers:2 + nominative plural | друг has an irregular plural: друзі; 2 takes the nominative plural. | два друга = num:Russian genitive singular ; два друзів = num:genitive plural ; дві друзі = agree:feminine

= rewrite | B1 | transform | Replace “Andrii” with a pronoun.
< Я давно не розмовляла з Андрієм.
> Я давно не розмовляла з {1}.
~ I haven’t talked to him for a long time.
1 | ним | pron:з + н- form | After a preposition: н-. з ним. | його = pronoun:no н- ; йому = case:dative ; він = case:nominative

= rewrite | B1 | transform | Report what Olena said.
< Олена: «Я працюю в лікарні».
> Олена сказала, що {1} в лікарні.
~ Olena said she worked at a hospital.
1 | працює | adv:reported speech keeps the tense | Ukrainian keeps the tense of the original words. | працювала = tense:English-style shift ; працюю = pronoun:person not changed ; працюватиме = tense:future

= rewrite | B1 | transform | Report Mum’s request.
< Мама: «Купи молока!»
> Мама попросила, щоб я {1} молока.
~ Mum asked me to buy some milk.
1 | купив / купила | adv:щоб + past | A reported request: щоб + past tense. | куплю = tense:future ; купи = form:imperative ; купити = form:infinitive

= rewrite | B2 | transform | Make the sentence impersonal with -но / -то.
< Робітники відремонтували міст.
> Міст {1}.
~ The bridge has been repaired.
1 | відремонтовано | adv:-но / -то | No agent, the object stays: відремонтовано. | відремонтований = form:participle ; відремонтувався = form:-ся ; відремонтували = form:active

= rewrite | B2 | transform | Turn the first clause into a дієприслівник.
< Коли він закінчив роботу, він пішов додому.
> {1} роботу, він пішов додому.
~ Having finished work, he went home.
1 | Закінчивши | adv:-вши: before | Finished before the main verb, same subject: -вши. | Закінчуючи = aspect:at the same time ; Закінчив = form:finite verb ; Закінчений = form:participle

= fix | A1 | fix
> Я живу {1} Україні вже два роки.
~ I’ve lived in Ukraine for two years.
1 | в / у | prep:в Україні | Ukraine takes в / у. | на = prep:на with Україна ; до = prep:до ; з = prep:з

= fix | A1 | fix
> У мене {1} брата і сестра.
~ I have two brothers and a sister.
1 | два брати | numbers:2 + nominative plural | 2 takes the nominative plural: два брати. | два брата = num:Russian genitive singular ; дві брати = agree:feminine ; два братів = num:genitive plural

= fix | A1 | fix
> {1}, іди сюди!
~ Andrii, come here!
1 | Андрію | cases:vocative | Address people in the vocative: Андрію! | Андрій = voc:nominative ; Андрія = case:genitive ; Андрієві = case:dative

= fix | A2 | fix
> Я {1} тобі за допомогу.
~ Thank you for your help.
1 | дякую | verbs:дякувати кому | дякувати takes the dative: дякую тобі. | дякую тебе = case:accusative ; дякуюсь = form:with -ся ; спасибі = form:no verb

= fix | A2 | fix
> Мій брат старший {1}.
~ My brother is older than me.
1 | за мене / ніж я | adj:за + accusative or ніж + nominative | Than: за мене or ніж я. | чим я = pronoun:Russian чим ; ніж мене = case:ніж + accusative ; від мене = prep:від

= fix | A2 | fix
> Завтра я {1} тобі листа.
~ I’ll write you a letter tomorrow.
1 | напишу | aspect:perfective future | One letter, a result: напишу. | буду написати = form:буду + perfective ; написав = tense:past ; пишу = tense:present

= fix | B1 | fix
> Він любить {1} дружину.
~ He loves his wife.
1 | свою | adj:свій = the subject’s own | The owner is the subject: свою. | його = pronoun:someone else’s ; свій = agree:masculine ; своєї = case:genitive

= fix | B1 | fix
> Я не знаю, {1} він прийде.
~ I don’t know whether he’ll come.
1 | чи | pron:чи = whether | A yes / no question inside a sentence: чи. | якщо = pronoun:якщо (condition) ; що = pronoun:що (that) ; щоб = pronoun:щоб

= fix | B1 | fix
> Ми {1} участь у конкурсі.
~ We took part in the competition.
1 | взяли | adv:брати участь | Take part = брати участь (приймати участь is a calque). | прийняли = form:calque ; зробили = form:wrong verb ; мали = form:wrong verb

= fix | B2 | fix
> {1}, поїзд прибуває о восьмій.
~ According to the timetable, the train arrives at eight.
1 | Згідно з розкладом | adv:згідно з + instrumental | згідно з + instrumental. | Згідно розкладу = prep:missing з ; Згідно до розкладу = prep:до ; Згідно розклад = case:nominative
`
};
