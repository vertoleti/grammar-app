/* Preposiciones: en, a and de for places and transport; the personal a; por or para; verbs with a fixed
   preposition; mí, ti, conmigo. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-prep', step1: 'Which preposition?', step1Short: 'Preposition', scoreLabel: 'Prepositions right',
  kinds: [],
  topics: {
    lugar: 'Lugar y transporte · en, a, de',
    apers: 'La a personal · Veo a mi madre',
    porpara: 'Por o para',
    verbs: 'Verbos con preposición · pensar en, soñar con',
    pron: 'Pronombres con preposición · para mí, conmigo'
  },
  levels: { lugar: 'A1', apers: 'A2', porpara: 'B1', verbs: 'B1', pron: 'A2' },
  subs: {
    lugar: [['where', 'Where: en casa, en Madrid', 'lug_en'], ['to', 'Where to and from: a, de', 'lug_a lug_de'], ['trans', 'en tren, a pie', 'lug_trans']],
    porpara: [['para', 'para: purpose, recipient, deadline', 'para_fin para_dest para_plazo'], ['por', 'por: cause, through, exchange, time', 'por_causa por_lugar por_cambio por_medio']],
    verbs: [['en', 'pensar en, confiar en', 'v_en'], ['de', 'acordarse de, depender de', 'v_de'], ['con', 'soñar con, casarse con', 'v_con'], ['a', 'empezar a, ayudar a', 'v_a']]
  },
  opts: {
    en: { name: 'en · in, on, at', use: 'where something is (en casa, en Madrid, en la mesa), most means of transport (en tren, en coche), months and years (en mayo)' },
    a: { name: 'a · to', use: 'movement towards a place (voy a Madrid, llego a casa), a pie and a caballo, the time (a las tres), and the personal a' },
    de: { name: 'de · from, of', use: 'where someone comes from or leaves (soy de Lima, salgo de casa), owner and material (la casa de Ana, de madera)' },
    con: { name: 'con · with', use: 'with someone or something: hablar con, casarse con, soñar con' },
    apers: { name: 'a personal · personal a', use: 'before a direct object that is a specific person or pet: veo a mi madre, busco a mi perro, no conozco a nadie' },
    noa: { name: 'sin a · no a', use: 'a direct object that is a thing, an unknown person, or after tener and hay: veo la tele, busco un médico, tengo dos hijos' },
    por: { name: 'por', use: 'cause (por la lluvia), movement through or around (por el parque), exchange and price (por diez euros), means (por teléfono), part of the day (por la mañana), the agent of a passive' },
    para: { name: 'para', use: 'purpose (para aprender), recipient (para ti), destination (sale para Roma), deadline (para el lunes), opinion (para mí) and comparison (alto para su edad)' },
    prep: { name: 'mí, ti · after a preposition', use: 'after most prepositions, yo and tú become mí and ti: para mí, sin ti, a mí me gusta. The rest stay: para él, para nosotros' },
    conmigo: { name: 'conmigo, contigo', use: 'con + mí = conmigo, con + ti = contigo. With other persons: con él, con usted, con nosotros' },
    subj: { name: 'yo, tú · after entre, según, excepto', use: 'entre, según, excepto, menos, incluso and hasta (= even) take yo and tú: entre tú y yo, según tú, todos menos yo' }
  },
  rules: {
    lug_en: ['en: where something is', 'en says where something or someone is: en casa, en el trabajo, en Madrid, en la mesa, en el tercer piso. English at, in and on are all en.', 'Mis padres viven en Valencia.'],
    lug_a: ['a: where to', 'With verbs of movement (ir, llegar, venir, volver, viajar), a gives the destination: voy a Madrid, llegamos a casa, vamos al cine.', 'Mañana vamos a Toledo.'],
    lug_de: ['de: where from', 'de gives the origin or starting point: soy de Chile, salgo de casa a las ocho, vengo del trabajo. de … a: de lunes a viernes, de Madrid a Sevilla.', 'Mi abuela es de Galicia.'],
    lug_trans: ['Transport: en tren, a pie', 'Means of transport take en: en coche, en tren, en avión, en autobús, en bici. On foot and on horseback take a: a pie, a caballo.', 'Voy al trabajo en bici.'],
    apers: ['The personal a', 'When the direct object is a particular person (or a pet), put a before it: veo a Pedro, llamo a mi madre, busco a mi perro, no conozco a nadie. a + el = al: espero al profesor.', 'Esta tarde visito a mis abuelos.'],
    apers_no: ['No a: things, unknown people, tener and hay', 'No a before things (veo la tele), before people who are not specific (busco un fontanero, necesitamos un médico), or after tener and hay (tengo dos hermanos, hay muchos turistas).', 'Tengo tres primos.'],
    para_fin: ['para: purpose', 'para + infinitive or noun says what something is for: estudio para aprender, una crema para el sol, ahorro para un coche. para que + subjunctive: para que lo sepas.', 'Estudio español para viajar.'],
    para_dest: ['para: recipient, destination and opinion', 'The person who receives something (un regalo para ti), where you are heading (salgo para Roma), and opinion (para mí, es caro). Also comparison: alto para su edad.', 'Este regalo es para ti.'],
    para_plazo: ['para: a deadline', 'para + a time says by when something must be done: el informe es para el viernes, lo necesito para mañana.', 'Necesito el informe para el lunes.'],
    por_causa: ['por: cause and reason', 'por says why something happens: lo hago por ti, cerrado por vacaciones, gracias por todo, el vuelo se canceló por la niebla.', 'Gracias por tu ayuda.'],
    por_lugar: ['por: through, around, along', 'Movement through or around a place and an approximate place: paseamos por el parque, entro por la ventana, vive por aquí. Also parts of the day: por la mañana, por la noche.', 'Me gusta pasear por el centro.'],
    por_cambio: ['por: exchange, price, per', 'Exchange and price (lo compré por diez euros, cambio mi coche por el tuyo), and rate: cien kilómetros por hora, dos veces por semana.', 'Lo compré por veinte euros.'],
    por_medio: ['por: means and the passive', 'The means of communication (por teléfono, por correo, por internet) and who does the action in a passive: escrito por Cervantes.', 'Te mando las fotos por correo.'],
    v_en: ['Verbs with en', 'pensar en (think about), confiar en (trust), consistir en, insistir en, tardar en, fijarse en, quedar en (agree to), entrar en.', 'Siempre pienso en ti.'],
    v_de: ['Verbs with de', 'acordarse de (remember), olvidarse de, depender de, enamorarse de, tratar de (try to), dejar de (stop), quejarse de, darse cuenta de, despedirse de.', 'No me acuerdo de su nombre.'],
    v_con: ['Verbs with con', 'soñar con (dream of), casarse con (marry), contar con (count on), quedar con (meet up with), hablar con, comparar con, tener cuidado con.', 'Anoche soñé contigo.'],
    v_a: ['Verbs with a', 'empezar a, comenzar a, aprender a, ayudar a, enseñar a, volver a (do again), invitar a, ir a, atreverse a, negarse a + infinitive.', 'Mi hija está aprendiendo a nadar.'],
    pron_prep: ['mí and ti after prepositions', 'After a preposition, yo → mí (with an accent) and tú → ti (no accent): para mí, sin ti, de mí, a ti te gusta. The other pronouns don’t change: para él, con ella, de nosotros.', 'Este café es para mí.'],
    pron_con: ['conmigo, contigo', 'con + mí = conmigo, con + ti = contigo. Never con mí or con ti. The others are regular: con él, con nosotras, con ustedes.', '¿Quieres venir conmigo?'],
    pron_subj: ['entre tú y yo, según tú', 'entre, según, excepto, menos, salvo, incluso and hasta (= even) take the subject forms yo and tú: entre tú y yo, según tú, todos excepto yo.', 'Entre tú y yo, no me gusta nada.']
  },
  data: `
lugar|Vivo ___ Barcelona.|I live in Barcelona.||en;a;de|en|en;a;de;por||lug_en|Vivo|
lugar|Mañana voy ___ Sevilla.|Tomorrow I’m going to Seville.||en;a;de|a|a;en;de;para en||lug_a|voy|
lugar|Mi novia es ___ Colombia.|My girlfriend is from Colombia.||en;a;de|de|de;en;a;desde de||lug_de|es|
lugar|Hoy trabajo ___ casa.|I’m working from home today.||en;a;de|en|en;a;de;por||lug_en|trabajo|
lugar|Voy a la oficina ___ metro.|I go to the office by metro.||en;a;de|en|en;a;por el;con||lug_trans|metro|
lugar|Siempre voy al colegio ___ pie.|I always walk to school.||en;a;de|a|a;en;de;con||lug_trans|pie|
lugar|¿A qué hora sales ___ trabajo?|What time do you leave work?||en;a;de|de|del;de el;al;en el||lug_de|sales|
lugar|Llegamos ___ casa muy tarde.|We got home very late.||en;a;de|a|a;en;de;por||lug_a|Llegamos|
lugar|Las llaves están ___ la mesa.|The keys are on the table.||en;a;de|en|en;a;de;sobre en||lug_en|están|
lugar|Trabajo ___ lunes a viernes.|I work from Monday to Friday.||en;a;de|de|de;desde;en;a||lug_de|a viernes|
lugar|Mis padres viajan ___ avión a Canarias.|My parents are flying to the Canary Islands.||en;a;de|en|en;a;por;con||lug_trans|avión|
lugar|Esta noche vamos ___ teatro.|Tonight we’re going to the theatre.||en;a;de|a|al;a el;en el;del||lug_a|vamos|
lugar|¿Vienes ___ la fiesta del sábado?|Are you coming to the party on Saturday?||en;a;de|a|a;en;de;para||lug_a|Vienes|A2
lugar|El tren ___ Valencia llega a las cinco.|The train from Valencia arrives at five.||en;a;de|de|de;desde de;en;a||lug_de|llega|A2
apers|Esta tarde llamo ___ mi madre.|This afternoon I’m calling my mother.||apers;noa|apers|a;con;de;en||apers|llamo|
apers|¿Conoces ___ Pedro?|Do you know Pedro?||apers;noa|apers|a;con;de;en||apers|Conoces|
apers|Estoy viendo ___.|I’m watching a film.|una película|apers;noa|noa|una película;a una película;de una película;en una película||apers_no|Estoy viendo|
apers|Tengo ___.|I have two sisters.|dos hermanas|apers;noa|noa|dos hermanas;a dos hermanas;de dos hermanas;con dos hermanas||apers_no|Tengo|
apers|Busco ___ mi perro, ¿lo has visto?|I’m looking for my dog, have you seen him?||apers;noa|apers|a;por;de;con||apers|Busco|
apers|Necesitamos ___ urgentemente.|We urgently need a plumber.|un fontanero|apers;noa|noa|un fontanero;a un fontanero;de un fontanero;a uno fontanero||apers_no|Necesitamos|Any plumber, not a particular one: no a.
apers|Espero ___ profesor en la puerta.|I’m waiting for the teacher at the door.||apers;noa|apers|al;a el;el;del||apers|Espero|
apers|No conozco ___ nadie aquí.|I don’t know anyone here.||apers;noa|apers|a;con;de;en||apers|No conozco|
apers|Ayer vi ___ tu hermano en el centro.|Yesterday I saw your brother in the centre.||apers;noa|apers|a;con;de;en||apers|vi|
apers|En la playa hay ___.|There are a lot of tourists on the beach.|muchos turistas|apers;noa|noa|muchos turistas;a muchos turistas;de muchos turistas;los turistas||apers_no|hay|
apers|Quiero mucho ___ mis abuelos.|I love my grandparents very much.||apers;noa|apers|a;por;de;con||apers|Quiero mucho|
apers|Visitamos ___.|We visited the Prado Museum.|el museo del Prado|apers;noa|noa|el museo del Prado;al museo del Prado;a el museo del Prado;del museo del Prado||apers_no|Visitamos|
porpara|Estudio español ___ trabajar en México.|I’m studying Spanish to work in Mexico.||por;para|para|para;por;a;de||para_fin|trabajar|
porpara|Gracias ___ tu ayuda.|Thank you for your help.||por;para|por|por;para;de;a||por_causa|Gracias|
porpara|Este regalo es ___ ti.|This present is for you.||por;para|para|para;por;a;de||para_dest|regalo|
porpara|Me gusta pasear ___ el parque.|I like walking in the park.||por;para|por|por;para;en por;a||por_lugar|pasear|
porpara|Compré este libro ___ diez euros.|I bought this book for ten euros.||por;para|por|por;para;de;con||por_cambio|diez euros|
porpara|Necesito el informe ___ el viernes.|I need the report by Friday.||por;para|para|para;por;en;hasta por||para_plazo|el viernes|
porpara|___ la mañana trabajo y por la tarde estudio.|I work in the mornings and study in the afternoons.||por;para|por|Por;Para;En;A||por_lugar|trabajo|Parts of the day: por la mañana, por la tarde, por la noche.|A2
porpara|El vuelo se canceló ___ la niebla.|The flight was cancelled because of the fog.||por;para|por|por;para;de;con||por_causa|se canceló|
porpara|___ mí, es la mejor película del año.|For me, it’s the best film of the year.||por;para|para|Para;Por;A;De||para_dest|la mejor película|
porpara|Te llamo ___ teléfono esta noche.|I’ll phone you tonight.||por;para|por|por;para;con;en||por_medio|teléfono|
porpara|El Quijote fue escrito ___ Cervantes.|Don Quixote was written by Cervantes.||por;para|por|por;para;de;con||por_medio|fue escrito|B1
porpara|Mañana salgo ___ Roma.|Tomorrow I leave for Rome.||por;para|para|para;por;a por;de||para_dest|salgo|
porpara|Voy al gimnasio tres veces ___ semana.|I go to the gym three times a week.||por;para|por|por;para;a;en||por_cambio|tres veces|
porpara|Ahorro dinero ___ comprarme una casa.|I’m saving money to buy myself a house.||por;para|para|para;por;de;a||para_fin|comprarme|
porpara|Lo hago ___ mis hijos: quiero que estén bien.|I’m doing it for my children’s sake: I want them to be all right.||por;para|por|por;para;a;de||por_causa|quiero que estén bien|For someone’s sake (because of them): por. For someone as the receiver: para.|B2
porpara|Es muy alto ___ su edad.|He’s very tall for his age.||por;para|para|para;por;de;a||para_dest|su edad|B2
porpara|¿Me cambias tu bocadillo ___ mi manzana?|Will you swap your sandwich for my apple?||por;para|por|por;para;con;a||por_cambio|cambias|B2
porpara|El ladrón entró ___ la ventana.|The thief got in through the window.||por;para|por|por;para;de;a||por_lugar|entró|
verbs|Siempre pienso ___ ti.|I always think about you.||en;de;con;a|en|en;de;sobre;a||v_en|pienso|
verbs|No me acuerdo ___ su nombre.|I can’t remember his name.||en;de;con;a|de|de;en;con;a||v_de|me acuerdo|
verbs|Anoche soñé ___ el mar.|Last night I dreamt about the sea.||en;de;con;a|con|con;de;en;sobre||v_con|soñé|
verbs|Mi hija está aprendiendo ___ nadar.|My daughter is learning to swim.||en;de;con;a|a|a;de;en;por||v_a|aprendiendo|
verbs|Ella se casó ___ un chico de Cádiz.|She married a guy from Cádiz.||en;de;con;a|con|con;a;de;en||v_con|se casó|
verbs|Todo depende ___ ti.|It all depends on you.||en;de;con;a|de|de;en;con;a||v_de|depende|
verbs|Confío ___ mis amigos.|I trust my friends.||en;de;con;a|en|en;de;a;con||v_en|Confío|
verbs|Mi padre dejó ___ fumar hace un año.|My father stopped smoking a year ago.||en;de;con;a|de|de;a;con;en||v_de|dejó|
verbs|¿Puedo contar ___ vosotros el sábado?|Can I count on you on Saturday?||en;de;con;a|con|con;en;de;a||v_con|contar|
verbs|La película empieza ___ las nueve.|The film starts at nine.||en;de;con;a|a|a;en;de;con||v_a|empieza|
verbs|He quedado ___ Marta para cenar.|I’ve arranged to meet Marta for dinner.||en;de;con;a|con|con;a;de;en||v_con|He quedado|
verbs|Nos enamoramos ___ Granada en el primer viaje.|We fell in love with Granada on our first trip.||en;de;con;a|de|de;con;en;a||v_de|enamoramos|
verbs|El trabajo consiste ___ atender a los clientes.|The job consists of serving customers.||en;de;con;a|en|en;de;con;a||v_en|consiste|
verbs|¿Me ayudas ___ llevar las maletas?|Can you help me carry the suitcases?||en;de;con;a|a|a;de;en;con||v_a|ayudas|
verbs|Tardamos dos horas ___ llegar.|It took us two hours to get there.||en;de;con;a|en|en;a;de;por||v_en|Tardamos|B2
verbs|Trata ___ llegar a tiempo, por favor.|Try to arrive on time, please.||en;de;con;a|de|de;a;en;con||v_de|Trata|
verbs|Mañana vuelvo ___ llamarte.|I’ll call you again tomorrow.||en;de;con;a|a|a;de;en;por||v_a|vuelvo|volver a + infinitive = to do something again.
verbs|Se quejan ___ todo.|They complain about everything.||en;de;con;a|de|de;en;con;por||v_de|Se quejan|
pron|Este café es para ___.|This coffee is for me.||prep;conmigo;subj|prep|mí;mi;yo;me||pron_prep|para|
pron|¿Quieres venir al cine ___?|Do you want to come to the cinema with me?||prep;conmigo;subj|conmigo|conmigo;con mí;con yo;comigo||pron_con|venir al cine|
pron|No puedo vivir sin ___.|I can’t live without you.||prep;conmigo;subj|prep|ti;tí;tú;te||pron_prep|sin|ti has no accent; mí has one, to tell it from mi (my).
pron|Entre tú y ___, no me cae bien.|Between you and me, I don’t like him.||prep;conmigo;subj|subj|yo;mí;me;mi||pron_subj|Entre tú|
pron|Quiero hablar ___, es importante.|I want to talk to you, it’s important.||prep;conmigo;subj|conmigo|contigo;con ti;con tú;contego||pron_con|hablar|
pron|A ___ me gusta mucho el jazz.|I really like jazz.||prep;conmigo;subj|prep|mí;mi;yo;me||pron_prep|me gusta|
pron|Según ___, ¿quién tiene razón?|In your opinion, who is right?||prep;conmigo;subj|subj|tú;ti;te;tu||pron_subj|Según|B1
pron|Han venido todos menos ___.|Everyone came except me.||prep;conmigo;subj|subj|yo;mí;me;conmigo||pron_subj|menos|B1
pron|Este mensaje no es para ___, es para tu hermano.|This message isn’t for you, it’s for your brother.||prep;conmigo;subj|prep|ti;tú;te;tí||pron_prep|para|
pron|¿Vas a la fiesta con ___?|Are you going to the party with him?||prep;conmigo;subj|prep|él;el;le;lo||pron_prep|con|With él, ella, usted, nosotros … con doesn’t change: con él.
`
});
