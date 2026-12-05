/* Subjuntivo: present subjunctive forms; after wishes, feelings and doubt; after cuando, para que and other
   linking words; in relative clauses. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-subj', step1: 'Which mood?', step1Short: 'Mood', scoreLabel: 'Moods right',
  kinds: ['subj', 'ind', 'inf'],
  topics: {
    sforms: 'Formas del subjuntivo · hable, coma, tenga, sea',
    deseo: 'Deseos y consejos · quiero que vengas, ojalá',
    emoc: 'Sentimientos · me alegra que estés aquí',
    duda: 'Duda y opinión · creo que es, no creo que sea',
    tiempo: 'Cuando, para que, antes de que',
    rel: 'Relativos · busco un piso que tenga terraza'
  },
  levels: { sforms: 'B1', deseo: 'B1', emoc: 'B1', duda: 'B1', tiempo: 'B1', rel: 'B2' },
  subs: {
    sforms: [['reg', 'hable, coma, viva', 'sf_reg'], ['yo', 'tenga, haga, pida, pueda', 'sf_yo'], ['irr', 'sea, vaya, esté, haya, sepa, dé', 'sf_irr']],
    deseo: [['que', 'quiero que + subjunctive', 'des_que des_inf'], ['ojala', 'ojalá, que + subjunctive', 'des_ojala']],
    duda: [['creo', 'creo que / no creo que', 'dud_creo dud_nocreo'], ['quiza', 'dudo, es posible, quizás', 'dud_dudo']],
    tiempo: [['cuando', 'cuando + future or habit', 'tie_cuando tie_cuando_ind'], ['para', 'para que, antes de que, sin que', 'tie_para tie_antes']]
  },
  opts: {
    subj: { name: 'subjuntivo · subjunctive', use: 'after verbs of wishing, advice and feeling with a new subject (quiero que vengas), after doubt and denial, after ojalá, para que, antes de que, and after cuando for the future' },
    ind: { name: 'indicativo · indicative', use: 'for facts and what the speaker believes: creo que, pienso que, es verdad que, sé que; cuando for habits and the past' },
    inf: { name: 'infinitivo · infinitive', use: 'when there is no new subject: quiero ir (I want to go myself), para aprender, antes de salir' }
  },
  rules: {
    sf_reg: ['Present subjunctive: regular verbs', 'The vowels swap: -ar verbs take -e (hable, hables, hable, hablemos, habléis, hablen), -er and -ir verbs take -a (coma, comas, coma; viva, vivamos).', 'Espero que hables con él.'],
    sf_yo: ['Present subjunctive: from the yo form', 'The stem comes from the present yo form: tengo → tenga, hago → haga, pongo → ponga, digo → diga, conozco → conozca, salgo → salga. Stem changes follow the present: pueda, quiera, pida (but podamos, queramos, pidamos).', 'No creo que tenga tiempo.'],
    sf_irr: ['Present subjunctive: six irregular verbs', 'ser → sea, ir → vaya, estar → esté, haber → haya, saber → sepa, dar → dé. Spelling: buscar → busque, llegar → llegue, empezar → empiece.', 'Ojalá haya sitio en el restaurante.'],
    des_que: ['Wishes and advice + que + subjunctive', 'When one person wants, asks, advises or needs another to do something, use que + subjunctive: quiero que vengas, te pido que me ayudes, es importante que llegues pronto, te recomiendo que vayas.', 'Mis padres quieren que estudie medicina.'],
    des_inf: ['Same subject: infinitive', 'If the person who wants and the person who does are the same, use the infinitive: quiero ir (not quiero que vaya), necesito descansar, prefiero quedarme.', 'Quiero aprender a bailar salsa.'],
    des_ojala: ['ojalá and que for wishes', 'ojalá (I hope, if only) always takes the subjunctive: ojalá llueva. A wish can also start with que: ¡Que tengas buen viaje! ¡Que te mejores!', '¡Que tengas un buen día!'],
    emo: ['Feelings + que + subjunctive', 'After expressions of feeling with a new subject, use the subjunctive: me alegra que, me encanta que, siento que, me molesta que, es una pena que, tengo miedo de que.', 'Me alegra que estés aquí.'],
    emo_inf: ['Feelings, same subject: infinitive', 'With the same subject, use the infinitive: me alegra verte (I am glad that I see you), siento llegar tarde.', 'Siento llegar tarde.'],
    dud_creo: ['creo que, pienso que: indicative', 'Positive opinions and facts take the indicative: creo que tienes razón, pienso que es caro, es verdad que, está claro que, sé que.', 'Creo que va a llover.'],
    dud_nocreo: ['no creo que, no pienso que: subjunctive', 'A negative opinion takes the subjunctive: no creo que tengas razón, no pienso que sea caro, no es verdad que, no está claro que.', 'No creo que venga.'],
    dud_dudo: ['Doubt and possibility', 'dudo que, es posible que, es probable que, puede que take the subjunctive: dudo que lo sepa, es posible que llueva. quizás and tal vez usually take it too: quizás venga.', 'Es posible que lleguemos tarde.'],
    tie_cuando: ['cuando for the future: subjunctive', 'cuando, en cuanto, hasta que, mientras talking about the future take the subjunctive: cuando tenga dinero, me compraré un coche; te espero hasta que vuelvas. English uses the present.', 'Cuando llegues, llámame.'],
    tie_cuando_ind: ['cuando for habits and the past: indicative', 'For habits and past events, cuando takes the indicative: cuando llego a casa, me ducho; cuando era niño, vivía en Lima. Questions with ¿cuándo? also take it.', 'Cuando tengo tiempo, leo.'],
    tie_para: ['para que, sin que: subjunctive', 'para que (so that), sin que (without), a no ser que and con tal de que always take the subjunctive: te lo explico para que lo entiendas. With the same subject: para + infinitive.', 'Te lo repito para que no lo olvides.'],
    tie_antes: ['antes de que: subjunctive', 'antes de que always takes the subjunctive: sal antes de que llueva. With the same subject use antes de + infinitive: lávate las manos antes de comer.', 'Vámonos antes de que empiece a llover.'],
    rel_unk: ['Unknown or non-existent: subjunctive', 'If the thing described is unknown or may not exist, the relative clause takes the subjunctive: busco un piso que tenga terraza, ¿hay alguien que hable chino?, no hay nadie que lo sepa.', 'Busco a alguien que sepa alemán.'],
    rel_known: ['Known and real: indicative', 'If the thing exists and is known, use the indicative: vivo en un piso que tiene terraza, conozco a alguien que habla chino.', 'Tengo un amigo que vive en Bogotá.']
  },
  data: `
sforms|Espero que ___ bien el examen.|I hope you do well in the exam.|salir (a ti)|subj;ind;inf|subj|te salga;te sale;te salgas;salirte||sf_yo|Espero que|
sforms|Es importante que ___ mucha agua.|It’s important that you drink a lot of water.|beber (tú)|subj;ind;inf|subj|bebas;bebes;bebe;beber||sf_reg|Es importante que|
sforms|Quiero que ___ con tu hermano.|I want you to talk to your brother.|hablar (tú)|subj;ind;inf|subj|hables;hablas;habla;hablar||sf_reg|Quiero que|
sforms|Ojalá ___ buen tiempo mañana.|I hope the weather is good tomorrow.|hacer|subj;ind;inf|subj|haga;hace;hará;haca||sf_yo|Ojalá|
sforms|No creo que ___ tiempo para todo.|I don’t think we’ll have time for everything.|tener (nosotros)|subj;ind;inf|subj|tengamos;tenemos;tenamos;tengemos||sf_yo|No creo que|
sforms|Es posible que ___ un poco tarde.|I may be a bit late.|llegar (yo)|subj;ind;inf|subj|llegue;llego;llega;llege||sf_irr|Es posible que|Spelling: llegar → llegue, buscar → busque, empezar → empiece.
sforms|Te pido que ___ sincero conmigo.|I’m asking you to be honest with me.|ser (tú)|subj;ind;inf|subj|seas;eres;estés;sees||sf_irr|Te pido que|
sforms|Ojalá ___ sitio en el tren.|I hope there are seats on the train.|haber|subj;ind;inf|subj|haya;hay;habrá;haiga||sf_irr|Ojalá|
sforms|No quiero que ___ solo a casa.|I don’t want you to go home alone.|ir (tú)|subj;ind;inf|subj|vayas;vas;vayes;vayáis||sf_irr|No quiero que|
sforms|Me alegra que ___ mejor.|I’m glad you’re feeling better.|estar (tú)|subj;ind;inf|subj|estés;estás;estes;seas||sf_irr|Me alegra que|
sforms|Dudo que ___ la respuesta.|I doubt he knows the answer.|saber|subj;ind;inf|subj|sepa;sabe;saba;sepe||sf_irr|Dudo que|
sforms|Es mejor que nos ___ pronto.|It’s better if we leave early.|ir (nosotros)|subj;ind;inf|subj|vayamos;vamos;vayemos;iremos||sf_irr|Es mejor que|
sforms|Espero que ___ venir a mi fiesta.|I hope you can come to my party.|poder (vosotros)|subj;ind;inf|subj|podáis;podéis;puedáis;podías||sf_yo|Espero que|Stem changes don’t affect nosotros and vosotros: podamos, podáis.
sforms|Mi madre quiere que le ___ un café.|My mother wants me to order her a coffee.|pedir (yo)|subj;ind;inf|subj|pida;pido;peda;pide||sf_yo|quiere que|
sforms|Te doy mi número para que me ___.|I’m giving you my number so that you can call me.|llamar (tú)|subj;ind;inf|subj|llames;llamas;llamarás;llamar||sf_reg|para que|
deseo|Quiero que ___ a mi fiesta.|I want you to come to my party.|venir (tú)|subj;ind;inf|subj|vengas;vienes;venir;venías||des_que|Quiero que|
deseo|Quiero ___ a tu fiesta.|I want to go to your party.|ir (yo)|subj;ind;inf|inf|ir;que vaya;vaya;voy||des_inf|Quiero|Same subject (I want, I go): infinitive.
deseo|Mis padres prefieren que ___ en casa.|My parents prefer me to stay at home.|quedarse (yo)|subj;ind;inf|subj|me quede;me quedo;quedarme;me quedaré||des_que|prefieren que|
deseo|Te recomiendo que ___ el museo del Prado.|I recommend you visit the Prado Museum.|visitar (tú)|subj;ind;inf|subj|visites;visitas;visitar;visitarás||des_que|Te recomiendo que|
deseo|Ojalá ___ pronto las vacaciones.|I wish the holidays would come soon.|llegar|subj;ind;inf|subj|lleguen;llegan;llegarán;llegen||des_ojala|Ojalá|
deseo|¡Que ___ buen viaje!|Have a good trip!|tener (tú)|subj;ind;inf|subj|tengas;tienes;tener;tendrás||des_ojala|Que|
deseo|Es necesario que todos ___ la reunión.|Everyone needs to attend the meeting.|asistir a|subj;ind;inf|subj|asistan a;asisten a;asistir a;asistirán a||des_que|Es necesario que|
deseo|Necesito ___ un poco.|I need to rest a bit.|descansar|subj;ind;inf|inf|descansar;que descanse;descanse;descanso||des_inf|Necesito|
deseo|El médico me ha dicho que ___ de fumar.|The doctor has told me to stop smoking.|dejar (yo)|subj;ind;inf|subj|deje;dejo;dejar;dejaré||des_que|me ha dicho que|decir que + subjunctive gives an order; decir que + indicative passes on information.|B2
deseo|¡Que te ___ pronto!|Get well soon!|mejorar|subj;ind;inf|subj|mejores;mejoras;mejorar;mejorarás||des_ojala|Que te|
deseo|Os pido que no ___ ruido.|I’m asking you not to make any noise.|hacer (vosotros)|subj;ind;inf|subj|hagáis;hacéis;hacer;hagás||des_que|Os pido que|
deseo|Prefiero ___ en casa esta noche.|I’d rather stay at home tonight.|quedarse|subj;ind;inf|inf|quedarme;que me quede;me quede;me quedo||des_inf|Prefiero|
emoc|Me alegra que ___ aquí.|I’m glad you’re here.|estar (vosotros)|subj;ind;inf|subj|estéis;estáis;estar;estaréis||emo|Me alegra que|
emoc|Siento que no ___ venir a la boda.|I’m sorry you can’t come to the wedding.|poder (tú)|subj;ind;inf|subj|puedas;puedes;podrás;poder||emo|Siento que|
emoc|Me molesta que la gente ___ en el cine.|It annoys me when people talk in the cinema.|hablar|subj;ind;inf|subj|hable;habla;hablar;hablará||emo|Me molesta que|
emoc|Es una pena que no ___ más tiempo.|It’s a shame we don’t have more time.|tener (nosotros)|subj;ind;inf|subj|tengamos;tenemos;tener;tendremos||emo|Es una pena que|
emoc|Siento ___ tarde.|I’m sorry I’m late.|llegar|subj;ind;inf|inf|llegar;que llegue;llegue;llego||emo_inf|Siento|Same subject: infinitive.
emoc|Me encanta que mis hijos ___ música.|I love that my children play music.|tocar|subj;ind;inf|subj|toquen;tocan;tocar;tocarán||emo|Me encanta que|
emoc|Tengo miedo de que el perro se ___.|I’m afraid the dog will get lost.|perder|subj;ind;inf|subj|pierda;pierde;perda;perderá||emo|Tengo miedo de que|
emoc|Me alegra ___.|I’m glad to see you.|verte|subj;ind;inf|inf|verte;que te vea;te veo;que te veo||emo_inf|Me alegra|
emoc|Nos sorprende que no ___ nada.|We’re surprised he hasn’t said anything.|decir (perfecto)|subj;ind;inf|subj|haya dicho;ha dicho;habrá dicho;haya decido||emo|Nos sorprende que|The perfect subjunctive: haya + participle.|B2
emoc|Les preocupa que su hija ___ sola.|They’re worried that their daughter lives alone.|vivir|subj;ind;inf|subj|viva;vive;vivir;vivirá||emo|Les preocupa que|
duda|Creo que ___ razón.|I think you’re right.|tener (tú)|subj;ind;inf|ind|tienes;tengas;tener;tenías||dud_creo|Creo que|
duda|No creo que ___ razón.|I don’t think you’re right.|tener (tú)|subj;ind;inf|subj|tengas;tienes;tener;tendrás||dud_nocreo|No creo que|
duda|Pienso que el hotel ___ demasiado caro.|I think the hotel is too expensive.|ser|subj;ind;inf|ind|es;sea;ser;fuera||dud_creo|Pienso que|
duda|No pienso que ___ tan difícil.|I don’t think it’s that difficult.|ser|subj;ind;inf|subj|sea;es;será;ser||dud_nocreo|No pienso que|
duda|Dudo que ___ a tiempo.|I doubt we’ll arrive on time.|llegar (nosotros)|subj;ind;inf|subj|lleguemos;llegamos;llegaremos;llegemos||dud_dudo|Dudo que|
duda|Es verdad que España ___ muchas playas.|It’s true that Spain has a lot of beaches.|tener|subj;ind;inf|ind|tiene;tenga;tener;tendría||dud_creo|Es verdad que|
duda|No es verdad que los españoles ___ siesta todos los días.|It’s not true that Spaniards have a siesta every day.|dormir|subj;ind;inf|subj|duerman;duermen;dormir;durman||dud_nocreo|No es verdad que|
duda|Es probable que mañana ___.|It’ll probably rain tomorrow.|llover|subj;ind;inf|subj|llueva;llueve;lloverá;llova||dud_dudo|Es probable que|
duda|Sé que ___ muy ocupada.|I know you’re very busy.|estar (tú)|subj;ind;inf|ind|estás;estés;estar;eres||dud_creo|Sé que|
duda|Quizás ___ con nosotros el sábado.|Maybe she’ll come with us on Saturday.|venir|subj;ind;inf|subj|venga;viene;venir;venía||dud_dudo|Quizás|After quizás and tal vez, the indicative is possible too when you are fairly sure.
duda|Está claro que ___ que hablar con él.|It’s clear that we have to talk to him.|tener (nosotros)|subj;ind;inf|ind|tenemos;tengamos;tener;tuviéramos||dud_creo|Está claro que|B2
duda|No está claro que el proyecto ___ adelante.|It isn’t clear that the project will go ahead.|salir|subj;ind;inf|subj|salga;sale;saldrá;salir||dud_nocreo|No está claro que|B2
duda|Puede que ___ tarde, no me esperes.|I might be late, don’t wait for me.|volver (yo)|subj;ind;inf|subj|vuelva;vuelvo;volveré;volver||dud_dudo|Puede que|
tiempo|Cuando ___ a casa, llámame.|When you get home, call me.|llegar (tú)|subj;ind;inf|subj|llegues;llegas;llegarás;llegar||tie_cuando|Cuando|
tiempo|Cuando ___ a casa, siempre me ducho.|When I get home, I always have a shower.|llegar (yo)|subj;ind;inf|ind|llego;llegue;llegaré;llegar||tie_cuando_ind|siempre|A habit: indicative.
tiempo|Cuando ___ mayor, quiero ser piloto.|When I grow up, I want to be a pilot.|ser (yo)|subj;ind;inf|subj|sea;soy;seré;fui||tie_cuando|Cuando|
tiempo|Te lo explico para que lo ___.|I’ll explain it so that you understand.|entender (tú)|subj;ind;inf|subj|entiendas;entiendes;entender;entenderás||tie_para|para que|
tiempo|Estudio español para ___ con mis suegros.|I’m studying Spanish to talk to my in-laws.|hablar|subj;ind;inf|inf|hablar;que hable;hable;hablo||tie_para|para|Same subject: para + infinitive.
tiempo|Vámonos antes de que ___ a llover.|Let’s go before it starts to rain.|empezar|subj;ind;inf|subj|empiece;empieza;empezará;empece||tie_antes|antes de que|
tiempo|Lávate las manos antes de ___.|Wash your hands before eating.|comer|subj;ind;inf|inf|comer;que comas;comas;comes||tie_antes|antes de|
tiempo|En cuanto ___ el informe, te lo mando.|As soon as I finish the report, I’ll send it to you.|terminar (yo)|subj;ind;inf|subj|termine;termino;terminaré;terminar||tie_cuando|En cuanto|
tiempo|Esperaré hasta que ___.|I’ll wait until you come back.|volver (tú)|subj;ind;inf|subj|vuelvas;vuelves;volverás;volver||tie_cuando|hasta que|
tiempo|Salió de casa sin que nadie lo ___.|He left the house without anyone seeing him.|ver|subj;ind;inf|subj|viera;vio;veía;ve||tie_para|sin que|In the past, the imperfect subjunctive: sin que nadie lo viera.|B2
tiempo|Cuando ___ niña, vivía en Lima.|When I was a girl, I lived in Lima.|ser (yo)|subj;ind;inf|ind|era;sea;fuera;soy||tie_cuando_ind|vivía en Lima|
tiempo|Mientras ___ en esta casa, harás lo que yo diga.|As long as you live in this house, you’ll do as I say.|vivir (tú)|subj;ind;inf|subj|vivas;vives;vivirás;vivir||tie_cuando|Mientras|B2
rel|Busco un piso que ___ terraza.|I’m looking for a flat that has a terrace.|tener|subj;ind;inf|subj|tenga;tiene;tendrá;tener||rel_unk|Busco un piso|
rel|Vivo en un piso que ___ terraza.|I live in a flat that has a terrace.|tener|subj;ind;inf|ind|tiene;tenga;tener;tendría||rel_known|Vivo en un piso|
rel|¿Hay alguien aquí que ___ japonés?|Is there anyone here who speaks Japanese?|hablar|subj;ind;inf|subj|hable;habla;hablará;hablar||rel_unk|Hay alguien|
rel|Tengo una amiga que ___ japonés.|I have a friend who speaks Japanese.|hablar|subj;ind;inf|ind|habla;hable;hablar;hablará||rel_known|Tengo una amiga|
rel|No hay nadie que ___ la respuesta.|There’s nobody who knows the answer.|saber|subj;ind;inf|subj|sepa;sabe;saber;sabrá||rel_unk|No hay nadie|
rel|Necesitamos un empleado que ___ conducir.|We need an employee who can drive.|saber|subj;ind;inf|subj|sepa;sabe;saber;sabía||rel_unk|Necesitamos un empleado|
rel|Haz lo que ___.|Do whatever you want.|querer (tú)|subj;ind;inf|subj|quieras;quieres;querrás;querer||rel_unk|Haz lo que|Whatever (not known yet): subjunctive.
rel|El chico que ___ conmigo es de Bilbao.|The guy who works with me is from Bilbao.|trabajar|subj;ind;inf|ind|trabaja;trabaje;trabajar;trabajará||rel_known|El chico que|
rel|Quiero un coche que no ___ mucha gasolina.|I want a car that doesn’t use much petrol.|gastar|subj;ind;inf|subj|gaste;gasta;gastará;gastar||rel_unk|Quiero un coche|
rel|Los que ___ tarde no podrán entrar.|Those who arrive late won’t be allowed in.|llegar|subj;ind;inf|subj|lleguen;llegan;llegarán;llegar||rel_unk|no podrán entrar|C1
`
});
