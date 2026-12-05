/* Harder tasks for Spanish. Format: see shared/challenge.js. Areas get es- added (art → es-art).
   In a fix task the first wrong option is the mistake shown in the sentence. */
window.CHALLENGE = {
  id: 'es-chal',
  topics: {
    mix: 'Several rules in one sentence',
    rewrite: 'Rewrite: tenses, pronouns, si-clauses, reported speech',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A1 | gaps
> Mi hermana {1} médica y ahora {2} en Sevilla, en un piso {3} grande.
~ My sister is a doctor and she’s in Seville now, in a very big flat.
1 | es | ser:ser + job | A job takes ser. | está = serestar:estar for a job ; hay = serestar:hay ; era = tense:imperfecto
2 | está | ser:estar + place | Where someone is: estar. | es = serestar:ser for a place ; hay = serestar:hay with a person ; estaba = tense:imperfecto
3 | muy | adj:muy + adjective | muy before an adjective. | mucho = form:mucho before an adjective ; tan = form:tan without como ; más = form:comparative

= mix | A1 | gaps
> Me {1} mucho {2} chocolate, pero no me gustan {3} caramelos.
~ I really like chocolate, but I don’t like sweets.
1 | gusta | pron:gusta + one thing | One thing liked: gusta. | gustan = agree:plural with one thing ; gusto = form:yo form ; gustas = form:tú form
2 | el | art:el for things in general | A thing in general after gustar: el. | un = article:indefinite ; del = article:del ; un poco de = article:quantity
3 | los | art:los for things in general | In general, plural: los. | unos = article:indefinite ; de los = article:de after gustar ; las = gender:feminine

= mix | A2 | gaps
> Ayer {1} a mi abuela al hospital porque {2} enferma; los médicos {3} muy amables.
~ Yesterday I took my grandmother to the hospital because she was ill; the doctors were very kind.
1 | llevé | past:indefinido | ayer, one finished event: indefinido. | llevaba = aspect:imperfecto for one event ; he llevado = tense:perfecto with ayer ; llevo = tense:present
2 | estaba | ser:estar + imperfecto | Being ill is a state (estar), and a background description (imperfecto). | era = serestar:ser for a state ; estuvo = aspect:indefinido for a background ; está = tense:present
3 | fueron / eran | ser:ser + character | What the doctors were like: ser (fueron for that visit, eran as a description). | estuvieron = serestar:estar for a character trait ; son = tense:present ; han sido = tense:perfecto with ayer

= mix | A2 | gaps
> Busco {1} mi perro: es pequeño, negro y lleva un collar {2}. ¿Lo has {3}?
~ I’m looking for my dog: he’s small, black and wears a red collar. Have you seen him?
1 | a | prep:a personal | A particular pet takes the personal a. | en = prep:en ; por = prep:por ; para = porpara:para
2 | rojo | adj:agreement | collar is masculine: rojo. | roja = agree:feminine ; rojos = agree:plural ; rojas = agree:feminine plural
3 | visto | verbs:irregular participle | ver → visto. | vido = form:regular participle ; veído = form:regular participle ; viste = tense:indefinido

= mix | A2 | gaps
> Este regalo es {1} ti: lo compré {2} el centro {3} veinte euros.
~ This present is for you: I bought it in the centre for twenty euros.
1 | para | prep:para + recipient | The person who receives: para. | por = porpara:por for the recipient ; a = prep:a ; de = prep:de
2 | en | prep:en + place | Where: en. | por = prep:por (through, around) ; a = prep:a for where ; de = prep:de
3 | por | prep:por + price | A price, an exchange: por. | para = porpara:para for a price ; de = prep:de ; con = prep:con

= mix | A2 | gaps
> El año pasado {1} a México y {2} muchísimo, pero este año no {3} de vacaciones todavía.
~ Last year we went to Mexico and loved it, but this year we haven’t gone on holiday yet.
1 | fuimos | past:indefinido | el año pasado: a finished time, indefinido. | hemos ido = tense:perfecto with a finished time ; íbamos = aspect:imperfecto for one event ; vamos = tense:present
2 | nos gustó | pron:gustar | A finished experience: nos gustó (the trip, one thing). | nos gustaron = agree:plural with one thing ; nos gustaba = aspect:imperfecto ; gustamos = pronoun:gustar without nos
3 | hemos ido | past:perfecto | este año, todavía no: perfecto. | fuimos = tense:indefinido with este año ; íbamos = aspect:imperfecto ; habíamos ido = tense:pluscuamperfecto

= mix | B1 | gaps
> Cuando {1} pequeño, {2} a la playa todos los veranos, pero un día mis padres {3} la casa.
~ When I was little, I went to the beach every summer, but one day my parents sold the house.
1 | era | past:imperfecto | Age and description in the past: imperfecto. | fui = aspect:indefinido for a description ; estaba = serestar:estar for age ; soy = tense:present
2 | iba | past:imperfecto | todos los veranos: a habit, imperfecto. | fui = aspect:indefinido for a habit ; iría = cond:conditional ; voy = tense:present
3 | vendieron | past:indefinido | un día: one event, indefinido. | vendían = aspect:imperfecto for one event ; han vendido = tense:perfecto ; habían vendido = tense:pluscuamperfecto

= mix | B1 | gaps
> Creo que {1} razón, pero no creo que {2} fácil convencer a mi jefe {3} lo apruebe.
~ I think you’re right, but I don’t think it’s easy to convince my boss to approve it.
1 | tienes | subj:indicative after creo que | creo que (positive): indicative. | tengas = mood:subjunctive after creo que ; tendrías = cond:conditional ; tener = mood:infinitive
2 | sea | subj:no creo que | no creo que + subjunctive. | es = mood:indicative after no creo que ; será = mood:future after no creo que ; esté = serestar:estar
3 | para que | subj:para que | A purpose with a new subject (my boss): para que + subjunctive. | para = prep:para without que ; por que = porpara:por que ; porque = prep:porque (because)

= mix | B1 | gaps
> ¿Las llaves? {1} he dejado en la mesa. Si no las encuentras, {2} a tu hermano: él {3} sabe.
~ The keys? I’ve left them on the table. If you can’t find them, ask your brother: he knows.
1 | Las | pron:direct object | las llaves: direct object, feminine plural. | Les = pronoun:indirect for an object ; Los = gender:masculine ; La = agree:singular
2 | pregúntale | pron:pronoun on a positive imperative | A positive imperative takes the pronoun at the end: pregúntale. | le preguntas = order:pronoun before an imperative ; pregunta le = form:missing accent ; pregúntalo = pronoun:direct for a person asked
3 | lo | pron:lo for an idea | lo stands for the idea (where they are). | la = gender:feminine ; le = pronoun:indirect ; los = agree:plural

= mix | B2 | gaps
> Si {1} más tiempo, {2} a bailar salsa, pero ahora {3} trabajando demasiado.
~ If I had more time, I’d learn to dance salsa, but right now I’m working too much.
1 | tuviera / tuviese | cond:si + imperfect subjunctive | An unreal condition: si + imperfect subjunctive. | tendría = cond:conditional after si ; tengo = cond:real condition ; tenga = mood:present subjunctive after si
2 | aprendería | cond:conditional | The result of an unreal condition: conditional. | aprenderé = cond:future in an unreal condition ; aprendiera = cond:subjunctive in the result ; aprendo = tense:present
3 | estoy | ser:estar + gerund | Something going on now: estar + gerund. | soy = serestar:ser with a gerund ; estaba = tense:imperfecto ; estaría = cond:conditional

= mix | B2 | gaps
> Me dijo que {1} al día siguiente y me pidió que lo {2} en la estación {3} las ocho.
~ He told me he would come the next day and asked me to wait for him at the station at eight.
1 | vendría | adv:reported future | dijo que + future → conditional. | vendrá = tense:future not changed ; viniera = mood:subjunctive for a statement ; venía = tense:imperfecto
2 | esperara / esperase | adv:reported request | pedir que in the past + imperfect subjunctive. | espere = mood:present subjunctive after a past verb ; esperaba = mood:indicative after pedir que ; esperaría = cond:conditional
3 | a | time:a las + hour | The clock time: a las ocho. | en = prep:en with a time ; por = prep:por ; de = prep:de

= mix | C1 | gaps
> Si {1} que había huelga, {2} el coche; ahora {3} esperando el tren desde hace una hora.
~ If I had known there was a strike, I would have taken the car; now I’ve been waiting for the train for an hour.
1 | hubiera sabido / hubiese sabido | cond:si + pluperfect subjunctive | A past condition that didn’t happen: hubiera + participle. | habría sabido = cond:conditional after si ; supiera = cond:present unreal for a past event ; había sabido = mood:indicative after si
2 | habría cogido / hubiera cogido | cond:conditional perfect | The past result: habría + participle. | cogería = cond:present result ; cogí = tense:indefinido ; hubiera cogiera = form:mixed form
3 | estoy | time:desde hace + present | desde hace with something still going on: present. | estuve = tense:indefinido with desde hace ; estaba = tense:imperfecto ; he estado esperando = tense:perfecto continuous

= rewrite | A2 | transform | Put the sentence in the pretérito indefinido (ayer).
< Hoy voy al mercado y compro fruta.
> Ayer {1} al mercado y {2} fruta.
~ Yesterday I went to the market and bought fruit.
1 | fui | past:ir in the indefinido | ir → fui. | iba = aspect:imperfecto for one event ; he ido = tense:perfecto with ayer ; fue = form:él form
2 | compré | past:indefinido | -ar verb, yo: -é. | compraba = aspect:imperfecto ; compro = tense:present ; compró = form:él form

= rewrite | A2 | transform | Put the sentence in the pretérito perfecto (hoy).
< Ayer hice los deberes y escribí un correo.
> Hoy {1} los deberes y {2} un correo.
~ Today I did my homework and wrote an email.
1 | he hecho | verbs:irregular participle | hacer → hecho. | he hacido = form:regular participle ; hice = tense:indefinido with hoy ; ha hecho = form:él form
2 | he escrito | verbs:irregular participle | escribir → escrito. | he escribido = form:regular participle ; escribí = tense:indefinido with hoy ; había escrito = tense:pluscuamperfecto

= rewrite | B1 | transform | Replace “el libro” and “a Pablo” with pronouns.
< Doy el libro a Pablo.
> {1} doy.
~ I give it to him.
1 | Se lo | pron:se lo | a Pablo = le, el libro = lo; le lo becomes se lo. | Le lo = pronoun:le before lo ; Lo le = order:wrong order ; Se la = gender:feminine

= rewrite | B1 | transform | Replace “la cena” with a pronoun, attached to the infinitive.
< Voy a preparar la cena.
> Voy a {1}.
~ I’m going to make it.
1 | prepararla | pron:pronoun on an infinitive | la cena = la, attached to the infinitive. | prepararle = pronoun:indirect for a thing ; preparar la = form:not attached ; prepararlo = gender:masculine

= rewrite | B1 | transform | Make the order negative.
< Cómpralo.
> No {1}.
~ Don’t buy it.
1 | lo compres | pron:negative imperative | No + pronoun before + present subjunctive. | lo compras = mood:indicative in a negative order ; cómpralo = order:pronoun after a negative order ; compreslo = order:pronoun attached

= rewrite | B1 | transform | Report what she said.
< Ana: «Estoy muy cansada».
> Ana dijo que {1} muy cansada.
~ Ana said she was very tired.
1 | estaba | adv:reported present | Present → imperfecto after dijo. | está = tense:present not changed ; estuvo = tense:indefinido ; estaría = cond:conditional

= rewrite | B2 | transform | Report what he said.
< Luis: «He perdido el móvil».
> Luis dijo que {1} el móvil.
~ Luis said he had lost his phone.
1 | había perdido | adv:reported past | Perfecto → pluscuamperfecto. | ha perdido = tense:perfecto not changed ; perdía = tense:imperfecto ; perdería = cond:conditional

= rewrite | B2 | transform | Make the condition unreal (it isn’t true now).
< Si tengo dinero, viajaré a Chile.
> Si {1} dinero, {2} a Chile.
~ If I had money, I’d travel to Chile.
1 | tuviera / tuviese | cond:si + imperfect subjunctive | Unreal now: si + imperfect subjunctive. | tendría = cond:conditional after si ; tenga = mood:present subjunctive after si ; tenía = tense:imperfecto indicative
2 | viajaría | cond:conditional | Result: conditional. | viajaré = cond:future in an unreal condition ; viajara = cond:subjunctive in the result ; viajo = tense:present

= rewrite | B2 | transform | Put the main verb in the past.
< Quiero que vengas a la fiesta.
> Quería que {1} a la fiesta.
~ I wanted you to come to the party.
1 | vinieras / vinieses | cond:sequence of tenses | A past main verb: imperfect subjunctive. | vengas = mood:present subjunctive after a past verb ; venías = mood:indicative after querer que ; vendrías = cond:conditional

= rewrite | B2 | transform | Use the passive with se.
< Venden pisos en esta calle.
> En esta calle {1} pisos.
~ Flats are sold in this street.
1 | se venden | adv:se pasiva | se + verb agreeing with pisos (plural). | se vende = agree:singular with a plural ; son vendido = agree:passive with ser ; venden se = order:se after the verb

= rewrite | C1 | transform | Begin with “Llevo …”.
< Hace tres años que estudio español.
> Llevo tres años {1} español.
~ I’ve been studying Spanish for three years.
1 | estudiando | time:llevar + gerund | llevar + time + gerund. | estudiar = form:infinitive after llevar ; estudiado = form:participle ; que estudio = form:hace … que

= fix | A1 | fix
> Mi madre {1} profesora en un colegio.
~ My mother is a teacher at a school.
1 | es | ser:ser + job | A job takes ser. | está = serestar:estar for a job ; hay = serestar:hay ; tiene = form:tener

= fix | A1 | fix
> Tengo {1} problema con el ordenador.
~ I have a problem with the computer.
1 | un | art:el problema | problema is masculine: un problema. | una = gender:feminine for problema ; uno = form:uno before a noun ; el = article:definite for one of many

= fix | A1 | fix
> {1} la casa hay un jardín muy bonito.
~ There’s a very nice garden behind the house.
1 | Detrás de | prep:detrás de | detrás needs de before the noun. | Detrás = prep:missing de ; Atrás de = prep:atrás de ; Detrás a = prep:detrás a

= fix | A1 | fix
> Mis hermanas son muy {1}.
~ My sisters are very tall.
1 | altas | adj:agreement | hermanas: feminine plural. | altos = agree:masculine ; alta = agree:singular ; alto = agree:masculine singular

= fix | A2 | fix
> Ayer {1} mucho en la oficina.
~ Yesterday I worked a lot at the office.
1 | trabajé | past:indefinido | ayer: a finished time, indefinido. | he trabajado = tense:perfecto with ayer ; trabajaba = aspect:imperfecto for one day ; trabajo = tense:present

= fix | A2 | fix
> Esta tarde voy a visitar {1}.
~ This afternoon I’m going to visit my grandparents.
1 | a mis abuelos | prep:a personal | Particular people as the object: personal a. | mis abuelos = prep:missing personal a ; para mis abuelos = porpara:para ; con mis abuelos = prep:con

= fix | A2 | fix
> A mi padre no {1} gustan los perros.
~ My father doesn’t like dogs.
1 | le | pron:le with gustar | gustar takes the indirect pronoun le. | lo = pronoun:direct with gustar ; se = pronoun:se ; él = pronoun:subject pronoun

= fix | A2 | fix
> No conozco a {1} en esta ciudad.
~ I don’t know anyone in this city.
1 | nadie | conn:double negative | After no + verb: nadie. | alguien = neg:alguien in a negative ; ninguno = neg:ninguno for a person ; nada = neg:nada for a person

= fix | B1 | fix
> Estudio español {1} trabajar en Argentina.
~ I’m studying Spanish to work in Argentina.
1 | para | prep:para + purpose | Purpose: para + infinitive. | por = porpara:por for a purpose ; a = prep:a ; de = prep:de

= fix | B1 | fix
> Cuando {1} a casa, te llamo.
~ When I get home, I’ll call you.
1 | llegue | subj:cuando + future | cuando for the future: subjunctive. | llegaré = mood:future after cuando ; llego = mood:indicative for the future ; llegara = mood:imperfect subjunctive

= fix | B1 | fix
> Mis padres quieren que yo {1} medicina.
~ My parents want me to study medicine.
1 | estudie | subj:querer que | querer que + a new subject: subjunctive. | estudio = mood:indicative after querer que ; estudiar = mood:infinitive with a new subject ; estudiara = mood:imperfect subjunctive after a present verb

= fix | B1 | fix
> No es de Madrid, {1} de Toledo.
~ She’s not from Madrid, but from Toledo.
1 | sino | conn:sino | Correcting a negative: sino. | pero = form:pero after a negative ; si no = form:si no (if not) ; sino que = form:sino que before a noun

= fix | B2 | fix
> Si {1} tiempo, te ayudaría.
~ If I had time, I’d help you.
1 | tuviera / tuviese | cond:si + imperfect subjunctive | An unreal condition: si + imperfect subjunctive. | tendría = cond:conditional after si ; tenga = mood:present subjunctive after si ; tengo = cond:real condition with a conditional

= fix | B2 | fix
> Busco un piso que {1} terraza y que esté cerca del metro.
~ I’m looking for a flat that has a terrace and is near the metro.
1 | tenga | subj:unknown antecedent | A flat that may not exist: subjunctive. | tiene = mood:indicative for an unknown thing ; tendrá = mood:future ; tuviera = mood:imperfect subjunctive after a present verb

= fix | B2 | fix
> Aunque {1} mañana, iremos a la playa.
~ Even if it rains tomorrow, we’ll go to the beach.
1 | llueva | conn:aunque + subjunctive | A possibility: aunque + subjunctive. | llueve = mood:indicative for a possibility ; lloverá = mood:future after aunque ; lloviera = mood:imperfect subjunctive

= fix | C1 | fix
> En esta empresa {1} a dos programadores.
~ This company is looking for two programmers.
1 | se busca | adv:impersonal se with people | People with a: se + singular. | se buscan = agree:plural with a + people ; son buscados = form:passive with ser ; busca se = order:se after the verb
`
};
