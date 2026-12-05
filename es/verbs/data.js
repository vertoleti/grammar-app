/* Verbos y tiempos: present tense (regular, stem-changing, irregular), reflexive verbs, the pretérito perfecto,
   the future and the imperative. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-verbs', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right',
  kinds: [],
  topics: {
    pres: 'Presente regular · Regular present tense',
    stem: 'Cambio de raíz · Stem-changing verbs',
    irr: 'Verbos irregulares · Irregular verbs',
    refl: 'Verbos reflexivos · Reflexive verbs',
    perf: 'Pretérito perfecto · Present perfect',
    fut: 'Futuro · Future',
    imper: 'Imperativo · Imperative'
  },
  levels: { pres: 'A1', stem: 'A1', irr: 'A1', refl: 'A1', perf: 'A2', fut: 'A2', imper: 'B1' },
  subs: {
    pres: [['ar', '-ar verbs: hablo, hablas', 'pres_ar'], ['erir', '-er and -ir verbs: como, vivo', 'pres_er pres_ir']],
    stem: [['ie', 'e → ie: quiero, empiezo', 'stem_ie'], ['ue', 'o → ue: puedo, duermo; jugar', 'stem_ue stem_u'], ['i', 'e → i: pido, repito', 'stem_i']],
    irr: [['go', 'yo -go, -zco: tengo, hago, conozco', 'irr_go irr_zco'], ['full', 'ser, ir, estar, dar, saber, ver', 'irr_full']],
    perf: [['reg', 'he hablado, has comido', 'perf_reg'], ['irr', 'hecho, dicho, visto, escrito …', 'perf_irr']],
    fut: [['ira', 'voy a + infinitive', 'fut_ira'], ['simple', 'hablaré, comeré', 'fut_reg'], ['irr', 'tendré, haré, podré …', 'fut_irr']],
    imper: [['tu', 'tú: habla, come, ven', 'imp_tu imp_tu_irr'], ['neg', 'No hables, no vengas', 'imp_neg'], ['ud', 'usted: hable, venga', 'imp_ud']]
  },
  opts: {
    reg: { name: 'Regular · Regular', use: '-ar: -o, -as, -a, -amos, -áis, -an (hablar). -er: -o, -es, -e, -emos, -éis, -en (comer). -ir: -o, -es, -e, -imos, -ís, -en (vivir)' },
    stem: { name: 'Cambio de raíz · Stem change', use: 'the stressed stem vowel changes in yo, tú, él and ellos, but not in nosotros and vosotros: e → ie (quiero), o → ue (puedo), e → i (pido), u → ue (juego)' },
    irr: { name: 'Irregular · Irregular', use: 'ser, ir, estar, dar, saber, ver, and the yo forms in -go and -zco (tengo, hago, pongo, salgo, conozco) must be learnt' },
    preg: { name: 'participio regular · regular participle', use: '-ar → -ado (hablado), -er and -ir → -ido (comido, vivido), after haber: he, has, ha, hemos, habéis, han' },
    pirr: { name: 'participio irregular · irregular participle', use: 'hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto, descubierto, resuelto, frito' },
    ira: { name: 'ir a + infinitivo · going to', use: 'ir in the present + a + infinitive: voy a comer. Plans and what is about to happen; very common in speech' },
    fsimple: { name: 'futuro simple · future', use: 'the whole infinitive + -é, -ás, -á, -emos, -éis, -án: hablaré, comerás, vivirá' },
    firr: { name: 'futuro irregular · irregular future', use: 'a changed stem with the same endings: tendr-, pondr-, saldr-, vendr-, podr-, sabr-, habr-, querr-, har-, dir-, cabr-' },
    tu: { name: 'tú afirmativo · tú, positive', use: 'the él form of the present: habla, come, escribe. Eight are irregular: ven, ten, pon, sal, haz, di, ve, sé' },
    tuneg: { name: 'tú negativo · tú, negative', use: 'no + the present subjunctive: no hables, no comas, no vengas, no hagas' },
    ud: { name: 'usted · usted, ustedes', use: 'the present subjunctive, positive or negative: hable, coma, venga; hablen, coman, vengan' }
  },
  rules: {
    pres_ar: ['Regular -ar verbs', 'Most Spanish verbs end in -ar and take -o, -as, -a, -amos, -áis, -an: hablo, hablas, habla, hablamos, habláis, hablan. The subject pronoun is usually left out, because the ending shows the person.', 'Trabajamos en una oficina.'],
    pres_er: ['Regular -er verbs', '-er verbs take -o, -es, -e, -emos, -éis, -en: como, comes, come, comemos, coméis, comen.', 'Mis hijos leen mucho.'],
    pres_ir: ['Regular -ir verbs', '-ir verbs are like -er verbs except in nosotros and vosotros: vivo, vives, vive, vivimos, vivís, viven.', 'Vivimos en Sevilla.'],
    stem_ie: ['Stem change e → ie', 'In the stressed syllable, e becomes ie: querer → quiero, pensar → pienso, empezar → empiezo, preferir → prefiero, cerrar → cierra, entender → entiendo. Nosotros and vosotros keep e: queremos, pensáis.', 'La película empieza a las nueve.'],
    stem_ue: ['Stem change o → ue', 'o becomes ue when stressed: poder → puedo, dormir → duermo, volver → vuelvo, contar → cuento, encontrar → encuentro, costar → cuesta. Nosotros and vosotros keep o: podemos, dormís.', '¿Cuánto cuesta este libro?'],
    stem_u: ['jugar: u → ue', 'jugar is the only verb with u → ue: juego, juegas, juega, jugamos, jugáis, juegan.', 'Los niños juegan en el parque.'],
    stem_i: ['Stem change e → i', 'Some -ir verbs change e to i: pedir → pido, repetir → repito, servir → sirvo, seguir → sigo, vestirse → me visto, decir → digo. Nosotros and vosotros keep e: pedimos.', 'Siempre pido la sopa.'],
    irr_go: ['yo forms in -go', 'Some verbs add -g- in the yo form only: tener → tengo, hacer → hago, poner → pongo, salir → salgo, traer → traigo, venir → vengo, decir → digo, oír → oigo. tener and venir also change e → ie in the other forms: tienes, viene.', 'Salgo de casa a las ocho.'],
    irr_zco: ['yo forms in -zco', 'Verbs ending in -cer and -cir after a vowel add z in the yo form: conocer → conozco, conducir → conduzco, traducir → traduzco, ofrecer → ofrezco, parecer → parezco.', 'No conozco a tu hermano.'],
    irr_full: ['Very irregular verbs', 'ser: soy, eres, es, somos, sois, son. ir: voy, vas, va, vamos, vais, van. estar: estoy, estás, está, estamos, estáis, están. dar: doy, das, da. saber: sé, sabes, sabe. ver: veo, ves, ve.', 'Vamos al cine esta noche.'],
    refl: ['Reflexive verbs', 'The pronoun matches the subject: me, te, se, nos, os, se, and goes before the verb: me levanto, te duchas, se llama, nos acostamos. With an infinitive it can be attached: voy a ducharme.', 'Me levanto a las siete.'],
    perf_reg: ['Pretérito perfecto: regular', 'haber in the present (he, has, ha, hemos, habéis, han) + participle in -ado or -ido: he hablado, has comido, hemos vivido. Used for things that happened today, this week, this year, ever or never, or just now.', 'Esta mañana he desayunado tarde.'],
    perf_irr: ['Irregular participles', 'Learn them: hacer → hecho, decir → dicho, ver → visto, escribir → escrito, poner → puesto, volver → vuelto, abrir → abierto, romper → roto, morir → muerto, descubrir → descubierto, resolver → resuelto.', '¿Has visto mis llaves?'],
    fut_ira: ['ir a + infinitive', 'For plans and things that are about to happen, use ir in the present + a + infinitive: voy a llamar, vamos a comer. It is the most common future in speech.', 'Esta tarde voy a estudiar.'],
    fut_reg: ['Future: regular forms', 'Add -é, -ás, -á, -emos, -éis, -án to the whole infinitive: hablaré, comerás, vivirá, iremos, seréis, estarán. The endings are the same for -ar, -er and -ir.', 'Mañana lloverá en el norte.'],
    fut_irr: ['Future: irregular stems', 'tener → tendr-, poner → pondr-, salir → saldr-, venir → vendr-, poder → podr-, saber → sabr-, haber → habr-, querer → querr-, hacer → har-, decir → dir-. The endings never change: tendré, haremos, dirán.', 'El año que viene tendré más tiempo.'],
    imp_tu: ['Imperative with tú', 'The positive tú imperative is the él form of the present: habla, come, escribe, cierra, duerme. Pronouns are attached at the end: llámame, siéntate.', 'Abre la ventana, por favor.'],
    imp_tu_irr: ['Irregular tú imperatives', 'Eight verbs have short forms: venir → ven, tener → ten, poner → pon, salir → sal, hacer → haz, decir → di, ir → ve, ser → sé.', '¡Ven aquí ahora mismo!'],
    imp_neg: ['Negative imperative', 'A negative command uses no + the present subjunctive: no hables, no comas, no escribas, no vengas, no hagas, no vayas. Pronouns go before the verb: no me llames.', 'No hables tan alto.'],
    imp_ud: ['Imperative with usted and ustedes', 'For usted and ustedes, positive and negative, use the present subjunctive: hable, coma, escriba, venga, haga; pasen, siéntense. -ar verbs take -e, -er and -ir verbs take -a.', 'Pase, por favor.']
  },
  data: `
pres|Nosotros ___ español en casa.|We speak Spanish at home.|hablar|reg;stem;irr|reg|hablamos;hablámos;hablan;hablemos||pres_ar|Nosotros|
pres|¿Tú ___ en una oficina?|Do you work in an office?|trabajar|reg;stem;irr|reg|trabajas;trabaja;trabajes;trabajás||pres_ar|Tú|
pres|Por la noche, mis padres ___ la tele.|In the evening my parents watch TV.|mirar|reg;stem;irr|reg|miran;miramos;mire;miren||pres_ar|mis padres|
pres|Ana ___ con sus amigos en el bar.|Ana meets up with her friends in the bar.|quedar|reg;stem;irr|reg|queda;quede;quedas;quedan||pres_ar|Ana|
pres|Yo ___ en un banco.|I work in a bank.|trabajar|reg;stem;irr|reg|trabajo;trabaja;trabajé;trabajó||pres_ar|Yo|
pres|¿Dónde ___ ustedes?|Where do you live?|vivir|reg;stem;irr|reg|viven;vivan;vivís;vivimos||pres_ir|ustedes|
pres|Mi hermano ___ el periódico todos los días.|My brother reads the paper every day.|leer|reg;stem;irr|reg|lee;le;leye;lea||pres_er|Mi hermano|
pres|Nosotros ___ a las dos.|We eat at two.|comer|reg;stem;irr|reg|comemos;comimos;comamos;comemo||pres_er|Nosotros|
pres|Vosotros ___ mucho café.|You drink a lot of coffee.|beber|reg;stem;irr|reg|bebéis;bebís;beben;bebáis||pres_er|Vosotros|A2
pres|Mis hijos ___ cartas a su abuela.|My children write letters to their grandmother.|escribir|reg;stem;irr|reg|escriben;escribe;escribimos;escriban||pres_ir|Mis hijos|
pres|Nosotros ___ en un piso pequeño.|We live in a small flat.|vivir|reg;stem;irr|reg|vivimos;vivemos;viven;vivamos||pres_ir|Nosotros|
pres|¿___ tú inglés?|Do you understand English?|comprender|reg;stem;irr|reg|Comprendes;Comprende;Comprendas;Comprendés||pres_er|tú|
pres|El tren ___ a las cinco.|The train arrives at five.|llegar|reg;stem;irr|reg|llega;llegue;llego;llegan||pres_ar|El tren|
pres|¿Vosotros ___ las ventanas por la mañana?|Do you open the windows in the morning?|abrir|reg;stem;irr|reg|abrís;abréis;abren;abráis||pres_ir|Vosotros|A2
stem|Yo ___ un café con leche.|I want a white coffee.|querer|reg;stem;irr|stem|quiero;quero;quiere;quieren||stem_ie|Yo|
stem|La clase ___ a las nueve.|The class starts at nine.|empezar|reg;stem;irr|stem|empieza;empeza;empiezan;empiece||stem_ie|La clase|
stem|¿Qué ___ tú del nuevo jefe?|What do you think of the new boss?|pensar|reg;stem;irr|stem|piensas;pensas;piensa;pienses||stem_ie|tú|
stem|Nosotros ___ el té al café.|We prefer tea to coffee.|preferir|reg;stem;irr|stem|preferimos;prefierimos;prefieren;preferemos||stem_ie|Nosotros|
stem|Las tiendas ___ a las ocho.|The shops close at eight.|cerrar|reg;stem;irr|stem|cierran;cerran;cierra;cierren||stem_ie|Las tiendas|
stem|No ___ nada de lo que dices.|I don’t understand anything you’re saying.|entender|reg;stem;irr|stem|entiendo;entendo;entiende;entienda||stem_ie|No|
stem|¿___ ayudarme, por favor?|Can you help me, please?|poder (usted)|reg;stem;irr|stem|Puede;Pode;Puedes;Pueda||stem_ue|por favor|
stem|Los niños ___ ocho horas.|The children sleep eight hours.|dormir|reg;stem;irr|stem|duermen;dormen;duerme;durmen||stem_ue|Los niños|
stem|¿Cuánto ___ estas gafas?|How much are these glasses?|costar|reg;stem;irr|stem|cuestan;costan;cuesta;cuesten||stem_ue|estas gafas|
stem|Yo ___ a casa a las seis.|I go back home at six.|volver|reg;stem;irr|stem|vuelvo;volvo;vuelve;vuelva||stem_ue|Yo|
stem|Nosotros no ___ venir mañana.|We can’t come tomorrow.|poder|reg;stem;irr|stem|podemos;puedemos;pueden;podamos||stem_ue|Nosotros|A2
stem|Mi hijo ___ al fútbol los sábados.|My son plays football on Saturdays.|jugar|reg;stem;irr|stem|juega;jua;juga;juegue||stem_u|Mi hijo|
stem|¿Vosotros ___ al tenis?|Do you play tennis?|jugar|reg;stem;irr|stem|jugáis;juegáis;juegan;jugás||stem_u|Vosotros|A2
stem|En el restaurante, siempre ___ pescado.|At the restaurant I always order fish.|pedir (yo)|reg;stem;irr|stem|pido;pedo;pide;pida||stem_i|siempre|
stem|El camarero nos ___ la cena.|The waiter serves us dinner.|servir|reg;stem;irr|stem|sirve;serve;sirven;sirva||stem_i|El camarero|
stem|El profesor ___ la pregunta dos veces.|The teacher repeats the question twice.|repetir|reg;stem;irr|stem|repite;repete;repiten;repita||stem_i|El profesor|
stem|Ellos ___ todo recto hasta la plaza.|They carry straight on to the square.|seguir|reg;stem;irr|stem|siguen;seguen;sigan;sigue||stem_i|Ellos|A2
irr|Yo ___ dos hermanos.|I have two brothers.|tener|reg;stem;irr|irr|tengo;teno;tiene;tieno||irr_go|Yo|
irr|¿Qué ___ tú los domingos?|What do you do on Sundays?|hacer|reg;stem;irr|irr|haces;hace;hazes;hagas||irr_go|tú|
irr|Yo ___ la mesa y tú lavas los platos.|I lay the table and you wash the dishes.|poner|reg;stem;irr|irr|pongo;pono;pone;ponio||irr_go|Yo|
irr|Normalmente ___ de casa a las ocho.|I usually leave home at eight.|salir (yo)|reg;stem;irr|irr|salgo;salo;sale;salgue||irr_go|Normalmente|
irr|Mis primos ___ a la fiesta.|My cousins are coming to the party.|venir|reg;stem;irr|irr|vienen;venen;vengan;viene||irr_go|Mis primos|
irr|Yo siempre ___ la verdad.|I always tell the truth.|decir|reg;stem;irr|irr|digo;dico;dice;deco||irr_go|Yo|
irr|No ___ a nadie en esta ciudad.|I don’t know anyone in this city.|conocer (yo)|reg;stem;irr|irr|conozco;conoco;conoce;conozo||irr_zco|nadie|
irr|Yo ___ un coche eléctrico.|I drive an electric car.|conducir|reg;stem;irr|irr|conduzco;conduco;conduce;conduzo||irr_zco|Yo|A2
irr|Nosotros ___ de Colombia.|We are from Colombia.|ser|reg;stem;irr|irr|somos;estamos;son;semos||irr_full|Nosotros|
irr|¿A dónde ___ tú?|Where are you going?|ir|reg;stem;irr|irr|vas;va;vais;ves||irr_full|tú|
irr|Hoy ___ muy cansada.|I’m very tired today.|estar|reg;stem;irr|irr|estoy;soy;esto;está||irr_full|Hoy|
irr|Yo no ___ dónde está la estación.|I don’t know where the station is.|saber|reg;stem;irr|irr|sé;sabo;sabe;se||irr_full|dónde|
irr|Te ___ un regalo.|I’m giving you a present.|dar (yo)|reg;stem;irr|irr|doy;do;da;dé||irr_full|un regalo|
irr|Desde aquí ___ el mar.|From here I can see the sea.|ver (yo)|reg;stem;irr|irr|veo;vo;ve;vea||irr_full|Desde aquí|
irr|Ellos ___ al gimnasio tres veces por semana.|They go to the gym three times a week.|ir|reg;stem;irr|irr|van;ven;vayan;von||irr_full|Ellos|
irr|¿Me ___? No te oigo bien.|Can you hear me? I can’t hear you well.|oír (tú)|reg;stem;irr|irr|oyes;oes;oíes;oye||irr_go|No te oigo|A2
irr|Yo ___ la comida y tú las bebidas.|I bring the food and you the drinks.|traer|reg;stem;irr|irr|traigo;trao;trae;trago||irr_go|Yo|A2
refl|Yo ___ a las siete.|I get up at seven.|levantarse|reg;stem;irr|reg|me levanto;levanto;se levanto;me levanta||refl|Yo|
refl|¿Cómo ___ tú?|What’s your name?|llamarse|reg;stem;irr|reg|te llamas;se llamas;llamas;te llama||refl|tú|
refl|Mi padre ___ después de correr.|My father has a shower after running.|ducharse|reg;stem;irr|reg|se ducha;ducha;me ducha;se duchas||refl|Mi padre|
refl|Nosotros ___ tarde los sábados.|We go to bed late on Saturdays.|acostarse|reg;stem;irr|stem|nos acostamos;nos acuestamos;se acostamos;acostamos||refl|Nosotros|
refl|Los niños ___ solos.|The children get dressed on their own.|vestirse|reg;stem;irr|stem|se visten;se vesten;visten;se vista||refl|Los niños|A2
refl|¿A qué hora ___ vosotros?|What time do you wake up?|despertarse|reg;stem;irr|stem|os despertáis;os despiertáis;se despiertan;despertáis||refl|vosotros|A2
refl|Voy a ___ antes de salir.|I’m going to shower before going out.|ducharse|reg;stem;irr|reg|ducharme;ducharse;me ducho;duchar||refl|Voy a|After an infinitive, the pronoun can be attached: voy a ducharme (= me voy a duchar).|A2
refl|Siempre ___ de su cumpleaños.|He always forgets her birthday.|olvidarse|reg;stem;irr|reg|se olvida;olvida se;me olvida;se olvidas||refl|Siempre|A2
perf|Esta mañana ___ temprano.|I got up early this morning.|levantarse|preg;pirr|preg|me he levantado;he me levantado;me ha levantado;me levantado||perf_reg|Esta mañana|
perf|¿___ alguna vez en México?|Have you ever been to Mexico?|estar (tú)|preg;pirr|preg|Has estado;Has estada;Ha estado;Hay estado||perf_reg|alguna vez|
perf|Este año ___ mucho.|We’ve travelled a lot this year.|viajar|preg;pirr|preg|hemos viajado;habemos viajado;hemos viajados;han viajado||perf_reg|Este año|
perf|Los niños todavía no ___.|The children haven’t eaten yet.|comer|preg;pirr|preg|han comido;han comado;ha comido;hayan comido||perf_reg|todavía no|
perf|¿Quién ___ la ventana?|Who has opened the window?|abrir|preg;pirr|pirr|ha abierto;ha abrido;ha abierta;he abierto||perf_irr|Quién|
perf|Hoy no ___ nada.|I haven’t done anything today.|hacer|preg;pirr|pirr|he hecho;he hacido;he hecha;ha hecho||perf_irr|Hoy|
perf|¿___ la nueva película de Almodóvar?|Have you seen Almodóvar’s new film?|ver (vosotros)|preg;pirr|pirr|Habéis visto;Habéis vido;Han vido;Habéis vistos||perf_irr|nueva película|
perf|Ella me ___ que no puede venir.|She has told me she can’t come.|decir|preg;pirr|pirr|ha dicho;ha decido;ha dicido;he dicho||perf_irr|me|
perf|Todavía no ___ el informe.|I haven’t written the report yet.|escribir|preg;pirr|pirr|he escrito;he escribido;he escrita;ha escrito||perf_irr|Todavía no|
perf|Mis padres ya ___ del viaje.|My parents have already come back from the trip.|volver|preg;pirr|pirr|han vuelto;han volvido;han vuelvido;ha vuelto||perf_irr|ya|
perf|¿Dónde ___ las llaves?|Where have you put the keys?|poner (tú)|preg;pirr|pirr|has puesto;has ponido;has puesta;ha puesto||perf_irr|las llaves|
perf|El niño ___ un vaso.|The child has broken a glass.|romper|preg;pirr|pirr|ha roto;ha rompido;ha rota;he roto||perf_irr|un vaso|A2
perf|Esta semana ___ dos libros.|I’ve read two books this week.|leer|preg;pirr|preg|he leído;he leido;he leyido;ha leído||perf_reg|Esta semana|Written with an accent: leído, creído, oído, traído.
fut|Mañana ___ a mis abuelos.|Tomorrow I’m going to visit my grandparents.|visitar (plan)|ira;fsimple;firr|ira|voy a visitar;voy visitar;vaya a visitar;voy a visito||fut_ira|Mañana|
fut|Mira esas nubes: ___ a llover.|Look at those clouds: it’s going to rain.|ir a llover|ira;fsimple;firr|ira|va;vas;vaya;iba||fut_ira|esas nubes|
fut|¿Qué ___ hacer este verano?|What are you going to do this summer?|ir a (vosotros)|ira;fsimple;firr|ira|vais a;vais;vayáis a;van a||fut_ira|este verano|
fut|El año que viene ___ en Madrid.|Next year I’ll live in Madrid.|vivir|ira;fsimple;firr|fsimple|viviré;vivré;viviría;vivaré||fut_reg|El año que viene|
fut|Mañana ___ sol en todo el país.|Tomorrow it will be sunny all over the country.|hacer|ira;fsimple;firr|firr|hará;hacerá;hace;haría||fut_irr|Mañana|
fut|Te lo ___ más tarde.|I’ll tell you later.|decir|ira;fsimple;firr|firr|diré;deciré;diría;dicaré||fut_irr|más tarde|
fut|En el futuro, los coches ___ solos.|In the future, cars will drive themselves.|conducir|ira;fsimple;firr|fsimple|conducirán;conducerán;conduzcarán;conducieron||fut_reg|En el futuro|
fut|¿___ tiempo para ayudarme el lunes?|Will you have time to help me on Monday?|tener (tú)|ira;fsimple;firr|firr|Tendrás;Tenerás;Tenrás;Tendrías||fut_irr|el lunes|
fut|No sé si ___ venir a la boda.|I don’t know if we’ll be able to come to the wedding.|poder (nosotros)|ira;fsimple;firr|firr|podremos;poderemos;pudremos;podríamos||fut_irr|No sé si|
fut|Los invitados ___ a las nueve.|The guests will come at nine.|venir|ira;fsimple;firr|firr|vendrán;venirán;venrán;vendrían||fut_irr|Los invitados|
fut|¿A qué hora ___ el avión?|What time will the plane leave?|salir|ira;fsimple;firr|firr|saldrá;salirá;salerá;saldría||fut_irr|A qué hora|
fut|Algún día ___ la verdad.|One day we’ll know the truth.|saber|ira;fsimple;firr|firr|sabremos;saberemos;sabriemos;supiremos||fut_irr|Algún día|B1
fut|Creo que el examen ___ fácil.|I think the exam will be easy.|ser|ira;fsimple;firr|fsimple|será;sera;serán;sería||fut_reg|Creo que|
imper|___ la ventana, por favor, hace calor.|Open the window, please, it’s hot.|abrir (tú)|tu;tuneg;ud|tu|Abre;Abra;Abres;Abrí||imp_tu|hace calor|
imper|___ despacio, no te entiendo.|Speak slowly, I don’t understand you.|hablar (tú)|tu;tuneg;ud|tu|Habla;Hable;Hablas;Hablá||imp_tu|no te entiendo|
imper|¡___ aquí ahora mismo!|Come here right now!|venir (tú)|tu;tuneg;ud|tu|Ven;Viene;Venga;Vene||imp_tu_irr|ahora mismo|
imper|___ los deberes antes de cenar.|Do your homework before dinner.|hacer (tú)|tu;tuneg;ud|tu|Haz;Hace;Haga;Hazte||imp_tu_irr|antes de cenar|
imper|___ la verdad, por favor.|Tell the truth, please.|decir (tú)|tu;tuneg;ud|tu|Di;Dice;Diga;Dí||imp_tu_irr|la verdad|
imper|___ el abrigo, hace frío.|Put your coat on, it’s cold.|ponerse (tú)|tu;tuneg;ud|tu|Ponte;Pónete;Ponete;Póngase||imp_tu_irr|hace frío|Pronouns are attached to a positive imperative: ponte, siéntate, dímelo.
imper|No ___ tan rápido, por favor.|Don’t drive so fast, please.|conducir (tú)|tu;tuneg;ud|tuneg|conduzcas;conduces;conduce;conduzca||imp_neg|No|
imper|No ___ la puerta, hace calor.|Don’t close the door, it’s hot.|cerrar (tú)|tu;tuneg;ud|tuneg|cierres;cierras;cierra;cerres||imp_neg|No|
imper|No ___ tarde, la cena es a las nueve.|Don’t come late, dinner is at nine.|venir (tú)|tu;tuneg;ud|tuneg|vengas;vienes;ven;venas||imp_neg|No|
imper|No ___ nada a tus padres.|Don’t say anything to your parents.|decir (tú)|tu;tuneg;ud|tuneg|digas;dices;di;dizcas||imp_neg|No|
imper|___, por favor, y siéntese.|Come in, please, and sit down.|pasar (usted)|tu;tuneg;ud|ud|Pase;Pasa;Pasé;Pasad||imp_ud|siéntese|
imper|___ la segunda calle a la derecha.|Take the second street on the right.|tomar (usted)|tu;tuneg;ud|ud|Tome;Toma;Tomé;Tomas||imp_ud|a la derecha|
imper|Señores pasajeros, ___ los cinturones.|Ladies and gentlemen, fasten your seat belts.|abrocharse (ustedes)|tu;tuneg;ud|ud|abróchense;abróchanse;abrochen se;abrochaos||imp_ud|Señores pasajeros|
imper|No ___ usted, todo está bien.|Don’t worry, everything is fine.|preocuparse (usted)|tu;tuneg;ud|ud|se preocupe;se preocupa;preocúpese;te preocupes||imp_ud|No|In the negative, the pronoun goes before the verb: no se preocupe.
`
});
