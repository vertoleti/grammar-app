/* Condicional y si: conditional forms, polite requests and advice, si-clauses (real, unreal, past),
   and the imperfect subjunctive after past verbs and como si. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-cond', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    cforms: 'Condicional · hablaría, tendría, haría',
    cort: 'Cortesía y consejos · me gustaría, deberías',
    si1: 'Si + presente · Si llueve, me quedo',
    si2: 'Si + imperfecto de subjuntivo · Si tuviera dinero …',
    si3: 'Si + pluscuamperfecto · Si hubiera sabido …',
    imps: 'Imperfecto de subjuntivo · quería que vinieras'
  },
  levels: { cforms: 'B1', cort: 'B1', si1: 'B1', si2: 'B2', si3: 'C1', imps: 'B2' },
  subs: {
    cforms: [['reg', 'hablaría, comería', 'cf_reg'], ['irr', 'tendría, haría, diría, podría', 'cf_irr']],
    si2: [['forms', 'tuviera, fuera, pudiera', 'si2_forms'], ['use', 'Si tuviera …, compraría …', 'si2']],
    imps: [['past', 'quería que, me pidió que', 'imps_past'], ['como', 'como si + imperfect subjunctive', 'imps_como']]
  },
  opts: {
    cond: { name: 'condicional · conditional', use: 'the infinitive (or the future stem) + -ía, -ías, -ía, -íamos, -íais, -ían: hablaría, tendría. Would; polite requests; advice' },
    condp: { name: 'condicional compuesto · conditional perfect', use: 'habría, habrías … + participle: habría ido (would have gone)' },
    pres: { name: 'presente · present', use: 'after si for a real or likely condition: si tienes tiempo, …' },
    fut: { name: 'futuro · future', use: 'in the main clause of a real condition: si llueve, nos quedaremos. Never after si' },
    imp: { name: 'imperativo · imperative', use: 'in the main clause of a real condition: si tienes frío, cierra la ventana' },
    impsubj: { name: 'imperfecto de subjuntivo · imperfect subjunctive', use: 'from the ellos form of the indefinido: tuvieron → tuviera, fueron → fuera, hablaron → hablara (or -se: tuviese). After si for unreal conditions, and after past verbs of wishing or feeling' },
    plpsubj: { name: 'pluscuamperfecto de subjuntivo · pluperfect subjunctive', use: 'hubiera, hubieras … + participle (or hubiese): si hubiera sabido … (if I had known)' },
    presubj: { name: 'presente de subjuntivo · present subjunctive', use: 'after a present or future main verb: quiero que vengas, le diré que venga' }
  },
  rules: {
    cf_reg: ['Conditional: regular forms', 'Add -ía, -ías, -ía, -íamos, -íais, -ían to the whole infinitive: hablaría, comerías, viviríamos. The endings are the same as the imperfect of -er verbs, but on the infinitive.', 'Yo en tu lugar no diría nada.'],
    cf_irr: ['Conditional: irregular stems', 'The same stems as the future: tendr-, pondr-, saldr-, vendr-, podr-, sabr-, habr-, querr-, har-, dir-: tendría, haríamos, dirían, podríais.', 'Con más tiempo, haría más deporte.'],
    cort: ['Polite requests, wishes and advice', 'The conditional softens requests and wishes (¿podrías ayudarme?, me gustaría un café, querría reservar una mesa) and gives advice (deberías descansar, yo que tú iría al médico). Debes is more direct: you must.', '¿Podría decirme la hora, por favor?'],
    si1: ['Si + present: real conditions', 'For a real or likely condition, use si + present and, in the main clause, the present, the future or an imperative: si llueve, nos quedamos en casa; si tienes tiempo, llámame. Never si + future or si + present subjunctive.', 'Si tengo tiempo, te llamaré.'],
    si2_forms: ['Imperfect subjunctive: forms', 'Take the ellos form of the indefinido, drop -ron and add -ra, -ras, -ra, -ramos, -rais, -ran: hablaron → hablara, tuvieron → tuviera, fueron → fuera, pudieron → pudiera, dijeron → dijera. The nosotros form takes an accent: tuviéramos. The -se forms (tuviese) mean the same.', 'Si fuera rico, viajaría por el mundo.'],
    si2: ['Si + imperfect subjunctive + conditional', 'For a condition that is unreal or unlikely now: si + imperfect subjunctive, then the conditional: si tuviera dinero, compraría una casa; si fuera tú, no lo haría.', 'Si tuviera más tiempo, aprendería a tocar la guitarra.'],
    si3: ['Si + pluperfect subjunctive: the past', 'For something that did not happen in the past: si + hubiera (hubiese) + participle, then habría + participle (or hubiera + participle): si hubiera estudiado, habría aprobado.', 'Si hubiera sabido que venías, te habría esperado.'],
    si_mixed: ['Mixed conditions', 'A past condition with a present result: si + hubiera + participle, then the conditional: si hubiera estudiado medicina, ahora sería médico.', 'Si me hubiera acostado antes, ahora no estaría tan cansado.'],
    imps_past: ['Past verb + que + imperfect subjunctive', 'When the main verb is in the past or the conditional, the subjunctive after que goes into the imperfect: quería que vinieras, me pidió que lo ayudara, me gustaría que vinieras, era importante que llegáramos pronto.', 'Mi madre me pidió que fuera al supermercado.'],
    imps_pres: ['Present verb + present subjunctive', 'When the main verb is in the present, the future or an imperative, use the present subjunctive: quiero que vengas, le diré que te llame.', 'Le diré que te llame.'],
    imps_como: ['como si + imperfect subjunctive', 'como si (as if) always takes the imperfect subjunctive (or the pluperfect for the past): habla como si lo supiera todo, me miró como si no me conociera.', 'Habla como si fuera el jefe.']
  },
  data: `
cforms|Con más dinero, ___ por todo el mundo.|With more money, I’d travel all over the world.|viajar|cond;fut;impsubj|cond|viajaría;viajaré;viajara;viajaba||cf_reg|Con más dinero|
cforms|Yo en tu lugar no ___ nada.|If I were you, I wouldn’t say anything.|decir|cond;fut;impsubj|cond|diría;deciría;dijera;diré||cf_irr|Yo en tu lugar|
cforms|¿Qué ___ tú en mi situación?|What would you do in my situation?|hacer|cond;fut;impsubj|cond|harías;hacerías;hicieras;harás||cf_irr|en mi situación|
cforms|Dijo que ___ a las ocho.|He said he would come at eight.|venir|cond;fut;impsubj|cond|vendría;veniría;viniera;vendrá||cf_irr|Dijo que|The future in the past: the conditional.
cforms|Nosotros nunca ___ en una ciudad tan grande.|We would never live in such a big city.|vivir|cond;fut;impsubj|cond|viviríamos;viviríais;vivíamos;viviéramos||cf_reg|nunca|
cforms|Sin tu ayuda, no ___ terminar a tiempo.|Without your help, I couldn’t finish on time.|poder|cond;fut;impsubj|cond|podría;podería;pudiera;podré||cf_irr|Sin tu ayuda|
cforms|Creía que ___ más gente en la fiesta.|I thought there would be more people at the party.|haber|cond;fut;impsubj|cond|habría;habería;hubiera;habrá||cf_irr|Creía que|
cforms|Mis padres ___ encantados de conocerte.|My parents would be delighted to meet you.|estar|cond;fut;impsubj|cond|estarían;estarán;estuvieran;estaban||cf_reg|encantados|
cforms|Con un coche, ___ antes al trabajo.|With a car, you’d get to work earlier.|llegar (vosotros)|cond;fut;impsubj|cond|llegaríais;llegaríamos;llegaréis;llegarais||cf_reg|Con un coche|B2
cforms|Me prometiste que ___ la verdad.|You promised me you would tell the truth.|decir (tú)|cond;fut;impsubj|cond|dirías;decirías;dijeras;dirás||cf_irr|Me prometiste que|
cort|¿___ abrir la ventana, por favor?|Could you open the window, please?|poder (tú)|cond;pres;fut|cond|Podrías;Pudieras;Puedrías;Podrás||cort|por favor|
cort|Me ___ reservar una mesa para dos.|I’d like to book a table for two.|gustar|cond;pres;fut|cond|gustaría;gustara;gustará;gustaba||cort|reservar una mesa|
cort|Estás muy cansado: ___ descansar.|You’re very tired: you should rest.|deber (tú)|cond;pres;fut|cond|deberías;debieras;deberás;debías||cort|Estás muy cansado|
cort|Yo que tú, ___ al médico.|If I were you, I’d go to the doctor.|ir|cond;pres;fut|cond|iría;fuera;iré;iba||cort|Yo que tú|
cort|¿Le ___ un café?|Would you like a coffee?|apetecer|cond;pres;fut|cond|apetecería;apeteciera;apetecerá;apetece a||cort|un café|
cort|¿___ decirme dónde está la estación?|Could you tell me where the station is?|poder (usted)|cond;pres;fut|cond|Podría;Pudiera;Podía;Podrá||cort|dónde está la estación|
cort|Nos ___ hablar con el director.|We’d like to speak to the manager.|gustar|cond;pres;fut|cond|gustaría;gustaríamos;gustaríais;gustarían||cort|hablar con el director|The subject is hablar, so: nos gustaría.
cort|No ___ conducir tan rápido: es peligroso.|You shouldn’t drive so fast: it’s dangerous.|deber (vosotros)|cond;pres;fut|cond|deberíais;debríais;deberías;debieras||cort|es peligroso|
si1|Si ___ mañana, nos quedamos en casa.|If it rains tomorrow, we’ll stay at home.|llover|pres;fut;impsubj|pres|llueve;lloverá;llueva;lloviera||si1|Si|Never si + future: si llueve, not si lloverá.
si1|Si tienes tiempo, ___.|If you have time, call me.|llamar (tú)|pres;fut;imp|imp|llámame;me llamas;me llames;me llamarías||si1|Si tienes tiempo|
si1|Si estudias, ___ el examen.|If you study, you’ll pass the exam.|aprobar|pres;fut;impsubj|fut|aprobarás;aprobarías;aprobaras;apruebas||si1|Si estudias|
si1|Si ___ hambre, hay fruta en la cocina.|If you’re hungry, there’s fruit in the kitchen.|tener (tú)|pres;fut;impsubj|pres|tienes;tengas;tendrás;tuvieras||si1|Si|
si1|Si te duele la cabeza, ___ una aspirina.|If you have a headache, take an aspirin.|tomarse (tú)|pres;fut;imp|imp|tómate;te tomas;te tomarías;te tomaras||si1|Si te duele la cabeza|
si1|Si ___ a Madrid, avísame.|If you come to Madrid, let me know.|venir (tú)|pres;fut;impsubj|pres|vienes;vengas;vendrás;vinieras||si1|avísame|
si1|Si salimos ahora, ___ a tiempo.|If we leave now, we’ll get there on time.|llegar (nosotros)|pres;fut;impsubj|fut|llegaremos;llegaríamos;lleguemos;llegáramos||si1|Si salimos ahora|
si1|Si ___ calor, abre la ventana.|If you’re hot, open the window.|tener (tú)|pres;fut;impsubj|pres|tienes;tengas;tendrás;tuvieras||si1|abre la ventana|
si2|Si ___ dinero, me compraría una casa en la playa.|If I had money, I’d buy a house on the beach.|tener|impsubj;cond;pres|impsubj|tuviera;tendría;tengo;tenía||si2_forms|me compraría|
si2|Si yo ___ tú, no lo haría.|If I were you, I wouldn’t do it.|ser|impsubj;cond;pres|impsubj|fuera;sería;soy;era||si2_forms|no lo haría|
si2|Si tuviera más tiempo, ___ a tocar la guitarra.|If I had more time, I’d learn to play the guitar.|aprender|impsubj;cond;pres|cond|aprendería;aprendiera;aprenderé;aprendo||si2|Si tuviera más tiempo|
si2|Si ___ hablar con el presidente, ¿qué le dirías?|If you could talk to the president, what would you say to him?|poder (tú)|impsubj;cond;pres|impsubj|pudieras;podrías;puedes;podías||si2_forms|qué le dirías|
si2|Si viviera en España, ___ español todos los días.|If I lived in Spain, I would speak Spanish every day.|hablar|impsubj;cond;pres|cond|hablaría;hablara;hablaré;hablo||si2|Si viviera en España|
si2|Si no ___ tanto, estarías más sano.|If you didn’t smoke so much, you’d be healthier.|fumar (tú)|impsubj;cond;pres|impsubj|fumaras;fumarías;fumas;fumabas||si2_forms|estarías más sano|
si2|Si ___ a la lotería, dejaría de trabajar.|If I won the lottery, I’d stop working.|ganar (yo)|impsubj;cond;pres|impsubj|ganara;ganaría;gano;ganaba||si2_forms|dejaría de trabajar|
si2|¿Qué harías si ___ un millón de euros?|What would you do if you had a million euros?|tener (tú)|impsubj;cond;pres|impsubj|tuvieras;tendrías;tienes;tenías||si2_forms|Qué harías|
si2|Si hiciera buen tiempo, ___ a la playa.|If the weather were good, we’d go to the beach.|ir (nosotros)|impsubj;cond;pres|cond|iríamos;fuéramos;iremos;vamos||si2|Si hiciera buen tiempo|
si2|Si ___ más cerca, nos veríamos más.|If you lived closer, we’d see each other more.|vivir (vosotros)|impsubj;cond;pres|impsubj|vivierais;viviríais;vivís;vivíais||si2_forms|nos veríamos más|
si2|Si me ___ la verdad, te ayudaría.|If you told me the truth, I’d help you.|decir (tú)|impsubj;cond;pres|impsubj|dijeras;dirías;dices;decieras||si2_forms|te ayudaría|
si3|Si ___ que venías, te habría esperado.|If I had known you were coming, I would have waited for you.|saber|plpsubj;condp;impsubj|plpsubj|hubiera sabido;habría sabido;supiera;había sabido||si3|te habría esperado|
si3|Si hubieras estudiado, ___ el examen.|If you had studied, you would have passed the exam.|aprobar|plpsubj;condp;impsubj|condp|habrías aprobado;habías aprobado;aprobarías;aprobaste||si3|Si hubieras estudiado|hubieras aprobado is also correct in the main clause.
si3|Si ___ el autobús, no habríamos llegado tarde.|If we hadn’t missed the bus, we wouldn’t have been late.|perder (no, nosotros)|plpsubj;condp;impsubj|plpsubj|no hubiéramos perdido;no habríamos perdido;no perdiéramos;no habíamos perdido||si3|no habríamos llegado tarde|
si3|Si me lo hubieras dicho, te ___.|If you had told me, I would have helped you.|ayudar|plpsubj;condp;impsubj|condp|habría ayudado;habrías ayudado;ayudaría;había ayudado||si3|Si me lo hubieras dicho|
si3|Si ___ antes, ahora no estaría tan cansado.|If I had gone to bed earlier, I wouldn’t be so tired now.|acostarse|plpsubj;condp;impsubj|plpsubj|me hubiera acostado;me habría acostado;me acostara;me había acostado||si_mixed|ahora no estaría|
si3|Si hubiera estudiado medicina, ahora ___ médico.|If I had studied medicine, I would be a doctor now.|ser|plpsubj;condp;cond|cond|sería;habría sido;fuera;hubiera sido||si_mixed|ahora|A past condition with a present result: the plain conditional.
si3|¿Qué habrías hecho si ___ en mi lugar?|What would you have done if you had been in my place?|estar (tú)|plpsubj;condp;impsubj|plpsubj|hubieras estado;habrías estado;estuvieras;habías estado||si3|Qué habrías hecho|
si3|Si no ___ tanto, no habríamos tenido el accidente.|If it hadn’t rained so much, we wouldn’t have had the accident.|llover|plpsubj;condp;impsubj|plpsubj|hubiera llovido;habría llovido;lloviera;había llovido||si3|no habríamos tenido|
imps|Mi madre me pidió que ___ al supermercado.|My mother asked me to go to the supermarket.|ir|impsubj;presubj;cond|impsubj|fuera;vaya;iría;iba||imps_past|me pidió que|
imps|Quería que ___ a mi fiesta.|I wanted you to come to my party.|venir (tú)|impsubj;presubj;cond|impsubj|vinieras;vengas;vendrías;venieras||imps_past|Quería que|
imps|Quiero que ___ a mi fiesta.|I want you to come to my party.|venir (tú)|impsubj;presubj;cond|presubj|vengas;vinieras;vendrías;vienes||imps_pres|Quiero que|
imps|Me gustaría que ___ más a menudo.|I’d like you to visit us more often.|visitar (vosotros)|impsubj;presubj;cond|impsubj|nos visitarais;nos visitéis;nos visitaríais;nos visitáis||imps_past|Me gustaría que|After the conditional too: imperfect subjunctive.
imps|Habla como si lo ___ todo.|He talks as if he knew everything.|saber|impsubj;presubj;cond|impsubj|supiera;sepa;sabría;sabe||imps_como|como si|
imps|Era importante que ___ pronto.|It was important that we arrived early.|llegar (nosotros)|impsubj;presubj;cond|impsubj|llegáramos;lleguemos;llegaríamos;llegaramos||imps_past|Era importante que|The nosotros form has an accent: llegáramos.
imps|El profesor nos dijo que ___ el capítulo tres.|The teacher told us to read chapter three.|leer|impsubj;presubj;cond|impsubj|leyéramos;leamos;leeríamos;leíamos||imps_past|nos dijo que|
imps|Me miró como si no me ___.|She looked at me as if she didn’t know me.|conocer|impsubj;presubj;cond|impsubj|conociera;conozca;conocería;conocía||imps_como|como si|
imps|No creía que ___ verdad.|I didn’t believe it was true.|ser|impsubj;presubj;cond|impsubj|fuera;sea;sería;era||imps_past|No creía que|
imps|Le diré que te ___ mañana.|I’ll tell him to call you tomorrow.|llamar|impsubj;presubj;cond|presubj|llame;llamara;llamaría;llama||imps_pres|Le diré que|
imps|Buscaban a alguien que ___ chino.|They were looking for someone who spoke Chinese.|hablar|impsubj;presubj;cond|impsubj|hablara;hable;hablaría;hablaba||imps_past|Buscaban a alguien|C1
imps|Me alegré mucho de que ___ el trabajo.|I was very glad that you got the job.|conseguir (tú)|impsubj;presubj;cond|impsubj|consiguieras;consigas;conseguirías;conseguieras||imps_past|Me alegré mucho de que|
`
});
