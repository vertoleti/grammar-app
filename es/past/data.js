/* El pasado: the pretérito indefinido (regular and irregular), the imperfecto, choosing between them,
   pretérito perfecto or indefinido, and the pluscuamperfecto. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-past', step1: 'Which past tense?', step1Short: 'Tense', scoreLabel: 'Tenses right',
  kinds: ['indef', 'imperf', 'perf', 'plusc'],
  topics: {
    indef: 'Indefinido regular · hablé, comí, vivió',
    indirr: 'Indefinido irregular · fui, tuve, hice, pidió',
    imperf: 'Imperfecto · hablaba, comía, era, iba',
    indimp: 'Indefinido o imperfecto · Event or background',
    perfind: 'Perfecto o indefinido · he comido or comí',
    plusc: 'Pluscuamperfecto · había comido'
  },
  levels: { indef: 'A2', indirr: 'A2', imperf: 'A2', indimp: 'B1', perfind: 'A2', plusc: 'B1' },
  subs: {
    indef: [['ar', '-ar: hablé, habló', 'ind_ar'], ['erir', '-er, -ir: comí, vivió', 'ind_erir'], ['sp', 'Spelling: busqué, llegué, leyó', 'ind_spell']],
    indirr: [['ser', 'fui, fue: ser and ir', 'ind_serir'], ['strong', 'tuve, estuve, hice, dije, vine', 'ind_strong'], ['stem', 'pidió, durmió', 'ind_stem']],
    imperf: [['reg', 'hablaba, comía', 'imp_reg'], ['irr', 'era, iba, veía', 'imp_irr']],
    indimp: [['hab', 'Habits and descriptions', 'imp_hab imp_desc'], ['ev', 'Events and interruptions', 'ind_event ind_interrupt imp_bg']],
    perfind: [['perf', 'hoy, este año, alguna vez', 'perf_now'], ['ind', 'ayer, el año pasado, en 2010', 'ind_then']]
  },
  opts: {
    indef: { name: 'pretérito indefinido · simple past', use: 'a finished event at a finished time: ayer, anoche, el lunes pasado, en 2015, hace dos años, de repente' },
    imperf: { name: 'pretérito imperfecto · imperfect', use: 'habits (todos los días, siempre, de niño), descriptions, age, the time, and what was going on in the background when something happened' },
    perf: { name: 'pretérito perfecto · present perfect', use: 'a time that is not over yet (hoy, esta semana, este año), experience (alguna vez, nunca) and very recent events: he comido' },
    plusc: { name: 'pluscuamperfecto · pluperfect', use: 'what had already happened before another past event: había, habías, había … + participle (había salido)' }
  },
  rules: {
    ind_ar: ['Indefinido: -ar verbs', '-ar verbs take -é, -aste, -ó, -amos, -asteis, -aron: hablé, hablaste, habló, hablamos, hablasteis, hablaron. The accent matters: hablo (I speak) but habló (he spoke).', 'Ayer trabajé hasta las ocho.'],
    ind_erir: ['Indefinido: -er and -ir verbs', '-er and -ir verbs share -í, -iste, -ió, -imos, -isteis, -ieron: comí, comiste, comió, vivimos, vivisteis, vivieron.', 'Anoche comimos en un restaurante.'],
    ind_spell: ['Indefinido: spelling changes', 'In the yo form, -car → -qué, -gar → -gué, -zar → -cé (busqué, llegué, empecé). Between vowels, i becomes y: leer → leyó, leyeron; oír → oyó; construir → construyó.', 'Llegué tarde al trabajo.'],
    ind_serir: ['Indefinido: ser and ir', 'ser and ir have the same forms: fui, fuiste, fue, fuimos, fuisteis, fueron. The meaning comes from the sentence: fui a Roma (went), fue un día largo (was).', 'El verano pasado fuimos a Mallorca.'],
    ind_strong: ['Indefinido: irregular stems', 'A new stem with unstressed endings -e, -iste, -o, -imos, -isteis, -ieron: tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, hacer → hice (hizo), querer → quise, venir → vine. decir → dije, traer → traje (ellos dijeron, trajeron).', 'No pude venir a la fiesta.'],
    ind_stem: ['Indefinido: -ir stem changes', '-ir verbs with a stem change in the present change e → i or o → u in él and ellos only: pedir → pidió, pidieron; dormir → durmió, durmieron; sentir → sintió; morir → murió.', 'El niño durmió diez horas.'],
    imp_reg: ['Imperfecto: regular forms', '-ar: -aba, -abas, -aba, -ábamos, -abais, -aban (hablaba). -er and -ir: -ía, -ías, -ía, -íamos, -íais, -ían (comía, vivía). yo and él have the same form.', 'Cuando era niño, vivía en el campo.'],
    imp_irr: ['Imperfecto: ser, ir, ver', 'Only three verbs are irregular: ser → era, eras, era, éramos, erais, eran; ir → iba, ibas, iba, íbamos, ibais, iban; ver → veía, veías, veía …', 'De pequeños íbamos a la playa.'],
    imp_hab: ['Imperfecto: habits in the past', 'What used to happen regularly: siempre, todos los días, a menudo, de niño, cuando era joven, los veranos. English often says used to or would.', 'Todos los veranos visitábamos a mis abuelos.'],
    imp_desc: ['Imperfecto: descriptions, age, time', 'Describing people, places, weather, feelings, age and the time in the past: hacía sol, tenía veinte años, eran las diez, estaba cansada.', 'Hacía mucho calor y estábamos cansados.'],
    imp_bg: ['Imperfecto: the background', 'An action in progress when something else happened: the background is imperfecto (cuando dormía, mientras cocinaba), the event is indefinido.', 'Mientras cocinaba, sonó el teléfono.'],
    ind_event: ['Indefinido: finished events', 'A single finished event or a sequence of events, often with a time marker: ayer, anoche, el año pasado, en 2010, de repente, un día, dos veces.', 'Un día conocí a una chica en el tren.'],
    ind_interrupt: ['Indefinido: the interruption', 'The event that interrupts an action in progress takes the indefinido, often after cuando, de repente or entonces.', 'Dormía cuando llegó el mensaje.'],
    perf_now: ['Perfecto: time not yet over, experience', 'In Spain, the pretérito perfecto is used for a time that includes now (hoy, esta mañana, esta semana, este año, últimamente), for experience (alguna vez, nunca, todavía no, ya) and for something that has just happened. Much of Latin America uses the indefinido here too.', 'Este año he viajado mucho.'],
    ind_then: ['Indefinido: a finished time', 'With a finished time (ayer, anoche, el lunes pasado, la semana pasada, en 2015, hace tres días), use the indefinido: ayer comí paella. Never ayer he comido.', 'La semana pasada vi a Lucía.'],
    plusc: ['Pluscuamperfecto: one step further back', 'For something that had already happened before another past moment: había, habías, había, habíamos, habíais, habían + participle. ya, todavía no and antes often signal it.', 'Cuando llegué, la película ya había empezado.']
  },
  data: `
indef|Ayer ___ con mi madre por teléfono.|Yesterday I talked to my mother on the phone.|hablar|indef;imperf;perf|indef|hablé;hablo;hablaba;he hablado||ind_ar|Ayer|
indef|Anoche ellos ___ en un restaurante japonés.|Last night they had dinner at a Japanese restaurant.|cenar|indef;imperf;perf|indef|cenaron;cenaban;cenaran;cenieron||ind_ar|Anoche|
indef|El lunes pasado mi jefe ___ tarde.|Last Monday my boss arrived late.|llegar|indef;imperf;perf|indef|llegó;llego;llegaba;llegué||ind_ar|El lunes pasado|
indef|¿A qué hora ___ ayer?|What time did you get up yesterday?|levantarse (tú)|indef;imperf;perf|indef|te levantaste;te levantastes;te levantabas;te levantó||ind_ar|ayer|Note: hablaste, not hablastes.
indef|En 2019 nosotros ___ en Londres.|In 2019 we lived in London.|vivir|indef;imperf;perf|indef|vivimos;vivíamos;vivemos;hemos vivido||ind_erir|En 2019|
indef|¿___ la carta que te mandé?|Did you get the letter I sent you?|recibir (tú)|indef;imperf;perf|indef|Recibiste;Recibías;Recibió;Recibistes||ind_erir|que te mandé|
indef|El año pasado mis padres ___ su casa.|Last year my parents sold their house.|vender|indef;imperf;perf|indef|vendieron;vendían;vendaron;vendiron||ind_erir|El año pasado|
indef|Ayer ___ un libro entero.|Yesterday I read a whole book.|leer|indef;imperf;perf|indef|leí;lei;leía;leyí||ind_spell|Ayer|
indef|Ella ___ la noticia en el periódico.|She read the news in the paper.|leer|indef;imperf;perf|indef|leyó;leió;leía;lió||ind_spell|la noticia|
indef|___ las llaves por toda la casa.|I looked for the keys all over the house.|buscar (yo)|indef;imperf;perf|indef|Busqué;Buscé;Buscó;Buscaba||ind_spell|por toda la casa|
indef|Ayer ___ a trabajar a las siete.|Yesterday I started work at seven.|empezar (yo)|indef;imperf;perf|indef|empecé;empezé;empezó;empiecé||ind_spell|Ayer|
indef|Hace dos años ___ en Sevilla.|Two years ago I studied in Seville.|estudiar|indef;imperf;perf|indef|estudié;estudio;estudiaba;estudí||ind_ar|Hace dos años|
indef|¿Quién ___ la ventana?|Who opened the window?|abrir|indef;imperf;perf|indef|abrió;abría;abrío;abrí||ind_erir|Quién|
indef|Los niños ___ mucho en la fiesta.|The children ate a lot at the party.|comer|indef;imperf;perf|indef|comieron;comían;comaron;comieran||ind_erir|en la fiesta|
indirr|El verano pasado ___ a Italia.|Last summer we went to Italy.|ir (nosotros)|indef;imperf;perf|indef|fuimos;íbamos;fueimos;vamos||ind_serir|El verano pasado|
indirr|La fiesta ___ un éxito.|The party was a success.|ser|indef;imperf;perf|indef|fue;fui;era;sido||ind_serir|un éxito|
indirr|Ayer ___ que trabajar hasta las diez.|Yesterday I had to work until ten.|tener|indef;imperf;perf|indef|tuve;tení;tenía;tuvé||ind_strong|Ayer|
indirr|¿Dónde ___ anoche? Te llamé tres veces.|Where were you last night? I called you three times.|estar (tú)|indef;imperf;perf|indef|estuviste;estaste;estabas;estuvistes||ind_strong|anoche|
indirr|¿Qué ___ el fin de semana?|What did you do at the weekend?|hacer (vosotros)|indef;imperf;perf|indef|hicisteis;hacisteis;hicieron;hacíais||ind_strong|el fin de semana|
indirr|Mi hermano ___ la cena anoche.|My brother made dinner last night.|hacer|indef;imperf;perf|indef|hizo;hico;hació;hacía||ind_strong|anoche|hizo is written with z, to keep the sound.
indirr|No ___ venir porque estaba enfermo.|I couldn’t come because I was ill.|poder|indef;imperf;perf|indef|pude;podí;podé;puedo||ind_strong|porque estaba enfermo|
indirr|Ella me ___ la verdad.|She told me the truth.|decir|indef;imperf;perf|indef|dijo;dició;decía;dijó||ind_strong|la verdad|
indirr|Mis amigos ___ a mi cumpleaños.|My friends came to my birthday party.|venir|indef;imperf;perf|indef|vinieron;venieron;vinaron;venían||ind_strong|a mi cumpleaños|
indirr|¿Dónde ___ las llaves?|Where did you put the keys?|poner (tú)|indef;imperf;perf|indef|pusiste;poniste;ponías;pusistes||ind_strong|las llaves|
indirr|Cuando ___ la noticia, me llamó.|When he found out the news, he called me.|saber|indef;imperf;perf|indef|supo;sabió;sabía;supó||ind_strong|me llamó|saber in the indefinido means found out.|B1
indirr|Los turistas ___ regalos para todos.|The tourists brought presents for everyone.|traer|indef;imperf;perf|indef|trajeron;trajieron;traeron;traían||ind_strong|regalos|B1
indirr|El camarero nos ___ la cuenta.|The waiter brought us the bill.|traer|indef;imperf;perf|indef|trajo;traió;trajó;traía||ind_strong|la cuenta|
indirr|En el restaurante, Ana ___ pescado.|At the restaurant, Ana ordered fish.|pedir|indef;imperf;perf|indef|pidió;pedió;pidó;pedía||ind_stem|En el restaurante|
indirr|El bebé ___ toda la noche.|The baby slept all night.|dormir|indef;imperf;perf|indef|durmió;dormió;duermió;dormía||ind_stem|toda la noche|
indirr|Mi abuelo ___ en 1998.|My grandfather died in 1998.|morir|indef;imperf;perf|indef|murió;morió;muerió;moría||ind_stem|en 1998|
indirr|¿Cómo te ___ después del partido?|How did you feel after the match?|sentirse (tú)|indef;imperf;perf|indef|sentiste;sintiste;sentías;sintistes||ind_stem|después del partido|Only él, ella, usted and ellos change: sintió, sintieron. tú stays sentiste.|B1
imperf|De niño, ___ en un pueblo pequeño.|As a child, I lived in a small village.|vivir|indef;imperf;perf|imperf|vivía;vivió;vivaba;viví||imp_reg|De niño|
imperf|Antes mi padre ___ mucho.|My father used to smoke a lot.|fumar|indef;imperf;perf|imperf|fumaba;fumó;fumía;fumiba||imp_reg|Antes|
imperf|Todos los veranos ___ a la playa.|Every summer we used to go to the beach.|ir (nosotros)|indef;imperf;perf|imperf|íbamos;fuimos;ibamos;iríamos||imp_irr|Todos los veranos|íbamos has an accent.
imperf|Mi abuela ___ muy alta y tenía el pelo blanco.|My grandmother was very tall and had white hair.|ser|indef;imperf;perf|imperf|era;fue;estaba;eras||imp_irr|tenía el pelo blanco|
imperf|Cuando éramos pequeños, ___ dibujos todas las tardes.|When we were little, we watched cartoons every afternoon.|ver (nosotros)|indef;imperf;perf|imperf|veíamos;vimos;víamos;veímos||imp_irr|todas las tardes|
imperf|Antes ___ un perro que se llamaba Toby.|We used to have a dog called Toby.|tener (nosotros)|indef;imperf;perf|imperf|teníamos;tuvimos;tenimos;tenábamos||imp_reg|Antes|
imperf|Mis hermanos siempre ___ al fútbol en la calle.|My brothers always played football in the street.|jugar|indef;imperf;perf|imperf|jugaban;jugaron;juegaban;jugían||imp_reg|siempre|
imperf|En el colegio, yo ___ muy bien en matemáticas.|At school I was very good at maths.|ir|indef;imperf;perf|imperf|iba;fui;ía;iva||imp_irr|En el colegio|ir bien en = to do well in.|B1
imperf|___ las once de la noche.|It was eleven at night.|ser|indef;imperf;perf|imperf|Eran;Fueron;Era;Estaban||imp_irr|las once|
imperf|¿Qué ___ cuando eras pequeña?|What did you use to read when you were little?|leer (tú)|indef;imperf;perf|imperf|leías;leíste;leyías;leabas||imp_reg|cuando eras pequeña|
indimp|Cuando era pequeño, ___ con mis abuelos todos los domingos.|When I was little, I had lunch with my grandparents every Sunday.|comer|indef;imperf|imperf|comía;comí;comiste;he comido||imp_hab|todos los domingos|
indimp|Ayer ___ con mis abuelos.|Yesterday I had lunch with my grandparents.|comer|indef;imperf|indef|comí;comía;comió;he comido||ind_event|Ayer|
indimp|___ sol y la playa estaba llena de gente.|It was sunny and the beach was full of people.|hacer|indef;imperf|imperf|Hacía;Hizo;Hace;Ha hecho||imp_desc|la playa estaba llena|
indimp|Mientras ___, sonó el teléfono.|While I was cooking, the phone rang.|cocinar|indef;imperf|imperf|cocinaba;cociné;cocinó;cocino||imp_bg|Mientras|
indimp|Leía en el sofá cuando de repente ___ la luz.|I was reading on the sofa when suddenly the power went off.|irse|indef;imperf|indef|se fue;se iba;se ha ido;fue||ind_interrupt|de repente|
indimp|Un día ___ a una chica muy simpática en el tren.|One day I met a very nice girl on the train.|conocer|indef;imperf|indef|conocí;conocía;conozco;conocé||ind_event|Un día|
indimp|Cuando ___ veinte años, me fui a vivir a Madrid.|When I was twenty, I moved to Madrid.|tener|indef;imperf|imperf|tenía;tuve;tuvo;tengo||imp_desc|veinte años|
indimp|Estábamos en el parque cuando ___ a llover.|We were in the park when it started to rain.|empezar|indef;imperf|indef|empezó;empezaba;empieza;empecé||ind_interrupt|cuando|
indimp|La casa ___ muy grande y tenía un jardín precioso.|The house was very big and had a lovely garden.|ser|indef;imperf|imperf|era;fue;estaba;es||imp_desc|tenía un jardín|
indimp|El año pasado ___ tres veces a París.|Last year I went to Paris three times.|ir|indef;imperf|indef|fui;iba;voy;fue||ind_event|tres veces|A fixed number of times counts as finished events.
indimp|De joven, mi madre ___ en una fábrica.|When she was young, my mother worked in a factory.|trabajar|indef;imperf|imperf|trabajaba;trabajó;trabajé;trabaja||imp_hab|De joven|
indimp|Llegué a casa, ___ y me acosté.|I got home, had a shower and went to bed.|ducharse|indef;imperf|indef|me duché;me duchaba;me ducho;se duchó||ind_event|me acosté|One event after another: indefinido.
indimp|No ___ a la fiesta porque estaba muy cansada.|I didn’t go to the party because I was very tired.|ir|indef;imperf|indef|fui;iba;voy;he ido||ind_event|porque estaba muy cansada|
indimp|¿Qué hora ___ cuando llegaste?|What time was it when you arrived?|ser|indef;imperf|imperf|era;fue;es;estaba||imp_desc|cuando llegaste|
perfind|Hoy ___ muy temprano.|Today I got up very early.|levantarse|indef;perf|perf|me he levantado;me levanté;me levantaba;me había levantado||perf_now|Hoy|In Spain, hoy goes with the perfecto.
perfind|Ayer ___ muy temprano.|Yesterday I got up very early.|levantarse|indef;perf|indef|me levanté;me he levantado;me levantaba;me levanto||ind_then|Ayer|
perfind|¿___ alguna vez paella?|Have you ever eaten paella?|comer (tú)|indef;perf|perf|Has comido;Comiste;Comías;Habías comido||perf_now|alguna vez|
perfind|Esta semana ___ mucho trabajo.|I’ve had a lot of work this week.|tener|indef;perf|perf|he tenido;tuve;tenía;había tenido||perf_now|Esta semana|
perfind|La semana pasada ___ a Lucía en el centro.|Last week I saw Lucía in the centre.|ver|indef;perf|indef|vi;he visto;veía;vio||ind_then|La semana pasada|
perfind|Todavía no ___ el libro que me prestaste.|I still haven’t read the book you lent me.|leer|indef;perf|perf|he leído;leí;leía;había leído||perf_now|Todavía no|
perfind|En 2010 mis padres ___ a Alemania.|In 2010 my parents moved to Germany.|mudarse|indef;perf|indef|se mudaron;se han mudado;se mudaban;se mudan||ind_then|En 2010|
perfind|Este año ___ dos veces a Barcelona.|This year we’ve been to Barcelona twice.|ir (nosotros)|indef;perf|perf|hemos ido;fuimos;íbamos;habíamos ido||perf_now|Este año|
perfind|Hace tres días ___ el examen.|I took the exam three days ago.|hacer|indef;perf|indef|hice;he hecho;hacía;hizo||ind_then|Hace tres días|
perfind|Nunca ___ en avión.|I’ve never flown.|viajar|indef;perf|perf|he viajado;viajé;viajaba;había viajado||perf_now|Nunca|
perfind|Anoche ___ una película muy buena.|Last night we watched a very good film.|ver (nosotros)|indef;perf|indef|vimos;hemos visto;veíamos;vemos||ind_then|Anoche|
perfind|¿Ya ___ los deberes?|Have you done your homework yet?|hacer (vosotros)|indef;perf|perf|habéis hecho;hicisteis;hacíais;habíais hecho||perf_now|Ya|
plusc|Cuando llegué al cine, la película ya ___.|When I got to the cinema, the film had already started.|empezar|indef;imperf;perf;plusc|plusc|había empezado;empezó;ha empezado;empezaba||plusc|ya|
plusc|No tenía hambre porque ya ___.|I wasn’t hungry because I had already eaten.|comer|indef;imperf;perf;plusc|plusc|había comido;comí;he comido;comía||plusc|ya|
plusc|Nunca ___ el mar antes de aquel viaje.|I had never seen the sea before that trip.|ver|indef;imperf;perf;plusc|plusc|había visto;vi;he visto;había vido||plusc|antes de aquel viaje|
plusc|Me dijo que ___ el examen.|She told me she had passed the exam.|aprobar|indef;imperf;perf;plusc|plusc|había aprobado;aprobó;ha aprobado;aprobaba||plusc|Me dijo que|
plusc|Cuando volvimos, alguien ___ la puerta.|When we came back, someone had opened the door.|abrir|indef;imperf;perf;plusc|plusc|había abierto;había abrido;abrió;abría||plusc|Cuando volvimos|
plusc|Los invitados ya se ___ cuando llegó la tarta.|The guests had already left when the cake arrived.|ir|indef;imperf;perf;plusc|plusc|habían ido;fueron;han ido;habían idos||plusc|ya|
plusc|Estaba nervioso porque nunca ___ en público.|He was nervous because he had never spoken in public.|hablar|indef;imperf;perf;plusc|plusc|había hablado;habló;ha hablado;hablaba||plusc|nunca|
plusc|Perdí el tren porque no ___ el despertador.|I missed the train because I hadn’t heard the alarm.|oír|indef;imperf;perf;plusc|plusc|había oído;oí;he oído;había oido||plusc|Perdí el tren|
`
});
