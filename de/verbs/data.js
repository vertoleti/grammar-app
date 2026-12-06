/* Verben & Zeiten. Format: see shared/lines.js. Each item lists its own choices. */
buildLine({
  id: 'de-verbs', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right',
  kinds: [],
  topics: {
    praes: 'Präsens · Present tense',
    modal: 'Modalverben · Modal verbs',
    perf: 'Perfekt: haben oder sein · Perfect: haben or sein',
    part: 'Partizip II · Past participle',
    praet: 'Präteritum · Simple past'
  },
  levels: { praes: 'A1', modal: 'A2', perf: 'A2', part: 'A2', praet: 'B1' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    praes: [['reg', 'Regular verbs', 'praes_reg'], ['stem', 'Vowel change: fährst, liest', 'praes_stem'], ['irr', 'sein, haben, werden, wissen', 'praes_irr']],
    modal: [['which', 'Which modal verb', 'modal'], ['neg', 'nicht müssen and möchten', 'modal_neg modal_polite']],
    part: [['wsm', 'Weak, strong or mixed', 'part_weak part_strong part_mixed'], ['noge', 'No ge-: studiert', 'part_noge'], ['sep', 'Separable: eingekauft', 'part_sep']],
    praet: [['weak', 'Weak verbs: machte', 'praet_weak'], ['strong', 'Strong verbs: kam, ging', 'praet_strong'], ['mixed', 'Mixed verbs: brachte, dachte', 'praet_mixed'], ['aux', 'sein, haben, werden and modals', 'praet_aux']]
  },
  opts: {
    reg: { name: 'Regelmäßig · Regular', use: 'stem + -e, -st, -t, -en, -t, -en; stems in -t or -d add -e- (du arbeitest)' },
    stem: { name: 'Vokalwechsel · Vowel change', use: 'strong verbs change the vowel in the du- and er-forms only: a → ä (fahren, fährst), e → i (sprechen, spricht), e → ie (lesen, liest)' },
    irr: { name: 'Unregelmäßig · Irregular', use: 'sein, haben, werden and wissen have their own forms to learn by heart' },
    koennen: { name: 'können · ability, possibility', use: 'can, be able to: ich kann, du kannst, er kann' },
    muessen: { name: 'müssen · necessity', use: 'must, have to: ich muss, du musst. Nicht müssen = don’t have to' },
    duerfen: { name: 'dürfen · permission', use: 'may, be allowed to: ich darf. Nicht dürfen = must not' },
    wollen: { name: 'wollen · intention', use: 'want to, plan to: ich will, du willst' },
    sollen: { name: 'sollen · someone else’s wish', use: 'be supposed to, shall: advice or orders from another person, and offers (Soll ich …?)' },
    moechten: { name: 'möchten · polite wish', use: 'would like to: the polite way to say what you want' },
    haben: { name: 'Perfekt mit haben · with haben', use: 'most verbs: all verbs with an accusative object, reflexive verbs, and verbs with no movement or change of state (schlafen, arbeiten)' },
    sein: { name: 'Perfekt mit sein · with sein', use: 'verbs of movement from A to B (gehen, fahren, fliegen), changes of state (aufwachen, sterben, werden), and sein, bleiben, passieren' },
    weak: { name: 'Schwach · Weak (regular)', use: 'no vowel change. Participle ge- … -t (gemacht); simple past -te (machte)' },
    strong: { name: 'Stark · Strong', use: 'vowel change. Participle ge- … -en (gelesen, gegangen); simple past with a new vowel and no ending in the ich/er-form (kam, ging)' },
    mixed: { name: 'Gemischt · Mixed', use: 'vowel change but weak endings: bringen – brachte – gebracht, denken – dachte – gedacht, wissen – wusste – gewusst, kennen – kannte – gekannt' },
    noge: { name: 'Ohne ge- · No ge-', use: 'verbs in -ieren (studiert) and verbs with an inseparable prefix be-, ge-, er-, ver-, zer-, ent-, emp-, miss- (verstanden, besucht)' },
    sep: { name: 'Trennbar · Separable', use: 'the ge- goes between the prefix and the verb: abgeholt, aufgestanden, eingekauft' },
    aux: { name: 'Hilfs- und Modalverb · Auxiliary or modal', use: 'sein (war), haben (hatte), werden (wurde) and the modals (konnte, musste, durfte, wollte, sollte): learn them by heart; modals lose the umlaut' }
  },
  rules: {
    praes_reg: ['Regular present tense', 'Take the stem (infinitive minus -en) and add -e, -st, -t, -en, -t, -en. If the stem ends in -t or -d (arbeiten, finden) or in a consonant + m/n (öffnen), add an -e- before -st and -t: du arbeitest, er findet.', 'du machst, du arbeitest'],
    praes_stem: ['Vowel change in du and er/sie/es', 'Many strong verbs change their vowel only in the du- and er/sie/es-forms. The other forms stay regular. a → ä: fahren, schlafen, tragen. e → i: sprechen, nehmen, geben, essen. e → ie: lesen, sehen.', 'ich fahre, du fährst, er fährt, wir fahren'],
    praes_irr: ['sein, haben, werden, wissen', 'sein: bin, bist, ist, sind, seid, sind. haben: habe, hast, hat, haben, habt, haben. werden: werde, wirst, wird, werden, werdet, werden. wissen: weiß, weißt, weiß, wissen, wisst, wissen.', 'Ihr seid nett. Weißt du das?'],
    modal: ['Modal verb + infinitive at the end', 'The modal verb is conjugated in position 2 and the main verb goes to the end as an infinitive. In the singular, modals have no ending in the ich- and er-forms and usually a different vowel: ich kann, er muss, ich darf, er will.', 'Hier darf man nicht rauchen.'],
    modal_neg: ['Nicht müssen ≠ must not', 'Nicht müssen means “don’t have to” (it isn’t necessary). “Must not” is nicht dürfen.', 'Du musst nicht kommen. Du darfst nicht rauchen.'],
    modal_polite: ['Möchten for polite wishes', 'Ich möchte is the standard polite way to ask for something or say what you want. Ich will sounds blunt in a shop or restaurant.', 'Wir möchten ein Zimmer reservieren.'],
    perf_haben: ['Perfekt with haben', 'Most verbs form the perfect with haben + participle at the end: all verbs with an accusative object, reflexive verbs, and verbs that don’t describe movement to a new place or a change of state.', 'Ich habe lange geschlafen.'],
    perf_sein: ['Perfekt with sein', 'Verbs that describe movement from one place to another (gehen, fahren, fliegen, kommen, schwimmen across), a change of state (aufwachen, einschlafen, sterben, werden), and sein, bleiben, passieren take sein.', 'Wir sind ins Kino gegangen.'],
    perf_object: ['Movement verbs with an object take haben', 'When fahren, fliegen and similar verbs have an accusative object (you drive something), they take haben.', 'Ich habe das Auto in die Garage gefahren.'],
    part_weak: ['Weak participle: ge- … -t', 'Regular verbs: ge + stem + t. Stems in -t or -d add -et: gearbeitet, geredet.', 'geschickt, gearbeitet'],
    part_strong: ['Strong participle: ge- … -en', 'Strong verbs end in -en and often change the vowel: gehen – gegangen, lesen – gelesen, trinken – getrunken. Learn them with the verb.', 'gelesen, gegangen'],
    part_mixed: ['Mixed participle: vowel change + -t', 'A few verbs change the vowel but end in -t: bringen – gebracht, denken – gedacht, kennen – gekannt, wissen – gewusst, nennen – genannt.', 'gebracht, gedacht'],
    part_noge: ['No ge-', 'Verbs in -ieren and verbs with an inseparable prefix (be-, ge-, er-, ver-, zer-, ent-, emp-, miss-) have no ge-: studiert, verstanden, besucht, gefallen.', 'Wir haben in Rom studiert.'],
    part_sep: ['Separable verbs: ge- in the middle', 'With separable prefixes (ab-, an-, auf-, aus-, ein-, mit-, zu- …) the ge- goes between the prefix and the stem.', 'abgeholt, aufgestanden'],
    praet_weak: ['Weak simple past: -te', 'Stem + -te, -test, -te, -ten, -tet, -ten. Stems in -t, -d or consonant + n add -e-: arbeitete, regnete.', 'Als Kind wohnte ich in Köln.'],
    praet_strong: ['Strong simple past: new vowel, no ending', 'Strong verbs change the vowel and have no ending in the ich- and er/sie/es-forms: kommen – kam, gehen – ging, fahren – fuhr, singen – sang. Plural: kamen, gingen.', 'Er kam um neun nach Hause.'],
    praet_mixed: ['Mixed simple past', 'Vowel change and weak endings: wissen – wusste, denken – dachte, bringen – brachte, kennen – kannte, erkennen – erkannte.', 'Ich wusste das nicht.'],
    praet_aux: ['Simple past of sein, haben, werden and modals', 'In speech, Germans use the Präteritum mainly for these verbs: war, hatte, wurde, konnte, musste, durfte, wollte, sollte. Modals lose their umlaut: konnte, not könnte (that is Konjunktiv II).', 'Sie war sehr müde.']
  },
  fnote: q => `${q.hint ? q.hint + ': ' : ''}${q.forms[q.a2]}.`,
  data: `
praes|Du ___ sehr schnell.|You drive very fast.|fahren|reg;stem;irr|stem|fahrst;fährst;fahrt;fährt|fährst|praes_stem|Du|
praes|Er ___ jeden Abend ein Buch.|He reads a book every evening.|lesen|reg;stem;irr|stem|lest;liest;lesst;les|liest|praes_stem|Er|
praes|Was ___ du morgen?|What are you doing tomorrow?|machen|reg;stem;irr|reg|machst;macht;machest;mach|machst|praes_reg|du|
praes|Sie ___ sehr gut Deutsch.|She speaks German very well.|sprechen|reg;stem;irr|stem|sprecht;spricht;sprichst;sprech|spricht|praes_stem|Sie|
praes|Ihr ___ wirklich nett.|You (all) are really nice.|sein|reg;stem;irr|irr|seid;sind;seit;bist|seid|praes_irr|Ihr|Seid is the verb; seit means “since”.
praes|Wir ___ heute keine Zeit.|We don't have time today.|haben|reg;stem;irr|irr|haben;habt;hat;hast|haben|praes_irr|Wir|
praes|___ du, wo er wohnt?|Do you know where he lives?|wissen|reg;stem;irr|irr|Weißt;Wisst;Wissen;Weiß|Weißt|praes_irr|du||A2
praes|Es ___ langsam dunkel.|It's slowly getting dark.|werden|reg;stem;irr|irr|wird;werdet;wirst;werd|wird|praes_irr|Es|
praes|Er ___ den Bus um acht.|He takes the bus at eight.|nehmen|reg;stem;irr|stem|nehmt;nimmt;nimmst;nehmet|nimmt|praes_stem|Er|Nehmen also changes a consonant: du nimmst, er nimmt.
praes|Du ___ zu viel.|You work too much.|arbeiten|reg;stem;irr|reg|arbeitst;arbeitest;arbeitet;arbeit|arbeitest|praes_reg|Du|
praes|Das Baby ___ noch.|The baby is still asleep.|schlafen|reg;stem;irr|stem|schlaft;schläft;schläfst;schlafen|schläft|praes_stem|Das Baby|
praes|Was ___ du dort?|What do you see there?|sehen|reg;stem;irr|stem|sehst;siehst;sieht;seht|siehst|praes_stem|du|
modal|Ich ___ leider nicht kommen, ich bin krank.|Unfortunately I can't come; I'm ill.||koennen;muessen;duerfen;wollen;sollen|koennen|kann;muss;darf;will;soll|kann|modal|krank|
modal|Hier ___ man nicht rauchen.|You're not allowed to smoke here.||koennen;muessen;duerfen;wollen;sollen|duerfen|kann;muss;darf;will;soll|darf|modal|nicht rauchen|
modal|Ich ___ morgen früh aufstehen, ich habe einen Termin.|I have to get up early tomorrow; I have an appointment.||koennen;muessen;duerfen;wollen;sollen|muessen|kann;muss;darf;will;soll|muss|modal|Termin|
modal|Du ___ nicht kommen, wenn du keine Zeit hast.|You don't have to come if you haven't got time.||koennen;muessen;duerfen;wollen;sollen|muessen|kannst;musst;darfst;willst;sollst|musst|modal_neg|wenn du keine Zeit hast||B1
modal|Mein Sohn ___ Pilot werden.|My son wants to become a pilot.||koennen;muessen;duerfen;wollen;sollen|wollen|kann;muss;darf;will;soll|will|modal|werden|
modal|Der Arzt sagt, ich ___ mehr schlafen.|The doctor says I should sleep more.||koennen;muessen;duerfen;wollen;sollen|sollen|kann;muss;darf;will;soll|soll|modal|Der Arzt sagt|
modal|___ ihr Englisch sprechen?|Can you (all) speak English?||koennen;muessen;duerfen;wollen;sollen|koennen|Könnt;Müsst;Dürft;Wollt;Sollt|Könnt|modal|sprechen|
modal|Wir ___ gern ein Zimmer reservieren.|We'd like to book a room.||koennen;muessen;duerfen;wollen;moechten|moechten|können;müssen;dürfen;wollen;möchten|möchten|modal_polite|gern|
modal|___ ich das Fenster öffnen?|Shall I open the window?||koennen;muessen;duerfen;wollen;sollen|sollen|Kann;Muss;Darf;Will;Soll|Soll|modal|ich|An offer to do something for someone: Soll ich …?|B1
modal|Kinder ___ hier nicht schwimmen.|Children aren't allowed to swim here.||koennen;muessen;duerfen;wollen;sollen|duerfen|können;müssen;dürfen;wollen;sollen|dürfen|modal|nicht schwimmen|
perf|Wir ___ gestern ins Kino gegangen.|We went to the cinema yesterday.||haben;sein|sein|haben;sind;hatten;waren|sind|perf_sein|gegangen|
perf|Ich ___ lange geschlafen.|I slept for a long time.||haben;sein|haben|habe;bin;hatte;war|habe|perf_haben|geschlafen|
perf|Er ___ in Berlin geblieben.|He stayed in Berlin.||haben;sein|sein|hat;ist;hatte;war|ist|perf_sein|geblieben|Bleiben takes sein, although nothing moves.
perf|Was ___ passiert?|What happened?||haben;sein|sein|hat;ist;habe;sind|ist|perf_sein|passiert|
perf|___ du schon gegessen?|Have you eaten yet?||haben;sein|haben|Hast;Bist;Hat;Ist|Hast|perf_haben|gegessen|
perf|Sie ___ um sieben aufgewacht.|She woke up at seven.||haben;sein|sein|hat;ist;habe;sind|ist|perf_sein|aufgewacht|Waking up is a change of state.
perf|Ich ___ das Auto in die Garage gefahren.|I drove the car into the garage.||haben;sein|haben|habe;bin;hatte;war|habe|perf_object|das Auto||B1
perf|Wir ___ über den See geschwommen.|We swam across the lake.||haben;sein|sein|haben;sind;hatten;waren|sind|perf_sein|über den See|Swimming to the other side is movement from A to B.|B1
perf|Das Baby ___ die ganze Nacht geweint.|The baby cried all night.||haben;sein|haben|hat;ist;habe;sind|hat|perf_haben|geweint|
perf|Meine Oma ___ letztes Jahr gestorben.|My grandma died last year.||haben;sein|sein|hat;ist;hatte;war|ist|perf_sein|gestorben|
perf|Wir ___ uns im Urlaub gut erholt.|We had a good rest on holiday.||haben;sein|haben|haben;sind;hatten;waren|haben|perf_haben|uns|Reflexive verbs always take haben.|B1
part|Ich habe dir eine E-Mail ___.|I sent you an email.|schicken|weak;strong;mixed;noge;sep|weak|geschickt;geschicken;schickt;geschickte|geschickt|part_weak|habe|
part|Hast du das Buch schon ___?|Have you read the book yet?|lesen|weak;strong;mixed;noge;sep|strong|gelest;gelesen;lesen;geliest|gelesen|part_strong|Hast|
part|Wir haben in Rom ___.|We studied in Rome.|studieren|weak;strong;mixed;noge;sep|noge|gestudiert;studiert;studieren;gestudieren|studiert|part_noge|haben|
part|Er hat mich am Bahnhof ___.|He picked me up at the station.|abholen|weak;strong;mixed;noge;sep|sep|abgeholt;geabholt;abholt;abgeholen|abgeholt|part_sep|hat|
part|Ich habe das Problem nicht ___.|I didn't understand the problem.|verstehen|weak;strong;mixed;noge;sep|noge|verstanden;geverstanden;verstehet;verstand|verstanden|part_noge|habe||B1
part|Sie ist nach Hause ___.|She went home.|gehen|weak;strong;mixed;noge;sep|strong|gegeht;gegangen;gangen;gegehen|gegangen|part_strong|ist|
part|Wann bist du ___?|When did you get up?|aufstehen|weak;strong;mixed;noge;sep|sep|aufgestanden;aufgestehen;geaufstanden;aufstanden|aufgestanden|part_sep|bist|
part|Wir haben den ganzen Tag ___.|We worked all day.|arbeiten|weak;strong;mixed;noge;sep|weak|gearbeitt;gearbeitet;arbeitet;gearbeiten|gearbeitet|part_weak|haben|
part|Hat dir der Film ___?|Did you like the film?|gefallen|weak;strong;mixed;noge;sep|noge|gefallen;gegefallen;gefallt;gefällt|gefallen|part_noge|Hat|Ge- is already part of the verb, so no second ge-.|B1
part|Ich habe ihm ein Geschenk ___.|I brought him a present.|bringen|weak;strong;mixed;noge;sep|mixed|gebringt;gebracht;gebrungen;bracht|gebracht|part_mixed|habe||B1
part|Wir haben oft an dich ___.|We often thought of you.|denken|weak;strong;mixed;noge;sep|mixed|gedenkt;gedacht;gedanken;dachten|gedacht|part_mixed|haben||B1
part|Hast du schon ___?|Have you done the shopping yet?|einkaufen|weak;strong;mixed;noge;sep|sep|eingekauft;geeinkauft;einkauft;eingekaufen|eingekauft|part_sep|Hast|
praet|Als Kind ___ ich in Köln.|As a child I lived in Cologne.|wohnen|weak;strong;mixed;aux|weak|wohnte;wohnt;wohnen;wohnten|wohnte|praet_weak|Als Kind|
praet|Gestern ___ wir keine Zeit.|We had no time yesterday.|haben|weak;strong;mixed;aux|aux|hatten;habten;hätten;haben|hatten|praet_aux|Gestern|
praet|Er ___ um neun nach Hause.|He came home at nine.|kommen|weak;strong;mixed;aux|strong|kommte;kam;kamen;komm|kam|praet_strong|um neun|
praet|Sie ___ sehr müde.|She was very tired.|sein|weak;strong;mixed;aux|aux|war;wart;waren;ist|war|praet_aux|Sie|
praet|Ich ___ nicht, dass du hier bist.|I didn't know you were here.|wissen|weak;strong;mixed;aux|mixed|wusste;wisste;weißte;wusst|wusste|praet_mixed|nicht|
praet|Wir ___ den ganzen Abend.|We sang the whole evening.|singen|weak;strong;mixed;aux|strong|singten;sangen;sungen;sang|sangen|praet_strong|Wir|
praet|Es ___ die ganze Nacht.|It rained all night.|regnen|weak;strong;mixed;aux|weak|regnete;regnte;rann;regnet|regnete|praet_weak|die ganze Nacht|
praet|Er ___ seinen Schlüssel nicht finden.|He couldn't find his key.|können|weak;strong;mixed;aux|aux|konnte;könnte;kann;konnt|konnte|praet_aux|finden|Not könnte: that is Konjunktiv II, “could, would be able to”.
praet|Der Zug ___ pünktlich ab.|The train left on time.|abfahren|weak;strong;mixed;aux|strong|fuhr;fahrte;fährt;fuhren|fuhr|praet_strong|ab|In a main clause the separable prefix goes to the end.
praet|Ich ___ ihn sofort.|I recognised him immediately.|erkennen|weak;strong;mixed;aux|mixed|erkannte;erkennte;erkann;erkannt|erkannte|praet_mixed|sofort|
praet|Was ___ du als Kind werden?|What did you want to be as a child?|wollen|weak;strong;mixed;aux|aux|wolltest;wollst;willst;wölltest|wolltest|praet_aux|als Kind|
praet|Plötzlich ___ das Telefon.|Suddenly the phone rang.|klingeln|weak;strong;mixed;aux|weak|klingelte;klang;klingelt;klingte|klingelte|praet_weak|Plötzlich|
praet|Wir ___ an den See.|We went to the lake.|fahren|weak;strong;mixed;aux|strong|fuhren;fahrten;fuhr;führen|fuhren|praet_strong|an den See|
praes|Sie ___ Deutsch und Englisch.|She speaks German and English.|sprechen|reg;stem;irr|stem|sprecht;spricht;sprechen;sprichst|spricht|praes_stem|Sie|
praes|Was ___ du heute Abend?|What are you eating tonight?|essen|reg;stem;irr|stem|esst;isst;essen;ist|isst|praes_stem|du|
praes|Ihr ___ morgen nach Wien.|You're going to Vienna tomorrow.|fahren|reg;stem;irr|reg|fahrt;fährt;fahren;fährst|fahrt|praes_reg|Ihr|With ihr there is no vowel change: ihr fahrt.
praes|Er ___ jeden Tag bis acht Uhr.|He sleeps until eight every day.|schlafen|reg;stem;irr|stem|schlaft;schläft;schlafen;schläfst|schläft|praes_stem|Er|
praes|Wir ___ in einer kleinen Wohnung.|We live in a small flat.|wohnen|reg;stem;irr|reg|wohnen;wohnt;wohnst;wohne|wohnen|praes_reg|Wir|
praes|___ du mir bitte das Salz?|Will you pass me the salt, please?|geben|reg;stem;irr|stem|Gibst;Gebst;Gibt;Geben|Gibst|praes_stem|du|
praes|Mein Bruder ___ in Hamburg.|My brother works in Hamburg.|arbeiten|reg;stem;irr|reg|arbeitet;arbeit;arbeitest;arbeiten|arbeitet|praes_reg|Mein Bruder|Stems ending in -t add an -e-: er arbeitet.
praes|Das Kind ___ schon sehr viel.|The child already knows a lot.|wissen|reg;stem;irr|irr|weiß;wisst;wissen;weißt|weiß|praes_irr|Das Kind|
praes|Du ___ wirklich müde aus.|You really look tired.|aussehen|reg;stem;irr|stem|siehst;sehst;sieht;seht|siehst|praes_stem|Du|The prefix aus goes to the end: du siehst … aus.
praes|___ ihr am Wochenende Zeit?|Do you have time at the weekend?|haben|reg;stem;irr|irr|Habt;Hat;Habst;Haben|Habt|praes_irr|ihr|
modal|Ich ___ morgen früh aufstehen, mein Zug fährt um sechs.|I have to get up early tomorrow; my train leaves at six.||koennen;muessen;duerfen;wollen;sollen|muessen|kann;muss;darf;will;soll|muss|modal|mein Zug fährt um sechs|
modal|Der Arzt sagt, ich ___ mehr Wasser trinken.|The doctor says I should drink more water.||koennen;muessen;duerfen;wollen;sollen|sollen|kann;muss;darf;will;soll|soll|modal|Der Arzt sagt|Sollen: someone else advises or expects it.
modal|Wir ___ nächstes Jahr nach Japan reisen.|We want to travel to Japan next year.||koennen;muessen;duerfen;wollen;sollen|wollen|können;müssen;dürfen;wollen;sollen|wollen|modal|nächstes Jahr|
modal|Du ___ keine Angst haben, der Hund ist lieb.|You don't need to be afraid; the dog is friendly.||koennen;muessen;duerfen;wollen;sollen|muessen|kannst;musst;darfst;willst;sollst|musst|modal_neg|keine Angst|Nicht/kein + müssen = don't need to, not "mustn't".
modal|Meine Tochter ___ schon schwimmen.|My daughter can already swim.||koennen;muessen;duerfen;wollen;sollen|koennen|kann;muss;darf;will;soll|kann|modal|schon schwimmen|
modal|Ihr ___ hier nicht parken, das ist ein Feuerwehrweg.|You're not allowed to park here; it's a fire lane.||koennen;muessen;duerfen;wollen;sollen|duerfen|könnt;müsst;dürft;wollt;sollt|dürft|modal_neg|nicht parken|Nicht dürfen = mustn't.
modal|Ich ___ gern einen Kaffee, bitte.|I'd like a coffee, please.||koennen;moechten;duerfen;wollen;sollen|moechten|kann;möchte;darf;will;soll|möchte|modal_polite|gern|Möchte is the polite way to say what you want.
modal|___ du mir kurz helfen?|Can you help me for a moment?||koennen;muessen;duerfen;wollen;sollen|koennen|Kannst;Musst;Darfst;Willst;Sollst|Kannst|modal_polite|helfen|
modal|Was ___ ich jetzt machen?|What am I supposed to do now?||koennen;muessen;duerfen;wollen;sollen|sollen|kann;muss;darf;will;soll|soll|modal|Was|Sollen in a question: asking for advice or instructions.
perf|Sie ___ gestern spät nach Hause gekommen.|She came home late yesterday.||haben;sein|sein|ist;hat;war;hatte|ist|perf_sein|gekommen|Movement from A to B: sein.
perf|Wir ___ den ganzen Abend Karten gespielt.|We played cards all evening.||haben;sein|haben|haben;sind;hatten;waren|haben|perf_haben|gespielt|
perf|Das Kind ___ schnell eingeschlafen.|The child fell asleep quickly.||haben;sein|sein|ist;hat;war;hatte|ist|perf_sein|eingeschlafen|A change of state (falling asleep): sein.
perf|___ du schon gefrühstückt?|Have you had breakfast yet?||haben;sein|haben|Hast;Bist;Hattest;Warst|Hast|perf_haben|gefrühstückt|
perf|Der Preis ___ stark gestiegen.|The price has risen sharply.||haben;sein|sein|ist;hat;war;hatte|ist|perf_sein|gestiegen|Steigen is a change of state: sein.
perf|Ich ___ letzte Woche in Rom gewesen.|I was in Rome last week.||haben;sein|sein|bin;habe;war;hatte|bin|perf_sein|gewesen|Sein, bleiben and werden take sein too.
perf|Er ___ sein Fahrrad in die Garage gefahren.|He rode his bike into the garage.||haben;sein|haben|hat;ist;hatte;war|hat|perf_object|sein Fahrrad|With an object (moving something), fahren takes haben.
perf|Wie lange ___ ihr in Berlin geblieben?|How long did you stay in Berlin?||haben;sein|sein|seid;habt;wart;hattet|seid|perf_sein|geblieben|
perf|Die Kinder ___ im Garten Fußball gespielt.|The children played football in the garden.||haben;sein|haben|haben;sind;hatten;waren|haben|perf_haben|gespielt|
part|Wir haben den Film schon ___.|We've already seen the film.|sehen|weak;strong;mixed;noge;sep|strong|gesehen;gesieht;gesehnt;sahen|gesehen|part_strong|haben|
part|Hast du die Rechnung schon ___?|Have you paid the bill yet?|bezahlen|weak;strong;mixed;noge;sep|noge|bezahlt;gebezahlt;bezahlen;gezahlt|bezahlt|part_noge|Hast|Verbs starting with be-, ver-, er-, ent-, zer-, ge- take no ge-: bezahlt.
part|Ich habe dich gestern ___.|I called you yesterday.|anrufen|weak;strong;mixed;noge;sep|sep|angerufen;geanrufen;anrufen;angeruft|angerufen|part_sep|habe|Separable verbs: the ge- goes between the prefix and the verb: an-ge-rufen.
part|Er hat mir nichts davon ___.|He didn't tell me anything about it.|erzählen|weak;strong;mixed;noge;sep|noge|erzählt;geerzählt;erzählen;gezählt|erzählt|part_noge|hat|
part|Ich habe nicht an dich ___.|I didn't think of you.|denken|weak;strong;mixed;noge;sep|mixed|gedacht;gedenkt;gedanken;denkt|gedacht|part_mixed|habe|Mixed verbs change the vowel but end in -t: denken – gedacht.
part|Das Konzert hat schon ___.|The concert has already started.|anfangen|weak;strong;mixed;noge;sep|sep|angefangen;geanfangen;angefangt;anfangen|angefangen|part_sep|hat|
part|Wir haben im Urlaub viel ___.|We travelled a lot on holiday.|reisen|weak;strong;mixed;noge;sep|weak|gereist;gereisen;reist;gerisen|gereist|part_weak|haben|
part|Wer hat das Fenster ___?|Who broke the window?|zerbrechen|weak;strong;mixed;noge;sep|noge|zerbrochen;gezerbrochen;zerbricht;zerbrecht|zerbrochen|part_noge|hat|Zer- takes no ge-, and brechen is strong: zerbrochen.
praet|Gestern ___ es den ganzen Tag.|It rained all day yesterday.|regnen|weak;strong;mixed;aux|weak|regnete;regnet;regnte;rann|regnete|praet_weak|Gestern|Stems ending in -n after a consonant add -e-: regnete.
praet|Als ich klein war, ___ ich jeden Tag Milch.|When I was little, I drank milk every day.|trinken|weak;strong;mixed;aux|strong|trank;trinkte;trunk;tranken|trank|praet_strong|Als|
praet|Der Zug ___ pünktlich um neun ab.|The train left punctually at nine.|abfahren|weak;strong;mixed;aux|strong|fuhr;fahrte;fuhren;fährt|fuhr|praet_strong|Der Zug|In a main clause the prefix goes to the end: fuhr … ab.
praet|Wir ___ nicht, wo der Bahnhof war.|We didn't know where the station was.|wissen|weak;strong;mixed;aux|mixed|wussten;wissten;wusstet;wissen|wussten|praet_mixed|Wir|
praet|Früher ___ hier eine Bäckerei.|There used to be a bakery here.|sein|weak;strong;mixed;aux|aux|war;ist;wäre;wurde|war|praet_aux|Früher|
praet|Sie ___ lange auf ihre Freundin.|She waited a long time for her friend.|warten|weak;strong;mixed;aux|weak|wartete;wartet;wartte;wort|wartete|praet_weak|Sie|
praet|Der Junge ___ schnell nach Hause.|The boy ran home quickly.|laufen|weak;strong;mixed;aux|strong|lief;laufte;läuft;liefen|lief|praet_strong|Der Junge|
praet|Ich ___ an ihn, aber ich rief ihn nicht an.|I thought of him, but I didn't call him.|denken|weak;strong;mixed;aux|mixed|dachte;denkte;dacht;dächte|dachte|praet_mixed|Ich|
praet|Sie ___ den ganzen Abend kein Wort.|She didn't say a word all evening.|sagen|weak;strong;mixed;aux|weak|sagte;sag;sagt;gesagt|sagte|praet_weak|den ganzen Abend|
praet|Nach dem Essen ___ wir einen Spaziergang.|After the meal we went for a walk.|machen|weak;strong;mixed;aux|weak|machten;machen;mochten;macht|machten|praet_weak|Nach dem Essen|
praet|Wir ___ uns im Urlaub kennen.|We got to know each other on holiday.|lernen|weak;strong;mixed;aux|weak|lernten;lernen;lernte;gelernt|lernten|praet_weak|im Urlaub|
praet|Er ___ nicht, was er sagen sollte.|He didn't know what to say.|wissen|weak;strong;mixed;aux|mixed|wusste;wisste;weißte;wüsste|wusste|praet_mixed|sagen sollte|
praet|Ich ___ an dich.|I was thinking of you.|denken|weak;strong;mixed;aux|mixed|dachte;denkte;dächte;dacht|dachte|praet_mixed|an dich|
praet|Die Kinder ___ im Garten.|The children were playing in the garden.|spielen|weak;strong;mixed;aux|weak|spielten;spielte;spielen;gespielt|spielten|praet_weak|im Garten|
praet|Sie ___ ihm einen Brief.|She wrote him a letter.|schreiben|weak;strong;mixed;aux|strong|schrieb;schreibte;schrieben;schreibt|schrieb|praet_strong|einen Brief|
praet|Damals ___ wir noch keine Kinder.|Back then we didn't have children yet.|haben|weak;strong;mixed;aux|aux|hatten;habten;hätten;hattet|hatten|praet_aux|Damals|
praet|Er ___ früher Lehrer werden.|He wanted to become a teacher in the past.|wollen|weak;strong;mixed;aux|aux|wollte;willte;wollt;wöllte|wollte|praet_aux|früher|Modals lose the umlaut in the Präteritum: konnte, musste, durfte.
praet|Wir ___ lange auf den Bus.|We waited a long time for the bus.|warten|weak;strong;mixed;aux|weak|warteten;wartten;warten;wartet|warteten|praet_weak|lange|Stems in -t add -e-: warteten.
praes|Er ___ jeden Abend die Zeitung.|He reads the newspaper every evening.|lesen|reg;stem;irr|stem|lest;liest;lesst;lies|liest|praes_stem|Er|
praes|Ihr ___ sehr gut Deutsch.|You (all) speak German very well.|sprechen|reg;stem;irr|reg|sprecht;sprichst;spricht;sprechen|sprecht|praes_reg|Ihr|The vowel change only happens with du and er/sie/es.
praes|Sie ___ Lehrerin.|She is a teacher.|sein|reg;stem;irr|irr|ist;seid;sind;bist|ist|praes_irr|Lehrerin|
modal|___ du schwimmen?|Can you swim?||koennen;muessen;duerfen;wollen;sollen|koennen|Kannst;Musst;Darfst;Willst;Sollst|Kannst|modal|schwimmen|
perf|Ich ___ gestern lange geschlafen.|I slept for a long time yesterday.||haben;sein|haben|habe;bin;hatte;war|habe|perf_haben|geschlafen|schlafen is not movement: haben.
perf|Wann ___ du aufgewacht?|When did you wake up?||haben;sein|sein|bist;hast;warst;hattest|bist|perf_sein|aufgewacht|A change of state: sein.
perf|Wir ___ das Auto in die Garage gefahren.|We drove the car into the garage.||haben;sein|haben|haben;sind;hatten;waren|haben|perf_object|das Auto|fahren with an object takes haben.
perf|Sie ___ zwei Jahre in Wien geblieben.|She stayed in Vienna for two years.||haben;sein|sein|ist;hat;war;hatte|ist|perf_sein|geblieben|bleiben takes sein.
part|Hast du den Schlüssel ___?|Have you found the key?|finden|weak;strong;mixed;noge;sep|strong|gefunden;gefindet;gefundet;findet|gefunden|part_strong|Hast|
part|Wir haben im Kurs viel ___.|We learned a lot on the course.|lernen|weak;strong;mixed;noge;sep|weak|gelernt;gelernen;lernt;gelernte|gelernt|part_weak|haben|
part|Ich habe dir das schon ___.|I’ve already told you that.|erzählen|weak;strong;mixed;noge;sep|noge|erzählt;geerzählt;erzählen;ergezählt|erzählt|part_noge|habe|No ge- after er-.
part|Hast du an den Termin ___?|Did you remember the appointment?|denken|weak;strong;mixed;noge;sep|mixed|gedacht;gedenkt;gedenken;gedachtet|gedacht|part_mixed|Hast|
part|Der Film hat um acht ___.|The film started at eight.|anfangen|weak;strong;mixed;noge;sep|sep|angefangen;geanfangen;angefangt;anfangen|angefangen|part_sep|hat|
praet|Früher ___ wir jeden Sommer ans Meer.|We used to go to the seaside every summer.|fahren|weak;strong;mixed;aux|strong|fuhren;fahrten;fuhrten;fahren|fuhren|praet_strong|Früher|
praet|Gestern ___ ich keine Zeit.|Yesterday I had no time.|haben|weak;strong;mixed;aux|aux|hatte;habte;hätte;hat|hatte|praet_aux|Gestern|
praet|Sie ___ die Antwort nicht.|She didn’t know the answer.|wissen|weak;strong;mixed;aux|mixed|wusste;wisste;weiß;wusst|wusste|praet_mixed|nicht|
praet|Der Hund ___ die ganze Nacht.|The dog barked all night.|bellen|weak;strong;mixed;aux|weak|bellte;ball;bellt;bellten|bellte|praet_weak|die ganze Nacht|
praet|Es ___ einmal ein König.|Once upon a time there was a king.|sein|weak;strong;mixed;aux|aux|war;wurde;ist;seite|war|praet_aux|einmal|
modal|___ ich das Fenster aufmachen?|Shall I open the window?||koennen;muessen;duerfen;wollen;sollen|sollen|Kann;Muss;Darf;Will;Soll|Soll|modal|Fenster|Soll ich …? offers to do something for someone.
modal|Mein Sohn ___ später Pilot werden.|My son wants to become a pilot later.||koennen;muessen;duerfen;wollen;sollen|wollen|kann;muss;darf;will;soll|will|modal|Pilot werden|
modal|Ihr ___ hier nicht parken, das ist verboten.|You’re not allowed to park here; it’s forbidden.||koennen;muessen;duerfen;wollen;sollen|duerfen|könnt;müsst;dürft;wollt;sollt|dürft|modal|verboten|
modal|___ du Gitarre spielen?|Can you play the guitar?||koennen;muessen;duerfen;wollen;sollen|koennen|Kannst;Musst;Darfst;Willst;Sollst|Kannst|modal|Gitarre|
`
});
