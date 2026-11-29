/* Verbes et temps: present tense, modal verbs, passé composé with avoir or être, past participles,
   imparfait or passé composé, and the future. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-verbs', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right',
  kinds: [],
  topics: {
    pres: 'Présent · Present tense',
    modal: 'Verbes modaux · pouvoir, vouloir, devoir, savoir',
    pc: 'Passé composé : avoir ou être · Perfect: avoir or être',
    part: 'Participe passé · Past participle',
    imp: 'Imparfait ou passé composé · Imperfect or perfect',
    fut: 'Futur · Future'
  },
  levels: { pres: 'A1', modal: 'A2', pc: 'A2', part: 'A2', imp: 'B1', fut: 'A2' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    pres: [['er', 'Regular -er verbs', 'pres_er'], ['irre', 'finir, attendre: -ir and -re', 'pres_ir pres_re'], ['stem', 'achète, appelle, mangeons', 'pres_stem pres_cg'], ['irr', 'être, avoir, aller, faire …', 'pres_irr'], ['refl', 'Reflexive: je me lève', 'pres_refl']],
    modal: [['which', 'Which modal verb', 'modal'], ['forms', 'Forms: je peux, ils veulent', 'modal_form']],
    pc: [['basic', 'avoir or être', 'pc_avoir pc_etre'], ['pron', 'Reflexive: je me suis levé', 'pc_pron'], ['double', 'sortir, monter, passer + object', 'pc_double']],
    part: [['irr', 'fait, pris, mis, vu …', 'part_irr part_reg'], ['accord', 'Agreement: elle est partie', 'part_accord']],
    imp: [['habit', 'Habits, descriptions or events', 'imp_habit imp_desc pc_event'], ['bg', 'Background and interruption', 'imp_bg pc_interrupt'], ['pqp', 'Plus-que-parfait: j’avais fini', 'pqp']],
    fut: [['proche', 'aller + infinitive', 'fut_proche'], ['simple', 'Future forms: je serai, j’irai', 'fut_simple fut_irr'], ['quand', 'quand + future', 'fut_quand']]
  },
  opts: {
    reg: { name: 'Régulier · Regular', use: '-er: -e, -es, -e, -ons, -ez, -ent (parler). -ir like finir: -is, -is, -it, -issons, -issez, -issent. -re like attendre: -s, -s, –, -ons, -ez, -ent' },
    stem: { name: 'Changement de radical · Stem change', use: 'the stem changes where the ending is silent: acheter → j’achète, appeler → j’appelle, préférer → je préfère; and manger → nous mangeons, commencer → nous commençons' },
    irr: { name: 'Irrégulier · Irregular', use: 'être, avoir, aller, faire, venir, prendre, boire, dire … have their own forms to learn by heart' },
    pouvoir: { name: 'pouvoir · can, be able, may', use: 'ability, possibility, permission: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent' },
    vouloir: { name: 'vouloir · want', use: 'wish or intention: je veux, nous voulons, ils veulent. Polite: je voudrais' },
    devoir: { name: 'devoir · must, have to', use: 'necessity or obligation: je dois, nous devons, ils doivent. Also probability: il doit être malade' },
    savoir: { name: 'savoir · know how to', use: 'a skill you learned (savoir nager, savoir conduire) or a fact (je sais que …): je sais, nous savons, ils savent' },
    avoir: { name: 'avoir · with avoir', use: 'most verbs: all verbs with a direct object and most activities (j’ai mangé, nous avons dormi)' },
    etre: { name: 'être · with être', use: 'verbs of moving or changing place or state (aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir, devenir) and all reflexive verbs; the participle agrees with the subject' },
    preg: { name: 'participe régulier · regular participle', use: '-er → -é (parlé), -ir → -i (fini), -re → -u (attendu)' },
    pirr: { name: 'participe irrégulier · irregular participle', use: 'fait, dit, écrit, pris, mis, vu, eu, été, su, pu, voulu, dû, bu, lu, venu, ouvert, mort, né' },
    nacc: { name: 'pas d’accord · no agreement', use: 'with avoir the participle does not agree with the subject: elle a mangé' },
    acc: { name: 'accord · agreement', use: 'with être the participle agrees with the subject like an adjective: elle est partie, ils sont arrivés' },
    imp: { name: 'imparfait · imperfect', use: 'habits (tous les jours), descriptions, age, weather, feelings, and the background: il pleuvait, j’avais dix ans' },
    pc: { name: 'passé composé · perfect', use: 'one finished event or a series of events, often with a time marker: hier, un jour, soudain, trois fois' },
    pqp: { name: 'plus-que-parfait · pluperfect', use: 'what had already happened before another past event: imparfait of avoir or être + participle (j’avais fini, elle était partie)' },
    proche: { name: 'futur proche · near future', use: 'aller + infinitive: je vais partir. Plans and things about to happen; the usual future in speech' },
    simple: { name: 'futur simple · future', use: 'infinitive + -ai, -as, -a, -ons, -ez, -ont (je parlerai); irregular stems: ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, devr-, saur-, verr-' },
    present: { name: 'présent · present', use: 'what happens now or regularly; also after si (if): si tu viens …' }
  },
  rules: {
    pres_er: ['Regular -er verbs', 'Most French verbs end in -er and add -e, -es, -e, -ons, -ez, -ent to the stem. The endings -e, -es and -ent sound the same; only nous and vous sound different.', 'Nous parlons français.'],
    pres_ir: ['-ir verbs like finir', 'finir, choisir, réussir, grandir, remplir add -iss- in the plural: je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent.', 'Ils finissent à six heures.'],
    pres_re: ['-re verbs like attendre', 'attendre, vendre, entendre, répondre, perdre: -s, -s, no ending, -ons, -ez, -ent. The il form ends in -d with no extra letter: il attend.', 'Nous attendons le bus.'],
    pres_stem: ['Stem changes: achète, appelle, préfère', 'When the ending is silent (je, tu, il, ils), the stem changes: acheter → j’achète, appeler → j’appelle, jeter → je jette, préférer → je préfère. With nous and vous it stays: nous achetons, vous préférez.', 'Ils achètent du pain.'],
    pres_cg: ['manger, commencer: nous mangeons', 'Verbs in -ger keep the e before -ons (nous mangeons) and verbs in -cer write ç (nous commençons), so the sound of g and c stays soft.', 'Nous mangeons à midi.'],
    pres_irr: ['Irregular verbs', 'The most common verbs are irregular: être (suis, es, est, sommes, êtes, sont), avoir (ai, as, a, avons, avez, ont), aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), prendre (prends … prenons, prenez, prennent), venir (viens … venons, venez, viennent).', 'Qu’est-ce que vous faites ?'],
    pres_refl: ['Reflexive verbs', 'The reflexive pronoun matches the subject: je me, tu te, il se, nous nous, vous vous, ils se. Before a vowel me, te, se become m’, t’, s’.', 'Je me lève à sept heures.'],
    modal: ['Which modal verb?', 'pouvoir = can, may (ability, possibility, permission); vouloir = want; devoir = must, have to; savoir = know how to (a skill you learned). Je sais nager (I learned it); je peux nager aujourd’hui (I am able to, it is possible).', 'Tu dois faire tes devoirs.'],
    modal_form: ['Forms of the modal verbs', 'pouvoir: peux, peux, peut, pouvons, pouvez, peuvent. vouloir: veux, veux, veut, voulons, voulez, veulent. devoir: dois, dois, doit, devons, devez, doivent. savoir: sais, sais, sait, savons, savez, savent. The infinitive comes after: je peux venir.', 'Ils veulent partir.'],
    pc_avoir: ['avoir: most verbs', 'Most verbs form the passé composé with avoir: j’ai mangé, tu as vu, nous avons dormi. The participle does not agree with the subject.', 'Hier, j’ai travaillé.'],
    pc_etre: ['être: moving and changing', 'About 15 verbs of moving or changing take être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, retourner, naître, mourir, devenir, revenir, rentrer. The participle agrees with the subject: elle est arrivée, ils sont partis.', 'Nous sommes allés au cinéma.'],
    pc_pron: ['Reflexive verbs: always être', 'Every reflexive verb takes être: je me suis levé(e), elle s’est couchée, nous nous sommes retrouvés. The participle usually agrees with the subject.', 'Elle s’est levée tôt.'],
    pc_double: ['sortir, monter, descendre, passer, rentrer with an object', 'With a direct object these verbs take avoir: j’ai sorti la poubelle, elle a monté les valises, nous avons passé une semaine à Nice. Without an object they take être: je suis sorti.', 'J’ai sorti le chien.'],
    part_reg: ['Regular participles', '-er → -é (parler → parlé), -ir → -i (finir → fini), -re → -u (attendre → attendu).', 'Il a attendu une heure.'],
    part_irr: ['Irregular participles', 'Learn them: faire → fait, dire → dit, écrire → écrit, prendre → pris, mettre → mis, voir → vu, avoir → eu, être → été, boire → bu, lire → lu, pouvoir → pu, vouloir → voulu, devoir → dû, savoir → su, venir → venu, ouvrir → ouvert, naître → né, mourir → mort, recevoir → reçu, connaître → connu.', 'J’ai pris le train.'],
    part_accord: ['Agreement with être', 'With être the participle agrees with the subject: + e for feminine, + s for plural (elle est partie, ils sont venus, elles sont arrivées). With avoir it does not agree with the subject (elle a mangé).', 'Ma sœur est arrivée hier.'],
    imp_habit: ['Habits in the past: imparfait', 'For what used to happen regularly, use the imparfait: tous les jours, le dimanche, d’habitude, souvent, quand j’étais petit.', 'Le dimanche, nous allions chez ma grand-mère.'],
    imp_desc: ['Descriptions, age, weather, feelings: imparfait', 'Describing people, places, the weather, age, the time and feelings in the past: il faisait beau, elle avait vingt ans, j’étais fatigué.', 'Il faisait très chaud.'],
    imp_bg: ['Background: imparfait', 'An action in progress, interrupted by an event: the background is imparfait (je lisais quand …, pendant que …), the event is passé composé.', 'Je dormais quand le téléphone a sonné.'],
    pc_event: ['One finished event: passé composé', 'Single events, often with a precise time marker (hier, samedi dernier, un jour, en 2010, trois fois), take the passé composé.', 'Hier, j’ai vu Paul.'],
    pc_interrupt: ['The interruption: passé composé', 'The event that interrupts an action in progress, often after soudain, tout à coup, quand: passé composé.', 'Je dormais quand le téléphone a sonné.'],
    pqp: ['Plus-que-parfait: one step further back', 'For what had already happened before a past moment: avais / étais + participle. Déjà, avant, parce que often signal it.', 'Quand je suis arrivé, le film avait déjà commencé.'],
    fut_proche: ['Futur proche: aller + infinitive', 'aller in the present + infinitive: je vais partir, nous allons manger. It is the usual future in speech, especially for plans and things about to happen.', 'Ce soir, je vais regarder un film.'],
    fut_simple: ['Futur simple: regular forms', 'Infinitive + -ai, -as, -a, -ons, -ez, -ont: je parlerai, tu finiras. Verbs in -re drop the e: prendre → je prendrai.', 'Je t’appellerai demain.'],
    fut_irr: ['Futur simple: irregular stems', 'être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, savoir → saur-, voir → verr-, envoyer → enverr-, falloir → il faudra. The endings never change.', 'Nous serons à Paris en mai.'],
    fut_quand: ['quand + future', 'After quand, lorsque, dès que and aussitôt que, French uses the future when the action is in the future (English uses the present): Quand je serai grand …. After si (if), use the present: Si tu viens …', 'Quand tu arriveras, appelle-moi.']
  },
  data: `
pres|Nous ___ français à la maison.|We speak French at home.|parler|reg;stem;irr|reg|parlons;parlez;parlent;parlont||pres_er|Nous|
pres|Tu ___ dans un bureau ?|Do you work in an office?|travailler|reg;stem;irr|reg|travailles;travaille;travaillez;travaillent||pres_er|Tu|
pres|Le soir, ils ___ la télé.|In the evening they watch TV.|regarder|reg;stem;irr|reg|regardent;regardont;regarde;regardez||pres_er|ils|
pres|Elle ___ ses amis au café.|She meets her friends at the café.|retrouver|reg;stem;irr|reg|retrouve;retrouves;retrouvent;retrouvons||pres_er|Elle|
pres|Mes parents ___ la musique classique.|My parents like classical music.|aimer|reg;stem;irr|reg|aiment;aimons;aime;aimez||pres_er|Mes parents|
pres|Vous ___ où ?|Where do you live?|habiter|reg;stem;irr|reg|habitez;habitons;habitent;habites||pres_er|Vous|
pres|Les enfants ___ leurs devoirs avant le dîner.|The children finish their homework before dinner.|finir|reg;stem;irr|reg|finissent;finent;finissont;finit||pres_ir|Les enfants|
pres|Je ___ mes études cette année.|I finish my studies this year.|finir|reg;stem;irr|reg|finis;finit;finissons;fins||pres_ir|Je|
pres|Qu’est-ce que tu ___ ?|What are you choosing?|choisir|reg;stem;irr|reg|choisis;choisit;choisissez;choisi||pres_ir|tu|
pres|Nous ___ le bus depuis vingt minutes.|We’ve been waiting for the bus for twenty minutes.|attendre|reg;stem;irr|reg|attendons;attendez;attendent;attendrons||pres_re|Nous|
pres|Il ___ son vélo.|He’s selling his bike.|vendre|reg;stem;irr|reg|vend;vendt;vende;vends||pres_re|Il|
pres|Vous m’___ bien ?|Can you hear me well?|entendre|reg;stem;irr|reg|entendez;entendons;entendent;entendrez||pres_re|Vous|
pres|Elles ne ___ jamais au téléphone.|They never answer the phone.|répondre|reg;stem;irr|reg|répondent;répondont;répond;répondez||pres_re|Elles|A2
pres|Tu ___ du pain ?|Are you buying bread?|acheter|reg;stem;irr|stem|achètes;achetes;achète;achetez||pres_stem|Tu|
pres|Nous ___ du pain tous les jours.|We buy bread every day.|acheter|reg;stem;irr|stem|achetons;achètons;achetez;achètent||pres_stem|Nous|A2
pres|Je m’___ Julie.|My name is Julie.|appeler|reg;stem;irr|stem|appelle;appele;appelles;appelons||pres_stem|Je|
pres|Elle ___ le thé au café.|She prefers tea to coffee.|préférer|reg;stem;irr|stem|préfère;préfére;préférent;préférons||pres_stem|Elle|
pres|Ils ___ un nouvel appartement.|They’re buying a new flat.|acheter|reg;stem;irr|stem|achètent;achetent;achetons;achète||pres_stem|Ils|
pres|Vous ___ quel film ?|Which film do you prefer?|préférer|reg;stem;irr|stem|préférez;préfèrez;préfèrent;préférons||pres_stem|Vous|A2
pres|Nous ___ à midi.|We eat at noon.|manger|reg;stem;irr|stem|mangeons;mangons;mangez;mangent||pres_cg|Nous|
pres|Nous ___ le cours à neuf heures.|We start the lesson at nine.|commencer|reg;stem;irr|stem|commençons;commencons;commençez;commencent||pres_cg|Nous|A2
pres|Nous ___ fatigués.|We are tired.|être|reg;stem;irr|irr|sommes;êtes;sont;étons||pres_irr|Nous|
pres|Vous ___ des enfants ?|Do you have children?|avoir|reg;stem;irr|irr|avez;avons;ont;êtes||pres_irr|Vous|
pres|Ce soir, je ___ au cinéma.|Tonight I’m going to the cinema.|aller|reg;stem;irr|irr|vais;va;vas;alle||pres_irr|je|
pres|Qu’est-ce que vous ___ ce week-end ?|What are you doing this weekend?|faire|reg;stem;irr|irr|faites;faisez;font;faisons||pres_irr|vous|
pres|Ils ___ de Lyon.|They come from Lyon.|venir|reg;stem;irr|irr|viennent;venent;viens;venons||pres_irr|Ils|
pres|Tu ___ le métro ?|Do you take the metro?|prendre|reg;stem;irr|irr|prends;prend;prenez;prennes||pres_irr|Tu|
pres|Elles ___ à Marseille demain.|They’re going to Marseille tomorrow.|aller|reg;stem;irr|irr|vont;allent;vas;va||pres_irr|Elles|
pres|Mes parents ___ beaucoup de sport.|My parents do a lot of sport.|faire|reg;stem;irr|irr|font;faisent;faites;fait||pres_irr|Mes parents|
pres|Tu ___ trop de café !|You drink too much coffee!|boire|reg;stem;irr|irr|bois;boit;buvez;boives||pres_irr|Tu|A2
pres|Qu’est-ce qu’il ___ ?|What is he saying?|dire|reg;stem;irr|irr|dit;dis;disent;dite||pres_irr|il|A2
pres|Vous ___ quelle langue ?|Which language are you learning?|apprendre|reg;stem;irr|irr|apprenez;apprendez;apprennez;apprenons||pres_irr|Vous|A2
pres|Je me ___ à sept heures.|I get up at seven.|lever|reg;stem;irr|stem|lève;leve;lèves;levons||pres_refl|Je me|
pres|Nous nous ___ à la gare.|We meet at the station.|retrouver|reg;stem;irr|reg|retrouvons;retrouvez;retrouvent;retrouve||pres_refl|Nous nous|
pres|Comment tu t’___ ?|What’s your name?|appeler|reg;stem;irr|stem|appelles;appeles;appelle;appelez||pres_refl|tu t’|
pres|Elle se ___ avant le petit-déjeuner.|She showers before breakfast.|doucher|reg;stem;irr|reg|douche;douches;douchent;doucher||pres_refl|Elle se|
pres|Vous vous ___ tard le dimanche ?|Do you get up late on Sundays?|lever|reg;stem;irr|stem|levez;lèvez;levons;lèvent||pres_refl|Vous vous|A2
modal|Tu ___ faire tes devoirs avant de sortir.|You have to do your homework before going out.|you have to|pouvoir;vouloir;devoir;savoir|devoir|dois;peux;veux;sais||modal|avant de sortir|
modal|Je ne ___ pas nager : je n’ai jamais appris.|I can’t swim: I never learned.|a skill you learned|pouvoir;vouloir;devoir;savoir|savoir|sais;peux;dois;veux||modal|jamais appris|
modal|___-vous m’aider, s’il vous plaît ?|Could you help me, please?|a request|pouvoir;vouloir;devoir;savoir|pouvoir|Pouvez;Savez;Devez;Voulez||modal|m’aider|
modal|Les enfants ___ aller au parc.|The children want to go to the park.|a wish|pouvoir;vouloir;devoir;savoir|vouloir|veulent;voulent;peuvent;doivent||modal|aller au parc|
modal|On ne ___ pas fumer ici.|You can’t smoke here.|permission|pouvoir;vouloir;devoir;savoir|pouvoir|peut;sait;doit;veut||modal|fumer ici|
modal|Il ___ conduire, mais il n’a pas de voiture.|He can drive, but he doesn’t have a car.|a skill|pouvoir;vouloir;devoir;savoir|savoir|sait;peut;doit;veut||modal|conduire|A2
modal|Nous ___ partir à six heures pour ne pas rater le train.|We have to leave at six so as not to miss the train.|necessity|pouvoir;vouloir;devoir;savoir|devoir|devons;pouvons;voulons;savons||modal|pour ne pas rater|
modal|Je ___ un café, s’il vous plaît.|I’d like a coffee, please.|polite wish|pouvoir;vouloir;devoir;savoir|vouloir|voudrais;veux;peux;dois||modal|s’il vous plaît|Polite: je voudrais, not je veux.
modal|Il est absent ? Il ___ être malade.|He’s absent? He must be ill.|probability|pouvoir;vouloir;devoir;savoir|devoir|doit;peut;sait;veut||modal|absent|devoir also expresses a likely guess.|B1
modal|Tu ___ où est la gare ?|Do you know where the station is?|a fact|pouvoir;vouloir;devoir;savoir|savoir|sais;connais;peux;dois||modal|où est la gare|
modal|Est-ce que je ___ ouvrir la fenêtre ?|May I open the window?|permission|pouvoir;vouloir;devoir;savoir|pouvoir|peux;sais;dois;veux||modal|ouvrir la fenêtre|
modal|Vous ___ venir avec nous ?|Do you want to come with us?|a wish|pouvoir;vouloir;devoir;savoir|vouloir|voulez;voulons;veulez;pouvons||modal|avec nous|
modal|Ils ne ___ pas venir ce soir, ils travaillent.|They can’t come tonight, they’re working.|pouvoir|pouvoir;vouloir;devoir;savoir|pouvoir|peuvent;pouvent;peuent;peut||modal_form|ils travaillent|
modal|Nous ___ rentrer avant minuit.|We have to be home before midnight.|devoir|pouvoir;vouloir;devoir;savoir|devoir|devons;doivons;devont;doit||modal_form|avant minuit|
modal|Elles ___ parler trois langues.|They can speak three languages.|savoir|pouvoir;vouloir;devoir;savoir|savoir|savent;saivent;sait;savez||modal_form|trois langues|
modal|Tu ___ venir quand tu veux.|You can come whenever you want.|pouvoir|pouvoir;vouloir;devoir;savoir|pouvoir|peux;peut;pouvez;peus||modal_form|quand tu veux|
modal|Mes amis ___ visiter Paris.|My friends want to visit Paris.|vouloir|pouvoir;vouloir;devoir;savoir|vouloir|veulent;voulent;veut;voulons||modal_form|visiter Paris|
pc|Hier, nous ___ au cinéma.|Yesterday we went to the cinema.|aller (nous, m.)|avoir;etre|etre|sommes allés;avons allé;sommes allé;allons||pc_etre|au cinéma|
pc|Marc ___ une pizza.|Marc ate a pizza.|manger|avoir;etre|avoir|a mangé;est mangé;a mangée;mange||pc_avoir|une pizza|
pc|Julie ___ en retard.|Julie arrived late.|arriver|avoir;etre|etre|est arrivée;a arrivé;est arrivé;a arrivée||pc_etre|en retard|
pc|J’___ jusqu’à huit heures.|I worked until eight.|travailler|avoir;etre|avoir|ai travaillé;suis travaillé;ai travaillée;avais travaillé||pc_avoir|jusqu’à huit heures|
pc|Les filles ___ à la maison.|The girls stayed at home.|rester|avoir;etre|etre|sont restées;ont resté;sont resté;ont restées||pc_etre|à la maison|
pc|Tu ___ le journal ?|Did you read the paper?|lire|avoir;etre|avoir|as lu;es lu;as lis;as lue||pc_avoir|le journal|
pc|Mes grands-parents ___ à Nantes.|My grandparents were born in Nantes.|naître|avoir;etre|etre|sont nés;ont né;sont né;ont naît||pc_etre|à Nantes|
pc|Cette nuit, j’___ très bien.|I slept very well last night.|dormir|avoir;etre|avoir|ai dormi;suis dormi;ai dormé;ai dormie||pc_avoir|Cette nuit|
pc|Qu’est-ce qui ___ ?|What happened?|se passer|avoir;etre|etre|s’est passé;a passé;s’a passé;est passé||pc_pron|Qu’est-ce qui|
pc|Elle ___ tôt ce matin.|She got up early this morning.|se lever|avoir;etre|etre|s’est levée;a levé;s’est levé;s’a levée||pc_pron|tôt|
pc|Nous ___ devant le musée.|We met in front of the museum.|se retrouver (nous, m.)|avoir;etre|etre|nous sommes retrouvés;nous avons retrouvés;sommes retrouvés;nous sommes retrouvé||pc_pron|devant le musée|
pc|Ils ___ tard hier soir.|They went to bed late last night.|se coucher|avoir;etre|etre|se sont couchés;ont couché;se sont couché;se ont couchés||pc_pron|tard|
pc|Je ___ la poubelle ce matin.|I took the bin out this morning.|sortir|avoir;etre|avoir|ai sorti;suis sorti;ai sortie;suis sortie||pc_double|la poubelle|With an object, sortir takes avoir.|B1
pc|Samedi soir, nous ___ avec des amis.|On Saturday evening we went out with friends.|sortir (nous, m.)|avoir;etre|etre|sommes sortis;avons sorti;sommes sorti;avons sortis||pc_double|avec des amis|Without an object, sortir takes être.|B1
pc|Elle ___ les valises au troisième étage.|She carried the suitcases up to the third floor.|monter|avoir;etre|avoir|a monté;est montée;a montée;est monté||pc_double|les valises|B1
pc|Nous ___ une semaine à Nice.|We spent a week in Nice.|passer|avoir;etre|avoir|avons passé;sommes passés;avons passés;sommes passé||pc_double|une semaine|B1
pc|Le facteur ___ ce matin.|The postman came by this morning.|passer|avoir;etre|etre|est passé;a passé;est passée;a passée||pc_double|ce matin|Without an object, passer (come by) takes être.|B1
pc|Ils ___ le train de 8 heures.|They took the 8 o’clock train.|prendre|avoir;etre|avoir|ont pris;sont pris;ont prendu;ont prit||pc_avoir|le train|
pc|Mon frère ___ médecin.|My brother became a doctor.|devenir|avoir;etre|etre|est devenu;a devenu;est devenue;sont devenus||pc_etre|médecin|
part|J’ai ___ une lettre à ma grand-mère.|I wrote a letter to my grandmother.|écrire|preg;pirr|pirr|écrit;écrivé;écri;écris||part_irr|une lettre|
part|Qu’est-ce que tu as ___ hier ?|What did you do yesterday?|faire|preg;pirr|pirr|fait;faisé;fais;fai||part_irr|hier|
part|Nous avons ___ le dernier film d’Ozon.|We saw Ozon’s latest film.|voir|preg;pirr|pirr|vu;voyé;vi;voit||part_irr|le dernier film|
part|Elle a ___ le bus.|She took the bus.|prendre|preg;pirr|pirr|pris;prendu;prit;prise||part_irr|le bus|
part|Où est-ce que tu as ___ les clés ?|Where did you put the keys?|mettre|preg;pirr|pirr|mis;metté;mit;mettu||part_irr|les clés|
part|Ils ont ___ que c’était fermé.|They said it was closed.|dire|preg;pirr|pirr|dit;disé;di;dite||part_irr|que c’était fermé|
part|J’ai ___ peur.|I was scared.|avoir|preg;pirr|pirr|eu;avu;avé;eut||part_irr|peur|
part|Vous avez ___ en Italie ?|Have you been to Italy?|être|preg;pirr|pirr|été;êté;étu;est||part_irr|en Italie|
part|Tu as ___ ce livre ?|Have you read this book?|lire|preg;pirr|pirr|lu;lisé;li;lit||part_irr|ce livre|
part|Il a ___ trop de vin.|He drank too much wine.|boire|preg;pirr|pirr|bu;boivé;boit;buvu||part_irr|trop de vin|
part|Qui a ___ la fenêtre ?|Who opened the window?|ouvrir|preg;pirr|pirr|ouvert;ouvri;ouvrit;ouvré||part_irr|la fenêtre|A2
part|Je n’ai pas ___ venir.|I couldn’t come.|pouvoir|preg;pirr|pirr|pu;pouvu;pouvé;peu||part_irr|venir|A2
part|Nous avons ___ partir plus tôt.|We had to leave earlier.|devoir|preg;pirr|pirr|dû;du;devu;doit||part_irr|partir plus tôt|dû has a circumflex (du = of the).|B1
part|Elle a ___ une lettre de sa banque.|She received a letter from her bank.|recevoir|preg;pirr|pirr|reçu;recevu;recevé;reçut||part_irr|une lettre|B1
part|J’ai ___ deux heures.|I waited two hours.|attendre|preg;pirr|preg|attendu;attendi;attendé;attendit||part_reg|deux heures|
part|Vous avez ___ vos devoirs ?|Have you finished your homework?|finir|preg;pirr|preg|fini;finé;finu;finit||part_reg|vos devoirs|
part|Ils ont ___ toute la journée.|They talked all day.|parler|preg;pirr|preg|parlé;parli;parlu;parler||part_reg|toute la journée|
part|Ma sœur est ___ hier.|My sister arrived yesterday.|arriver|nacc;acc|acc|arrivée;arrivé;arrivés;arrivées||part_accord|Ma sœur est|
part|Les enfants sont ___ à huit heures.|The children went out at eight.|sortir|nacc;acc|acc|sortis;sorti;sortie;sorties||part_accord|Les enfants sont|
part|Mes amies sont ___ en vacances.|My (girl)friends have gone on holiday.|partir|nacc;acc|acc|parties;partis;partie;parti||part_accord|Mes amies sont|
part|Elle a ___ une salade.|She ate a salad.|manger|nacc;acc|nacc|mangé;mangée;mangés;mangées||part_accord|Elle a|With avoir, no agreement with the subject.|
part|Anne, tu es ___ à quelle heure ?|Anne, what time did you get here?|arriver|nacc;acc|acc|arrivée;arrivé;arrivés;arrivées||part_accord|Anne, tu es|
part|Nous (Paul et moi) sommes ___ à l’hôtel.|We (Paul and I) stayed at the hotel.|rester|nacc;acc|acc|restés;resté;restées;restée||part_accord|sommes|
part|Mes parents ont ___ une maison.|My parents bought a house.|acheter|nacc;acc|nacc|acheté;achetés;achetée;achetées||part_accord|ont|
imp|Quand j’étais petit, je ___ au foot tous les mercredis.|When I was little I played football every Wednesday.|jouer|imp;pc;pqp|imp|jouais;ai joué;avais joué;joue||imp_habit|tous les mercredis|
imp|Hier, j’___ Paul au supermarché.|Yesterday I saw Paul at the supermarket.|voir|imp;pc;pqp|pc|ai vu;voyais;avais vu;vois||pc_event|Hier|
imp|Il ___ très beau ce jour-là.|The weather was lovely that day.|faire|imp;pc;pqp|imp|faisait;a fait;avait fait;fait||imp_desc|beau|
imp|Le dimanche, nous ___ chez ma grand-mère.|On Sundays we used to go to my grandmother’s.|aller|imp;pc;pqp|imp|allions;sommes allés;étions allés;allons||imp_habit|Le dimanche|
imp|En 2015, elle ___ à Montréal.|In 2015 she moved to Montreal.|déménager|imp;pc;pqp|pc|a déménagé;déménageait;avait déménagé;déménage||pc_event|En 2015|
imp|Je ___ quand le téléphone a sonné.|I was sleeping when the phone rang.|dormir|imp;pc;pqp|imp|dormais;ai dormi;avais dormi;dors||imp_bg|quand le téléphone a sonné|
imp|Nous regardions la télé quand Paul ___.|We were watching TV when Paul arrived.|arriver|imp;pc;pqp|pc|est arrivé;arrivait;était arrivé;arrive||pc_interrupt|Nous regardions la télé quand|
imp|Elle ___ vingt ans quand elle a eu son premier enfant.|She was twenty when she had her first child.|avoir|imp;pc;pqp|imp|avait;a eu;avait eu;a||imp_desc|vingt ans|
imp|Soudain, quelqu’un ___ à la porte.|Suddenly someone knocked at the door.|frapper|imp;pc;pqp|pc|a frappé;frappait;avait frappé;frappe||pc_interrupt|Soudain|
imp|J’___ fatigué, alors je suis resté à la maison.|I was tired, so I stayed at home.|être|imp;pc;pqp|imp|étais;ai été;avais été;suis||imp_desc|fatigué|
imp|Pendant que je ___, mon frère faisait la vaisselle.|While I was cooking, my brother was doing the washing-up.|cuisiner|imp;pc;pqp|imp|cuisinais;ai cuisiné;avais cuisiné;cuisine||imp_bg|Pendant que|
imp|Ils ___ trois fois à Rome.|They have been to Rome three times.|aller|imp;pc;pqp|pc|sont allés;allaient;étaient allés;vont||pc_event|trois fois|
imp|D’habitude, je ___ à sept heures, mais ce jour-là je me suis levé à neuf heures.|Usually I got up at seven, but that day I got up at nine.|se lever|imp;pc;pqp|imp|me levais;me suis levé;m’étais levé;me lève||imp_habit|D’habitude|
imp|Quand je suis arrivé, le film ___.|When I arrived, the film had already started.|commencer|imp;pc;pqp|pqp|avait déjà commencé;a déjà commencé;commençait déjà;est déjà commencé||pqp|Quand je suis arrivé|
imp|Il n’avait pas faim parce qu’il ___ avant.|He wasn’t hungry because he had eaten before.|manger|imp;pc;pqp|pqp|avait mangé;a mangé;mangeait;était mangé||pqp|avant|
imp|Elle m’a dit qu’elle ___ son passeport.|She told me she had lost her passport.|perdre|imp;pc;pqp|pqp|avait perdu;a perdu;perdait;était perdue||pqp|m’a dit|B2
imp|Quand nous sommes arrivés à la gare, le train ___.|When we got to the station, the train had left.|partir|imp;pc;pqp|pqp|était parti;avait parti;est parti;partait||pqp|Quand nous sommes arrivés|B1
imp|Il ___ et les rues étaient vides.|It was raining and the streets were empty.|pleuvoir|imp;pc;pqp|imp|pleuvait;a plu;avait plu;pleut||imp_desc|les rues étaient vides|
imp|Hier soir, nous ___ un très bon film.|Last night we watched a very good film.|regarder|imp;pc;pqp|pc|avons regardé;regardions;avions regardé;regardons||pc_event|Hier soir|
fut|Ce soir, je ___ un film.|Tonight I’m going to watch a film.|regarder (futur proche)|proche;simple;present|proche|vais regarder;vais regardé;va regarder;regarderai||fut_proche|Ce soir|
fut|Attention, tu ___ tomber !|Careful, you’re going to fall!|tomber (futur proche)|proche;simple;present|proche|vas tomber;va tomber;vas tombé;tomberas||fut_proche|Attention|
fut|Nous ___ manger au restaurant samedi.|We’re going to eat at a restaurant on Saturday.|manger (futur proche)|proche;simple;present|proche|allons manger;allons mangé;vont manger;mangerons||fut_proche|samedi|
fut|Ils ___ se marier en juin.|They’re going to get married in June.|se marier (futur proche)|proche;simple;present|proche|vont;allent;va;iront||fut_proche|en juin|
fut|Je t’___ demain.|I’ll call you tomorrow.|appeler|proche;simple;present|simple|appellerai;appelerai;appelai;appellerais||fut_simple|demain|
fut|Vous ___ vos résultats la semaine prochaine.|You’ll get your results next week.|recevoir|proche;simple;present|simple|recevrez;receverez;reçevrez;recevriez||fut_simple|la semaine prochaine|B1
fut|Elle ___ le train de 10 heures.|She’ll take the 10 o’clock train.|prendre|proche;simple;present|simple|prendra;prenera;prendera;prendrait||fut_simple|de 10 heures|
fut|Nous ___ à Paris en mai.|We’ll be in Paris in May.|être|proche;simple;present|simple|serons;êterons;serions;étions||fut_irr|en mai|
fut|Tu ___ le temps demain ?|Will you have time tomorrow?|avoir|proche;simple;present|simple|auras;avras;aurais;as||fut_irr|demain|
fut|L’année prochaine, j’___ en Australie.|Next year I’ll go to Australia.|aller|proche;simple;present|simple|irai;allerai;vais;irais||fut_irr|L’année prochaine|
fut|Qu’est-ce que vous ___ après vos études ?|What will you do after your studies?|faire|proche;simple;present|simple|ferez;fairez;faisez;feriez||fut_irr|après vos études|
fut|Ils ___ nous voir dimanche.|They’ll come and see us on Sunday.|venir|proche;simple;present|simple|viendront;veniront;venront;viendraient||fut_irr|dimanche|B1
fut|Il ___ beau demain.|It will be nice tomorrow.|faire|proche;simple;present|simple|fera;faira;faisera;ferait||fut_irr|demain|
fut|Je ne ___ pas venir.|I won’t be able to come.|pouvoir|proche;simple;present|simple|pourrai;pouvrai;pourais;peux||fut_irr|venir|B1
fut|Quand tu ___ à Lyon, appelle-moi.|When you get to Lyon, call me.|arriver|proche;simple;present|simple|arriveras;arrives;arriverais;es arrivé||fut_quand|Quand|After quand, French uses the future.|B1
fut|Quand je ___ grand, je serai pilote.|When I’m grown up I’ll be a pilot.|être|proche;simple;present|simple|serai;suis;serais;étais||fut_quand|Quand|B1
fut|Si tu ___ demain, on ira au marché.|If you come tomorrow, we’ll go to the market.|venir|proche;simple;present|present|viens;viendras;viendrais;venais||fut_quand|Si|After si (if): present, not future.|B1
fut|Dès qu’il ___ son diplôme, il cherchera du travail.|As soon as he gets his degree, he’ll look for work.|avoir|proche;simple;present|simple|aura;a;aurait;avait||fut_quand|Dès qu’|B1
fut|Je te ___ dès que j’aurai des nouvelles.|I’ll write to you as soon as I have news.|écrire|proche;simple;present|simple|écrirai;écrierai;écrivrai;écris||fut_simple|dès que|B1
`
});
