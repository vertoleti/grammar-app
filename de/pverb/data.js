/* Verben mit Präpositionen: which preposition a verb takes, which case follows, and what changes when the preposition changes.
   Format: see shared/lines.js. The four forms follow the four choices one by one. */
buildLine({
  id: 'de-pverb', step1: 'Which preposition and case?', step1Short: 'Preposition', scoreLabel: 'Prepositions right', autoParallel: true, labels: true,
  kinds: ['an_a', 'an_d', 'auf_a', 'ueber'],
  topics: {
    an: 'an · denken an, teilnehmen an',
    auf: 'auf · warten auf, stoßen auf',
    ueber: 'über · nachdenken über, sich ärgern über',
    akk: 'für, um, gegen, in · sich kümmern um',
    dat: 'mit, von, vor, zu, nach, aus, bei',
    bed: 'Andere Präposition, andere Bedeutung · same verb, different preposition',
    dawo: 'darüber, daran, worauf · da- and wo-words'
  },
  levels: { an: 'B1', auf: 'B1', ueber: 'B1', akk: 'B1', dat: 'A2', bed: 'B2', dawo: 'B1' },
  subs: {
    an: [['akk', 'an + Akk: denken, erinnern, glauben', 'an_a'], ['dat', 'an + Dat: teilnehmen, arbeiten, zweifeln', 'an_d']],
    auf: [['akk', 'auf + Akk: warten, stoßen, achten', 'auf_a'], ['dat', 'auf + Dat: bestehen, beruhen', 'auf_d']],
    bed: [['denken', 'denken an, nachdenken über, halten von', 'm_denken m_halten'], ['other', 'freuen, bestehen, leiden, bitten …', 'm_freuen m_bestehen m_leiden m_sprechen m_ankommen m_bitten m_bedanken']],
    dawo: [['da', 'darüber, daran, auf ihn', 'dawo_da dawo_pp dawo_dass'], ['wo', 'worüber or über wen', 'dawo_wo dawo_pq']]
  },
  opts: {
    an_a: { name: 'an + Akkusativ', use: 'verbs of the mind: denken an, sich erinnern an, glauben an, sich gewöhnen an; also sich wenden an, schreiben an (a person)' },
    an_d: { name: 'an + Dativ', use: 'taking part, working, doubting, illness: teilnehmen an, arbeiten an, zweifeln an, leiden an, sterben an, hängen an, es liegt an, interessiert sein an' },
    auf_a: { name: 'auf + Akkusativ', use: 'almost every verb with auf: warten auf, sich freuen auf, stoßen auf, achten auf, aufpassen auf, sich verlassen auf, sich konzentrieren auf, hoffen auf, verzichten auf, antworten auf, reagieren auf, es kommt auf … an, stolz auf' },
    auf_d: { name: 'auf + Dativ', use: 'only a few verbs: bestehen auf (insist on), beruhen auf and basieren auf (be based on)' },
    ueber: { name: 'über + Akkusativ', use: 'every verb with über: nachdenken über, sprechen über, sich ärgern über, sich freuen über, sich beschweren über, diskutieren über, sich informieren über, lachen über, sich wundern über, klagen über, verfügen über' },
    ueber_d: { name: 'über + Dativ', use: 'only for position, never after a verb with a fixed über: Das Bild hängt über dem Sofa' },
    unter: { name: 'unter + Dativ', use: 'leiden unter (suffer because of a situation), verstehen unter (mean by)' },
    fuer: { name: 'für + Akkusativ', use: 'sich interessieren für, sich entscheiden für, sich bedanken für, sich entschuldigen für, sorgen für, halten für, sich freuen für' },
    um: { name: 'um + Akkusativ', use: 'sich kümmern um, bitten um, sich bewerben um, es geht um, sich Sorgen machen um' },
    gegen: { name: 'gegen + Akkusativ', use: 'protestieren gegen, sich wehren gegen, verstoßen gegen' },
    in_a: { name: 'in + Akkusativ', use: 'sich verlieben in, geraten in, einwilligen in' },
    in_d: { name: 'in + Dativ', use: 'ankommen in (a place), bestehen in (lie in), sich irren in' },
    mit: { name: 'mit + Dativ', use: 'sich beschäftigen mit, anfangen mit, aufhören mit, rechnen mit, telefonieren mit, sprechen mit, sich streiten mit' },
    von: { name: 'von + Dativ', use: 'abhängen von, träumen von, sich verabschieden von, halten von, erzählen von, sich erholen von' },
    vor: { name: 'vor + Dativ', use: 'Angst haben vor, sich fürchten vor, warnen vor, schützen vor' },
    zu: { name: 'zu + Dativ', use: 'gratulieren zu, passen zu, gehören zu, einladen zu, raten zu' },
    nach: { name: 'nach + Dativ', use: 'fragen nach, suchen nach, riechen nach, sich sehnen nach' },
    aus: { name: 'aus + Dativ', use: 'bestehen aus (consist of), entstehen aus, entspringen aus' },
    bei: { name: 'bei + Dativ', use: 'the person in sich bedanken bei, sich beschweren bei, sich entschuldigen bei, sich bewerben bei' },
    da: { name: 'da- + Präposition · da-word (a thing)', use: 'refers to a thing, an idea or a whole clause: darüber, daran, darauf, damit (dar- before a vowel)' },
    pp: { name: 'Präposition + Pronomen · a person', use: 'refers to a person: an ihn, auf sie, über ihn, mit ihm' },
    wo: { name: 'wo- + Präposition · asking about a thing', use: 'asks about a thing or idea: worüber, woran, worauf, wofür (wor- before a vowel)' },
    pq: { name: 'Präposition + wen / wem · asking about a person', use: 'asks about a person: an wen, auf wen, über wen, mit wem' }
  },
  rules: {
    an_a: ['an + accusative: thinking of, remembering, believing', 'With an, the case depends on the verb, so learn it with the verb. Verbs of the mind take the accusative: denken an, sich erinnern an, glauben an, sich gewöhnen an. So do sich wenden an (turn to, contact) and schreiben an (a person).', 'Ich denke an dich. Erinnerst du dich an den Urlaub?'],
    an_d: ['an + dative: taking part, working, doubting, illness', 'teilnehmen an, arbeiten an, zweifeln an, leiden an, sterben an, hängen an (be attached to), es liegt an (it’s down to) and the adjective interessiert an take the dative. an dem = am.', 'Ich nehme am Kurs teil. Sie arbeitet an einem Roman.'],
    auf_a: ['auf + accusative', 'After a verb or adjective, auf almost always takes the accusative: warten auf, sich freuen auf, stoßen auf (come across), achten auf, aufpassen auf, sich verlassen auf, sich konzentrieren auf, hoffen auf, verzichten auf, antworten auf, reagieren auf, sich vorbereiten auf, es kommt auf … an; stolz auf, neugierig auf.', 'Ich warte auf den Bus. Ich bin auf alte Briefe gestoßen.'],
    auf_d: ['auf + dative: bestehen auf, beruhen auf', 'Only a handful of verbs take auf + dative: bestehen auf (insist on), beruhen auf and basieren auf (be based on).', 'Ich bestehe auf einer Entschuldigung. Der Film beruht auf einer wahren Geschichte.'],
    ueber_a: ['über + accusative, always', 'After a verb, über always takes the accusative: nachdenken über, sprechen über, sich ärgern über, sich freuen über, sich beschweren über, diskutieren über, sich informieren über, lachen über, sich wundern über, klagen über, berichten über, verfügen über. über + dative only describes position: über dem Sofa.', 'Ich denke über dein Angebot nach.'],
    akk_prep: ['für, um, gegen, in + accusative', 'für, um and gegen always take the accusative: sich interessieren für, sich entscheiden für, sich bedanken für, sich entschuldigen für, sorgen für; sich kümmern um, bitten um, sich bewerben um, es geht um, sich Sorgen machen um; protestieren gegen, verstoßen gegen. sich verlieben in takes in + accusative.', 'Ich kümmere mich um den Hund.'],
    dat_prep: ['mit, von, vor, zu, nach, aus, bei + dative, always', 'These prepositions always take the dative: sich beschäftigen mit, anfangen mit, rechnen mit, telefonieren mit; abhängen von, träumen von, sich verabschieden von; Angst haben vor, warnen vor; gratulieren zu, passen zu; fragen nach, suchen nach, riechen nach; bestehen aus; sich bedanken bei, sich beschweren bei (the person). von dem = vom, zu dem = zum, bei dem = beim.', 'Das hängt vom Wetter ab.'],
    m_denken: ['denken an, nachdenken über, denken über', 'denken an = have in mind, remember, not forget (Ich denke an dich. Denk an den Schlüssel!). nachdenken über = reflect on, turn over in your mind (Ich muss über dein Angebot nachdenken). denken über = have an opinion about (Was denkst du über ihn?).', 'Ich denke oft an dich. Ich muss darüber nachdenken.'],
    m_halten: ['halten von, halten für', 'halten von = think of, have an opinion of (Was hältst du davon?). halten für = consider someone or something to be (Ich halte ihn für ehrlich).', 'Was hältst du von dem Plan? Ich halte das für einen Fehler.'],
    m_freuen: ['sich freuen auf, über, für', 'auf = looking forward to something still to come; über = glad about something that is here or has happened; für = happy for someone.', 'Ich freue mich auf den Urlaub. Ich freue mich über das Geschenk. Ich freue mich für dich.'],
    m_bestehen: ['bestehen aus, auf, in', 'bestehen aus + dative = consist of; bestehen auf + dative = insist on; bestehen in + dative = lie in, consist in (abstract).', 'Das Team besteht aus fünf Leuten. Ich bestehe auf einer Antwort.'],
    m_leiden: ['leiden an, unter', 'leiden an + dative = have an illness; leiden unter + dative = suffer because of a situation or a person.', 'Er leidet an Asthma. Wir leiden unter der Hitze.'],
    m_sprechen: ['sprechen mit, über', 'sprechen mit = talk to someone; sprechen über = talk about something. Both together: Ich spreche mit dem Chef über das Problem.', 'Hast du schon mit ihr gesprochen?'],
    m_ankommen: ['ankommen in, es kommt auf … an', 'ankommen in + dative = arrive in a place; es kommt auf + accusative an = it depends on.', 'Wir kommen um acht in Rom an. Es kommt auf das Wetter an.'],
    m_bitten: ['bitten um, fragen nach', 'bitten um = ask for something you want to get; fragen nach = ask about something you want to know.', 'Er bittet um Hilfe. Sie fragt nach dem Weg.'],
    m_bedanken: ['sich bedanken bei (person), für (thing)', 'bei the person, für the thing: Ich bedanke mich bei Ihnen für die Hilfe. The same pattern: sich entschuldigen bei … für, sich beschweren bei … über.', 'Ich bedanke mich bei dir für das Geschenk.'],
    dawo_da: ['A thing: da- + preposition', 'A thing or an idea after a verb with a fixed preposition is replaced by da(r) + preposition, never by the preposition + es: darüber nachdenken, daran denken, darauf stoßen.', 'Dein Angebot? Ich denke darüber nach.'],
    dawo_pp: ['A person: preposition + pronoun', 'A person keeps the preposition and a personal pronoun in the right case: an ihn, auf sie, über ihn, mit ihm.', 'Mein Vater? Ich denke oft an ihn.'],
    dawo_wo: ['Asking about a thing: wo- + preposition', 'Questions about a thing use wo(r) + preposition: Worüber denkst du nach? Woran denkst du?', 'Worauf wartest du?'],
    dawo_pq: ['Asking about a person: preposition + wen / wem', 'Questions about a person use the preposition with wen (accusative) or wem (dative): An wen denkst du? Mit wem sprichst du?', 'Über wen hast du dich geärgert?'],
    dawo_dass: ['A da-word pointing ahead to a clause', 'The da-word can stand in the main clause and point forward to a dass-clause, a question clause or a zu-infinitive: Ich denke darüber nach, ob … Ich freue mich darauf, dich zu sehen.', 'Hast du schon darüber nachgedacht, was du machen willst?']
  },
  fnote: q => `${q.hint ? q.hint + ' → ' : ''}${q.forms[q.a2]}.`,
  data: `
an|Ich denke oft ___.|I often think of my childhood.|meine Kindheit|an_a;an_d;ueber;auf_a|an_a|an meine Kindheit;an meiner Kindheit;über meine Kindheit;auf meine Kindheit||an_a|denke|denken an = have in mind. To reflect on it: über meine Kindheit nachdenken.
an|Erinnerst du dich noch ___?|Do you still remember our first holiday?|unser erster Urlaub|an_a;an_d;von;ueber|an_a|an unseren ersten Urlaub;an unserem ersten Urlaub;von unserem ersten Urlaub;über unseren ersten Urlaub||an_a|Erinnerst du dich|
an|Ich glaube ___.|I believe in you.|du|an_a;an_d;auf_a;fuer|an_a|an dich;an dir;auf dich;für dich||an_a|glaube|
an|Wir haben uns schnell ___ gewöhnt.|We quickly got used to the new flat.|die neue Wohnung|an_a;an_d;auf_a;mit|an_a|an die neue Wohnung;an der neuen Wohnung;auf die neue Wohnung;mit der neuen Wohnung||an_a|gewöhnt|
an|Bitte wenden Sie sich ___.|Please contact reception.|die Rezeption|an_a;an_d;zu;bei|an_a|an die Rezeption;an der Rezeption;zur Rezeption;bei der Rezeption||an_a|wenden Sie sich|sich wenden an + accusative = turn to, contact.
an|Denk bitte ___!|Please don’t forget the keys!|die Schlüssel (Plural)|an_a;an_d;ueber;von|an_a|an die Schlüssel;an den Schlüsseln;über die Schlüssel;von den Schlüsseln||an_a|Denk|denken an also means “remember, not forget”.|A2
an|Ich habe einen Brief ___ geschrieben.|I wrote a letter to the mayor.|der Bürgermeister|an_a;an_d;zu;fuer|an_a|an den Bürgermeister;an dem Bürgermeister;zum Bürgermeister;für den Bürgermeister||an_a|geschrieben|
an|Nimmst du morgen ___ teil?|Are you taking part in the meeting tomorrow?|die Sitzung|an_a;an_d;bei;in_a|an_d|an die Sitzung;an der Sitzung;bei der Sitzung;in die Sitzung||an_d|teil|
an|Sie arbeitet seit Monaten ___.|She has been working on her dissertation for months.|ihre Doktorarbeit|an_a;an_d;auf_a;mit|an_d|an ihre Doktorarbeit;an ihrer Doktorarbeit;auf ihre Doktorarbeit;mit ihrer Doktorarbeit||an_d|arbeitet|
an|Ich zweifle nicht ___.|I don’t doubt your honesty.|deine Ehrlichkeit|an_a;an_d;ueber;von|an_d|an deine Ehrlichkeit;an deiner Ehrlichkeit;über deine Ehrlichkeit;von deiner Ehrlichkeit||an_d|zweifle||B2
an|Er leidet ___.|He suffers from a rare illness.|eine seltene Krankheit|an_a;an_d;mit;von|an_d|an eine seltene Krankheit;an einer seltenen Krankheit;mit einer seltenen Krankheit;von einer seltenen Krankheit||an_d|leidet|leiden an = have an illness; leiden unter = suffer because of a situation.|B2
an|Jedes Jahr sterben viele Menschen ___.|Every year many people die of flu.|die Grippe|an_a;an_d;von;aus|an_d|an die Grippe;an der Grippe;von der Grippe;aus der Grippe||an_d|sterben|
an|Er hängt sehr ___.|He is very attached to his old car.|sein altes Auto|an_a;an_d;auf_d;mit|an_d|an sein altes Auto;an seinem alten Auto;auf seinem alten Auto;mit seinem alten Auto||an_d|hängt||B2
an|Es liegt nicht ___, dass wir zu spät sind.|It’s not down to me that we’re late.|ich|an_a;an_d;bei;von|an_d|an mich;an mir;bei mir;von mir||an_d|Es liegt|es liegt an + dative = it’s because of, it’s down to.|B2
an|Die Firma ist sehr ___ interessiert.|The company is very interested in working together.|eine Zusammenarbeit|an_a;an_d;fuer;auf_a|an_d|an eine Zusammenarbeit;an einer Zusammenarbeit;für eine Zusammenarbeit;auf eine Zusammenarbeit||an_d|interessiert|interessiert sein an + dative, but sich interessieren für + accusative.|B2
auf|Ich warte schon seit einer Stunde ___.|I’ve been waiting for the bus for an hour.|der Bus|auf_a;auf_d;fuer;an_a|auf_a|auf den Bus;auf dem Bus;für den Bus;an den Bus||auf_a|warte||A2
auf|Beim Aufräumen bin ich ___ gestoßen.|While tidying up I came across some old letters.|alte Briefe|auf_a;auf_d;an_a;ueber|auf_a|auf alte Briefe;auf alten Briefen;an alte Briefe;über alte Briefe||auf_a|gestoßen|auf etwas stoßen = come across, find by chance. Perfekt with sein.|B2
auf|Das Projekt ist ___ gestoßen.|The project met with great resistance.|großer Widerstand|auf_a;auf_d;gegen;an_d|auf_a|auf großen Widerstand;auf großem Widerstand;gegen großen Widerstand;an großem Widerstand||auf_a|gestoßen|auf Widerstand / Kritik / Interesse stoßen = meet with resistance / criticism / interest.|C1
auf|Ich freue mich schon ___.|I’m already looking forward to the weekend.|das Wochenende|auf_a;auf_d;ueber;fuer|auf_a|auf das Wochenende;auf dem Wochenende;über das Wochenende;für das Wochenende||auf_a|freue mich|Looking forward (still to come): auf. Glad about (here now): über.|A2
auf|Achte bitte ___!|Please watch out for the cars!|die Autos|auf_a;auf_d;vor;fuer|auf_a|auf die Autos;auf den Autos;vor den Autos;für die Autos||auf_a|Achte|
auf|Kannst du heute Abend ___ aufpassen?|Can you look after the children tonight?|die Kinder|auf_a;auf_d;fuer;mit|auf_a|auf die Kinder;auf den Kindern;für die Kinder;mit den Kindern||auf_a|aufpassen|
auf|Du kannst dich ___ verlassen.|You can rely on me.|ich|auf_a;auf_d;an_a;zu|auf_a|auf mich;auf mir;an mich;zu mir||auf_a|verlassen|
auf|Ich kann mich heute nicht ___ konzentrieren.|I can’t concentrate on my work today.|die Arbeit|auf_a;auf_d;an_a;in_a|auf_a|auf die Arbeit;auf der Arbeit;an die Arbeit;in die Arbeit||auf_a|konzentrieren|auf der Arbeit means “at work”, a place.
auf|Wir hoffen ___.|We’re hoping for good weather.|gutes Wetter|auf_a;auf_d;fuer;nach|auf_a|auf gutes Wetter;auf gutem Wetter;für gutes Wetter;nach gutem Wetter||auf_a|hoffen|
auf|Er hat ___ verzichtet.|He waived his fee.|sein Honorar|auf_a;auf_d;von;ueber|auf_a|auf sein Honorar;auf seinem Honorar;von seinem Honorar;über sein Honorar||auf_a|verzichtet||B2
auf|Sie hat noch nicht ___ geantwortet.|She hasn’t replied to my email yet.|meine E-Mail|auf_a;auf_d;an_a;zu|auf_a|auf meine E-Mail;auf meiner E-Mail;an meine E-Mail;zu meiner E-Mail||auf_a|geantwortet|antworten auf + accusative (a question, a letter); jemandem antworten (a person, dative).
auf|Wie hat er ___ reagiert?|How did he react to the news?|die Nachricht|auf_a;auf_d;an_a;ueber|auf_a|auf die Nachricht;auf der Nachricht;an die Nachricht;über die Nachricht||auf_a|reagiert|
auf|Ich bereite mich gerade ___ vor.|I’m preparing for the exam at the moment.|die Prüfung|auf_a;auf_d;an_a;zu|auf_a|auf die Prüfung;auf der Prüfung;an die Prüfung;zur Prüfung||auf_a|bereite mich|
auf|Ich bin sehr stolz ___.|I’m very proud of my daughter.|meine Tochter|auf_a;auf_d;von;ueber|auf_a|auf meine Tochter;auf meiner Tochter;von meiner Tochter;über meine Tochter||auf_a|stolz|Adjectives have fixed prepositions too: stolz auf, neugierig auf, böse auf.
auf|Es kommt ___ an.|It depends on the weather.|das Wetter|auf_a;auf_d;von;an_d|auf_a|auf das Wetter;auf dem Wetter;vom Wetter;am Wetter||auf_a|Es kommt|es kommt auf … an = it depends on (abhängen von means the same).|B2
auf|Ich bestehe ___.|I insist on an apology.|eine Entschuldigung|auf_d;an_d;aus;in_a|auf_d|auf einer Entschuldigung;an einer Entschuldigung;aus einer Entschuldigung;in eine Entschuldigung||auf_d|bestehe|bestehen auf = insist on, normally with the dative. bestehen aus = consist of.|C1
auf|Die Geschichte beruht ___.|The story is based on true events.|wahre Begebenheiten|auf_a;auf_d;von;aus|auf_d|auf wahre Begebenheiten;auf wahren Begebenheiten;von wahren Begebenheiten;aus wahren Begebenheiten||auf_d|beruht||C1
ueber|Ich muss erst ___ nachdenken.|I need to think about your offer first.|dein Angebot|ueber;ueber_d;an_a;von|ueber|über dein Angebot;über deinem Angebot;an dein Angebot;von deinem Angebot||ueber_a|nachdenken|nachdenken über = reflect on. denken an = have in mind.
ueber|Wir haben lange ___ gesprochen.|We talked about the problem for a long time.|das Problem|ueber;ueber_d;mit;auf_a|ueber|über das Problem;über dem Problem;mit dem Problem;auf das Problem||ueber_a|gesprochen||A2
ueber|Ich ärgere mich ___.|I’m annoyed about the delay.|die Verspätung|ueber;ueber_d;auf_a;von|ueber|über die Verspätung;über der Verspätung;auf die Verspätung;von der Verspätung||ueber_a|ärgere mich|
ueber|Ich habe mich sehr ___ geärgert.|I was really annoyed with my colleague.|mein Kollege|ueber;ueber_d;auf_a;mit|ueber|über meinen Kollegen;über meinem Kollegen;auf meinen Kollegen;mit meinem Kollegen||ueber_a|geärgert|Kollege is an n-noun: den Kollegen.
ueber|Sie hat sich sehr ___ gefreut.|She was really pleased with the flowers.|die Blumen|ueber;ueber_d;auf_a;fuer|ueber|über die Blumen;über den Blumen;auf die Blumen;für die Blumen||ueber_a|gefreut|The flowers are already here: über. Something still to come: auf.
ueber|Die Nachbarn haben sich ___ beschwert.|The neighbours complained about the loud music.|die laute Musik|ueber;ueber_d;bei;gegen|ueber|über die laute Musik;über der lauten Musik;bei der lauten Musik;gegen die laute Musik||ueber_a|beschwert|sich beschweren bei (the person) über (the thing).
ueber|Im Kurs diskutieren wir ___.|In the course we discuss current topics.|aktuelle Themen|ueber;ueber_d;von;um|ueber|über aktuelle Themen;über aktuellen Themen;von aktuellen Themen;um aktuelle Themen||ueber_a|diskutieren|
ueber|Ich habe mich im Internet ___ informiert.|I found out about the hotel online.|das Hotel|ueber;ueber_d;von;nach|ueber|über das Hotel;über dem Hotel;von dem Hotel;nach dem Hotel||ueber_a|informiert|
ueber|Alle haben ___ gelacht.|Everyone laughed at his joke.|sein Witz|ueber;ueber_d;auf_a;von|ueber|über seinen Witz;über seinem Witz;auf seinen Witz;von seinem Witz||ueber_a|gelacht|
ueber|Ich wundere mich ___.|I’m surprised at his behaviour.|sein Verhalten|ueber;ueber_d;von;an_d|ueber|über sein Verhalten;über seinem Verhalten;von seinem Verhalten;an seinem Verhalten||ueber_a|wundere mich||B2
ueber|Die Zeitung berichtet ausführlich ___.|The newspaper reports on the election in detail.|die Wahl|ueber;ueber_d;um;auf_a|ueber|über die Wahl;über der Wahl;um die Wahl;auf die Wahl||ueber_a|berichtet|
ueber|Viele Patienten klagen ___.|Many patients complain about the long waiting times.|die langen Wartezeiten|ueber;ueber_d;von;auf_a|ueber|über die langen Wartezeiten;über den langen Wartezeiten;von den langen Wartezeiten;auf die langen Wartezeiten||ueber_a|klagen||B2
ueber|Die Firma verfügt ___.|The company has a large budget at its disposal.|ein großes Budget|ueber;ueber_d;mit;von|ueber|über ein großes Budget;über einem großen Budget;mit einem großen Budget;von einem großen Budget||ueber_a|verfügt|verfügen über + accusative = have at one’s disposal (formal).|C1
akk|Ich interessiere mich sehr ___.|I’m very interested in modern art.|moderne Kunst|fuer;an_a;an_d;ueber|fuer|für moderne Kunst;an moderne Kunst;an moderner Kunst;über moderne Kunst||akk_prep|interessiere mich|sich interessieren für + accusative, but interessiert sein an + dative.|A2
akk|Wir haben uns ___ entschieden.|We decided on the bigger flat.|die größere Wohnung|fuer;an_a;um;zu|fuer|für die größere Wohnung;an die größere Wohnung;um die größere Wohnung;zu der größeren Wohnung||akk_prep|entschieden|
akk|Vielen Dank ___!|Thank you very much for your help!|Ihre Hilfe|fuer;um;an_a;bei|fuer|für Ihre Hilfe;um Ihre Hilfe;an Ihre Hilfe;bei Ihrer Hilfe||akk_prep|Dank||A2
akk|Ich möchte mich ___ entschuldigen.|I’d like to apologise for the mistake.|der Fehler|fuer;um;ueber;von|fuer|für den Fehler;um den Fehler;über den Fehler;von dem Fehler||akk_prep|entschuldigen|
akk|Wer sorgt ___?|Who’s taking care of the drinks?|die Getränke|fuer;um;an_a;mit|fuer|für die Getränke;um die Getränke;an die Getränke;mit den Getränken||akk_prep|sorgt|sorgen für = take care of, provide. sich sorgen um = worry about.
akk|Kannst du dich ___ kümmern?|Can you take care of the dog?|der Hund|um;fuer;auf_a;mit|um|um den Hund;für den Hund;auf den Hund;mit dem Hund||akk_prep|kümmern|
akk|Darf ich Sie ___ bitten?|May I ask you a favour?|ein Gefallen|um;fuer;nach;von|um|um einen Gefallen;für einen Gefallen;nach einem Gefallen;von einem Gefallen||akk_prep|bitten|bitten um = ask for (something you want). fragen nach = ask about.
akk|Sie hat sich ___ beworben.|She applied for a job in Hamburg.|eine Stelle in Hamburg|um;an_a;zu;mit|um|um eine Stelle in Hamburg;an eine Stelle in Hamburg;zu einer Stelle in Hamburg;mit einer Stelle in Hamburg||akk_prep|beworben|In job adverts you also see sich auf eine Stelle bewerben; um is the classic form. The company: sich bei einer Firma bewerben.|B2
akk|In dem Film geht es ___.|The film is about a family in Berlin.|eine Familie in Berlin|um;ueber;von;fuer|um|um eine Familie in Berlin;über eine Familie in Berlin;von einer Familie in Berlin;für eine Familie in Berlin||akk_prep|geht es|es geht um is fixed. Without es: Der Film handelt von …, ein Film über …
akk|Die Eltern machen sich Sorgen ___.|The parents are worried about their son.|ihr Sohn|um;an_a;fuer;von|um|um ihren Sohn;an ihren Sohn;für ihren Sohn;von ihrem Sohn||akk_prep|Sorgen|
akk|Viele Menschen protestieren ___.|Many people are protesting against the new law.|das neue Gesetz|gegen;an_a;auf_a;um|gegen|gegen das neue Gesetz;an das neue Gesetz;auf das neue Gesetz;um das neue Gesetz||akk_prep|protestieren|
akk|Das verstößt ___.|That breaks the rules.|die Regeln|gegen;an_a;auf_a;um|gegen|gegen die Regeln;an die Regeln;auf die Regeln;um die Regeln||akk_prep|verstößt|verstoßen gegen = break, violate. Keeping to them: sich an die Regeln halten.|C1
akk|Ich habe mich sofort ___ verliebt.|I fell in love with the city straight away.|die Stadt|in_a;in_d;mit;an_a|in_a|in die Stadt;in der Stadt;mit der Stadt;an die Stadt||akk_prep|verliebt|sich verlieben in + accusative. Not *mit*, as in English “in love with”.
dat|Das hängt ___ ab.|That depends on the price.|der Preis|von;an_d;auf_a;mit|von|vom Preis;am Preis;auf den Preis;mit dem Preis||dat_prep|ab|
dat|Sie träumt ___.|She dreams of a trip round the world.|eine Weltreise|von;ueber;an_a;nach|von|von einer Weltreise;über eine Weltreise;an eine Weltreise;nach einer Weltreise||dat_prep|träumt|
dat|Hast du dich schon ___ verabschiedet?|Have you said goodbye to your guests yet?|deine Gäste|von;mit;bei;zu|von|von deinen Gästen;mit deinen Gästen;bei deinen Gästen;zu deinen Gästen||dat_prep|verabschiedet|
dat|Mein Sohn hat Angst ___.|My son is afraid of spiders.|Spinnen|vor;von;an_d;fuer|vor|vor Spinnen;von Spinnen;an Spinnen;für Spinnen||dat_prep|Angst|Angst haben vor + dative, not *von* as in “afraid of”.|A2
dat|Die Polizei warnt ___.|The police are warning of black ice.|Glatteis|vor;von;gegen;ueber|vor|vor Glatteis;von Glatteis;gegen Glatteis;über Glatteis||dat_prep|warnt|
dat|Darf ich dir ___ gratulieren?|May I congratulate you on your birthday?|dein Geburtstag|zu;fuer;ueber;bei|zu|zu deinem Geburtstag;für deinen Geburtstag;über deinen Geburtstag;bei deinem Geburtstag||dat_prep|gratulieren|
dat|Die Schuhe passen gut ___.|The shoes go well with the dress.|das Kleid|zu;mit;fuer;an_d|zu|zum Kleid;mit dem Kleid;für das Kleid;am Kleid||dat_prep|passen|
dat|Der Tourist fragt ___.|The tourist asks the way to the station.|der Weg zum Bahnhof|nach;um;fuer;von|nach|nach dem Weg zum Bahnhof;um den Weg zum Bahnhof;für den Weg zum Bahnhof;von dem Weg zum Bahnhof||dat_prep|fragt||A2
dat|Ich suche schon lange ___.|I’ve been looking for a new flat for a long time.|eine neue Wohnung|nach;fuer;um;auf_a|nach|nach einer neuen Wohnung;für eine neue Wohnung;um eine neue Wohnung;auf eine neue Wohnung||dat_prep|suche|suchen nach, or simply suchen + accusative: Ich suche eine Wohnung.
dat|Hier riecht es ___.|It smells of fresh bread here.|frisches Brot|nach;von;an_d;aus|nach|nach frischem Brot;von frischem Brot;an frischem Brot;aus frischem Brot||dat_prep|riecht|
dat|Der Kurs besteht ___.|The course consists of ten lessons.|zehn Lektionen|aus;von;auf_d;in_d|aus|aus zehn Lektionen;von zehn Lektionen;auf zehn Lektionen;in zehn Lektionen||dat_prep|besteht|
dat|Ich beschäftige mich gerade ___.|I’m looking into German history at the moment.|die deutsche Geschichte|mit;an_d;ueber;von|mit|mit der deutschen Geschichte;an der deutschen Geschichte;über die deutsche Geschichte;von der deutschen Geschichte||dat_prep|beschäftige mich||B2
dat|Wann fangen wir ___ an?|When are we starting the project?|das Projekt|mit;an_d;bei;zu|mit|mit dem Projekt;am Projekt;beim Projekt;zum Projekt||dat_prep|an|
dat|Wir rechnen ___.|We’re expecting about fifty guests.|etwa fünfzig Gäste|mit;auf_a;an_a;fuer|mit|mit etwa fünfzig Gästen;auf etwa fünfzig Gäste;an etwa fünfzig Gäste;für etwa fünfzig Gäste||dat_prep|rechnen|rechnen mit = expect, count on.|B2
dat|Ich habe mich ___ bedankt.|I thanked my neighbour.|meine Nachbarin|bei;fuer;an_a;zu|bei|bei meiner Nachbarin;für meine Nachbarin;an meine Nachbarin;zu meiner Nachbarin||dat_prep|bedankt|sich bedanken bei (the person) für (the thing).
dat|Sie hat sich ___ über den Lärm beschwert.|She complained to the landlord about the noise.|der Vermieter|bei;an_a;zu;mit|bei|beim Vermieter;an den Vermieter;zum Vermieter;mit dem Vermieter||dat_prep|beschwert|
dat|Ich telefoniere gerade ___.|I’m on the phone to my mother.|meine Mutter|mit;an_a;zu;bei|mit|mit meiner Mutter;an meine Mutter;zu meiner Mutter;bei meiner Mutter||dat_prep|telefoniere|
bed|Ich denke jeden Tag ___.|I think of you every day.|du|an_a;ueber;nach;von|an_a|an dich;über dich;nach dir;von dir||m_denken|denke|
bed|Er hat lange ___ nachgedacht.|He thought about the question for a long time.|die Frage|ueber;an_a;auf_a;von|ueber|über die Frage;an die Frage;auf die Frage;von der Frage||m_denken|nachgedacht|
bed|Was denkst du ___?|What do you think of the new boss?|der neue Chef|ueber;an_a;auf_a;nach|ueber|über den neuen Chef;an den neuen Chef;auf den neuen Chef;nach dem neuen Chef||m_denken|denkst|An opinion: denken über (or halten von: Was hältst du von ihm?).
bed|Was hältst du ___?|What do you think of my idea?|meine Idee|von;fuer;ueber;an_a|von|von meiner Idee;für meine Idee;über meine Idee;an meine Idee||m_halten|hältst|
bed|Ich halte ihn ___.|I consider him a genius.|ein Genie|fuer;von;zu;an_a|fuer|für ein Genie;von einem Genie;zu einem Genie;an ein Genie||m_halten|halte|
bed|Die Kinder freuen sich schon ___.|The children are already looking forward to Christmas.|Weihnachten|auf_a;ueber;von;fuer|auf_a|auf Weihnachten;über Weihnachten;von Weihnachten;für Weihnachten||m_freuen|freuen sich schon|
bed|Wir haben uns sehr ___ gefreut.|We were really pleased about your visit.|dein Besuch|ueber;auf_a;an_a;fuer|ueber|über deinen Besuch;auf deinen Besuch;an deinen Besuch;für deinen Besuch||m_freuen|gefreut|The visit has happened: über. Before it: Wir haben uns auf deinen Besuch gefreut (we were looking forward to it).
bed|Du hast die Stelle? Ich freue mich so ___!|You got the job? I’m so happy for you!|du|fuer;ueber;auf_a;an_a|fuer|für dich;über dich;auf dich;an dich||m_freuen|Ich freue mich so|
bed|Das Team besteht ___.|The team consists of five people.|fünf Personen|aus;auf_d;in_d;von|aus|aus fünf Personen;auf fünf Personen;in fünf Personen;von fünf Personen||m_bestehen|besteht|
bed|Sie besteht ___.|She insists on a written contract.|ein schriftlicher Vertrag|auf_d;aus;in_d;an_d|auf_d|auf einem schriftlichen Vertrag;aus einem schriftlichen Vertrag;in einem schriftlichen Vertrag;an einem schriftlichen Vertrag||m_bestehen|besteht|
bed|Die Schwierigkeit besteht ___.|The difficulty lies in the financing.|die Finanzierung|in_d;aus;auf_d;an_d|in_d|in der Finanzierung;aus der Finanzierung;auf der Finanzierung;an der Finanzierung||m_bestehen|Schwierigkeit|bestehen in = lie in, consist in (abstract).|C1
bed|Im Sommer leiden viele Menschen ___.|In summer many people suffer from the heat.|die Hitze|unter;an_d;von;mit|unter|unter der Hitze;an der Hitze;von der Hitze;mit der Hitze||m_leiden|leiden|A situation: unter. An illness: an.
bed|Hast du schon ___ gesprochen?|Have you spoken to your boss yet?|dein Chef|mit;ueber;von;zu|mit|mit deinem Chef;über deinen Chef;von deinem Chef;zu deinem Chef||m_sprechen|gesprochen|
bed|Wir sind gestern Abend ___ angekommen.|We arrived in Rome last night.|Rom|in_d;auf_a;an_d;nach|in_d|in Rom;auf Rom;an Rom;nach Rom||m_ankommen|angekommen|ankommen in + dative; fahren nach Rom is the journey there.
bed|Er hat mich ___ gebeten.|He asked me for help.|Hilfe|um;nach;fuer;von|um|um Hilfe;nach Hilfe;für Hilfe;von Hilfe||m_bitten|gebeten|
bed|Sie hat ___ gefragt.|She asked about your health.|deine Gesundheit|nach;um;ueber;von|nach|nach deiner Gesundheit;um deine Gesundheit;über deine Gesundheit;von deiner Gesundheit||m_bitten|gefragt|
bed|Ich möchte mich ___ bedanken.|I’d like to thank all of you.|ihr alle|bei;fuer;an_a;mit|bei|bei euch allen;für euch alle;an euch alle;mit euch allen||m_bedanken|bedanken|
dawo|Dein Angebot? Ich muss noch ___ nachdenken.|Your offer? I still need to think about it.|über + dein Angebot|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_da|Dein Angebot|A thing: darüber, never *über es*.
dawo|Hast du schon ___ nachgedacht, was du nach dem Studium machen willst?|Have you thought about what you want to do after university?|über + the question|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_dass|nachgedacht|darüber points ahead to the question clause.
dawo|Mein Vater? Ich denke oft ___.|My father? I often think of him.|an + mein Vater|da;pp;wo;pq|pp|daran;an ihn;woran;an wen||dawo_pp|Mein Vater|
dawo|___ denkst du gerade? – An den Urlaub.|What are you thinking about? – The holiday.|an + what|da;pp;wo;pq|wo|Daran;An es;Woran;An wen||dawo_wo|An den Urlaub|
dawo|Alte Fotos? Ja, beim Aufräumen bin ich ___ gestoßen.|Old photos? Yes, I came across them while tidying up.|auf + alte Fotos|da;pp;wo;pq|da|darauf;auf sie;worauf;auf wen||dawo_da|Alte Fotos|da-words also stand for things in the plural.
dawo|___ hast du dich so geärgert? – Über den Lärm.|What made you so annoyed? – The noise.|über + what|da;pp;wo;pq|wo|Darüber;Über es;Worüber;Über wen||dawo_wo|Über den Lärm|
dawo|___ hast du dich so geärgert? – Über meinen Chef.|Who made you so annoyed? – My boss.|über + who|da;pp;wo;pq|pq|Darüber;Über ihn;Worüber;Über wen||dawo_pq|Über meinen Chef|
dawo|Ich freue mich ___, dich bald wiederzusehen.|I’m looking forward to seeing you again soon.|auf + the zu-clause|da;pp;wo;pq|da|darauf;auf es;worauf;auf wen||dawo_dass|freue mich|
dawo|Es kommt ___ an, wie viel Zeit wir haben.|It depends on how much time we have.|auf + the question|da;pp;wo;pq|da|darauf;auf es;worauf;auf wen||dawo_dass|Es kommt||B2
dawo|Die Kinder? Kannst du heute ___ aufpassen?|The kids? Can you look after them today?|auf + die Kinder|da;pp;wo;pq|pp|darauf;auf sie;worauf;auf wen||dawo_pp|Die Kinder|
dawo|___ hast du so lange gewartet? – Auf meine Schwester.|Who did you wait so long for? – My sister.|auf + who|da;pp;wo;pq|pq|Darauf;Auf sie;Worauf;Auf wen||dawo_pq|Auf meine Schwester|
dawo|Ich habe nicht ___ gerechnet, dass so viele Leute kommen.|I didn’t expect so many people to come.|mit + the dass-clause|da;pp;wo;pq|da|damit;mit es;womit;mit wem||dawo_dass|gerechnet||B2
dawo|___ interessierst du dich eigentlich? – Für alte Musik.|So what are you interested in? – Early music.|für + what|da;pp;wo;pq|wo|Dafür;Für es;Wofür;Für wen||dawo_wo|Für alte Musik|
dawo|Das Problem? Wir haben gestern lange ___ gesprochen.|The problem? We talked about it for a long time yesterday.|über + das Problem|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_da|Das Problem|
dawo|Denk bitte ___, den Herd auszumachen!|Please remember to turn off the cooker!|an + the zu-clause|da;pp;wo;pq|da|daran;an es;woran;an wen||dawo_dass|Denk bitte|
an|Ich nehme morgen ___ teil.|I’m taking part in the course tomorrow.|der Kurs|an_a;an_d;auf_a;bei|an_d|an den Kurs;am Kurs;auf den Kurs;beim Kurs||an_d|teil|teilnehmen an + dative: am (= an dem) Kurs.
an|Ich kann mich nicht ___ erinnern.|I can’t remember his name.|sein Name|an_a;an_d;von;ueber|an_a|an seinen Namen;an seinem Namen;von seinem Namen;über seinen Namen||an_a|erinnern|Name is an n-noun: seinen Namen.
an|Wir arbeiten gerade ___.|We’re currently working on a new project.|ein neues Projekt|an_a;an_d;mit;ueber|an_d|an ein neues Projekt;an einem neuen Projekt;mit einem neuen Projekt;über ein neues Projekt||an_d|arbeiten|
an|Hast du ___ gedacht?|Did you remember the milk?|die Milch|an_a;an_d;auf_a;ueber|an_a|an die Milch;an der Milch;auf die Milch;über die Milch||an_a|gedacht|denken an = not forget, have in mind.|A2
an|Sie ist ___ erkrankt.|She has fallen ill with the flu.|die Grippe|an_a;an_d;mit;von|an_d|an die Grippe;an der Grippe;mit der Grippe;von der Grippe||an_d|erkrankt|Illnesses: an + dative (erkranken an, leiden an, sterben an).|B2
an|Glaubst du ___?|Do you believe in ghosts?|Geister|an_a;an_d;auf_a;in_a|an_a|an Geister;an Geistern;auf Geister;in Geister||an_a|Glaubst|glauben an + accusative, not in.
an|Mit seinen Fragen hat er sich ___ gewandt.|He took his questions to his teacher.|seine Lehrerin|an_a;an_d;zu;bei|an_a|an seine Lehrerin;an seiner Lehrerin;zu seiner Lehrerin;bei seiner Lehrerin||an_a|gewandt|sich wenden an + accusative = turn to someone for help.|B2
an|Ich habe ___ gezweifelt.|I doubted his story.|seine Geschichte|an_a;an_d;ueber;von|an_d|an seine Geschichte;an seiner Geschichte;über seine Geschichte;von seiner Geschichte||an_d|gezweifelt||B2
an|Erinnere mich bitte ___!|Please remind me about the appointment!|der Termin|an_a;an_d;auf_a;von|an_a|an den Termin;an dem Termin;auf den Termin;von dem Termin||an_a|Erinnere mich|
auf|Wir warten noch ___.|We’re still waiting for the answer.|die Antwort|auf_a;auf_d;fuer;an_a|auf_a|auf die Antwort;auf der Antwort;für die Antwort;an die Antwort||auf_a|warten||A2
auf|Ich freue mich schon ___.|I’m already looking forward to the holidays.|die Ferien|auf_a;auf_d;fuer;an_a|auf_a|auf die Ferien;auf den Ferien;für die Ferien;an die Ferien||auf_a|freue mich|sich freuen auf = look forward to something still to come.|A2
auf|Pass gut ___ auf!|Look after your little brother!|dein kleiner Bruder|auf_a;auf_d;fuer;an_a|auf_a|auf deinen kleinen Bruder;auf deinem kleinen Bruder;für deinen kleinen Bruder;an deinen kleinen Bruder||auf_a|Pass|
auf|Sie hat sich ___ spezialisiert.|She has specialised in paediatrics.|die Kinderheilkunde|auf_a;auf_d;in_a;in_d|auf_a|auf die Kinderheilkunde;auf der Kinderheilkunde;in die Kinderheilkunde;in der Kinderheilkunde||auf_a|spezialisiert|sich spezialisieren auf + accusative, not in.|B2
auf|Ich verlasse mich ___.|I’m relying on your help.|deine Hilfe|auf_a;auf_d;an_a;mit|auf_a|auf deine Hilfe;auf deiner Hilfe;an deine Hilfe;mit deiner Hilfe||auf_a|verlasse mich|
auf|Er ist neidisch ___.|He is jealous of his brother.|sein Bruder|auf_a;auf_d;von;ueber|auf_a|auf seinen Bruder;auf seinem Bruder;von seinem Bruder;über seinen Bruder||auf_a|neidisch|
auf|Die Firma beharrt ___.|The company insists on payment.|die Zahlung|auf_a;auf_d;an_d;ueber|auf_d|auf die Zahlung;auf der Zahlung;an der Zahlung;über die Zahlung||auf_d|beharrt|beharren auf + dative, like bestehen auf.|C1
ueber|Wir haben ___ gestritten.|We argued about money.|das Geld|ueber;ueber_d;von;mit|ueber|über das Geld;über dem Geld;von dem Geld;mit dem Geld||ueber_a|gestritten|
ueber|Er beschwert sich ständig ___.|He keeps complaining about the food.|das Essen|ueber;ueber_d;von;bei|ueber|über das Essen;über dem Essen;vom Essen;beim Essen||ueber_a|beschwert sich|
ueber|Sie lacht nie ___.|She never laughs at my jokes.|meine Witze|ueber;ueber_d;an_a;von|ueber|über meine Witze;über meinen Witzen;an meine Witze;von meinen Witzen||ueber_a|lacht|
ueber|Hast du dich schon ___ informiert?|Have you found out about the train times yet?|die Zugzeiten|ueber;ueber_d;nach;von|ueber|über die Zugzeiten;über den Zugzeiten;nach den Zugzeiten;von den Zugzeiten||ueber_a|informiert|
ueber|Wir müssen ___ reden.|We need to talk about the holiday.|der Urlaub|ueber;ueber_d;mit;an_a|ueber|über den Urlaub;über dem Urlaub;mit dem Urlaub;an den Urlaub||ueber_a|reden||A2
ueber|Ich habe mich ___ gewundert.|I was surprised by his answer.|seine Antwort|ueber;ueber_d;von;auf_a|ueber|über seine Antwort;über seiner Antwort;von seiner Antwort;auf seine Antwort||ueber_a|gewundert||B2
ueber|Sie spricht nicht gern ___.|She doesn’t like talking about her past.|ihre Vergangenheit|ueber;ueber_d;mit;an_a|ueber|über ihre Vergangenheit;über ihrer Vergangenheit;mit ihrer Vergangenheit;an ihre Vergangenheit||ueber_a|spricht|
ueber|Wir haben uns ___ unterhalten.|We chatted about the weather.|das Wetter|ueber;ueber_d;von;mit|ueber|über das Wetter;über dem Wetter;vom Wetter;mit dem Wetter||ueber_a|unterhalten|
ueber|Der Chef hat sich ___ aufgeregt.|The boss got worked up about the mistake.|der Fehler|ueber;ueber_d;von;an_a|ueber|über den Fehler;über dem Fehler;vom Fehler;an den Fehler||ueber_a|aufgeregt|
ueber|Sie hat sich ___ lustig gemacht.|She made fun of my accent.|mein Akzent|ueber;ueber_d;an_a;von|ueber|über meinen Akzent;über meinem Akzent;an meinen Akzent;von meinem Akzent||ueber_a|lustig gemacht||B2
ueber|Wir haben gestern ___ abgestimmt.|We voted on the proposal yesterday.|der Vorschlag|ueber;ueber_d;fuer;von|ueber|über den Vorschlag;über dem Vorschlag;für den Vorschlag;von dem Vorschlag||ueber_a|abgestimmt|abstimmen über = vote on; für = vote in favour.|B2
akk|Ich bedanke mich ___.|Thank you for the invitation.|die Einladung|fuer;bei;zu;an_a|fuer|für die Einladung;bei der Einladung;zu der Einladung;an die Einladung||akk_prep|bedanke mich|The thing you thank for: für. The person: bei.
akk|In dem Gespräch ging es ___.|The conversation was about my salary.|mein Gehalt|um;ueber;von;fuer|um|um mein Gehalt;über mein Gehalt;von meinem Gehalt;für mein Gehalt||akk_prep|ging es|es geht um = it is about.
akk|Ich habe mich ___ verliebt.|I fell in love with my neighbour.|mein Nachbar|in_a;in_d;an_a;mit|in_a|in meinen Nachbarn;in meinem Nachbarn;an meinen Nachbarn;mit meinem Nachbarn||akk_prep|verliebt|sich verlieben in + accusative. Nachbar is an n-noun.
akk|Er hat sich ___ gewehrt.|He fought back against the accusations.|die Vorwürfe|gegen;fuer;um;von|gegen|gegen die Vorwürfe;für die Vorwürfe;um die Vorwürfe;von den Vorwürfen||akk_prep|gewehrt||B2
akk|Danke ___!|Thanks for the flowers!|die Blumen|fuer;zu;um;von|fuer|für die Blumen;zu den Blumen;um die Blumen;von den Blumen||akk_prep|Danke||A2
akk|Kümmerst du dich ___?|Will you look after the plants?|die Pflanzen|um;fuer;auf_a;mit|um|um die Pflanzen;für die Pflanzen;auf die Pflanzen;mit den Pflanzen||akk_prep|Kümmerst du dich|
akk|Wir bitten ___.|We ask for your understanding.|Ihr Verständnis|um;fuer;nach;von|um|um Ihr Verständnis;für Ihr Verständnis;nach Ihrem Verständnis;von Ihrem Verständnis||akk_prep|bitten|bitten um = ask for. (danken für = thank for.)
akk|Sie interessiert sich nicht ___.|She isn’t interested in football.|der Fußball|fuer;an_a;an_d;ueber|fuer|für den Fußball;an den Fußball;am Fußball;über den Fußball||akk_prep|interessiert sich||A2
akk|Wir haben uns ___ entschieden.|We decided against the trip.|die Reise|gegen;fuer;um;ueber|gegen|gegen die Reise;für die Reise;um die Reise;über die Reise||akk_prep|entschieden|
akk|Die Eltern sorgen ___.|The parents take care of the children.|die Kinder|fuer;um;auf_a;mit|fuer|für die Kinder;um die Kinder;auf die Kinder;mit den Kindern||akk_prep|sorgen|sorgen für = take care of. (sich sorgen um = worry about.)
akk|Er ist ___ geraten.|He got into a difficult situation.|eine schwierige Lage|in_a;in_d;an_a;auf_a|in_a|in eine schwierige Lage;in einer schwierigen Lage;an eine schwierige Lage;auf eine schwierige Lage||akk_prep|geraten|geraten in + accusative: you get into it.|B2
dat|Das Buch handelt ___.|The book is about a young doctor.|ein junger Arzt|von;ueber;um;mit|von|von einem jungen Arzt;über einen jungen Arzt;um einen jungen Arzt;mit einem jungen Arzt||dat_prep|handelt|handeln von = be about (a book, a film). Or: In dem Buch geht es um …
dat|Ich habe ___ aufgehört.|I’ve stopped smoking.|das Rauchen|mit;von;an_d;zu|mit|mit dem Rauchen;von dem Rauchen;am Rauchen;zum Rauchen||dat_prep|aufgehört|
dat|Er gehört ___.|He is one of the best players.|die besten Spieler|zu;von;bei;unter|zu|zu den besten Spielern;von den besten Spielern;bei den besten Spielern;unter die besten Spieler||dat_prep|gehört|gehören zu = be one of. A plural dative adds -n.
dat|Ich habe ___ gefragt.|I asked about the price.|der Preis|nach;von;ueber;um|nach|nach dem Preis;von dem Preis;über den Preis;um den Preis||dat_prep|gefragt|
dat|Sie fürchtet sich ___.|She’s afraid of the dark.|die Dunkelheit|vor;von;an_d;fuer|vor|vor der Dunkelheit;von der Dunkelheit;an der Dunkelheit;für die Dunkelheit||dat_prep|fürchtet sich|
dat|Ich gratuliere dir ___.|Congratulations on your new job.|die neue Stelle|zu;fuer;an_d;auf_a|zu|zur neuen Stelle;für die neue Stelle;an der neuen Stelle;auf die neue Stelle||dat_prep|gratuliere|
dat|Der Salat besteht ___.|The salad consists of tomatoes and cheese.|Tomaten und Käse|aus;von;in_d;mit|aus|aus Tomaten und Käse;von Tomaten und Käse;in Tomaten und Käse;mit Tomaten und Käse||dat_prep|besteht|
dawo|Der Termin? Ich habe gar nicht mehr ___ gedacht.|The appointment? I completely forgot about it.|an + der Termin|da;pp;wo;pq|da|daran;an ihn;woran;an wen||dawo_da|Der Termin|A thing: daran, not an ihn.
dawo|Meine Kollegin? Ich ärgere mich oft ___.|My colleague? I often get annoyed with her.|über + meine Kollegin|da;pp;wo;pq|pp|darüber;über sie;worüber;über wen||dawo_pp|Meine Kollegin|
dawo|___ hast du Angst? – Vor Spinnen.|What are you afraid of? – Spiders.|vor + what|da;pp;wo;pq|wo|Davor;Vor ihnen;Wovor;Vor wem||dawo_wo|Vor Spinnen|
dawo|___ hast du gestern telefoniert? – Mit meiner Mutter.|Who did you phone yesterday? – My mother.|mit + who|da;pp;wo;pq|pq|Damit;Mit ihr;Womit;Mit wem||dawo_pq|Mit meiner Mutter|
dawo|Ich habe heute keine Lust ___, zu kochen.|I don’t feel like cooking today.|auf + the zu-clause|da;pp;wo;pq|da|darauf;auf es;worauf;auf wen||dawo_dass|keine Lust|darauf points ahead to the zu-clause.
dawo|Die Prüfung? Ich bereite mich gerade ___ vor.|The exam? I’m preparing for it right now.|auf + die Prüfung|da;pp;wo;pq|da|darauf;auf sie;worauf;auf wen||dawo_da|Die Prüfung|
dawo|Dein Bruder? Ich habe lange nichts ___ gehört.|Your brother? I haven’t heard from him for ages.|von + dein Bruder|da;pp;wo;pq|pp|davon;von ihm;wovon;von wem||dawo_pp|Dein Bruder|
dawo|___ träumst du? – Von einem eigenen Haus.|What do you dream of? – A house of my own.|von + what|da;pp;wo;pq|wo|Davon;Von ihm;Wovon;Von wem||dawo_wo|Von einem eigenen Haus|
dawo|Er hat sich ___ beschwert, dass das Essen kalt war.|He complained that the food was cold.|über + the dass-clause|da;pp;wo;pq|da|darüber;über es;worüber;über wen||dawo_dass|beschwert|darüber points ahead to the dass-clause.
`
});
