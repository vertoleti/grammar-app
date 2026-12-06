/* Grundlagen: the A1 building blocks (articles, possessives, nicht or kein, word order, plurals, separable verbs, the imperative).
   Format: see shared/lines.js. Each item lists its own choices; "form answer" names the right form. */
buildLine({
  id: 'de-basics', step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Rules right',
  kinds: [],
  topics: {
    art: 'der, die, das · Articles and gender',
    poss: 'mein, dein, sein, ihr · Possessives',
    neg: 'nicht oder kein · Saying no',
    wo: 'Wortstellung · Verb second and questions',
    plural: 'Plural · Plural nouns',
    sep: 'Trennbare Verben · ich stehe auf',
    imp: 'Imperativ · Komm! Kommen Sie!'
  },
  levels: { art: 'A1', poss: 'A1', neg: 'A1', wo: 'A1', plural: 'A1', sep: 'A1', imp: 'A1' },
  opts: {
    m: { name: 'Maskulin · der, ein', use: 'masculine nouns: der Tisch, ein Tisch. Days, months, seasons and nouns in -er for people are masculine' },
    f: { name: 'Feminin · die, eine', use: 'feminine nouns: die Lampe, eine Lampe. Most nouns in -e, and all in -ung, -heit, -keit, -ion, -schaft' },
    n: { name: 'Neutrum · das, ein', use: 'neuter nouns: das Kind, ein Kind. All nouns in -chen and -lein, most in -o, and verbs used as nouns (das Essen)' },
    pl: { name: 'Plural · die', use: 'every plural takes die, whatever the gender: die Tische, die Lampen, die Kinder. There is no plural of ein' },
    mein: { name: 'mein · my', use: 'ich → mein' },
    dein: { name: 'dein · your (du)', use: 'du → dein: a friend, a child, family' },
    sein: { name: 'sein · his, its', use: 'er, es → sein: the owner is male or neuter' },
    ihr: { name: 'ihr · her, their', use: 'sie → ihr: the owner is female, or several people' },
    unser: { name: 'unser · our', use: 'wir → unser' },
    euer: { name: 'euer · your (ihr)', use: 'ihr → euer: several friends; with an ending the second e drops: eure' },
    Ihr: { name: 'Ihr · your (Sie)', use: 'Sie → Ihr, with a capital I: the polite form for one person or several' },
    nicht: { name: 'nicht · not', use: 'negates a verb, an adjective, or a noun with der, die, das or mein' },
    kein: { name: 'kein · no, not a', use: 'negates a noun with ein or with no article: ein Auto → kein Auto, Zeit → keine Zeit' },
    v2: { name: 'Aussage · Statement: verb in second place', use: 'the verb is always the second element. If something else comes first (Heute, Am Montag), the subject moves behind the verb' },
    w: { name: 'W-Frage · Question word, then the verb', use: 'wo, was, wann, wie, woher … in first place, then the verb, then the subject' },
    yn: { name: 'Ja/Nein-Frage · Verb first', use: 'a yes/no question starts with the verb: Hast du …? Sprechen Sie …?' },
    e: { name: '-e · Tisch → Tische', use: 'most masculine nouns, often with an umlaut: Tisch → Tische, Stuhl → Stühle' },
    en: { name: '-n / -en · Lampe → Lampen', use: 'almost all feminine nouns: Lampe → Lampen, Frau → Frauen, Zeitung → Zeitungen' },
    er: { name: '-er · Kind → Kinder', use: 'many short neuter nouns, with an umlaut where possible: Kind → Kinder, Buch → Bücher' },
    s: { name: '-s · Auto → Autos', use: 'words from other languages and words ending in a vowel other than -e: Auto → Autos, Handy → Handys' },
    null: { name: 'no ending · Lehrer → Lehrer', use: 'masculine and neuter nouns in -er, -el, -en, -chen: Lehrer → Lehrer; sometimes with an umlaut: Apfel → Äpfel' },
    sep: { name: 'Trennbar · Separable: the prefix goes to the end', use: 'an-, auf-, aus-, ein-, mit-, zu-, zurück- … split off and go to the end of the sentence: ich stehe um sieben auf' },
    insep: { name: 'Untrennbar · Inseparable: the prefix stays', use: 'be-, ver-, er-, ge-, ent-, emp-, zer- never split off: ich verstehe, ich besuche' },
    idu: { name: 'du · one friend', use: 'the stem with no ending and no du: Komm! Lies! (e → i stays, but no umlaut: Fahr!)' },
    iihr: { name: 'ihr · several friends', use: 'the ihr-form with no ihr: Kommt! Lest! Seid leise!' },
    isie: { name: 'Sie · polite', use: 'the infinitive + Sie: Kommen Sie! Warten Sie! Seien Sie …!' }
  },
  rules: {
    art_m: ['der: masculine', 'Masculine nouns take der (and ein). Learn every noun with its article. Days, months and seasons are always masculine (der Montag, der Mai, der Sommer), and so are nouns in -er for people (der Lehrer).', 'Der Tisch ist neu.'],
    art_f: ['die: feminine', 'Feminine nouns take die (and eine). Most nouns in -e are feminine (die Lampe, die Tasche), and all nouns in -ung, -heit, -keit, -ion, -schaft (die Zeitung, die Freiheit).', 'Die Lampe ist kaputt.'],
    art_n: ['das: neuter', 'Neuter nouns take das (and ein). All nouns in -chen and -lein are neuter, even people (das Mädchen), and so are most nouns in -o (das Auto, das Kino).', 'Das Kind spielt.'],
    art_pl: ['die: every plural', 'In the plural every noun takes die, whatever its gender: der Tisch → die Tische, das Kind → die Kinder. There is no plural of ein: Kinder spielen.', 'Die Kinder spielen.'],
    p_mein: ['mein: my', 'The possessive has the endings of ein: mein (m and n), meine (f and plural). In the accusative the masculine adds -en: meinen.', 'Das ist mein Auto.'],
    p_dein: ['dein: your, to one friend', 'Use dein when you say du to the person. Same endings as ein: dein Hund, deine Katze, dein Handy.', 'Wie heißt dein Hund?'],
    p_sein: ['sein: his', 'The owner decides the word: a man or a masculine or neuter thing → sein. The noun after it decides the ending: sein Bruder, seine Schwester.', 'Paul und seine Schwester'],
    p_ihr: ['ihr: her', 'A woman or a feminine thing owns it → ihr. The ending comes from the noun after it: ihr Bruder, ihre Schwester.', 'Anna und ihr Bruder'],
    p_ihr_pl: ['ihr: their', 'ihr also means “their”: several people own it. Lisa und Tom besuchen ihre Eltern.', 'Sie besuchen ihre Eltern.'],
    p_unser: ['unser: our', 'wir → unser, with the endings of ein: unser Haus, unsere Wohnung.', 'Unsere Wohnung ist klein.'],
    p_euer: ['euer: your, to several friends', 'ihr → euer. When an ending is added, the second e drops: eure Schuhe, euren Hund.', 'Wo sind eure Schuhe?'],
    p_Ihr: ['Ihr: your, polite', 'Sie → Ihr, always with a capital I, for one person or several: Ihr Name, Ihre Tasche.', 'Wie ist Ihr Name?'],
    p_akk: ['meinen, deinen: masculine accusative', 'As with ein → einen, a masculine noun that is the object adds -en: Ich suche meinen Schlüssel.', 'Ich suche meinen Schlüssel.'],
    n_kein: ['kein for ein', 'A noun with ein is negated with kein, with the same ending: ein Auto → kein Auto, eine Wohnung → keine Wohnung, einen Hund → keinen Hund.', 'Ich habe kein Auto.'],
    n_kein_zero: ['kein for no article', 'A noun with no article (plurals, things you can’t count, professions and languages) is negated with kein too: Ich habe keine Zeit. Er trinkt keinen Kaffee. Sie hat keine Kinder.', 'Wir haben keine Zeit.'],
    n_nicht_def: ['nicht with der, die, das, mein', 'If the noun has der, die, das or mein, dein …, use nicht: Das ist nicht mein Buch. Ich kenne den Mann nicht.', 'Das ist nicht mein Buch.'],
    n_nicht_verb: ['nicht with verbs and adjectives', 'nicht negates a verb (it goes to the end: Er kommt nicht) or an adjective (it goes before it: nicht gut).', 'Das Wetter ist nicht gut.'],
    wo_v2: ['The verb is second', 'In a German statement the verb is always the second element. When you start with something else (Heute, Am Montag, In Deutschland), the subject goes after the verb: Heute gehe ich ins Kino.', 'Heute gehe ich ins Kino.'],
    wo_w: ['Question word, verb, subject', 'In a question with wo, was, wann, wie, woher … the verb comes right after the question word, then the subject: Wo wohnst du?', 'Wo wohnst du?'],
    wo_yn: ['Yes/no questions start with the verb', 'A question you answer with ja or nein starts with the verb: Sprechen Sie Deutsch? Hast du einen Bruder?', 'Sprechen Sie Deutsch?'],
    pl_e: ['Plural in -e', 'Most masculine and many neuter nouns add -e, often with an umlaut: Tisch → Tische, Hund → Hunde, Stuhl → Stühle.', 'zwei Stühle'],
    pl_en: ['Plural in -n or -en', 'Almost every feminine noun adds -n (after -e) or -en: Lampe → Lampen, Frau → Frauen, Zeitung → Zeitungen.', 'drei Lampen'],
    pl_er: ['Plural in -er', 'Many short neuter nouns add -er and take an umlaut when they can: Kind → Kinder, Buch → Bücher.', 'zwei Bücher'],
    pl_s: ['Plural in -s', 'Words from other languages and nouns ending in a vowel (not -e) add -s: Auto → Autos, Handy → Handys, Hotel → Hotels.', 'zwei Autos'],
    pl_null: ['No plural ending', 'Masculine and neuter nouns in -er, -el, -en and -chen add nothing: der Lehrer → die Lehrer, das Zimmer → die Zimmer. Some take an umlaut: Apfel → Äpfel, Bruder → Brüder.', 'drei Zimmer'],
    s_sep: ['Separable verbs split', 'Prefixes like an-, auf-, aus-, ein-, mit- split off in a main clause: the verb is second, the prefix goes to the very end. aufstehen → Ich stehe um sieben Uhr auf.', 'Ich stehe um sieben Uhr auf.'],
    s_insep: ['Inseparable verbs stay together', 'be-, ver-, er-, ge-, ent-, emp- and zer- never split off: verstehen → Ich verstehe die Frage. besuchen → Sie besucht ihre Oma.', 'Ich verstehe die Frage.'],
    i_du: ['Imperative for du', 'Take the du-form, drop du and the -st: du kommst → Komm! du liest → Lies! Verbs that add an umlaut in the du-form drop it: du fährst → Fahr!', 'Komm her!'],
    i_ihr: ['Imperative for ihr', 'The ihr-form without ihr: ihr kommt → Kommt! ihr seid → Seid!', 'Kommt doch mit!'],
    i_sie: ['Imperative for Sie', 'The infinitive, then Sie: Kommen Sie! Warten Sie bitte hier! sein → Seien Sie …!', 'Warten Sie bitte hier!']
  },
  fnote: q => `${q.hint ? q.hint + ' → ' : ''}${q.forms[q.a2]}.`,
  data: `
art|___ Tisch ist neu.|The table is new.|der · die · das|m;f;n;pl|m|Der;Die;Das|Der|art_m|Tisch|
art|___ Lampe ist kaputt.|The lamp is broken.|der · die · das|m;f;n;pl|f|Der;Die;Das|Die|art_f|Lampe|Most nouns in -e are feminine.
art|___ Kind spielt im Garten.|The child is playing in the garden.|der · die · das|m;f;n;pl|n|Der;Die;Das|Das|art_n|Kind|
art|___ Kinder spielen im Garten.|The children are playing in the garden.|der · die · das|m;f;n;pl|pl|Der;Das;Die|Die|art_pl|spielen|A plural always takes die.
art|Wie heißt ___ Mädchen?|What is the girl called?|der · die · das|m;f;n;pl|n|der;die;das|das|art_n|Mädchen|Nouns in -chen are neuter, even for people.
art|___ Zeitung liegt auf dem Tisch.|The newspaper is on the table.|der · die · das|m;f;n;pl|f|Der;Die;Das|Die|art_f|Zeitung|All nouns in -ung are feminine.
art|___ Montag ist mein Lieblingstag.|Monday is my favourite day.|der · die · das|m;f;n;pl|m|Der;Die;Das|Der|art_m|Montag|Days of the week are masculine.
art|Das ist ___ gute Idee.|That is a good idea.|ein · eine|m;f;n;pl|f|eine;ein;einen|eine|art_f|Idee|
art|Hier ist ___ Hotel.|Here is a hotel.|ein · eine|m;f;n;pl|n|ein;eine;einer|ein|art_n|Hotel|
art|___ Auto ist rot.|The car is red.|der · die · das|m;f;n;pl|n|Der;Die;Das|Das|art_n|Auto|Most nouns in -o are neuter.
art|___ Bücher sind teuer.|The books are expensive.|der · die · das|m;f;n;pl|pl|Das;Der;Die|Die|art_pl|sind|
art|Das ist ___ Lehrer von Mia.|That is Mia’s teacher.|der · die · das|m;f;n;pl|m|der;die;das|der|art_m|Lehrer|Nouns in -er for people are masculine.
poss|Das ist Anna. ___ Bruder heißt Max.|That’s Anna. Her brother is called Max.|her brother|sein;ihr;dein|ihr|Ihr;Sein;Dein|Ihr|p_ihr|Anna|Anna is the owner, so ihr.
poss|Das ist Paul. ___ Schwester wohnt in Wien.|That’s Paul. His sister lives in Vienna.|his sister|sein;ihr;unser|sein|Seine;Ihre;Sein|Seine|p_sein|Paul|Schwester is feminine: seine.
poss|Wie heißt ___ Hund, Tom?|What is your dog called, Tom?|your dog (du)|mein;dein;Ihr|dein|dein;deine;Ihr|dein|p_dein|Tom|
poss|Frau Weber, ist das ___ Tasche?|Mrs Weber, is that your bag?|your bag (Sie)|dein;Ihr;ihr|Ihr|Ihre;deine;ihre|Ihre|p_Ihr|Frau Weber|Polite: Ihr, with a capital I.
poss|Wir wohnen hier. ___ Wohnung ist klein.|We live here. Our flat is small.|our flat|unser;euer;ihr|unser|Unsere;Unser;Eure|Unsere|p_unser|Wir|
poss|Kinder, wo sind ___ Schuhe?|Kids, where are your shoes?|your shoes (ihr)|dein;euer;Ihr|euer|eure;deine;Ihre|eure|p_euer|Kinder|euer + -e → eure.
poss|Ich suche ___ Schlüssel.|I’m looking for my key.|my key|mein;dein;sein|mein|meinen;mein;meine|meinen|p_akk|suche|Schlüssel is masculine and the object: meinen.
poss|Das ist ___ Auto.|That is my car.|my car|mein;dein;sein|mein|mein;meine;meinen|mein|p_mein|Das ist|
poss|Lisa und Tom besuchen ___ Eltern.|Lisa and Tom are visiting their parents.|their parents|sein;ihr;unser|ihr|ihre;seine;unsere|ihre|p_ihr_pl|Lisa und Tom|ihr also means their.
poss|Max ruft ___ Mutter an.|Max is calling his mother.|his mother|sein;ihr|sein|seine;ihre;sein|seine|p_sein|Max|
poss|Hast du ___ Handy dabei?|Have you got your phone with you?|your phone (du)|dein;mein|dein|dein;deine;deinen|dein|p_dein|du|Handy is neuter: dein in the accusative too.
poss|Herr Braun, wie ist ___ Name?|Mr Braun, what is your name?|your name (Sie)|Ihr;dein|Ihr|Ihr;Ihre;dein|Ihr|p_Ihr|Herr Braun|
neg|Ich habe ___ Auto.|I don’t have a car.|nicht · kein|nicht;kein|kein|kein;keine;nicht|kein|n_kein|Auto|ein Auto → kein Auto.
neg|Das ist ___ mein Buch.|That is not my book.|nicht · kein|nicht;kein|nicht|nicht;kein;keine|nicht|n_nicht_def|mein|With mein: nicht.
neg|Ich trinke ___ Kaffee.|I don’t drink coffee.|nicht · kein|nicht;kein|kein|keinen;kein;nicht|keinen|n_kein_zero|Kaffee|No article → kein; masculine object → keinen.
neg|Er kommt heute ___.|He isn’t coming today.|nicht · kein|nicht;kein|nicht|nicht;kein;keinen|nicht|n_nicht_verb|kommt|
neg|Wir haben ___ Zeit.|We have no time.|nicht · kein|nicht;kein|kein|keine;kein;nicht|keine|n_kein_zero|Zeit|
neg|Das Wetter ist ___ gut.|The weather isn’t good.|nicht · kein|nicht;kein|nicht|nicht;kein;keine|nicht|n_nicht_verb|gut|nicht goes before the adjective.
neg|Sie hat ___ Kinder.|She has no children.|nicht · kein|nicht;kein|kein|keine;kein;nicht|keine|n_kein_zero|Kinder|
neg|Ich verstehe das ___.|I don’t understand that.|nicht · kein|nicht;kein|nicht|nicht;kein;keins|nicht|n_nicht_verb|verstehe|
neg|Ich kenne den Mann ___.|I don’t know the man.|nicht · kein|nicht;kein|nicht|nicht;keinen;kein|nicht|n_nicht_def|den Mann|The noun has den: nicht, at the end.
neg|Das ist ___ Problem.|That’s no problem.|nicht · kein|nicht;kein|kein|kein;keine;nicht|kein|n_kein|Problem|
neg|Ich bin ___ Lehrer, ich bin Arzt.|I’m not a teacher, I’m a doctor.|nicht · kein|nicht;kein|kein|kein;keiner;nicht|kein|n_kein_zero|Lehrer|Professions have no article: kein.
neg|Er spricht ___ Wort Deutsch.|He doesn’t speak a word of German.|nicht · kein|nicht;kein|kein|kein;keine;nicht|kein|n_kein|Wort|ein Wort → kein Wort.
wo|Heute ___ ins Kino.|Today I’m going to the cinema.|ich · gehen|v2;w;yn|v2|gehe ich;ich gehe|gehe ich|wo_v2|Heute|Heute is first, so the verb comes next, then ich.
wo|Am Wochenende ___ meine Oma.|At the weekend we visit my gran.|wir · besuchen|v2;w;yn|v2|besuchen wir;wir besuchen|besuchen wir|wo_v2|Am Wochenende|
wo|Wo ___?|Where do you live?|du · wohnen|v2;w;yn|w|wohnst du;du wohnst|wohnst du|wo_w|Wo|
wo|Was ___ heute Abend?|What are you doing tonight?|ihr · machen|v2;w;yn|w|macht ihr;ihr macht|macht ihr|wo_w|Was|
wo|___ Deutsch?|Do you speak German?|Sie · sprechen|v2;w;yn|yn|Sprechen Sie;Sie sprechen|Sprechen Sie|wo_yn|?|
wo|___ einen Bruder?|Have you got a brother?|du · haben|v2;w;yn|yn|Hast du;Du hast|Hast du|wo_yn|?|
wo|Morgen ___ nach Berlin.|Tomorrow she’s going to Berlin.|sie · fahren|v2;w;yn|v2|fährt sie;sie fährt|fährt sie|wo_v2|Morgen|
wo|Wann ___?|When does the train come?|der Zug · kommen|v2;w;yn|w|kommt der Zug;der Zug kommt|kommt der Zug|wo_w|Wann|
wo|Woher ___?|Where are you from?|Sie · kommen|v2;w;yn|w|kommen Sie;Sie kommen|kommen Sie|wo_w|Woher|
wo|In Deutschland ___ Fahrrad.|In Germany many people ride bikes.|viele Menschen · fahren|v2;w;yn|v2|fahren viele Menschen;viele Menschen fahren|fahren viele Menschen|wo_v2|In Deutschland|
wo|___ Kinder?|Do you have children?|Sie · haben|v2;w;yn|yn|Haben Sie;Sie haben|Haben Sie|wo_yn|?|
wo|Um acht Uhr ___ zur Arbeit.|At eight o’clock I go to work.|ich · gehen|v2;w;yn|v2|gehe ich;ich gehe|gehe ich|wo_v2|Um acht Uhr|
plural|Wir brauchen zwei ___.|We need two tables.|der Tisch|e;en;er;s;null|e|Tische;Tischen;Tischs|Tische|pl_e|zwei|
plural|In der Küche stehen vier ___.|There are four chairs in the kitchen.|der Stuhl|e;en;er;s;null|e|Stühle;Stuhle;Stühlen|Stühle|pl_e|vier|Umlaut: Stühle.
plural|Im Zimmer sind drei ___.|There are three lamps in the room.|die Lampe|e;en;er;s;null|en|Lampen;Lampes;Lampe|Lampen|pl_en|drei|Feminine in -e: add -n.
plural|Die ___ arbeiten hier.|The women work here.|die Frau|e;en;er;s;null|en|Frauen;Fraue;Fraus|Frauen|pl_en|arbeiten|
plural|Ich lese zwei ___.|I read two newspapers.|die Zeitung|e;en;er;s;null|en|Zeitungen;Zeitunge;Zeitungs|Zeitungen|pl_en|zwei|
plural|Die ___ spielen draußen.|The children are playing outside.|das Kind|e;en;er;s;null|er|Kinder;Kinde;Kinds|Kinder|pl_er|spielen|
plural|Ich habe viele ___.|I have a lot of books.|das Buch|e;en;er;s;null|er|Bücher;Buche;Buchs|Bücher|pl_er|viele|Umlaut: Bücher.
plural|Vor dem Haus stehen zwei ___.|There are two cars outside the house.|das Auto|e;en;er;s;null|s|Autos;Autoen;Auten|Autos|pl_s|zwei|
plural|Wir haben drei ___.|We have three mobile phones.|das Handy|e;en;er;s;null|s|Handys;Handies;Handyen|Handys|pl_s|drei|
plural|Die ___ sind sehr nett.|The teachers are very nice.|der Lehrer|e;en;er;s;null|null|Lehrer;Lehrern;Lehrers|Lehrer|pl_null|sind|Nouns in -er add nothing.
plural|Die Wohnung hat vier ___.|The flat has four rooms.|das Zimmer|e;en;er;s;null|null|Zimmer;Zimmern;Zimmers|Zimmer|pl_null|vier|
plural|Ich kaufe fünf ___.|I’m buying five apples.|der Apfel|e;en;er;s;null|null|Äpfel;Apfeln;Äpfels|Äpfel|pl_null|fünf|No ending, but an umlaut.
plural|Ich habe zwei ___.|I have two brothers.|der Bruder|e;en;er;s;null|null|Brüder;Brudern;Bruders|Brüder|pl_null|zwei|
plural|Unsere ___ bellen nie.|Our dogs never bark.|der Hund|e;en;er;s;null|e|Hunde;Hunden;Hunds|Hunde|pl_e|bellen|
sep|Ich ___.|I get up at seven o’clock.|aufstehen · um sieben Uhr|sep;insep|sep|stehe um sieben Uhr auf;aufstehe um sieben Uhr;stehe auf um sieben Uhr|stehe um sieben Uhr auf|s_sep||auf- splits off and goes to the end.
sep|Der Film ___.|The film starts at eight.|anfangen · um acht|sep;insep|sep|fängt um acht an;anfängt um acht;fängt an um acht|fängt um acht an|s_sep||
sep|Wir ___.|We’re doing the shopping today.|einkaufen · heute|sep;insep|sep|kaufen heute ein;einkaufen heute;kaufen ein heute|kaufen heute ein|s_sep||
sep|___?|Will you call me tonight?|anrufen · du · mich heute Abend|sep;insep|sep|Rufst du mich heute Abend an;Anrufst du mich heute Abend;Rufst du an mich heute Abend|Rufst du mich heute Abend an|s_sep||
sep|Ich ___.|I understand the question.|verstehen · die Frage|sep;insep|insep|verstehe die Frage;stehe die Frage ver;verstehen die Frage|verstehe die Frage|s_insep||ver- never splits off.
sep|Sie ___.|She is visiting her gran.|besuchen · ihre Oma|sep;insep|insep|besucht ihre Oma;sucht ihre Oma be;besuchen ihre Oma|besucht ihre Oma|s_insep||
sep|Er ___.|He is telling a story.|erzählen · eine Geschichte|sep;insep|insep|erzählt eine Geschichte;zählt eine Geschichte er;erzählen eine Geschichte|erzählt eine Geschichte|s_insep||
sep|Der Zug ___.|The train arrives at nine.|ankommen · um neun|sep;insep|sep|kommt um neun an;ankommt um neun;kommt an um neun|kommt um neun an|s_sep||
sep|Ich ___.|I’m switching off the TV.|ausmachen · den Fernseher|sep;insep|sep|mache den Fernseher aus;ausmache den Fernseher;mache aus den Fernseher|mache den Fernseher aus|s_sep||
sep|___?|Are you coming along?|mitkommen · du|sep;insep|sep|Kommst du mit;Mitkommst du;Kommst mit du|Kommst du mit|s_sep||
sep|Wir ___.|We’re paying the bill.|bezahlen · die Rechnung|sep;insep|insep|bezahlen die Rechnung;zahlen die Rechnung be;bezahlt die Rechnung|bezahlen die Rechnung|s_insep||
sep|Sie ___.|She is tidying her room.|aufräumen · ihr Zimmer|sep;insep|sep|räumt ihr Zimmer auf;aufräumt ihr Zimmer;räumt auf ihr Zimmer|räumt ihr Zimmer auf|s_sep||
imp|___ bitte das Fenster!|Open the window, please! (to a friend)|öffnen · du|idu;iihr;isie|idu|Öffne;Öffnet;Öffnen Sie|Öffne|i_du|bitte|
imp|___ bitte langsamer!|Please speak more slowly! (to a stranger)|sprechen · Sie|idu;iihr;isie|isie|Sprechen Sie;Sprich;Sprecht|Sprechen Sie|i_sie|bitte|
imp|___ leise, Kinder!|Be quiet, kids!|sein · ihr|idu;iihr;isie|iihr|Seid;Sei;Seien Sie|Seid|i_ihr|Kinder|
imp|___ nicht so viel, Jana!|Don’t work so much, Jana!|arbeiten · du|idu;iihr;isie|idu|Arbeite;Arbeitest;Arbeiten Sie|Arbeite|i_du|Jana|Stems in -t keep the -e: Arbeite!
imp|___ mir bitte, Frau Kraus!|Please help me, Mrs Kraus!|helfen · Sie|idu;iihr;isie|isie|Helfen Sie;Hilf;Helft|Helfen Sie|i_sie|Frau Kraus|
imp|___ das Buch, es ist toll!|Read the book, it’s great! (to a friend)|lesen · du|idu;iihr;isie|idu|Lies;Les;Liest|Lies|i_du|toll|e → ie stays: Lies!
imp|___ den Bus um acht, Tim!|Take the bus at eight, Tim!|nehmen · du|idu;iihr;isie|idu|Nimm;Nehm;Nimmst|Nimm|i_du|Tim|
imp|___ doch mit, ihr zwei!|Come along, you two!|mitkommen · ihr|idu;iihr;isie|iihr|Kommt;Komm;Kommen Sie|Kommt|i_ihr|ihr zwei|
imp|___ bitte hier, Herr Lang!|Please wait here, Mr Lang!|warten · Sie|idu;iihr;isie|isie|Warten Sie;Warte;Wartet|Warten Sie|i_sie|Herr Lang|
imp|___ ruhig, Tom!|Stay calm, Tom!|bleiben · du|idu;iihr;isie|idu|Bleib;Bleibst;Bleiben Sie|Bleib|i_du|Tom|
imp|___ euch die Hände, Kinder!|Wash your hands, kids!|waschen · ihr|idu;iihr;isie|iihr|Wascht;Wasch;Waschen Sie|Wascht|i_ihr|Kinder|
imp|___ vorsichtig, Lena!|Drive carefully, Lena!|fahren · du|idu;iihr;isie|idu|Fahr;Fähr;Fährst|Fahr|i_du|Lena|No umlaut in the imperative: Fahr!
art|___ Fenster ist offen.|The window is open.|der · die · das|m;f;n;pl|n|Der;Die;Das|Das|art_n|Fenster|
art|___ Wohnung ist sehr hell.|The flat is very bright.|der · die · das|m;f;n;pl|f|Der;Die;Das|Die|art_f|Wohnung|All nouns in -ung are feminine.
art|___ Kaffee ist heiß.|The coffee is hot.|der · die · das|m;f;n;pl|m|Der;Die;Das|Der|art_m|Kaffee|
art|___ Hunde bellen laut.|The dogs are barking loudly.|der · die · das|m;f;n;pl|pl|Der;Das;Die|Die|art_pl|bellen|A plural always takes die.
art|Wo ist ___ Toilette, bitte?|Where is the toilet, please?|der · die · das|m;f;n;pl|f|der;die;das|die|art_f|Toilette|Most nouns in -e are feminine.
art|___ Brötchen ist noch warm.|The bread roll is still warm.|der · die · das|m;f;n;pl|n|Der;Die;Das|Das|art_n|Brötchen|Nouns in -chen are neuter.
art|___ Winter in Berlin ist lang.|Winter in Berlin is long.|der · die · das|m;f;n;pl|m|Der;Die;Das|Der|art_m|Winter|Seasons are masculine.
art|Da vorne ist ___ Apotheke.|There’s a pharmacy over there.|ein · eine|m;f;n;pl|f|eine;ein;einer|eine|art_f|Apotheke|
art|Das ist ___ Fahrrad von Tom.|That is Tom’s bike.|der · die · das|m;f;n;pl|n|der;die;das|das|art_n|Fahrrad|
art|Ich habe ___ Bruder und eine Schwester.|I have a brother and a sister.|ein · eine|m;f;n;pl|m|einen;ein;eine|einen|art_m|Bruder|After haben: einen for a masculine noun.
art|___ Information ist wichtig.|The information is important.|der · die · das|m;f;n;pl|f|Der;Die;Das|Die|art_f|Information|All nouns in -ion are feminine.
art|___ Eltern von Lisa wohnen in Wien.|Lisa’s parents live in Vienna.|der · die · das|m;f;n;pl|pl|Der;Das;Die|Die|art_pl|wohnen|Eltern only exists in the plural: die Eltern.
poss|Das ist meine Schwester. ___ Mann heißt Paul.|That’s my sister. Her husband is called Paul.|her husband|sein;ihr;dein|ihr|Ihr;Sein;Ihre|Ihr|p_ihr|Schwester|The owner is my sister: ihr. Mann is masculine: Ihr Mann.
poss|Das ist mein Bruder. ___ Frau kommt aus Spanien.|That’s my brother. His wife comes from Spain.|his wife|sein;ihr;unser|sein|Seine;Ihre;Sein|Seine|p_sein|Bruder|
poss|Ist das ___ Kaffee, Tom?|Is that your coffee, Tom?|your coffee (du)|mein;dein;Ihr|dein|dein;deine;Ihr|dein|p_dein|Tom|
poss|Wir besuchen heute ___ Großeltern.|We’re visiting our grandparents today.|our grandparents|unser;euer;ihr|unser|unsere;unser;eure|unsere|p_unser|Wir|
poss|Herr Schmidt, ist das ___ Auto?|Mr Schmidt, is that your car?|your car (Sie)|dein;Ihr;sein|Ihr|Ihr;Ihre;dein|Ihr|p_Ihr|Herr Schmidt|
poss|Ihr seid hier neu. Wo ist ___ Wohnung?|You’re new here. Where is your flat?|your flat (ihr)|dein;euer;Ihr|euer|eure;euer;deine|eure|p_euer|Ihr|euer + -e → eure.
poss|Ich habe ___ Tasche vergessen.|I’ve forgotten my bag.|my bag|mein;dein;sein|mein|meine;mein;meinen|meine|p_mein|Ich|Tasche is feminine: meine.
poss|Er sucht ___ Handy.|He’s looking for his phone.|his phone|sein;ihr|sein|sein;seine;seinen|sein|p_sein|Er|Handy is neuter: sein, in the accusative too.
poss|Die Kinder spielen mit ___ Hund.|The children are playing with their dog.|their dog|sein;ihr;unser|ihr|ihrem;seinem;ihren|ihrem|p_ihr_pl|Die Kinder|ihr = their; mit + dative, masculine: ihrem.
poss|Anna liebt ___ Katze.|Anna loves her cat.|her cat|sein;ihr|ihr|ihre;seine;ihr|ihre|p_ihr|Anna|
poss|Wo ist ___ Ausweis, Frau Lang?|Where is your ID card, Mrs Lang?|your ID (Sie)|dein;Ihr;ihr|Ihr|Ihr;Ihre;dein|Ihr|p_Ihr|Frau Lang|
poss|Ich rufe ___ Vater an.|I’m calling my father.|my father|mein;dein;sein|mein|meinen;mein;meinem|meinen|p_akk|rufe|Vater is masculine and the object: meinen.
neg|Ich habe ___ Hunger.|I’m not hungry.|nicht · kein|nicht;kein|kein|keinen;kein;nicht|keinen|n_kein_zero|Hunger|Hunger has no article and is masculine: keinen.
neg|Er wohnt ___ in Berlin.|He doesn’t live in Berlin.|nicht · kein|nicht;kein|nicht|nicht;kein;keine|nicht|n_nicht_verb|wohnt|
neg|Das ist ___ Katze, das ist ein Hund!|That’s not a cat, that’s a dog!|nicht · kein|nicht;kein|kein|keine;kein;nicht|keine|n_kein|Katze|eine Katze → keine Katze.
neg|Wir haben heute ___ Unterricht.|We have no lessons today.|nicht · kein|nicht;kein|kein|keinen;kein;nicht|keinen|n_kein_zero|Unterricht|
neg|Ich finde den Film ___ gut.|I don’t think the film is good.|nicht · kein|nicht;kein|nicht|nicht;kein;keinen|nicht|n_nicht_verb|gut|
neg|Sie trinkt ___ Alkohol.|She doesn’t drink alcohol.|nicht · kein|nicht;kein|kein|keinen;kein;nicht|keinen|n_kein_zero|Alkohol|
neg|Das ist ___ meine Tasche.|That isn’t my bag.|nicht · kein|nicht;kein|nicht|nicht;keine;kein|nicht|n_nicht_def|meine|With meine: nicht.
neg|Hier gibt es ___ Supermarkt.|There’s no supermarket here.|nicht · kein|nicht;kein|kein|keinen;kein;nicht|keinen|n_kein|Supermarkt|es gibt + accusative: keinen Supermarkt.
neg|Ich kann heute ___ kommen.|I can’t come today.|nicht · kein|nicht;kein|nicht|nicht;kein;keine|nicht|n_nicht_verb|kommen|
neg|Wir haben ___ Kinder.|We don’t have any children.|nicht · kein|nicht;kein|kein|keine;kein;nicht|keine|n_kein_zero|Kinder|
neg|Ich mag die Suppe ___.|I don’t like the soup.|nicht · kein|nicht;kein|nicht|nicht;keine;kein|nicht|n_nicht_def|die Suppe|The noun has die: nicht, at the end.
neg|Sie ist ___ Ärztin, sie ist Lehrerin.|She isn’t a doctor, she’s a teacher.|nicht · kein|nicht;kein|kein|keine;kein;nicht|keine|n_kein_zero|Ärztin|Professions have no article: keine Ärztin.
wo|Jetzt ___ keine Zeit.|I have no time now.|ich · haben|v2;w;yn|v2|habe ich;ich habe|habe ich|wo_v2|Jetzt|
wo|Wie ___?|What is your name?|du · heißen|v2;w;yn|w|heißt du;du heißt|heißt du|wo_w|Wie|
wo|___ Kaffee?|Would you like a coffee?|du · möchten|v2;w;yn|yn|Möchtest du;Du möchtest|Möchtest du|wo_yn|?|
wo|Am Sonntag ___ lange.|On Sunday we sleep in.|wir · schlafen|v2;w;yn|v2|schlafen wir;wir schlafen|schlafen wir|wo_v2|Am Sonntag|
wo|Wo ___?|Where do you work?|Sie · arbeiten|v2;w;yn|w|arbeiten Sie;Sie arbeiten|arbeiten Sie|wo_w|Wo|
wo|___ heute Abend Zeit?|Have you got time this evening?|ihr · haben|v2;w;yn|yn|Habt ihr;Ihr habt|Habt ihr|wo_yn|?|
wo|Im Sommer ___ nach Italien.|In summer they’re travelling to Italy.|sie · fahren|v2;w;yn|v2|fahren sie;sie fahren|fahren sie|wo_v2|Im Sommer|
wo|Was ___ morgen?|What is he doing tomorrow?|er · machen|v2;w;yn|w|macht er;er macht|macht er|wo_w|Was|
wo|___ Englisch?|Does she speak English?|sie · sprechen|v2;w;yn|yn|Spricht sie;Sie spricht|Spricht sie|wo_yn|?|
wo|Leider ___ krank.|Unfortunately I’m ill.|ich · sein|v2;w;yn|v2|bin ich;ich bin|bin ich|wo_v2|Leider|
wo|Wann ___ die Schule?|When does school start?|beginnen|v2;w;yn|w|beginnt;die Schule beginnt|beginnt|wo_w|Wann|The verb comes straight after the question word.
wo|Nach dem Essen ___ einen Kaffee.|After the meal we drink a coffee.|wir · trinken|v2;w;yn|v2|trinken wir;wir trinken|trinken wir|wo_v2|Nach dem Essen|A whole phrase can fill the first place: the verb still comes second.
plural|Wir kaufen zwei ___.|We’re buying two bread rolls.|das Brötchen|e;en;er;s;null|null|Brötchen;Brötchens;Brötchen|Brötchen|pl_null|zwei|Nouns in -chen add nothing.
plural|Ich habe drei ___.|I have three sisters.|die Schwester|e;en;er;s;null|en|Schwestern;Schwestere;Schwesters|Schwestern|pl_en|drei|Feminine: add -n.
plural|Im Park spielen viele ___.|Lots of children are playing in the park.|das Kind|e;en;er;s;null|er|Kinder;Kinden;Kinds|Kinder|pl_er|viele|
plural|Wir wohnen hier seit zwei ___.|We’ve lived here for two years.|das Jahr|e;en;er;s;null|e|Jahre;Jahren;Jahrs|Jahre|pl_e|seit|Plural Jahre (after seit the dative adds -n: seit zwei Jahren). Here: plural form only.
plural|Ich trinke zwei ___ am Tag.|I drink two coffees a day.|der Kaffee|e;en;er;s;null|s|Kaffees;Kaffeen;Kaffee|Kaffees|pl_s|zwei|
plural|Die ___ sind sehr groß.|The houses are very big.|das Haus|e;en;er;s;null|er|Häuser;Hause;Hausen|Häuser|pl_er|sind|Umlaut: Häuser.
plural|Ich habe zwei ___.|I have two questions.|die Frage|e;en;er;s;null|en|Fragen;Frages;Frage|Fragen|pl_en|zwei|
plural|In der Stadt gibt es viele ___.|There are lots of hotels in the town.|das Hotel|e;en;er;s;null|s|Hotels;Hotele;Hoteln|Hotels|pl_s|viele|
plural|Die ___ sind noch klein.|The rooms are still small.|der Raum|e;en;er;s;null|e|Räume;Raume;Räumen|Räume|pl_e|sind|Umlaut: Räume.
plural|Wir brauchen vier ___.|We need four glasses.|das Glas|e;en;er;s;null|er|Gläser;Glase;Glasen|Gläser|pl_er|vier|
sep|Ich ___.|I’m bringing my sister along.|mitbringen · meine Schwester|sep;insep|sep|bringe meine Schwester mit;mitbringe meine Schwester;bringe mit meine Schwester|bringe meine Schwester mit|s_sep||
sep|Wir ___.|We’re getting off here.|aussteigen · hier|sep;insep|sep|steigen hier aus;aussteigen hier;steigen aus hier|steigen hier aus|s_sep||
sep|Sie ___.|She forgets her keys.|vergessen · ihre Schlüssel|sep;insep|insep|vergisst ihre Schlüssel;gisst ihre Schlüssel ver;vergessen ihre Schlüssel|vergisst ihre Schlüssel|s_insep||ver- never splits off.
sep|Der Unterricht ___.|The lesson starts at nine.|anfangen · um neun|sep;insep|sep|fängt um neun an;anfängt um neun;fängt an um neun|fängt um neun an|s_sep||
sep|___?|Are you switching off the light?|ausmachen · du · das Licht|sep;insep|sep|Machst du das Licht aus;Ausmachst du das Licht;Machst du aus das Licht|Machst du das Licht aus|s_sep||
sep|Er ___.|He gets a letter.|bekommen · einen Brief|sep;insep|insep|bekommt einen Brief;kommt einen Brief be;bekommen einen Brief|bekommt einen Brief|s_insep||be- never splits off.
sep|Ich ___.|I’m calling my mother.|anrufen · meine Mutter|sep;insep|sep|rufe meine Mutter an;anrufe meine Mutter;rufe an meine Mutter|rufe meine Mutter an|s_sep||
sep|Wir ___.|We’re watching TV tonight.|fernsehen · heute Abend|sep;insep|sep|sehen heute Abend fern;fernsehen heute Abend;sehen fern heute Abend|sehen heute Abend fern|s_sep||
sep|Er ___.|He explains the rule.|erklären · die Regel|sep;insep|insep|erklärt die Regel;klärt die Regel er;erklären die Regel|erklärt die Regel|s_insep||er- never splits off.
sep|Wann ___?|When does the bus leave?|abfahren · der Bus|sep;insep|sep|fährt der Bus ab;abfährt der Bus;fährt ab der Bus|fährt der Bus ab|s_sep||
sep|Ich ___.|I’m picking you up at the station.|abholen · dich am Bahnhof|sep;insep|sep|hole dich am Bahnhof ab;abhole dich am Bahnhof;hole ab dich am Bahnhof|hole dich am Bahnhof ab|s_sep||
sep|Das Kind ___.|The child is falling asleep.|einschlafen|sep;insep|sep|schläft ein;einschläft;ein schläft|schläft ein|s_sep||
imp|___ bitte leise, Max!|Please be quiet, Max!|sein · du|idu;iihr;isie|idu|Sei;Seid;Seien Sie|Sei|i_du|Max|sein: Sei! Seid! Seien Sie!
imp|___ bitte Platz!|Please take a seat! (formal)|nehmen · Sie|idu;iihr;isie|isie|Nehmen Sie;Nimm;Nehmt|Nehmen Sie|i_sie|bitte|
imp|___ mir bitte, Kinder!|Help me, please, kids!|helfen · ihr|idu;iihr;isie|iihr|Helft;Hilf;Helfen Sie|Helft|i_ihr|Kinder|
imp|___ nicht so laut, Paul!|Don’t talk so loudly, Paul!|sprechen · du|idu;iihr;isie|idu|Sprich;Sprech;Sprichst|Sprich|i_du|Paul|e → i stays: Sprich!
imp|___ bitte die Tür zu!|Please close the door! (formal)|zumachen · Sie|idu;iihr;isie|isie|Machen Sie;Mach;Macht|Machen Sie|i_sie|bitte|
imp|___ das Fenster auf, Lisa!|Open the window, Lisa!|aufmachen · du|idu;iihr;isie|idu|Mach;Machst;Macht|Mach|i_du|Lisa|
imp|___ morgen pünktlich, ihr zwei!|Be on time tomorrow, you two!|kommen · ihr|idu;iihr;isie|iihr|Kommt;Komm;Kommen Sie|Kommt|i_ihr|ihr zwei|
imp|___ mich morgen an, Anna!|Call me tomorrow, Anna!|anrufen · du|idu;iihr;isie|idu|Ruf;Rufst;Ruft|Ruf|i_du|Anna|
imp|___ mir bitte Ihren Pass!|Please give me your passport!|geben · Sie|idu;iihr;isie|isie|Geben Sie;Gib;Gebt|Geben Sie|i_sie|Ihren|
imp|___ das Gemüse, Kinder!|Eat your vegetables, kids!|essen · ihr|idu;iihr;isie|iihr|Esst;Iss;Essen Sie|Esst|i_ihr|Kinder|
imp|___ mal, da ist Tom!|Look, there’s Tom! (to a friend)|sehen · du|idu;iihr;isie|idu|Sieh;Seh;Siehst|Sieh|i_du|da|e → ie stays: Sieh mal!
imp|___ bitte langsam, Herr Ott!|Please drive slowly, Mr Ott!|fahren · Sie|idu;iihr;isie|isie|Fahren Sie;Fahr;Fahrt|Fahren Sie|i_sie|Herr Ott|
`
});
