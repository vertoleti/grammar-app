/* Avancé (B2–C1): gérondif and participe présent, reported speech, futur antérieur, past subjunctive,
   passé simple. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-adv', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    ger: 'Gérondif et participe · en lisant, ayant fini',
    indir: 'Discours indirect · il a dit qu’il viendrait',
    fa: 'Futur antérieur · quand j’aurai fini',
    subjp: 'Subjonctif passé · bien qu’il soit parti',
    ps: 'Passé simple · il parla, elle prit, ils furent'
  },
  levels: { ger: 'B2', indir: 'B2', fa: 'B2', subjp: 'C1', ps: 'C1' },
  subs: {
    ger: [['ger', 'en + -ant: en lisant', 'ger'], ['ppres', '-ant alone, ayant fini', 'ppres pcomp']],
    indir: [['pres', 'Reporting now: il dit qu’il viendra', 'ind_pres'], ['past', 'il a dit qu’il viendrait', 'ind_past']],
    ps: [['a', '-er verbs: il parla, ils parlèrent', 'ps_a'], ['iu', 'il prit, il fut, il eut', 'ps_i ps_u']]
  },
  opts: {
    ger: { name: 'gérondif · en + -ant', use: 'en + present participle: two actions by the same subject at the same time, or the manner or means (en travaillant, on réussit)' },
    ppres: { name: 'participe présent · -ant', use: 'written style for a cause or a relative clause (qui + verb): les étudiants ayant … , ne sachant pas quoi dire' },
    pcomp: { name: 'participe composé · ayant / étant + participle', use: 'an action finished before the main one: ayant fini, étant arrivée' },
    present: { name: 'présent · present', use: 'reported with a verb in the present: il dit qu’il est fatigué' },
    imparfait: { name: 'imparfait · imperfect', use: 'reported in the past, for what was then the present: il a dit qu’il était fatigué' },
    cond: { name: 'conditionnel · conditional', use: 'reported in the past, for what was then the future: il a dit qu’il viendrait' },
    pqp: { name: 'plus-que-parfait · pluperfect', use: 'reported in the past, for what was then the past: il a dit qu’il avait fini' },
    futur: { name: 'futur simple · future', use: 'the later of two future actions, or a simple future: je partirai' },
    futant: { name: 'futur antérieur · future perfect', use: 'aurai / serai + participle: an action finished before another in the future, after quand, dès que, une fois que; or a guess about the past (il aura oublié)' },
    spres: { name: 'subjonctif présent · present subjunctive', use: 'at the same time or later than the main verb: je suis content qu’il vienne' },
    spasse: { name: 'subjonctif passé · past subjunctive', use: 'aie / sois + participle: earlier than the main verb: je suis content qu’il soit venu' },
    indic: { name: 'indicatif · indicative', use: 'after expressions of certainty and after après que (formally): je sais qu’il est venu' },
    psa: { name: 'passé simple en -a · -er verbs', use: '-ai, -as, -a, -âmes, -âtes, -èrent: il parla, ils parlèrent' },
    psi: { name: 'passé simple en -i · -ir, -re verbs', use: '-is, -is, -it, -îmes, -îtes, -irent: il finit, elle prit, il fit, il dit, il vit' },
    psu: { name: 'passé simple en -u · être, avoir and others', use: '-us, -us, -ut, -ûmes, -ûtes, -urent: il fut, il eut, il put, il voulut, il sut, il dut, il connut' }
  },
  rules: {
    ger: ['Gérondif: en + -ant', 'en + the present participle (nous form minus -ons + -ant: parlons → parlant). Same subject as the main verb, for simultaneous actions (il chante en cuisinant), the means (c’est en forgeant qu’on devient forgeron) or a condition. Irregular: étant, ayant, sachant.', 'Il écoute de la musique en travaillant.'],
    ppres: ['Participe présent alone', 'Without en, the -ant form replaces qui + verb or gives a cause, mostly in writing: les personnes habitant ici (= qui habitent), ne sachant pas quoi faire, il est parti. It never agrees.', 'Ne sachant pas quoi dire, il s’est tu.'],
    pcomp: ['ayant / étant + participle', 'For an action completed before the main one: ayant terminé son travail, elle est rentrée; étant arrivés en retard, ils ont manqué le début.', 'Ayant fini ses devoirs, il est sorti.'],
    ind_pres: ['Reporting in the present: no change', 'When the reporting verb is in the present (il dit, elle explique), the tenses stay as they were: « Je viendrai » → il dit qu’il viendra.', 'Elle dit qu’elle est fatiguée.'],
    ind_past: ['Reporting in the past: shift the tenses', 'After il a dit, elle a expliqué, il disait: présent → imparfait, futur → conditionnel, passé composé → plus-que-parfait. Time words change too: demain → le lendemain, hier → la veille.', 'Il a dit qu’il viendrait le lendemain.'],
    fa: ['Futur antérieur', 'aurai / serai + participle, for the earlier of two future actions, especially after quand, dès que, lorsque, une fois que, après que: Quand tu auras fini, appelle-moi. It also makes a guess about the past: Il est en retard, il aura raté son train.', 'Je t’appellerai quand je serai arrivé.'],
    subjp: ['Subjonctif passé', 'aie / sois (subjunctive of avoir, être) + participle, when the action in the que clause comes before the main verb: Je suis contente que tu sois venu. Bien qu’il ait beaucoup travaillé, il a échoué.', 'Je regrette que tu ne sois pas venu.'],
    ps_a: ['Passé simple of -er verbs', 'The literary past for single events in written narrative. -er verbs: -ai, -as, -a, -âmes, -âtes, -èrent: il entra, elle regarda, ils parlèrent. aller follows this pattern: il alla.', 'Il entra et regarda autour de lui.'],
    ps_i: ['Passé simple in -i', 'Most -ir and -re verbs and some irregular ones: il finit, il prit, il mit, il fit, il dit, il vit, il écrivit, ils prirent.', 'Elle prit son manteau et sortit.'],
    ps_u: ['Passé simple in -u', 'être (il fut), avoir (il eut), pouvoir (il put), vouloir (il voulut), savoir (il sut), devoir (il dut), lire (il lut), boire (il but), connaître (il connut), vivre (il vécut). venir: il vint.', 'Ce fut une longue nuit.']
  },
  data: `
ger|Il écoute de la musique ___.|He listens to music while working.|travailler|ger;ppres;pcomp|ger|en travaillant;travaillant;en travaillé;en travailler||ger|écoute de la musique|
ger|C’est ___ qu’on devient forgeron.|Practice makes perfect (it’s by forging that one becomes a blacksmith).|forger|ger;ppres;pcomp|ger|en forgeant;forgeant;en forgant;en forger||ger|qu’on devient|
ger|Elle s’est cassé la jambe ___ du ski.|She broke her leg (while) skiing.|faire|ger;ppres;pcomp|ger|en faisant;faisant;en fesant;en faire||ger|s’est cassé la jambe|
ger|___ ce chemin, vous arriverez plus vite.|If you take this path, you’ll get there faster.|prendre|ger;ppres;pcomp|ger|En prenant;Prenant;En prendant;En pris||ger|vous arriverez|
ger|Ne fais pas tes devoirs ___ la télé.|Don’t do your homework while watching TV.|regarder|ger;ppres;pcomp|ger|en regardant;regardant;en regardé;en regarder||ger|Ne fais pas tes devoirs|
ger|Il est tombé ___ l’escalier.|He fell while going down the stairs.|descendre|ger;ppres;pcomp|ger|en descendant;descendant;en descendu;en descendre||ger|Il est tombé|
ger|___ pas quoi dire, il s’est tu.|Not knowing what to say, he fell silent.|savoir|ger;ppres;pcomp|ppres|Ne sachant;N’en sachant;Ne savant;En ne sachant||ppres|quoi dire|
ger|Les personnes ___ à Paris peuvent participer.|People living in Paris may take part.|habiter = qui habitent|ger;ppres;pcomp|ppres|habitant;habitantes;en habitant;habitants||ppres|Les personnes|
ger|___ malade, elle n’est pas venue.|Being ill, she didn’t come.|être|ger;ppres;pcomp|ppres|Étant;En étant;Ayant;Été||ppres|malade|
ger|___ ses devoirs, il est sorti jouer.|Having finished his homework, he went out to play.|finir|ger;ppres;pcomp|pcomp|Ayant fini;En finissant;Finissant;Étant fini||pcomp|il est sorti|
ger|___ en retard, ils ont manqué le début du film.|Having arrived late, they missed the start of the film.|arriver|ger;ppres;pcomp|pcomp|Étant arrivés;Ayant arrivés;En arrivant;Arrivant||pcomp|ils ont manqué|
ger|___ toute la nuit, je suis épuisé.|Having worked all night, I’m exhausted.|travailler|ger;ppres;pcomp|pcomp|Ayant travaillé;En travaillant;Étant travaillé;Travaillé||pcomp|je suis épuisé|
indir|Elle dit qu’elle ___ fatiguée.|She says she is tired.|« Je suis fatiguée. »|present;imparfait;cond;pqp|present|est;était;serait;avait été||ind_pres|Elle dit|
indir|Il dit qu’il ___ demain.|He says he’ll come tomorrow.|« Je viendrai demain. »|present;imparfait;cond;pqp;futur|futur|viendra;viendrait;venait;était venu||ind_pres|Il dit|
indir|Il a dit qu’il ___ le lendemain.|He said he would come the next day.|« Je viendrai demain. »|present;imparfait;cond;pqp|cond|viendrait;viendra;venait;était venu||ind_past|Il a dit|
indir|Elle m’a expliqué qu’elle ___ malade.|She explained to me that she was ill.|« Je suis malade. »|present;imparfait;cond;pqp|imparfait|était;est;serait;avait été||ind_past|m’a expliqué|
indir|Paul a raconté qu’il ___ son portefeuille.|Paul said he had lost his wallet.|« J’ai perdu mon portefeuille. »|present;imparfait;cond;pqp|pqp|avait perdu;a perdu;perdait;perdrait||ind_past|a raconté|
indir|Ils nous ont dit qu’ils ___ en Italie l’été suivant.|They told us they would go to Italy the following summer.|« Nous irons en Italie l’été prochain. »|present;imparfait;cond;pqp|cond|iraient;iront;allaient;étaient allés||ind_past|nous ont dit|
indir|Le guide a annoncé que le musée ___ à 18 heures.|The guide announced that the museum closed at 6 pm.|« Le musée ferme à 18 heures. »|present;imparfait;cond;pqp|imparfait|fermait;ferme;fermerait;avait fermé||ind_past|a annoncé|
indir|Elle m’a demandé si je ___ déjà ce film.|She asked me if I had already seen this film.|« Tu as déjà vu ce film ? »|present;imparfait;cond;pqp|pqp|avais vu;ai vu;voyais;verrais||ind_past|m’a demandé si|
indir|Il m’a demandé ce que je ___ ce soir-là.|He asked me what I was doing that evening.|« Qu’est-ce que tu fais ce soir ? »|present;imparfait;cond;pqp|imparfait|faisais;fais;ferais;avais fait||ind_past|m’a demandé ce que|
indir|Le médecin m’a dit que je ___ me reposer.|The doctor told me I should rest.|« Vous devriez vous reposer. »|present;imparfait;cond;pqp|cond|devrais;dois;devais;avais dû||ind_past|m’a dit|
fa|Je t’appellerai quand je ___.|I’ll call you when I’ve arrived.|arriver|futur;futant|futant|serai arrivé;arriverai;suis arrivé;aurai arrivé||fa|quand|
fa|Quand tu ___ tes devoirs, tu pourras sortir.|When you’ve finished your homework, you can go out.|finir|futur;futant|futant|auras fini;finiras;as fini;seras fini||fa|tu pourras sortir|
fa|Dès qu’elle ___ son diplôme, elle partira à l’étranger.|As soon as she’s got her degree, she’ll go abroad.|obtenir|futur;futant|futant|aura obtenu;obtiendra;a obtenu;sera obtenue||fa|Dès qu’|
fa|Une fois que nous ___ la maison, nous déménagerons.|Once we’ve sold the house, we’ll move.|vendre|futur;futant|futant|aurons vendu;vendrons;avons vendu;serons vendus||fa|Une fois que|
fa|Il est en retard ; il ___ son train.|He’s late; he must have missed his train.|rater|futur;futant|futant|aura raté;ratera;a raté;rate||fa|Il est en retard|
fa|Quand vous arriverez, nous ___ déjà.|When you arrive, we’ll already have eaten.|manger|futur;futant|futant|aurons mangé;mangerons;avons mangé;serons mangés||fa|déjà|
fa|Je te ___ le livre quand je l’aurai lu.|I’ll lend you the book when I’ve read it.|prêter|futur;futant|futur|prêterai;aurai prêté;prête;prêtais||fa|quand je l’aurai lu|
fa|Après qu’il ___, nous fermerons la porte.|After he has left, we’ll close the door.|partir|futur;futant|futant|sera parti;partira;est parti;aura parti||fa|Après qu’|
subjp|Je suis content que tu ___ hier.|I’m glad you came yesterday.|venir|spres;spasse;indic|spasse|sois venu;viennes;es venu;aies venu||subjp|hier|
subjp|Je regrette qu’il ne ___ pas venu.|I’m sorry he didn’t come.|venir|spres;spasse;indic|spasse|soit;est;ait;serait||subjp|Je regrette qu’|
subjp|Bien qu’il ___ beaucoup, il a échoué.|Although he worked hard, he failed.|travailler|spres;spasse;indic|spasse|ait travaillé;travaille;a travaillé;soit travaillé||subjp|Bien qu’|
subjp|Je doute qu’elle ___ le message.|I doubt she has received the message.|recevoir|spres;spasse;indic|spasse|ait reçu;reçoive;a reçu;soit reçue||subjp|Je doute qu’|
subjp|Je veux que tu ___ demain.|I want you to come tomorrow.|venir|spres;spasse;indic|spres|viennes;sois venu;viens;viendras||subjp|demain|
subjp|C’est le meilleur film que j’___.|It’s the best film I have ever seen.|voir|spres;spasse;indic|spasse|aie jamais vu;ai jamais vu;voie jamais;avais jamais vu||subjp|le meilleur film|After a superlative + que, the subjunctive is usual.|
subjp|Je sais qu’il ___ hier.|I know he left yesterday.|partir|spres;spasse;indic|indic|est parti;soit parti;parte;partirait||subjp|Je sais qu’|
subjp|Il est possible qu’ils ___ en retard.|It’s possible they arrived late.|arriver|spres;spasse;indic|spasse|soient arrivés;arrivent;sont arrivés;aient arrivé||subjp|Il est possible qu’|
ps|Il ___ dans la pièce et regarda autour de lui.|He went into the room and looked around.|entrer|psa;psi;psu|psa|entra;entrit;entrut;entrait||ps_a|regarda|
ps|Ils ___ toute la nuit.|They talked all night.|parler|psa;psi;psu|psa|parlèrent;parlirent;parlaient;parlurent||ps_a|toute la nuit|
ps|Elle ___ son manteau et sortit.|She took her coat and went out.|prendre|psa;psi;psu|psi|prit;prenda;prenut;prenait||ps_i|sortit|
ps|Le roi ___ appeler ses ministres.|The king had his ministers called.|faire|psa;psi;psu|psi|fit;faisa;fut;faisait||ps_i|appeler|
ps|« Bonjour », ___-il.|“Hello,” he said.|dire|psa;psi;psu|psi|dit;disa;dut;disait||ps_i|il|
ps|Ce ___ une longue nuit.|It was a long night.|être|psa;psi;psu|psu|fut;était;fit;eut||ps_u|une longue nuit|
ps|Ils ___ trois enfants.|They had three children.|avoir|psa;psi;psu|psu|eurent;avèrent;eussent;avaient||ps_u|trois enfants|
ps|Elle ne ___ pas répondre.|She could not answer.|pouvoir|psa;psi;psu|psu|put;pouva;pouvut;pit||ps_u|répondre|
ps|Victor Hugo ___ de 1802 à 1885.|Victor Hugo lived from 1802 to 1885.|vivre|psa;psi;psu|psu|vécut;vivit;viva;vivait||ps_u|de 1802 à 1885|
ps|Napoléon ___ empereur en 1804.|Napoleon became emperor in 1804.|devenir|psa;psi;psu|psi|devint;devenit;devena;devenut||ps_i|en 1804|venir and its compounds: il vint, il devint.|
ps|Ils ___ à Paris en 1920.|They went to Paris in 1920.|aller|psa;psi;psu|psa|allèrent;allirent;furent;allaient||ps_a|en 1920|
ps|Elle ___ la lettre deux fois.|She read the letter twice.|lire|psa;psi;psu|psu|lut;lisit;lisa;lit||ps_u|la lettre|
indir|Le journaliste explique que la grève ___ depuis lundi.|The journalist explains that the strike has been going on since Monday.|« La grève dure depuis lundi. »|present;imparfait;cond;pqp|present|dure;durait;durerait;avait duré||ind_pres|explique que|
indir|Ma mère répète toujours qu’il ___ manger des légumes.|My mother always says you have to eat vegetables.|« Il faut manger des légumes. »|present;imparfait;cond;pqp|present|faut;fallait;faudrait;avait fallu||ind_pres|répète toujours|
ps|Elle ___ la porte et appela son chien.|She opened the door and called her dog.|ouvrir|psa;psi;psu|psi|ouvrit;ouvra;ouvrut;ouvrait||ps_i|appela|
ps|Nous ___ le train de nuit.|We took the night train.|prendre|psa;psi;psu|psi|prîmes;prenâmes;prirent;prenions||ps_i|le train de nuit|
ps|Soudain, il ___ un cri.|Suddenly he heard a shout.|entendre|psa;psi;psu|psi|entendit;entenda;entendut;entendait||ps_i|Soudain|
ps|Elle ___ longtemps avant de répondre.|She hesitated for a long time before answering.|hésiter|psa;psi;psu|psa|hésita;hésitit;hésitut;hésitait||ps_a|avant de répondre|
`
});
