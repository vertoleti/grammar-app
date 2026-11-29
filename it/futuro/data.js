/* Futuro e condizionale: future forms and stems, the future of guessing, the conditional for wishes and advice,
   and the past conditional. Format: see shared/lines.js. */
buildLine({
  id: 'it-fut', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['fut', 'cond'],
  topics: {
    fut: 'Futuro semplice · andrò, sarò, verrò',
    cond: 'Condizionale presente · vorrei, potresti, dovresti',
    condp: 'Condizionale passato · avrei voluto, sarebbe venuto'
  },
  levels: { fut: 'A2', cond: 'A2', condp: 'B1' },
  opts: {
    fut: { name: 'futuro · future', use: 'plans and predictions (domani pioverà), after quando and se for the future, and guesses about now (sarà a casa)' },
    cond: { name: 'condizionale · conditional', use: 'polite requests (vorrei, potresti), advice (dovresti), wishes (mi piacerebbe), what you would do (al tuo posto parlerei)' },
    condp: { name: 'condizionale passato · past conditional', use: 'what you would have done (avrei voluto venire), and a future seen from the past (ha detto che sarebbe venuto)' }
  },
  rules: {
    f_form: ['Future: -erò, -erai, -irò', '-are and -ere verbs take -erò, -erai, -erà, -eremo, -erete, -eranno (parlerò, prenderò); -ire verbs -irò (partirò). -are becomes -er-: chiamare → chiamerò.', 'Ti chiamerò appena arrivo.'],
    f_irr: ['Short stems', 'Many verbs drop a vowel: andare → andrò, avere → avrò, potere → potrò, dovere → dovrò, sapere → saprò, vedere → vedrò, vivere → vivrò; double r: venire → verrò, volere → vorrò, rimanere → rimarrò, bere → berrò. essere → sarò, fare → farò, dare → darò, stare → starò.', 'L’anno prossimo andrò in Italia.'],
    f_care: ['-care, -gare: h; -ciare, -giare: no i', 'pagare → pagherò, cercare → cercherò; mangiare → mangerò, cominciare → comincerò.', 'Domani pagherò io.'],
    f_quando: ['quando and se + future', 'Speaking about the future, Italian uses the future after quando and often after se too: quando sarò grande, se avrò tempo.', 'Quando sarò grande, farò il medico.'],
    f_supp: ['Guessing: the future', 'The future also expresses a guess about the present: Dov’è Marco? Sarà al lavoro (he’s probably at work). Saranno le otto.', 'Che ore sono? Saranno le otto.'],
    c_form: ['Conditional: -erei, -eresti', 'Same stem as the future, endings -ei, -esti, -ebbe, -emmo, -este, -ebbero: parlerei, vorrei, sarebbe, verremmo. Future noi -emo, conditional noi -emmo.', 'Vorrei un caffè.'],
    c_uso: ['Polite requests, advice, wishes', 'The conditional softens: vorrei (I’d like), potresti (could you), dovresti (you should), mi piacerebbe, al tuo posto farei …', 'Dovresti andare dal medico.'],
    c_gior: ['Reported, unconfirmed news', 'Newspapers use the conditional for things that are reported but not confirmed: il ministro darebbe le dimissioni (is said to be resigning).', 'Secondo il giornale, il ministro darebbe le dimissioni.'],
    cp_form: ['Past conditional: avrei / sarei + participle', 'avere or essere in the conditional + participle: avrei voluto, sarebbe venuto. It is for what would have happened but didn’t.', 'Avrei voluto venire, ma ero malato.'],
    cp_fip: ['Future in the past: past conditional', 'After a past verb of saying or thinking, a later event is in the past conditional (not the simple conditional as in English): Ha detto che sarebbe venuto.', 'Ha detto che sarebbe venuto il giorno dopo.']
  },
  data: `
fut|L’anno prossimo ___ in Italia.|Next year I’ll go to Italy.|andare (io)|fut;cond|fut|andrò;andrei;anderò|andrò|f_irr|L’anno prossimo|
fut|Quando ___ grande, farò il medico.|When I grow up, I’ll be a doctor.|essere (io)|fut;cond|fut|sarò;sarei;esserò|sarò|f_quando|Quando|
fut|Domani ___ bel tempo.|Tomorrow the weather will be nice.|fare|fut;cond|fut|farà;farebbe;facerà|farà|f_irr|Domani|
fut|Ti ___ appena arrivo.|I’ll call you as soon as I arrive.|chiamare (io)|fut;cond|fut|chiamerò;chiamerei;chiamarò|chiamerò|f_form|appena arrivo|
fut|Fra due anni ___ trent’anni.|In two years I’ll be thirty.|avere (io)|fut;cond|fut|avrò;avrei;averò|avrò|f_irr|Fra due anni|
fut|Domani ___ io il conto.|Tomorrow I’ll pay the bill.|pagare|fut;cond|fut|pagherò;pagarò;pagherei|pagherò|f_care|Domani|
fut|Se ___ tempo, ti aiuterò.|If I have time, I’ll help you.|avere (io)|fut;cond|fut|avrò;avrei;averò|avrò|f_quando|ti aiuterò|
fut|Quando ___ a trovarci?|When will you come and see us?|venire (voi)|fut;cond|fut|verrete;verreste;venirete|verrete|f_irr|Quando|
fut|Stasera ___ a casa.|Tonight we’ll stay at home.|rimanere (noi)|fut;cond|fut|rimarremo;rimarremmo;rimaneremo|rimarremo|f_irr|Stasera|Future -emo, conditional -emmo.|B1
fut|Dov’è Marco? ___ ancora al lavoro.|Where’s Marco? He’ll still be at work, I guess.|essere|fut;cond|fut|Sarà;Sarebbe;Esserà|Sarà|f_supp|Dov’è Marco?||B1
fut|Che ore sono? ___ le otto.|What time is it? It must be about eight.|essere|fut;cond|fut|Saranno;Sarebbero;Esseranno|Saranno|f_supp|Che ore sono?||B1
fut|Domani ___ la pasta per tutti.|Tomorrow I’ll make pasta for everyone.|cucinare (io)|fut;cond|fut|cucinerò;cucinerei;cucinarò|cucinerò|f_form|Domani|
fut|Non ti preoccupare, ___ in tempo.|Don’t worry, we’ll be on time.|arrivare (noi)|fut;cond|fut|arriveremo;arriveremmo;arrivaremo|arriveremo|f_form|Non ti preoccupare|
cond|___ un caffè, per favore.|I’d like a coffee, please.|volere (io)|fut;cond|cond|Vorrei;Vorrò;Volerei|Vorrei|c_uso|per favore|
cond|Mi ___ il sale?|Could you pass me the salt?|passare (tu)|fut;cond|cond|passeresti;passerai;passaresti|passeresti|c_uso|Mi|
cond|Al tuo posto, ___ con lui.|If I were you, I’d talk to him.|parlare (io)|fut;cond|cond|parlerei;parlerò;parlarei|parlerei|c_uso|Al tuo posto|
cond|___ andare dal medico.|You should go to the doctor.|dovere (tu)|fut;cond|cond|Dovresti;Dovrai;Doveresti|Dovresti|c_uso|andare dal medico|
cond|___ bello andare in Sicilia!|It would be lovely to go to Sicily!|essere|fut;cond|cond|Sarebbe;Sarà;Esserebbe|Sarebbe|c_form|bello|
cond|___ aiutarmi?|Could you help me?|potere (voi)|fut;cond|cond|Potreste;Potrete;Potereste|Potreste|c_uso|aiutarmi|
cond|Noi ___ volentieri, ma siamo stanchi.|We’d gladly come, but we’re tired.|venire|fut;cond|cond|verremmo;verremo;veniremmo|verremmo|c_form|volentieri, ma|
cond|Scusi, mi ___ dire l’ora?|Excuse me, could you tell me the time?|sapere (Lei)|fut;cond|cond|saprebbe;saprà;saperebbe|saprebbe|c_uso|Scusi|
cond|Cosa ___ tu al mio posto?|What would you do in my place?|fare|fut;cond|cond|faresti;farai;faceresti|faresti|c_uso|al mio posto|
cond|Mi ___ vivere al mare.|I’d love to live by the sea.|piacere|fut;cond|cond|piacerebbe;piacerà;piacesse|piacerebbe|c_uso|vivere al mare|
cond|Secondo il giornale, il ministro ___ le dimissioni.|According to the paper, the minister is about to resign.|dare|fut;cond|cond|darebbe;darà;dasse|darebbe|c_gior|Secondo il giornale||B2
condp|___ venire, ma ero malato.|I would have liked to come, but I was ill.|volere (io)|cond;condp|condp|Vorrei;Avrei voluto||cp_form|ma ero malato|
condp|Ha detto che ___ il giorno dopo.|He said he would come the next day.|venire|cond;condp|condp|verrebbe;sarebbe venuto||cp_fip|Ha detto che||B2
condp|___ dirmelo prima!|You should have told me before!|dovere (tu)|cond;condp|condp|Dovresti;Avresti dovuto||cp_form|prima|
condp|Ero sicuro che ___.|I was sure they would win.|vincere (loro)|cond;condp|condp|vincerebbero;avrebbero vinto||cp_fip|Ero sicuro che||B2
condp|Con più tempo, ieri ___ il lavoro.|With more time, I would have finished the work yesterday.|finire (io)|cond;condp|condp|finirei;avrei finito||cp_form|ieri|
condp|Adesso ___ volentieri una birra.|Right now I’d gladly have a beer.|bere (io)|cond;condp|cond|berrei;avrei bevuto||c_uso|Adesso|
condp|Mi ha promesso che mi ___.|She promised me she would call.|chiamare|cond;condp|condp|chiamerebbe;avrebbe chiamato||cp_fip|Mi ha promesso che||B2
condp|Al posto tuo, ___ subito questo lavoro.|If I were you, I’d take this job straight away.|accettare (io)|cond;condp|cond|accetterei;avrei accettato||c_uso|subito|
condp|Al posto tuo, l’anno scorso ___ quel lavoro.|If I’d been you, I’d have taken that job last year.|accettare (io)|cond;condp|condp|accetterei;avrei accettato||cp_form|l’anno scorso|
condp|Pensavo che ___ più gente.|I thought there would be more people.|esserci|cond;condp|condp|ci sarebbe;ci sarebbe stata||cp_fip|Pensavo che||B2
`
});
