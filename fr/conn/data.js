/* Négation, questions et connecteurs: negative words, questions, cause and consequence, contrast and time links.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-conn', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Words right',
  kinds: [],
  topics: {
    neg: 'Négation · ne … pas, jamais, rien, personne, plus',
    quest: 'Questions · est-ce que, qu’est-ce que, quel',
    cause: 'Cause et conséquence · parce que, car, donc, grâce à',
    oppo: 'Opposition · mais, pourtant, bien que, malgré',
    temps: 'Temps · quand, pendant que, avant de, après avoir'
  },
  levels: { neg: 'A2', quest: 'A1', cause: 'A2', oppo: 'B1', temps: 'B1' },
  subs: {
    neg: [['words', 'jamais, rien, personne, plus', 'neg_words'], ['que', 'ne … que: only', 'neg_que'], ['pc', 'je n’ai rien vu, je n’ai vu personne', 'neg_pc']],
    quest: [['ec', 'est-ce que or qu’est-ce que', 'q_ec'], ['quel', 'quel, quelle, lequel', 'q_quel'], ['inv', 'Inversion: Parlez-vous …?', 'q_inv']],
    cause: [['why', 'parce que, car, puisque', 'cause'], ['noun', 'grâce à, à cause de + noun', 'cause_n'], ['csq', 'donc, alors, c’est pourquoi', 'csq']],
    oppo: [['adv', 'mais, pourtant, cependant', 'opp_adv'], ['bq', 'bien que, malgré', 'opp_bq'], ['as', 'alors que, même si', 'opp_as']],
    temps: [['pq', 'quand, pendant que, pendant', 't_q'], ['av', 'avant de, avant que', 't_av'], ['ap', 'après + infinitif passé', 't_ap']]
  },
  opts: {
    pas: { name: 'ne … pas · not', use: 'the basic negation: je ne sais pas' },
    jamais: { name: 'ne … jamais · never', use: 'je ne fume jamais' },
    rien: { name: 'ne … rien · nothing', use: 'je ne vois rien; rien n’est simple' },
    personne: { name: 'ne … personne · nobody', use: 'je ne connais personne; personne n’est venu' },
    plus: { name: 'ne … plus · no longer, no more', use: 'il n’habite plus ici; il n’y a plus de pain' },
    que: { name: 'ne … que · only', use: 'not a real negation: je n’ai que dix euros = I only have ten euros; no change to the article' },
    estce: { name: 'est-ce que · yes/no question', use: 'Est-ce que tu viens ? (the answer is yes or no). Before a vowel: est-ce qu’' },
    questce: { name: 'qu’est-ce que · what', use: 'asks for a thing: Qu’est-ce que tu fais ?' },
    quel: { name: 'quel · which, what (+ noun)', use: 'agrees with the noun: quel livre, quelle heure, quels films, quelles villes; also quel est …?' },
    lequel: { name: 'lequel · which one', use: 'a pronoun, replaces quel + noun: lequel, laquelle, lesquels, lesquelles' },
    inv: { name: 'inversion · inversion', use: 'verb – subject pronoun with a hyphen: Parlez-vous anglais ? Add -t- between two vowels: Parle-t-il ?' },
    qui: { name: 'qui · who', use: 'asks for a person: Qui est-ce ? Qui vient ?' },
    parceque: { name: 'parce que · because', use: 'the answer to pourquoi; the reason is new information' },
    car: { name: 'car · for, because', use: 'formal or written; never at the start of a sentence, never as an answer to pourquoi' },
    puisque: { name: 'puisque · since, as', use: 'a reason the listener already knows: Puisque tu es là, aide-moi' },
    grace: { name: 'grâce à · thanks to', use: '+ noun, for a positive cause: grâce à toi' },
    acause: { name: 'à cause de · because of', use: '+ noun, usually for a negative cause: à cause de la pluie' },
    donc: { name: 'donc · so, therefore', use: 'a logical consequence: Je pense, donc je suis' },
    alors: { name: 'alors · so, then', use: 'a consequence in speech: Il pleuvait, alors je suis resté' },
    cestpourquoi: { name: 'c’est pourquoi · that’s why', use: 'a consequence at the start of a new clause' },
    mais: { name: 'mais · but', use: 'a simple contrast between two clauses' },
    pourtant: { name: 'pourtant · yet, even so', use: 'contrary to what you’d expect: Il est riche, pourtant il n’est pas heureux. Also cependant (formal)' },
    bienque: { name: 'bien que · although', use: '+ subjunctive: bien qu’il soit fatigué' },
    malgre: { name: 'malgré · despite', use: '+ noun: malgré la pluie' },
    alorsque: { name: 'alors que · whereas, while', use: 'a direct contrast between two facts, + indicative' },
    memesi: { name: 'même si · even if', use: '+ indicative: même s’il pleut, on sort' },
    quand: { name: 'quand · when', use: 'a point in time; in the future + future tense' },
    pendantque: { name: 'pendant que · while', use: '+ a clause: pendant que je cuisine' },
    pendant: { name: 'pendant · during, for', use: '+ a noun or a period: pendant le film, pendant deux heures' },
    avantde: { name: 'avant de · before (+ infinitive)', use: 'same subject: avant de partir' },
    avantque: { name: 'avant que · before (+ clause)', use: 'different subjects, + subjunctive: avant qu’il parte' },
    apres: { name: 'après + infinitif passé · after doing', use: 'same subject: après avoir mangé, après être parti' }
  },
  rules: {
    neg_words: ['ne … jamais, rien, personne, plus', 'The negation has two parts around the conjugated verb: ne + verb + pas / jamais / rien / personne / plus. In speech ne is often dropped, but write it.', 'Il ne mange jamais de viande.'],
    neg_que: ['ne … que: only', 'ne … que means only. It is not a real negation, so the article does not become de: je n’ai que des pièces.', 'Je n’ai que dix euros.'],
    neg_pc: ['Negation in the passé composé', 'pas, jamais, rien, plus go between the auxiliary and the participle: je n’ai rien vu, il n’est jamais venu. personne and que go after the participle: je n’ai vu personne, il n’a mangé qu’une pomme.', 'Je n’ai vu personne.'],
    q_ec: ['est-ce que or qu’est-ce que?', 'est-ce que turns a statement into a yes/no question: Est-ce que tu viens ? qu’est-ce que asks what: Qu’est-ce que tu manges ? Before il, elle, on: est-ce qu’, qu’est-ce qu’.', 'Qu’est-ce que tu fais ce soir ?'],
    q_quel: ['quel and lequel', 'quel goes with a noun and agrees with it: quel jour, quelle heure, quels livres, quelles chaussures. Quel est votre nom ? lequel replaces quel + noun: Laquelle veux-tu ?', 'Quelle heure est-il ?'],
    q_inv: ['Inversion', 'In formal questions the subject pronoun goes after the verb, with a hyphen: Parlez-vous français ? When the verb ends in a vowel and the pronoun starts with one, add -t-: Parle-t-il ? A-t-elle fini ?', 'Avez-vous des questions ?'],
    cause: ['parce que, car, puisque', 'parce que answers pourquoi and gives new information. car means the same but is more formal and comes after a comma, never first. puisque gives a reason the listener already knows.', 'Je reste à la maison parce que je suis malade.'],
    cause_n: ['grâce à, à cause de + noun', 'Before a noun or pronoun, not a clause: grâce à (thanks to, positive), à cause de (because of, often negative). de + le = du: à cause du bruit.', 'Le match est annulé à cause de la pluie.'],
    csq: ['donc, alors, c’est pourquoi', 'donc and alors introduce a consequence; alors is more spoken. donc can also come after the verb: il est donc parti. c’est pourquoi starts a new clause.', 'Il pleuvait, alors nous sommes restés.'],
    opp_adv: ['mais, pourtant, cependant', 'mais simply contrasts. pourtant and cependant mean “and yet”: something unexpected. They can stand at the start or after the verb: il est pourtant gentil.', 'Il est riche, pourtant il n’est pas heureux.'],
    opp_bq: ['bien que + subjunctive, malgré + noun', 'bien que (although) is followed by a clause in the subjunctive: bien qu’il soit fatigué. malgré (despite) is followed by a noun: malgré la fatigue.', 'Bien qu’il pleuve, nous sortons.'],
    opp_as: ['alors que, même si', 'alors que contrasts two facts (whereas): il travaille alors que moi, je me repose. même si (even if) + indicative: même s’il pleut, on ira.', 'Même s’il pleut, on ira à la plage.'],
    t_q: ['quand, pendant que, pendant', 'quand (when) for a point in time; pendant que (while) + a clause; pendant (during, for) + a noun or a length of time.', 'Pendant que je cuisine, tu mets la table.'],
    t_av: ['avant de or avant que?', 'avant de + infinitive when the subject is the same: je me lave les mains avant de manger. avant que + subjunctive when it changes: rentre avant qu’il pleuve.', 'Je lis toujours avant de dormir.'],
    t_ap: ['après + infinitif passé', 'After doing something: après + avoir / être + participle, with the same subject: après avoir mangé, après être arrivée.', 'Après avoir dîné, nous sommes sortis.']
  },
  data: `
neg|Il ne mange ___ de viande.|He never eats meat.||pas;jamais;rien;personne;plus|jamais|jamais;rien;personne;pas jamais||neg_words|ne mange|
neg|Je ne vois ___ : il fait trop noir.|I can’t see anything: it’s too dark.||pas;jamais;rien;personne;plus|rien|rien;personne;jamais;pas rien||neg_words|Je ne vois|
neg|Je ne connais ___ dans cette ville.|I don’t know anybody in this town.||pas;jamais;rien;personne;plus|personne|personne;rien;jamais;pas personne||neg_words|Je ne connais|
neg|Il n’habite ___ ici, il a déménagé.|He doesn’t live here any more; he’s moved.||pas;jamais;rien;personne;plus|plus|plus;jamais;rien;pas||neg_words|il a déménagé|
neg|Il n’y a ___ de pain, il faut en acheter.|There’s no more bread; we need to buy some.||pas;jamais;rien;personne;plus|plus|plus;rien;jamais;personne||neg_words|il faut en acheter|
neg|___ n’est venu à la fête.|Nobody came to the party.||pas;jamais;rien;personne;plus|personne|Personne;Rien;Pas personne;Jamais||neg_words|n’est venu|A2
neg|___ n’est impossible.|Nothing is impossible.||pas;jamais;rien;personne;plus|rien|Rien;Personne;Pas rien;Jamais||neg_words|n’est impossible|
neg|Le matin, je ne bois ___.|In the morning I only drink coffee.||pas;jamais;que;plus|que|que du café;pas de café;que de café;plus de café||neg_que|je ne bois|
neg|Je n’ai ___ dix euros sur moi.|I only have ten euros on me.||pas;jamais;que;plus|que|que;pas;rien;plus||neg_que|dix euros|
neg|Il ne parle ___ anglais.|He only speaks English.||pas;jamais;que;plus|que|qu’;pas d’;que d’;plus||neg_que|anglais|B1
neg|Je n’ai ___ vu.|I didn’t see anything.||pas;rien;personne|rien|rien;personne;vu rien;pas rien||neg_pc|vu|
neg|Je n’ai vu ___.|I didn’t see anybody.||pas;rien;personne|personne|personne;rien;jamais;pas personne||neg_pc|vu|B1
neg|Il n’est ___ venu chez nous.|He has never come to our place.||pas;jamais;rien;personne|jamais|jamais;personne;rien;pas jamais||neg_pc|venu|
neg|Nous n’avons ___ compris.|We didn’t understand anything.||pas;jamais;rien;personne|rien|rien;personne;compris rien;pas rien||neg_pc|compris|
neg|Elle n’a rencontré ___ à la soirée.|She didn’t meet anybody at the party.||pas;rien;personne|personne|personne;rien;jamais;aucun||neg_pc|rencontré|B1
quest|___ tu viens avec nous ?|Are you coming with us?||estce;questce;quel;qui|estce|Est-ce que;Qu’est-ce que;Quel;Qui||q_ec|tu viens|
quest|___ tu fais ce soir ?|What are you doing tonight?||estce;questce;quel;qui|questce|Qu’est-ce que;Est-ce que;Quel;Qui||q_ec|tu fais|
quest|___ il pleut ?|Is it raining?||estce;questce;quel;qui|estce|Est-ce qu’;Est-ce que;Qu’est-ce qu’;Qui||q_ec|il pleut|
quest|___ elle a dit ?|What did she say?||estce;questce;quel;qui|questce|Qu’est-ce qu’;Est-ce qu’;Qu’est-ce que;Quelle||q_ec|elle a dit|A2
quest|___ heure est-il ?|What time is it?|heure (f)|quel;lequel;questce|quel|Quelle;Quel;Quels;Quelles||q_quel|heure|
quest|___ films tu as vus ?|Which films have you seen?|films (m pl)|quel;lequel;questce|quel|Quels;Quel;Quelles;Lesquels||q_quel|films|
quest|___ est votre adresse ?|What is your address?|adresse (f)|quel;lequel;questce|quel|Quelle;Quel;Qu’est-ce qui;Laquelle||q_quel|adresse|
quest|Voici deux robes. ___ préfères-tu ?|Here are two dresses. Which one do you prefer?|which one (f)|quel;lequel;questce|lequel|Laquelle;Lequel;Quelle;Qu’est-ce que||q_quel|deux robes|B1
quest|___ jour sommes-nous ?|What day is it?|jour (m)|quel;lequel;questce|quel|Quel;Quelle;Quels;Lequel||q_quel|jour|
quest|___ vous anglais ?|Do you speak English?||inv;estce;questce|inv|Parlez-;Parle-;Parlez;Parlé-||q_inv|vous anglais|A2
quest|Où ___ ?|Where does he live?||inv;estce;questce|inv|habite-t-il;habite-il;habite il;habit-il||q_inv|Où|B1
quest|___ fini ?|Has she finished?||inv;estce;questce|inv|A-t-elle;A-elle;At-elle;Elle-a||q_inv|fini|B1
quest|Comment ___ ?|What’s your name? (formal)||inv;estce;questce|inv|vous appelez-vous;appelez-vous;vous-appelez vous;vous appelez||q_inv|Comment|A2
cause|Je reste à la maison ___ je suis malade.|I’m staying at home because I’m ill.||parceque;car;puisque;donc|parceque|parce que;donc;malgré;pourtant||cause|je suis malade|
cause|— Pourquoi tu pars ? — ___ je suis fatigué.|— Why are you leaving? — Because I’m tired.||parceque;car;puisque|parceque|Parce que;Car;Puisque;Donc||cause|Pourquoi|
cause|Le magasin est fermé, ___ c’est dimanche.|The shop is closed, as it’s Sunday.||parceque;car;puisque|car|car;donc;mais;alors||cause|fermé,|B1
cause|___ tu es là, aide-moi à porter ça.|Since you’re here, help me carry this.||parceque;car;puisque|puisque|Puisque;Parce que;Car;Donc||cause|tu es là|B1
cause|Le match est annulé ___ la pluie.|The match is cancelled because of the rain.||grace;acause;parceque|acause|à cause de;grâce à;parce que;car||cause_n|la pluie|
cause|J’ai réussi mon examen ___ toi !|I passed my exam thanks to you!||grace;acause;parceque|grace|grâce à;à cause de;parce que;pour||cause_n|toi|
cause|Je n’ai pas dormi ___ bruit.|I didn’t sleep because of the noise.||grace;acause;parceque|acause|à cause du;à cause de le;grâce au;parce que le||cause_n|bruit|A2
cause|Il a trouvé du travail ___ son réseau.|He found work thanks to his network.||grace;acause;parceque|grace|grâce à;à cause de;parce que;car||cause_n|son réseau|B1
cause|Il pleuvait, ___ nous sommes restés à la maison.|It was raining, so we stayed at home.||donc;alors;cestpourquoi|alors|alors;parce que;pourtant;car||csq|Il pleuvait,|
cause|Je pense, ___ je suis.|I think, therefore I am.||donc;alors;cestpourquoi|donc|donc;car;mais;parce que||csq|Je pense,|
cause|Il a raté le bus. ___ il est arrivé en retard.|He missed the bus. That’s why he was late.||donc;alors;cestpourquoi|cestpourquoi|C’est pourquoi;Parce qu’;Car;Pourtant||csq|Il a raté le bus.|B1
cause|Tu as fini ? On peut ___ partir.|Have you finished? So we can leave.||donc;alors;cestpourquoi|donc|donc;car;parce que;pourtant||csq|On peut|B1
oppo|Il est riche, ___ il n’est pas heureux.|He’s rich, yet he isn’t happy.||mais;pourtant;bienque;malgre|pourtant|pourtant;donc;car;parce que||opp_adv|il n’est pas heureux|
oppo|J’aime le thé, ___ je préfère le café.|I like tea, but I prefer coffee.||mais;pourtant;bienque;malgre|mais|mais;donc;car;malgré||opp_adv|je préfère le café|A2
oppo|Il a beaucoup travaillé ; il a ___ raté son examen.|He worked a lot; even so, he failed his exam.||mais;pourtant;bienque;malgre|pourtant|pourtant;donc;car;malgré||opp_adv|beaucoup travaillé|
oppo|___ il soit fatigué, il continue à travailler.|Although he’s tired, he keeps working.||bienque;malgre;memesi|bienque|Bien qu’;Malgré;Même s’;Pourtant||opp_bq|soit|
oppo|Nous sommes sortis ___ la pluie.|We went out despite the rain.||bienque;malgre;memesi|malgre|malgré;bien que;même si;pourtant||opp_bq|la pluie|
oppo|___ ses efforts, il n’a pas réussi.|Despite his efforts, he didn’t succeed.||bienque;malgre;memesi|malgre|Malgré;Bien que;Même si;Pourtant||opp_bq|ses efforts|
oppo|Elle sourit ___ elle soit triste.|She smiles although she is sad.||bienque;malgre;memesi|bienque|bien qu’;malgré qu’;même si;pourtant||opp_bq|soit|B2
oppo|___ il pleut, on ira à la plage.|Even if it rains, we’ll go to the beach.||bienque;malgre;memesi;alorsque|memesi|Même s’;Bien qu’;Malgré;Alors qu’||opp_as|il pleut|
oppo|Mon frère adore le sport ___ moi, je déteste ça.|My brother loves sport, whereas I hate it.||bienque;malgre;memesi;alorsque|alorsque|alors que;bien que;malgré;même si||opp_as|moi, je déteste|
oppo|Il est sorti sans manteau ___ il faisait froid.|He went out without a coat even though it was cold.||bienque;malgre;memesi;alorsque|alorsque|alors qu’;malgré qu’;même s’;pourtant||opp_as|il faisait froid|B2
temps|___ je cuisine, tu mets la table.|While I cook, you set the table.||quand;pendantque;pendant|pendantque|Pendant que;Pendant;Quand;Avant de||t_q|je cuisine|
temps|J’ai dormi ___ le film.|I slept during the film.||quand;pendantque;pendant|pendant|pendant;pendant que;quand;avant||t_q|le film|
temps|___ il est arrivé, nous avons commencé à manger.|When he arrived, we started eating.||quand;pendantque;pendant|quand|Quand;Pendant;Pendant qu’;Avant d’||t_q|il est arrivé|
temps|Elle a vécu à Rome ___ trois ans.|She lived in Rome for three years.||quand;pendantque;pendant|pendant|pendant;depuis;pendant que;il y a||t_q|trois ans|B1
temps|Je lis toujours ___ dormir.|I always read before sleeping.||avantde;avantque;apres|avantde|avant de;avant que;après;avant||t_av|dormir|
temps|Rentre ___ il pleuve.|Come home before it rains.||avantde;avantque;apres|avantque|avant qu’;avant d’;après qu’;avant||t_av|pleuve|B2
temps|Lave-toi les mains ___ manger.|Wash your hands before eating.||avantde;avantque;apres|avantde|avant de;avant que;avant;pour||t_av|manger|
temps|Finissons ___ les invités arrivent.|Let’s finish before the guests arrive.||avantde;avantque;apres|avantque|avant que;avant de;avant;après que||t_av|les invités arrivent|B2
temps|___ dîné, nous sommes sortis.|After having dinner, we went out.||avantde;avantque;apres|apres|Après avoir;Après;Après être;Avant d’||t_ap|dîné|
temps|___ arrivée, elle a appelé sa mère.|After arriving, she called her mother.||avantde;avantque;apres|apres|Après être;Après avoir;Après;Après d’être||t_ap|arrivée|
temps|Après ___ le film, ils ont discuté.|After seeing the film, they talked.||avantde;avantque;apres|apres|avoir vu;voir;avoir voir;vu||t_ap|le film|
neg|Il ne reste ___ deux places.|There are only two seats left.||pas;jamais;que;plus|que|que;pas;plus;rien||neg_que|deux places|B1
oppo|La maison est petite, ___ elle est très agréable.|The house is small, but it’s very pleasant.||mais;pourtant;bienque;malgre|mais|mais;car;donc;malgré||opp_adv|très agréable|A2
oppo|Le projet est intéressant ; il est ___ trop cher.|The project is interesting; however, it is too expensive.||mais;pourtant;bienque;malgre|pourtant|cependant;car;donc;malgré||opp_adv|trop cher|B2
oppo|Je t’aiderai ___ je n’ai pas beaucoup de temps.|I’ll help you even if I don’t have much time.||bienque;malgre;memesi;alorsque|memesi|même si;bien que;malgré;alors||opp_as|je n’ai pas beaucoup de temps|B1
temps|___ terminé ses études, il est parti au Canada.|After finishing his studies, he left for Canada.||avantde;avantque;apres|apres|Après avoir;Après;Après être;Avant d’||t_ap|terminé|B1
temps|Après ___ rentrés, nous avons dîné.|After getting home, we had dinner.||avantde;avantque;apres|apres|être;avoir;étant;rentrer||t_ap|rentrés|B2
`
});
