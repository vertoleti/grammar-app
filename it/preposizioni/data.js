/* Preposizioni: a, in, da, di, su with places and times, the articulated forms (del, al, nel, sul, dal),
   and verbs followed by a or di. Format: see shared/lines.js. */
buildLine({
  id: 'it-prep', step1: 'Which preposition?', step1Short: 'Preposition', scoreLabel: 'Prepositions right', autoParallel: true, labels: true,
  kinds: ['a', 'in', 'da'],
  topics: {
    luogo: 'Dove? · Places: a Roma, in Italia, dal medico',
    art: 'Preposizioni articolate · del, al, nel, sul, dal',
    tempo: 'Quando? Da quanto? · Time: da, per, tra, alle',
    verbi: 'Verbo + a / di · Verbs followed by a or di'
  },
  levels: { luogo: 'A1', art: 'A2', tempo: 'A2', verbi: 'B1' },
  opts: {
    a: { name: 'a · a', use: 'cities (a Roma), a casa, a scuola, a teatro, al cinema, al mare; clock time (alle otto); the person you give or say something to; before an infinitive after cominciare, riuscire, aiutare' },
    in: { name: 'in · in', use: 'countries and regions (in Italia), places in -ia, -teca, -ficio (in banca, in biblioteca, in ufficio), in montagna, in centro; years with the article (nel 2020)' },
    da: { name: 'da · da', use: 'to or at someone’s place (da Marco, dal medico); where you come from (vengo da Milano); since or for, with the present (studio da due anni)' },
    di: { name: 'di · di', use: 'of, possession (il libro di Marco); city of origin (sono di Napoli); parts of the day (di sera); before an infinitive after finire, smettere, decidere, sperare' },
    su: { name: 'su · su', use: 'on, on top of (sul tavolo); about a topic (un libro sulla guerra)' },
    per: { name: 'per · per', use: 'a period that is over or planned (per due anni, per una settimana); for, in order to' },
    tra: { name: 'tra / fra · tra / fra', use: 'in (from now): tra due giorni; between' }
  },
  rules: {
    l_citta: ['a + city, in + country', 'Cities take a, countries, regions and large islands take in: a Roma, a Parigi; in Italia, in Toscana, in Sicilia.', 'Abito a Roma. Abito in Italia.'],
    l_in: ['in + shops, offices and many places', 'Places ending in -ia, -teca, -ficio and many others take in, without an article: in banca, in farmacia, in biblioteca, in ufficio, in montagna, in centro, in piscina.', 'Lavoro in banca.'],
    l_a: ['a + casa, scuola, teatro; al cinema, al mare', 'Fixed places with a: a casa, a scuola, a teatro, a letto; with the article: al cinema, al mare, al ristorante, al bar, all’università.', 'Andiamo al cinema.'],
    l_da: ['da + a person', 'Going to or being at a person’s place or a professional is da (+ article): da Marco, da mia nonna, dal medico, dal parrucchiere.', 'Vado dal medico.'],
    l_origin: ['Origin: sono di, vengo da', 'Where you are from: essere di + city (sono di Napoli). Where you are coming from: venire da (vengo da Milano, vengo dagli Stati Uniti).', 'Sono di Napoli. Vengo da Milano.'],
    l_plural: ['Plural countries take the article', 'Countries with a plural or article-bearing name keep the article: negli Stati Uniti, nei Paesi Bassi.', 'Andate negli Stati Uniti?'],
    p_art: ['a, di, da, in, su merge with the article', 'a, di, da, in, su join the definite article: al, allo, alla, all’, ai, agli, alle; del …; dal …; nel …; sul …. con and per usually don’t.', 'Il gatto dorme sul divano. Le chiavi sono nella borsa.'],
    p_fam: ['No article before singular family + possessive', 'mia sorella, tuo padre: singular family words with a possessive take no article, so the preposition stays simple: a mia sorella, con tuo padre (but alla mia sorellina, ai miei genitori).', 'Telefono a mia sorella.'],
    p_ore: ['Clock time: alle, all’', 'At a time is a + article: alle otto, alle nove e mezza, all’una, a mezzogiorno.', 'Il negozio apre alle nove.'],
    t_da: ['da + present: since, for (still going on)', 'For something that started in the past and is still true, Italian uses the present + da: Studio italiano da due anni. Abito qui dal 2019.', 'Studio italiano da due anni.'],
    t_per: ['per: a finished or planned period', 'per gives a duration that is over or planned: Ho studiato per due anni. Resto per una settimana.', 'Sono stato a Parigi per una settimana.'],
    t_tra: ['tra / fra: in (from now)', 'tra (or fra, the same) gives the time until something happens: tra due giorni, fra un’ora.', 'Partiamo tra una settimana.'],
    t_in: ['Years and months: nel 2020, a / in maggio', 'Years take in + article: nel 1995, nel 2020. Seasons: in estate (d’estate). Months: a maggio or in maggio.', 'Sono nato nel 1995.'],
    t_di: ['di sera, di mattina: habitually', 'di + part of the day or season means “in the …, usually”: di mattina, di sera, d’estate.', 'Di sera esco con gli amici.'],
    v_a: ['Verbs + a + infinitive', 'cominciare, continuare, riuscire, aiutare, provare, imparare, abituarsi, andare, venire take a before an infinitive.', 'Ho cominciato a studiare. Non riesco a dormire.'],
    v_di: ['Verbs + di + infinitive', 'finire, smettere, decidere, dimenticare, sperare, sognare, cercare, credere (= think), avere bisogno di take di.', 'Ho smesso di fumare. Spero di vederti.'],
    v_obj: ['Verbs + a or in + a noun', 'pensare a (think about), credere a (believe something or someone’s words), credere in (believe in), partecipare a, rinunciare a.', 'Penso spesso a te. Credo in te.']
  },
  data: `
luogo|Abito ___ Roma.|I live in Rome.|city|a;in;da|a|a;in;da||l_citta|Roma|
luogo|Abito ___ Italia.|I live in Italy.|country|a;in;da|in|a;in;da||l_citta|Italia|
luogo|Stasera vado ___ Marco.|Tonight I’m going to Marco’s.|a person’s place|a;in;da|da|a;in;da||l_da|Marco|
luogo|Domani vado ___ medico.|Tomorrow I’m going to the doctor’s.|il medico|a;in;da|da|al;nel;dal||l_da|medico|
luogo|Lavoro ___ banca.|I work in a bank.|banca|a;in;da|in|a;in;da||l_in|banca|
luogo|I bambini sono ___ scuola.|The children are at school.|scuola|a;in;da|a|a;in;da||l_a|scuola|
luogo|Andiamo ___ cinema stasera?|Shall we go to the cinema tonight?|il cinema|a;in;da|a|al;nel;dal||l_a|cinema|
luogo|D’estate andiamo ___ mare.|In summer we go to the seaside.|il mare|a;in;da|a|al;nel;dal||l_a|mare|
luogo|D’inverno andiamo ___ montagna.|In winter we go to the mountains.|montagna|a;in;da|in|a;in;da||l_in|montagna|
luogo|Stasera resto ___ casa.|Tonight I’m staying at home.|casa|a;in;da|a|a;in;da||l_a|casa|
luogo|Stasera ceniamo ___ ristorante.|Tonight we’re having dinner at a restaurant.|il ristorante|a;in;da|a|al;nel;dal||l_a|ristorante|
luogo|Vengo ___ Milano.|I’m coming from Milan.|origin|a;di;da|da|a;di;da||l_origin|Vengo|
luogo|Sono ___ Napoli.|I’m from Naples.|origin|a;di;da|di|a;di;da||l_origin|Sono|
luogo|Devo andare ___ farmacia.|I have to go to the chemist’s.|farmacia|a;in;da|in|a;in;da||l_in|farmacia|
luogo|Andate ___ Stati Uniti quest’estate?|Are you going to the United States this summer?|gli Stati Uniti|a;in;da|in|agli;negli;dagli||l_plural|Stati Uniti||B1
art|Il gatto dorme ___ divano.|The cat is sleeping on the sofa.|il divano|in;su;a|su|nel;sul;al||p_art|dorme|
art|Le chiavi sono ___ borsa.|The keys are in the bag.|la borsa|in;su;di|in|nella;sulla;della||p_art|borsa|
art|Questa è la macchina ___ professore.|This is the teacher’s car.|il professore|di;da;a|di|del;dal;al||p_art|la macchina|
art|Ho dato il libro ___ studenti.|I gave the book to the students.|gli studenti|a;di;da|a|agli;degli;dagli||p_art|Ho dato|
art|Il treno parte ___ binario 3.|The train leaves from platform 3.|il binario|a;da;di|da|al;dal;del||p_art|parte|
art|Il prezzo ___ biglietti è aumentato.|The price of the tickets has gone up.|i biglietti|di;a;da|di|dei;ai;dai||p_art|Il prezzo|
art|Ci sono molti libri ___ scaffale.|There are lots of books on the shelf.|lo scaffale|su;in;a|su|sullo;nello;allo||p_art|libri|
art|Telefono ___ mia sorella ogni sera.|I call my sister every evening.|mia sorella|a;di;da|a|a;alla;dalla|a|p_fam|mia sorella|Singular family word + possessive: no article.|B1
art|Il negozio apre ___ nove.|The shop opens at nine.|le nove|a;da;in|a|alle;dalle;nelle||p_ore|apre|
art|Parliamo ___ vacanze.|Let’s talk about the holidays.|le vacanze|di;da;a|di|delle;dalle;alle||p_art|Parliamo|
art|I bambini giocano ___ giardino.|The children are playing in the garden.|il giardino|in;a;su|in|nel;al;sul||p_art|giocano|
art|Esco ___ ufficio alle sei.|I leave the office at six.|l’ufficio|da;di;in|da|dall’;dell’;nell’||p_art|Esco|
art|Ho messo il vino ___ frigo.|I put the wine in the fridge.|il frigo|in;su;a|in|nel;sul;al||p_art|messo|
tempo|Studio italiano ___ due anni.|I’ve been studying Italian for two years.|still studying|da;per;tra|da|da;per;tra||t_da|Studio|
tempo|Ho studiato italiano ___ due anni, poi ho smesso.|I studied Italian for two years, then I stopped.|finished|da;per;tra|per|da;per;tra||t_per|Ho studiato|
tempo|Partiamo ___ una settimana.|We leave in a week.|from now|da;per;tra|tra|da;per;tra||t_tra|Partiamo|
tempo|Il film comincia ___ otto.|The film starts at eight.|le otto|a;in;da|a|alle;nelle;dalle||p_ore|comincia|
tempo|Sono nato ___ 1995.|I was born in 1995.|il 1995|a;in;di|in|al;nel;del||t_in|nato|
tempo|___ sera esco con gli amici.|In the evening I go out with friends.|usually|a;in;di|di|A;In;Di||t_di|esco|
tempo|Abito a Bologna ___ 2019.|I’ve lived in Bologna since 2019.|il 2019|da;in;per|da|dal;nel;per il||t_da|Abito|
tempo|Sono stato a Parigi ___ una settimana.|I was in Paris for a week.|over|da;per;tra|per|da;per;tra||t_per|Sono stato|
tempo|Torno ___ dieci minuti.|I’ll be back in ten minutes.|from now|da;per;tra|tra|da;per;tra||t_tra|Torno|
tempo|Lavoro qui ___ marzo.|I’ve been working here since March.|since|da;per;tra|da|da;per;tra||t_da|Lavoro qui|
tempo|Ci vediamo ___ mezzogiorno.|See you at noon.|mezzogiorno|a;in;da|a|a;in;da||p_ore|Ci vediamo|
verbi|Ho cominciato ___ studiare l’italiano.|I started studying Italian.|cominciare|a;di;in|a|a;di;in||v_a|cominciato|
verbi|Ho smesso ___ fumare.|I’ve stopped smoking.|smettere|a;di;in|di|a;di;in||v_di|smesso|
verbi|Penso spesso ___ te.|I often think about you.|pensare|a;di;in|a|a;di;in||v_obj|Penso|
verbi|Credo ___ te.|I believe in you.|credere|a;di;in|in|a;di;in||v_obj|Credo|
verbi|Abbiamo deciso ___ partire.|We’ve decided to leave.|decidere|a;di;in|di|a;di;in||v_di|deciso|
verbi|Mi aiuti ___ portare le valigie?|Will you help me carry the suitcases?|aiutare|a;di;in|a|a;di;in||v_a|aiuti|
verbi|Ho dimenticato ___ chiudere la porta.|I forgot to lock the door.|dimenticare|a;di;in|di|a;di;in||v_di|dimenticato|
verbi|Non riesco ___ dormire.|I can’t get to sleep.|riuscire|a;di;in|a|a;di;in||v_a|riesco|
verbi|Ho bisogno ___ aiuto.|I need help.|avere bisogno|a;di;in|di|a;di;in||v_di|bisogno|
verbi|Prova ___ chiamarlo più tardi.|Try calling him later.|provare|a;di;in|a|a;di;in||v_a|Prova|
verbi|Sogno ___ vivere al mare.|I dream of living by the sea.|sognare|a;di;in|di|a;di;in||v_di|Sogno|
verbi|Continua ___ piovere.|It keeps raining.|continuare|a;di;in|a|a;di;in||v_a|Continua|
verbi|Spero ___ vederti presto.|I hope to see you soon.|sperare|a;di;in|di|a;di;in||v_di|Spero|
verbi|Mi sono abituato ___ alzarmi presto.|I’ve got used to getting up early.|abituarsi|a;di;in|a|a;di;in||v_a|abituato|
`
});
