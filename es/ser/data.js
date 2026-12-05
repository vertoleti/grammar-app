/* Ser, estar y hay: what something is or how it is, where it is, adjectives that change meaning,
   and estar + gerund. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-ser', step1: 'Which verb?', step1Short: 'Verb', scoreLabel: 'Verbs right',
  kinds: [],
  topics: {
    uso: 'Ser o estar · What it is or how it is',
    loc: 'Estar, hay o ser · Where things are and happen',
    adj: 'Adjetivos con ser y estar · Adjectives that change meaning',
    ger: 'Estar + gerundio · Present continuous'
  },
  levels: { uso: 'A1', loc: 'A1', adj: 'B1', ger: 'A2' },
  subs: {
    uso: [['ser', 'ser: who, what, where from, what like', 'ser_id ser_char ser_time'], ['estar', 'estar: how someone feels now', 'estar_state estar_result']],
    loc: [['hay', 'hay or está', 'hay estar_loc'], ['event', 'Events: la fiesta es en …', 'ser_event']],
    ger: [['forms', 'hablando, comiendo, leyendo', 'ger_form ger_irr'], ['use', 'Now or in general', 'ger_use pres_use']]
  },
  opts: {
    ser: { name: 'ser · to be (what it is)', use: 'identity, profession, origin, nationality, character, material, the time and the date, and where an event takes place: soy médico, es de Lima, son las tres, la boda es en Toledo' },
    estar: { name: 'estar · to be (how or where it is)', use: 'where a person or thing is, how someone feels, a state or result that can change: estoy en casa, está cansada, la tienda está cerrada' },
    hay: { name: 'hay · there is, there are', use: 'that something exists, with un, una, numbers, mucho or no article: hay un banco, hay dos farmacias, no hay leche' },
    prog: { name: 'estar + gerundio · continuous', use: 'an action happening right now or around now: estoy leyendo, están trabajando' },
    simple: { name: 'presente simple · simple present', use: 'habits, facts and things that are generally true: leo mucho, trabajan aquí' }
  },
  rules: {
    ser_id: ['ser: identity, profession, origin', 'Use ser to say who or what someone or something is, their job, their nationality and where they come from: soy Ana, es enfermera, somos de Chile, es una mesa de madera.', 'Mi madre es profesora.'],
    ser_char: ['ser: character and appearance', 'For what someone or something is like in general (character, looks, size, colour), use ser: es simpático, es alta, la casa es grande.', 'Mi hermano es muy tranquilo.'],
    ser_time: ['ser: the time, days and prices in total', 'The time, the date and the day of the week take ser: son las cinco, es lunes, hoy es 3 de mayo. A total price too: son veinte euros.', 'Es la una y media.'],
    estar_state: ['estar: how someone is now', 'Feelings, health and moods that can change take estar: estoy cansado, está enferma, estamos contentos, ¿cómo estás?', 'Hoy estoy muy cansada.'],
    estar_result: ['estar: a state or result', 'The state something is in after a change: la puerta está abierta, la sopa está fría, el bar está cerrado, el vaso está roto. Also estar muerto.', 'La tienda está cerrada.'],
    estar_loc: ['estar: where a known thing is', 'Use estar for where a particular, known person or thing is (with el, la, a name, mi …): el banco está en la plaza, Madrid está en el centro de España.', '¿Dónde está la estación?'],
    hay: ['hay: there is, there are', 'hay says that something exists, with un, una, numbers, mucho, algún or no article: hay un supermercado cerca, hay dos baños, no hay pan. Never hay el or hay la.', 'En mi calle hay una farmacia.'],
    ser_event: ['ser: where an event happens', 'An event (a party, a concert, a meeting, a class) takes ser for where and when it happens: la fiesta es en mi casa, el concierto es a las diez.', 'La reunión es en la sala tres.'],
    adj_meaning: ['Adjectives that change meaning', 'Some adjectives change meaning: ser listo (clever) / estar listo (ready); ser aburrido (boring) / estar aburrido (bored); ser malo (bad) / estar malo (ill); ser rico (rich) / estar rico (tasty); ser verde (green) / estar verde (unripe); ser orgulloso (arrogant) / estar orgulloso (proud).', 'La paella está muy rica.'],
    ger_form: ['The gerund', '-ar → -ando (hablando), -er and -ir → -iendo (comiendo, viviendo). After a vowel -iendo becomes -yendo: leyendo, oyendo, construyendo, cayendo.', 'Estoy leyendo un libro.'],
    ger_irr: ['Gerunds with a stem change', '-ir verbs with a stem change take e → i or o → u: pedir → pidiendo, decir → diciendo, sentir → sintiendo, dormir → durmiendo, morir → muriendo. ir → yendo.', 'El bebé está durmiendo.'],
    ger_use: ['estar + gerund: now', 'For something happening at this moment or around now, use estar + gerund: ¿qué estás haciendo? — estoy cocinando. Ahora, en este momento, estos días often signal it.', 'Ahora mismo estoy trabajando.'],
    pres_use: ['Simple present: habits and facts', 'For habits, routines and general facts, use the simple present: todos los días, siempre, normalmente, a menudo. Trabajo en un hospital, leo antes de dormir.', 'Normalmente leo antes de dormir.']
  },
  data: `
uso|Mi padre ___ médico.|My father is a doctor.||ser;estar|ser|es;está;esta;ser||ser_id|médico|
uso|Nosotros ___ de Argentina.|We are from Argentina.||ser;estar|ser|somos;estamos;son;sois||ser_id|de Argentina|
uso|¿Cómo ___ tu nueva novia? — Es muy simpática.|What’s your new girlfriend like? — She’s very nice.||ser;estar|ser|es;está;son;sea||ser_char|simpática|
uso|Hoy ___ muy cansado: he dormido mal.|I’m very tired today: I slept badly.||ser;estar|estar|estoy;soy;estás;esto||estar_state|he dormido mal|
uso|¿Cómo ___ usted? — Muy bien, gracias.|How are you? — Very well, thank you.||ser;estar|estar|está;es;estás;estaba||estar_state|Muy bien|
uso|La mesa ___ de madera.|The table is made of wood.||ser;estar|ser|es;está;hay;estaba||ser_id|de madera|
uso|___ las cuatro y cuarto.|It’s a quarter past four.||ser;estar|ser|Son;Están;Es;Hay||ser_time|las cuatro|
uso|Hoy ___ martes, ¿no?|Today is Tuesday, isn’t it?||ser;estar|ser|es;está;son;hay||ser_time|martes|
uso|Mis hijos ___ muy altos para su edad.|My children are very tall for their age.||ser;estar|ser|son;están;sean;estén||ser_char|para su edad|
uso|Marta ___ enferma, no puede venir.|Marta is ill, she can’t come.||ser;estar|estar|está;es;esté;estaba||estar_state|no puede venir|
uso|La tienda ___ cerrada los domingos.|The shop is closed on Sundays.||ser;estar|estar|está;es;hay;esté||estar_result|cerrada|
uso|¡Qué contento ___! Has aprobado el examen.|How happy you are! You’ve passed the exam.||ser;estar|estar|estás;eres;estés;es||estar_state|Has aprobado|
uso|La ventana ___ abierta y hace frío.|The window is open and it’s cold.||ser;estar|estar|está;es;hay;estaba abierto||estar_result|abierta|
uso|Mi hermana ___ ingeniera en una empresa alemana.|My sister is an engineer at a German company.||ser;estar|ser|es;está;hay;estás||ser_id|ingeniera|
uso|La sopa ___ fría. ¿La calientas?|The soup is cold. Will you heat it up?||ser;estar|estar|está;es;hay;son||estar_result|La calientas|A2
uso|Este coche ___ de mi abuelo.|This car is my grandfather’s.||ser;estar|ser|es;está;hay;son||ser_id|de mi abuelo|A2
uso|¿___ nerviosa antes del examen?|Are you nervous before the exam?||ser;estar|estar|Estás;Eres;Es;Estés||estar_state|antes del examen|A2
uso|Las flores ___ muertas: nadie las ha regado.|The flowers are dead: nobody has watered them.||ser;estar|estar|están;son;hay;estén||estar_result|nadie las ha regado|A2
uso|En total ___ cuarenta euros.|That’s forty euros altogether.||ser;estar|ser|son;están;hay;es||ser_time|En total|A2
loc|¿Dónde ___ el baño, por favor?|Where is the bathroom, please?||estar;hay;ser|estar|está;hay;es;están||estar_loc|Dónde|
loc|En mi barrio ___ un supermercado muy grande.|There is a very big supermarket in my neighbourhood.||estar;hay;ser|hay|hay;está;es;están||hay|un supermercado|
loc|Madrid ___ en el centro de España.|Madrid is in the centre of Spain.||estar;hay;ser|estar|está;es;hay;estás||estar_loc|Madrid|
loc|¿___ una farmacia por aquí?|Is there a pharmacy around here?||estar;hay;ser|hay|Hay;Está;Es;Están||hay|una farmacia|
loc|No ___ leche en la nevera.|There’s no milk in the fridge.||estar;hay;ser|hay|hay;está;es;tiene||hay|No|
loc|Mis llaves ___ encima de la mesa.|My keys are on the table.||estar;hay;ser|estar|están;hay;son;está||estar_loc|Mis llaves|
loc|En la clase ___ veinte estudiantes.|There are twenty students in the class.||estar;hay;ser|hay|hay;están;son;estan||hay|veinte estudiantes|
loc|El hotel ___ cerca de la playa.|The hotel is near the beach.||estar;hay;ser|estar|está;hay;es;esté||estar_loc|El hotel|
loc|La fiesta ___ en casa de Lucía.|The party is at Lucía’s house.||estar;hay;ser|ser|es;está;hay;son||ser_event|La fiesta|A2
loc|El concierto ___ en el estadio a las diez.|The concert is at the stadium at ten.||estar;hay;ser|ser|es;está;hay;sea||ser_event|El concierto|A2
loc|¿Dónde ___ los niños? No los veo.|Where are the children? I can’t see them.||estar;hay;ser|estar|están;hay;son;está||estar_loc|No los veo|
loc|___ mucha gente en la playa hoy.|There are a lot of people on the beach today.||estar;hay;ser|hay|Hay;Está;Es;Están||hay|mucha gente|
loc|La reunión ___ en la sala de conferencias.|The meeting is in the conference room.||estar;hay;ser|ser|es;está;hay;son||ser_event|La reunión|B1
loc|Perdone, ¿dónde ___ el Museo del Prado?|Excuse me, where is the Prado Museum?||estar;hay;ser|estar|está;hay;es;queda en||estar_loc|el Museo del Prado|
loc|En la calle Mayor ___ dos bancos.|There are two banks in the calle Mayor.||estar;hay;ser|hay|hay;están;son;es||hay|dos bancos|
adj|Mi sobrino ___ muy listo: siempre saca buenas notas.|My nephew is very clever: he always gets good marks.||ser;estar|ser|es;está;esté;sea||adj_meaning|siempre saca buenas notas|ser listo = clever; estar listo = ready.
adj|¿___ listos? El taxi ya ha llegado.|Are you ready? The taxi has arrived.||ser;estar|estar|Estáis;Sois;Seáis;Estéis||adj_meaning|El taxi ya ha llegado|
adj|Esta película ___ muy aburrida, me voy.|This film is very boring, I’m leaving.||ser;estar|ser|es;está;esté;sea||adj_meaning|me voy|ser aburrido = boring; estar aburrido = bored.
adj|Los niños ___ aburridos: no tienen nada que hacer.|The children are bored: they have nothing to do.||ser;estar|estar|están;son;estén;sean||adj_meaning|no tienen nada que hacer|
adj|Mmm, esta tortilla ___ riquísima.|Mmm, this omelette is delicious.||ser;estar|estar|está;es;esté;sea||adj_meaning|tortilla|estar rico = tasty; ser rico = rich.
adj|Su familia ___ muy rica: tienen tres casas.|His family is very rich: they have three houses.||ser;estar|ser|es;está;esté;sea||adj_meaning|tienen tres casas|
adj|No como esos plátanos, todavía ___ verdes.|I’m not eating those bananas, they’re still unripe.||ser;estar|estar|están;son;estén;sean||adj_meaning|todavía|
adj|Juan no ha venido a trabajar porque ___ malo.|Juan hasn’t come to work because he’s ill.||ser;estar|estar|está;es;esté;sea||adj_meaning|no ha venido a trabajar|estar malo = ill; ser malo = bad.
adj|Fumar ___ malo para la salud.|Smoking is bad for your health.||ser;estar|ser|es;está;esté;sea||adj_meaning|para la salud|
adj|Mis padres ___ muy orgullosos de mí.|My parents are very proud of me.||ser;estar|estar|están;son;estén;sean||adj_meaning|de mí|
adj|Ese chico ___ muy orgulloso, nunca pide perdón.|That boy is very arrogant, he never says sorry.||ser;estar|ser|es;está;esté;sea||adj_meaning|nunca pide perdón|
adj|Mi abuela ___ muy joven para su edad.|My grandmother looks very young for her age.||ser;estar|estar|está;es;esté;sea||adj_meaning|para su edad|estar joven = look or feel young compared with one’s age.|B2
ger|¿Qué haces? — ___ la cena.|What are you doing? — I’m making dinner.|preparar|prog;simple|prog|Estoy preparando;Preparo;Soy preparando;Estoy preparado||ger_use|Qué haces|
ger|No puedo hablar ahora, ___.|I can’t talk now, I’m working.|trabajar|prog;simple|prog|estoy trabajando;trabajo;estoy trabajado;soy trabajando||ger_use|ahora|
ger|Normalmente ___ en el tren.|I usually read on the train.|leer|prog;simple|simple|leo;estoy leyendo;estoy leiendo;leyo||pres_use|Normalmente|
ger|Silencio, el bebé ___.|Quiet, the baby is sleeping.|dormir|prog;simple|prog|está durmiendo;está dormiendo;duerme siempre;es durmiendo||ger_irr|Silencio|
ger|Ahora mismo ___ un libro muy interesante.|I’m reading a very interesting book right now.|leer|prog;simple|prog|estoy leyendo;estoy leiendo;estoy leendo;leo siempre||ger_form|Ahora mismo|
ger|Mi hermano ___ en un hospital: es enfermero.|My brother works in a hospital: he’s a nurse.|trabajar|prog;simple|simple|trabaja;está trabajando;trabajando;trabajo||pres_use|es enfermero|
ger|¿Me ___? No me haces caso.|Are you listening to me? You’re not paying attention.|escuchar (tú)|prog;simple|prog|estás escuchando;escuchando;estás escuchado;eres escuchando||ger_use|No me haces caso|
ger|Los vecinos ___ la casa de al lado.|The neighbours are building the house next door.|construir|prog;simple|prog|están construyendo;están construiendo;están construindo;construyendo||ger_form|Los vecinos|
ger|Siempre ___ un café después de comer.|I always have a coffee after lunch.|tomar|prog;simple|simple|tomo;estoy tomando;tomando;estoy tomado||pres_use|Siempre|
ger|¿Qué ___? No te oigo bien.|What are you saying? I can’t hear you well.|decir (tú)|prog;simple|prog|estás diciendo;estás deciendo;estás dicho;dices siempre||ger_irr|No te oigo|
ger|Estos días ___ mucho para el examen.|I’m studying a lot for the exam these days.|estudiar|prog;simple|prog|estoy estudiando;estoy estudiado;soy estudiando;estudiando||ger_use|Estos días|
ger|Los niños ___ más helado.|The children are asking for more ice cream.|pedir|prog;simple|prog|están pidiendo;están pediendo;están pedido;pidiendo||ger_irr|más helado|B1
`
});
