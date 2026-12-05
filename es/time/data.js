/* Expresiones de tiempo: hace, desde, desde hace, durante, llevar + gerund; days, months, the time and parts of
   the day; dentro de, hasta, a partir de. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-time', step1: 'Which expression?', step1Short: 'Expression', scoreLabel: 'Expressions right',
  kinds: [],
  topics: {
    dur: 'Duración · hace, desde, desde hace, durante',
    llevar: 'Llevar y hace … que · llevo dos años aquí',
    when: 'Cuándo · el lunes, en mayo, a las tres',
    fut: 'Futuro y límites · dentro de, hasta, a partir de'
  },
  levels: { dur: 'A2', llevar: 'B1', when: 'A1', fut: 'B1' },
  subs: {
    dur: [['hace', 'hace: ago', 'hace'], ['desde', 'desde and desde hace', 'desde desdehace'], ['durante', 'durante', 'durante']],
    when: [['days', 'el lunes, los lunes, el fin de semana', 'w_dias'], ['months', 'en mayo, en 2020, el 3 de mayo', 'w_meses w_fecha'], ['clock', 'a las tres, por la mañana, de noche', 'w_hora w_parte']]
  },
  opts: {
    hace: { name: 'hace · ago', use: 'hace + amount of time, with a past tense: llegué hace dos años, lo vi hace un rato' },
    desde: { name: 'desde · since', use: 'desde + a point in time, for something still true: vivo aquí desde 2019, desde el lunes, desde que era niño' },
    desdehace: { name: 'desde hace · for (still going)', use: 'desde hace + amount of time, with the present, for something still going on: vivo aquí desde hace dos años' },
    durante: { name: 'durante · for, during', use: 'a period from start to end: viví en Roma durante dos años, durante las vacaciones. Often left out: viví allí dos años' },
    haceque: { name: 'hace … que · it’s been … since', use: 'hace + time + que + present (still going) or past: hace dos años que vivo aquí, hace un mes que no lo veo' },
    llevar: { name: 'llevar + gerundio · have been doing', use: 'llevar + amount of time + gerund: llevo dos años estudiando español; llevar + time + place: llevo un mes en Madrid' },
    el: { name: 'el · on (one day)', use: 'el + day or date: el lunes, el 5 de mayo, el fin de semana. No preposition' },
    los: { name: 'los · on (every)', use: 'los + day for a habit: los lunes, los fines de semana' },
    en: { name: 'en · in', use: 'months, seasons and years: en mayo, en verano, en 2010; also en Navidad, en Semana Santa' },
    a: { name: 'a · at', use: 'the clock time: a las tres, a mediodía, a medianoche; also al día siguiente' },
    por: { name: 'por · in (part of the day)', use: 'por la mañana, por la tarde, por la noche (without an exact time)' },
    de: { name: 'de · in, at (with a time)', use: 'after an exact time: a las ocho de la mañana; also de día, de noche, de pequeño' },
    dentro: { name: 'dentro de · in (from now)', use: 'how long from now until something happens: vuelvo dentro de diez minutos, la boda es dentro de un mes' },
    entime: { name: 'en · in (taking)', use: 'how long something takes: lo hice en una hora, aprendió a nadar en un verano' },
    hasta: { name: 'hasta · until', use: 'up to a moment: hasta las ocho, hasta mañana, hasta que vuelvas' },
    apartir: { name: 'a partir de · from … on', use: 'starting at a moment and going on: a partir del lunes, a partir de ahora' }
  },
  rules: {
    hace: ['hace: ago', 'hace + amount of time comes with a past tense and means ago: llegué a España hace tres años, te llamé hace un rato. It can also go first: hace un año, cambié de trabajo.', 'Me mudé aquí hace tres años.'],
    desde: ['desde: since a point in time', 'desde + a date, a day, a moment or que + verb, for something that started then: vivo en Madrid desde 2019, no como carne desde enero, trabajo aquí desde que terminé la carrera.', 'Estoy aquí desde las ocho.'],
    desdehace: ['desde hace: for, and still going', 'desde hace + amount of time, with the present tense, for something that began in the past and is still true: estudio español desde hace dos años. English uses I have been … for.', 'Vivimos en Málaga desde hace diez años.'],
    durante: ['durante: for a finished period', 'durante + a period, for something from start to end, often finished: viví en París durante cinco años, durante las vacaciones. It can be left out: estuve allí dos semanas.', 'Durante el verano trabajé en un hotel.'],
    haceque: ['hace … que', 'hace + amount of time + que + present: something has been going on for that long (hace dos años que estudio español). With a negative: hace un mes que no lo veo (I haven’t seen him for a month). With the past: hace un año que se fue (he left a year ago).', 'Hace mucho tiempo que no te veo.'],
    llevar: ['llevar + time + gerund', 'llevar in the present + amount of time + gerund says how long something has been going on: llevo dos horas esperando, llevamos un año viviendo aquí. With a place or state, no gerund: llevo un mes en Madrid. Negative: llevo un año sin fumar.', 'Llevo tres años estudiando español.'],
    w_dias: ['Days: el lunes, los lunes', 'Days take the article, never en: el lunes (this Monday, on Monday), los lunes (on Mondays, every Monday), el fin de semana, los fines de semana.', 'Los sábados juego al tenis.'],
    w_meses: ['Months, seasons and years: en', 'en + month, season or year: en mayo, en invierno, en 2010, en el siglo XX. Also en Navidad, en Semana Santa.', 'Mi cumpleaños es en marzo.'],
    w_fecha: ['Dates: el 5 de mayo', 'A date takes el and de: el 5 de mayo, el 1 de enero de 2020. Hoy es 3 de abril (no article after es).', 'Nací el 12 de octubre.'],
    w_hora: ['The time: a las …', 'At a time: a la una, a las tres, a las ocho y media, a mediodía. What time is it?: ¿qué hora es? — son las tres (ser, without a).', 'La película empieza a las nueve.'],
    w_parte: ['Parts of the day: por la mañana, de la mañana', 'Without a clock time: por la mañana, por la tarde, por la noche. After a clock time: a las ocho de la mañana, a las diez de la noche. de día = by day, de noche = at night.', 'Por la mañana trabajo en casa.'],
    dentro: ['dentro de: in (from now)', 'dentro de + amount of time says when something will happen, counting from now: el tren sale dentro de diez minutos, nos vemos dentro de una semana.', 'Vuelvo dentro de un rato.'],
    entime: ['en: in (time taken)', 'en + amount of time says how long something takes or took: hice el examen en una hora, se puede ir de Madrid a Sevilla en dos horas y media.', 'Terminé el libro en dos días.'],
    hasta: ['hasta: until', 'hasta + a moment: la tienda está abierta hasta las nueve, hasta mañana, hasta el lunes. hasta que + subjunctive for the future: espera hasta que llegue.', 'Trabajo hasta las seis.'],
    apartir: ['a partir de: from … on', 'a partir de + a moment, for something that starts then and goes on: a partir del lunes, a partir de ahora, a partir de mañana.', 'A partir de ahora, no como dulces.']
  },
  data: `
dur|Me mudé a Madrid ___ tres años.|I moved to Madrid three years ago.||hace;desde;desdehace;durante|hace|hace;desde;desde hace;durante||hace|Me mudé|
dur|Vivo en Madrid ___ 2019.|I’ve lived in Madrid since 2019.||hace;desde;desdehace;durante|desde|desde;hace;desde hace;durante||desde|Vivo|
dur|Estudio español ___ dos años.|I’ve been studying Spanish for two years.||hace;desde;desdehace;durante|desdehace|desde hace;desde;hace;durante||desdehace|Estudio|
dur|Viví en Roma ___ cinco años, pero volví a España.|I lived in Rome for five years, but I came back to Spain.||hace;desde;desdehace;durante|durante|durante;desde hace;desde;hace||durante|pero volví|
dur|Te llamé ___ media hora, pero no contestaste.|I called you half an hour ago, but you didn’t answer.||hace;desde;desdehace;durante|hace|hace;desde;desde hace;durante||hace|Te llamé|
dur|No como carne ___ enero.|I haven’t eaten meat since January.||hace;desde;desdehace;durante|desde|desde;hace;desde hace;en||desde|No como carne|
dur|Trabajamos juntos ___ mucho tiempo.|We’ve been working together for a long time.||hace;desde;desdehace;durante|desdehace|desde hace;hace;desde;durante||desdehace|Trabajamos|
dur|___ las vacaciones leí cuatro novelas.|During the holidays I read four novels.||hace;desde;desdehace;durante|durante|Durante;Desde;Hace;Desde hace||durante|las vacaciones|
dur|Mi hermana se casó ___ un mes.|My sister got married a month ago.||hace;desde;desdehace;durante|hace|hace;desde hace;desde;durante||hace|se casó|
dur|Estoy en la oficina ___ las siete de la mañana.|I’ve been in the office since seven in the morning.||hace;desde;desdehace;durante|desde|desde;desde hace;hace;durante||desde|Estoy|
dur|Ana y Pablo están juntos ___ seis meses.|Ana and Pablo have been together for six months.||hace;desde;desdehace;durante|desdehace|desde hace;hace;durante;desde||desdehace|están juntos|
dur|Conozco a Luis ___ que éramos niños.|I’ve known Luis since we were children.||hace;desde;desdehace;durante|desde|desde;desde hace;hace;durante||desde|que éramos niños|
dur|Estuvimos en la playa ___ toda la tarde.|We were at the beach all afternoon.||hace;desde;desdehace;durante|durante|durante;desde;hace;desde hace||durante|Estuvimos en la playa|B1
dur|¿___ cuándo trabajas aquí?|How long have you been working here?||hace;desde;desdehace;durante|desde|Desde;Hace;Desde hace;Durante||desde|cuándo|¿Desde cuándo …? = since when, how long.|B1
llevar|___ dos horas esperando el autobús.|I’ve been waiting for the bus for two hours.|llevar (yo)|llevar;haceque|llevar|Llevo;Llevaba;Estoy;Hago||llevar|esperando|
llevar|___ dos años que vivo en Barcelona.|I’ve been living in Barcelona for two years.||llevar;haceque|haceque|Hace;Llevo;Desde;Desde hace||haceque|que vivo|
llevar|Llevamos un año ___ español juntos.|We’ve been learning Spanish together for a year.|aprender|llevar;haceque|llevar|aprendiendo;aprender;aprendido;aprendemos||llevar|Llevamos un año|
llevar|Hace mucho tiempo que no ___.|I haven’t seen you for a long time.|verte|llevar;haceque|haceque|te veo;te vi;te ver;viéndote||haceque|Hace mucho tiempo que no|
llevar|Mi padre lleva cinco años ___ fumar.|My father hasn’t smoked for five years.|no fumar|llevar;haceque|llevar|sin;no;sin que;nada||llevar|lleva cinco años|llevar + time + sin + infinitive = to have not done something for …
llevar|¿Cuánto tiempo ___ en España?|How long have you been in Spain?|llevar (tú)|llevar;haceque|llevar|llevas;haces;estás llevando;llevaste||llevar|Cuánto tiempo|
llevar|___ tres meses que no llueve.|It hasn’t rained for three months.||llevar;haceque|haceque|Hace;Lleva;Desde;Durante||haceque|que no llueve|
llevar|Cuando la conocí, ella ___ diez años trabajando en el banco.|When I met her, she had been working at the bank for ten years.|llevar|llevar;haceque|llevar|llevaba;llevó;lleva;hacía||llevar|Cuando la conocí|In the past, llevar goes into the imperfecto: llevaba.|B2
llevar|Los niños llevan toda la tarde ___ a la consola.|The children have been playing on the console all afternoon.|jugar|llevar;haceque|llevar|jugando;jugar;jugado;juegan||llevar|llevan toda la tarde|
llevar|Hace una semana que ___ a vivir con nosotros.|She came to live with us a week ago.|venir|llevar;haceque|haceque|vino;viene;venía;venido||haceque|Hace una semana que|With a past tense, hace … que means ago.|B2
when|___ lunes tengo clase de inglés.|On Monday I have an English class.||el;los;en;a|el|El;En el;Los;En||w_dias|tengo clase|
when|___ sábados vamos al mercado.|On Saturdays we go to the market.||el;los;en;a|los|Los;En los;El;Los días||w_dias|vamos al mercado|
when|Mi cumpleaños es ___ marzo.|My birthday is in March.||el;los;en;a|en|en;el;a;por||w_meses|Mi cumpleaños es|
when|La clase empieza ___ las nueve.|The class starts at nine.||el;los;en;a|a|a;en;por;de||w_hora|empieza|
when|___ la mañana voy al gimnasio.|In the morning I go to the gym.||por;de;en;a|por|Por;De;En;A||w_parte|voy al gimnasio|
when|Me levanto a las siete ___ la mañana.|I get up at seven in the morning.||por;de;en;a|de|de;por;en;a||w_parte|a las siete|After an exact time: de la mañana.
when|Nací ___ 1995.|I was born in 1995.||el;los;en;a|en|en;el;a;de||w_meses|Nací|
when|La boda es ___ 15 de junio.|The wedding is on the 15th of June.||el;los;en;a|el|el;en;en el;a||w_fecha|La boda es|
when|___ verano siempre vamos a la playa.|In summer we always go to the beach.||el;los;en;a|en|En;El;Por;A||w_meses|siempre vamos|
when|Nos vemos ___ fin de semana.|See you at the weekend.||el;los;en;a|el|el;en el;en;al||w_dias|Nos vemos|
when|¿Qué hora es? — ___ las dos y media.|What time is it? — It’s half past two.||el;los;en;a|a|Son;A;Es;Están||w_hora|Qué hora es|Telling the time: son las dos (ser, no a).|A2
when|___ Navidad cenamos con toda la familia.|At Christmas we have dinner with the whole family.||el;los;en;a|en|En;A;Por;El||w_meses|cenamos|A2
when|El restaurante cierra ___ medianoche.|The restaurant closes at midnight.||el;los;en;a|a|a;en;por;de||w_hora|cierra|A2
when|Me gusta conducir ___ noche, hay menos tráfico.|I like driving at night, there’s less traffic.||por;de;en;a|de|de;en;a la;por||w_parte|hay menos tráfico|de noche = at night (in general); por la noche = in the evening, tonight.|B1
fut|El tren sale ___ diez minutos.|The train leaves in ten minutes.||dentro;entime;hasta;apartir|dentro|dentro de;desde;hasta;a partir de||dentro|sale|
fut|Hice el examen ___ una hora.|I did the exam in an hour.||dentro;entime;hasta;apartir|entime|en;dentro de;hasta;desde||entime|Hice el examen|
fut|La tienda está abierta ___ las nueve.|The shop is open until nine.||dentro;entime;hasta;apartir|hasta|hasta;dentro de;a partir de;en||hasta|está abierta|
fut|___ lunes, el horario cambia.|From Monday on, the timetable changes.||dentro;entime;hasta;apartir|apartir|A partir del;Dentro del;Hasta el;En el||apartir|el horario cambia|
fut|Nos vemos ___ una semana.|See you in a week.||dentro;entime;hasta;apartir|dentro|dentro de;en dentro;hasta;durante||dentro|Nos vemos|
fut|___ ahora, no como dulces.|From now on, I’m not eating sweets.||dentro;entime;hasta;apartir|apartir|A partir de;Dentro de;Hasta;Desde hace||apartir|no como dulces|
fut|Se puede ir de Madrid a Sevilla ___ dos horas y media.|You can get from Madrid to Seville in two and a half hours.||dentro;entime;hasta;apartir|entime|en;dentro de;hasta;a partir de||entime|Se puede ir|
fut|Espérame aquí ___ que vuelva.|Wait for me here until I come back.||dentro;entime;hasta;apartir|hasta|hasta;dentro de;a partir de;en||hasta|que vuelva|
fut|¡___ mañana!|See you tomorrow!||dentro;entime;hasta;apartir|hasta|Hasta;Dentro de;A partir de;En||hasta|mañana|
fut|Los resultados estarán listos ___ dos semanas.|The results will be ready in two weeks.||dentro;entime;hasta;apartir|dentro|dentro de;hasta;a partir de;desde||dentro|estarán listos|
`
});
