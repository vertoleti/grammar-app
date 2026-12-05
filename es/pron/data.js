/* Pronombres: lo or le, gustar and similar verbs, se lo, where pronouns go, and relative pronouns.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-pron', step1: 'Which pronoun?', step1Short: 'Pronoun', scoreLabel: 'Pronouns right',
  kinds: [],
  topics: {
    od: 'Lo, la o le · Direct or indirect object',
    gustar: 'Gustar y parecidos · me gusta, le encantan',
    dos: 'Dos pronombres · me lo, se lo',
    pos: 'Posición · lo quiero comprar, dímelo',
    rel: 'Relativos · que, quien, donde, cuyo'
  },
  levels: { od: 'A2', gustar: 'A1', dos: 'B1', pos: 'B1', rel: 'B1' },
  subs: {
    od: [['od', 'lo, la, los, las', 'od'], ['oi', 'le, les', 'oi'], ['dup', 'le … a Juan', 'oi_dup']],
    gustar: [['num', 'gusta or gustan', 'gus_num'], ['who', 'me, te, le, nos, os, les', 'gus_pron']],
    dos: [['me', 'me lo, te la', 'dos_me'], ['se', 'le lo → se lo', 'dos_se']],
    pos: [['inf', 'With an infinitive or gerund', 'pos_inf'], ['imp', 'With an imperative', 'pos_imp']],
    rel: [['que', 'que and quien', 'rel_que rel_quien'], ['donde', 'donde and lo que', 'rel_donde rel_lo'], ['cuyo', 'cuyo, el que', 'rel_cuyo rel_prep']]
  },
  opts: {
    od: { name: 'complemento directo · direct object', use: 'lo, la, los, las: the person or thing that receives the action directly: lo veo, la compro, los llamo' },
    oi: { name: 'complemento indirecto · indirect object', use: 'le, les: to or for someone: le doy el libro, les escribo, le gusta' },
    se: { name: 'se lo · le becomes se', use: 'before lo, la, los, las, le and les become se: se lo doy (to him, her, you, them)' },
    me: { name: 'me lo · first the indirect', use: 'two pronouns: the indirect (me, te, nos, os, se) comes first, then the direct: me lo das, te la traigo' },
    sing: { name: 'gusta · one thing or a verb', use: 'gusta with one thing or an infinitive: me gusta el café, me gusta bailar' },
    plur: { name: 'gustan · several things', use: 'gustan with a plural: me gustan los perros, te gustan las fresas' },
    before: { name: 'antes del verbo · before the verb', use: 'before a conjugated verb and a negative imperative: lo veo, no lo hagas; also before verb + infinitive: lo quiero ver' },
    after: { name: 'unido al verbo · attached', use: 'attached to an infinitive, a gerund or a positive imperative: quiero verlo, estoy haciéndolo, hazlo, dímelo' },
    que: { name: 'que · that, who, which', use: 'the most common relative pronoun, for people and things: el chico que vive aquí, el libro que leo' },
    quien: { name: 'quien · who (people)', use: 'for people after a preposition (la chica con quien hablo) or between commas; plural quienes' },
    donde: { name: 'donde · where', use: 'for places: la ciudad donde nací (= en la que nací)' },
    loque: { name: 'lo que · what, which', use: 'for an idea, not a noun: no sé lo que quieres; llegó tarde, lo que me molestó' },
    cuyo: { name: 'cuyo · whose', use: 'cuyo, cuya, cuyos, cuyas agree with the thing owned: el autor cuya novela leí' },
    elque: { name: 'el que, la que · after a preposition', use: 'after a preposition, for things and people: la empresa para la que trabajo, el amigo con el que vivo' }
  },
  rules: {
    od: ['Direct object: lo, la, los, las', 'The direct object pronoun replaces the person or thing that receives the action, with no preposition: ¿Ves a Juan? — Sí, lo veo. ¿Compras la leche? — Sí, la compro. It agrees in gender and number.', '¿Las llaves? No las encuentro.'],
    oi: ['Indirect object: le, les', 'le and les mean to him, to her, to you (usted), to them, for gender alike: le doy un regalo a mi madre, les escribo a mis primos. Verbs like dar, decir, enviar, preguntar, regalar take them.', 'Le he escrito un correo a mi jefe.'],
    oi_dup: ['le … a Juan: both are needed', 'Spanish usually repeats the indirect object with a pronoun, even when the person is named: le doy el libro a Juan, les he dicho a mis padres que no voy.', 'Le he regalado flores a mi madre.'],
    gus_num: ['gusta or gustan', 'With gustar, the thing liked is the subject: me gusta el chocolate (one thing), me gustan los perros (several), me gusta leer (an infinitive). The same with encantar, interesar, doler, molestar, faltar, quedar.', 'Me encantan las películas de terror.'],
    gus_pron: ['Who likes it: me, te, le, nos, os, les', 'The person who likes takes an indirect pronoun: me gusta, te gusta, le gusta, nos gusta, os gusta, les gusta. To stress or name the person, add a + person: a mí me gusta, a Ana le gusta.', 'A mis padres les gusta mucho viajar.'],
    dos_me: ['Two pronouns: indirect first', 'With two pronouns, the indirect one (me, te, nos, os) comes first, then the direct one: ¿Me das la sal? — Sí, te la doy. Nos lo han dicho.', '¿El libro? Te lo devuelvo mañana.'],
    dos_se: ['le lo → se lo', 'le and les become se before lo, la, los, las: ¿Le das el regalo a Ana? — Sí, se lo doy. Never le lo.', '¿Las fotos? Se las mando a mis padres.'],
    pos_inf: ['With an infinitive or a gerund', 'With verb + infinitive or estar + gerund, the pronoun can go before the first verb or be attached to the end: lo quiero comprar = quiero comprarlo; lo estoy haciendo = estoy haciéndolo. Never in between.', 'Tengo que llamarla esta tarde.'],
    pos_imp: ['With an imperative', 'Pronouns are attached to a positive imperative (dímelo, cómpralo, siéntate) and go before a negative one (no me lo digas, no lo compres). An accent is often needed to keep the stress: compra → cómpralo.', 'Dímelo, por favor.'],
    rel_que: ['que: that, who, which', 'que is the most common relative pronoun, for people and things: la chica que trabaja conmigo, el piso que hemos alquilado. Unlike English, it can never be left out.', 'El libro que me regalaste es muy bueno.'],
    rel_quien: ['quien: people after a preposition', 'For people after a preposition use quien or el que, la que: la amiga con quien viajo, el chico a quien llamé. Plural: quienes. Also between commas: mi tío, quien vive en Lima, …', 'La persona con quien hablé fue muy amable.'],
    rel_donde: ['donde: where', 'For places use donde (= en el que, en la que): el pueblo donde nací, la tienda donde compro el pan.', 'Esta es la casa donde vivía de niño.'],
    rel_lo: ['lo que: what, which', 'lo que refers to an idea, not to a noun: no entiendo lo que dices, lo que más me gusta es leer. It can also refer to a whole sentence: llegó tarde, lo que me enfadó.', 'Haz lo que quieras.'],
    rel_cuyo: ['cuyo: whose', 'cuyo, cuya, cuyos, cuyas means whose and agrees with the thing owned, not the owner: el escritor cuya novela leí, la mujer cuyos hijos conozco. It is mostly written.', 'Es una empresa cuyos productos se venden en todo el mundo.'],
    rel_prep: ['el que, la que after a preposition', 'After a preposition, use the article + que, agreeing with the noun: la empresa para la que trabajo, el amigo con el que viajé, los temas de los que hablamos.', 'Esta es la empresa para la que trabajo.']
  },
  data: `
od|¿Ves a Pedro? — Sí, ___ veo.|Can you see Pedro? — Yes, I can see him.|a Pedro|od;oi|od|lo;le;la;los||od|a Pedro|In much of Spain, le veo is also heard for men; lo is the standard everywhere.
od|¿Compras tú la leche? — Sí, yo ___ compro.|Are you buying the milk? — Yes, I’m buying it.|la leche|od;oi|od|la;le;lo;las||od|la leche|
od|¿Dónde están mis gafas? No ___ encuentro.|Where are my glasses? I can’t find them.|mis gafas|od;oi|od|las;les;los;la||od|mis gafas|
od|¿Has visto los informes? — No, no ___ he visto.|Have you seen the reports? — No, I haven’t seen them.|los informes|od;oi|od|los;les;las;lo||od|los informes|
od|___ doy un regalo a mi madre.|I give my mother a present.|a mi madre|od;oi|oi|Le;La;Lo;Les||oi|a mi madre|
od|___ escribo a mis primos cada mes.|I write to my cousins every month.|a mis primos|od;oi|oi|Les;Los;Le;Las||oi|a mis primos|
od|¿Qué ___ has dicho a tu jefe?|What did you tell your boss?|a tu jefe|od;oi|oi|le;lo;la;les||oi_dup|a tu jefe|
od|Mi novia es muy simpática; ___ conozco desde hace años.|My girlfriend is very nice; I’ve known her for years.|mi novia|od;oi|od|la;le;lo;les||od|conozco|
od|¿Y el pan? ¿___ has comprado?|And the bread? Have you bought it?|el pan|od;oi|od|Lo;Le;La;Los||od|el pan|
od|___ he preguntado a la profesora y no lo sabe.|I asked the teacher and she doesn’t know.|a la profesora|od;oi|oi|Le;La;Lo;Les||oi_dup|a la profesora|
od|A mis padres ___ llamo todos los domingos.|I call my parents every Sunday.|a mis padres|od;oi|od|los;les;las;le||od|llamo|llamar takes a direct object: los llamo (les llamo is also heard in Spain).|B1
od|___ he enviado un mensaje a Laura.|I’ve sent Laura a message.|a Laura|od;oi|oi|Le;La;Lo;Les||oi_dup|a Laura|
gustar|Me ___ mucho el chocolate.|I really like chocolate.|gustar|sing;plur|sing|gusta;gustan;gusto;gustas||gus_num|el chocolate|
gustar|Me ___ los perros.|I like dogs.|gustar|sing;plur|plur|gustan;gusta;gusto;gustamos||gus_num|los perros|
gustar|¿Te ___ bailar?|Do you like dancing?|gustar|sing;plur|sing|gusta;gustan;gustas;gustar||gus_num|bailar|An infinitive counts as one thing: gusta.
gustar|A mi hermano ___ gusta el fútbol.|My brother likes football.|a mi hermano|sing;plur|sing|le;lo;se;él||gus_pron|A mi hermano|
gustar|A nosotros ___ encanta viajar.|We love travelling.|a nosotros|sing;plur|sing|nos;os;les;nosotros||gus_pron|A nosotros|
gustar|¿A vosotros ___ gustan las películas de miedo?|Do you like horror films?|a vosotros|sing;plur|plur|os;nos;les;vos||gus_pron|A vosotros|
gustar|Me ___ la cabeza.|I have a headache.|doler|sing;plur|sing|duele;duelen;dolo;duelo||gus_num|la cabeza|doler works like gustar: me duele la cabeza, me duelen los pies.
gustar|Me ___ los pies después de andar tanto.|My feet hurt after walking so much.|doler|sing;plur|plur|duelen;duele;dolen;duelo||gus_num|los pies|A2
gustar|A mis padres ___ interesa mucho la política.|My parents are very interested in politics.|a mis padres|sing;plur|sing|les;los;le;se||gus_pron|A mis padres|A2
gustar|¿Te ___ estos zapatos?|Do you like these shoes?|gustar|sing;plur|plur|gustan;gusta;gustas;gusten||gus_num|estos zapatos|
gustar|A Ana no ___ gustan las verduras.|Ana doesn’t like vegetables.|a Ana|sing;plur|plur|le;la;se;ella||gus_pron|A Ana|
gustar|Nos ___ dos días para terminar.|We need two more days to finish.|faltar|sing;plur|plur|faltan;falta;faltamos;faltáis||gus_num|dos días|faltar works like gustar: nos faltan dos días.|B1
gustar|¿Os ___ el ruido de la calle?|Does the noise from the street bother you?|molestar|sing;plur|sing|molesta;molestan;molestáis;molestas||gus_num|el ruido|A2
dos|¿Me das la sal? — Sí, ahora ___ doy.|Will you pass me the salt? — Yes, I’ll pass it to you now.|la sal → a ti|me;se|me|te la;la te;te lo;se la||dos_me|la sal|
dos|¿Le has dado el regalo a Ana? — Sí, ya ___ he dado.|Have you given Ana the present? — Yes, I’ve already given it to her.|el regalo → a Ana|me;se|se|se lo;le lo;se la;lo le||dos_se|a Ana|
dos|¿Las fotos? ___ mando a mis padres esta noche.|The photos? I’ll send them to my parents tonight.|las fotos → a mis padres|me;se|se|Se las;Les las;Se los;Las les||dos_se|a mis padres|
dos|¿Quién te ha dicho eso? — ___ ha dicho Marta.|Who told you that? — Marta told me.|eso → a mí|me;se|me|Me lo;Lo me;Me le;Se lo||dos_me|Quién te ha dicho|
dos|¿Nos prestas tu coche? — Sí, ___ presto.|Will you lend us your car? — Yes, I’ll lend it to you.|tu coche → a vosotros|me;se|me|os lo;lo os;os le;se lo||dos_me|tu coche|
dos|¿Le has devuelto los libros al profesor? — Sí, ___ devolví ayer.|Have you returned the books to the teacher? — Yes, I gave them back yesterday.|los libros → al profesor|me;se|se|se los;le los;se lo;les los||dos_se|al profesor|
dos|¿Me explicas el problema? — Claro, ___ explico.|Can you explain the problem to me? — Sure, I’ll explain it to you.|el problema → a ti|me;se|me|te lo;lo te;te le;se lo||dos_me|el problema|
dos|Mis abuelos quieren ver las fotos: ___ enseño mañana.|My grandparents want to see the photos: I’ll show them to them tomorrow.|las fotos → a mis abuelos|me;se|se|se las;les las;las les;se los||dos_se|Mis abuelos|
dos|¿Te ha gustado la camisa? ___ ha regalado mi novia.|Do you like the shirt? My girlfriend gave it to me.|la camisa → a mí|me;se|me|Me la;La me;Me lo;Se la||dos_me|la camisa|
dos|¿Usted quiere la cuenta? Ahora mismo ___ traigo.|Would you like the bill? I’ll bring it to you right away.|la cuenta → a usted|me;se|se|se la;le la;te la;la le||dos_se|Usted|With usted, le becomes se as well: se la traigo.|B2
pos|Este libro es muy bueno. Tienes que ___.|This book is very good. You have to read it.|leer + lo|before;after|after|leerlo;lo leer;leer lo;leerle||pos_inf|Tienes que|
pos|¿La cena? Ahora ___ preparando.|Dinner? I’m making it now.|estar + la|before;after|before|la estoy;estoy la;estoyla;le estoy||pos_inf|Ahora|Both are right: la estoy preparando = estoy preparándola.
pos|¿Quieres saber el secreto? ___.|Do you want to know the secret? Tell me.|decir + me|before;after|after|Dímelo;Me lo di;Dílome;Di me lo||pos_imp|el secreto|A positive imperative takes the pronouns at the end: dímelo.
pos|No ___ a nadie, por favor.|Don’t tell anyone, please.|decir + lo|before;after|before|lo digas;digaslo;dilo;lo di||pos_imp|No|
pos|Esa camisa es preciosa: ___.|That shirt is lovely: buy it.|comprar + la|before;after|after|cómprala;la compra;comprala;cómprale||pos_imp|Esa camisa|
pos|Voy a ___ esta tarde.|I’m going to phone her this afternoon.|llamar + la|before;after|after|llamarla;la llamar;llamar la;llamarle||pos_inf|Voy a|Both are right: voy a llamarla = la voy a llamar.
pos|___, por favor, y espere un momento.|Sit down, please, and wait a moment.|sentarse (usted)|before;after|after|Siéntese;Se siente;Siéntase;Sentese||pos_imp|espere un momento|
pos|No ___ ahora, estoy ocupado.|Don’t call me now, I’m busy.|llamar + me (tú)|before;after|before|me llames;llámame;llamesme;me llamas||pos_imp|No|
pos|¿Los deberes? Estoy ___.|The homework? I’m doing it.|hacer + los|before;after|after|haciéndolos;haciendolos;haciendo los;los haciendo||pos_inf|Estoy|
pos|¿Me lo puedes repetir? = ¿Puedes ___?|Can you repeat it for me?|repetir + me + lo|before;after|after|repetírmelo;repetirmelo;me lo repetir;repetirlo me||pos_inf|Puedes|Attaching two pronouns to an infinitive needs an accent: repetírmelo.|B2
rel|El chico ___ vive en el tercero es muy simpático.|The guy who lives on the third floor is very nice.||que;quien;donde;loque;cuyo|que|que;quien;cual;lo que||rel_que|vive en el tercero|
rel|El libro ___ me regalaste es buenísimo.|The book you gave me is really good.||que;quien;donde;loque;cuyo|que|que;quien;lo que;cual||rel_que|me regalaste|Spanish can’t leave out que: el libro que me regalaste.
rel|Este es el pueblo ___ nació mi padre.|This is the village where my father was born.||que;quien;donde;loque;cuyo|donde|donde;que;cuyo;lo que||rel_donde|nació mi padre|
rel|No entiendo ___ quieres decir.|I don’t understand what you mean.||que;quien;donde;loque;cuyo|loque|lo que;que;el que;qué que||rel_lo|No entiendo|
rel|La chica con ___ hablaba es mi prima.|The girl I was talking to is my cousin.||que;quien;donde;loque;cuyo|quien|quien;que;cual;quién||rel_quien|con|
rel|Es un escritor ___ novelas se leen en todo el mundo.|He’s a writer whose novels are read all over the world.||que;quien;donde;loque;cuyo|cuyo|cuyas;cuyos;que sus;quien||rel_cuyo|novelas|cuyo agrees with what is owned (novelas): cuyas.|B2
rel|Llegó tarde, ___ me molestó mucho.|He arrived late, which annoyed me a lot.||que;quien;donde;loque;cuyo|loque|lo que;que;el que;cual||rel_lo|me molestó|B2
rel|Esta es la empresa para ___ trabajo.|This is the company I work for.||que;quien;donde;loque;cuyo;elque|elque|la que;que;lo que;quien||rel_prep|para|B2
rel|Los amigos con ___ viajé eran muy divertidos.|The friends I travelled with were great fun.||que;quien;donde;loque;cuyo;elque|elque|los que;que;quien;lo que||rel_prep|con|After con, use los que or quienes: los amigos con los que / con quienes viajé.|B2
rel|Es la tienda ___ compro el pan.|It’s the shop where I buy bread.||que;quien;donde;loque;cuyo|donde|donde;que;cuya;lo que||rel_donde|compro el pan|
rel|Mi vecina, ___ hijos estudian conmigo, es médica.|My neighbour, whose children study with me, is a doctor.||que;quien;donde;loque;cuyo|cuyo|cuyos;cuyas;que sus;quien||rel_cuyo|hijos|C1
rel|___ más me gusta de España es la comida.|What I like most about Spain is the food.||que;quien;donde;loque;cuyo|loque|Lo que;Que;El que;Qué||rel_lo|más me gusta|
rel|La película ___ vimos ayer era muy larga.|The film we saw yesterday was very long.||que;quien;donde;loque;cuyo|que|que;lo que;quien;cual||rel_que|vimos ayer|
`
});
