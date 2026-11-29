/* Passato prossimo: avere or essere, irregular participles, agreement of the participle,
   reflexive verbs and verbs with both auxiliaries. Format: see shared/lines.js. */
buildLine({
  id: 'it-pass', step1: 'Which auxiliary?', step1Short: 'Auxiliary', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['avere', 'essere'],
  topics: {
    aux: 'Avere o essere? · ho mangiato or sono andato',
    part: 'Participi irregolari · fatto, detto, preso, messo',
    accordo: 'Accordo del participio · è partita, l’ho vista',
    doppio: 'Riflessivi e doppio ausiliare · mi sono alzata, è finito / ho finito'
  },
  levels: { aux: 'A2', part: 'A2', accordo: 'B1', doppio: 'B1' },
  opts: {
    avere: { name: 'avere · avere', use: 'verbs with a direct object (mangiare, leggere, comprare) and most verbs of activity (lavorare, dormire, camminare, viaggiare)' },
    essere: { name: 'essere · essere', use: 'verbs of moving to a place or staying (andare, venire, arrivare, partire, restare), of change (nascere, morire, diventare), essere, stare, piacere, succedere, and all reflexive verbs' },
    reg: { name: 'participio regolare · regular participle', use: '-are → -ato, -ere → -uto, -ire → -ito: comprato, saputo, dormito' },
    irr: { name: 'participio irregolare · irregular participle', use: 'many -ere verbs: fatto, detto, letto, scritto, preso, messo, visto, chiuso, rimasto, vinto, chiesto; and aperto, scoperto, offerto' },
    noacc: { name: 'nessun accordo · no agreement', use: 'with avere the participle stays -o, whatever the object is: Maria ha fatto una torta' },
    acc: { name: 'accordo · agreement', use: 'with essere the participle agrees with the subject; with avere it agrees with lo, la, li, le and ne before the verb' }
  },
  rules: {
    a_avere: ['avere: verbs with an object and activities', 'Verbs that can take a direct object use avere: ho mangiato una pizza, hai letto il libro? Many verbs of activity without an object also use avere: ho lavorato, ho dormito, abbiamo camminato.', 'Marco ha mangiato una pizza.'],
    a_essere: ['essere: movement to a place, staying, change', 'Verbs of going somewhere, arriving, leaving, staying and changing use essere: sono andato, è arrivata, siamo rimasti, sono nati, è diventato. The participle agrees with the subject.', 'Ieri siamo andati al mare.'],
    a_essere2: ['essere, stare, succedere, piacere', 'essere and stare have stato as participle and take essere: è stata in Spagna. succedere, piacere, sembrare, costare also take essere.', 'Che cosa è successo?'],
    a_cammino: ['Moving without a destination: avere', 'camminare, viaggiare, passeggiare, nuotare, sciare take avere: they describe an activity, not going to a place.', 'Abbiamo camminato molto.'],
    a_doppio: ['Verbs with both: cominciare, finire, passare, aumentare', 'With an object they take avere (ho finito il lavoro, abbiamo passato l’estate); without an object, essere (il corso è finito, le vacanze sono passate, il prezzo è aumentato).', 'Lo spettacolo è cominciato alle nove.'],
    p_irr: ['Irregular participles', 'Many verbs, especially in -ere, have irregular participles: fare → fatto, dire → detto, leggere → letto, scrivere → scritto, prendere → preso, mettere → messo, vedere → visto, chiudere → chiuso, chiedere → chiesto, rimanere → rimasto, vincere → vinto, aprire → aperto, scoprire → scoperto.', 'Ho scritto una lettera.'],
    p_reg: ['Regular participles', '-are → -ato, -ere → -uto, -ire → -ito: comprato, saputo, potuto, dormito, finito.', 'Ho comprato un regalo.'],
    c_essere: ['With essere: agree with the subject', 'With essere the participle agrees like an adjective: Maria è partita, i ragazzi sono andati, le amiche sono andate.', 'Maria è partita ieri.'],
    c_lo: ['With avere + lo, la, li, le: agree', 'With avere the participle agrees with a direct object pronoun before the verb: l’ho vista (Giulia), le ho comprate (le mele), li ho mangiati.', 'Sì, l’ho vista ieri.'],
    c_ne: ['With ne: agree with the quantity', 'With ne the participle agrees with what ne stands for: Quanti libri hai letto? Ne ho letti tre.', 'Ne ho letti tre.'],
    c_avere: ['With avere and a noun: no agreement', 'With avere and an ordinary object after the verb, the participle stays -o: Maria ha fatto una torta, abbiamo superato l’esame.', 'Maria ha fatto una torta.'],
    r_rifl: ['Reflexive verbs: always essere', 'Reflexive and reciprocal verbs always take essere, and the participle agrees with the subject: mi sono alzata, ci siamo visti, si è lavato.', 'Ieri mi sono alzata alle sei.'],
    r_modali: ['Modals: the auxiliary of the next verb', 'volere, potere, dovere usually take the auxiliary of the infinitive after them: ho voluto mangiare (mangiare → avere), sono dovuto partire (partire → essere). With avere it is always correct in speech.', 'Non ha voluto mangiare.']
  },
  data: `
aux|Ieri ___ al mare.|Yesterday we went to the seaside.|andare (noi)|avere;essere|essere|abbiamo andato;siamo andati||a_essere|al mare|
aux|Marco ___ una pizza.|Marco ate a pizza.|mangiare|avere;essere|avere|ha mangiato;è mangiato||a_avere|una pizza|
aux|Giulia ___ tardi.|Giulia arrived late.|arrivare|avere;essere|essere|ha arrivato;è arrivata||a_essere|tardi|
aux|Ieri ___ fino alle otto.|Yesterday I worked until eight.|lavorare (io)|avere;essere|avere|ho lavorato;sono lavorato||a_avere|fino alle otto|
aux|Le ragazze ___ a casa.|The girls stayed at home.|restare|avere;essere|essere|hanno restato;sono restate||a_essere|a casa|
aux|___ il giornale?|Did you read the paper?|leggere (tu)|avere;essere|avere|Hai letto;Sei letto||a_avere|il giornale|
aux|I miei nonni ___ a Napoli.|My grandparents were born in Naples.|nascere|avere;essere|essere|hanno nato;sono nati||a_essere|a Napoli|
aux|Stanotte ___ bene.|I slept well last night.|dormire (io)|avere;essere|avere|ho dormito;sono dormito||a_avere|Stanotte|
aux|Che cosa ___?|What happened?|succedere|avere;essere|essere|ha successo;è successo||a_essere2|Che cosa|
aux|Ieri ___ molto.|Yesterday we walked a lot.|camminare (noi)|avere;essere|avere|abbiamo camminato;siamo camminati||a_cammino|molto|Walking with no destination: avere.|B1
aux|L’anno scorso mia sorella ___ in Spagna.|Last year my sister was in Spain.|essere|avere;essere|essere|ha stato;è stata||a_essere2|in Spagna|
aux|Ti ___ il film?|Did you like the film?|piacere|avere;essere|essere|ha piaciuto;è piaciuto||a_essere2|il film||B1
aux|L’anno scorso ___ in Giappone.|Last year we travelled around Japan.|viaggiare (noi)|avere;essere|avere|abbiamo viaggiato;siamo viaggiati||a_cammino|in Giappone||B1
part|Ho ___ una lettera.|I wrote a letter.|scrivere|reg;irr|irr|scrivuto;scritto||p_irr|una lettera|
part|Che cosa hai ___ ieri?|What did you do yesterday?|fare|reg;irr|irr|faciuto;fatto||p_irr|ieri|
part|Hai ___ il giornale?|Have you read the paper?|leggere|reg;irr|irr|leggiuto;letto||p_irr|il giornale|
part|Chi ha ___ la finestra?|Who opened the window?|aprire|reg;irr|irr|aprito;aperto||p_irr|la finestra|
part|Ho ___ il treno delle otto.|I took the eight o’clock train.|prendere|reg;irr|irr|prenduto;preso||p_irr|il treno|
part|Ha ___ che viene.|He said he’s coming.|dire|reg;irr|irr|diciuto;detto||p_irr|che viene|
part|Dove hai ___ le chiavi?|Where did you put the keys?|mettere|reg;irr|irr|mettuto;messo||p_irr|le chiavi|
part|Abbiamo ___ la partita!|We won the match!|vincere|reg;irr|irr|vinciuto;vinto||p_irr|la partita|
part|Ho ___ un regalo per te.|I’ve bought a present for you.|comprare|reg;irr|reg|comprato;compro||p_reg|un regalo|
part|Sono ___ a casa tutto il giorno.|I stayed at home all day.|rimanere|reg;irr|irr|rimanuto;rimasto||p_irr|a casa|
part|Ho ___ la porta.|I closed the door.|chiudere|reg;irr|irr|chiuduto;chiuso||p_irr|la porta|
part|Come hai ___ la notizia?|How did you find out the news?|sapere|reg;irr|reg|saputo;sapto||p_reg|la notizia|
part|Gli ho ___ un favore.|I asked him a favour.|chiedere|reg;irr|irr|chieduto;chiesto||p_irr|un favore|
part|Hai ___ Marco alla festa?|Did you see Marco at the party?|vedere|reg;irr|irr|vedito;visto||p_irr|Marco|
part|Chi ha ___ l’America?|Who discovered America?|scoprire|reg;irr|irr|scoprito;scoperto||p_irr|l’America||B1
accordo|Maria è ___ ieri.|Maria left yesterday.|partire|noacc;acc|acc|partita;partito;partite|partita|c_essere|Maria è|
accordo|Le mie amiche sono ___ al cinema.|My friends (f) went to the cinema.|andare|noacc;acc|acc|andate;andati;andato|andate|c_essere|Le mie amiche|
accordo|Hai visto Giulia? Sì, l’ho ___ ieri.|Did you see Giulia? Yes, I saw her yesterday.|vedere|noacc;acc|acc|vista;visto;viste|vista|c_lo|l’ho|
accordo|Hai comprato le mele? Sì, le ho ___.|Did you buy the apples? Yes, I bought them.|comprare|noacc;acc|acc|comprate;comprato;comprati|comprate|c_lo|le ho|
accordo|Hai mangiato i biscotti? Sì, li ho ___ tutti.|Did you eat the biscuits? Yes, I ate them all.|mangiare|noacc;acc|acc|mangiati;mangiato;mangiate|mangiati|c_lo|li ho|
accordo|Quanti libri hai letto? Ne ho ___ tre.|How many books have you read? I’ve read three.|leggere|noacc;acc|acc|letti;letto;lette|letti|c_ne|Ne ho||B2
accordo|Maria ha ___ una torta.|Maria made a cake.|fare|noacc;acc|noacc|fatto;fatta||c_avere|Maria ha|
accordo|I bambini si sono ___ presto.|The children woke up early.|svegliarsi|noacc;acc|acc|svegliati;svegliato;svegliate|svegliati|r_rifl|si sono|
accordo|Io e Giulia ci siamo ___ a Roma.|Giulia and I (two women) met in Rome.|conoscersi|noacc;acc|acc|conosciute;conosciuto;conosciuti|conosciute|r_rifl|ci siamo|
accordo|Gli studenti hanno ___ l’esame.|The students passed the exam.|superare|noacc;acc|noacc|superato;superati||c_avere|hanno|
accordo|Le lettere? Le abbiamo ___ ieri.|The letters? We sent them yesterday.|spedire|noacc;acc|acc|spedite;spedito;spediti|spedite|c_lo|Le abbiamo|
accordo|Anna, sei ___ in centro?|Anna, have you been to the centre?|stare|noacc;acc|acc|stata;stato;state|stata|c_essere|sei|
doppio|Ieri ___ alzata alle sei.|Yesterday I (f) got up at six.|alzarsi|avere;essere|essere|mi ho;mi sono||r_rifl|alzata|
doppio|Non ___ voluto mangiare.|He didn’t want to eat.|volere|avere;essere|avere|ha;è||r_modali|mangiare|mangiare takes avere, so voluto does too.
doppio|Vi ___ divertiti alla festa?|Did you have fun at the party?|divertirsi|avere;essere|essere|avete;siete||r_rifl|divertiti|
doppio|Ci ___ visti ieri.|We saw each other yesterday.|vedersi|avere;essere|essere|abbiamo;siamo||r_rifl|visti|
doppio|Le vacanze ___ in fretta.|The holidays went by quickly.|passare|avere;essere|essere|hanno passato;sono passate||a_doppio|in fretta|No object: essere.
doppio|___ un’estate bellissima.|We spent a wonderful summer.|passare (noi)|avere;essere|avere|Abbiamo passato;Siamo passati||a_doppio|un’estate|With an object: avere.
doppio|Il corso ___ ieri.|The course ended yesterday.|finire|avere;essere|essere|ha finito;è finito||a_doppio|Il corso|
doppio|___ il lavoro?|Have you finished the work?|finire (tu)|avere;essere|avere|Hai finito;Sei finito||a_doppio|il lavoro|
doppio|Si ___ lavato le mani.|He washed his hands.|lavarsi|avere;essere|essere|ha;è||r_rifl|lavato|
doppio|Lo spettacolo ___ alle nove.|The show started at nine.|cominciare|avere;essere|essere|ha cominciato;è cominciato||a_doppio|Lo spettacolo|
doppio|Il prezzo della benzina ___.|The price of petrol has gone up.|aumentare|avere;essere|essere|ha aumentato;è aumentato||a_doppio|Il prezzo||B2
`
});
