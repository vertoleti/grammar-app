/* Subjonctif, conditionnel et passif: when to use the subjunctive, its forms, the conditional and si-clauses,
   and the passive. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-subj', step1: 'Which mood or tense?', step1Short: 'Mood', scoreLabel: 'Choices right',
  kinds: [],
  topics: {
    subj: 'Subjonctif ou indicatif · il faut que tu viennes',
    sforms: 'Formes du subjonctif · que je sois, qu’il fasse',
    cond: 'Conditionnel et si · si j’avais, je ferais',
    pass: 'Passif · est construit, a été construit'
  },
  levels: { subj: 'B1', sforms: 'B1', cond: 'B1', pass: 'B1' },
  subs: {
    subj: [['need', 'il faut que, vouloir que', 'subj_need'], ['feel', 'Feelings and doubt', 'subj_feel'], ['conj', 'bien que, pour que, avant que', 'subj_conj'], ['ind', 'Indicative: je pense que, je suis sûr que', 'ind_cert']],
    sforms: [['reg', 'Regular: que je parte, qu’ils finissent', 'sf_reg'], ['irr', 'sois, aie, aille, fasse, puisse', 'sf_irr']],
    cond: [['polite', 'je voudrais, tu devrais', 'cond_pol'], ['si', 'si + présent or imparfait', 'si_real si_irreal'], ['past', 'si + plus-que-parfait', 'si_past']],
    pass: [['tense', 'est, a été, sera construit', 'pass_pres pass_pc pass_fut pass_imp'], ['par', 'par or de', 'pass_par']]
  },
  opts: {
    subj: { name: 'subjonctif · subjunctive', use: 'after verbs of necessity, wish, feeling and doubt with que (il faut que, je veux que, je suis content que, je doute que) and after bien que, pour que, avant que, à condition que, sans que' },
    ind: { name: 'indicatif · indicative', use: 'facts and beliefs: je pense que, je crois que, je suis sûr que, il est évident que, j’espère que; and after parce que, pendant que, après que' },
    inf: { name: 'infinitif · infinitive', use: 'when the subject is the same: je veux partir (not je veux que je parte); avant de partir, pour réussir' },
    sreg: { name: 'subjonctif régulier · regular subjunctive', use: 'stem of the ils form of the present + -e, -es, -e, -ions, -iez, -ent: ils finissent → que je finisse' },
    sirr: { name: 'subjonctif irrégulier · irregular subjunctive', use: 'être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache), vouloir (veuille), falloir (faille)' },
    present: { name: 'présent · present', use: 'after si for a real possibility: si tu viens, …' },
    imparfait: { name: 'imparfait · imperfect', use: 'after si for an unreal or unlikely condition now: si j’avais le temps, …' },
    cond: { name: 'conditionnel · conditional', use: 'infinitive (future stem) + -ais, -ais, -ait, -ions, -iez, -aient: polite requests, advice, wishes, and the result of si + imparfait' },
    futur: { name: 'futur · future', use: 'the result of si + présent: si tu viens, on ira au cinéma' },
    condp: { name: 'conditionnel passé · past conditional', use: 'aurais / serais + participle: what would have happened (j’aurais aimé), the result of si + plus-que-parfait, regrets and reproaches (tu aurais dû)' },
    pqp: { name: 'plus-que-parfait · pluperfect', use: 'after si for an unreal past condition: si j’avais su, …' },
    ppres: { name: 'passif présent · present passive', use: 'être in the present + participle: la maison est construite' },
    ppc: { name: 'passif passé composé · past passive', use: 'a été + participle: le pont a été construit en 1900' },
    pimp: { name: 'passif imparfait · imperfect passive', use: 'était + participle: description or habit in the past' },
    pfut: { name: 'passif futur · future passive', use: 'sera + participle: les résultats seront publiés demain' },
    par: { name: 'par · by', use: 'the agent of an action: le livre a été écrit par Camus' },
    de: { name: 'de · by, with', use: 'with verbs of feeling and states: il est aimé de tous, la table est couverte de livres' }
  },
  rules: {
    subj_need: ['Necessity and wishes: subjunctive', 'il faut que, il est nécessaire que, vouloir que, souhaiter que, aimer que, exiger que + subjunctive, when the second clause has a different subject: je veux que tu viennes. Same subject: infinitive (je veux venir).', 'Il faut que tu fasses tes devoirs.'],
    subj_feel: ['Feelings, doubt and possibility: subjunctive', 'être content / triste / surpris que, avoir peur que, regretter que, douter que, il est possible que, ne pas penser que + subjunctive.', 'Je suis content que tu sois là.'],
    subj_conj: ['Conjunctions with the subjunctive', 'bien que, quoique (although), pour que, afin que (so that), avant que, jusqu’à ce que, à condition que, sans que + subjunctive. But après que, pendant que, parce que take the indicative.', 'Je t’explique pour que tu comprennes.'],
    ind_cert: ['Certainty and opinion: indicative', 'penser que, croire que, trouver que, être sûr que, il est évident que, espérer que take the indicative in the affirmative. In the negative or a question they can take the subjunctive: je ne pense pas qu’il vienne.', 'Je pense qu’il viendra.'],
    subj_inf: ['Same subject: infinitive', 'If both verbs have the same subject, use an infinitive, not que + subjunctive: je veux partir, je suis content d’être là, avant de partir.', 'Je voudrais partir tôt.'],
    sf_reg: ['Regular subjunctive', 'Take the ils form of the present, drop -ent, add -e, -es, -e, -ions, -iez, -ent: ils partent → que je parte, ils finissent → qu’il finisse. nous and vous look like the imparfait: que nous partions.', 'Il faut que je parte.'],
    sf_irr: ['Irregular subjunctive', 'être: sois, sois, soit, soyons, soyez, soient. avoir: aie, aies, ait, ayons, ayez, aient. aller: aille, allions. faire: fasse. pouvoir: puisse. savoir: sache. vouloir: veuille, voulions. venir: vienne, venions. prendre: prenne, prenions.', 'Il faut que tu sois à l’heure.'],
    cond_pol: ['Politeness and advice: conditional', 'je voudrais (I’d like), pourriez-vous (could you), tu devrais (you should), il vaudrait mieux (it would be better), j’aimerais (I’d love to). Forms: future stem + imparfait endings.', 'Je voudrais un café, s’il vous plaît.'],
    si_real: ['si + présent → futur', 'For a real possibility: si + present, then future (or present, or imperative): S’il fait beau, nous irons à la plage. Never the future after si (if).', 'Si tu viens, on ira au cinéma.'],
    si_irreal: ['si + imparfait → conditionnel', 'For something unreal or unlikely now: si + imparfait, then conditional: Si j’avais de l’argent, je voyagerais. Never the conditional after si.', 'Si j’étais riche, j’achèterais une maison.'],
    si_past: ['si + plus-que-parfait → conditionnel passé', 'For an unreal past: si + plus-que-parfait, then past conditional: Si j’avais su, je serais venu. Also for regrets: j’aurais dû partir.', 'Si tu m’avais appelé, je serais venu.'],
    pass_pres: ['The passive in the present', 'être + participle, which agrees with the subject: la maison est vendue, les lettres sont envoyées.', 'Ce fromage est fabriqué en Normandie.'],
    pass_pc: ['The passive in the passé composé', 'a été + participle (agreeing): la tour a été construite en 1889.', 'Le voleur a été arrêté hier.'],
    pass_imp: ['The passive in the imparfait', 'était + participle: a state or habit in the past: la porte était fermée.', 'Autrefois, le château était habité par une famille noble.'],
    pass_fut: ['The passive in the future', 'sera + participle: les résultats seront publiés lundi.', 'La réunion sera organisée à Paris.'],
    pass_par: ['par or de?', 'par for the agent of an action (écrit par Hugo, construit par les Romains). de with verbs of feeling and description (aimé de tous, respecté de ses collègues, couvert de neige, entouré d’arbres).', 'La montagne est couverte de neige.']
  },
  data: `
subj|Il faut que tu ___ tes devoirs.|You have to do your homework.|faire|subj;ind;inf|subj|fasses;fais;faire;feras||subj_need|Il faut que|
subj|Je veux que vous ___ à l’heure.|I want you to be on time.|être|subj;ind;inf|subj|soyez;êtes;être;serez||subj_need|Je veux que|
subj|Mes parents aimeraient que je ___ médecine.|My parents would like me to study medicine.|étudier|subj;ind;inf|subj|étudie;étudies;étudier;étudierai||subj_need|aimeraient que|
subj|Il est nécessaire que nous ___ une solution.|We need to find a solution.|trouver|subj;ind;inf|subj|trouvions;trouvons;trouver;trouverons||subj_need|Il est nécessaire que|
subj|Je voudrais ___ tôt demain.|I’d like to leave early tomorrow.|partir|subj;ind;inf|inf|partir;que je parte;pars;partirai||subj_inf|Je voudrais|
subj|Je suis content que tu ___ là.|I’m glad you’re here.|être|subj;ind;inf|subj|sois;es;être;seras||subj_feel|Je suis content que|
subj|J’ai peur qu’il ___ trop tard.|I’m afraid it’s too late.|être|subj;ind;inf|subj|soit;est;être;sera||subj_feel|J’ai peur qu’|
subj|Je doute qu’elle ___ la vérité.|I doubt she knows the truth.|savoir|subj;ind;inf|subj|sache;sait;savoir;saura||subj_feel|Je doute qu’|B2
subj|Il est possible qu’il ___ demain.|It’s possible that it will rain tomorrow.|pleuvoir|subj;ind;inf|subj|pleuve;pleut;pleuvoir;pleuvra||subj_feel|Il est possible qu’|
subj|C’est dommage que vous ne ___ pas venir.|It’s a pity you can’t come.|pouvoir|subj;ind;inf|subj|puissiez;pouvez;pouvoir;pourrez||subj_feel|C’est dommage que|B2
subj|Je t’explique pour que tu ___.|I’m explaining so that you understand.|comprendre|subj;ind;inf|subj|comprennes;comprends;comprendre;comprendras||subj_conj|pour que|
subj|Bien qu’il ___ malade, il est venu.|Although he is ill, he came.|être|subj;ind;inf|subj|soit;est;être;était||subj_conj|Bien qu’|
subj|Rentre avant qu’il ne ___ nuit.|Come home before it gets dark.|faire|subj;ind;inf|subj|fasse;fait;faire;fera||subj_conj|avant qu’|B2
subj|Je te prête ma voiture à condition que tu ___ prudent.|I’ll lend you my car on condition that you’re careful.|être|subj;ind;inf|subj|sois;es;seras;être||subj_conj|à condition que|B2
subj|Il est parti sans que je le ___.|He left without my seeing him.|voir|subj;ind;inf|subj|voie;vois;voir;verrai||subj_conj|sans que|B2
subj|Je pense qu’il ___ demain.|I think he’ll come tomorrow.|venir|subj;ind;inf|ind|viendra;vienne;venir;viendrait||ind_cert|Je pense qu’|
subj|Je suis sûr que tu ___ raison.|I’m sure you’re right.|avoir|subj;ind;inf|ind|as;aies;avoir;aurais||ind_cert|Je suis sûr que|
subj|J’espère que vous ___ un bon voyage.|I hope you have a good trip.|faire|subj;ind;inf|ind|ferez;fassiez;faire;faisiez||ind_cert|J’espère que|
subj|Il est évident qu’elle ___ fatiguée.|It’s obvious that she’s tired.|être|subj;ind;inf|ind|est;soit;être;serait||ind_cert|Il est évident qu’|
subj|Je ne pense pas qu’il ___ raison.|I don’t think he’s right.|avoir|subj;ind;inf|subj|ait;a;avoir;aura||ind_cert|Je ne pense pas qu’|In the negative, penser que can take the subjunctive.|B2
subj|On est restés à la maison parce qu’il ___.|We stayed at home because it was raining.|pleuvoir|subj;ind;inf|ind|pleuvait;pleuve;pleuvoir;plût||ind_cert|parce qu’|
sforms|Il faut que je ___ maintenant.|I have to leave now.|partir|sreg;sirr|sreg|parte;pars;partisse;partirai||sf_reg|que je|
sforms|Le prof veut que les élèves ___ l’exercice.|The teacher wants the pupils to finish the exercise.|finir|sreg;sirr|sreg|finissent;finent;finissaient;finiront||sf_reg|les élèves|
sforms|Il faut que tu ___ à ta grand-mère.|You must write to your grandmother.|écrire|sreg;sirr|sreg|écrives;écris;écrire;écrivais||sf_reg|que tu|
sforms|Je voudrais que vous m’___.|I’d like you to wait for me.|attendre|sreg;sirr|sreg|attendiez;attendez;attendre;attendrez||sf_reg|vous|
sforms|Il est important que nous ___ ensemble.|It’s important that we talk together.|parler|sreg;sirr|sreg|parlions;parlons;parler;parlerons||sf_reg|nous|
sforms|Il faut qu’il ___ le train de 8 heures.|He has to take the 8 o’clock train.|prendre|sreg;sirr|sreg|prenne;prend;prendre;prende||sf_reg|qu’il|
sforms|Il faut que tu ___ patient.|You have to be patient.|être|sreg;sirr|sirr|sois;es;soit;êtes||sf_irr|que tu|
sforms|Je veux que tu ___ confiance en toi.|I want you to have confidence in yourself.|avoir|sreg;sirr|sirr|aies;as;aie;ait||sf_irr|que tu|
sforms|Il faut que nous ___ au supermarché.|We have to go to the supermarket.|aller|sreg;sirr|sirr|allions;allons;aillions;irons||sf_irr|que nous|
sforms|Il faut qu’elle ___ attention.|She must pay attention.|faire|sreg;sirr|sirr|fasse;fait;faise;fera||sf_irr|qu’elle|
sforms|Je ne crois pas qu’il ___ venir.|I don’t think he can come.|pouvoir|sreg;sirr|sirr|puisse;peut;pouve;pourra||sf_irr|qu’il|
sforms|Il faut que vous ___ la réponse.|You need to know the answer.|savoir|sreg;sirr|sirr|sachiez;savez;sachez;saviez||sf_irr|que vous|B2
sforms|Je suis content que vous ___ venir.|I’m glad you want to come.|vouloir|sreg;sirr|sirr|vouliez;voulez;veuilliez;voudrez||sf_irr|que vous|B2
sforms|Il faut qu’ils ___ à l’heure.|They have to be on time.|être|sreg;sirr|sirr|soient;sont;soyent;seront||sf_irr|qu’ils|
cond|Nous ___ réserver une table pour quatre.|We’d like to book a table for four.|vouloir|present;cond;futur|cond|voudrions;voulons;voudrons;voulions||cond_pol|réserver une table|
cond|Tu ___ te reposer un peu.|You should rest a little.|devoir|present;cond;futur|cond|devrais;dois;devras;devais||cond_pol|te reposer|
cond|___-vous me dire où est la poste ?|Could you tell me where the post office is?|pouvoir|present;cond;futur|cond|Pourriez;Pouvez;Pourrez;Pouviez||cond_pol|me dire|
cond|J’___ bien visiter le Japon.|I’d really like to visit Japan.|aimer|present;cond;futur|cond|aimerais;aime;aimerai;aimais||cond_pol|bien visiter|
cond|Il ___ mieux partir tôt.|It would be better to leave early.|valoir|present;cond;futur|cond|vaudrait;vaut;vaudra;valait||cond_pol|mieux partir|B2
cond|S’il fait beau demain, nous ___ à la plage.|If the weather is nice tomorrow, we’ll go to the beach.|aller|present;cond;futur|futur|irons;irions;allons;allions||si_real|S’il fait beau|
cond|Si tu ___, on ira au cinéma.|If you come, we’ll go to the cinema.|venir|present;imparfait;cond;futur|present|viens;viendras;viendrais;venais||si_real|on ira|
cond|Si j’avais de l’argent, je ___ le tour du monde.|If I had money, I would travel round the world.|faire|present;cond;futur;condp|cond|ferais;ferai;fais;aurais fait||si_irreal|Si j’avais|
cond|Si j’___ riche, j’achèterais une maison à la mer.|If I were rich, I’d buy a house by the sea.|être|present;imparfait;cond;futur|imparfait|étais;serais;suis;serai||si_irreal|j’achèterais|
cond|Qu’est-ce que tu ferais si tu ___ le loto ?|What would you do if you won the lottery?|gagner|present;imparfait;cond;futur|imparfait|gagnais;gagnerais;gagnes;gagneras||si_irreal|tu ferais|
cond|Si nous avions le temps, nous ___ plus souvent.|If we had time, we would see each other more often.|se voir|present;cond;futur;condp|cond|nous verrions;nous verrons;nous voyons;nous serions vus||si_irreal|Si nous avions|
cond|Si j’avais su, je ___.|If I had known, I would have come.|venir|cond;condp;pqp|condp|serais venu;viendrais;étais venu;aurais venu||si_past|Si j’avais su|B2
cond|Si tu m’___, je serais venu te chercher.|If you had called me, I would have come to pick you up.|appeler|imparfait;cond;condp;pqp|pqp|avais appelé;aurais appelé;appelais;as appelé||si_past|je serais venu|B2
cond|Tu ___ me le dire plus tôt !|You should have told me earlier!|devoir|cond;condp;pqp|condp|aurais dû;devrais;avais dû;as dû||si_past|plus tôt|B2
cond|Nous ___ venir, mais nous étions malades.|We would have liked to come, but we were ill.|aimer|cond;condp;pqp|condp|aurions aimé;aimerions;avions aimé;aimions||si_past|mais nous étions malades|B2
cond|S’il n’avait pas plu, nous ___ dehors.|If it hadn’t rained, we would have eaten outside.|manger|cond;condp;pqp|condp|aurions mangé;mangerions;avions mangé;mangions||si_past|S’il n’avait pas plu|B2
pass|Ce fromage ___ en Normandie.|This cheese is made in Normandy.|fabriquer|ppres;ppc;pfut;pimp|ppres|est fabriqué;a fabriqué;fabrique;a été fabriqué||pass_pres|en Normandie|
pass|La tour Eiffel ___ en 1889.|The Eiffel Tower was built in 1889.|construire|ppres;ppc;pfut;pimp|ppc|a été construite;a construit;était construit;est construite||pass_pc|en 1889|
pass|Les résultats ___ lundi prochain.|The results will be published next Monday.|publier|ppres;ppc;pfut;pimp|pfut|seront publiés;publieront;seront publié;sont publiés||pass_fut|lundi prochain|
pass|Le voleur ___ hier soir.|The thief was arrested last night.|arrêter|ppres;ppc;pfut;pimp|ppc|a été arrêté;a arrêté;était arrêté;est arrêtée||pass_pc|hier soir|
pass|Autrefois, ce château ___ par une famille noble.|In the past this castle was lived in by a noble family.|habiter|ppres;ppc;pfut;pimp|pimp|était habité;a été habité;habitait;est habité||pass_imp|Autrefois|B2
pass|Les lettres ___ chaque matin.|The letters are sent every morning.|envoyer|ppres;ppc;pfut;pimp|ppres|sont envoyées;sont envoyés;envoient;ont été envoyées||pass_pres|chaque matin|
pass|La réunion ___ à Paris l’année prochaine.|The meeting will be held in Paris next year.|organiser|ppres;ppc;pfut;pimp|pfut|sera organisée;sera organisé;organisera;est organisée||pass_fut|l’année prochaine|
pass|Les élèves ___ par le directeur.|The pupils were congratulated by the head teacher.|féliciter|ppres;ppc;pfut;pimp|ppc|ont été félicités;ont félicité;étaient félicités;sont félicité||pass_pc|par le directeur|
pass|Le livre a été écrit ___ Albert Camus.|The book was written by Albert Camus.||par;de|par|par;de;avec;pour||pass_par|écrit|
pass|Ce professeur est respecté ___ tous ses élèves.|This teacher is respected by all his pupils.||par;de|de|de;par;avec;à||pass_par|respecté|B2
pass|La montagne est couverte ___ neige.|The mountain is covered with snow.||par;de|de|de;par;avec;en||pass_par|couverte|
pass|La maison est entourée ___ arbres.|The house is surrounded by trees.||par;de|de|d’;par des;avec;de les||pass_par|entourée|B2
pass|Le match a été gagné ___ l’équipe de Lyon.|The match was won by the Lyon team.||par;de|par|par;de;avec;pour||pass_par|gagné|
`
});
