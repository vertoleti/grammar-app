/* Trennbar oder untrennbar: separable and inseparable prefixes, where the prefix goes, and the two-way prefixes
   durch-, über-, um-, unter-, wieder- (durchschauen: ich schaue es durch / ich durchschaue ihn).
   Format: see shared/lines.js. Each item lists four forms; “form answer” names the right one. */
buildLine({
  id: 'de-trenn', step1: 'Separable or not?', step1Short: 'Type', scoreLabel: 'Types right',
  kinds: ['trenn', 'untrenn'],
  topics: {
    fest: 'Feste Präfixe · verstanden or angerufen',
    satz: 'Wo steht das Präfix? · rufe … an, dass ich anrufe, anzurufen',
    doppel: 'durch-, über-, um-, unter-, wieder- · durchschaut or durchgeschaut'
  },
  levels: { fest: 'A2', satz: 'B1', doppel: 'B2' },
  subs: {
    satz: [['main', 'Main clause: prefix at the end', 's_main'], ['end', 'weil … aufstehe, kannst … abholen', 's_sub s_modal'], ['zu', 'anzurufen or zu verstehen', 's_zu']],
    doppel: [['durch', 'durchschauen, durchbrechen', 'd_tr d_un'], ['other', 'übersetzen, umfahren, unterhalten …', 'd_tr d_un']]
  },
  opts: {
    trenn: { name: 'Trennbar · separable', use: 'the prefix is stressed and splits off: an-, auf-, ab-, aus-, ein-, mit-, nach-, vor-, zu-, weg-, zurück-, los-, fern-. Participle with -ge- inside (angerufen), zu inside (anzurufen), prefix at the end of a main clause (Ich rufe dich an). With durch-, über-, um-, unter-, wieder-: the literal, spatial meaning (DURCHschauen = look through)' },
    untrenn: { name: 'Untrennbar · inseparable', use: 'the stem is stressed and the prefix never moves: be-, ge-, er-, ver-, zer-, ent-, emp-, miss-. No ge- in the participle (verstanden), zu as a separate word in front (zu verstehen). With durch-, über-, um-, unter-, wieder-: usually the figurative meaning (durchSCHAUen = see through someone)' }
  },
  rules: {
    f_un: ['Inseparable prefixes: no ge-', 'be-, ge-, er-, ver-, zer-, ent-, emp- and miss- never split off and are never stressed. The participle has no ge-: verstanden, besucht, erzählt, entschieden, zerstört, empfohlen, gefallen, missverstanden.', 'Ich habe es nicht verstanden.'],
    f_tr: ['Separable prefixes: ge- in the middle', 'an-, auf-, ab-, aus-, ein-, mit-, nach-, vor-, zu-, weg-, zurück-, fern-, los- are stressed and split off. In the participle, ge- goes between the prefix and the stem: angerufen, aufgestanden, eingekauft, zurückgekommen.', 'Ich habe dich angerufen.'],
    s_main: ['Main clause: the prefix goes to the end', 'In a main clause in the present or the Präteritum, the verb is in second place and a separable prefix goes to the very end of the clause: Ich rufe dich morgen an. Der Zug fuhr pünktlich ab. Inseparable verbs always stay in one piece: Ich verstehe dich.', 'Ich stehe jeden Tag um sechs auf.'],
    s_sub: ['Verb at the end: one word again', 'In a clause with weil, dass, wenn, ob, wann … the verb goes to the end, and a separable verb is written as one word again: …, weil ich um sechs aufstehe.', 'Weißt du, wann der Zug abfährt?'],
    s_modal: ['After a modal verb: the whole infinitive at the end', 'With a modal verb (können, müssen, wollen …) or werden, the separable verb stays together as an infinitive at the end: Ich muss früh aufstehen.', 'Kannst du mich abholen?'],
    s_zu: ['zu: inside separable verbs, in front of inseparable ones', 'With a separable verb, zu goes between the prefix and the stem, all one word: anzurufen, aufzustehen, einzukaufen, umzuziehen. With an inseparable verb, zu stays a separate word in front: zu verstehen, zu besuchen, zu behalten.', 'Vergiss nicht, sie anzurufen. Es ist schwer, ihn zu verstehen.'],
    d_tr: ['durch-, über-, um-, unter-, wieder- separable: literal meaning', 'These prefixes (and hinter-, wider-, voll-) can be either. Separable, the prefix is stressed (DURCHschauen, ÜBERsetzen, UMfahren) and keeps its literal, spatial meaning: through, over and across, around or over (knock over, change), under, back. Participle with -ge-: durchgeschaut, übergesetzt, umgefahren, untergestellt, wiedergeholt. zu inside: durchzuschauen.', 'Ich schaue die Unterlagen durch. → Ich habe sie durchgeschaut.'],
    d_un: ['durch-, über-, um-, unter-, wieder- inseparable: figurative meaning', 'Inseparable, the stem is stressed (durchSCHAUen, überSETZen, umFAHRen). The meaning is usually figurative or abstract, the verb normally has a direct object, and there is no ge-: durchschaut, übersetzt, umfahren, unterhalten, wiederholt. zu in front: zu durchschauen.', 'Ich durchschaue dich. → Ich habe dich durchschaut.']
  },
  fnote: q => `${q.hint ? q.hint + ' → ' : ''}${q.forms[q.a2]}.`,
  data: `
fest|Ich habe die Frage nicht ___.|I didn’t understand the question.|verstehen||untrenn|verstanden;geverstanden;verstehen;verstandet|verstanden|f_un|habe|
fest|Hast du mich gestern ___?|Did you call me yesterday?|anrufen||trenn|angerufen;geanrufen;anrufen;angeruft|angerufen|f_tr|gestern|
fest|Wir haben am Sonntag meine Großeltern ___.|We visited my grandparents on Sunday.|besuchen||untrenn|besucht;gebesucht;begesucht;besuchen|besucht|f_un|haben|
fest|Ich bin heute um sechs ___.|I got up at six today.|aufstehen||trenn|aufgestanden;geaufstanden;aufstanden;aufgestehen|aufgestanden|f_tr|bin|
fest|Sie hat mir eine lustige Geschichte ___.|She told me a funny story.|erzählen||untrenn|erzählt;geerzählt;ergezählt;erzählen|erzählt|f_un|hat|
fest|Wir haben im Supermarkt ___.|We did the shopping at the supermarket.|einkaufen||trenn|eingekauft;geeinkauft;einkauft;eingekaufen|eingekauft|f_tr|haben|
fest|Hast du dich schon ___?|Have you decided yet?|sich entscheiden||untrenn|entschieden;geentschieden;entgeschieden;entscheidet|entschieden|f_un|Hast du dich|
fest|Der Sturm hat das Dach ___.|The storm destroyed the roof.|zerstören||untrenn|zerstört;gezerstört;zergestört;zerstören|zerstört|f_un|hat|
fest|Wann bist du ___?|When did you come back?|zurückkommen||trenn|zurückgekommen;gezurückkommen;zurückkommen;zurückgekommt|zurückgekommen|f_tr|bist|
fest|Die Ärztin hat mir viel Ruhe ___.|The doctor recommended plenty of rest.|empfehlen||untrenn|empfohlen;geempfohlen;empgefohlen;empfehlt|empfohlen|f_un|hat|
fest|Habt ihr das Fenster ___?|Did you close the window?|zumachen||trenn|zugemacht;gezumacht;zumacht;zugemachen|zugemacht|f_tr|Habt ihr|
fest|Ich habe den Bus ___.|I missed the bus.|verpassen||untrenn|verpasst;geverpasst;vergepasst;verpassen|verpasst|f_un|habe|
fest|Wer hat dich vom Bahnhof ___?|Who picked you up from the station?|abholen||trenn|abgeholt;geabholt;abholt;abgeholen|abgeholt|f_tr|vom Bahnhof|
fest|Ich habe einen Brief ___.|I got a letter.|bekommen||untrenn|bekommen;gebekommen;begekommen;bekommt|bekommen|f_un|habe|bekommen = get, receive (“become” is werden).
fest|Der Film hat um acht ___.|The film started at eight.|anfangen||trenn|angefangen;geanfangen;anfangt;angefingen|angefangen|f_tr|um acht|
fest|Das Konzert hat mir sehr gut ___.|I really liked the concert.|gefallen||untrenn|gefallen;gegefallen;gefällt;gefallt|gefallen|f_un|mir|ge- is an inseparable prefix too: gefallen, gehören, gewinnen.
fest|Wir haben gestern lange ___.|We watched TV for a long time yesterday.|fernsehen||trenn|ferngesehen;gefernsehen;fernsehen;ferngesahen|ferngesehen|f_tr|lange|
fest|Er hat mich völlig ___.|He completely misunderstood me.|missverstehen||untrenn|missverstanden;gemissverstanden;missgeverstanden;missverstehen|missverstanden|f_un|völlig||B1
fest|Die Polizei hat den Dieb ___.|The police caught the thief.|festnehmen||trenn|festgenommen;gefestnommen;festnehmen;festgenehmt|festgenommen|f_tr|Die Polizei||B1
fest|Wer hat das Telefon ___?|Who invented the telephone?|erfinden||untrenn|erfunden;geerfunden;ergefunden;erfindet|erfunden|f_un|Wer hat||B1
satz|Der Zug ___ um acht Uhr ab.|The train leaves at eight.|abfahren||trenn|fährt;abfährt;fahrt;fährt ab|fährt|s_main|ab|The prefix ab is already at the end.|A2
satz|Weißt du, wann der Zug ___?|Do you know when the train leaves?|abfahren||trenn|abfährt;fährt ab;ab fährt;abfahrt|abfährt|s_sub|wann|
satz|Ich ___ jeden Morgen um sechs Uhr auf.|I get up at six every morning.|aufstehen||trenn|stehe;aufstehe;stehe auf;stehen|stehe|s_main|auf||A2
satz|Ich bin müde, weil ich jeden Tag um sechs ___.|I’m tired because I get up at six every day.|aufstehen||trenn|aufstehe;stehe auf;auf stehe;aufstehen|aufstehe|s_sub|weil|
satz|Wir ___ morgen früh los.|We’re setting off early tomorrow.|losfahren||trenn|fahren;losfahren;fahren los;fuhren|fahren|s_main|los||A2
satz|Gestern ___ ich zufällig einen alten Freund wieder.|Yesterday I happened to meet an old friend again.|wiedertreffen||trenn|traf;wiedertraf;treffe;getroffen|traf|s_main|wieder|Präteritum: the prefix goes to the end too.
satz|Der Film ___ um 20 Uhr an.|The film starts at 8 pm.|anfangen||trenn|fängt;anfängt;fangt;fängt an|fängt|s_main|an||A2
satz|Ich weiß nicht, ob er ___.|I don’t know if he’s coming along.|mitkommen||trenn|mitkommt;kommt mit;mit kommt;mitkommen|mitkommt|s_sub|ob|
satz|Wenn du in Berlin ___, ruf mich an!|When you arrive in Berlin, call me!|ankommen||trenn|ankommst;kommst an;an kommst;ankommen|ankommst|s_sub|Wenn|
satz|Kannst du mich vom Bahnhof ___?|Can you pick me up from the station?|abholen||trenn|abholen;holen ab;abzuholen;abgeholt|abholen|s_modal|Kannst du||A2
satz|Ich muss mein Zimmer noch ___.|I still have to tidy my room.|aufräumen||trenn|aufräumen;räumen auf;aufzuräumen;aufgeräumt|aufräumen|s_modal|muss||A2
satz|Vergiss nicht, deine Mutter ___!|Don’t forget to call your mother!|anrufen||trenn|anzurufen;zu anrufen;anrufen;anzurufe|anzurufen|s_zu|Vergiss nicht|
satz|Ich habe keine Lust, heute ___.|I don’t feel like going shopping today.|einkaufen||trenn|einzukaufen;zu einkaufen;einkaufen;einzukaufe|einzukaufen|s_zu|Lust|
satz|Wir haben vor, im Sommer ___.|We’re planning to move in the summer.|umziehen||trenn|umzuziehen;zu umziehen;umziehen;umgezogen|umzuziehen|s_zu|haben vor|
satz|Es ist schwer, ihn ___.|It’s hard to understand him.|verstehen||untrenn|zu verstehen;verzustehen;verstehen;zu verstanden|zu verstehen|s_zu|schwer|
satz|Sie hat versprochen, mich bald ___.|She promised to visit me soon.|besuchen||untrenn|zu besuchen;bezusuchen;besuchen;zu besucht|zu besuchen|s_zu|versprochen|
satz|Es ist nicht leicht, ein Geheimnis für sich ___.|It isn’t easy to keep a secret to yourself.|behalten||untrenn|zu behalten;bezuhalten;behalten;zu behaltet|zu behalten|s_zu|nicht leicht||B2
satz|Weißt du, wann die Party ___?|Do you know when the party starts?|anfangen||trenn|anfängt;fängt an;an fängt;anfangen|anfängt|s_sub|wann|
doppel|Ich habe seinen Trick sofort ___.|I saw through his trick immediately.|durchschauen · see through||untrenn|durchschaut;durchgeschaut;gedurchschaut;durchschauen|durchschaut|d_un|Trick|See through (figurative): durchSCHAUen, inseparable.
doppel|Ich habe die Unterlagen noch einmal ___.|I looked through the documents once more.|durchschauen · look through||trenn|durchgeschaut;durchschaut;gedurchschaut;durchzuschaut|durchgeschaut|d_tr|Unterlagen|Look through (literal): DURCHschauen, separable.
doppel|Ich ___ dich! Du lügst doch.|I can see right through you! You’re lying.|durchschauen · see through||untrenn|durchschaue;schaue;durchschaut;durchgeschaut|durchschaue|d_un|Du lügst|
doppel|Heute Abend ___ ich die Unterlagen durch.|Tonight I’ll look through the documents.|durchschauen · look through||trenn|schaue;durchschaue;schaut;durchschaut|schaue|d_tr|durch|The prefix durch is already at the end.
doppel|Es ist nicht leicht, ihn ___.|He isn’t easy to see through.|durchschauen · see through||untrenn|zu durchschauen;durchzuschauen;durchschauen;zu durchgeschaut|zu durchschauen|d_un|nicht leicht|
doppel|Vergiss nicht, die Rechnung noch einmal ___.|Don’t forget to look through the bill once more.|durchschauen · look through||trenn|durchzuschauen;zu durchschauen;durchschauen;durchgeschaut|durchzuschauen|d_tr|Rechnung|
doppel|Sie hat den Roman ins Deutsche ___.|She translated the novel into German.|übersetzen · translate||untrenn|übersetzt;übergesetzt;geübersetzt;übersetzen|übersetzt|d_un|ins Deutsche|
doppel|Der Fährmann hat uns ans andere Ufer ___.|The ferryman took us across to the other bank.|übersetzen · ferry across||trenn|übergesetzt;übersetzt;geübersetzt;überzusetzt|übergesetzt|d_tr|ans andere Ufer||C1
doppel|Wir haben den Stau großräumig ___.|We took a wide detour around the traffic jam.|umfahren · drive around||untrenn|umfahren;umgefahren;geumfahren;umfährt|umfahren|d_un|Stau|umFAHRen = drive around something to avoid it.
doppel|Der Lkw hat ein Verkehrsschild ___.|The lorry knocked down a road sign.|umfahren · knock over||trenn|umgefahren;umfahren;geumfahren;umgefahrt|umgefahren|d_tr|Verkehrsschild|UMfahren = knock over by driving into it.
doppel|Der Lehrer hat die Frage zweimal ___.|The teacher repeated the question twice.|wiederholen · repeat||untrenn|wiederholt;wiedergeholt;gewiederholt;wiederholen|wiederholt|d_un|zweimal|
doppel|Ich habe mir mein Fahrrad von ihm ___.|I got my bike back from him.|wiederholen · fetch back||trenn|wiedergeholt;wiederholt;gewiederholt;wiederholen|wiedergeholt|d_tr|von ihm|WIEDERholen = fetch back; zurückholen is more common.|C1
doppel|Wir haben uns den ganzen Abend gut ___.|We had a good chat all evening.|sich unterhalten · talk, have fun||untrenn|unterhalten;untergehalten;geunterhalten;unterhält|unterhalten|d_un|den ganzen Abend|
doppel|Es regnete, also haben wir uns unter einer Brücke ___.|It was raining, so we sheltered under a bridge.|sich unterstellen · take shelter||trenn|untergestellt;unterstellt;geunterstellt;unterzustellt|untergestellt|d_tr|unter einer Brücke||C1
doppel|Er hat mir Absicht ___.|He accused me of doing it on purpose.|unterstellen · insinuate||untrenn|unterstellt;untergestellt;geunterstellt;unterstellen|unterstellt|d_un|Absicht|jemandem etwas unterSTELLen = insinuate, imply.|C1
doppel|Er hat das Problem geschickt ___.|He cleverly got round the problem.|umgehen · avoid, get round||untrenn|umgangen;umgegangen;geumgangen;umgeht|umgangen|d_un|geschickt||C1
doppel|Sie ist sehr gut mit den Kindern ___.|She handled the children very well.|umgehen mit · deal with||trenn|umgegangen;umgangen;geumgangen;umgehen|umgegangen|d_tr|mit den Kindern|UMgehen mit = deal with, handle. Perfekt with sein.
doppel|Ich habe mein Konto ___.|I’ve overdrawn my account.|überziehen · overdraw||untrenn|überzogen;übergezogen;geüberzogen;überziehen|überzogen|d_un|Konto||C1
doppel|Es war kalt, also habe ich mir eine Jacke ___.|It was cold, so I put a jacket on.|überziehen · put on||trenn|übergezogen;überzogen;geüberzogen;überziehen|übergezogen|d_tr|eine Jacke||C1
doppel|Die Demonstranten haben die Absperrung ___.|The protesters broke through the barrier.|durchbrechen · break through||untrenn|durchbrochen;durchgebrochen;gedurchbrochen;durchbrecht|durchbrochen|d_un|Absperrung|
doppel|Der Ast ist unter dem Schnee ___.|The branch broke in two under the snow.|durchbrechen · break in two||trenn|durchgebrochen;durchbrochen;gedurchbrochen;durchbricht|durchgebrochen|d_tr|unter dem Schnee|DURCHbrechen = break in two; no object, Perfekt with sein.
doppel|Die Polizei hat das Haus ___.|The police surrounded the house.|umstellen · surround||untrenn|umstellt;umgestellt;geumstellt;umstellen|umstellt|d_un|Die Polizei|
doppel|Wir haben die Möbel im Wohnzimmer ___.|We rearranged the furniture in the living room.|umstellen · rearrange||trenn|umgestellt;umstellt;geumstellt;umstellen|umgestellt|d_tr|Möbel|
doppel|Sie hat das schwierige Wort mit anderen Worten ___.|She paraphrased the difficult word.|umschreiben · paraphrase||untrenn|umschrieben;umgeschrieben;geumschrieben;umschreibt|umschrieben|d_un|mit anderen Worten||C1
doppel|Ich habe meinen Aufsatz komplett ___.|I completely rewrote my essay.|umschreiben · rewrite||trenn|umgeschrieben;umschrieben;geumschrieben;umschreibt|umgeschrieben|d_tr|Aufsatz|
doppel|Er hat das Gesetz ___.|He broke the law.|übertreten · break (a rule)||untrenn|übertreten;übergetreten;geübertreten;übertrat|übertreten|d_un|Gesetz||C1
doppel|Sie ist zum Islam ___.|She converted to Islam.|übertreten · convert, change sides||trenn|übergetreten;übertreten;geübertreten;übertritt|übergetreten|d_tr|zum Islam||C2
doppel|Die Firma hat jahrelang Steuern ___.|The company evaded taxes for years.|hinterziehen · evade (tax)||untrenn|hinterzogen;hintergezogen;gehinterzogen;hinterziehen|hinterzogen|d_un|Steuern||C1
fest|Wir sind gestern spät ___.|We arrived late yesterday.|ankommen||trenn|angekommen;geankommen;ankommen;angekommt|angekommen|f_tr|sind|
fest|Hast du das Buch schon ___?|Have you given the book back yet?|zurückgeben||trenn|zurückgegeben;gezurückgegeben;zurückgeben;zurückgegebt|zurückgegeben|f_tr|schon|
fest|Ich habe meinen Schlüssel ___.|I’ve lost my key.|verlieren||untrenn|verloren;geverloren;vergeloren;verliert|verloren|f_un|habe|
fest|Die Lehrerin hat uns die Regel ___.|The teacher explained the rule to us.|erklären||untrenn|erklärt;geerklärt;ergeklärt;erklären|erklärt|f_un|hat|
fest|Wir haben am Samstag die Wohnung ___.|We tidied the flat on Saturday.|aufräumen||trenn|aufgeräumt;geaufräumt;aufräumt;aufgeräumen|aufgeräumt|f_tr|haben|
satz|Ich ___ dich heute Abend an.|I’ll call you tonight.|anrufen||trenn|rufe;anrufe;rufe an;rufen|rufe|s_main|an|
satz|Ruf mich an, sobald du zu Hause ___!|Call me as soon as you get home!|ankommen||trenn|ankommst;kommst an;an kommst;ankommen|ankommst|s_sub|sobald|
satz|Wann ___ du morgen auf?|When are you getting up tomorrow?|aufstehen||trenn|stehst;aufstehst;stehst auf;stehen|stehst|s_main|auf|
satz|Ich möchte heute Abend ___.|I’d like to go out tonight.|ausgehen||trenn|ausgehen;gehen aus;auszugehen;ausgegangen|ausgehen|s_modal|möchte|
satz|Es ist wichtig, pünktlich ___.|It’s important to arrive on time.|ankommen||trenn|anzukommen;zu ankommen;ankommen;angekommen|anzukommen|s_zu|wichtig|
satz|Ich glaube, dass der Laden um neun ___.|I think the shop opens at nine.|aufmachen||trenn|aufmacht;macht auf;auf macht;aufmachen|aufmacht|s_sub|dass|
`
});
