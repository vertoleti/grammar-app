/* Fälle & Artikel. Format: see shared/lines.js. Forms follow Nom;Akk;Dat;Gen unless the item lists its own choices. */
buildLine({
  id: 'de-cases', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Cases right', keepOrder1: true, parallel: true, labels: true,
  kinds: ['nom', 'akk', 'dat', 'gen'],
  topics: {
    akk: 'Nominativ oder Akkusativ · Subject or object',
    dat: 'Dativ · Dative',
    pron: 'Pronomen · Pronouns',
    gen: 'Genitiv · Genitive'
  },
  levels: { akk: 'A1', dat: 'A2', pron: 'A2', gen: 'B1' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    akk: [['so', 'Subject or object', 'nom_subj akk_obj'], ['special', 'After sein, werden and es gibt', 'nom_pred akk_es_gibt']],
    dat: [['verbs', 'helfen, gefallen + dative', 'dat_verb dat_es'], ['io', 'The receiver: indirect object', 'dat_io']],
    gen: [['poss', 'Whose: meines Vaters', 'gen_poss'], ['prep', 'Prepositions with the genitive', 'gen_prep']]
  },
  opts: {
    nom: { name: 'Nominativ · Nominative', use: 'the subject (who does it), and after sein, werden, heißen: der, ein, mein' },
    akk: { name: 'Akkusativ · Accusative', use: 'the direct object (who or what is affected), after es gibt and haben, and after durch, für, gegen, ohne, um. Only the masculine changes: den, einen, meinen' },
    dat: { name: 'Dativ · Dative', use: 'the person who receives (indirect object), after verbs like helfen, danken, gefallen, gehören, and after aus, bei, mit, nach, seit, von, zu: dem, der, den …-n' },
    gen: { name: 'Genitiv · Genitive', use: 'whose (das Auto meines Bruders), and after wegen, trotz, während, statt: des …-s, der' }
  },
  rules: {
    nom_subj: ['The subject is nominative', 'The person or thing doing the action is in the nominative. Find it by asking wer? or was? before the verb. German word order is flexible, so the subject is not always first: the article tells you.', 'Der Mann wohnt in Hamburg.'],
    nom_pred: ['After sein, werden, heißen: nominative', 'Sein, werden, heißen and bleiben connect two things that are the same person or thing. Both sides are nominative.', 'Das ist mein Lehrer.'],
    akk_obj: ['The direct object is accusative', 'The person or thing that the action affects is accusative: ask wen? or was? In the accusative only masculine articles change: der → den, ein → einen, mein → meinen. Feminine, neuter and plural look like the nominative.', 'Ich sehe den Mann.'],
    akk_es_gibt: ['Es gibt + accusative', 'Es gibt (there is, there are) always takes the accusative, because what “is given” is the object of gibt.', 'Es gibt hier einen guten Bäcker.'],
    dat_io: ['The receiver is dative', 'With verbs of giving, showing, telling, explaining (geben, schenken, zeigen, sagen, erklären), the person who receives is dative and the thing is accusative. Dative endings: dem (m, n), der (f), den + -n (plural).', 'Sie gibt dem Kind das Buch.'],
    dat_verb: ['Verbs with the dative', 'A group of common verbs takes the dative instead of the accusative: helfen, danken, gefallen, gehören, antworten, gratulieren, passen, schmecken, fehlen, folgen. Learn them as a list.', 'Ich helfe meinem Nachbarn.'],
    dat_es: ['Wie geht es + dative', 'In set phrases about how someone feels, the person is dative: Wie geht es dir? Mir ist kalt. Es tut mir leid.', 'Wie geht es deinem Vater?'],
    gen_poss: ['The genitive shows whose', 'The owner follows the thing owned and is in the genitive: des (m, n) with -s or -es on the noun, der (f, plural). In speech, von + dative is common: das Auto von meinem Bruder.', 'Das ist das Auto meines Bruders.'],
    gen_prep: ['Prepositions with the genitive', 'Wegen, trotz, während and statt take the genitive in writing. In everyday speech you often hear the dative (wegen dem Regen), but the genitive is the standard.', 'Wegen des Regens bleiben wir zu Hause.'],
    pron_akk: ['Pronouns in the accusative', 'mich, dich, ihn, sie, es, uns, euch, sie, Sie. Used for the direct object and after accusative prepositions (für, durch, ohne, gegen, um) and verbs with a preposition like warten auf.', 'Ich liebe dich.'],
    pron_dat: ['Pronouns in the dative', 'mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen. Used for the receiver, after dative verbs (helfen, gefallen, gehören) and after dative prepositions (mit, bei, von, zu).', 'Kannst du mir helfen?']
  },
  fnote: q => `Needed: the ${['nominative', 'accusative', 'dative', 'genitive'][['nom', 'akk', 'dat', 'gen'].indexOf(q.o1[q.a1].kind)]} of ${q.hint}.`,
  data: `
akk|Ich sehe ___ jeden Morgen.|I see the man every morning.|der Mann||akk|der Mann;den Mann;dem Mann;des Mannes||akk_obj|sehe|
akk|___ wohnt in Hamburg.|The man lives in Hamburg.|der Mann||nom|Der Mann;Den Mann;Dem Mann;Des Mannes||nom_subj|wohnt|
akk|Wir brauchen ___.|We need a new table.|ein neuer Tisch||akk|ein neuer Tisch;einen neuen Tisch;einem neuen Tisch;eines neuen Tisches||akk_obj|brauchen|
akk|Hast du ___?|Do you have a brother?|ein Bruder||akk|ein Bruder;einen Bruder;einem Bruder;eines Bruders||akk_obj|Hast|Haben always takes the accusative.
akk|Das ist ___.|That is my teacher.|mein Lehrer||nom|mein Lehrer;meinen Lehrer;meinem Lehrer;meines Lehrers||nom_pred|ist|
akk|Es gibt hier ___.|There is a good baker here.|ein guter Bäcker||akk|ein guter Bäcker;einen guten Bäcker;einem guten Bäcker;eines guten Bäckers||akk_es_gibt|Es gibt|
akk|Sie kauft ___.|She is buying the blue coat.|der blaue Mantel||akk|der blaue Mantel;den blauen Mantel;dem blauen Mantel;des blauen Mantels||akk_obj|kauft|
akk|___ kostet zwei Euro.|The pen costs two euros.|der Kuli||nom|Der Kuli;Den Kuli;Dem Kuli;Des Kulis||nom_subj|kostet|
akk|Kennst du ___?|Do you know the new colleague?|der neue Kollege||akk|der neue Kollege;den neuen Kollegen;dem neuen Kollegen;des neuen Kollegen||akk_obj|Kennst|Kollege is an n-noun: it adds -n in every case except the nominative.|A2
akk|Ich trinke ___.|I'm drinking a coffee.|ein Kaffee||akk|ein Kaffee;einen Kaffee;einem Kaffee;eines Kaffees||akk_obj|trinke|
akk|Wir besuchen am Wochenende ___.|We're visiting our grandfather at the weekend.|unser Großvater||akk|unser Großvater;unseren Großvater;unserem Großvater;unseres Großvaters||akk_obj|besuchen|
akk|Den Film kennt ___ schon.|My father already knows the film.|mein Vater||nom|mein Vater;meinen Vater;meinem Vater;meines Vaters||nom_subj|kennt|Den Film comes first, but it is the object (den). The subject is after the verb.|A2
akk|Mein Bruder ist ___.|My brother is a very nice person.|ein sehr netter Mensch||nom|ein sehr netter Mensch;einen sehr netten Menschen;einem sehr netten Menschen;eines sehr netten Menschen||nom_pred|ist|
dat|Ich helfe ___.|I'm helping my neighbour.|mein Nachbar||dat|mein Nachbar;meinen Nachbarn;meinem Nachbarn;meines Nachbarn||dat_verb|helfe|Nachbar is an n-noun: meinem Nachbarn.
dat|Sie gibt ___ das Buch.|She gives the child the book.|das Kind||dat|das Kind;das Kind;dem Kind;des Kindes||dat_io|gibt|
dat|Der Pullover gefällt ___.|My sister likes the sweater.|meine Schwester||dat|meine Schwester;meine Schwester;meiner Schwester;meiner Schwester||dat_verb|gefällt|With gefallen, the thing liked is the subject and the person is dative.
dat|Wir danken ___ für die Hilfe.|We thank our teacher for the help.|unsere Lehrerin||dat|unsere Lehrerin;unsere Lehrerin;unserer Lehrerin;unserer Lehrerin||dat_verb|danken|
dat|Das Auto gehört ___.|The car belongs to my father.|mein Vater||dat|mein Vater;meinen Vater;meinem Vater;meines Vaters||dat_verb|gehört|
dat|Ich schenke ___ Blumen.|I'm giving my mother flowers.|meine Mutter||dat|meine Mutter;meine Mutter;meiner Mutter;meiner Mutter||dat_io|schenke|
dat|Kannst du bitte ___ antworten?|Can you answer the customer, please?|der Kunde||dat|der Kunde;den Kunden;dem Kunden;des Kunden||dat_verb|antworten|Kunde is an n-noun: dem Kunden.|B1
dat|Wir gratulieren ___ zum Geburtstag.|We congratulate the children on their birthday.|die Kinder||dat|die Kinder;die Kinder;den Kindern;der Kinder||dat_verb|gratulieren|The dative plural adds -n: den Kindern.
dat|Er zeigt ___ die Stadt.|He shows the guests the city.|die Gäste||dat|die Gäste;die Gäste;den Gästen;der Gäste||dat_io|zeigt|The dative plural adds -n: den Gästen.
dat|Wie geht es ___?|How is your father?|dein Vater||dat|dein Vater;deinen Vater;deinem Vater;deines Vaters||dat_es|geht es|
dat|Ich erkläre ___ die Regel.|I'm explaining the rule to the student.|die Schülerin||dat|die Schülerin;die Schülerin;der Schülerin;der Schülerin||dat_io|erkläre|
dat|Die Suppe schmeckt ___ nicht.|The guest doesn't like the soup.|der Gast||dat|der Gast;den Gast;dem Gast;des Gastes||dat_verb|schmeckt|
pron|Kannst du ___ helfen?|Can you help me?|ich|nom;akk;dat|dat|ich;mich;mir||pron_dat|helfen|
pron|Ich liebe ___.|I love you.|du|nom;akk;dat|akk|du;dich;dir||pron_akk|liebe|
pron|Das Buch gehört ___.|The book belongs to him.|er|nom;akk;dat|dat|er;ihn;ihm||pron_dat|gehört|
pron|Wir sehen ___ morgen.|We'll see her tomorrow.|sie (she)|nom;akk;dat|akk|sie;sie;ihr||pron_akk|sehen|
pron|Ich rufe ___ später an.|I'll call you (all) later.|ihr|nom;akk;dat|akk|ihr;euch;euch||pron_akk|rufe|Anrufen takes the accusative in German.
pron|Gefällt ___ die Musik?|Do you (formal) like the music?|Sie|nom;akk;dat|dat|Sie;Sie;Ihnen||pron_dat|Gefällt|
pron|Kennst du ___?|Do you know them?|sie (they)|nom;akk;dat|akk|sie;sie;ihnen||pron_akk|Kennst|
pron|Er hat ___ ein Geschenk gegeben.|He gave us a present.|wir|nom;akk;dat|dat|wir;uns;uns||pron_dat|gegeben|Uns is both accusative and dative.
pron|Ich warte auf ___.|I'm waiting for you.|du|nom;akk;dat|akk|du;dich;dir||pron_akk|auf|Warten auf takes the accusative.
pron|Kommst du mit ___?|Are you coming with me?|ich|nom;akk;dat|dat|ich;mich;mir||pron_dat|mit|Mit always takes the dative.
pron|Das ist für ___.|That's for him.|er|nom;akk;dat|akk|er;ihn;ihm||pron_akk|für|Für always takes the accusative.
gen|Das ist das Auto ___.|That is my brother's car.|mein Bruder||gen|mein Bruder;meinen Bruder;meinem Bruder;meines Bruders||gen_poss|das Auto|
gen|Die Farbe ___ gefällt mir.|I like the colour of the dress.|das Kleid||gen|das Kleid;das Kleid;dem Kleid;des Kleides||gen_poss|Die Farbe|
gen|Am Ende ___ gibt es ein Fest.|At the end of the week there's a party.|die Woche||gen|die Woche;die Woche;der Woche;der Woche||gen_poss|Am Ende|
gen|Die Wohnung ___ ist sehr groß.|My parents' flat is very big.|meine Eltern||gen|meine Eltern;meine Eltern;meinen Eltern;meiner Eltern||gen_poss|Die Wohnung|
gen|Das Büro ___ ist im dritten Stock.|The boss's office is on the third floor.|der Chef||gen|der Chef;den Chef;dem Chef;des Chefs||gen_poss|Das Büro|
gen|Die Meinung ___ ist wichtig.|The customer's opinion is important.|der Kunde||gen|der Kunde;den Kunden;dem Kunden;des Kunden||gen_poss|Die Meinung|N-nouns take -n, not -s: des Kunden.|B2
gen|Wegen ___ bleiben wir zu Hause.|Because of the rain we're staying at home.|der Regen||gen|der Regen;den Regen;dem Regen;des Regens||gen_prep|Wegen|
gen|Während ___ darf man nicht sprechen.|You mustn't talk during the exam.|die Prüfung||gen|die Prüfung;die Prüfung;der Prüfung;der Prüfung||gen_prep|Während|
gen|Trotz ___ sind wir gewandert.|We went hiking despite the bad weather.|das schlechte Wetter||gen|das schlechte Wetter;das schlechte Wetter;dem schlechten Wetter;des schlechten Wetters||gen_prep|Trotz|
gen|Der Titel ___ ist lang.|The title of the book is long.|das Buch||gen|das Buch;das Buch;dem Buch;des Buches||gen_poss|Der Titel|
akk|Wir besuchen morgen ___.|We're visiting our grandfather tomorrow.|unser Opa||akk|unser Opa;unseren Opa;unserem Opa;unseres Opas||akk_obj|besuchen|
akk|Hast du ___ gesehen?|Have you seen the new teacher?|der neue Lehrer||akk|der neue Lehrer;den neuen Lehrer;dem neuen Lehrer;des neuen Lehrers||akk_obj|gesehen|
akk|In der Stadt gibt es ___.|There's a big park in the town.|ein großer Park||akk|ein großer Park;einen großen Park;einem großen Park;eines großen Parks||akk_es_gibt|gibt es|Es gibt always takes the accusative.
akk|Ich brauche ___ für die Reise.|I need a new suitcase for the trip.|ein neuer Koffer||akk|ein neuer Koffer;einen neuen Koffer;einem neuen Koffer;eines neuen Koffers||akk_obj|brauche|
akk|___ ist sehr nett.|The neighbour is very nice.|der Nachbar||nom|Der Nachbar;Den Nachbarn;Dem Nachbarn;Des Nachbarn||nom_subj|ist|
akk|Er trinkt jeden Morgen ___.|He drinks a coffee every morning.|ein Kaffee||akk|ein Kaffee;einen Kaffee;einem Kaffee;eines Kaffees||akk_obj|trinkt|
dat|Das Kleid gefällt ___ sehr.|My sister likes the dress a lot.|meine Schwester||dat|meine Schwester;meine Schwester;meiner Schwester;meiner Schwester||dat_verb|gefällt|Gefallen takes the dative: the person who likes it.
dat|Ich schenke ___ ein Buch.|I'm giving my father a book.|mein Vater||dat|mein Vater;meinen Vater;meinem Vater;meines Vaters||dat_io|schenke|The person who receives: dative.
dat|Die Jacke gehört ___.|The jacket belongs to the man over there.|der Mann dort||dat|der Mann dort;den Mann dort;dem Mann dort;des Mannes dort||dat_verb|gehört|
dat|Ich antworte ___ morgen.|I'll answer the customer tomorrow.|der Kunde||dat|der Kunde;den Kunden;dem Kunden;des Kunden||dat_verb|antworte|Kunde is an n-noun: dem Kunden.
dat|Das Essen schmeckt ___ nicht.|The child doesn't like the food.|das Kind||dat|das Kind;das Kind;dem Kind;des Kindes||dat_verb|schmeckt|
pron|Ich rufe ___ morgen an.|I'll call you tomorrow (polite).|Sie|nom;akk;dat|akk|Sie;Sie;Ihnen||pron_akk|rufe|Anrufen takes the accusative.
pron|Kannst du ___ das Buch geben?|Can you give him the book?|er|nom;akk;dat|dat|er;ihn;ihm||pron_dat|geben|
pron|Wir haben ___ lange nicht gesehen.|We haven't seen her for a long time.|sie|nom;akk;dat|akk|sie;sie;ihr||pron_akk|gesehen|
pron|Ich danke ___ für alles.|Thank you for everything (polite).|Sie|nom;akk;dat|dat|Sie;Sie;Ihnen||pron_dat|danke|
pron|Hilf ___ bitte!|Help us, please!|wir|nom;akk;dat|dat|wir;uns;uns||pron_dat|Hilf|
pron|Das Auto gehört ___ nicht.|The car doesn't belong to them.|sie|nom;akk;dat|dat|sie;sie;ihnen||pron_dat|gehört|
pron|Kennt ihr ___ schon?|Do you know me yet?|ich|nom;akk;dat|akk|ich;mich;mir||pron_akk|Kennt|
gen|Das ist das Haus ___.|That is my parents' house.|meine Eltern||gen|meine Eltern;meine Eltern;meinen Eltern;meiner Eltern||gen_poss|das Haus|
gen|Der Name ___ ist schwer zu merken.|The name of the street is hard to remember.|die Straße||gen|die Straße;die Straße;der Straße;der Straße||gen_poss|Der Name|
gen|Während ___ darf man nicht telefonieren.|You mustn't make calls during the lesson.|der Unterricht||gen|der Unterricht;den Unterricht;dem Unterricht;des Unterrichts||gen_prep|Während|
gen|Die Ergebnisse ___ sind sehr gut.|The results of the study are very good.|die Studie||gen|die Studie;die Studie;der Studie;der Studie||gen_poss|Die Ergebnisse|
gen|Trotz ___ sind wir spazieren gegangen.|Despite the cold we went for a walk.|die Kälte||gen|die Kälte;die Kälte;der Kälte;der Kälte||gen_prep|Trotz|
gen|Das Ende ___ war traurig.|The end of the film was sad.|der Film||gen|der Film;den Film;dem Film;des Films||gen_poss|Das Ende|
gen|Die Meinung ___ ist mir wichtig.|My colleague's opinion matters to me.|mein Kollege||gen|mein Kollege;meinen Kollegen;meinem Kollegen;meines Kollegen||gen_poss|Die Meinung|Kollege is an n-noun: no -s, just -n.
gen|Statt ___ nehmen wir den Zug.|Instead of the car we'll take the train.|das Auto||gen|das Auto;das Auto;dem Auto;des Autos||gen_prep|Statt|
gen|Am Anfang ___ war alles neu.|At the beginning of the year everything was new.|das Jahr||gen|das Jahr;das Jahr;dem Jahr;des Jahres||gen_poss|Am Anfang|
gen|Innerhalb ___ bekommen Sie eine Antwort.|You'll get an answer within a week.|eine Woche||gen|eine Woche;eine Woche;einer Woche;einer Woche||gen_prep|Innerhalb|
gen|Das Zimmer ___ ist sehr klein.|The children's room is very small.|die Kinder||gen|die Kinder;die Kinder;den Kindern;der Kinder||gen_poss|Das Zimmer|
gen|Das ist die Meinung ___.|That is my colleague's opinion.|mein Kollege||gen|mein Kollege;meinen Kollegen;meinem Kollegen;meines Kollegen||gen_poss|die Meinung|Kollege is an n-noun: genitive -n, not -s.
gen|Am Ende ___ sind alle müde.|At the end of the day everyone is tired.|der Tag||gen|der Tag;den Tag;dem Tag;des Tages||gen_poss|Am Ende|
gen|Das Ergebnis ___ war überraschend.|The result of the study was surprising.|die Studie||gen|die Studie;die Studie;der Studie;der Studie||gen_poss|Das Ergebnis|Feminine genitive: der, with no ending on the noun.
gen|Die Zimmer ___ sind sehr modern.|The rooms of the hotel are very modern.|das Hotel||gen|das Hotel;das Hotel;dem Hotel;des Hotels||gen_poss|Die Zimmer|
gen|Die Eltern ___ wohnen in Wien.|My friends' parents live in Vienna.|meine Freunde||gen|meine Freunde;meine Freunde;meinen Freunden;meiner Freunde||gen_poss|Die Eltern|Plural genitive: meiner, no ending on the noun.|B2
dat|Das Kleid steht ___ sehr gut.|The dress really suits your sister.|deine Schwester||dat|deine Schwester;deine Schwester;deiner Schwester;deiner Schwester||dat_verb|steht|Stehen (to suit) takes the dative.|B1
dat|Er hat ___ die Wahrheit verschwiegen.|He hid the truth from his parents.|seine Eltern||dat|seine Eltern;seine Eltern;seinen Eltern;seiner Eltern||dat_io|verschwiegen||B2
akk|___ kommt aus Polen.|My colleague comes from Poland.|mein Kollege||nom|Mein Kollege;Meinen Kollegen;Meinem Kollegen;Meines Kollegen||nom_subj|kommt|
akk|Im Park gibt es ___.|There’s a big pond in the park.|ein großer Teich||akk|ein großer Teich;einen großen Teich;einem großen Teich;eines großen Teiches||akk_es_gibt|gibt es|
akk|Er wird bestimmt ___.|He’ll certainly make a good doctor.|ein guter Arzt||nom|ein guter Arzt;einen guten Arzt;einem guten Arzt;eines guten Arztes||nom_pred|wird|werden links two nominatives.
dat|Der Pullover gehört ___.|The jumper belongs to my father.|mein Vater||dat|mein Vater;meinen Vater;meinem Vater;meines Vaters||dat_verb|gehört|
dat|Ich gebe ___ das Geld zurück.|I’m giving the money back to the customer.|der Kunde||dat|der Kunde;den Kunden;dem Kunden;des Kunden||dat_io|gebe|Kunde is an n-noun: dem Kunden.
dat|Sie erklärt ___ die Aufgabe.|She explains the task to the children.|die Kinder||dat|die Kinder;die Kinder;den Kindern;der Kinder||dat_io|erklärt|Dative plural adds -n: den Kindern.
pron|Gefällt ___ die Stadt?|Do you like the city?|du|nom;akk;dat|dat|du;dich;dir||pron_dat|Gefällt|
pron|Wir gehen mit ___ ins Kino.|We’re going to the cinema with her.|sie (she)|nom;akk;dat|dat|sie;sie;ihr|2|pron_dat|mit|
gen|Während ___ war es sehr laut.|During the concert it was very loud.|das Konzert||gen|das Konzert;das Konzert;dem Konzert;des Konzerts||gen_prep|Während|
gen|Statt ___ trinke ich heute lieber Tee.|Instead of the usual coffee I’d rather have tea today.|der übliche Kaffee||gen|der übliche Kaffee;den üblichen Kaffee;dem üblichen Kaffee;des üblichen Kaffees||gen_prep|Statt|
akk|___ kommt heute später.|The new colleague is coming later today.|der neue Kollege||nom|Der neue Kollege;Den neuen Kollegen;Dem neuen Kollegen;Des neuen Kollegen||nom_subj|kommt|Kollege is an n-noun, but the nominative has no -n.
dat|Ich danke ___ für die Hilfe.|I thank my teacher for the help.|meine Lehrerin||dat|meine Lehrerin;meine Lehrerin;meiner Lehrerin;meiner Lehrerin||dat_verb|danke|danken takes the dative.
dat|Wir schenken ___ ein Fahrrad.|We’re giving our son a bike.|unser Sohn||dat|unser Sohn;unseren Sohn;unserem Sohn;unseres Sohnes||dat_io|schenken|The receiver is dative; the thing given (ein Fahrrad) is accusative.
pron|Ich kenne ___ nicht.|I don’t know him.|er|nom;akk;dat|akk|er;ihn;ihm||pron_akk|kenne|
pron|Die Wohnung gefällt ___ sehr.|They like the flat a lot.|sie (they)|nom;akk;dat|dat|sie;sie;ihnen||pron_dat|gefällt|
pron|Ich schreibe ___ eine E-Mail.|I’m writing him an email.|er|nom;akk;dat|dat|er;ihn;ihm||pron_dat|schreibe|
akk|Kennst du ___?|Do you know the new teacher?|der neue Lehrer||akk|der neue Lehrer;den neuen Lehrer;dem neuen Lehrer;des neuen Lehrers||akk_obj|Kennst|
pron|Ich rufe ___ morgen an.|I’ll call you tomorrow (to a friend).|du|nom;akk;dat|akk|du;dich;dir||pron_akk|rufe|anrufen takes the accusative.
pron|Wie geht es ___?|How are you? (to a friend)|du|nom;akk;dat|dat|du;dich;dir||pron_dat|geht es|
`
});
