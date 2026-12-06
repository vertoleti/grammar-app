/* Konjunktiv II & Passiv. Format: see shared/lines.js. Each item lists its own choices. */
buildLine({
  id: 'de-konj', step1: 'Which construction?', step1Short: 'Construction', scoreLabel: 'Constructions right',
  kinds: [],
  topics: {
    k2: 'Konjunktiv II · Would, could, if',
    pas: 'Passiv · Passive',
    k2p: 'Konjunktiv II der Vergangenheit · Would have',
    k2zeit: 'Noch möglich oder vorbei? · Still possible or too late',
    ofu: 'Oberfeldumstellung · Word order with a double infinitive'
  },
  levels: { k2: 'B1', pas: 'B1', k2p: 'B2', k2zeit: 'B1', ofu: 'C1' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    k2: [['cond', 'Unreal or real conditions', 'k2_unreal k2_real'], ['polite', 'Polite requests and advice', 'k2_polite k2_advice'], ['wish', 'Wishes and als ob', 'k2_wish k2_als_ob']],
    pas: [['werden', 'wird gebaut', 'pass'], ['perf', 'ist gebaut worden', 'pass_perf'], ['state', 'ist geöffnet', 'pass_state'], ['modal', 'muss gemacht werden', 'pass_modal']],
    k2p: [['past', 'hätte / wäre + participle', 'k2_past k2_real k2_als_ob'], ['fast', 'fast, beinahe', 'k2_fast'], ['modal', 'hätte kommen sollen', 'k2_modal_past']],
    k2zeit: [['now', 'Still possible: würde / wäre / hätte', 'k2_now k2_real'], ['gone', 'Too late: hätte / wäre + participle', 'k2_gone'], ['hw', 'hätte or wäre?', 'k2_hw'], ['mixed', 'Past cause, result now', 'k2_mixed']],
    ofu: [['k2', '…, dass er hätte kommen können', 'ofu_k2'], ['perf', '…, weil er hat arbeiten müssen', 'ofu_perf ofu_lassen'], ['end', 'No double infinitive: verb last', 'ofu_end ofu_modal']]
  },
  opts: {
    k2hs: { name: 'hätte / wäre · Konjunktiv II of haben, sein', use: 'the special forms hätte and wäre: unreal conditions, wishes and polite requests (ich hätte gern); with a participle they form the past: hätte gemacht, wäre gekommen' },
    k2w: { name: 'würde + Infinitiv · would + infinitive', use: 'würde + infinitive at the end: the usual Konjunktiv II for almost all other verbs (ich würde fahren, ich würde helfen)' },
    k2m: { name: 'Modalverb / wüsste · Modal verbs and wissen', use: 'modals and a few common verbs have their own forms: könnte, müsste, dürfte, sollte, wollte, wüsste, käme, ginge' },
    ind: { name: 'Indikativ · Real (indicative)', use: 'for facts and real possibilities: wenn ich Zeit habe (and I might), als ich jung war' },
    kgeg: { name: 'Gegenwart · Still possible / imagined now', use: 'würde + infinitive, or wäre, hätte, könnte, käme: the situation is now or later, so it could still happen (or is simply imagined): Wenn ich Zeit hätte, würde ich kommen' },
    kver: { name: 'Vergangenheit · Too late, it didn’t happen', use: 'hätte / wäre + Partizip II: the moment has passed and the chance is gone: Wenn ich Zeit gehabt hätte, wäre ich gekommen. Never würde here' },
    ofu: { name: 'Oberfeldumstellung · hätte / hat in front', use: 'with a double infinitive (kommen können, sagen sollen, reparieren lassen) in a subordinate clause, the conjugated hätte, hat or hatte moves in front of both infinitives: …, dass er hätte kommen können' },
    vend: { name: 'Verb am Ende · Conjugated verb last', use: 'the normal subordinate-clause order, the conjugated verb at the very end: …, dass er gekommen wäre, …, dass er kommen würde' },
    ofupart: { name: 'Modalverb ohne Infinitiv · gekonnt, gewollt', use: 'a modal verb with no other infinitive is a full verb: normal participle (gekonnt, gewollt, gedurft) and normal order: …, obwohl er es nicht gewollt hätte' },
    pp: { name: 'Passiv Präsens · wird + Partizip', use: 'something is being done (now, or in general): wird gebaut' },
    ppt: { name: 'Passiv Präteritum · wurde + Partizip', use: 'something was done: wurde gebaut, wurden verschickt' },
    pperf: { name: 'Passiv Perfekt · ist … worden', use: 'something has been done: ist gebaut worden. Worden, not geworden' },
    zust: { name: 'Zustandspassiv · ist + Partizip', use: 'the resulting state, not the action: die Tür ist geöffnet (it is open now)' },
    pmod: { name: 'Passiv mit Modalverb · muss … werden', use: 'modal + participle + werden at the end: muss repariert werden, darf nicht geraucht werden' }
  },
  rules: {
    k2_unreal: ['Unreal conditions: Konjunktiv II in both parts', 'For something that isn’t true or isn’t likely, both the wenn-part and the main part use Konjunktiv II: wäre, hätte, könnte, or würde + infinitive. The wenn-part usually uses wäre/hätte or a modal; würde is more common in the main part.', 'Wenn ich Zeit hätte, würde ich dich besuchen.'],
    k2_real: ['Real conditions and facts: indicative', 'If something is a real possibility or a fact, use the normal indicative: Wenn ich Zeit habe, komme ich (I might well have time). Als + past fact: indicative too.', 'Wenn ich Zeit habe, komme ich vorbei.'],
    k2_polite: ['Polite requests', 'Konjunktiv II makes requests polite: Ich hätte gern …, Könnten Sie …?, Würden Sie …?, Wäre es möglich, …?', 'Ich hätte gern ein Glas Wasser.'],
    k2_advice: ['Advice: sollte, würde an deiner Stelle', 'Du solltest … (you should) and An deiner Stelle würde ich … (if I were you I would) are the standard ways to give advice.', 'Du solltest mehr schlafen.'],
    k2_wish: ['Wishes', 'Ich wünschte, … and Wenn … doch nur … take Konjunktiv II: Ich wünschte, ich hätte mehr Zeit. Wenn ich nur reich wäre!', 'Ich wünschte, ich hätte mehr Geld.'],
    k2_als_ob: ['als ob + Konjunktiv II', 'Als ob (as if) is followed by Konjunktiv II, because the comparison isn’t real: Er tut so, als ob er alles wüsste.', 'Er tut so, als ob er alles wüsste.'],
    k2_past: ['Past unreal: hätte / wäre + participle', 'For something that didn’t happen in the past: hätte or wäre + Partizip II. Use wäre with the verbs that take sein in the Perfekt (gehen, fahren, kommen, bleiben).', 'Wenn ich das gewusst hätte, wäre ich gekommen.'],
    k2_fast: ['fast / beinahe + Konjunktiv II past', 'Fast and beinahe (almost) with the Konjunktiv II past describe something that nearly happened but didn’t.', 'Ich hätte fast den Bus verpasst.'],
    k2_modal_past: ['Modal verbs in the past unreal', 'hätte + infinitive + modal infinitive at the end (a “double infinitive”): Das hättest du nicht sagen sollen.', 'Das hättest du nicht sagen sollen.'],
    k2_now: ['Still possible: Konjunktiv II Gegenwart', 'If the situation is now or in the future, use the present Konjunktiv II: würde + infinitive, or the one-word forms wäre, hätte, könnte, müsste, wüsste, käme. It can still happen (Wenn er morgen käme …) or is just untrue right now (Wenn ich ein Vogel wäre …). Signals: jetzt, noch, heute, morgen, nächste Woche.', 'Wenn ich morgen Zeit hätte, würde ich dir helfen.'],
    k2_gone: ['Too late: Konjunktiv II Vergangenheit', 'If the moment has passed, nothing can change it any more: hätte or wäre + Partizip II, never würde. Signals: gestern, letztes Jahr, damals, schon weg, schade, leider war …', 'Wenn ich gestern Zeit gehabt hätte, hätte ich dir geholfen.'],
    k2_hw: ['hätte or wäre in the past?', 'Choose exactly as in the Perfekt: wäre with verbs of movement or change of state (gehen, fahren, kommen, ziehen, einschlafen, werden) and with sein, bleiben, passieren, begegnen; hätte with all other verbs, including gefallen, helfen, leihen.', 'Ich wäre gekommen, und ich hätte dir geholfen.'],
    k2_mixed: ['Mixed: past cause, result now', 'Each half of the sentence takes its own time. A cause in the past (hätte / wäre + participle) can have a result now (wäre, könnte, würde + infinitive): Wenn ich gestern nicht so lange gefeiert hätte, wäre ich jetzt nicht so müde.', 'Wenn ich mehr gespart hätte, könnte ich mir jetzt ein Auto kaufen.'],
    ofu_k2: ['Oberfeldumstellung: hätte in front of the double infinitive', 'In a subordinate clause the conjugated verb normally goes last. The double infinitive (Ersatzinfinitiv: kommen können, sagen sollen, reparieren lassen) is the exception: hätte moves to the front of the verb group. Not *dass er kommen können hätte*, but: dass er hätte kommen können. The modal stays an infinitive (können, not gekonnt).', 'Ich weiß, dass ich früher hätte anrufen sollen.'],
    ofu_perf: ['Perfekt with a double infinitive: hat in front', 'The same rule holds for the indicative Perfekt and Plusquamperfekt: …, weil er hat arbeiten müssen; …, nachdem sie hatte warten müssen. In speech many people avoid this and use the Präteritum instead: weil er arbeiten musste.', 'Er war sauer, weil er am Sonntag hatte arbeiten müssen.'],
    ofu_lassen: ['lassen, sehen, hören also make a double infinitive', 'Lassen with another verb forms a double infinitive (hat reparieren lassen, not *reparieren gelassen*), and often sehen and hören too. So the same order rule applies: …, dass sie ihr Fahrrad hat reparieren lassen.', 'Sie erzählt, dass sie ihr Fahrrad hat reparieren lassen.'],
    ofu_end: ['No double infinitive: the verb goes last', 'Only a double infinitive moves hätte or hat to the front. With a participle (gekommen wäre, gewusst hätte), with würde + infinitive (kommen würde) or with a modal + one infinitive (kommen könnte), the conjugated verb stays at the very end.', 'Er tut so, als ob er nichts davon gewusst hätte.'],
    ofu_modal: ['Modal verb without an infinitive: participle, verb last', 'If a modal verb has no other verb with it, it is a full verb and takes its normal participle: gekonnt, gewollt, gemusst, gedurft. Then there is no double infinitive, and the conjugated verb goes last as usual.', 'Ich glaube nicht, dass er das gewollt hätte.'],
    pass: ['The passive with werden', 'The passive puts the action in focus, not the person doing it: werden (conjugated) + Partizip II at the end. Present: wird gebaut. Simple past: wurde gebaut. The doer, if mentioned, comes with von + dative.', 'Die Brücke wurde 1890 gebaut.'],
    pass_perf: ['Passive perfect: ist … worden', 'The passive perfect uses sein + participle + worden. In the passive the participle of werden is worden, without ge-.', 'Der Dieb ist gestern verhaftet worden.'],
    pass_state: ['Zustandspassiv: sein + participle', 'Sein + participle describes the state that results from an action: Die Tür ist geöffnet (it is open). Werden + participle describes the action itself: Die Tür wird um acht geöffnet (someone opens it at eight).', 'Die Tür ist geöffnet.'],
    pass_modal: ['Passive with a modal verb', 'The modal verb is conjugated, the participle and werden go to the end: muss repariert werden, darf nicht geraucht werden, kann gelöst werden.', 'Das Auto muss repariert werden.']
  },
  fnote: q => `${q.hint ? q.hint + ' → ' : ''}${q.forms[q.a2]}.`,
  data: `
k2|Wenn ich Zeit ___, würde ich dich besuchen.|If I had time, I'd visit you.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;würde|hätte|k2_unreal|würde|
k2|Wenn ich du ___, würde ich das nicht machen.|If I were you, I wouldn't do that.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;bin;sei|wäre|k2_unreal|würde|
k2|___ Sie mir bitte helfen?|Could you help me, please?|können|k2hs;k2w;k2m;ind|k2m|Könnten;Konnten;Können;Kannten|Könnten|k2_polite|bitte|
k2|Ich ___ gern ein Glas Wasser.|I'd like a glass of water.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;hat|hätte|k2_polite|gern|
k2|An deiner Stelle ___ ich zum Arzt gehen.|If I were you I'd go to the doctor.|werden|k2hs;k2w;k2m;ind|k2w|würde;wurde;werde;wird|würde|k2_advice|An deiner Stelle|
k2|Du ___ mehr schlafen.|You should sleep more.|sollen|k2hs;k2w;k2m;ind|k2m|solltest;sollst;sollest;solltet|solltest|k2_advice|mehr|
k2|Ich wünschte, ich ___ mehr Geld.|I wish I had more money.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;hätten|hätte|k2_wish|wünschte|
k2|Es ___ so schön, wenn du jetzt hier wärst.|It would be so nice if you were here now.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;ist;sei|wäre|k2_unreal|wärst|
k2|Wenn ich reich wäre, ___ ich um die Welt reisen.|If I were rich, I'd travel around the world.|werden|k2hs;k2w;k2m;ind|k2w|würde;wurde;werde;wäre|würde|k2_unreal|wäre|
k2|Er tut so, als ob er alles ___.|He acts as if he knew everything.|wissen|k2hs;k2w;k2m;ind|k2m|wüsste;wusste;weiß;wisse|wüsste|k2_als_ob|als ob|After als ob, Konjunktiv II is usual; Konjunktiv I (wisse) is also correct, mostly in writing.|B2|wisse
k2|Wenn ich morgen Zeit ___, komme ich vorbei.|If I have time tomorrow, I'll drop by.|haben|k2hs;k2w;k2m;ind|ind|habe;hätte;hatte;würde|habe|k2_real|komme|A real possibility, and the main clause is indicative too (komme).
k2|Als ich jung ___, hatte ich lange Haare.|When I was young, I had long hair.|sein|k2hs;k2w;k2m;ind|ind|war;wäre;bin;sei|war|k2_real|Als|
k2|Wenn er mehr üben ___, könnte er besser spielen.|If he practised more, he could play better.|werden|k2hs;k2w;k2m;ind|k2w|würde;wurde;wird;werde|würde|k2_unreal|könnte||B2
k2|Wenn ich fliegen ___, wäre ich jetzt bei dir.|If I could fly, I'd be with you now.|können|k2hs;k2w;k2m;ind|k2m|könnte;konnte;kann;könne|könnte|k2_unreal|wäre|
pas|Das Haus ___ gerade renoviert.|The house is being renovated right now.|werden|pp;ppt;pperf;zust|pp|wird;wurde;ist;worden|wird|pass|gerade|
pas|Die Brücke ___ 1890 gebaut.|The bridge was built in 1890.|werden|pp;ppt;pperf;zust|ppt|wird;wurde;ist;war|wurde|pass|1890|
pas|Der Dieb ist gestern verhaftet ___.|The thief was arrested yesterday.|werden|pp;ppt;pperf;zust|pperf|geworden;worden;wurde;gewesen|worden|pass_perf|verhaftet||B2
pas|In Österreich ___ Deutsch gesprochen.|German is spoken in Austria.|werden|pp;ppt;pperf;zust|pp|wird;wurde;ist;werden|wird|pass|gesprochen|
pas|Die Tür ___ schon seit acht Uhr geöffnet. Wir können hineingehen.|The door has been open since eight. We can go in.|sein|pp;ppt;pperf;zust|zust|ist;wird;wurde;war|ist|pass_state|seit acht Uhr|seit + now: a state that lasts, Zustandspassiv with sein.|B2
pas|Die Tür ___ um acht geöffnet. Bis dahin ist sie zu.|The door is opened at eight. Until then it's closed.|werden|pp;ppt;pperf;zust|pp|ist;wird;wurde;war|wird|pass_state|um acht|The action at a time: Vorgangspassiv with werden.|B2
pas|Das Auto muss repariert ___.|The car must be repaired.|werden|pp;ppt;pmod;zust|pmod|werden;worden;wird;sein|werden|pass_modal|muss|
pas|Die Briefe ___ gestern verschickt.|The letters were sent yesterday.|werden|pp;ppt;pperf;zust|ppt|wurden;wurde;werden;sind|wurden|pass|gestern|
pas|Hier darf nicht geraucht ___.|Smoking isn't allowed here.|werden|pp;ppt;pmod;zust|pmod|werden;worden;wird;sein|werden|pass_modal|darf|
pas|Das Museum ___ 1990 eröffnet worden.|The museum was opened in 1990.|sein|pp;ppt;pperf;zust|pperf|ist;hat;wird;wurde|ist|pass_perf|worden|The passive perfect is formed with sein.|B2
pas|Das Problem kann leicht gelöst ___.|The problem can be solved easily.|werden|pp;ppt;pmod;zust|pmod|werden;worden;wird;sein|werden|pass_modal|kann||B2
pas|Der Brief ___ gestern von meiner Oma geschrieben.|The letter was written by my grandma yesterday.|werden|pp;ppt;pperf;zust|ppt|wurde;wird;war;ist|wurde|pass|von meiner Oma|The doer comes with von + dative.
k2p|Wenn ich das gewusst ___, wäre ich gekommen.|If I'd known that, I would have come.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_past|gewusst|
k2p|Wenn du früher losgefahren ___, hättest du den Zug erreicht.|If you'd left earlier, you'd have caught the train.|sein|k2hs;k2w;k2m;ind|k2hs|wärst;hättest;warst;bist|wärst|k2_past|losgefahren|Losfahren takes sein in the Perfekt, so: wärst.
k2p|Ich ___ fast den Bus verpasst.|I almost missed the bus.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_fast|fast||C1
k2p|Das ___ du nicht sagen sollen.|You shouldn't have said that.|haben|k2hs;k2w;k2m;ind|k2hs|hättest;hattest;hast;wärst|hättest|k2_modal_past|sollen||C1
k2p|Wenn es nicht geregnet hätte, ___ wir gewandert.|If it hadn't rained, we would have gone hiking.|sein|k2hs;k2w;k2m;ind|k2hs|wären;hätten;waren;würden|wären|k2_past|gewandert|Wandern takes sein.
k2p|Ohne deine Hilfe ___ ich das nie geschafft.|Without your help I'd never have managed it.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;wäre;hatte;würde|hätte|k2_past|Ohne deine Hilfe|
k2p|Wir ___ gern länger geblieben.|We would have liked to stay longer.|sein|k2hs;k2w;k2m;ind|k2hs|wären;hätten;waren;würden|wären|k2_past|geblieben|Bleiben takes sein.
k2|Wenn ich reich ___, würde ich ein Haus am Meer kaufen.|If I were rich, I'd buy a house by the sea.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;bin;würde|wäre|k2_unreal|würde|
k2|An deiner Stelle ___ ich mehr schlafen.|In your place I'd sleep more.|schlafen|k2hs;k2w;k2m;ind|k2w|würde;wurde;werde;wäre|würde|k2_advice|An deiner Stelle|
k2|Du ___ öfter Sport machen.|You should do sport more often.|sollen|k2hs;k2w;k2m;ind|k2m|solltest;sollst;würdest;hättest|solltest|k2_advice|öfter|Advice: solltest (Konjunktiv II of sollen).
k2|Wenn ich Zeit habe, ___ ich morgen vorbei.|If I have time, I'll drop by tomorrow.|kommen|k2hs;k2w;k2m;ind|ind|komme;käme;würde;kam|komme|k2_real|Wenn ich Zeit habe|A real possibility: indicative in both parts.
k2|Wenn ich doch nur mehr Zeit ___!|If only I had more time!|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_wish|doch nur|
k2|___ du mir bitte das Fenster aufmachen?|Would you open the window for me, please?|aufmachen|k2hs;k2w;k2m;ind|k2w|Würdest;Wirst;Wurdest;Hättest|Würdest|k2_polite|bitte|
k2|Wenn wir ein Auto ___, könnten wir ans Meer fahren.|If we had a car, we could drive to the sea.|haben|k2hs;k2w;k2m;ind|k2hs|hätten;hatten;haben;würden|hätten|k2_unreal|könnten|
k2|Es ___ schön, wenn du kommen könntest.|It would be lovely if you could come.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;ist;würde|wäre|k2_unreal|könntest|
pas|Hier ___ Deutsch gesprochen.|German is spoken here.|werden|pp;ppt;pperf;zust|pp|wird;wurde;ist;worden|wird|pass|Hier|
pas|Das Paket ___ gestern geliefert.|The parcel was delivered yesterday.|werden|pp;ppt;pperf;zust|ppt|wird;wurde;ist;war|wurde|pass|gestern|
pas|Die Fenster ___ jeden Freitag geputzt.|The windows are cleaned every Friday.|werden|pp;ppt;pperf;zust|pp|werden;wird;wurden;sind|werden|pass|jeden Freitag|Plural subject: werden.
pas|Das Geschäft ist heute ___.|The shop is closed today.|schließen|pp;ppt;pperf;zust|zust|geschlossen;geschließt;schließt;schloss|geschlossen|pass_state|ist heute|A state (it is closed): sein + participle.
pas|Der Brief muss noch ___ werden.|The letter still has to be written.|schreiben|pp;ppt;pperf;pmod|pmod|geschrieben;schreiben;schrieb;geschreibt|geschrieben|pass_modal|muss noch|
pas|Das Auto ist schon ___ worden.|The car has already been repaired.|reparieren|pp;ppt;pperf;zust|pperf|repariert;gerepariert;reparieren;reparierte|repariert|pass_perf|worden|
pas|In diesem Raum darf nicht geraucht ___.|Smoking is not allowed in this room.|werden|pp;ppt;pperf;pmod|pmod|werden;wird;worden;geworden|werden|pass_modal|darf|With a modal, werden stays in the infinitive at the end.
pas|Die Stadt ___ 1944 bei einem Angriff zerstört.|The city was destroyed in an air raid in 1944.|werden|pp;ppt;pperf;zust|ppt|wurde;wird;ist;war|wurde|pass|1944|
pas|Die Tür ___ den ganzen Tag geöffnet. Wir können jederzeit reingehen.|The door is open all day. We can go in any time.|sein|pp;ppt;pperf;zust|zust|ist;wird;wurde;worden|ist|pass_state|den ganzen Tag|A state that lasts all day: Zustandspassiv with sein.
pas|Die Gäste sind schon ___ worden.|The guests have already been informed.|informieren|pp;ppt;pperf;zust|pperf|informiert;geinformiert;informieren;informierte|informiert|pass_perf|worden|
pas|Von wem ___ das Bild im Jahr 1910 gemalt?|Who was the picture painted by in 1910?|werden|pp;ppt;pperf;zust|ppt|wurde;wird;war;ist|wurde|pass|Von wem|The person who does it: von + dative.
k2p|Wenn du angerufen ___, hätte ich dich abgeholt.|If you'd called, I'd have picked you up.|haben|k2hs;k2w;k2m;ind|k2hs|hättest;hattest;wärst;hast|hättest|k2_past|angerufen|
k2p|Ich ___ gern mitgekommen, aber ich war krank.|I'd have liked to come along, but I was ill.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;hätte;war;würde|wäre|k2_past|mitgekommen|Mitkommen takes sein: wäre mitgekommen.
k2p|Das ___ ich nie gedacht!|I'd never have thought that!|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_past|gedacht|
k2p|Wenn es nicht geregnet ___, wären wir gewandert.|If it hadn't rained, we'd have gone hiking.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;wäre;hat|hätte|k2_past|geregnet|
k2p|Du ___ mich fragen sollen.|You should have asked me.|haben|k2hs;k2w;k2m;ind|k2hs|hättest;hattest;wärst;solltest|hättest|k2_modal_past|sollen|Modal in the past: hätte + infinitive + modal infinitive: hättest fragen sollen.
k2p|Wenn ich früher aufgestanden ___, hätte ich den Bus bekommen.|If I'd got up earlier, I'd have caught the bus.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;hätte;war;würde|wäre|k2_past|aufgestanden|Aufstehen takes sein.
k2p|Fast ___ ich den Termin vergessen.|I almost forgot the appointment.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_fast|Fast||C1
k2p|Er sah aus, als ob er die ganze Nacht nicht geschlafen ___.|He looked as if he hadn't slept all night.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_als_ob|als ob|After als ob, Konjunktiv II is usual; Konjunktiv I (habe) is also correct, mostly in writing.||habe
k2p|Ohne deine Hilfe ___ ich das nicht geschafft.|Without your help I wouldn't have managed it.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;wäre|hätte|k2_past|Ohne deine Hilfe|
k2p|Wir ___ früher losfahren müssen.|We should have left earlier.|haben|k2hs;k2w;k2m;ind|k2hs|hätten;hatten;wären;mussten|hätten|k2_modal_past|müssen|
k2p|Wenn sie mehr gelernt ___, hätte sie die Prüfung bestanden.|If she had studied more, she would have passed the exam.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;wäre;hat|hätte|k2_past|gelernt|
k2p|Beinahe ___ wir den Zug verpasst.|We nearly missed the train.|haben|k2hs;k2w;k2m;ind|k2hs|hätten;hatten;haben;wären|hätten|k2_fast|Beinahe||C1
k2p|Ich ___ das an deiner Stelle nicht gesagt.|I wouldn't have said that in your place.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;wäre;würde|hätte|k2_past|an deiner Stelle|
k2p|Wenn er gekommen ___, hätten wir gefeiert.|If he had come, we'd have celebrated.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;hätte;war;ist|wäre|k2_past|gekommen|
k2p|Das ___ nicht passieren dürfen.|That shouldn't have happened.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;wäre;hatte;durfte|hätte|k2_modal_past|dürfen|
k2|Wenn ich mehr Zeit ___, würde ich öfter Sport machen.|If I had more time, I'd do sport more often.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;hatte;habe;würde|hätte|k2_unreal|würde|
k2|Wenn es nicht so kalt ___, würden wir draußen sitzen.|If it weren't so cold, we'd sit outside.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;ist;sei|wäre|k2_unreal|würden|
k2|An deiner Stelle ___ ich mit ihm reden.|If I were you, I'd talk to him.|reden|k2hs;k2w;k2m;ind|k2w|würde;wurde;werde;wird|würde|k2_advice|An deiner Stelle|
k2|Du ___ weniger arbeiten, du siehst müde aus.|You should work less; you look tired.|sollen|k2hs;k2w;k2m;ind|k2m|solltest;sollst;würdest;hättest|solltest|k2_advice|siehst müde aus|
k2|Wenn ich die Antwort ___, würde ich es dir sagen.|If I knew the answer, I'd tell you.|wissen|k2hs;k2w;k2m;ind|k2m|wüsste;wusste;weiß;würde|wüsste|k2_unreal|würde|Wissen has its own Konjunktiv II: wüsste.
k2|Wenn ich Zeit habe, ___ ich dich morgen.|If I have time, I'll visit you tomorrow.|besuchen|k2hs;k2w;k2m;ind|ind|besuche;würde besuchen;besuchte;hätte besucht|besuche|k2_real|habe|A real possibility: indicative in both parts.
k2|___ du mir kurz dein Handy leihen?|Could you lend me your phone for a moment?|können|k2hs;k2w;k2m;ind|k2m|Könntest;Konntest;Kannst;Würdest|Könntest|k2_polite|kurz|
k2|Ich wünschte, du ___ hier.|I wish you were here.|sein|k2hs;k2w;k2m;ind|k2hs|wärst;warst;bist;würdest|wärst|k2_wish|wünschte|
k2|Er spricht, als ob er der Chef ___.|He talks as if he were the boss.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;ist;sei|wäre|k2_als_ob|als ob|After als ob, Konjunktiv II is usual; Konjunktiv I (sei) is also correct, mostly in writing.|B2|sei
k2|Es ___ schön, wenn du mitkommen könntest.|It would be nice if you could come along.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;ist;würde|wäre|k2_unreal|könntest|
k2|Wenn er jetzt ___, käme er noch rechtzeitig.|If he left now, he would still arrive on time.|losfahren|k2hs;k2w;k2m;ind|k2m|losführe;losfuhr;losfährt;losfahre|losführe|k2_unreal|käme|Strong verbs have old Konjunktiv II forms (führe, käme); in speech: wenn er jetzt losfahren würde.|C1
k2p|Wenn ich früher aufgestanden ___, hätte ich den Bus nicht verpasst.|If I had got up earlier, I wouldn't have missed the bus.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;hätte;war;bin|wäre|k2_past|aufgestanden|Aufstehen takes sein in the Perfekt, so: wäre.
k2p|Wir ___ fast den Zug verpasst.|We almost missed the train.|haben|k2hs;k2w;k2m;ind|k2hs|hätten;haben;hatten;wären|hätten|k2_fast|fast|Fast and beinahe: something that almost happened takes Konjunktiv II past.
k2p|Du hättest mich anrufen ___.|You should have called me.|sollen|k2hs;k2w;k2m;ind|k2m|sollen;gesollt;sollten;sollst|sollen|k2_modal_past|hättest|With a modal in the past unreal: hätte + infinitive + modal infinitive (double infinitive).
k2p|Wenn sie das gewusst hätte, ___ sie nicht gekommen.|If she had known that, she wouldn't have come.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;hätte;war;würde|wäre|k2_past|gekommen|Kommen takes sein: wäre gekommen.
k2p|Ich hätte das Buch gern gelesen, aber ich ___ keine Zeit.|I'd have liked to read the book, but I didn't have time.|haben|k2hs;k2w;k2m;ind|ind|hatte;hätte;habe;wäre|hatte|k2_real|aber|The wish is unreal (hätte … gelesen), but not having time really happened: indicative past, hatte. “ich hätte keine Zeit” would mean “I wouldn’t have time”.|B2
k2p|Er hätte das nicht sagen ___.|He shouldn't have said that.|dürfen|k2hs;k2w;k2m;ind|k2m|dürfen;gedurft;durfte;dürfte|dürfen|k2_modal_past|hätte|
pas|In Deutschland ___ viel Brot gegessen.|A lot of bread is eaten in Germany.|werden|pp;ppt;pperf;zust|pp|wird;wurde;ist;werden|wird|pass|In Deutschland|
pas|Das Museum ist letztes Jahr renoviert ___.|The museum was renovated last year.|werden|pp;ppt;pperf;zust|pperf|worden;geworden;wurde;gewesen|worden|pass_perf|ist|In the passive Perfekt the participle of werden is worden, not geworden.|B2
pas|Die Rechnung ___ seit Wochen bezahlt, du musst nichts mehr tun.|The bill has been paid for weeks; you don't need to do anything.|sein|pp;ppt;pperf;zust|zust|ist;wird;wurde;worden|ist|pass_state|seit Wochen|seit + now: the bill is in the paid state. Zustandspassiv with sein.|B2
pas|Die Aufgabe muss bis Freitag erledigt ___.|The task must be done by Friday.|werden|pp;ppt;pmod;zust|pmod|werden;worden;wird;sein|werden|pass_modal|muss|
pas|Hier darf nicht geparkt ___.|Parking is not allowed here.|werden|pp;ppt;pmod;zust|pmod|werden;worden;wird;sein|werden|pass_modal|darf|
pas|Der Vertrag ___ gestern von beiden Seiten unterschrieben.|The contract was signed by both sides yesterday.|werden|pp;ppt;pperf;zust|ppt|wurde;wird;ist;war|wurde|pass|von beiden Seiten|The agent comes with von + dative.|B2
pas|Das Restaurant ___ seit Montag geschlossen.|The restaurant has been closed since Monday.|sein|pp;ppt;pperf;zust|zust|ist;wird;wurde;worden|ist|pass_state|seit Montag|A state that lasts: Zustandspassiv.|B2
k2|Wenn ich reich ___, würde ich um die Welt reisen.|If I were rich, I’d travel around the world.|sein|k2hs;k2w;k2m;ind|k2hs|wäre;war;bin;würde|wäre|k2_unreal|würde|
k2|Ich ___ gern einen Kaffee.|I’d like a coffee.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;habe;hatte;würde|hätte|k2_polite|gern|
k2|Wenn es morgen regnet, ___ wir zu Hause.|If it rains tomorrow, we’ll stay at home.|bleiben|k2hs;k2w;k2m;ind|ind|bleiben;würden bleiben;blieben;wären|bleiben|k2_real|morgen|A real possibility: indicative.
pas|Hier ___ ein neues Kino gebaut.|A new cinema is being built here.|werden|pp;ppt;pperf;zust|pp|wird;wurde;ist;worden|wird|pass|Hier|
pas|Das Paket ___ gestern geschickt.|The parcel was sent yesterday.|werden|pp;ppt;pperf;zust|ppt|wurde;wird;ist;worden|wurde|pass|gestern|
pas|Die Tür ___ noch geöffnet. Wir können rein.|The door is still open. We can go in.|sein|pp;ppt;pperf;zust|zust|ist;wird;wurde;worden|ist|pass_state|noch|noch (still) describes a state: sein + participle.
pas|Das Problem muss sofort gelöst ___.|The problem must be solved immediately.|werden|pp;ppt;pperf;pmod|pmod|werden;worden;wird;sein|werden|pass_modal|muss|
pas|Die Fenster sind gestern geputzt ___.|The windows were cleaned yesterday.|werden|pp;ppt;pperf;zust|pperf|worden;geworden;wurden;gewesen|worden|pass_perf|geputzt||B2
k2p|Wenn du früher gekommen ___, hättest du ihn gesehen.|If you’d come earlier, you’d have seen him.|sein|k2hs;k2w;k2m;ind|k2hs|wärst;hättest;warst;bist|wärst|k2_past|gekommen|kommen takes sein: wärst gekommen.
k2p|Ich ___ dir gern geholfen, aber ich hatte keine Zeit.|I’d gladly have helped you, but I had no time.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;wäre;hatte;würde|hätte|k2_past|geholfen|
k2p|Fast ___ ich den Zug verpasst.|I nearly missed the train.|haben|k2hs;k2w;k2m;ind|k2hs|hätte;habe;hatte;wäre|hätte|k2_fast|Fast|
k2p|Du ___ früher anrufen sollen.|You should have called earlier.|haben|k2hs;k2w;k2m;ind|k2hs|hättest;hast;hattest;würdest|hättest|k2_modal_past|sollen|
k2p|Wenn wir den Bus genommen ___, wären wir pünktlich gewesen.|If we’d taken the bus, we would have been on time.|haben|k2hs;k2w;k2m;ind|k2hs|hätten;wären;hatten;würden|hätten|k2_past|genommen|
# Noch möglich oder vorbei? Still possible (Gegenwart) or too late (Vergangenheit)
k2zeit|Wenn ich morgen frei hätte, ___.|If I had tomorrow off, I'd come along.|mitkommen|kgeg;kver;ind|kgeg|würde ich mitkommen;wäre ich mitgekommen;hätte ich mitgekommen;komme ich mit|würde ich mitkommen|k2_now|morgen|Morgen hasn't happened yet, so it is still possible: Gegenwart.
k2zeit|Schade! Wenn ich das gestern gewusst hätte, ___.|What a pity! If I'd known that yesterday, I would have come.|kommen|kgeg;kver;ind|kver|wäre ich gekommen;würde ich kommen;hätte ich gekommen;käme ich|wäre ich gekommen|k2_gone|gestern|Gestern is over, so it's too late: wäre + participle (kommen takes sein).
k2zeit|Das Konzert ist erst morgen – ich ___!|The concert isn't until tomorrow – I'd love to go!|hingehen|kgeg;kver;ind|kgeg|würde so gern hingehen;wäre so gern hingegangen;hätte so gern hingegangen;bin so gern hingegangen|würde so gern hingehen|k2_now|erst morgen|Still possible: würde + infinitive.
k2zeit|Das Konzert war gestern – ich ___!|The concert was yesterday – I'd have loved to go!|hingehen|kgeg;kver;ind|kver|wäre so gern hingegangen;würde so gern hingehen;hätte so gern hingegangen;ginge so gern hin|wäre so gern hingegangen|k2_gone|war gestern|Too late: wäre + participle (hingehen takes sein).
k2zeit|Leider bin ich krank, sonst ___.|Unfortunately I'm ill, otherwise I'd come to your party.|kommen|kgeg;kver;ind|kgeg|würde ich zu deiner Party kommen;wäre ich zu deiner Party gekommen;hätte ich zu deiner Party gekommen;kam ich zu deiner Party|würde ich zu deiner Party kommen|k2_now|bin ich krank|The party is still ahead, I'm ill now: Gegenwart. (Käme ich zu deiner Party is also correct.)
k2zeit|Leider war ich krank, sonst ___.|Unfortunately I was ill, otherwise I would have come to your party.|kommen|kgeg;kver;ind|kver|wäre ich zu deiner Party gekommen;würde ich zu deiner Party kommen;hätte ich zu deiner Party gekommen;käme ich zu deiner Party|wäre ich zu deiner Party gekommen|k2_gone|war ich krank|The party is over: Vergangenheit.
k2zeit|Der Zug fährt erst in zehn Minuten. Wenn wir ein Taxi nehmen würden, ___.|The train doesn't leave for ten minutes. If we took a taxi, we'd still catch it.|erreichen|kgeg;kver;ind|kgeg|würden wir ihn noch erreichen;hätten wir ihn noch erreicht;wären wir ihn noch erreicht;haben wir ihn noch erreicht|würden wir ihn noch erreichen|k2_now|erst in zehn Minuten|The train hasn't left: still possible.|B2
k2zeit|Der Zug ist schon weg. Wenn wir ein Taxi genommen hätten, ___.|The train has already gone. If we'd taken a taxi, we'd have caught it.|erreichen|kgeg;kver;ind|kver|hätten wir ihn noch erreicht;würden wir ihn noch erreichen;wären wir ihn noch erreicht;erreichen wir ihn noch|hätten wir ihn noch erreicht|k2_gone|schon weg|The train has gone: too late. Erreichen takes haben.|B2
k2zeit|Es ist schon spät, aber wenn wir uns beeilen würden, ___ wir es noch schaffen.|It's late already, but if we hurried we could still make it.|können|kgeg;kver;ind|kgeg|könnten;hätten;konnten;können|könnten|k2_now|noch|Noch: still possible, so the present Konjunktiv II of können.
k2zeit|Wenn ich jetzt in Rom wäre, ___.|If I were in Rome now, I'd eat an ice cream.|essen|kgeg;kver;ind|kgeg|würde ich ein Eis essen;hätte ich ein Eis gegessen;esse ich ein Eis;wäre ich ein Eis gegessen|würde ich ein Eis essen|k2_now|jetzt|Not true, but about now: Gegenwart.
k2zeit|Ich habe noch zwei Karten für morgen. Wenn du Lust hast, ___ wir zusammen hin.|I've got two tickets for tomorrow. If you feel like it, we'll go together.|gehen|kgeg;kver;ind|ind|gehen;würden;gingen;wären|gehen|k2_real|Wenn du Lust hast|A real plan, not a dream: indicative in both parts.
k2zeit|Wenn ich letztes Jahr mehr gespart hätte, ___ ich in den Urlaub fahren können.|If I'd saved more last year, I could have gone on holiday.|haben|kgeg;kver;ind|kver|hätte;würde;könnte;wäre|hätte|k2_gone|letztes Jahr|Too late: hätte + double infinitive (fahren können).|B2
k2zeit|Wenn ich den Job genommen hätte, ___ ich nach München gezogen.|If I'd taken the job, I would have moved to Munich.|sein|kgeg;kver;ind|kver|wäre;hätte;würde;war|wäre|k2_hw|gezogen|Ziehen (move house) takes sein.|B2
k2zeit|Ohne den Helm ___ ihm viel mehr passiert.|Without the helmet much more would have happened to him.|sein|kgeg;kver;ind|kver|wäre;hätte;würde;ist|wäre|k2_hw|passiert|Passieren takes sein.|B2
k2zeit|Wenn der Film nicht so langweilig gewesen wäre, ___ ich nicht eingeschlafen.|If the film hadn't been so boring, I wouldn't have fallen asleep.|sein|kgeg;kver;ind|kver|wäre;hätte;würde;war|wäre|k2_hw|eingeschlafen|Einschlafen is a change of state: wäre.|B2
k2zeit|Nach dem Abitur ___ ich beinahe Lehrer geworden.|After school I almost became a teacher.|sein|kgeg;kver;ind|kver|wäre;hätte;würde;wurde|wäre|k2_hw|geworden|Werden takes sein.|B2
k2zeit|Wenn du gefragt hättest, ___ ich dir das Buch geliehen.|If you'd asked, I would have lent you the book.|haben|kgeg;kver;ind|kver|hätte;wäre;würde;hatte|hätte|k2_hw|geliehen|Leihen takes haben.|B2
k2zeit|Schade, dass du nicht da warst. Das Kleid ___ dir bestimmt gefallen.|Pity you weren't there. You'd definitely have liked the dress.|haben|kgeg;kver;ind|kver|hätte;wäre;würde;hat|hätte|k2_hw|gefallen|Gefallen isn't movement: hätte.|B2
k2zeit|Wenn ich gestern nicht so lange ___, wäre ich jetzt nicht so müde.|If I hadn't partied so long yesterday, I wouldn't be so tired now.|feiern|kgeg;kver;ind|kver|gefeiert hätte;feiern würde;feierte;gefeiert habe|gefeiert hätte|k2_mixed|gestern|The cause is yesterday (Vergangenheit), the result is now (wäre jetzt).|C1
k2zeit|Wenn ich mehr gespart hätte, ___ ich mir jetzt ein Auto kaufen.|If I'd saved more, I could buy a car now.|können|kgeg;kver;ind|kgeg|könnte;hätte;konnte;kann|könnte|k2_mixed|jetzt|The result is now: present Konjunktiv II könnte.|C1
k2zeit|Wenn ich als Kind Klavier gelernt ___, könnte ich jetzt besser spielen.|If I'd learnt the piano as a child, I could play better now.|haben|kgeg;kver;ind|kver|hätte;würde;hatte;habe|hätte|k2_mixed|als Kind|Als Kind is long gone: hätte gelernt. The result (könnte) is now.|C1
# Oberfeldumstellung: hätte / hat in front of a double infinitive
ofu|Mir ist jetzt klar, dass ich früher ___.|I realise now that I should have left earlier.|losfahren + sollen|ofu;vend;ofupart|ofu|hätte losfahren sollen;losfahren sollen hätte;losfahren gesollt hätte;hätte losgefahren sollen|hätte losfahren sollen|ofu_k2|dass|Double infinitive: hätte goes first.
ofu|Wenn ich am Freitag ___, hätte ich dir beim Umzug geholfen.|If I'd been able to come on Friday, I would have helped you move.|kommen + können|ofu;vend;ofupart|ofu|hätte kommen können;kommen können hätte;kommen gekonnt hätte;gekommen können hätte|hätte kommen können|ofu_k2|Wenn|
ofu|Ich verstehe nicht, warum du mir das nicht früher ___.|I don't understand why you couldn't have told me earlier.|sagen + können|ofu;vend;ofupart|ofu|hättest sagen können;sagen können hättest;sagen gekonnt hättest;hättest gesagt können|hättest sagen können|ofu_k2|warum|
ofu|Er ist sicher, dass er es allein ___.|He's sure he could have done it alone.|schaffen + können|ofu;vend;ofupart|ofu|hätte schaffen können;schaffen können hätte;schaffen gekonnt hätte;hätte geschafft können|hätte schaffen können|ofu_k2|dass|
ofu|Es wäre besser gewesen, wenn wir vorher ___.|It would have been better if we could have asked beforehand.|fragen + können|ofu;vend;ofupart|ofu|hätten fragen können;fragen können hätten;fragen gekonnt hätten;hätten gefragt können|hätten fragen können|ofu_k2|wenn|
ofu|Ich glaube nicht, dass er das so ___.|I don't think he would have wanted to say it like that.|sagen + wollen|ofu;vend;ofupart|ofu|hätte sagen wollen;sagen wollen hätte;sagen gewollt hätte;hätte gesagt wollen|hätte sagen wollen|ofu_k2|dass|
ofu|Er war schlecht gelaunt, weil er am Wochenende ___.|He was in a bad mood because he had had to work at the weekend.|arbeiten + müssen|ofu;vend;ofupart|ofu|hatte arbeiten müssen;arbeiten müssen hatte;arbeiten gemusst hatte;hatte gearbeitet müssen|hatte arbeiten müssen|ofu_perf|weil|Plusquamperfekt with a double infinitive: hatte first. In speech: weil er arbeiten musste.
ofu|Es tut mir leid, dass ich dir nicht ___.|I'm sorry I wasn't able to help you.|helfen + können|ofu;vend;ofupart|ofu|habe helfen können;helfen können habe;helfen gekonnt habe;habe geholfen können|habe helfen können|ofu_perf|dass|Indicative Perfekt with a double infinitive: habe first. In speech: dass ich dir nicht helfen konnte.
ofu|Weißt du, ob er gestern ___?|Do you know whether he was able to come yesterday?|kommen + können|ofu;vend;ofupart|ofu|hat kommen können;kommen können hat;kommen gekonnt hat;hat gekommen können|hat kommen können|ofu_perf|ob|
ofu|Sie erzählt, dass sie ihr Fahrrad ___.|She says she has had her bike repaired.|reparieren + lassen|ofu;vend;ofupart|ofu|hat reparieren lassen;reparieren lassen hat;reparieren gelassen hat;hat repariert lassen|hat reparieren lassen|ofu_lassen|Fahrrad|Lassen + infinitive makes a double infinitive too: hat first.
ofu|Ich ärgere mich, dass ich mir die Haare so kurz ___.|I'm annoyed that I had my hair cut so short.|schneiden + lassen|ofu;vend;ofupart|ofu|habe schneiden lassen;schneiden lassen habe;schneiden gelassen habe;habe geschnitten lassen|habe schneiden lassen|ofu_lassen|Haare|
ofu|Er tut so, als ob er nichts davon ___.|He acts as if he had known nothing about it.|wissen|ofu;vend;ofupart|vend|gewusst hätte;hätte gewusst;wissen hätte;hätte wissen|gewusst hätte|ofu_end|als ob|A participle, not a double infinitive: hätte stays last.|B2
ofu|Sie sagt, dass sie gern ___.|She says she would have liked to come along.|mitkommen|ofu;vend;ofupart|vend|mitgekommen wäre;wäre mitgekommen;mitkommen wäre;wäre mitkommen|mitgekommen wäre|ofu_end|gern|Participle + wäre: the normal order, verb last.|B2
ofu|Ich wusste, dass du ___.|I knew you would come.|kommen|ofu;vend;ofupart|vend|kommen würdest;würdest kommen;gekommen würdest;würdest gekommen|kommen würdest|ofu_end|wusste|Würde + one infinitive is no double infinitive: würdest goes last.|B2
ofu|Es wäre besser gewesen, wenn wir einen Tisch ___.|It would have been better if we'd booked a table.|reservieren|ofu;vend;ofupart|vend|reserviert hätten;hätten reserviert;reservieren hätten;hätten reservieren|reserviert hätten|ofu_end|Tisch|Participle: hätten stays last.|B2
ofu|Ich glaube nicht, dass er das ___.|I don't think he would have wanted that.|wollen|ofu;vend;ofupart|ofupart|gewollt hätte;hätte wollen;hätte gewollt;wollen hätte|gewollt hätte|ofu_modal|glaube nicht|Wollen has no other verb here, so it is a full verb: gewollt hätte.
ofu|Wenn ich ___, wäre ich gekommen.|If I had been able to, I would have come.|können|ofu;vend;ofupart|ofupart|gekonnt hätte;hätte gekonnt;hätte können;können hätte|gekonnt hätte|ofu_modal|wäre ich gekommen|No other infinitive: the participle gekonnt, and hätte last.
ofu|Sie hat das Auto nicht genommen, obwohl sie ___.|She didn't take the car, although she would have been allowed to.|dürfen|ofu;vend;ofupart|ofupart|gedurft hätte;hätte dürfen;hätte gedurft;dürfen hätte|gedurft hätte|ofu_modal|obwohl|
k2zeit|Wenn ich gestern nicht krank gewesen wäre, ___.|If I hadn’t been ill yesterday, I would have come to the party.|zur Party kommen|kgeg;kver;ind|kver|wäre ich zur Party gekommen;würde ich zur Party kommen;hätte ich zur Party gekommen;komme ich zur Party|wäre ich zur Party gekommen|k2_gone|gestern|Gestern is over: wäre + participle (kommen takes sein).
k2zeit|Wenn du jetzt Zeit hättest, ___.|If you had time now, we could go for a walk.|spazieren gehen können|kgeg;kver;ind|kgeg|könnten wir spazieren gehen;hätten wir spazieren gehen können;können wir spazieren gehen;würden wir spazieren gehen gekonnt|könnten wir spazieren gehen|k2_now|jetzt|Still possible now: könnten + infinitive.
k2zeit|Letztes Jahr ___, aber ich hatte kein Geld.|Last year I would have liked to travel to Japan, but I had no money.|gern nach Japan reisen|kgeg;kver;ind|kver|wäre ich gern nach Japan gereist;würde ich gern nach Japan reisen;hätte ich gern nach Japan gereist;reiste ich gern nach Japan|wäre ich gern nach Japan gereist|k2_gone|Letztes Jahr|Last year is over: wäre + participle (reisen takes sein).
`
});
