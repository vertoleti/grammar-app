/* Relativsätze & Pronomen: relative pronouns, reflexive pronouns, da- and wo-words, zu + infinitive, indirect questions.
   Format: see shared/lines.js. When the forms follow the choices one by one, leave “form answer” empty. */
buildLine({
  id: 'de-rel', step1: 'Which type?', step1Short: 'Type', scoreLabel: 'Types right', autoParallel: true, labels: true,
  kinds: ['nom', 'akk', 'dat', 'gen'],
  topics: {
    rel: 'Relativpronomen · Relative pronouns',
    refl: 'Reflexivpronomen · mich or mir',
    dawo: 'da- und wo-Wörter · darauf, worauf, auf ihn',
    zu: 'Infinitiv mit zu · zu or no zu',
    indq: 'Indirekte Fragen · ob, wann, dass'
  },
  levels: { rel: 'B1', refl: 'A2', dawo: 'B1', zu: 'B1', indq: 'B1' },
  // Subtopics: [key, name, rule keys]. Open one with #topic/key.
  subs: {
    rel: [['case', 'der, den, dem: the case', 'rel_case'], ['prep', 'mit dem, dessen, deren', 'rel_prep rel_gen']],
    dawo: [['da', 'darauf or auf ihn', 'dawo_da dawo_pp dawo_dass'], ['wo', 'worauf or auf wen', 'dawo_wo dawo_pq']],
    zu: [['zu', 'zu + infinitive', 'zu_inf zu_sep zu_umzu zu_brauchen'], ['bare', 'No zu: modals, lassen, sehen', 'zu_modal zu_bare']],
    indq: [['ob', 'ob: yes/no questions', 'indq_ob indq_ob_sep'], ['w', 'wann, wo, warum', 'indq_w']]
  },
  opts: {
    nom: { name: 'Nominativ · Nominative', use: 'the relative pronoun is the subject of its own clause: der, die, das, die' },
    akk: { name: 'Akkusativ · Accusative', use: 'the direct object of its own clause, or after für, durch, ohne, gegen, um, über (topic): den, die, das, die. As a reflexive: mich, dich' },
    dat: { name: 'Dativ · Dative', use: 'after helfen, danken, geben and other dative verbs, and after mit, bei, von, zu, aus, in (where): dem, der, dem, denen. As a reflexive: mir, dir, when the clause already has an accusative object' },
    gen: { name: 'Genitiv · Genitive', use: '“whose”: dessen (masculine and neuter owner), deren (feminine and plural owner), followed by the thing owned with no article' },
    da: { name: 'da- + Präposition · da-word (a thing)', use: 'refers to a thing, an idea or a whole clause: darauf, daran, darüber, damit (dar- before a vowel)' },
    pp: { name: 'Präposition + Pronomen · preposition + pronoun (a person)', use: 'refers to a person (or an animal): auf ihn, an sie, mit ihm, über sie' },
    wo: { name: 'wo- + Präposition · wo-word (asking about a thing)', use: 'asks about a thing or idea: worauf, woran, worüber, womit (wor- before a vowel)' },
    pq: { name: 'Präposition + wen / wem · asking about a person', use: 'asks about a person: auf wen, an wen, mit wem, über wen' },
    zu: { name: 'zu + Infinitiv · with zu', use: 'after most verbs, nouns and adjectives (versuchen, vergessen, Lust haben, es ist schwer), and after um, ohne, statt. Separable verbs: anzurufen' },
    bare: { name: 'ohne zu · bare infinitive', use: 'after modal verbs (können, müssen, möchten), werden, lassen, the senses (sehen, hören) and gehen, bleiben, lernen' },
    ob: { name: 'ob · whether', use: 'a yes/no question reported indirectly; the verb goes to the end' },
    w: { name: 'Fragewort · question word', use: 'a W-question reported indirectly: the question word stays (wo, wann, warum, wer), the verb goes to the end' },
    dass: { name: 'dass · that', use: 'a statement reported after glauben, sagen, wissen, es ist klar; the verb goes to the end' }
  },
  rules: {
    rel_case: ['Relative pronoun: gender from the noun, case from its clause', 'The relative pronoun takes its gender and number from the noun it refers to, and its case from its role in the relative clause. Forms are like der, die, das, except dative plural denen and the genitive dessen / deren. The verb goes to the end.', 'Der Mann, den ich getroffen habe … Die Leute, denen wir helfen …'],
    rel_prep: ['Preposition + relative pronoun', 'The preposition comes first, before the relative pronoun, and decides its case: mit dem, für die, in der. It never goes to the end as in English.', 'Die Stadt, in der ich geboren bin … Der Kollege, mit dem ich arbeite …'],
    rel_gen: ['“Whose”: dessen and deren', 'dessen refers back to a masculine or neuter noun, deren to a feminine or plural one. The noun after it has no article.', 'Das Kind, dessen Fahrrad … Die Studenten, deren Prüfung …'],
    refl_akk: ['Reflexive pronoun in the accusative', 'With reflexive verbs and no other object, the reflexive pronoun is accusative: mich, dich, sich, uns, euch, sich.', 'Ich wasche mich. Ich freue mich.'],
    refl_dat: ['Reflexive pronoun in the dative', 'If the clause already has an accusative object (die Hände, eine Jacke, das), the reflexive pronoun moves to the dative: mir, dir. Only ich and du show the difference.', 'Ich wasche mir die Hände. Kannst du dir das vorstellen?'],
    dawo_da: ['A thing: da- + preposition', 'After a verb with a fixed preposition (warten auf, denken an, sprechen über), a thing is replaced by da(r) + preposition, not by a pronoun.', 'Ich warte darauf. Wir müssen darüber reden.'],
    dawo_pp: ['A person: preposition + pronoun', 'A person keeps the preposition and a personal pronoun in the right case.', 'Ich warte auf ihn. Ich denke oft an sie.'],
    dawo_wo: ['Asking about a thing: wo- + preposition', 'Questions about a thing use wo(r) + preposition.', 'Worauf wartest du? Wofür interessierst du dich?'],
    dawo_pq: ['Asking about a person: preposition + wen / wem', 'Questions about a person use the preposition with wen (accusative) or wem (dative).', 'Auf wen wartest du? Mit wem hast du telefoniert?'],
    dawo_dass: ['da-word pointing to a dass-clause', 'A verb with a fixed preposition can introduce a whole clause: the da-word stands in the main clause and points forward.', 'Ich freue mich darüber, dass du kommst.'],
    zu_inf: ['zu + infinitive', 'After most verbs (versuchen, vergessen, anfangen, vorhaben), after nouns (Lust, Zeit) and after es ist + adjective, the infinitive takes zu and goes to the end.', 'Ich habe keine Lust zu kochen. Es ist schwer, eine Wohnung zu finden.'],
    zu_sep: ['zu with separable verbs', 'zu goes between the prefix and the verb, written as one word: anrufen → anzurufen, umziehen → umzuziehen, zumachen → zuzumachen.', 'Vergiss nicht, sie anzurufen.'],
    zu_modal: ['No zu after modal verbs', 'Modal verbs (können, müssen, dürfen, sollen, wollen, möchten) and werden take the bare infinitive.', 'Ich muss arbeiten. Wir möchten abfahren.'],
    zu_bare: ['No zu after lassen, sehen, hören, gehen', 'lassen, the verbs of the senses (sehen, hören, fühlen) and gehen, bleiben, lernen take the bare infinitive.', 'Ich lasse mein Auto reparieren. Wir gehen tanzen.'],
    zu_brauchen: ['nicht brauchen + zu', 'In careful German, nicht brauchen (“don’t need to”) takes zu: Du brauchst nicht zu kommen. In speech zu is often dropped.', 'Du brauchst nicht zu warten.'],
    zu_umzu: ['um … zu: purpose', 'um … zu + infinitive says why someone does something, when the subject is the same. um opens the phrase, zu + infinitive closes it.', 'Er spart, um sich ein Auto zu kaufen.'],
    indq_ob: ['Yes/no question → ob + verb at the end', 'A reported yes/no question starts with ob, and the conjugated verb goes to the end. With a modal verb, the modal goes last: ob ich kommen kann.', 'Weißt du, ob der Zug pünktlich ist?'],
    indq_ob_sep: ['Separable verbs at the end join up again', 'When the verb goes to the end of an ob- or dass-clause, a separable verb is written as one word: er kommt mit → ob er mitkommt.', 'Frag ihn, ob er mitkommt.'],
    indq_w: ['W-question → question word + verb at the end', 'A reported W-question keeps the question word and sends the conjugated verb to the end. In the perfect, hat / ist goes last.', 'Ich weiß nicht, wann der Film beginnt.'],
    indq_dass: ['dass + verb at the end', 'A reported statement starts with dass, and the conjugated verb goes to the end.', 'Ich glaube, dass sie recht hat.'],
    indq_dass_modal: ['dass with a modal verb', 'In a dass-clause the modal verb comes last, after the infinitive: dass wir sparen müssen.', 'Es ist klar, dass wir sparen müssen.']
  },
  fnote: q => `Needed: ${String(q.forms[q.a2])}.`,
  data: `
rel|Der Mann, ___ dort steht, ist mein Chef.|The man standing over there is my boss.|der Mann|nom;akk;dat;gen|nom|der;den;dem;dessen||rel_case|steht|der is the subject of steht.
rel|Der Mann, ___ ich gestern getroffen habe, ist Arzt.|The man I met yesterday is a doctor.|der Mann|nom;akk;dat;gen|akk|der;den;dem;dessen||rel_case||The subject is ich; the relative pronoun is the object.
rel|Die Frau, ___ ich geholfen habe, war sehr dankbar.|The woman I helped was very grateful.|die Frau|nom;akk;dat;gen|dat|die;die;der;deren||rel_case|geholfen|helfen takes the dative.
rel|Das Kind, ___ Fahrrad gestohlen wurde, weint.|The child whose bike was stolen is crying.|das Kind|nom;akk;dat;gen|gen|das;das;dem;dessen||rel_gen|Fahrrad|
rel|Die Leute, ___ wir das Haus verkauft haben, kommen aus Bremen.|The people we sold the house to come from Bremen.|die Leute|nom;akk;dat;gen|dat|die;die;denen;deren||rel_case|verkauft haben|The receiver is dative; dative plural is denen.
rel|Das ist die Stadt, in ___ ich geboren bin.|This is the town I was born in.|die Stadt|nom;akk;dat;gen|dat|die;die;der;deren||rel_prep|geboren|Where? in + dative.
rel|Der Film, über ___ alle sprechen, läuft im Kino.|The film everyone is talking about is on at the cinema.|der Film|nom;akk;dat;gen|akk|der;den;dem;dessen||rel_prep|sprechen|sprechen über + accusative.
rel|Meine Nachbarin, ___ Sohn in Berlin studiert, ist Lehrerin.|My neighbour, whose son studies in Berlin, is a teacher.|die Nachbarin|nom;akk;dat;gen|gen|die;die;der;deren||rel_gen|Sohn|
rel|Die Bücher, ___ du mir geliehen hast, sind spannend.|The books you lent me are exciting.|die Bücher|nom;akk;dat;gen|akk|die;die;denen;deren||rel_case||
rel|Das Hotel, ___ wir gebucht haben, liegt am Meer.|The hotel we booked is by the sea.|das Hotel|nom;akk;dat;gen|akk|das;das;dem;dessen||rel_case|gebucht|
rel|Der Kollege, mit ___ ich arbeite, ist sehr nett.|The colleague I work with is very nice.|der Kollege|nom;akk;dat;gen|dat|der;den;dem;dessen||rel_prep|mit|
rel|Die Firma, für ___ sie arbeitet, sitzt in München.|The company she works for is based in Munich.|die Firma|nom;akk;dat;gen|akk|die;die;der;deren||rel_prep|für|
rel|Die Studenten, ___ Prüfung morgen ist, lernen die ganze Nacht.|The students whose exam is tomorrow are studying all night.|die Studenten|nom;akk;dat;gen|gen|die;die;denen;deren||rel_gen|Prüfung|
rel|Das ist der Freund, ___ ich alles erzähle.|This is the friend I tell everything to.|der Freund|nom;akk;dat;gen|dat|der;den;dem;dessen||rel_case|erzähle|The person you tell something to is dative.
rel|Kinder, ___ viel lesen, schreiben besser.|Children who read a lot write better.|die Kinder|nom;akk;dat;gen|nom|die;die;denen;deren||rel_case|lesen|
rel|Der Schlüssel, ___ du suchst, liegt auf dem Tisch.|The key you’re looking for is on the table.|der Schlüssel|nom;akk;dat;gen|akk|der;den;dem;dessen||rel_case|du suchst|
refl|Ich wasche ___ jeden Morgen.|I wash every morning.|ich|akk;dat|akk|mich;mir||refl_akk|wasche|
refl|Ich wasche ___ die Hände.|I wash my hands.|ich|akk;dat|dat|mich;mir||refl_dat|die Hände|die Hände is already the accusative object.
refl|Du musst ___ beeilen!|You have to hurry!|du|akk;dat|akk|dich;dir||refl_akk|beeilen|
refl|Kannst du ___ das vorstellen?|Can you imagine that?|du|akk;dat|dat|dich;dir||refl_dat|das|sich etwas vorstellen: das is the object.
refl|Ich freue ___ auf den Urlaub.|I’m looking forward to the holiday.|ich|akk;dat|akk|mich;mir||refl_akk|freue|
refl|Ich habe ___ ein neues Handy gekauft.|I bought myself a new phone.|ich|akk;dat|dat|mich;mir||refl_dat|ein neues Handy|
refl|Hast du ___ erkältet?|Have you caught a cold?|du|akk;dat|akk|dich;dir||refl_akk|erkältet|
refl|Ich ziehe ___ schnell um.|I’m getting changed quickly.|ich|akk;dat|akk|mich;mir||refl_akk||
refl|Ich ziehe ___ eine Jacke an.|I’m putting on a jacket.|ich|akk;dat|dat|mich;mir||refl_dat|eine Jacke|
refl|Das kann ich ___ nicht leisten.|I can’t afford that.|ich|akk;dat|dat|mich;mir||refl_dat|Das|sich etwas leisten = to afford something.
refl|Ich interessiere ___ für Geschichte.|I’m interested in history.|ich|akk;dat|akk|mich;mir||refl_akk|interessiere|
refl|Merk ___ diese Nummer!|Remember this number!|du|akk;dat|dat|dich;dir||refl_dat|diese Nummer|sich etwas merken.
refl|Ich kann ___ nicht entscheiden.|I can’t decide.|ich|akk;dat|akk|mich;mir||refl_akk|entscheiden|
refl|Ich putze ___ die Zähne.|I’m brushing my teeth.|ich|akk;dat|dat|mich;mir||refl_dat|die Zähne|
refl|Ich ärgere ___ über den Lärm.|The noise annoys me.|ich|akk;dat|akk|mich;mir||refl_akk|ärgere|
refl|Hast du ___ die Haare geschnitten?|Have you had a haircut? (cut your hair)|du|akk;dat|dat|dich;dir||refl_dat|die Haare|
dawo|Das Paket? Ich warte schon lange ___.|The parcel? I’ve been waiting for it for ages.|auf + das Paket|da;pp;wo;pq|da|darauf;auf es;worauf;auf wen||dawo_da|Das Paket|
dawo|Mein Bruder? Ich warte schon lange ___.|My brother? I’ve been waiting for him for ages.|auf + mein Bruder|da;pp;wo;pq|pp|darauf;auf ihn;worauf;auf wen||dawo_pp|Mein Bruder|
dawo|___ wartest du? – Auf den Bus.|What are you waiting for? – The bus.|auf + what|da;pp;wo;pq|wo|Darauf;Auf ihn;Worauf;Auf wen||dawo_wo|Auf den Bus|
dawo|___ denkst du gerade? – An meine Oma.|Who are you thinking about? – My grandma.|an + who|da;pp;wo;pq|pq|Daran;An sie;Woran;An wen||dawo_pq|An meine Oma|
dawo|Der Urlaub war toll. Ich denke oft ___.|The holiday was great. I often think about it.|an + der Urlaub|da;pp;wo;pq|da|daran;an ihn;woran;an wen||dawo_da|Der Urlaub|
dawo|Meine Oma ist gestorben. Ich denke oft ___.|My grandmother has died. I often think of her.|an + meine Oma|da;pp;wo;pq|pp|daran;an sie;woran;an wen||dawo_pp|Meine Oma|
dawo|___ interessierst du dich? – Für Fußball.|What are you interested in? – Football.|für + what|da;pp;wo;pq|wo|Dafür;Für ihn;Wofür;Für wen||dawo_wo|Für Fußball|
dawo|Der Chef? Hast du schon ___ gesprochen?|The boss? Have you spoken to him yet?|mit + der Chef|da;pp;wo;pq|pp|damit;mit ihm;womit;mit wem||dawo_pp|Der Chef|
dawo|Das Problem ist schwierig. Wir müssen ___ reden.|The problem is difficult. We need to talk about it.|über + das Problem|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_da|Das Problem|
dawo|___ hast du so lange telefoniert?|Who were you on the phone with for so long?|mit + who|da;pp;wo;pq|pq|Damit;Mit ihm;Womit;Mit wem||dawo_pq|telefoniert|
dawo|___ hast du Angst? – Vor Spinnen.|What are you afraid of? – Spiders.|vor + what|da;pp;wo;pq|wo|Davor;Vor ihnen;Wovor;Vor wem||dawo_wo|Vor Spinnen|
dawo|Ich freue mich ___, dass du kommst.|I’m glad that you’re coming.|über + the dass-clause|da;pp;wo;pq|da|darüber;über ihn;worüber;über wen||dawo_dass|dass du kommst|
dawo|Die neue Kollegin ist nett. Wir sprechen oft ___.|The new colleague is nice. We often talk about her.|über + die Kollegin|da;pp;wo;pq|pp|darüber;über sie;worüber;über wen||dawo_pp|Kollegin|
dawo|___ habt ihr gestern gesprochen? – Über Politik.|What did you talk about yesterday? – Politics.|über + what|da;pp;wo;pq|wo|Darüber;Über ihn;Worüber;Über wen||dawo_wo|Über Politik|
dawo|Er hat sich ___ beschwert, dass das Essen kalt war.|He complained that the food was cold.|über + the dass-clause|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_dass|dass|
dawo|___ hast du dich beschwert? – Über den Kellner.|Who did you complain about? – The waiter.|über + who|da;pp;wo;pq|pq|Darüber;Über ihn;Worüber;Über wen||dawo_pq|Über den Kellner|
zu|Ich habe keine Lust, heute ___.|I don’t feel like cooking today.|kochen|zu;bare|zu|zu kochen;kochen||zu_inf|keine Lust|
zu|Ich muss heute lange ___.|I have to work late today.|arbeiten|zu;bare|bare|zu arbeiten;arbeiten||zu_modal|muss|
zu|Vergiss nicht, deine Mutter ___!|Don’t forget to call your mother!|anrufen|zu;bare|zu|anzurufen;anrufen;zu anrufen|0|zu_sep|Vergiss nicht|
zu|Wir gehen heute Abend ___.|We’re going dancing tonight.|tanzen|zu;bare|bare|zu tanzen;tanzen||zu_bare|gehen|
zu|Es ist schwer, eine Wohnung ___.|It’s hard to find a flat.|finden|zu;bare|zu|zu finden;finden||zu_inf|Es ist schwer|
zu|Er hat versucht, pünktlich ___.|He tried to be on time.|sein|zu;bare|zu|zu sein;sein||zu_inf|versucht|
zu|Ich lasse mein Auto ___.|I’m having my car repaired.|reparieren|zu;bare|bare|zu reparieren;reparieren||zu_bare|lasse|
zu|Hast du Zeit, mir ___?|Do you have time to help me?|helfen|zu;bare|zu|zu helfen;helfen||zu_inf|Zeit|
zu|Sie hat angefangen, Russisch ___.|She has started learning Russian.|lernen|zu;bare|zu|zu lernen;lernen||zu_inf|angefangen|
zu|Ich höre die Kinder im Garten ___.|I can hear the children singing in the garden.|singen|zu;bare|bare|zu singen;singen||zu_bare|höre|
zu|Es ist verboten, hier ___.|Parking here is forbidden.|parken|zu;bare|zu|zu parken;parken||zu_inf|verboten|
zu|Ich habe vor, nächstes Jahr nach Moskau ___.|I plan to move to Moscow next year.|umziehen|zu;bare|zu|umzuziehen;umziehen;zu umziehen|0|zu_sep|vor|
zu|Du brauchst nicht ___.|You don’t need to come.|kommen|zu;bare|zu|zu kommen;kommen||zu_brauchen|brauchst nicht|
zu|Er spart, um sich ein Auto ___.|He’s saving to buy himself a car.|kaufen|zu;bare|zu|zu kaufen;kaufen||zu_umzu|um|
zu|Wir möchten nächste Woche ___.|We would like to leave next week.|abfahren|zu;bare|bare|abzufahren;abfahren;zu abfahren|1|zu_modal|möchten|
zu|Ich bitte dich, das Fenster ___.|I’m asking you to close the window.|zumachen|zu;bare|zu|zuzumachen;zumachen;zu zumachen|0|zu_sep|bitte dich|
indq|Weißt du, ___?|Do you know whether the train is on time?|Ist der Zug pünktlich?|ob;w;dass|ob|ob der Zug pünktlich ist;ob ist der Zug pünktlich;dass der Zug pünktlich ist;wann der Zug pünktlich ist|0|indq_ob|Weißt du|
indq|Kannst du mir sagen, ___?|Can you tell me where the station is?|Wo ist der Bahnhof?|ob;w;dass|w|wo der Bahnhof ist;wo ist der Bahnhof;ob der Bahnhof ist;dass der Bahnhof wo ist|0|indq_w|sagen|
indq|Ich weiß nicht, ___.|I don’t know when the film starts.|Wann beginnt der Film?|ob;w;dass|w|wann der Film beginnt;wann beginnt der Film;ob der Film beginnt;dass der Film wann beginnt|0|indq_w|weiß nicht|
indq|Er hat gefragt, ___.|He asked whether we have time.|Habt ihr Zeit?|ob;w;dass|ob|ob wir Zeit haben;ob haben wir Zeit;dass wir Zeit haben;wenn wir Zeit haben|0|indq_ob|gefragt|The pronoun changes too: ihr → wir.
indq|Ich glaube, ___.|I think she’s right.|Sie hat recht.|ob;w;dass|dass|dass sie recht hat;dass sie hat recht;ob sie recht hat;wann sie recht hat|0|indq_dass|glaube|
indq|Weißt du, ___?|Do you know how much the ticket costs?|Wie viel kostet die Karte?|ob;w;dass|w|wie viel die Karte kostet;wie viel kostet die Karte;ob die Karte kostet;dass die Karte wie viel kostet|0|indq_w|Weißt du|
indq|Frag ihn, ___.|Ask him whether he’s coming along.|Kommt er mit?|ob;w;dass|ob|ob er mitkommt;ob er kommt mit;ob kommt er mit;wenn er mitkommt|0|indq_ob_sep|Frag ihn|
indq|Ich frage mich, ___.|I wonder why he hasn’t called.|Warum hat er nicht angerufen?|ob;w;dass|w|warum er nicht angerufen hat;warum hat er nicht angerufen;warum er hat nicht angerufen;ob er nicht angerufen hat|0|indq_w|frage mich|In the perfect, hat goes to the very end.
indq|Es ist klar, ___.|It’s clear that we have to save.|Wir müssen sparen.|ob;w;dass|dass|dass wir sparen müssen;dass wir müssen sparen;ob wir sparen müssen;wann wir sparen müssen|0|indq_dass_modal|klar|
indq|Wissen Sie, ___?|Do you know who wrote this book?|Wer hat dieses Buch geschrieben?|ob;w;dass|w|wer dieses Buch geschrieben hat;wer hat dieses Buch geschrieben;ob wer dieses Buch geschrieben hat;dass dieses Buch geschrieben hat|0|indq_w|Wissen Sie|
indq|Ich bin nicht sicher, ___.|I’m not sure whether I can come.|Kann ich kommen?|ob;w;dass|ob|ob ich kommen kann;ob ich kann kommen;ob kann ich kommen;wenn ich kommen kann|0|indq_ob|nicht sicher|
indq|Sie hat erzählt, ___.|She told us that she had moved.|Sie ist umgezogen.|ob;w;dass|dass|dass sie umgezogen ist;dass sie ist umgezogen;ob sie umgezogen ist;dass sie zieht um|0|indq_dass|erzählt|
indq|Wir wissen noch nicht, ___.|We don’t know yet whether the party is happening.|Findet die Party statt?|ob;w;dass|ob|ob die Party stattfindet;ob die Party findet statt;ob findet die Party statt;wann die Party stattfindet|0|indq_ob_sep|noch nicht|
indq|Erklär mir bitte, ___.|Please explain to me how this machine works.|Wie funktioniert diese Maschine?|ob;w;dass|w|wie diese Maschine funktioniert;wie funktioniert diese Maschine;ob diese Maschine funktioniert;dass diese Maschine wie funktioniert|0|indq_w|Erklär mir|
indq|Kannst du mir sagen, ___?|Can you tell me whether the shop is open on Sundays?|Hat der Laden sonntags offen?|ob;w;dass|ob|ob der Laden sonntags offen hat;ob hat der Laden sonntags offen;dass der Laden sonntags offen hat;wann der Laden offen hat|0|indq_ob|sagen|
rel|Der Film, ___ wir gestern gesehen haben, war langweilig.|The film we saw yesterday was boring.|der Film|nom;akk;dat;gen|akk|der;den;dem;dessen||rel_case|gesehen|The subject is wir; the film is the object.
rel|Der Kollege, ___ ich die Datei geschickt habe, antwortet nicht.|The colleague I sent the file to isn’t answering.|der Kollege|nom;akk;dat;gen|dat|der;den;dem;dessen||rel_case|geschickt|die Datei is the accusative object, so the receiver is dative.
rel|Das ist die Frau, ___ Sohn in meiner Klasse ist.|That’s the woman whose son is in my class.|die Frau|nom;akk;dat;gen|gen|die;die;der;deren||rel_gen|Sohn|whose + feminine: deren.
rel|Die Freunde, ___ wir geholfen haben, haben uns zum Essen eingeladen.|The friends we helped invited us to dinner.|die Freunde|nom;akk;dat;gen|dat|die;die;denen;deren||rel_case|geholfen|Plural dative: denen.
rel|Der Mann, ___ Auto vor dem Haus steht, ist mein Nachbar.|The man whose car is parked in front of the house is my neighbour.|der Mann|nom;akk;dat;gen|gen|der;den;dem;dessen||rel_gen|Auto|
rel|Kennst du den Jungen, ___ dort Fußball spielt?|Do you know the boy who’s playing football over there?|der Junge|nom;akk;dat;gen|nom|der;den;dem;dessen||rel_case|spielt|The boy is the subject of spielt, even though den Jungen is accusative in the main clause.
rel|Das Kind, ___ ich das Eis gegeben habe, lacht.|The child I gave the ice cream to is laughing.|das Kind|nom;akk;dat;gen|dat|das;das;dem;dessen||rel_case|gegeben|
rel|Der Lehrer, ___ alle Schüler mögen, geht in Rente.|The teacher whom all the students like is retiring.|der Lehrer|nom;akk;dat;gen|akk|der;den;dem;dessen||rel_case|mögen|mögen is plural, so alle Schüler is the subject and the teacher is the object.
refl|Ich freue ___ auf das Wochenende.|I’m looking forward to the weekend.|ich|akk;dat|akk|mich;mir||refl_akk|freue|
refl|Du musst ___ warm anziehen.|You must dress warmly.|du|akk;dat|akk|dich;dir||refl_akk|anziehen|No other object: accusative.
refl|Zieh ___ die Jacke an!|Put your jacket on!|du|akk;dat|dat|dich;dir||refl_dat|die Jacke|die Jacke is the accusative object.
dawo|Der Urlaub? Ich freue mich sehr ___.|The holiday? I’m really looking forward to it.|auf + der Urlaub|da;pp;wo;pq|da|darauf;auf ihn;worauf;auf wen||dawo_da|Der Urlaub|A thing: da(r) + preposition.
dawo|Meine Oma? Ich denke oft ___.|My grandma? I often think of her.|an + meine Oma|da;pp;wo;pq|pp|daran;an sie;woran;an wen||dawo_pp|Meine Oma|A person: preposition + pronoun.
dawo|___ denkst du? – An die Prüfung.|What are you thinking about? – The exam.|an + what|da;pp;wo;pq|wo|Daran;An sie;Woran;An wen||dawo_wo|An die Prüfung|
dawo|___ sprichst du? – Mit meinem Chef.|Who are you talking to? – My boss.|mit + who|da;pp;wo;pq|pq|Damit;Mit ihm;Womit;Mit wem||dawo_pq|Mit meinem Chef|Asking about a person: preposition + wen/wem.
dawo|Das neue Handy? Ich bin sehr zufrieden ___.|The new phone? I’m very happy with it.|mit + das Handy|da;pp;wo;pq|da|damit;mit ihm;womit;mit wem||dawo_da|Das neue Handy|
dawo|Der neue Kollege? Ich habe gestern lange ___ gesprochen.|The new colleague? I talked to him for a long time yesterday.|mit + der Kollege|da;pp;wo;pq|pp|damit;mit ihm;womit;mit wem||dawo_pp|Der neue Kollege|
dawo|___ interessierst du dich? – Für Musik.|What are you interested in? – Music.|für + what|da;pp;wo;pq|wo|Dafür;Für sie;Wofür;Für wen||dawo_wo|Für Musik|
dawo|___ wartest du? – Auf meine Freundin.|Who are you waiting for? – My girlfriend.|auf + who|da;pp;wo;pq|pq|Darauf;Auf sie;Worauf;Auf wen||dawo_pq|Auf meine Freundin|
zu|Es ist schwer, früh ___.|It’s hard to get up early.|aufstehen|zu;bare|zu|aufzustehen;aufstehen;zu aufstehen|0|zu_sep|schwer|With a separable verb, zu goes in the middle.
zu|Wir wollen heute Abend ___.|We want to go out tonight.|ausgehen|zu;bare|bare|auszugehen;ausgehen;zu ausgehen|1|zu_modal|wollen|
zu|Ich habe vergessen, die Tür ___.|I forgot to lock the door.|abschließen|zu;bare|zu|abzuschließen;abschließen;zu abschließen|0|zu_sep|vergessen|
zu|Es macht Spaß, Deutsch ___.|It’s fun to learn German.|lernen|zu;bare|zu|zu lernen;lernen||zu_inf|Spaß|
zu|Kannst du mich morgen ___?|Can you visit me tomorrow?|besuchen|zu;bare|bare|zu besuchen;besuchen||zu_modal|Kannst|
zu|Ich versuche, jeden Tag ___.|I try to go jogging every day.|joggen|zu;bare|zu|zu joggen;joggen||zu_inf|versuche|
zu|Ich gehe heute Nachmittag ___.|I’m going swimming this afternoon.|schwimmen|zu;bare|bare|zu schwimmen;schwimmen||zu_bare|gehe|gehen + infinitive: no zu.
indq|Der Arzt fragt mich, ___.|The doctor asks me whether I have a temperature.|Haben Sie Fieber?|ob;w;dass|ob|ob ich Fieber habe;ob habe ich Fieber;ob Sie Fieber haben;dass ich Fieber habe|0|indq_ob|fragt|Sie in the question becomes ich, because I am reporting it.
indq|Ich weiß noch nicht, ___.|I don’t know yet whether I’ll have time tomorrow.|Habe ich morgen Zeit?|ob;w;dass|ob|ob ich morgen Zeit habe;ob habe ich morgen Zeit;wenn ich morgen Zeit habe;dass ich morgen Zeit habe|0|indq_ob|weiß noch nicht|
indq|Können Sie mir sagen, ___?|Can you tell me when the next bus leaves?|Wann fährt der nächste Bus?|ob;w;dass|w|wann der nächste Bus fährt;wann fährt der nächste Bus;ob der nächste Bus fährt;dass der nächste Bus wann fährt|0|indq_w|sagen|
indq|Ich verstehe nicht, ___.|I don’t understand why he is so angry.|Warum ist er so wütend?|ob;w;dass|w|warum er so wütend ist;warum ist er so wütend;ob er so wütend ist;dass er warum so wütend ist|0|indq_w|verstehe nicht|
refl|Wasch ___ bitte die Hände!|Please wash your hands!|du|akk;dat|dat|dich;dir||refl_dat|die Hände|die Hände is the accusative object.
refl|Setz ___ doch!|Do sit down!|du|akk;dat|akk|dich;dir||refl_akk|Setz|
refl|Ich wünsche ___ ein Fahrrad zum Geburtstag.|I’d like a bike for my birthday.|ich|akk;dat|dat|mich;mir||refl_dat|ein Fahrrad|
refl|Ich habe ___ in der Altstadt verlaufen.|I got lost in the old town.|ich|akk;dat|akk|mich;mir||refl_akk|verlaufen|
zu|Ich habe vor, im Sommer nach Spanien ___.|I’m planning to go to Spain in summer.|fahren|zu;bare|zu|zu fahren;fahren||zu_inf|habe vor|
indq|Weißt du, ___?|Do you know whether Anna is coming tomorrow?|Kommt Anna morgen?|ob;w;dass|ob|ob Anna morgen kommt;ob kommt Anna morgen;dass Anna morgen kommt;wann Anna morgen kommt|0|indq_ob|Weißt du|
indq|Kannst du mir sagen, ___?|Can you tell me what time it is?|Wie spät ist es?|ob;w;dass|w|wie spät es ist;wie spät ist es;ob es spät ist;dass es wie spät ist|0|indq_w|sagen|
indq|Ich frage mich, ___.|I wonder where my keys are.|Wo sind meine Schlüssel?|ob;w;dass|w|wo meine Schlüssel sind;wo sind meine Schlüssel;ob meine Schlüssel da sind;dass meine Schlüssel wo sind|0|indq_w|frage mich|
indq|Weißt du, ___?|Do you know who wrote this book?|Wer hat dieses Buch geschrieben?|ob;w;dass|w|wer dieses Buch geschrieben hat;wer hat dieses Buch geschrieben;wer dieses Buch hat geschrieben;ob dieses Buch geschrieben hat|0|indq_w|Weißt du|
indq|Er hat gefragt, ___.|He asked whether we had already eaten.|Habt ihr schon gegessen?|ob;w;dass|ob|ob wir schon gegessen haben;ob wir haben schon gegessen;ob ihr schon gegessen habt;dass wir schon gegessen haben|0|indq_ob|gefragt|ihr becomes wir, because we are the ones asked.
refl|Warte kurz, ich ziehe ___ noch schnell um.|Wait a moment, I’m just getting changed.|ich|akk;dat|akk|mich;mir||refl_akk|ziehe|No other object: accusative.
`
});
