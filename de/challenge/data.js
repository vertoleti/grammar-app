/* Harder tasks for German. Format: see shared/challenge.js. Areas without de- get it added (cases → de-cases). */
window.CHALLENGE = {
  id: 'de-chal',
  topics: {
    kasus: 'Cases, articles and endings together',
    satz: 'Word order in long sentences',
    zeit: 'Tenses in context',
    umform: 'Rewrite: passive, Konjunktiv, participles',
    fix: 'Find the mistake'
  },
  levels: { kasus: 'B1', satz: 'B1', zeit: 'B1', umform: 'B2', fix: 'B1' },
  data: `
= kasus | B1 | gaps
> Ich habe {1} {2} zum Geburtstag geschenkt.
~ I gave my little brother a new bike for his birthday.
1 | meinem kleinen Bruder | cases:Dativ | The receiver of schenken is dative; after meinem the adjective ends in -en. | meinen kleinen Bruder = case:Akkusativ ; mein kleiner Bruder = case:Nominativ ; meinem kleinem Bruder = adj:strong ending after an article
2 | ein neues Fahrrad | cases:Akkusativ | The thing given is accusative; das Fahrrad after ein: -es. | ein neuer Fahrrad = gender:masculine ending ; einen neuen Fahrrad = gender:masculine ; einem neuen Fahrrad = case:Dativ

= kasus | B1 | gaps
> Wegen {1} sind wir {2} geblieben.
~ Because of the heavy rain, we stayed in the warm house.
1 | des starken Regens | cases:Genitiv | wegen + genitive in writing; masculine noun with -s. | den starken Regen = case:Akkusativ ; des starkes Regens = adj:strong ending after des ; der starke Regen = case:Nominativ
2 | im warmen Haus | prep:Dativ (wo?) | bleiben is a location (wo?): in + dative. | ins warme Haus = prep:Akkusativ (wohin?) ; im warmes Haus = adj:strong ending after im ; in das warme Haus = prep:Akkusativ (wohin?)

= kasus | B1 | gaps
> Der Mann mit {1} wohnt neben {2}.
~ The man with the red hat lives next to our old teacher.
1 | dem roten Hut | prep:Dativ | mit + dative. | den roten Hut = case:Akkusativ ; der rote Hut = case:Nominativ ; dem rotem Hut = adj:strong ending after dem
2 | unserer alten Lehrerin | prep:Dativ (wo?) | neben for a location: dative. | unsere alte Lehrerin = prep:Akkusativ (wohin?) ; unserer alter Lehrerin = adj:strong ending ; unserem alten Lehrerin = gender:masculine

= kasus | B1 | gaps
> Kannst du {1} bitte {2} geben?
~ Could you give the new colleague the key, please?
1 | der neuen Kollegin | cases:Dativ | The receiver is dative: feminine der, adjective -en. | die neue Kollegin = case:Akkusativ ; dem neuen Kollegin = gender:masculine ; der neue Kollegin = adj:nominative ending
2 | den Schlüssel | cases:Akkusativ | The thing given: accusative, masculine den. | der Schlüssel = case:Nominativ ; dem Schlüssel = case:Dativ ; das Schlüssel = gender:neuter

= kasus | B1 | gaps
> Trotz {1} hat er {2} bestanden.
~ Despite the poor preparation, he passed the difficult exam.
1 | der schlechten Vorbereitung | cases:Genitiv | trotz + genitive: feminine der, adjective -en. | die schlechte Vorbereitung = case:Akkusativ ; der schlechte Vorbereitung = adj:nominative ending ; des schlechten Vorbereitung = gender:masculine
2 | die schwere Prüfung | cases:Akkusativ | The object, feminine: die + -e. | die schweren Prüfung = adj:plural ending ; der schweren Prüfung = case:Dativ ; den schweren Prüfung = gender:masculine

= kasus | A2 | gaps
> Sie hängt {1} an {2}.
~ She is hanging the new picture on the wall.
1 | das neue Bild | cases:Akkusativ | The object of hängen: accusative; das Bild after das: -e. | dem neuen Bild = case:Dativ ; das neues Bild = adj:strong ending after das ; den neuen Bild = gender:masculine
2 | die Wand | prep:Akkusativ (wohin?) | hängen + object = putting it somewhere (wohin?): an + accusative. | der Wand = prep:Dativ (wo?) ; den Wand = gender:masculine ; dem Wand = gender:masculine

= kasus | A2 | gaps
> Das Bild hängt jetzt an {1} über {2}.
~ The picture now hangs on the wall above the old sofa.
1 | der Wand | prep:Dativ (wo?) | hängen without an object = where it is (wo?): dative. | die Wand = prep:Akkusativ (wohin?) ; den Wand = gender:masculine ; dem Wand = gender:masculine
2 | dem alten Sofa | prep:Dativ (wo?) | über for a location: dative; das Sofa → dem alten Sofa. | das alte Sofa = prep:Akkusativ (wohin?) ; dem altem Sofa = adj:strong ending after dem ; den alten Sofa = gender:masculine

= kasus | B1 | gaps
> Ich habe mit {1} über {2} gesprochen.
~ I talked to the customer about the new contract.
1 | dem Kunden | cases:Dativ | mit + dative; Kunde is an n-noun: dem Kunden. | dem Kunde = ndecl:missing -n ; den Kunden = case:Akkusativ ; der Kunde = case:Nominativ
2 | den neuen Vertrag | prep:Akkusativ | sprechen über + accusative. | dem neuen Vertrag = prep:Dativ ; den neuer Vertrag = adj:strong ending after den ; der neue Vertrag = case:Nominativ

= satz | B1 | gaps
> Ich bleibe heute zu Hause, {1}.
~ I’m staying at home today because I’m ill.
1 | weil ich krank bin | conn:verb at the end | weil sends the verb to the end. | weil ich bin krank = vend:verb not at the end ; denn ich krank bin = conj:denn keeps normal order ; deshalb ich bin krank = v2:verb second after deshalb

= satz | B1 | gaps
> Morgen {1} nach Berlin, {2}.
~ Tomorrow I’m going to Berlin, because my sister has a birthday.
1 | fahre ich | conn:verb second | After Morgen the verb comes second, then the subject. | ich fahre = v2:subject before the verb ; ich fahren = agree:form ; fahren ich = agree:form
2 | denn meine Schwester hat Geburtstag | conn:position 0 | denn doesn’t change the word order. | denn meine Schwester Geburtstag hat = vend:denn isn’t a subordinator ; weil meine Schwester hat Geburtstag = vend:verb not at the end ; deshalb hat meine Schwester Geburtstag = conj:deshalb means therefore

= satz | B1 | gaps
> {1}, rufe ich dich an.
~ When I arrive in Berlin, I’ll call you.
1 | Wenn ich in Berlin ankomme | conn:verb at the end | wenn sends the verb to the end, where a separable verb joins up: ankomme. | Wenn ich komme in Berlin an = vend:verb not at the end ; Als ich in Berlin ankomme = conj:als is only for the past ; Wenn ich in Berlin komme an = sep:prefix split in a subclause

= satz | B1 | gaps
> Ich weiß nicht, {1}.
~ I don’t know whether she has already eaten.
1 | ob sie schon gegessen hat | rel:verb at the end | ob + verb at the end; in the Perfekt, hat goes last. | ob sie hat schon gegessen = vend:verb not at the end ; dass sie schon gegessen hat = conj:dass ; wenn sie schon gegessen hat = conj:wenn

= satz | B1 | gaps
> {1}, ging sie ins Bett.
~ After she had done her homework, she went to bed.
1 | Nachdem sie ihre Hausaufgaben gemacht hatte | conn:nachdem + Plusquamperfekt | nachdem + Plusquamperfekt, verb at the end. | Nachdem sie hatte ihre Hausaufgaben gemacht = vend:verb not at the end ; Nachdem sie ihre Hausaufgaben machte = tense:Präteritum, not the earlier past ; Als sie ihre Hausaufgaben gemacht hat = tense:Perfekt

= satz | B1 | gaps
> Er hat mir gesagt, {1}.
~ He told me that he can’t come tomorrow.
1 | dass er morgen nicht kommen kann | conn:verb at the end | In a dass-clause the modal verb goes last. | dass er morgen nicht kann kommen = vend:modal not last ; dass er kann morgen nicht kommen = vend:verb not at the end ; ob er morgen nicht kommen kann = conj:ob

= satz | B1 | gaps
> Obwohl es regnet, {1}.
~ Although it’s raining, we’re going for a walk.
1 | gehen wir spazieren | conn:verb first after a subclause | The obwohl-clause fills position 1, so the verb comes next. | wir gehen spazieren = v2:subject before the verb ; wir spazieren gehen = vend:verb at the end ; spazieren wir gehen = v2:wrong part first

= satz | B1 | gaps
> Ich lerne Deutsch, {1}.
~ I’m learning German in order to work in Vienna.
1 | um in Wien zu arbeiten | conn:um … zu | Same subject, purpose: um … zu, with the infinitive at the end. | um zu arbeiten in Wien = vend:infinitive not at the end ; für in Wien zu arbeiten = conj:für is not a connector ; damit in Wien zu arbeiten = conj:damit needs its own subject

= zeit | A2 | gaps
> Gestern {1} ich ins Kino {2}.
~ Yesterday I went to the cinema.
1 | bin | verbs:sein | Movement from A to B: Perfekt with sein. | habe = aux:haben ; war = tense:Präteritum of sein ; wurde = passive:werden
2 | gegangen | verbs:participle | gehen is strong: gegangen. | gegeht = part2:weak ending ; gehen = form:infinitive ; ging = tense:Präteritum

= zeit | A2 | gaps
> Als ich klein {1}, {2} wir oft im Garten.
~ When I was little, we often played in the garden.
1 | war | verbs:Präteritum | sein in the past: war. | bin = tense:present ; wäre = k2:Konjunktiv ; gewesen = part2:participle alone
2 | spielten | verbs:Präteritum | als + past, so Präteritum; the verb follows the clause. | spielen = tense:present ; spielte = agree:singular ; gespielt = part2:participle alone

= zeit | B1 | gaps
> Nachdem wir {1} {2}, gingen wir spazieren.
~ After we had eaten, we went for a walk.
1 | gegessen | verbs:participle | essen → gegessen. | geesst = part2:weak ending ; gegesst = part2:weak ending ; essen = form:infinitive
2 | hatten | verbs:Plusquamperfekt | An action before another past action: hatte + participle. | haben = tense:Perfekt ; waren = aux:sein ; hätten = k2:Konjunktiv

= zeit | A2 | gaps
> Der Zug {1} pünktlich um acht {2}.
~ The train left on time at eight.
1 | ist | verbs:sein | abfahren is movement: sein. | hat = aux:haben ; wird = passive:werden ; war = tense:Präteritum of sein
2 | abgefahren | verbs:participle | Separable verbs put ge- after the prefix: ab-ge-fahren. | geabfahren = part2:ge- in the wrong place ; abgefahrt = part2:weak ending ; abfahren = form:infinitive

= zeit | A2 | gaps
> Wir {1} den ganzen Tag im Büro {2}.
~ We stayed in the office all day.
1 | sind | verbs:sein | bleiben takes sein. | haben = aux:haben ; waren = tense:Präteritum ; werden = passive:werden
2 | geblieben | verbs:participle | bleiben → geblieben. | gebleibt = part2:weak ending ; geblieben worden = passive:worden ; bleiben = form:infinitive

= zeit | B1 | gaps
> Hast du die Rechnung schon {1}? – Ja, ich habe das Geld gestern {2}.
~ Have you paid the bill yet? – Yes, I transferred the money yesterday.
1 | bezahlt | verbs:participle | Verbs with be- take no ge-: bezahlt. | gebezahlt = part2:ge- with be- ; bezahlen = form:infinitive ; bezahlte = tense:Präteritum
2 | überwiesen | verbs:participle | überweisen is inseparable and strong: überwiesen. | übergewiesen = part2:ge- inside ; geüberwiesen = part2:ge- with an inseparable prefix ; überweist = tense:present

= zeit | B1 | gaps
> Seit drei Jahren {1} sie in Hamburg.
~ She has lived in Hamburg for three years.
1 | wohnt | verbs:Präsens | seit + something still true now: German uses the present tense. | hat gewohnt = tense:Perfekt (English “has lived”) ; wohnte = tense:Präteritum ; ist gewohnt = aux:sein

= umform | B1 | transform | Make it passive.
< Man baut hier ein neues Krankenhaus.
> Hier {1} ein neues Krankenhaus {2}.
~ A new hospital is being built here.
1 | wird | konj:werden | Passive, present: werden + participle. | ist = passive:result (Zustandspassiv) ; wurde = tense:Präteritum ; hat = aux:haben
2 | gebaut | konj:participle | | bauen = form:infinitive ; baute = tense:Präteritum ; gebauen = part2:strong ending

= umform | B2 | transform | Make it passive, in the Perfekt.
< Man hat das Fenster repariert.
> Das Fenster {1} {2} {3}.
~ The window has been repaired.
1 | ist | konj:sein + worden | The passive Perfekt is ist … worden. | hat = aux:haben ; wird = tense:present ; wurde = tense:Präteritum
2 | repariert | konj:participle | -ieren verbs have no ge-. | gerepariert = part2:ge- with -ieren ; reparieren = form:infinitive ; reparierte = tense:Präteritum
3 | worden | konj:worden | In the passive, the participle of werden is worden, not geworden. | geworden = passive:geworden ; werden = form:infinitive ; wurde = tense:Präteritum

= umform | B1 | transform | Make it unreal: “If I had a car …”
< Ich habe kein Auto. Ich fahre nicht ans Meer.
> Wenn ich ein Auto {1}, {2} ich ans Meer fahren.
~ If I had a car, I would drive to the seaside.
1 | hätte | konj:Konjunktiv II | Unreal condition: hätte. | habe = k2:real condition ; hatte = k2:Präteritum, not Konjunktiv ; haben würde = k2:würde + haben
2 | würde | konj:würde | The result: würde + infinitive. | werde = k2:real future ; wurde = k2:Präteritum ; wäre = k2:wrong verb

= umform | B2 | transform | Report it as in a newspaper.
< Der Minister sagt: „Ich bin krank.“
> Der Minister sagt, er {1} krank.
~ The minister says he is ill.
1 | sei | adv:Konjunktiv I | Written reported speech uses Konjunktiv I: er sei. | ist = k2:indicative (fine in speech) ; wäre = k2:Konjunktiv II ; bin = agree:person not changed

= umform | B2 | transform | Turn the relative clause into a participle.
< Die Frau, die dort steht, ist Ärztin.
> Die dort {1} Frau ist Ärztin.
~ The woman standing there is a doctor.
1 | stehende | adv:Partizip I | She is doing it: Partizip I (-end) with the adjective ending -e after die. | gestandene = part2:Partizip II ; stehend = adj:no ending ; stehenden = adj:wrong ending

= umform | B2 | transform | Turn the clause into a participle.
< Der Brief wurde gestern geschrieben. Er liegt auf dem Tisch.
> Der gestern {1} Brief liegt auf dem Tisch.
~ The letter written yesterday is on the table.
1 | geschriebene | adv:Partizip II | It was done to the letter: Partizip II with the adjective ending -e after der. | schreibende = part2:Partizip I ; geschrieben = adj:no ending ; geschriebener = adj:strong ending after der

= umform | B1 | transform | Join the sentences with a connector.
< Ich bin müde, aber ich arbeite weiter.
> {1} ich müde bin, arbeite ich weiter.
~ Although I’m tired, I keep working.
1 | Obwohl | conn:obwohl | Contrast in a subclause (verb at the end): obwohl. | Trotzdem = conj:trotzdem is an adverb ; Weil = conj:weil gives a reason ; Aber = conj:aber needs normal order

= umform | B1 | transform | Report the question.
< „Kommst du morgen?“, fragt sie.
> Sie fragt, {1} ich morgen {2}.
~ She asks whether I’m coming tomorrow.
1 | ob | rel:ob | A yes/no question → ob. | dass = conj:dass ; wenn = conj:wenn ; wann = conj:wann
2 | komme | rel:verb at the end | du becomes ich, and the verb goes to the end. | kommst = agree:person not changed ; kommen = agree:form ; komme ich = vend:verb not at the end

= fix | A2 | fix
> Ich helfe {1} beim Umzug.
~ I’m helping my friend with the move.
1 | meinem Freund | cases:Dativ | helfen + dative. | meinen Freund = case:Akkusativ ; mein Freund = case:Nominativ ; meiner Freund = gender:feminine

= fix | A2 | fix
> Gestern {1} ich mit dem Bus nach Hause gefahren.
~ Yesterday I went home by bus.
1 | bin | verbs:sein | fahren (A to B) takes sein. | habe = aux:haben ; war = tense:Präteritum of sein ; wurde = passive:werden

= fix | B1 | fix
> Ich glaube, dass er {1}.
~ I think that he’s right.
1 | recht hat | conn:verb at the end | dass sends the verb to the end. | hat recht = vend:verb not at the end ; recht habt = agree:form ; recht haben = agree:form

= fix | A2 | fix
> Das ist ein sehr {1} Buch.
~ That is a very interesting book.
1 | interessantes | adj:mixed, neuter | After ein, the adjective shows the gender: das Buch → -es. | interessante = adj:weak ending after ein ; interessanter = gender:masculine ending ; interessanten = adj:wrong ending

= fix | A2 | fix
> Wir fahren morgen {1}.
~ We’re going to the mountains tomorrow.
1 | in die Berge | prep:Akkusativ (wohin?) | Movement into an area: in + accusative. | in den Bergen = prep:Dativ (wo?) ; nach die Berge = prep:nach is for towns and countries ; zu die Berge = prep:zu + dative

= fix | A2 | fix
> Kannst du mich morgen {1}?
~ Can you call me tomorrow?
1 | anrufen | rel:bare infinitive | After a modal verb: the bare infinitive, joined up. | anzurufen = zu:zu after a modal ; rufen an = sep:prefix split ; angerufen = part2:participle

= fix | B1 | fix
> Er hat mit {1} gesprochen.
~ He spoke to the student.
1 | dem Studenten | cases:Dativ | mit + dative; Student is an n-noun: dem Studenten. | dem Student = ndecl:missing -en ; den Student = case:Akkusativ ; der Student = case:Nominativ

= fix | B1 | fix
> Wenn ich Zeit {1}, würde ich dir helfen.
~ If I had time, I would help you.
1 | hätte | konj:Konjunktiv II | Unreal condition: hätte. | habe = k2:real condition ; hatte = k2:Präteritum ; haben würde = k2:würde + haben

= fix | A2 | fix
> Morgen {1} ins Kino.
~ Tomorrow I’m going to the cinema.
1 | gehe ich | conn:verb second | After Morgen the verb comes second. | ich gehe = v2:subject before the verb ; ich gehen = agree:form ; gehen ich = agree:form

= fix | A2 | fix
> Ich warte {1} den Bus.
~ I’m waiting for the bus.
1 | auf | adv:warten auf | warten auf + accusative. | für = prep:English “for” ; an = prep:wrong preposition ; nach = prep:wrong preposition
`
};
