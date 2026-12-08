/* Altra grammatica · More grammar for the course: question words, negatives, stare + gerund and stare per, the imperative,
   relative pronouns, the impersonal si, the passive with essere and andare, reported speech and the passato remoto (C1).
   Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'it-altro', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    dom: 'Parole interrogative · chi, che cosa, dove, quanto',
    neg: 'Negazione · non … mai, niente, nessuno, più, ancora',
    stare: 'Sto facendo, sto per fare, ho appena fatto · doing, about to, just done',
    imper: 'Imperativo · parla, parliamo, parlate, parli',
    rel: 'Pronomi relativi · che, cui, il cui, chi, quello che',
    si: 'Si impersonale · si mangia, si vendono, ci si alza',
    pass: 'Passivo · è stato costruito, va fatto',
    indir: 'Discorso indiretto · ha detto che era, aveva, sarebbe',
    remoto: 'Passato remoto o imperfetto · nacque, scrisse, era'
  },
  levels: { dom: 'A1', neg: 'A1', stare: 'A2', imper: 'A2', rel: 'B1', si: 'B2', pass: 'B2', indir: 'B2', remoto: 'C1' },
  opts: {
    chi: { name: 'chi · who', use: 'a person: chi è?, con chi parli?' },
    cosa: { name: 'che cosa · what', use: 'a thing or action: che cosa fai? (che? and cosa? mean the same)' },
    dove: { name: 'dove · where', use: 'a place: dove abiti?, di dove sei?' },
    quando: { name: 'quando · when', use: 'a time: quando parti?' },
    come: { name: 'come · how', use: 'the way, and names: come stai?, come ti chiami?' },
    quanto: { name: 'quanto · how much, how many', use: 'an amount; it agrees as an adjective: quanto costa?, quanti anni?, quante sorelle?' },
    perche: { name: 'perché · why', use: 'a reason; the answer also starts with perché (because)' },
    quale: { name: 'quale · which, what', use: 'one of several; qual è without an apostrophe, quali in the plural' },
    mai: { name: 'non … mai · never', use: 'non + verb + mai; in compound tenses mai usually comes before the participle: non sono mai stato' },
    niente: { name: 'non … niente · nothing', use: 'non + verb + niente (or nulla)' },
    nessuno: { name: 'non … nessuno · nobody', use: 'non + verb + nessuno; at the start of the sentence, without non: nessuno è venuto' },
    piu: { name: 'non … più · not any more', use: 'something that has stopped: non fumo più' },
    ancora: { name: 'non … ancora · not yet', use: 'something that hasn’t happened yet: non è ancora arrivato' },
    neanche: { name: 'neanche · not … either, neither', use: 'neanche io, nemmeno io: me neither' },
    ger: { name: 'stare + gerundio · be doing', use: 'happening right now: sto mangiando, stanno dormendo' },
    per: { name: 'stare per + infinito · be about to', use: 'about to happen: sta per piovere' },
    appena: { name: 'appena + participio · have just', use: 'has just happened: ho appena mangiato, sono appena arrivata' },
    tu: { name: 'tu · one person you know', use: 'like the present (prendi, senti), but -are verbs end in -a: parla, mangia' },
    noi: { name: 'noi · let’s', use: 'the noi present: andiamo, mangiamo' },
    voi: { name: 'voi · several people', use: 'the voi present: venite, chiudete; negative: non fate' },
    lei: { name: 'Lei · one person, formal', use: 'the present subjunctive: entri, prenda, venga; pronouns go before it: si accomodi' },
    neg: { name: 'non + infinito · don’t (tu)', use: 'the negative tu imperative is non + infinitive: non parlare, non guidare' },
    che: { name: 'che · who, which, that', use: 'subject or direct object, never after a preposition' },
    cui: { name: 'cui · (after a preposition) which, whom', use: 'after a preposition: in cui, a cui, con cui, per cui' },
    ilcui: { name: 'il cui · whose', use: 'il cui, la cui, i cui, le cui: the article agrees with the thing owned' },
    quello: { name: 'quello che · what (the thing that)', use: 'quello che or ciò che: non capisco quello che dici' },
    chi_r: { name: 'chi · whoever, the person who', use: 'chi + singular verb: chi studia, impara' },
    sing: { name: 'si + verbo singolare', use: 'people in general: si mangia bene, si può, si dice; with a singular object or none' },
    plur: { name: 'si + verbo plurale', use: 'with a plural object the verb is plural: si vendono libri' },
    ci: { name: 'ci si + verbo', use: 'a reflexive verb can’t have “si si”, so it becomes ci si: ci si alza presto' },
    essere: { name: 'essere + participio · is (was) done', use: 'the normal passive, and the only one in compound tenses: è stato costruito' },
    venire: { name: 'venire + participio · is (gets) done', use: 'an action, only in simple tenses: viene servito alle otto; never è venuto costruito' },
    andare: { name: 'andare + participio · must be done', use: 'an obligation: il modulo va firmato (must be signed)' },
    imp: { name: 'imperfetto', use: 'reported speech: what was said in the present becomes imperfetto (sono → era)' },
    trap: { name: 'trapassato prossimo', use: 'reported speech: the passato prossimo becomes the trapassato (ho perso → aveva perso)' },
    condp: { name: 'condizionale passato', use: 'reported speech: the future becomes the condizionale passato (verrò → sarebbe venuto)' },
    rem: { name: 'passato remoto · one finished event', use: 'history, novels and stories: nacque, scrisse, disse, andò' },
    imp_r: { name: 'imperfetto · background', use: 'description, habits and what was going on: era, aveva, faceva, mentre dormiva' }
  },
  rules: {
    dom: ['Question words', 'chi (who), che cosa / che / cosa (what), dove (where), quando (when), come (how), perché (why), quale (which), quanto (how much). quanto agrees with its noun: quanti anni, quante sorelle. Before è, quale loses its e without an apostrophe: qual è.', 'Come ti chiami? Di dove sei? Quanti anni hai?'],
    neg: ['Double negatives', 'Italian uses non before the verb and a second word after it: non … mai (never), niente (nothing), nessuno (nobody), più (not any more), ancora (not yet). If nessuno or niente come first, non is dropped: nessuno è venuto.', 'Non ho visto nessuno. Non fumo più.'],
    stare: ['Doing, about to, just done', 'stare + gerund: happening right now (sto lavorando). stare per + infinitive: about to happen (sto per uscire). appena + participle: has just happened (ho appena finito, è appena partito). Gerunds: -are → -ando, -ere/-ire → -endo; irregular facendo, dicendo, bevendo.', 'Sto mangiando. Sta per piovere. Ho appena finito.'],
    imper: ['The imperative', 'tu: -are verbs end in -a (parla), others like the present (prendi, senti). noi and voi: the present (andiamo, venite). Lei: the present subjunctive (entri, prenda, venga). Negative tu: non + infinitive (non parlare); other persons just add non (non fate). Short forms: fa’, da’, sta’, va’, di’.', 'Chiudi la porta! Andiamo! Si accomodi. Non toccare!'],
    rel: ['Relative pronouns', 'che for the subject or the direct object; cui after a preposition (la città in cui vivo, l’amico a cui scrivo); il cui / la cui for “whose”, agreeing with what is owned; chi for “whoever”; quello che or ciò che for “what”.', 'Il libro che leggo. La ragione per cui sono qui. Un film il cui finale è triste.'],
    si: ['The impersonal si', 'si + third person means “one, people, you”: si mangia bene. With a plural object the verb is plural: si vendono case. A reflexive verb takes ci si: ci si alza presto. With modal verbs: si può, si deve.', 'Qui si parla italiano. Si vendono biciclette. Ci si diverte.'],
    pass: ['The passive', 'essere + participle is the usual passive and the only one in compound tenses (è stato venduto, sono state pubblicate); the participle agrees. venire + participle is also possible in simple tenses for an action (viene servito). andare + participle means “must be”: va firmato, vanno lavati.', 'La casa è stata venduta. Il modulo va compilato.'],
    indir: ['Reported speech', 'After a past verb of saying (ha detto, ha raccontato, mi ha scritto) the tenses move back: present → imperfetto, passato prossimo → trapassato, future → condizionale passato. The imperfetto stays. In speech, the imperfetto is often used for the future in the past too (ha detto che veniva domani).', '«Sono stanco» → Ha detto che era stanco. «Verrò» → Ha detto che sarebbe venuto.'],
    remoto: ['Passato remoto or imperfetto', 'In history, literature and stories (and everyday speech in the south), single finished events are in the passato remoto: Dante nacque nel 1265, il re disse … Background, description and habits stay in the imperfetto. Many common verbs are irregular: fui, ebbi, feci, dissi, nacque, scrisse, vide, venne.', 'Era una notte buia quando qualcuno bussò alla porta.']
  },
  data: `
dom|___ ti chiami?|What’s your name?||come;chi;cosa|come|Come;Chi;Che cosa||dom|ti chiami|A name: come ti chiami? (literally “how do you call yourself?”).
dom|___ abiti?|Where do you live?||dove;quando;come|dove|Dove;Quando;Come||dom|abiti|
dom|___ è quel ragazzo?|Who is that boy?||chi;cosa;quale|chi|Chi;Che cosa;Quale||dom|quel ragazzo|A person: chi.
dom|___ fai stasera?|What are you doing tonight?||cosa;chi;come|cosa|Che cosa;Chi;Come||dom|fai|che cosa, che and cosa all mean “what”.
dom|___ costa il biglietto?|How much does the ticket cost?||quanto;come;quale|quanto|Quanto;Come;Quale||dom|costa|
dom|___ anni hai?|How old are you?||quanto;quale;come|quanto|Quanti;Quali;Come||dom|anni|quanto agrees: quanti anni (masculine plural).
dom|___ sorelle hai?|How many sisters do you have?||quanto;quale;chi|quanto|Quante;Quali;Chi||dom|sorelle|Feminine plural: quante.
dom|___ parte il treno per Bologna?|When does the train to Bologna leave?||quando;dove;perche|quando|Quando;Dove;Perché||dom|parte|
dom|___ studi l’italiano? — Perché mia moglie è di Bari.|Why are you learning Italian? — Because my wife is from Bari.||perche;come;quando|perche|Perché;Come;Quando||dom|Perché mia moglie|perché means both “why” and “because”.
dom|___ è il tuo numero di telefono?|What’s your phone number?||quale;cosa;come|quale|Qual;Che cosa;Come||dom|numero|Asking for one piece of information: qual è (no apostrophe).
neg|Non bevo ___ il caffè la sera.|I never drink coffee in the evening.||mai;niente;piu|mai|mai;niente;più||neg|la sera|Never: non … mai.
neg|Non ho mangiato ___ oggi.|I haven’t eaten anything today.||niente;nessuno;mai|niente|niente;nessuno;mai||neg|mangiato|Nothing: non … niente (or nulla).
neg|Non c’è ___ in ufficio.|There’s nobody in the office.||nessuno;niente;mai|nessuno|nessuno;niente;mai||neg|in ufficio|
neg|Non fumo ___: ho smesso l’anno scorso.|I don’t smoke any more: I quit last year.||piu;ancora;mai|piu|più;ancora;mai||neg|ho smesso|Not any more: non … più.
neg|Il treno non è ___ arrivato.|The train hasn’t arrived yet.||ancora;piu;mai|ancora|ancora;più;mai||neg|arrivato|Not yet: non … ancora.
neg|— Io non ci vado. — ___ io.|— I’m not going. — Me neither.||neanche;nessuno;mai|neanche|Neanche;Nessuno;Mai||neg|Io non ci vado|Me neither: neanche io (or nemmeno io).
neg|___ è venuto alla festa.|Nobody came to the party.||nessuno;niente;neanche|nessuno|Nessuno;Niente;Neanche||neg|è venuto|Before the verb, nessuno needs no non.
neg|Non sono ___ stato a Venezia.|I’ve never been to Venice.||mai;piu;ancora|mai|mai;più;ancora||neg|stato|In compound tenses mai usually goes between the auxiliary and the participle.
stare|Non posso parlare, ___.|I can’t talk, I’m driving.|guidare|ger;per;appena|ger|sto guidando;sto per guidare;ho appena guidato||stare|Non posso parlare|Right now: stare + gerund.
stare|Sono le otto meno un minuto: lo spettacolo ___.|It’s one minute to eight: the show is about to start.|cominciare|ger;per;appena|per|sta cominciando;sta per cominciare;è appena cominciato||stare|otto meno un minuto|About to happen: stare per + infinitive.
stare|Non ho fame, ___.|I’m not hungry, I’ve just eaten.|mangiare|ger;per;appena|appena|sto mangiando;sto per mangiare;ho appena mangiato||stare|Non ho fame|Just happened: appena + participle.
stare|Luca non può rispondere: ___ la doccia.|Luca can’t answer: he’s having a shower.|fare|ger;per;appena|ger|sta facendo;sta per fare;ha appena fatto||stare|non può rispondere|fare → facendo (irregular gerund).
stare|Sono a casa da cinque minuti: ___.|I’ve been home five minutes: I’ve just arrived.|arrivare|ger;per;appena|appena|sto arrivando;sto per arrivare;sono appena arrivato||stare|da cinque minuti|arrivare takes essere: sono appena arrivato / arrivata.
stare|Non disturbare i bambini: ___.|Don’t disturb the children: they’re sleeping.|dormire|ger;per;appena|ger|stanno dormendo;stanno per dormire;hanno appena dormito||stare|Non disturbare|
stare|Non piove ancora, ma ___.|It isn’t raining yet, but it’s about to.|piovere|ger;per;appena|per|sta piovendo;sta per piovere;è appena piovuto||stare|Non piove ancora|
stare|Ho finito il libro proprio ora: ___ l’ultima pagina.|I finished the book just now: I’ve just read the last page.|leggere|ger;per;appena|appena|sto leggendo;sto per leggere;ho appena letto||stare|proprio ora|
imper|Marco, ___ la finestra, per favore!|Marco, close the window, please!|chiudere|tu;voi;lei|tu|chiudi;chiudete;chiuda||imper|Marco|tu of an -ere verb: like the present, chiudi.
imper|Bambini, ___ qui!|Children, come here!|venire|tu;voi;lei|voi|vieni;venite;venga||imper|Bambini|
imper|Signora, ___ pure!|Do come in, madam!|entrare|tu;voi;lei|lei|entra;entrate;entri||imper|Signora|Lei: the present subjunctive, entri.
imper|Dai, ___ una pizza stasera!|Come on, let’s have a pizza tonight!|mangiare|tu;noi;voi|noi|mangia;mangiamo;mangiate||imper|Dai|Let’s: the noi form.
imper|Luca, non ___ così veloce!|Luca, don’t drive so fast!|guidare|tu;neg;voi|neg|guida;guidare;guidate||imper|non|Negative tu: non + infinitive.
imper|Ragazzi, non ___ tardi!|Guys, don’t be late!|fare|tu;neg;voi|voi|fa’;fare;fate||imper|Ragazzi|Negative voi: just add non, non fate.
imper|Signor Rossi, prego, ___!|Please take a seat, Mr Rossi!|accomodarsi|tu;voi;lei|lei|accomodati;accomodatevi;si accomodi||imper|Signor Rossi|With Lei the pronoun goes before: si accomodi.
imper|Sara, ___ questo libro, è bellissimo!|Sara, read this book, it’s wonderful!|leggere|tu;voi;lei|tu|leggi;leggete;legga||imper|Sara|
rel|Il ragazzo ___ vedi è mio fratello.|The boy you can see is my brother.||che;cui;chi_r|che|che;cui;chi||rel|vedi|Direct object: che.
rel|La città in ___ vivo è piccola.|The town I live in is small.||che;cui;chi_r|cui|che;cui;chi||rel|in|After a preposition: cui.
rel|L’amica a ___ ho scritto non ha risposto.|The friend I wrote to hasn’t answered.||che;cui;chi_r|cui|che;cui;chi||rel|a|
rel|___ studia, impara.|Whoever studies, learns.||che;quello;chi_r|chi_r|Che;Quello che;Chi||rel|studia, impara|chi = whoever, with a singular verb.
rel|Non capisco ___ dici.|I don’t understand what you’re saying.||che;quello;cui|quello|che;quello che;cui||rel|capisco|“What” = the thing that: quello che or ciò che.
rel|È un film ___ finale è bellissimo.|It’s a film whose ending is wonderful.||che;cui;ilcui|ilcui|che;cui;il cui||rel|finale|Whose: il cui agrees with finale.
rel|Ho una collega ___ parla cinque lingue.|I have a colleague who speaks five languages.||che;cui;chi_r|che|che;cui;chi||rel|parla|Subject: che.
rel|È la ragione per ___ sono venuto.|That’s the reason why I came.||che;cui;quello|cui|che;cui;quello che||rel|per|
rel|Ecco la signora ___ figlia lavora con me.|Here’s the lady whose daughter works with me.||che;cui;ilcui|ilcui|che;cui;la cui||rel|figlia|la cui agrees with figlia.
si|In questo ristorante ___ molto bene.|You eat very well in this restaurant.|mangiare|sing;plur;ci|sing|si mangia;si mangiano;ci si mangia||si|ristorante|People in general: si + third person singular.
si|In Italia ___ molti caffè al giorno.|In Italy people drink a lot of coffees a day.|bere|sing;plur;ci|plur|si beve;si bevono;ci si beve||si|molti caffè|With a plural object the verb is plural.
si|D’estate ___ presto per evitare il caldo.|In summer people get up early to avoid the heat.|alzarsi|sing;plur;ci|ci|si alza;si alzano;ci si alza||si|presto|A reflexive verb can’t have “si si”: ci si alza.
si|Qui non ___ fumare.|You can’t smoke here.|potere|sing;plur;ci|sing|si può;si possono;ci si può||si|fumare|With an infinitive after it: si può.
si|In quel negozio ___ libri usati.|They sell second-hand books in that shop.|vendere|sing;plur;ci|plur|si vende;si vendono;ci si vende||si|libri usati|
si|Con questo traffico ___ subito.|With this traffic you get annoyed straight away.|innervosirsi|sing;plur;ci|ci|si innervosisce;si innervosiscono;ci si innervosisce||si|subito|innervosirsi is reflexive: ci si innervosisce.
si|Come ___ “spoon” in italiano?|How do you say “spoon” in Italian?|dire|sing;plur;ci|sing|si dice;si dicono;ci si dice||si|Come|
pass|Il Colosseo ___ costruito nel primo secolo.|The Colosseum was built in the first century.|costruire|essere;venire;andare|essere|è stato;è venuto;è andato||pass|nel primo secolo|Compound tenses: only essere.
pass|Questo modulo ___ compilato in stampatello.|This form must be filled in in capital letters.|compilare|essere;venire;andare|andare|è;viene;va||pass|in stampatello|Must be: andare + participle.
pass|La lettera ___ spedita ieri.|The letter was sent yesterday.|spedire|essere;venire;andare|essere|è stata;è venuta;è andata||pass|ieri|The participle agrees: la lettera è stata spedita.
pass|Le medicine ___ tenute lontano dai bambini.|Medicines must be kept away from children.|tenere|essere;venire;andare|andare|sono;vengono;vanno||pass|lontano dai bambini|
pass|Il quadro ___ rubato due volte.|The painting has been stolen twice.|rubare|essere;venire;andare|essere|è stato;è venuto;è andato||pass|due volte|
pass|Questa frase non ___ presa alla lettera.|This sentence shouldn’t be taken literally.|prendere|essere;venire;andare|andare|è;viene;va||pass|alla lettera|
pass|I risultati ___ pubblicati la settimana scorsa.|The results were published last week.|pubblicare|essere;venire;andare|essere|sono stati;sono venuti;sono andati||pass|la settimana scorsa|
pass|La pasta ___ cotta al dente.|Pasta should be cooked al dente.|cuocere|essere;venire;andare|andare|è;viene;va||pass|al dente|
indir|«Sono stanca», ha detto Anna. → Anna ha detto che ___ stanca.|Anna said she was tired.|essere|imp;trap;condp|imp|era;era stata;sarebbe stata||indir|«Sono stanca»|Present → imperfetto.
indir|«Ho perso il treno», ha detto Marco. → Marco ha detto che ___ il treno.|Marco said he had missed the train.|perdere|imp;trap;condp|trap|perdeva;aveva perso;avrebbe perso||indir|«Ho perso»|Passato prossimo → trapassato.
indir|«Verrò domani», ha detto Giulia. → Giulia ha detto che ___ il giorno dopo.|Giulia said she would come the next day.|venire|imp;trap;condp|condp|veniva;era venuta;sarebbe venuta||indir|«Verrò»|Future → condizionale passato, not presente. In speech you also hear “veniva”.
indir|«Abito a Napoli», mi ha detto. → Mi ha detto che ___ a Napoli.|He told me he lived in Naples.|abitare|imp;trap;condp|imp|abitava;aveva abitato;avrebbe abitato||indir|«Abito»|
indir|«Ho già mangiato», ha detto Pietro. → Pietro ha detto che ___ già.|Pietro said he had already eaten.|mangiare|imp;trap;condp|trap|mangiava;aveva mangiato;avrebbe mangiato||indir|«Ho già mangiato»|
indir|«Ti chiamerò stasera», mi ha detto. → Mi ha detto che mi ___ la sera.|He told me he would call me that evening.|chiamare|imp;trap;condp|condp|chiamava;aveva chiamato;avrebbe chiamato||indir|«Ti chiamerò»|
indir|«Lavoravo in banca», ha raccontato. → Ha raccontato che ___ in banca.|She said she used to work at a bank.|lavorare|imp;trap;condp|imp|lavorava;aveva lavorato;avrebbe lavorato||indir|«Lavoravo»|The imperfetto stays the imperfetto.
indir|«Sono andati via», ha detto la portinaia. → La portinaia ha detto che ___ via.|The concierge said they had left.|andare|imp;trap;condp|trap|andavano;erano andati;sarebbero andati||indir|«Sono andati»|
remoto|Dante ___ a Firenze nel 1265.|Dante was born in Florence in 1265.|nascere|rem;imp_r|rem|nacque;nasceva||remoto|nel 1265|nascere → nacque (irregular).
remoto|Quando Garibaldi ___ a Marsala, aveva con sé mille uomini.|When Garibaldi landed at Marsala, he had a thousand men with him.|sbarcare|rem;imp_r|rem|sbarcò;sbarcava||remoto|aveva con sé|The event: passato remoto; the background: imperfetto.
remoto|Quella sera ___ freddo e la strada era deserta.|That evening it was cold and the street was deserted.|fare|rem;imp_r|imp_r|fece;faceva||remoto|era deserta|Description: imperfetto.
remoto|All’improvviso qualcuno ___ alla porta.|Suddenly someone knocked at the door.|bussare|rem;imp_r|rem|bussò;bussava||remoto|All’improvviso|
remoto|Leonardo ___ diciassette anni a Milano, alla corte degli Sforza.|Leonardo spent seventeen years in Milan, at the Sforza court.|passare|rem;imp_r|rem|passò;passava||remoto|diciassette anni|A finished period with its length: passato remoto.
remoto|Mentre il re ___, i soldati entrarono nel palazzo.|While the king was sleeping, the soldiers entered the palace.|dormire|rem;imp_r|imp_r|dormì;dormiva||remoto|Mentre|
remoto|Il poeta ___ la sua ultima opera poco prima di morire.|The poet wrote his last work shortly before he died.|scrivere|rem;imp_r|rem|scrisse;scriveva||remoto|poco prima di morire|scrivere → scrisse.
remoto|Alla fine il re ___: «Basta così!»|In the end the king said: “That’s enough!”|dire|rem;imp_r|rem|disse;diceva||remoto|Alla fine|dire → disse.
`
});
