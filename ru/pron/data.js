/* Pronouns and clauses: свой or его, себя, который, -то / -нибудь / кое-, ни- or не-, ли / если / что / чтобы.
   Line format: topic|sentence|English|hint|options (kinds, ;)|answer index|forms (;)|answer form index|rule|signal|note
   When the forms follow the options one by one (same count, same answer index), each form is labelled with its option. */
{
const OPTS = {
  svoj: { name: 'свой · свой (the subject’s own)', use: 'the owner is the subject of the same clause: Антон любит свою работу. It changes like an adjective, and it is never part of the subject itself' },
  ego: { name: 'его / её / их · his, her, their (someone else)', use: 'the owner is not the subject of this clause, or the word belongs to the subject: Его брат… Я знаю Олега и его жену. его, её and их never change' },
  N: { name: 'Именительный · Nominative', use: 'the subject of its own clause' },
  G: { name: 'Родительный · Genitive', use: '“whose” (книги которого), after нет, у, из, без, для, от, после' },
  D: { name: 'Дательный · Dative', use: 'the receiver, after помогать, звонить, обязан, and after к and по' },
  A: { name: 'Винительный · Accusative', use: 'the direct object, after про, через, на and в with motion' },
  I: { name: 'Творительный · Instrumental', use: 'after с (“with”), за, над, под, перед, and after заниматься, доволен' },
  P: { name: 'Предложный · Prepositional', use: 'after о (“about”) and в / на for location' },
  to: { name: '-то · -то (a particular one)', use: 'someone or something that exists, but you don’t know or don’t name it; mostly in statements about the past and present: Кто-то звонил' },
  nibud: { name: '-нибудь · -нибудь (any, no particular one)', use: 'any at all: questions, requests, conditions, the future, repeated actions: Позвони кому-нибудь. Ты что-нибудь ел?' },
  koe: { name: 'кое- · кое- (I know, but I’m not saying)', use: 'the speaker knows exactly who or what but keeps it back for now: Я тебе кое-что привёз. With a preposition it splits: кое с кем' },
  ni: { name: 'ни- + не · никто, ничего … with не', use: 'nobody, nothing, nowhere, never: unstressed ни- plus a verb with не: Я никого не видел' },
  ne: { name: 'не- + infinitive · некого, нечего, негде …', use: 'there is nobody / nothing / nowhere to do something: stressed не-, an infinitive, and the person in the dative: Мне некому позвонить' },
  li: { name: 'ли · whether', use: 'a reported yes/no question; ли comes straight after the word being asked about: Не знаю, придёт ли он' },
  esli: { name: 'если · if (a condition)', use: 'a condition: Если будет дождь, … It never means “whether”' },
  chto: { name: 'что · that (a fact)', use: 'reports a fact, a statement or a thought: Он сказал, что придёт' },
  chtoby: { name: 'чтобы · that … should, so that', use: 'a wish, request, demand or purpose; with a different subject the verb is in the past form: Я хочу, чтобы ты пришёл' }
};
const RULES = {
  svoj_obj: ['свой: the owner is the subject', 'When the owner is the subject of the same clause, Russian uses свой (in the third person it is required). свой agrees with its noun like an adjective: свой, своя, своё, свои, своего, своей…', 'Антон любит свою работу. Мама гордится своим сыном.'],
  svoj_other: ['его / её / их: the owner is not the subject', 'If the owner is someone other than the subject, use его, её or их. They never change their ending. With свой the sentence would mean the subject’s own.', 'Я знаю Олега и его жену. Мы встретили Ивана с его собакой.'],
  svoj_subj: ['Never свой inside the subject', 'свой refers back to the subject, so it can’t be part of the subject itself. A new clause (after что, и, а, но) has its own subject: check which clause the word is in.', 'Его брат живёт в Казани. Олег сказал, что его жена врач.'],
  sebya: ['себя: “oneself”, in every case but the nominative', 'себя refers back to the subject. It has no nominative and the same forms for every person: себя (genitive, accusative), себе (dative, prepositional), собой (instrumental).', 'Он купил себе машину. Она смотрит на себя.'],
  sebya_set: ['Set phrases with себя', 'Many everyday phrases use себя: взять с собой (take along), у себя дома (at one’s own place), вести себя (behave), чувствовать себя (feel), представлять себе (imagine).', 'Возьми зонт с собой. Как ты себя чувствуешь?'],
  kot_case: ['который: gender from the noun, case from its own clause', 'который takes its gender and number from the noun it refers to, but its case from its role in its own clause: the subject, the object, after a verb like помогать or заниматься…', 'Девушка, которой ты звонил… Книга, которую ты мне дал…'],
  kot_prep: ['Preposition + который', 'A preposition goes in front of который, never at the end of the clause as in English: the house (which) we live in → дом, в котором мы живём.', 'Человек, с которым я работаю. Город, из которого он приехал.'],
  kot_whose: ['“Whose”: the genitive of который after the noun', '“Whose” is the genitive которого / которой / которых, placed after the noun it owns. It agrees with the owner, not with the thing owned.', 'Писатель, книги которого я читаю…'],
  ind_to: ['-то: a particular one', '-то (кто-то, что-то, где-то, когда-то) means someone or something real that you don’t know or don’t name. It is typical of statements about the past and present.', 'Кто-то звонил. Он куда-то уехал.'],
  ind_nibud: ['-нибудь: any one at all', '-нибудь (кто-нибудь, что-нибудь, куда-нибудь) means any one, no particular one. Use it in questions, requests and commands, conditions with если, the future and repeated actions.', 'Ты что-нибудь ел? Позвони кому-нибудь.'],
  ind_koe: ['кое-: I know, but I’m not saying', 'кое-кто, кое-что, кое-где mean that the speaker knows exactly who or what but isn’t saying yet. With a preposition, кое- splits off: кое с кем, кое о чём.', 'Я тебе кое-что привёз!'],
  neg_ni: ['ни- with не: nobody, nothing, never', 'никто, ничего, нигде, никуда, никогда always come with a verb negated by не (double negation is normal in Russian). With a preposition, ни- splits off: ни с кем, ни о чём.', 'Я никого не видел. Он ни с кем не говорит.'],
  neg_ne: ['не- + infinitive: there is nobody / nothing to …', 'некого, нечего, негде, некуда, некогда (with a stressed не-) mean that there is nobody or nothing to do something. They take an infinitive, and the person is in the dative. No other не is needed.', 'Мне некому позвонить. Здесь негде сесть.'],
  li_q: ['ли: “whether” in a reported question', 'A yes/no question reported after знать, спросить, помнить, интересно becomes a clause with ли. ли stands straight after the word in question, usually the verb: Не знаю, придёт ли он. Don’t use если for “whether”.', 'Спроси, знает ли он адрес.'],
  li_if: ['если: a condition', 'если introduces a real condition: if this happens, then that. In English “if” can also mean “whether”; Russian uses ли for that.', 'Если будет дождь, мы останемся дома.'],
  li_chto: ['что: a fact or a statement', 'After verbs of saying, thinking and feeling (сказать, думать, знать, рад, уверен), a reported fact is introduced by что.', 'Она сказала, что опоздает.'],
  li_chtoby: ['чтобы: a wish, a request or a purpose', 'After хотеть, просить, сказать (= tell someone to), важно, нужно and for purpose with a different subject, use чтобы. The verb after чтобы is in the past form.', 'Я хочу, чтобы ты был счастлив. Мама сказала, чтобы мы купили хлеба.']
};
const TOPICS = { svoj: 'Свой или его? · свой or его', sebya: 'Себя · себя', kot: 'Который · который', indef: '-то, -нибудь, кое- · Someone, anyone', neg: 'Ни- или не-? · Nobody, nowhere', li: 'Ли, если, что, чтобы · Whether, if, that' };
const LEVELS = { svoj: 'B1', sebya: 'B1', kot: 'B1', indef: 'B1', neg: 'B2', li: 'B2' };
const C6 = 'N;G;D;A;I;P', C5 = 'G;D;A;I;P', SEB = 'себя;себе;себя;собой;себе';
const KM = 'который;которого;которому;который;которым;котором', KMA = 'который;которого;которому;которого;которым;котором', KF = 'которая;которой;которой;которую;которой;которой', KN = 'которое;которого;которому;которое;которым;котором', KP = 'которые;которых;которым;которые;которыми;которых', KPA = 'которые;которых;которым;которых;которыми;которых';
const LIO = 'li;esli;chto;chtoby', LIF = 'ли;если;что;чтобы', LIC = 'ли;Если;Что;Чтобы';
const DATA = `svoj|Антон любит ___ работу.|Anton loves his job.|his|svoj;ego|0|свою;его;свой;своей|0|svoj_obj|Антон любит|
svoj|Антон любит Марину и ___ сестру.|Anton loves Marina and her sister.|her (Marina’s)|svoj;ego|1|её;свою;его;своей|0|svoj_other|Марину|The sister is Marina’s, and Marina is not the subject.
svoj|___ брат живёт в Казани.|His brother lives in Kazan.|his|svoj;ego|1|Его;Свой;Своего;Её|0|svoj_subj|брат живёт|The word belongs to the subject (брат), so свой is impossible.
svoj|Она забыла ___ телефон дома.|She forgot her phone at home.|her|svoj;ego|0|свой;её;своего;свою|0|svoj_obj|Она забыла|
svoj|Они продали ___ квартиру.|They sold their flat.|their|svoj;ego|0|свою;их;свой;своей|0|svoj_obj|Они продали|
svoj|Они продали квартиру, и ___ соседи очень расстроились.|They sold the flat, and their neighbours were very upset.|their|svoj;ego|1|их;свои;своих;его|0|svoj_subj||After и a new clause starts, with its own subject: соседи.
svoj|Мама гордится ___ сыном.|Mum is proud of her son.|her|svoj;ego|0|своим;её;своего;свой|0|svoj_obj|Мама гордится|
svoj|Я знаю Олега и ___ жену.|I know Oleg and his wife.|his|svoj;ego|1|его;свою;своей;её|0|svoj_other|Олега|
svoj|Олег часто говорит о ___ жене.|Oleg often talks about his wife.|his|svoj;ego|0|своей;его;свою;свой|0|svoj_obj||
svoj|Олег сказал, что ___ жена врач.|Oleg said that his wife is a doctor.|his (Oleg’s)|svoj;ego|1|его;своя;своей;её|0|svoj_subj|жена врач|In the что-clause жена is the subject.
svoj|Студенты сдали ___ работы преподавателю.|The students handed in their papers to the teacher.|their|svoj;ego|0|свои;их;своих;свой|0|svoj_obj|Студенты сдали|
svoj|Ребёнок не хотел отдавать ___ игрушку.|The child didn’t want to give up his toy.|his|svoj;ego|0|свою;его;своей;свой|0|svoj_obj|Ребёнок|
svoj|Это не ___ вина, а моя.|It’s not his fault, it’s mine.|his|svoj;ego|1|его;своя;своей;свою|0|svoj_subj|Это|In “Это + noun” the noun is the subject.
svoj|Каждый должен знать ___ права.|Everyone should know their rights.|their|svoj;ego|0|свои;его;их;своих|0|svoj_obj|Каждый|
svoj|Нина рассказала подруге о ___ поездке.|Nina told her friend about her trip.|her (Nina’s)|svoj;ego|0|своей;её;свою;своя|0|svoj_obj|Нина рассказала|
svoj|Мы встретили Ивана с ___ собакой.|We met Ivan with his dog.|his|svoj;ego|1|его;своей;своим;своя|0|svoj_other|Ивана|The dog is Ivan’s, and Ivan is the object; the subject is мы.
svoj|Дети убрали ___ комнату.|The children tidied their room.|their|svoj;ego|0|свою;их;своих;своей|0|svoj_obj|Дети убрали|
sebya|Он купил ___ новую машину.|He bought himself a new car.|себя|${C5}|1|${SEB}|1|sebya|купил|The receiver: dative.
sebya|Возьми зонт с ___.|Take an umbrella with you.|себя|${C5}|3|${SEB}|3|sebya_set|с|взять с собой = to take along.
sebya|Она смотрит на ___ в зеркало.|She looks at herself in the mirror.|себя|${C5}|2|${SEB}|2|sebya|смотрит на|смотреть на + accusative.
sebya|Он всегда думает только о ___.|He always thinks only about himself.|себя|${C5}|4|${SEB}|4|sebya|о|
sebya|Я не могу представить ___ жизнь без музыки.|I can’t imagine life without music.|себя|${C5}|1|${SEB}|1|sebya_set|представить|представлять себе = to imagine.
sebya|Вечером он работает у ___ дома.|In the evening he works at home.|себя|${C5}|0|${SEB}|0|sebya_set|у|у себя дома = at one’s own place.
sebya|Она очень довольна ___.|She is very pleased with herself.|себя|${C5}|3|${SEB}|3|sebya|довольна|доволен + instrumental.
sebya|Ты слишком строг к ___.|You are too strict with yourself.|себя|${C5}|1|${SEB}|1|sebya|к|к + dative.
sebya|Дети ведут ___ хорошо.|The children are behaving well.|себя|${C5}|2|${SEB}|2|sebya_set|ведут|вести себя = to behave.
sebya|Расскажите немного о ___.|Tell us a little about yourself.|себя|${C5}|4|${SEB}|4|sebya|о|
sebya|Он закрыл за ___ дверь.|He closed the door behind him.|себя|${C5}|3|${SEB}|3|sebya|за|за + instrumental for where something is.
sebya|Я чувствую ___ гораздо лучше.|I feel much better.|себя|${C5}|2|${SEB}|2|sebya_set|чувствую|чувствовать себя = to feel (well, ill).
sebya|Она не любит говорить про ___.|She doesn’t like talking about herself.|себя|${C5}|2|${SEB}|2|sebya|про|про + accusative.
sebya|Мы пригласили друзей к ___ на дачу.|We invited friends to our dacha.|себя|${C5}|1|${SEB}|1|sebya|к|
sebya|Он не может взять ___ в руки.|He can’t pull himself together.|себя|${C5}|2|${SEB}|2|sebya_set||взять себя в руки = to pull oneself together.
kot|Это мой друг, ___ живёт в Сочи.|This is my friend who lives in Sochi.|который|${C6}|0|${KMA}|0|kot_case|живёт|который is the subject of живёт.
kot|Это мой друг, ___ я встретил вчера в парке.|This is my friend whom I met in the park yesterday.|который|${C6}|3|${KMA}|3|kot_case|я встретил|Animate masculine: the accusative looks like the genitive.
kot|Девушка, ___ ты звонил, — моя сестра.|The girl you called is my sister.|которая|${C6}|2|${KF}|2|kot_case|ты звонил|звонить + dative.
kot|Дом, в ___ мы живём, очень старый.|The house we live in is very old.|который|${C6}|5|${KM}|5|kot_prep|живём|Where? в + prepositional.
kot|Книга, ___ ты мне дал, очень интересная.|The book you gave me is very interesting.|которая|${C6}|3|${KF}|3|kot_case||
kot|Человек, с ___ я работаю, из Новосибирска.|The person I work with is from Novosibirsk.|который|${C6}|4|${KMA}|4|kot_prep|работаю|
kot|Люди, ___ мы помогли, прислали нам письмо.|The people we helped sent us a letter.|которые|${C6}|2|${KPA}|2|kot_case|помогли|помогать + dative.
kot|Фильм, о ___ все говорят, мне не понравился.|I didn’t like the film everyone is talking about.|который|${C6}|5|${KM}|5|kot_prep|говорят|
kot|Город, из ___ он приехал, находится на Урале.|The town he came from is in the Urals.|который|${C6}|1|${KM}|1|kot_prep|из|
kot|Студенты, ___ нет на уроке, получат задание по почте.|The students who aren’t in class will get the task by email.|которые|${C6}|1|${KPA}|1|kot_case|нет|нет + genitive.
kot|Это учительница, ___ я многим обязан.|This is the teacher to whom I owe a great deal.|которая|${C6}|2|${KF}|2|kot_case|обязан|обязан + dative.
kot|Проблема, ___ мы занимаемся, очень сложная.|The problem we’re working on is very complicated.|которая|${C6}|4|${KF}|4|kot_case|занимаемся|заниматься + instrumental.
kot|Я ищу квартиру, в ___ есть балкон.|I’m looking for a flat with a balcony.|которая|${C6}|5|${KF}|5|kot_prep|есть|
kot|Писатель, книги ___ я читаю, живёт в Петербурге.|The writer whose books I’m reading lives in St Petersburg.|который|${C6}|1|${KMA}|1|kot_whose|книги|“Whose”: the genitive of который, after the noun.
kot|Окно, ___ ты открыл, нужно закрыть.|The window you opened needs closing.|которое|${C6}|3|${KN}|3|kot_case|ты открыл|
kot|Друзья, к ___ мы едем, живут под Москвой.|The friends we’re going to see live near Moscow.|которые|${C6}|2|${KPA}|2|kot_prep|к|
kot|Вопросы, ___ задали студенты, были трудными.|The questions the students asked were difficult.|которые|${C6}|3|${KP}|3|kot_case|задали студенты|The subject is студенты; который is the object. Inanimate plural: accusative = nominative.
kot|Компания, директором ___ он стал, находится в Казани.|The company whose director he became is in Kazan.|которая|${C6}|1|${KF}|1|kot_whose|директором|
indef|___ звонил тебе, пока тебя не было.|Someone called you while you were out.|кто|to;nibud;koe|0|Кто-то;Кто-нибудь;Кое-кто|0|ind_to|звонил|A real person who called; the speaker doesn’t know who.
indef|Если ___ позвонит, скажи, что я на работе.|If anyone calls, say I’m at work.|кто|to;nibud;koe|1|кто-то;кто-нибудь;кое-кто|1|ind_nibud|Если|
indef|Ты ___ ел сегодня?|Have you eaten anything today?|что|to;nibud;koe|1|что-то;что-нибудь;кое-что|1|ind_nibud|Ты|
indef|Я привёз тебе ___ из Японии. Угадай!|I’ve brought you something from Japan. Guess!|что|to;nibud;koe|2|что-то;что-нибудь;кое-что|2|ind_koe|Угадай|
indef|Он ___ уехал, но никто не знает куда.|He has gone off somewhere, but nobody knows where.|куда|to;nibud;koe|0|куда-то;куда-нибудь;кое-куда|0|ind_to|никто не знает|
indef|Давай летом поедем ___ к морю.|Let’s go somewhere by the sea in summer.|куда|to;nibud;koe|1|куда-то;куда-нибудь;кое-куда|1|ind_nibud||
indef|Я ___ видел этого человека раньше.|I’ve seen this man somewhere before.|где|to;nibud;koe|0|где-то;где-нибудь;кое-где|0|ind_to|видел|
indef|Купи мне ___ почитать в дорогу.|Buy me something to read for the journey.|что|to;nibud;koe|1|что-то;что-нибудь;кое-что|1|ind_nibud|Купи|
indef|Я хочу тебя ___ познакомить. Это сюрприз!|I want to introduce you to someone. It’s a surprise!|с кем|to;nibud;koe|2|с кем-то;с кем-нибудь;кое с кем|2|ind_koe|сюрприз|With a preposition, кое- splits off: кое с кем.
indef|Каждое лето мы ___ ездим отдыхать.|Every summer we go off somewhere on holiday.|куда|to;nibud;koe|1|куда-то;куда-нибудь;кое-куда|1|ind_nibud|Каждое лето|Repeated actions take -нибудь.
indef|Кажется, ___ стучит в дверь.|I think someone is knocking at the door.|кто|to;nibud;koe|0|кто-то;кто-нибудь;кое-кто|0|ind_to|стучит|
indef|Спроси ___, где здесь метро.|Ask someone where the metro is.|кто|to;nibud;koe|1|кого-то;кого-нибудь;кое-кого|1|ind_nibud|Спроси|
indef|Она ___ сказала, но я не расслышал.|She said something, but I didn’t catch it.|что|to;nibud;koe|0|что-то;что-нибудь;кое-что|0|ind_to|сказала|
indef|Ты ___ был в Сибири?|Have you ever been to Siberia?|когда|to;nibud;koe|1|когда-то;когда-нибудь;кое-когда|1|ind_nibud|Ты|когда-то means “once, long ago”.
indef|___ здесь была деревня, а теперь город.|Once there was a village here; now it’s a town.|когда|to;nibud;koe|0|Когда-то;Когда-нибудь;Кое-когда|0|ind_to|была|
indef|Напиши мне, если ___ узнаешь.|Write to me if you find out anything.|что|to;nibud;koe|1|что-то;что-нибудь;кое-что|1|ind_nibud|если|
neg|Я ___ не видел на улице.|I didn’t see anyone in the street.|кто|ni;ne|0|никого;некого|0|neg_ni|не видел|
neg|Мне ___ позвонить: все друзья в отпуске.|I’ve nobody to call: all my friends are on holiday.|кто|ni;ne|1|никому;некому|1|neg_ne|позвонить|
neg|Он ___ не боится.|He isn’t afraid of anything.|что|ni;ne|0|ничего;нечего|0|neg_ni|не боится|
neg|Нам ___ бояться.|We have nothing to fear.|что|ni;ne|1|ничего;нечего|1|neg_ne|бояться|
neg|В этом городе ___ поставить машину.|There’s nowhere to park in this town.|где|ni;ne|1|нигде;негде|1|neg_ne|поставить|
neg|Я ___ не был так счастлив.|I have never been so happy.|когда|ni;ne|0|никогда;некогда|0|neg_ni|не был|
neg|Мне сейчас ___ читать: много работы.|I have no time to read now: lots of work.|когда|ni;ne|1|никогда;некогда|1|neg_ne|читать|некогда = there is no time.
neg|Он ___ не хочет говорить об этом.|He doesn’t want to talk about it with anyone.|с кем|ni;ne|0|ни с кем;не с кем|0|neg_ni|не хочет|With a preposition, ни- splits off.
neg|Ей ___ поговорить: она живёт одна.|She has no one to talk to: she lives alone.|с кем|ni;ne|1|ни с кем;не с кем|1|neg_ne|поговорить|
neg|Мы ___ не ходили вчера вечером.|We didn’t go anywhere last night.|куда|ni;ne|0|никуда;некуда|0|neg_ni|не ходили|
neg|Зимой здесь ___ пойти.|In winter there’s nowhere to go here.|куда|ni;ne|1|никуда;некуда|1|neg_ne|пойти|
neg|Она ___ не думает, кроме работы.|She thinks about nothing except work.|о чём|ni;ne|0|ни о чём;не о чем|0|neg_ni|не думает|
neg|Нам больше ___ говорить.|We have nothing more to talk about.|о чём|ni;ne|1|ни о чём;не о чем|1|neg_ne|говорить|
neg|В комнате ___ не было.|There was nobody in the room.|кто|ni;ne|0|никого;некого|0|neg_ni|не было|
neg|Здесь ___ сесть.|There’s nowhere to sit here.|где|ni;ne|1|нигде;негде|1|neg_ne|сесть|
neg|Он ___ не звонил.|He didn’t call anyone.|кто|ni;ne|0|никому;некому|0|neg_ni|не звонил|
li|Я не знаю, придёт ___ он сегодня.|I don’t know whether he’ll come today.|whether|${LIO}|0|${LIF}|0|li_q|не знаю|
li|___ завтра будет дождь, мы останемся дома.|If it rains tomorrow, we’ll stay at home.|if|${LIO}|1|${LIC}|1|li_if|мы останемся|
li|Она сказала, ___ опоздает на полчаса.|She said she would be half an hour late.|that|${LIO}|2|${LIF}|2|li_chto|сказала|
li|Мама сказала, ___ мы купили хлеба.|Mum told us to buy some bread.|that|${LIO}|3|${LIF}|3|li_chtoby|купили|A request: чтобы + past form.
li|Спроси его, знает ___ он адрес.|Ask him whether he knows the address.|whether|${LIO}|0|${LIF}|0|li_q|Спроси|
li|Я хочу, ___ ты был счастлив.|I want you to be happy.|that|${LIO}|3|${LIF}|3|li_chtoby|хочу|
li|Мы думаем, ___ это хорошая идея.|We think it’s a good idea.|that|${LIO}|2|${LIF}|2|li_chto|думаем|
li|Не помню, закрыл ___ я дверь.|I don’t remember whether I locked the door.|whether|${LIO}|0|${LIF}|0|li_q|Не помню|
li|Позвони мне, ___ будут проблемы.|Call me if there are any problems.|if|${LIO}|1|${LIF}|1|li_if|Позвони|
li|Он говорит громко, ___ все его слышали.|He speaks loudly so that everyone can hear him.|so that|${LIO}|3|${LIF}|3|li_chtoby|громко|Purpose with a different subject: чтобы + past form.
li|Интересно, есть ___ здесь вайфай.|I wonder whether there’s wifi here.|whether|${LIO}|0|${LIF}|0|li_q|Интересно|
li|Я рад, ___ вы приехали.|I’m glad you came.|that|${LIO}|2|${LIF}|2|li_chto|рад|
li|Важно, ___ все пришли вовремя.|It’s important that everyone arrives on time.|that|${LIO}|3|${LIF}|3|li_chtoby|Важно|
li|Он спросил, поеду ___ я с ним.|He asked whether I would go with him.|whether|${LIO}|0|${LIF}|0|li_q|спросил|
li|Я не уверен, правильно ___ я понял задание.|I’m not sure whether I understood the task correctly.|whether|${LIO}|0|${LIF}|0|li_q|не уверен|ли follows the word being asked about: правильно ли.
li|Я попросил, ___ мне позвонили завтра.|I asked to be called tomorrow.|that|${LIO}|3|${LIF}|3|li_chtoby|попросил|`;
window.EXERCISE = {
  id: 'pron', step1: 'Which form?', step1Short: 'Form type', scoreLabel: 'Choices right',
  topics: TOPICS, levels: LEVELS, opts: OPTS, rules: RULES,
  items: DATA.split('\n').map(l => {
    const [t, ru, en, hint, opts, a1, forms, a2, rule, cue, note] = l.split('|');
    const o1 = opts.split(';').map(k => ({ kind: k })), fs = forms.split(';');
    const par = fs.length === o1.length && +a1 === +a2;
    const right = OPTS[o1[+a1].kind];
    return { t, ru, en, hint, o1, a1: +a1, forms: fs, a2: +a2, labels: par ? o1.map(o => OPTS[o.kind].name.split(' · ').pop()) : null, tag: '', rule, cue, note,
      ko: t === 'kot' || t === 'sebya',
      fnote: `Needed: ${right.name.split(' · ').pop()}: ${right.use}.` };
  })
};
}
