/* Negación, preguntas y conectores: nunca, nada, nadie, tampoco; question words; pero or sino; porque, como,
   por eso, así que; aunque with the indicative or subjunctive. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-conn', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Words right',
  kinds: [],
  topics: {
    neg: 'Negación · no … nada, nunca, tampoco',
    quest: 'Preguntas · qué, cuál, dónde, cuánto',
    conn: 'Conectores · pero, sino, porque, como, así que',
    aunque: 'Aunque · indicative or subjunctive'
  },
  levels: { neg: 'A1', quest: 'A1', conn: 'A2', aunque: 'B2' },
  subs: {
    neg: [['words', 'nada, nadie, nunca, ninguno', 'neg_words neg_double'], ['tamb', 'también or tampoco', 'neg_tamb']],
    quest: [['que', 'qué or cuál', 'q_que q_cual'], ['other', 'dónde, adónde, cuánto, quién', 'q_other']],
    conn: [['sino', 'pero or sino', 'c_pero c_sino'], ['cause', 'porque, como, por eso, así que', 'c_porque c_como c_poreso']]
  },
  opts: {
    nada: { name: 'nada · nothing, anything', use: 'no + verb + nada: no quiero nada, no pasa nada' },
    nadie: { name: 'nadie · nobody, anybody', use: 'no + verb + nadie: no conozco a nadie; nadie lo sabe' },
    nunca: { name: 'nunca · never, ever', use: 'nunca + verb or no + verb + nunca: nunca bebo café = no bebo café nunca' },
    ninguno: { name: 'ninguno · no, none', use: 'ningún, ninguna + noun: no tengo ningún problema, ninguna de mis amigas' },
    tampoco: { name: 'tampoco · not … either, neither', use: 'agreeing with a negative: no me gusta — a mí tampoco' },
    tambien: { name: 'también · too, also', use: 'agreeing with a positive: me gusta — a mí también' },
    que: { name: 'qué · what, which', use: 'what + verb (¿qué haces?), what is it (¿qué es esto?), and which + noun (¿qué libro?)' },
    cual: { name: 'cuál · which (one)', use: 'which one among several, before ser + noun and before de: ¿cuál es tu número?, ¿cuál prefieres?, ¿cuál de los dos?' },
    donde: { name: 'dónde · where', use: 'where something is: ¿dónde vives?' },
    adonde: { name: 'adónde · where to', use: 'with movement: ¿adónde vas?' },
    cuanto: { name: 'cuánto · how much, how many', use: 'it agrees: cuánto dinero, cuánta gente, cuántos años, cuántas veces' },
    quien: { name: 'quién · who', use: '¿quién es?, ¿quiénes son?, ¿con quién?, ¿de quién es?' },
    como: { name: 'cómo · how', use: '¿cómo estás?, ¿cómo se dice …?, ¿cómo es? (what is it like?)' },
    pero: { name: 'pero · but', use: 'adds a contrast: es caro, pero es bueno' },
    sino: { name: 'sino · but rather', use: 'after a negative, to correct it: no es rojo, sino azul; with a verb: sino que' },
    porque: { name: 'porque · because', use: 'gives the reason, after the main clause: no voy porque estoy cansado' },
    comoc: { name: 'como · as, since', use: 'gives the reason at the start of the sentence: como estoy cansado, no voy' },
    poreso: { name: 'por eso, así que · so', use: 'gives the result: estoy cansado, así que no voy; por eso no voy' },
    ind: { name: 'indicativo · indicative', use: 'aunque + indicative: a fact the speaker knows and states, even though: aunque llueve, salgo' },
    subj: { name: 'subjuntivo · subjunctive', use: 'aunque + subjunctive: a possibility, or a fact that doesn’t matter, even if: aunque llueva, saldré' }
  },
  rules: {
    neg_words: ['nada, nadie, nunca, ninguno', 'nada = nothing / anything, nadie = nobody / anybody, nunca = never / ever, ningún, ninguna = no, not any. They agree with no: no tengo ningún hermano, ninguna tienda está abierta.', 'No hay nadie en casa.'],
    neg_double: ['The double negative', 'If a negative word comes after the verb, put no before the verb: no quiero nada, no viene nadie, no voy nunca. If it comes first, no is dropped: nadie viene, nunca voy. Spanish needs the double negative; it doesn’t cancel out.', 'No he visto a nadie.'],
    neg_tamb: ['también or tampoco', 'To agree with a positive statement: también (me gusta — a mí también). To agree with a negative one: tampoco (no me gusta — a mí tampoco). To disagree: a mí sí, a mí no.', 'No tengo coche, y mi hermano tampoco.'],
    q_que: ['qué: what', 'qué + verb asks what: ¿qué haces?, ¿qué quieres? qué + noun asks which: ¿qué libro lees?, ¿qué hora es? ¿qué es …? asks for a definition: ¿qué es un ornitorrinco?', '¿Qué quieres tomar?'],
    q_cual: ['cuál: which one', 'cuál, cuáles choose among several and go before ser + noun: ¿cuál es tu dirección?, ¿cuál es la capital de Perú?, ¿cuál prefieres?, ¿cuáles de estos son tuyos? Not before a noun: ¿qué coche?, not ¿cuál coche? (in Spain).', '¿Cuál es tu número de teléfono?'],
    q_other: ['dónde, adónde, cuánto, quién, cómo', 'dónde = where (¿dónde vives?), adónde = where to (¿adónde vas?), cuánto agrees with its noun (¿cuántas hermanas tienes?), quién, quiénes = who, cómo = how, what … like (¿cómo es tu novio?). All take an accent in questions.', '¿Cuántos años tienes?'],
    c_pero: ['pero: but', 'pero adds a contrast to what came before: el piso es pequeño, pero muy bonito; quiero ir, pero no puedo.', 'Es caro, pero es muy bueno.'],
    c_sino: ['sino: not this but that', 'After a negative, sino corrects it with the right information: no es de Madrid, sino de Toledo; no quiero café, sino té. Before a verb: sino que: no lo compró, sino que lo alquiló.', 'No es médico, sino enfermero.'],
    c_porque: ['porque: because', 'porque gives the reason and follows the main clause: no salgo porque llueve. ¿Por qué? (two words, with an accent) asks why.', 'No voy a la fiesta porque estoy enfermo.'],
    c_como: ['como: as, since (at the start)', 'To give the reason first, at the beginning of the sentence, use como, not porque: como llueve, no salgo.', 'Como no tenía dinero, no fui de viaje.'],
    c_poreso: ['por eso, así que: so', 'The result follows: llueve, así que me quedo en casa; estaba cansada, por eso me acosté pronto.', 'Perdí el autobús, así que llegué tarde.'],
    aunque_ind: ['aunque + indicative: although (a fact)', 'With the indicative, aunque states a fact the speaker knows: aunque llueve, voy a salir (it is raining). aunque estaba cansado, terminó el trabajo.', 'Aunque es tarde, voy a llamarla.'],
    aunque_subj: ['aunque + subjunctive: even if', 'With the subjunctive, aunque gives a possibility (even if it rains) or a fact that doesn’t change anything: aunque llueva, saldremos; aunque sea caro, lo compraré.', 'Aunque me lo pidas de rodillas, no iré.']
  },
  data: `
neg|No quiero ___, gracias.|I don’t want anything, thanks.||nada;nadie;nunca;ninguno|nada|nada;nadie;nunca;algo||neg_words|No quiero|
neg|No conozco a ___ en esta ciudad.|I don’t know anybody in this city.||nada;nadie;nunca;ninguno|nadie|nadie;nada;ninguno;alguien||neg_words|No conozco a|
neg|___ bebo café por la noche.|I never drink coffee at night.||nada;nadie;nunca;ninguno|nunca|Nunca;No nunca;Nada;Ninguno||neg_double|bebo café|
neg|No tengo ___ problema.|I don’t have any problem.||nada;nadie;nunca;ninguno|ninguno|ningún;ninguno;nada;algún||neg_words|problema|
neg|___ ha llamado esta mañana.|Nobody called this morning.||nada;nadie;nunca;ninguno|nadie|Nadie;No nadie;Nada;Ninguno||neg_double|ha llamado|If nadie comes first, no is dropped: nadie ha llamado.
neg|No me gusta el fútbol. — A mí ___.|I don’t like football. — Me neither.||tambien;tampoco|tampoco|tampoco;también;no también;nada||neg_tamb|No me gusta|
neg|Me encanta el cine. — A mí ___.|I love cinema. — Me too.||tambien;tampoco|tambien|también;tampoco;igual que;sí también||neg_tamb|Me encanta|
neg|No he visto ___ película de ese director.|I haven’t seen any film by that director.||nada;nadie;nunca;ninguno|ninguno|ninguna;ningún;ninguno;nada||neg_words|película|
neg|Aquí no pasa ___.|Nothing happens here.||nada;nadie;nunca;ninguno|nada|nada;nadie;nunca;algo||neg_double|no pasa|
neg|No voy ___ al gimnasio, no tengo tiempo.|I never go to the gym, I don’t have time.||nada;nadie;nunca;ninguno|nunca|nunca;nada;nadie;ya||neg_double|No voy|
neg|Mi hermano no come carne y yo ___.|My brother doesn’t eat meat and neither do I.||tambien;tampoco|tampoco|tampoco;también;no;ni||neg_tamb|no come carne|A2
neg|___ de mis amigas vive cerca.|None of my friends live nearby.||nada;nadie;nunca;ninguno|ninguno|Ninguna;Ningún;Nadie;Ninguna no||neg_words|de mis amigas|A2
quest|¿___ haces este fin de semana?|What are you doing this weekend?||que;cual;como|que|Qué;Cuál;Cómo;Que||q_que|haces|
quest|¿___ es tu número de teléfono?|What’s your phone number?||que;cual;como|cual|Cuál;Qué;Cómo;Cual||q_cual|tu número de teléfono|Before ser + noun: cuál.
quest|¿___ vives?|Where do you live?||donde;adonde;como|donde|Dónde;Adónde;Donde;De dónde||q_other|vives|
quest|¿___ vas tan rápido?|Where are you going so fast?||donde;adonde;como|adonde|Adónde;Dónde;En dónde;Adonde||q_other|vas|
quest|¿___ hermanos tienes?|How many brothers and sisters do you have?||cuanto;que;como|cuanto|Cuántos;Cuántas;Cuánto;Qué tantos||q_other|hermanos|
quest|¿___ es esa chica? — Es mi prima.|Who is that girl? — She’s my cousin.||quien;que;cual|quien|Quién;Qué;Cuál;Quien||q_other|Es mi prima|
quest|¿___ se dice “bridge” en español?|How do you say “bridge” in Spanish?||como;que;cual|como|Cómo;Qué;Cuál;Como||q_other|se dice|
quest|¿___ hora es?|What time is it?||que;cual;como|que|Qué;Cuál;Cuánta;Cómo||q_que|hora|
quest|¿___ prefieres, el rojo o el azul?|Which one do you prefer, the red one or the blue one?||que;cual;como|cual|Cuál;Qué;Quién;Cómo||q_cual|el rojo o el azul|
quest|¿___ cuesta este bolso?|How much does this bag cost?||cuanto;que;como|cuanto|Cuánto;Cuánta;Qué;Cómo||q_other|cuesta|
quest|¿___ es tu ciudad? — Es pequeña y muy tranquila.|What’s your town like? — It’s small and very quiet.||como;que;cual|como|Cómo;Qué;Cuál;Cuánto||q_other|Es pequeña|¿Cómo es …? = What is it like?|A2
quest|¿___ es la capital de Colombia?|What is the capital of Colombia?||que;cual;como|cual|Cuál;Qué;Dónde;Cómo||q_cual|la capital|A2
quest|¿De ___ son estas llaves?|Whose keys are these?||quien;que;cual|quien|quién;qué;cuál;quiénes de||q_other|son estas llaves|A2
quest|¿___ gente vino a la fiesta?|How many people came to the party?||cuanto;que;como|cuanto|Cuánta;Cuántos;Cuánto;Cuántas||q_other|gente|gente is feminine singular: cuánta gente.|A2
quest|¿___ es un “chiringuito”?|What is a “chiringuito”?||que;cual;como|que|Qué;Cuál;Cómo;Quién||q_que|un “chiringuito”|Asking for a definition: ¿qué es …?|B1
conn|El piso es pequeño, ___ muy bonito.|The flat is small, but very nice.||pero;sino|pero|pero;sino;sino que;porque||c_pero|muy bonito|
conn|No es de Madrid, ___ de Toledo.|He’s not from Madrid, but from Toledo.||pero;sino|sino|sino;pero;si no;sino que||c_sino|No es de Madrid|
conn|No quiero café, ___ té.|I don’t want coffee, I want tea.||pero;sino|sino|sino;pero;si no;que||c_sino|No quiero café|
conn|No lo compró, ___ lo alquiló.|He didn’t buy it, he rented it.||pero;sino|sino|sino que;sino;pero;pero que||c_sino|No lo compró|Before a verb: sino que.|B1
conn|No voy a la fiesta ___ estoy enfermo.|I’m not going to the party because I’m ill.||porque;comoc;poreso|porque|porque;como;por qué;así que||c_porque|estoy enfermo|
conn|___ no tenía dinero, no fui de viaje.|As I didn’t have any money, I didn’t go on the trip.||porque;comoc;poreso|comoc|Como;Porque;Por eso;Así que||c_como|no fui de viaje|At the start of the sentence: como, not porque.
conn|Perdí el autobús, ___ llegué tarde.|I missed the bus, so I was late.||porque;comoc;poreso|poreso|así que;porque;como;pero||c_poreso|llegué tarde|
conn|Estaba muy cansada; ___ me acosté pronto.|I was very tired; that’s why I went to bed early.||porque;comoc;poreso|poreso|por eso;porque;como;sino||c_poreso|me acosté pronto|
conn|¿___ no viniste ayer?|Why didn’t you come yesterday?||porque;comoc;poreso|porque|Por qué;Porque;Como;Por que||c_porque|no viniste|The question word: por qué (two words, accent).
conn|Me gusta mucho, ___ es muy caro.|I like it a lot, but it’s very expensive.||pero;sino|pero|pero;sino;sino que;como||c_pero|es muy caro|
conn|No vamos en coche, ___ en tren.|We’re not going by car but by train.||pero;sino|sino|sino;pero;si no;sino que||c_sino|No vamos en coche|
conn|___ llueve, nos quedamos en casa.|As it’s raining, we’re staying at home.||porque;comoc;poreso|comoc|Como;Porque;Así que;Por eso||c_como|nos quedamos en casa|
aunque|Aunque ___ tarde, voy a llamarla.|Although it’s late, I’m going to call her.|ser|ind;subj|ind|es;sea;fuera;será||aunque_ind|voy a llamarla|A fact: it is late.
aunque|Aunque ___ mañana, iremos de excursión.|Even if it rains tomorrow, we’ll go on the trip.|llover|ind;subj|subj|llueva;llueve;lloverá;llovía||aunque_subj|mañana|A possibility: subjunctive.
aunque|Aunque ___ cansado, terminó el trabajo.|Although he was tired, he finished the work.|estar|ind;subj|ind|estaba;estuviera;esté;está||aunque_ind|terminó el trabajo|
aunque|No iré, aunque me lo ___ de rodillas.|I won’t go, even if you beg me on your knees.|pedir (tú)|ind;subj|subj|pidas;pides;pedirás;pedías||aunque_subj|No iré|
aunque|Aunque ___ mucho, no adelgaza.|Although he does a lot of sport, he doesn’t lose weight.|entrenar|ind;subj|ind|entrena;entrene;entrenara;entrenará||aunque_ind|no adelgaza|
aunque|Me lo compraré aunque ___ caro.|I’ll buy it even if it’s expensive.|ser|ind;subj|subj|sea;es;será;fue||aunque_subj|Me lo compraré|
aunque|Aunque ___ que es difícil, voy a intentarlo.|Although I know it’s difficult, I’m going to try.|saber (yo)|ind;subj|ind|sé;sepa;supiera;sabré||aunque_ind|voy a intentarlo|
aunque|Aunque no te ___, tienes que comer verdura.|Even if you don’t like it, you have to eat vegetables.|gustar|ind;subj|subj|guste;gusta;gustará;gustaba||aunque_subj|tienes que comer|
`
});
