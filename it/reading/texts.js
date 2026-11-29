/* Graded Italian texts. p: [Italian paragraph, English translation]; q: questions (a = index of the right option). */
window.TEXTS = [
{ id: 'it-a1-famiglia', lv: 'A1', title: 'La mia famiglia', en: 'My family', p: [
['Ciao! Mi chiamo Giulia e ho venticinque anni. Abito a Bologna, in un piccolo appartamento in centro. Bologna è una città universitaria, piena di studenti.', 'Hi! My name is Giulia and I’m twenty-five. I live in Bologna, in a small flat in the centre. Bologna is a university city, full of students.'],
['La mia famiglia non è molto grande. Mio padre si chiama Roberto e fa il medico. Mia madre si chiama Anna e insegna inglese in una scuola. Ho un fratello, Luca. Lui ha diciotto anni e studia ancora.', 'My family isn’t very big. My father is called Roberto and he’s a doctor. My mother is called Anna and she teaches English at a school. I have a brother, Luca. He’s eighteen and still at school.'],
['La domenica pranziamo sempre insieme dalla nonna. La nonna cucina le tagliatelle e noi parliamo per ore.', 'On Sundays we always have lunch together at Grandma’s. Grandma makes tagliatelle and we talk for hours.']],
q: [ { q: 'Where does Giulia live?', o: ['In Bologna', 'In Rome', 'In Milan'], a: 0 },
     { q: 'What does her mother do?', o: ['She is a doctor', 'She teaches English', 'She is a student'], a: 1 },
     { q: 'Where do they have lunch on Sundays?', o: ['At a restaurant', 'At Giulia’s flat', 'At their grandmother’s'], a: 2 } ] },
{ id: 'it-a1-bar', lv: 'A1', title: 'Al bar', en: 'At the café', p: [
['Sono le otto di mattina. Marco entra in un bar vicino all’ufficio. C’è molta gente al banco.', 'It’s eight in the morning. Marco goes into a café near his office. There are a lot of people at the counter.'],
['«Buongiorno! Un cappuccino e un cornetto alla crema, per favore», dice Marco. «Subito!», risponde il barista.', '“Good morning! A cappuccino and a custard croissant, please,” says Marco. “Right away!” answers the barman.'],
['Marco beve il cappuccino in piedi, come molti italiani. Poi paga alla cassa: tre euro e cinquanta. «Grazie, arrivederci!»', 'Marco drinks his cappuccino standing up, like many Italians. Then he pays at the till: three euros fifty. “Thank you, goodbye!”']],
q: [ { q: 'What time is it?', o: ['Seven o’clock', 'Eight o’clock', 'Nine o’clock'], a: 1 },
     { q: 'What does Marco order?', o: ['An espresso', 'A cappuccino and a croissant', 'A tea'], a: 1 },
     { q: 'How much does he pay?', o: ['€2.50', '€3.50', '€4.50'], a: 1 } ] },
{ id: 'it-a2-weekend', lv: 'A2', title: 'Un fine settimana a Firenze', en: 'A weekend in Florence', p: [
['Lo scorso fine settimana sono andata a Firenze con la mia amica Sara. Siamo partite venerdì sera in treno e siamo arrivate alle dieci.', 'Last weekend I went to Florence with my friend Sara. We left by train on Friday evening and arrived at ten.'],
['Sabato mattina abbiamo visitato gli Uffizi. C’era una fila lunghissima, ma per fortuna avevamo già i biglietti. Nel pomeriggio abbiamo fatto una passeggiata sul Ponte Vecchio e abbiamo mangiato un gelato buonissimo.', 'On Saturday morning we visited the Uffizi. There was a very long queue, but luckily we already had our tickets. In the afternoon we walked across the Ponte Vecchio and had a delicious ice cream.'],
['Domenica pioveva, quindi siamo rimaste in un caffè a leggere. Siamo tornate a casa stanche ma contente.', 'On Sunday it was raining, so we stayed in a café reading. We came home tired but happy.']],
q: [ { q: 'How did they travel?', o: ['By car', 'By plane', 'By train'], a: 2 },
     { q: 'Why didn’t they wait long at the Uffizi?', o: ['There was no queue', 'They already had tickets', 'They went in the evening'], a: 1 },
     { q: 'What was the weather like on Sunday?', o: ['Sunny', 'Rainy', 'Snowy'], a: 1 } ] },
{ id: 'it-a2-casa', lv: 'A2', title: 'Cerco casa', en: 'Flat hunting', p: [
['Paolo si è trasferito a Milano per lavoro e cerca un appartamento. Gli affitti a Milano sono molto alti, soprattutto in centro.', 'Paolo has moved to Milan for work and is looking for a flat. Rents in Milan are very high, especially in the centre.'],
['Ieri ha visto due appartamenti. Il primo era bello e luminoso, ma costava mille e duecento euro al mese. Il secondo era più piccolo e un po’ lontano dalla metro, ma costava solo settecento euro.', 'Yesterday he saw two flats. The first was nice and bright, but it cost twelve hundred euros a month. The second was smaller and a bit far from the underground, but it cost only seven hundred.'],
['Alla fine Paolo ha scelto il secondo: preferisce prendere l’autobus e risparmiare un po’ di soldi.', 'In the end Paolo chose the second one: he’d rather take the bus and save a bit of money.']],
q: [ { q: 'Why is Paolo in Milan?', o: ['For his studies', 'For work', 'On holiday'], a: 1 },
     { q: 'What was the problem with the first flat?', o: ['It was too dark', 'It was too expensive', 'It was too far'], a: 1 },
     { q: 'Which flat did he choose?', o: ['The first', 'The second', 'Neither'], a: 1 } ] },
{ id: 'it-b1-nonno', lv: 'B1', title: 'Quando ero bambino', en: 'When I was a child', p: [
['Quando ero bambino passavo tutte le estati in Puglia, nella casa dei nonni. La casa era vecchia e grande, con un giardino pieno di ulivi.', 'When I was a child I spent every summer in Puglia, at my grandparents’ house. The house was old and big, with a garden full of olive trees.'],
['La mattina andavo al mare con mio cugino, il pomeriggio dormivamo e la sera giocavamo in piazza con gli altri bambini del paese. Mio nonno raccontava sempre le stesse storie, ma a noi piacevano lo stesso.', 'In the mornings I went to the beach with my cousin, in the afternoons we slept, and in the evenings we played in the square with the other children from the village. My grandfather always told the same stories, but we liked them all the same.'],
['Un’estate, però, è successa una cosa strana: mentre giocavamo in giardino, abbiamo trovato una vecchia scatola sotto un albero. Dentro c’erano delle lettere che il nonno aveva scritto alla nonna durante la guerra.', 'One summer, though, something strange happened: while we were playing in the garden, we found an old box under a tree. Inside were letters that Grandpa had written to Grandma during the war.']],
q: [ { q: 'Where did he spend his summers?', o: ['In Sicily', 'In Puglia', 'In Tuscany'], a: 1 },
     { q: 'What did they usually do in the afternoon?', o: ['They slept', 'They went to the beach', 'They played in the square'], a: 0 },
     { q: 'What was in the box?', o: ['Old photos', 'Money', 'Letters from the grandfather'], a: 2 } ] },
{ id: 'it-b1-lavoro', lv: 'B1', title: 'Lavorare da casa', en: 'Working from home', p: [
['Da qualche anno molti italiani lavorano da casa almeno due giorni alla settimana. Secondo molti, lo smart working ha migliorato la qualità della vita: si risparmia tempo e si passa più tempo con la famiglia.', 'For a few years now many Italians have worked from home at least two days a week. Many people say remote working has improved their quality of life: you save time and spend more time with your family.'],
['Non tutti però sono d’accordo. Alcuni dicono che è difficile separare il lavoro dalla vita privata, e che a casa si lavora di più, non di meno. Altri sentono la mancanza dei colleghi e delle pause caffè.', 'Not everyone agrees, though. Some say it’s hard to separate work from private life, and that at home you work more, not less. Others miss their colleagues and the coffee breaks.'],
['Probabilmente la soluzione migliore è una via di mezzo: qualche giorno in ufficio e qualche giorno a casa.', 'Probably the best solution is a middle way: some days in the office and some days at home.']],
q: [ { q: 'How often do many Italians work from home?', o: ['Every day', 'At least two days a week', 'Once a month'], a: 1 },
     { q: 'What is one criticism of working from home?', o: ['It is expensive', 'Work and private life mix', 'The internet is slow'], a: 1 },
     { q: 'What does the text suggest?', o: ['Always in the office', 'Always at home', 'A mix of both'], a: 2 } ] },
{ id: 'it-b2-dialetti', lv: 'B2', title: 'Lingua e dialetti', en: 'Language and dialects', p: [
['L’Italia è un paese giovane: è diventata uno stato unito solo nel 1861. A quell’epoca, si calcola che appena il due o tre per cento della popolazione parlasse l’italiano; tutti gli altri usavano il dialetto della propria città o regione.', 'Italy is a young country: it became a united state only in 1861. At that time, it is estimated that barely two or three per cent of the population spoke Italian; everyone else used the dialect of their own city or region.'],
['L’italiano si è diffuso lentamente, grazie alla scuola, al servizio militare e, soprattutto, alla televisione. Se non ci fosse stata la televisione negli anni Cinquanta, probabilmente molti italiani avrebbero continuato a parlare solo in dialetto.', 'Italian spread slowly, thanks to schools, military service and, above all, television. If there hadn’t been television in the fifties, many Italians would probably have gone on speaking only dialect.'],
['Oggi quasi tutti parlano italiano, ma i dialetti non sono scomparsi. Benché siano meno usati di un tempo, molti giovani li riscoprono nella musica e sui social, come segno di identità.', 'Today almost everyone speaks Italian, but the dialects haven’t disappeared. Although they are less used than they once were, many young people are rediscovering them in music and on social media, as a sign of identity.']],
q: [ { q: 'When did Italy become a united state?', o: ['In 1761', 'In 1861', 'In 1946'], a: 1 },
     { q: 'What helped Italian spread most?', o: ['Newspapers', 'Television', 'The internet'], a: 1 },
     { q: 'How do young people use dialects today?', o: ['They don’t use them at all', 'In music and on social media', 'Only at school'], a: 1 } ] },
{ id: 'it-b2-cibo', lv: 'B2', title: 'Il cibo come cultura', en: 'Food as culture', p: [
['Per gli italiani il cibo non è solo nutrimento: è un modo di stare insieme. Il pranzo della domenica, le cene con gli amici, la pausa caffè al lavoro sono momenti in cui si parla, si discute e si condivide.', 'For Italians food is not just nourishment: it’s a way of being together. Sunday lunch, dinners with friends, the coffee break at work are moments when people talk, argue and share.'],
['Ogni regione difende con orgoglio le proprie ricette, e guai a chi mette la panna nella carbonara! Si dice che ci siano più tipi di pasta che giorni dell’anno.', 'Every region proudly defends its own recipes, and woe betide anyone who puts cream in a carbonara! It is said there are more kinds of pasta than days in the year.'],
['Negli ultimi anni, però, anche in Italia si mangia più velocemente. Molti temono che le tradizioni si perdano, mentre altri pensano che la cucina italiana sia sempre cambiata e continuerà a farlo.', 'In recent years, however, people in Italy have started eating faster too. Many fear that traditions will be lost, while others think Italian cooking has always changed and will go on doing so.']],
q: [ { q: 'What is food for Italians, according to the text?', o: ['Only nourishment', 'A way of being together', 'A business'], a: 1 },
     { q: 'What must never go in a carbonara?', o: ['Egg', 'Cream', 'Cheese'], a: 1 },
     { q: 'What do some people think about change?', o: ['Italian cooking has always changed', 'Nothing has changed', 'Fast food is better'], a: 0 } ] }
];
