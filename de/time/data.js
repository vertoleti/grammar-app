/* Zeitangaben: time expressions and the cases they need. When? (with and without a preposition),
   how long, before / after / during, and dates.
   Format: see shared/lines.js. When the forms follow the cases one by one, leave “form answer” empty. */
buildLine({
  id: 'de-time', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Cases right', autoParallel: true, labels: true,
  kinds: ['akk', 'dat', 'gen'],
  topics: {
    wann: 'Wann? · When: am, im, letzte Woche, eines Tages',
    dauer: 'Wie lange? · How long: seit, vor, in, für, den ganzen Tag',
    vornach: 'Vor, nach, während · Before, after, during',
    datum: 'Das Datum · Dates'
  },
  levels: { wann: 'A2', dauer: 'A2', vornach: 'B1', datum: 'B1' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    wann: [['noprep', 'letzte Woche, eines Tages', 'w_akk w_gen'], ['amim', 'am, im, Anfang des Monats', 'w_an w_in w_anfang']],
    dauer: [['seit', 'seit, vor, in, ab', 'd_seit d_vor d_in d_ab'], ['long', 'den ganzen Tag, für, bis', 'd_akk d_fuer d_ueber d_bis']],
    vornach: [['nach', 'nach, vor, bei, seit, gegen', 'v_nach v_vor v_bei v_seit v_gegen'], ['gen', 'während, innerhalb, außerhalb', 'v_waehrend v_innerhalb']]
  },
  opts: {
    nom: { name: 'Nominativ · Nominative', use: 'naming the date: Heute ist der dritte Mai' },
    akk: { name: 'Akkusativ · Accusative', use: 'a time with no preposition (nächsten Montag, letzte Woche, jeden Tag, den ganzen Tag), and after für, über, gegen, bis' },
    dat: { name: 'Dativ · Dative', use: 'after an, in, vor, nach, seit, ab, bei, zu (am Montag, im Mai, vor einer Woche, seit einem Jahr)' },
    gen: { name: 'Genitiv · Genitive', use: 'eines Tages, Anfang / Mitte / Ende des Monats, and after während, innerhalb, außerhalb' }
  },
  rules: {
    w_akk: ['A time with no preposition: accusative', 'Without a preposition, “when” is in the accusative: nächsten Montag, letzte Woche, diesen Sommer, jeden Tag, nächstes Jahr.', 'Ich habe nächsten Montag einen Termin.'],
    w_an: ['Days, dates and parts of the day: an + dative', 'an + dative (am): am Montag, am Wochenende, am Abend, an diesem Tag.', 'An diesem Abend hat es geregnet.'],
    w_in: ['Months, seasons, weeks, holidays: in + dative', 'in + dative (im): im Mai, im Sommer, in der nächsten Woche, in den Ferien.', 'In den Ferien fahren wir nach Spanien.'],
    w_gen: ['eines Tages: genitive', 'An indefinite time is sometimes a genitive: eines Tages, eines Morgens, eines Abends (one day, one morning).', 'Eines Tages stand er vor der Tür.'],
    w_anfang: ['Anfang, Mitte, Ende + genitive', 'Anfang, Mitte and Ende with no article take the genitive: Anfang des Jahres, Mitte der Woche, Ende des Monats. With a month: Anfang Mai.', 'Ende des Monats habe ich Urlaub.'],
    d_akk: ['How long: accusative, no preposition', 'A stretch of time with no preposition is in the accusative, often with lang: den ganzen Tag, eine halbe Stunde, drei Tage (lang).', 'Ich habe den ganzen Tag gearbeitet.'],
    d_seit: ['Since, for (still going on): seit + dative', 'seit + dative for something that started in the past and is still going on. German uses the present tense: Ich lerne seit einem Jahr Deutsch.', 'Seit drei Monaten wohnen wir hier.'],
    d_vor: ['Ago: vor + dative', 'vor + dative means “ago”: vor zwei Jahren, vor einer Woche. Plural dative adds -n: Jahren, Tagen.', 'Sie hat vor zwei Jahren geheiratet.'],
    d_in: ['In (from now): in + dative', 'in + dative for a time in the future: in einer Stunde, in zwei Tagen.', 'In einer Stunde bin ich zurück.'],
    d_fuer: ['For (a planned period): für + accusative', 'für + accusative for a period that is planned: für eine Woche nach Wien fahren.', 'Ich fahre für eine Woche nach Wien.'],
    d_ueber: ['Over (a period): über + accusative', 'über + accusative for “over, during the whole of”: übers Wochenende, über Weihnachten, über Nacht.', 'Wir bleiben über das Wochenende.'],
    d_ab: ['From … on: ab + dative', 'ab + dative for a starting point from now on: ab nächstem Montag, ab dem ersten Mai.', 'Ab nächstem Montag habe ich Urlaub.'],
    d_bis: ['Until: bis + accusative (no article), bis zu + dative', 'bis alone takes a time without an article (bis nächsten Freitag, bis Montag); with an article it becomes bis zum / bis zur + dative.', 'Bis nächsten Freitag ist alles fertig.'],
    v_nach: ['After: nach + dative', 'nach + dative: nach dem Essen, nach der Arbeit, nach einem Monat.', 'Nach dem Essen gehe ich ins Bett.'],
    v_vor: ['Before: vor + dative', 'vor + dative: vor der Prüfung, vor jeder Mahlzeit. (vor + dative also means “ago”.)', 'Vor der Prüfung war ich nervös.'],
    v_bei: ['While, at: bei + dative', 'bei + dative (beim) for “while, at the time of”: beim Essen, bei der Arbeit.', 'Beim Essen spricht man nicht.'],
    v_gegen: ['Around, towards: gegen + accusative', 'gegen + accusative for an approximate time: gegen Abend, gegen acht Uhr, gegen Ende.', 'Gegen den Abend wird es kühler.'],
    v_waehrend: ['During: während + genitive', 'während + genitive: während des Films, während der Woche. In everyday speech you will also hear the dative, but the genitive is correct.', 'Während des Films darf man nicht telefonieren.'],
    v_innerhalb: ['Within, outside: innerhalb / außerhalb + genitive', 'innerhalb and außerhalb take the genitive: innerhalb einer Woche, außerhalb der Öffnungszeiten.', 'Innerhalb einer Woche müssen Sie bezahlen.'],
    v_seit: ['Since (an event): seit + dative', 'seit also works with an event: seit dem Unfall, seit der Hochzeit.', 'Seit dem Unfall hat sie Rückenschmerzen.'],
    dt_nom: ['Naming the date: nominative', 'Heute ist … and Der Wievielte ist heute? take the nominative: der dritte Mai, der zwanzigste.', 'Heute ist der dritte Mai.'],
    dt_am: ['On a date: am + dative', 'On a date is am + the ordinal in the dative (-en): am dritten Mai, am ersten Oktober.', 'Wir fliegen am zehnten Juni nach Rom.'],
    dt_akk: ['Letters and “Heute haben wir”: accusative', 'In a letter heading the date is accusative (Berlin, den 5. März), and after “Heute haben wir” too: Heute haben wir den ersten April.', 'Berlin, den fünften März'],
    dt_ab: ['From, until a date: ab / bis zum + dative', 'ab dem ersten Januar, bis zum fünfzehnten März: both dative.', 'Ab dem ersten Januar gelten neue Preise.']
  },
  data: `
wann|Ich habe ___ einen Termin.|I have an appointment next Monday.|nächster Montag||akk|nächsten Montag;nächstem Montag;nächsten Montags||w_akk|einen Termin|No preposition: the accusative.
wann|___ war ich krank.|Last week I was ill.|letzte Woche||akk|Letzte Woche;Letzter Woche;Letzten Woche|Letzte Woche|w_akk|war ich krank|
wann|Ich gehe ___ joggen.|I go jogging every morning.|jeder Morgen||akk|jeden Morgen;jedem Morgen;jedes Morgens||w_akk|joggen|
wann|Wir kommen ___ wieder.|We’ll come again next year.|nächstes Jahr||akk|nächstes Jahr;nächstem Jahr;nächsten Jahres||w_akk|kommen|
wann|Ich habe ___ keine Zeit.|I don’t have time this weekend.|dieses Wochenende||akk|dieses Wochenende;diesem Wochenende;dieses Wochenendes||w_akk|keine Zeit|
wann|An ___ hat es geregnet.|It rained that evening.|dieser Abend||dat|diesen Abend;diesem Abend;dieses Abends||w_an|An|
wann|An ___ habe ich ihn kennengelernt.|I met him on that day.|dieser Tag||dat|diesen Tag;diesem Tag;dieses Tages||w_an|An|
wann|Wir fahren in ___ nach Spanien.|We’re going to Spain in the holidays.|die Ferien||dat|die Ferien;den Ferien;der Ferien||w_in|in|
wann|In ___ habe ich frei.|I’m free next week.|die nächste Woche||dat|der nächsten Woche;die nächste Woche;der nächste Woche|der nächsten Woche|w_in|In|
wann|___ stand er plötzlich vor der Tür.|One day he was suddenly at the door.|ein Tag||gen|Einen Tag;Einem Tag;Eines Tages||w_gen|stand er plötzlich|
wann|Anfang ___ ist sie nach Berlin gezogen.|At the beginning of the year she moved to Berlin.|das Jahr||gen|das Jahr;dem Jahr;des Jahres||w_anfang|Anfang|
wann|Ende ___ habe ich Urlaub.|I’m on holiday at the end of the month.|der Monat||gen|den Monat;dem Monat;des Monats||w_anfang|Ende|
wann|Mitte ___ fängt der Kurs an.|The course starts in the middle of the week.|die Woche||gen|der Woche;die Woche|der Woche|w_anfang|Mitte|
wann|Am Ende ___ waren alle müde.|At the end of the day everyone was tired.|der Tag||gen|den Tag;dem Tag;des Tages||w_anfang|Am Ende|
dauer|Ich habe ___ gearbeitet.|I worked all day.|der ganze Tag||akk|den ganzen Tag;dem ganzen Tag;des ganzen Tages||d_akk|gearbeitet|
dauer|Er hat ___ nichts gegessen.|He didn’t eat anything for three days.|drei Tage||akk|drei Tage;drei Tagen;dreier Tage||d_akk|nichts gegessen|
dauer|Er wartet schon ___ auf dich.|He’s been waiting for you for half an hour.|eine halbe Stunde||akk|eine halbe Stunde;einer halben Stunde;einen halben Stunde|eine halbe Stunde|d_akk|wartet schon|
dauer|Seit ___ lerne ich Deutsch.|I’ve been learning German for a year.|ein Jahr||dat|ein Jahr;einem Jahr;eines Jahres||d_seit|Seit|
dauer|Seit ___ wohnen wir hier.|We’ve lived here for three months.|drei Monate||dat|drei Monate;drei Monaten;dreier Monate||d_seit|Seit|
dauer|Sie hat vor ___ geheiratet.|She got married two years ago.|zwei Jahre||dat|zwei Jahre;zwei Jahren;zweier Jahre||d_vor|vor|
dauer|In ___ bin ich zurück.|I’ll be back in an hour.|eine Stunde||dat|einer Stunde;eine Stunde;einen Stunde|einer Stunde|d_in|In|
dauer|Ich fahre für ___ nach Wien.|I’m going to Vienna for a week.|eine Woche||akk|eine Woche;einer Woche;einen Woche|eine Woche|d_fuer|für|
dauer|Wir bleiben über ___ bei Oma.|We’re staying at Grandma’s over the weekend.|das Wochenende||akk|das Wochenende;dem Wochenende;des Wochenendes||d_ueber|über|
dauer|Ab ___ habe ich Urlaub.|I’m on holiday from next Monday.|nächster Montag||dat|nächsten Montag;nächstem Montag;nächsten Montags||d_ab|Ab|With a time, ab takes the dative (ab nächstem Montag) or the accusative (ab nächsten Montag); both are correct.||nächsten Montag
dauer|Bis ___ muss der Bericht fertig sein.|The report has to be ready by next Friday.|nächster Freitag||akk|nächsten Freitag;nächstem Freitag;nächsten Freitags||d_bis|Bis|Bis without an article: the accusative.
dauer|Bis zu ___ Termin muss alles fertig sein.|Everything has to be ready by that appointment.|dieser||dat|diesen;diesem;dieses||d_bis|Bis zu|bis zu + dative: bis zu diesem Termin, bis zum (= zu dem) Freitag.
vornach|Nach ___ gehe ich ins Bett.|After dinner I go to bed.|das Essen||dat|das Essen;dem Essen;des Essens||v_nach|Nach|
vornach|Nach ___ hat er eine Stelle gefunden.|After his degree he found a job.|das Studium||dat|das Studium;dem Studium;des Studiums||v_nach|Nach|
vornach|Nach ___ kam er zurück.|He came back after a month.|ein Monat||dat|einen Monat;einem Monat;eines Monats||v_nach|Nach|
vornach|Vor ___ war ich sehr nervös.|I was very nervous before the exam.|die Prüfung||dat|der Prüfung;die Prüfung;den Prüfung|der Prüfung|v_vor|Vor|
vornach|Vor ___ wäscht man sich die Hände.|You wash your hands before every meal.|jede Mahlzeit||dat|jeder Mahlzeit;jede Mahlzeit;jedes Mahlzeit|jeder Mahlzeit|v_vor|Vor|
vornach|Bei ___ essen wir draußen.|In nice weather we eat outside.|schönes Wetter||dat|schönes Wetter;schönem Wetter;schönen Wetters||v_bei|Bei|
vornach|Gegen ___ des Monats wird das Gehalt überwiesen.|The salary is paid towards the end of the month.|das Ende||akk|das Ende;dem Ende;des Endes||v_gegen|Gegen|
vornach|Während ___ darf man nicht telefonieren.|You mustn’t make calls during the film.|der Film||gen|den Film;dem Film;des Films||v_waehrend|Während|
vornach|Während ___ arbeite ich im Büro.|During the week I work in the office.|die Woche||gen|der Woche;die Woche;den Woche|der Woche|v_waehrend|Während|
vornach|Innerhalb ___ müssen Sie bezahlen.|You have to pay within a week.|eine Woche||gen|einer Woche;eine Woche;einen Woche|einer Woche|v_innerhalb|Innerhalb||B2
vornach|Außerhalb ___ ist das Büro geschlossen.|The office is closed outside opening hours.|die Öffnungszeiten||gen|die Öffnungszeiten;den Öffnungszeiten;der Öffnungszeiten||v_innerhalb|Außerhalb||B2
vornach|Seit ___ hat sie Rückenschmerzen.|She has had back pain since the accident.|der Unfall||dat|den Unfall;dem Unfall;des Unfalls||v_seit|Seit|
datum|Heute ist ___.|Today is the third of May.|der 3. Mai|nom;akk;dat|nom|der dritte Mai;den dritten Mai;am dritten Mai||dt_nom|Heute ist|
datum|Der Wievielte ist heute? – Heute ist ___.|What’s the date today? – It’s the twentieth.|der 20.|nom;akk;dat|nom|der zwanzigste;den zwanzigsten;am zwanzigsten||dt_nom|Heute ist|
datum|Ich habe ___ Geburtstag.|My birthday is on the third of May.|der 3. Mai|nom;akk;dat|dat|der dritte Mai;den dritten Mai;am dritten Mai||dt_am|Geburtstag|am = an dem.
datum|Wir fliegen ___ nach Rom.|We’re flying to Rome on the tenth of June.|der 10. Juni|nom;akk;dat|dat|der zehnte Juni;den zehnten Juni;am zehnten Juni||dt_am|fliegen|
datum|Der Kurs beginnt ___.|The course starts on the first of October.|der 1. Oktober|nom;akk;dat|dat|der erste Oktober;den ersten Oktober;am ersten Oktober||dt_am|beginnt|
datum|Berlin, ___|Berlin, 5th March (letter heading)|der 5. März|nom;akk;dat|akk|der fünfte März;den fünften März;am fünften März||dt_akk|Berlin|
datum|Heute haben wir ___.|Today is the first of April.|der 1. April|nom;akk;dat|akk|der erste April;den ersten April;am ersten April||dt_akk|haben wir|
datum|Ab ___ gelten neue Preise.|New prices apply from the first of January.|der erste Januar|nom;akk;dat|dat|der erste Januar;den ersten Januar;dem ersten Januar||dt_ab|Ab|
datum|Bis ___ müssen Sie sich anmelden.|You have to register by the fifteenth of March.|der 15. März|nom;akk;dat|dat|der fünfzehnte März;den fünfzehnten März;zum fünfzehnten März||dt_ab|Bis|
wann|___ fahren wir ans Meer.|This summer we’re going to the seaside.|dieser Sommer||akk|Diesen Sommer;Diesem Sommer;Dieses Sommers||w_akk|fahren wir|
wann|Ich besuche meine Eltern ___.|I visit my parents every Sunday.|jeder Sonntag||akk|jeden Sonntag;jedem Sonntag;jedes Sonntags||w_akk|besuche|
wann|An ___ war das Wetter schön.|The weather was nice on that Sunday.|dieser Sonntag||dat|diesen Sonntag;diesem Sonntag;dieses Sonntags||w_an|An|
wann|In ___ ist es hier sehr heiß.|In the summer months it’s very hot here.|die Sommermonate||dat|die Sommermonate;den Sommermonaten;der Sommermonate||w_in|In|A plural dative adds -n: den Sommermonaten.
wann|Ich bin ___ umgezogen.|I moved last month.|letzter Monat||akk|letzten Monat;letztem Monat;letzten Monats||w_akk|umgezogen|
wann|___ klingelte plötzlich das Telefon.|One evening the phone suddenly rang.|ein Abend||gen|Einen Abend;Einem Abend;Eines Abends||w_gen|klingelte|
wann|Anfang ___ ist die Bibliothek immer voll.|At the beginning of the semester the library is always full.|das Semester||gen|das Semester;dem Semester;des Semesters||w_anfang|Anfang|
wann|Ende ___ ziehen wir um.|We’re moving at the end of the year.|das Jahr||gen|das Jahr;dem Jahr;des Jahres||w_anfang|Ende|
wann|In ___ hatten wir viel Schnee.|Last winter we had a lot of snow.|der letzte Winter||dat|den letzten Winter;dem letzten Winter;des letzten Winters||w_in|In|
wann|In ___ ist das Museum geschlossen.|The museum is closed during the Christmas holidays.|die Weihnachtsferien||dat|die Weihnachtsferien;den Weihnachtsferien;der Weihnachtsferien||w_in|In|
wann|Mitte ___ bekomme ich mein Gehalt.|I get my salary in the middle of the month.|der Monat||gen|den Monat;dem Monat;des Monats||w_anfang|Mitte|
dauer|Wir waren ___ in Italien.|We were in Italy for a month.|ein Monat||akk|einen Monat;einem Monat;eines Monats||d_akk|waren|
dauer|Ich habe ___ geschlafen.|I slept all night.|die ganze Nacht||akk|die ganze Nacht;der ganzen Nacht;den ganzen Nacht|die ganze Nacht|d_akk|geschlafen|
dauer|Seit ___ wohnen wir hier.|We’ve lived here for three years.|drei Jahre||dat|drei Jahre;drei Jahren;dreier Jahre||d_seit|Seit|A plural dative adds -n: Jahren.
dauer|Er ist vor ___ nach Berlin gezogen.|He moved to Berlin a month ago.|ein Monat||dat|einen Monat;einem Monat;eines Monats||d_vor|vor|
dauer|In ___ bin ich mit dem Studium fertig.|I’ll finish my degree in a year.|ein Jahr||dat|ein Jahr;einem Jahr;eines Jahres||d_in|In|
dauer|Sie fährt für ___ nach London.|She’s going to London for a month.|ein Monat||akk|einen Monat;einem Monat;eines Monats||d_fuer|für|
dauer|Wir fahren über ___ zu meinen Eltern.|We’re going to my parents’ over the long weekend.|das lange Wochenende||akk|das lange Wochenende;dem langen Wochenende;des langen Wochenendes||d_ueber|über|
dauer|Ab ___ gilt der neue Fahrplan.|The new timetable applies from the coming Monday.|der kommende Montag||dat|den kommenden Montag;dem kommenden Montag;des kommenden Montags||d_ab|Ab|With an article, ab always takes the dative.
dauer|Bis ___ bin ich im Urlaub.|I’m on holiday until next Wednesday.|nächster Mittwoch||akk|nächsten Mittwoch;nächstem Mittwoch;nächsten Mittwochs||d_bis|Bis|bis without an article: the accusative.
dauer|Wir haben ___ über Politik diskutiert.|We discussed politics the whole evening.|der ganze Abend||akk|den ganzen Abend;dem ganzen Abend;des ganzen Abends||d_akk|diskutiert|
dauer|Seit ___ spielt sie Klavier.|She has been playing the piano for two months.|zwei Monate||dat|zwei Monate;zwei Monaten;zweier Monate||d_seit|Seit|
dauer|Vor ___ war hier noch ein Park.|Twenty years ago there was still a park here.|zwanzig Jahre||dat|zwanzig Jahre;zwanzig Jahren;zwanzig Jahres||d_vor|Vor|A plural dative adds -n: vor zwanzig Jahren.
vornach|Nach ___ trinken wir einen Kaffee.|After the lesson we’ll have a coffee.|der Unterricht||dat|den Unterricht;dem Unterricht;des Unterrichts||v_nach|Nach|
vornach|Vor ___ wasche ich mir die Hände.|I wash my hands before eating.|das Essen||dat|das Essen;dem Essen;des Essens||v_vor|Vor|
vornach|Bei ___ war ich sehr aufgeregt.|I was very nervous at the job interview.|das Vorstellungsgespräch||dat|das Vorstellungsgespräch;dem Vorstellungsgespräch;des Vorstellungsgesprächs||v_bei|Bei|
vornach|Während ___ war das Stadion voll.|During the match the stadium was full.|das Spiel||gen|das Spiel;dem Spiel;des Spiels||v_waehrend|Während|
vornach|Innerhalb ___ bekommen Sie eine Antwort.|You’ll get an answer within a month.|ein Monat||gen|einen Monat;einem Monat;eines Monats||v_innerhalb|Innerhalb||B2
vornach|Außerhalb ___ erreichen Sie uns per E-Mail.|Outside office hours you can reach us by email.|die Bürozeiten||gen|die Bürozeiten;den Bürozeiten;der Bürozeiten||v_innerhalb|Außerhalb||B2
vornach|Gegen ___ wurde das Wetter besser.|Towards the weekend the weather got better.|das Wochenende||akk|das Wochenende;dem Wochenende;des Wochenendes||v_gegen|Gegen|
vornach|Seit ___ fühle ich mich hier wohl.|Since the move I’ve felt at home here.|der Umzug||dat|den Umzug;dem Umzug;des Umzugs||v_seit|Seit|
vornach|Nach ___ fahren wir nach Hause.|After the concert we’ll drive home.|das Konzert||dat|das Konzert;dem Konzert;des Konzerts||v_nach|Nach|
vornach|Vor ___ muss ich noch packen.|I still have to pack before the trip.|die Reise||dat|der Reise;die Reise;den Reise|der Reise|v_vor|Vor|
vornach|Während ___ habe ich viel gelesen.|I read a lot during the holiday.|der Urlaub||gen|den Urlaub;dem Urlaub;des Urlaubs||v_waehrend|Während|
vornach|Nach ___ war er sehr müde.|After the long journey he was very tired.|die lange Reise||dat|der langen Reise;die lange Reise;den langen Reise|der langen Reise|v_nach|Nach|
datum|Heute ist ___.|Today is the first of June.|der 1. Juni|nom;akk;dat|nom|der erste Juni;den ersten Juni;am ersten Juni||dt_nom|Heute ist|
datum|Morgen ist ___.|Tomorrow is the twelfth of March.|der 12. März|nom;akk;dat|nom|der zwölfte März;den zwölften März;am zwölften März||dt_nom|Morgen ist|
datum|Wir heiraten ___.|We’re getting married on the seventh of July.|der 7. Juli|nom;akk;dat|dat|der siebte Juli;den siebten Juli;am siebten Juli||dt_am|heiraten|
datum|Das Konzert findet ___ statt.|The concert takes place on the second of September.|der 2. September|nom;akk;dat|dat|der zweite September;den zweiten September;am zweiten September||dt_am|findet|
datum|Ich bin ___ geboren.|I was born on the thirtieth of January.|der 30. Januar|nom;akk;dat|dat|der dreißigste Januar;den dreißigsten Januar;am dreißigsten Januar||dt_am|geboren|
datum|Hamburg, ___|Hamburg, 12th April (letter heading)|der 12. April|nom;akk;dat|akk|der zwölfte April;den zwölften April;am zwölften April||dt_akk|Hamburg|
datum|Heute haben wir ___.|Today is the third of October.|der 3. Oktober|nom;akk;dat|akk|der dritte Oktober;den dritten Oktober;am dritten Oktober||dt_akk|haben wir|After haben the date is the object: accusative.
datum|Ab ___ bin ich im Urlaub.|I’m on holiday from the twentieth of August.|der 20. August|nom;akk;dat|dat|der zwanzigste August;den zwanzigsten August;dem zwanzigsten August||dt_ab|Ab|
datum|Bis ___ ist die Bibliothek geschlossen.|The library is closed until the fifth of January.|der 5. Januar|nom;akk;dat|dat|der fünfte Januar;den fünften Januar;zum fünften Januar||dt_ab|Bis|bis zum = bis zu dem: dative.
datum|Der Wievielte ist morgen? – Morgen ist ___.|What’s the date tomorrow? – It’s the eleventh.|der 11.|nom;akk;dat|nom|der elfte;den elften;am elften||dt_nom|Morgen ist|
datum|Den Wievielten haben wir heute? – Wir haben ___.|What’s the date today? – It’s the ninth.|der 9.|nom;akk;dat|akk|der neunte;den neunten;am neunten||dt_akk|Wir haben|
datum|Der Brief kam ___ an.|The letter arrived on the fourth of February.|der 4. Februar|nom;akk;dat|dat|der vierte Februar;den vierten Februar;am vierten Februar||dt_am|kam|
datum|Die Ferien beginnen ___.|The holidays start on the sixteenth of July.|der 16. Juli|nom;akk;dat|dat|der sechzehnte Juli;den sechzehnten Juli;am sechzehnten Juli||dt_am|beginnen|
datum|Ab ___ gibt es einen neuen Chef.|There’s a new boss from the first of March.|der 1. März|nom;akk;dat|dat|der erste März;den ersten März;dem ersten März||dt_ab|Ab|
datum|München, ___|Munich, 21st November (letter heading)|der 21. November|nom;akk;dat|akk|der einundzwanzigste November;den einundzwanzigsten November;am einundzwanzigsten November||dt_akk|München|
`
});
