/* Avanzado (B2–C1): the passive and impersonal se, reported speech, verb phrases (acabar de, volver a,
   seguir + gerund), the future and conditional of probability, and verbs of change (ponerse, volverse, hacerse,
   quedarse). Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-adv', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    pas: 'Pasiva y se · fue construido, se venden pisos',
    indir: 'Estilo indirecto · dijo que vendría',
    peri: 'Perífrasis · acabar de, volver a, seguir + gerundio',
    prob: 'Probabilidad · estará en casa, serían las tres',
    cambio: 'Verbos de cambio · ponerse, volverse, hacerse, quedarse'
  },
  levels: { pas: 'B2', indir: 'B2', peri: 'B1', prob: 'B2', cambio: 'C1' },
  subs: {
    pas: [['ser', 'ser + participle', 'pas_ser'], ['se', 'se vende, se venden; se vive', 'pas_se pas_imp'], ['estar', 'está cerrado: the result', 'pas_estar']],
    indir: [['tense', 'Tense changes', 'ind_pres ind_fut ind_past'], ['q', 'Questions and orders', 'ind_q ind_order']],
    peri: [['inf', 'acabar de, volver a, dejar de, ponerse a', 'per_acabar per_volver per_dejar per_poner'], ['ger', 'seguir, llevar, ir + gerund', 'per_seguir']]
  },
  opts: {
    ser: { name: 'ser + participio · passive', use: 'ser + participle that agrees with the subject, often with por: la catedral fue construida en el siglo XIII. Mostly written' },
    estar: { name: 'estar + participio · state', use: 'the result of an action: la puerta está cerrada, la casa ya está vendida' },
    se: { name: 'se pasiva · se + verb', use: 'the everyday passive: se + verb that agrees with the thing: se vende piso, se venden pisos, se habla español' },
    seimp: { name: 'se impersonal · one, people', use: 'se + third person singular with no subject: se vive bien aquí, se busca a dos camareros' },
    pres: { name: 'presente · present', use: 'reporting with a present verb (dice que), the tense doesn’t change: dice que está cansado' },
    imperf: { name: 'imperfecto · imperfect', use: 'dijo que + present → imperfect: «estoy cansado» → dijo que estaba cansado' },
    cond: { name: 'condicional · conditional', use: 'dijo que + future → conditional: «vendré» → dijo que vendría' },
    plusc: { name: 'pluscuamperfecto · pluperfect', use: 'dijo que + indefinido or perfecto → pluperfect: «lo he visto» → dijo que lo había visto' },
    impsubj: { name: 'imperfecto de subjuntivo · imperfect subjunctive', use: 'a reported order or request in the past: «ven» → me dijo que fuera' },
    si: { name: 'si · whether', use: 'a reported yes/no question: «¿vienes?» → me preguntó si iba' },
    inf: { name: 'perífrasis + infinitivo', use: 'acabar de (have just), volver a (again), dejar de (stop), ponerse a (start), estar a punto de (be about to), tener que, deber' },
    ger: { name: 'perífrasis + gerundio', use: 'seguir (still, keep on), llevar (have been … for), ir (gradually), estar (be doing)' },
    fut: { name: 'futuro · probably now', use: 'a guess about the present: estará en casa (he’s probably at home), tendrá unos treinta años' },
    futp: { name: 'futuro compuesto · probably has', use: 'a guess about the recent past: habrá salido (he’s probably gone out)' },
    condp: { name: 'condicional · probably then', use: 'a guess about the past: serían las tres (it must have been about three)' },
    ponerse: { name: 'ponerse · a sudden change of mood or look', use: 'ponerse + adjective for a quick, temporary change: ponerse rojo, nervioso, triste, enfermo, contento' },
    volverse: { name: 'volverse · a deep change of character', use: 'volverse + adjective for a lasting change, often negative: volverse loco, egoísta, desconfiado' },
    hacerse: { name: 'hacerse · a change by effort or time', use: 'hacerse + noun or adjective for a change one works at or that comes with time: hacerse rico, médico, famoso, mayor, vegetariano' },
    quedarse: { name: 'quedarse · the state that results', use: 'quedarse + adjective for the state left after something: quedarse sordo, ciego, viudo, embarazada, sorprendido, solo' },
    convertirse: { name: 'convertirse en · become (a different thing)', use: 'convertirse en + noun: a complete transformation: el pueblo se convirtió en una ciudad' }
  },
  rules: {
    pas_ser: ['ser + participle: the passive', 'The passive with ser is mostly written (news, history): la catedral fue construida en 1250, los ladrones fueron detenidos por la policía. The participle agrees with the subject.', 'El puente fue inaugurado en 1992.'],
    pas_se: ['se + verb: the everyday passive', 'In speech, Spanish prefers se + verb, which agrees with the thing: se vende piso, se venden pisos, aquí se habla inglés, se alquilan bicicletas.', 'En esta tienda se venden libros de segunda mano.'],
    pas_imp: ['se + singular: people, one', 'With no thing to agree with, se + singular verb means people in general: se vive bien en esta ciudad, se come muy bien aquí, ¿cómo se va a la estación? Before a person with a: se busca a dos camareros.', '¿Cómo se dice “thank you” en español?'],
    pas_estar: ['estar + participle: the result', 'estar + participle describes the state after an action: la puerta está cerrada (someone closed it), la cena ya está preparada, el museo está cerrado los lunes.', 'Cuando llegamos, la tienda ya estaba cerrada.'],
    ind_pres: ['Reporting: present → imperfect', 'When the reporting verb is in the past (dijo, contó, explicó), the present becomes the imperfect: «estoy cansado» → dijo que estaba cansado. With dice que (present), nothing changes.', 'Me dijo que estaba cansada.'],
    ind_fut: ['Reporting: future → conditional', '«Vendré mañana» → dijo que vendría al día siguiente. «Voy a llamar» → dijo que iba a llamar.', 'Me prometió que me llamaría.'],
    ind_past: ['Reporting: past → pluperfect', 'The indefinido and the perfecto usually become the pluperfect: «he terminado» → dijo que había terminado; «lo vi ayer» → dijo que lo había visto el día anterior.', 'Dijo que había perdido las llaves.'],
    ind_q: ['Reporting questions', 'A yes/no question takes si: «¿Vienes?» → me preguntó si iba. A question word stays, with its accent: «¿Dónde vives?» → me preguntó dónde vivía.', 'Me preguntó si tenía hermanos.'],
    ind_order: ['Reporting orders and requests', 'An imperative becomes que + subjunctive: present after a present verb (me dice que venga), imperfect after a past verb («ven» → me dijo que fuera, me pidió que lo ayudara).', 'Mi madre me dijo que ordenara mi habitación.'],
    per_acabar: ['acabar de + infinitive: have just', 'acabar de + infinitive = have just done: acabo de llegar (I have just arrived), acababa de salir (she had just left).', 'Acabo de hablar con tu madre.'],
    per_volver: ['volver a + infinitive: again', 'volver a + infinitive = to do something again: no volveré a hacerlo, ¿puedes volver a explicarlo?', 'Mañana vuelvo a llamarte.'],
    per_dejar: ['dejar de + infinitive: stop', 'dejar de + infinitive = to stop doing something: he dejado de fumar, no dejes de visitarnos (be sure to visit us).', 'Mi padre dejó de fumar hace años.'],
    per_poner: ['ponerse a, estar a punto de', 'ponerse a + infinitive = to start doing something suddenly: se puso a llorar. estar a punto de + infinitive = to be about to: estaba a punto de salir.', 'De repente se puso a llover.'],
    per_seguir: ['seguir + gerund: still, keep on', 'seguir + gerund = to still be doing, keep doing (never seguir + infinitive): sigo viviendo en Madrid, sigue lloviendo. ir + gerund = gradually: el tiempo va mejorando.', 'Mis padres siguen viviendo en el pueblo.'],
    prob_fut: ['The future of probability: now', 'The future expresses a guess about the present: ¿dónde está Ana? — Estará en casa (she’s probably at home). ¿Qué hora es? — Serán las cinco. Tendrá unos cuarenta años.', 'No contesta: estará durmiendo.'],
    prob_futp: ['The future perfect of probability: just now', 'habrá + participle guesses about something that has just happened: no ha llegado; habrá perdido el autobús (he has probably missed the bus).', 'Juan no ha venido: se habrá olvidado.'],
    prob_cond: ['The conditional of probability: then', 'The conditional guesses about the past: ¿qué hora era cuando llegó? — Serían las tres. Tendría unos veinte años cuando se casó.', 'Cuando llegué serían las once.'],
    cam_poner: ['ponerse: a quick change', 'ponerse + adjective for a sudden, usually temporary change in mood, health or looks: se puso rojo, me pongo nervioso, se puso enfermo, se pone muy contenta.', 'Siempre me pongo nervioso antes de un examen.'],
    cam_volver: ['volverse: a change of character', 'volverse + adjective for a deep, often unexpected and lasting change: se ha vuelto muy egoísta, volverse loco.', 'Desde que es rico, se ha vuelto muy arrogante.'],
    cam_hacer: ['hacerse: a change by effort or time', 'hacerse + noun or adjective for a change that comes from effort, choice or time: se hizo médico, hacerse rico, hacerse mayor, me he hecho vegetariano.', 'Mi primo se hizo famoso con su primera novela.'],
    cam_quedar: ['quedarse: the resulting state', 'quedarse + adjective for the state left after an event, often a loss: quedarse sordo, ciego, viudo, sin trabajo, embarazada; and reactions: me quedé sorprendido, se quedó callado.', 'Se quedó sin trabajo el año pasado.'],
    cam_convertir: ['convertirse en: become something else', 'convertirse en + noun for a complete transformation: el pueblo se convirtió en una gran ciudad, el agua se convierte en hielo.', 'La fábrica se convirtió en un museo.']
  },
  data: `
pas|La catedral ___ en el siglo XIII.|The cathedral was built in the 13th century.|construir|ser;estar;se|ser|fue construida;fue construido;está construida;se construyó de||pas_ser|en el siglo XIII|
pas|En esta tienda ___ libros de segunda mano.|Second-hand books are sold in this shop.|vender|ser;estar;se|se|se venden;se vende;son vendido;venden se||pas_se|libros de segunda mano|
pas|Aquí ___ muy bien.|You eat very well here.|comer|ser;estar;se;seimp|seimp|se come;se comen;es comido;está comido||pas_imp|Aquí|
pas|Cuando llegamos, el museo ya ___.|When we arrived, the museum was already closed.|cerrar|ser;estar;se|estar|estaba cerrado;era cerrado;se cerraba;estaba cerrada||pas_estar|ya|
pas|Los ladrones ___ por la policía.|The thieves were arrested by the police.|detener|ser;estar;se|ser|fueron detenidos;fueron detenido;estaban detenidos;se detuvieron por||pas_ser|por la policía|
pas|___ piso en el centro.|Flat for sale in the centre.|vender|ser;estar;se|se|Se vende;Se venden;Es vendido;Vende se||pas_se|piso en el centro|
pas|¿Cómo ___ “thank you” en español?|How do you say “thank you” in Spanish?|decir|ser;estar;se;seimp|seimp|se dice;se dicen;es dicho;está dicho||pas_imp|en español|
pas|En este restaurante ___ dos camareros.|Two waiters are wanted at this restaurant.|buscar|ser;estar;se;seimp|seimp|se busca a;se buscan a;se buscan;son buscados||pas_imp|dos camareros|With people: se + singular + a: se busca a dos camareros.|C1
pas|La cena ya ___: podemos comer.|Dinner is ready: we can eat.|preparar|ser;estar;se|estar|está preparada;es preparada;se prepara;está preparado||pas_estar|podemos comer|
pas|El Guernica ___ por Picasso en 1937.|Guernica was painted by Picasso in 1937.|pintar|ser;estar;se|ser|fue pintado;fue pintada;estaba pintado;se pintó por||pas_ser|por Picasso|
pas|En España ___ mucho aceite de oliva.|A lot of olive oil is produced in Spain.|producir|ser;estar;se|se|se produce;se producen;es producida;produce se||pas_se|aceite de oliva|
pas|___ muy bien en esta ciudad.|Life is good in this city.|vivir|ser;estar;se;seimp|seimp|Se vive;Se viven;Es vivido;Está vivido||pas_imp|en esta ciudad|
indir|«Estoy cansado». → Me dijo que ___ cansado.|“I’m tired.” → He told me he was tired.|estar|pres;imperf;cond;plusc|imperf|estaba;está;estaría;había estado||ind_pres|Me dijo que|
indir|«Vendré mañana». → Dijo que ___ al día siguiente.|“I’ll come tomorrow.” → He said he would come the next day.|venir|pres;imperf;cond;plusc|cond|vendría;vendrá;venía;viniera||ind_fut|Dijo que|
indir|«He perdido las llaves». → Dijo que ___ las llaves.|“I’ve lost my keys.” → She said she had lost her keys.|perder|pres;imperf;cond;plusc|plusc|había perdido;ha perdido;perdía;perdería||ind_past|Dijo que|
indir|«¿Tienes hermanos?» → Me preguntó ___ hermanos.|“Do you have brothers and sisters?” → She asked me if I had brothers and sisters.|tener|si;pres;imperf|si|si tenía;que tenía;si tengo;qué tenía||ind_q|Me preguntó|
indir|«¿Dónde vives?» → Me preguntó dónde ___.|“Where do you live?” → He asked me where I lived.|vivir|pres;imperf;cond|imperf|vivía;vivo;viviría;viviera||ind_q|Me preguntó dónde|
indir|«Ordena tu habitación». → Mi madre me dijo que ___ mi habitación.|“Tidy your room.” → My mother told me to tidy my room.|ordenar|impsubj;imperf;cond|impsubj|ordenara;ordenaba;ordenaría;ordena||ind_order|Mi madre me dijo que|
indir|«Llámame». → Me pide que la ___.|“Call me.” → She’s asking me to call her.|llamar|impsubj;pres;imperf|pres|llame;llamara;llamo;llamaba||ind_order|Me pide que|After a present verb: present subjunctive.
indir|«Voy a llegar tarde». → Dijo que ___ a llegar tarde.|“I’m going to be late.” → He said he was going to be late.|ir|pres;imperf;cond;plusc|imperf|iba;va;fue;iría||ind_fut|Dijo que|
indir|«Vi a tu hermano ayer». → Me contó que ___ a mi hermano el día anterior.|“I saw your brother yesterday.” → She told me she had seen my brother the day before.|ver|pres;imperf;cond;plusc|plusc|había visto;vio;veía;vería||ind_past|el día anterior|
indir|«Hace frío». → Dice que ___ frío.|“It’s cold.” → He says it’s cold.|hacer|pres;imperf;cond;plusc|pres|hace;hacía;haría;había hecho||ind_pres|Dice que|With dice (present), the tense doesn’t change.
indir|«¿Puedes ayudarme?» → Me preguntó si ___ ayudarlo.|“Can you help me?” → He asked me if I could help him.|poder|pres;imperf;cond;plusc|imperf|podía;puedo;había podido;pude||ind_q|Me preguntó si|podría is also possible here.|C1
indir|«No toques nada». → El guía nos pidió que no ___ nada.|“Don’t touch anything.” → The guide asked us not to touch anything.|tocar|impsubj;imperf;cond|impsubj|tocáramos;tocábamos;toquemos;tocaríamos||ind_order|nos pidió que no|
peri|___ llegar a casa: dame cinco minutos.|I’ve just got home: give me five minutes.|have just|inf;ger|inf|Acabo de;Termino de;Vuelvo a;Dejo de||per_acabar|dame cinco minutos|
peri|No ___ hacerlo, te lo prometo.|I won’t do it again, I promise.|again|inf;ger|inf|volveré a;acabaré de;dejaré de;seguiré||per_volver|te lo prometo|
peri|Mi padre ___ fumar hace dos años.|My father stopped smoking two years ago.|stop|inf;ger|inf|dejó de;acabó de;volvió a;se puso a||per_dejar|hace dos años|
peri|¿Todavía ___ en el mismo piso?|Are you still living in the same flat?|still|inf;ger|ger|sigues viviendo;sigues vivir;sigues a vivir;vuelves a vivir||per_seguir|Todavía|
peri|De repente, el niño ___ llorar.|Suddenly the child started crying.|start suddenly|inf;ger|inf|se puso a;se puso de;dejó de;acabó de||per_poner|De repente|
peri|Estábamos ___ salir cuando sonó el teléfono.|We were about to go out when the phone rang.|be about to|inf;ger|inf|a punto de;punto de;por punto de;a punto a||per_poner|cuando sonó el teléfono|
peri|Lleva toda la mañana ___.|It’s been raining all morning.|llover|inf;ger|ger|lloviendo;llover;a llover;llovido||per_seguir|toda la mañana|
peri|Poco a poco ___ entendiendo el sistema.|Little by little I’m getting to understand the system.|ir (yo)|inf;ger|ger|voy;vengo;sigo a;acabo de||per_seguir|Poco a poco|ir + gerund: a gradual process.|B2
peri|¿Puedes ___ explicarlo? No lo he entendido.|Can you explain it again? I didn’t understand.|again|inf;ger|inf|volver a;acabar de;dejar de;seguir||per_volver|No lo he entendido|
peri|No ___ visitarnos cuando vengas a Madrid.|Be sure to visit us when you come to Madrid.|be sure to|inf;ger|inf|dejes de;acabes de;vuelvas a;sigas||per_dejar|cuando vengas|no dejes de + infinitive = don’t fail to, be sure to.|B2
peri|El tren ___ salir: ¡corre!|The train is about to leave: run!|be about to|inf;ger|inf|está a punto de;acaba de;vuelve a;deja de||per_poner|corre|
peri|Aunque se lo dije, ___ hablando por el móvil.|Even though I told him, he kept on talking on his phone.|keep on|inf;ger|ger|siguió;dejó de;volvió a;acabó||per_seguir|hablando|
prob|No contesta al teléfono: ___ durmiendo.|She’s not answering the phone: she’s probably asleep.|estar|fut;futp;condp|fut|estará;estaría;habrá estado;esté||prob_fut|No contesta|
prob|¿Cuántos años tiene? — No sé, ___ unos cuarenta.|How old is he? — I don’t know, about forty.|tener|fut;futp;condp|fut|tendrá;tendría;habrá tenido;tenga||prob_fut|No sé|
prob|Juan no ha llegado: ___ el autobús.|Juan hasn’t arrived: he’s probably missed the bus.|perder|fut;futp;condp|futp|habrá perdido;perderá;perdería;habría perdido||prob_futp|no ha llegado|
prob|Cuando llegué a casa ___ las once.|When I got home it must have been about eleven.|ser|fut;futp;condp|condp|serían;serán;habrán sido;fueran||prob_cond|Cuando llegué|
prob|¿Dónde están las llaves? — Las ___ en el coche.|Where are the keys? — You’ve probably left them in the car.|dejar (tú)|fut;futp;condp|futp|habrás dejado;dejarás;dejarías;hayas dejado||prob_futp|Dónde están las llaves|
prob|¿Qué hora es? — No sé, ___ las cinco.|What time is it? — I don’t know, it must be about five.|ser|fut;futp;condp|fut|serán;serían;habrán sido;sean||prob_fut|No sé|
prob|Mi abuela ___ veinte años cuando se casó.|My grandmother must have been about twenty when she got married.|tener|fut;futp;condp|condp|tendría;tendrá;habrá tenido;tuviera||prob_cond|cuando se casó|
prob|Ana está muy contenta: ___ el examen.|Ana is very happy: she must have passed the exam.|aprobar|fut;futp;condp|futp|habrá aprobado;aprobará;aprobaría;haya aprobado||prob_futp|está muy contenta|
prob|Anoche no vino a cenar; ___ mucho trabajo.|He didn’t come to dinner last night; he probably had a lot of work.|tener|fut;futp;condp|condp|tendría;tendrá;habrá tenido;tuviera||prob_cond|Anoche|C1
cambio|Siempre me ___ nervioso antes de un examen.|I always get nervous before an exam.|verb of change|ponerse;volverse;hacerse;quedarse|ponerse|pongo;vuelvo;hago;quedo||cam_poner|antes de un examen|
cambio|Desde que gana tanto dinero, se ha ___ muy arrogante.|Since he’s been earning so much money, he’s become very arrogant.|verb of change|ponerse;volverse;hacerse;quedarse|volverse|vuelto;puesto;hecho;quedado||cam_volver|se ha|
cambio|Mi primo se ___ médico después de muchos años de estudio.|My cousin became a doctor after many years of study.|verb of change|ponerse;volverse;hacerse;quedarse|hacerse|hizo;puso;volvió;quedó||cam_hacer|después de muchos años de estudio|
cambio|Con la explosión, se ___ sordo de un oído.|With the explosion, he went deaf in one ear.|verb of change|ponerse;volverse;hacerse;quedarse|quedarse|quedó;puso;hizo;volvió||cam_quedar|Con la explosión|
cambio|Cuando le dije que la quería, se ___ roja.|When I told her I loved her, she went red.|verb of change|ponerse;volverse;hacerse;quedarse|ponerse|puso;volvió;hizo;quedó||cam_poner|Cuando le dije|
cambio|Con tanto ruido, me voy a ___ loco.|With all this noise, I’m going to go mad.|verb of change|ponerse;volverse;hacerse;quedarse|volverse|volver;poner;hacer;quedar||cam_volver|tanto ruido|volverse loco is fixed: to go mad.
cambio|El año pasado se ___ sin trabajo.|Last year he lost his job.|verb of change|ponerse;volverse;hacerse;quedarse|quedarse|quedó;puso;hizo;volvió||cam_quedar|sin trabajo|
cambio|Nos estamos ___ mayores.|We’re getting old.|verb of change|ponerse;volverse;hacerse;quedarse|hacerse|haciendo;poniendo;volviendo;quedando||cam_hacer|mayores|
cambio|El pequeño pueblo se ___ en una gran ciudad.|The small village became a big city.|verb of change|ponerse;volverse;hacerse;convertirse|convertirse|convirtió;hizo;volvió;puso||cam_convertir|en una gran ciudad|
cambio|Al ver el regalo, se ___ muy contenta.|When she saw the present, she got very happy.|verb of change|ponerse;volverse;hacerse;quedarse|ponerse|puso;hizo;volvió;convirtió||cam_poner|Al ver el regalo|
cambio|Me ___ vegetariano hace tres años.|I became a vegetarian three years ago.|verb of change|ponerse;volverse;hacerse;quedarse|hacerse|hice;puse;volví;quedé||cam_hacer|hace tres años|
cambio|Cuando oyó la noticia, se ___ callado.|When he heard the news, he went quiet.|verb of change|ponerse;volverse;hacerse;quedarse|quedarse|quedó;puso;hizo;volvió||cam_quedar|Cuando oyó la noticia|
`
});
