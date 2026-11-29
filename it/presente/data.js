/* Presente: regular -are, -ere, -ire verbs, -isc- verbs, irregular verbs and reflexive verbs.
   Format: see shared/lines.js. */
buildLine({
  id: 'it-pres', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right', autoParallel: true, labels: true,
  kinds: ['are', 'ere', 'ire'],
  topics: {
    reg: 'Verbi regolari · -are, -ere, -ire',
    isc: 'Verbi in -isc- · capisco, finisci, preferiscono',
    irr: 'Verbi irregolari · vado, faccio, vengo, posso',
    rifl: 'Verbi riflessivi · mi alzo, ci vediamo'
  },
  levels: { reg: 'A1', isc: 'A2', irr: 'A1', rifl: 'A2' },
  opts: {
    are: { name: '-are · -are verbs', use: 'parlare: parlo, parli, parla, parliamo, parlate, parlano' },
    ere: { name: '-ere · -ere verbs', use: 'prendere: prendo, prendi, prende, prendiamo, prendete, prendono' },
    ire: { name: '-ire · -ire verbs (no -isc-)', use: 'dormire: dormo, dormi, dorme, dormiamo, dormite, dormono; also aprire, partire, sentire, offrire. In -isc- verbs the noi and voi forms follow this pattern too' },
    isc: { name: '-ire con -isc- · -ire verbs with -isc-', use: 'capire: capisco, capisci, capisce, capiamo, capite, capiscono: -isc- only in io, tu, lui/lei and loro' },
    irr: { name: 'irregolare · irregular', use: 'essere, avere, andare, fare, venire, stare, dare, dire, bere, uscire, volere, potere, dovere, sapere, rimanere: learn their forms' },
    rifl: { name: 'riflessivo · reflexive', use: 'mi, ti, si, ci, vi, si before the verb: mi alzo, ti chiami, ci vediamo' },
    non: { name: 'non riflessivo · not reflexive', use: 'the action is done to someone or something else: lavo la macchina, sveglio mio figlio' }
  },
  rules: {
    r_are: ['-are verbs', 'parlare: parlo, parli, parla, parliamo, parlate, parlano. Stress the stem in io, tu, lui and loro (pàrlano).', 'Io lavoro in un ufficio.'],
    r_ere: ['-ere verbs', 'prendere: prendo, prendi, prende, prendiamo, prendete, prendono. Only lui/lei (-e) and voi (-ete) differ from -are.', 'Loro vivono a Milano.'],
    r_ire: ['-ire verbs', 'dormire: dormo, dormi, dorme, dormiamo, dormite, dormono. Like -ere, except voi -ite.', 'A che ora apre il negozio?'],
    r_ciare: ['-ciare, -giare: one i', 'Verbs in -ciare and -giare drop the i before another i: mangiare → mangi, mangiamo (not mangii); cominciare → cominci, cominciamo.', 'Tu mangi la carne?'],
    r_care: ['-care, -gare: add h', 'Verbs in -care and -gare add h before i to keep the hard sound: pagare → paghi, paghiamo; cercare → cerchi, cerchiamo.', 'Paghi tu il conto?'],
    isc_yes: ['-isc- verbs', 'Many -ire verbs add -isc- in io, tu, lui/lei and loro: capisco, capisci, capisce, capiscono; finire, preferire, pulire, spedire, costruire.', 'Non capisco.'],
    isc_noi: ['No -isc- in noi and voi', 'The noi and voi forms of -isc- verbs are regular: capiamo, capite; finiamo, finite.', 'Finiamo alle sette.'],
    isc_no: ['Verbs without -isc-', 'Some common -ire verbs never take -isc-: aprire, dormire, partire, sentire, seguire, offrire, servire, vestire.', 'Il bambino apre la porta.'],
    irr_essere: ['essere and avere', 'essere: sono, sei, è, siamo, siete, sono. avere: ho, hai, ha, abbiamo, avete, hanno (h is silent).', 'Loro sono stanchi. Avete fame?'],
    irr_andare: ['andare, fare, stare, dare', 'andare: vado, vai, va, andiamo, andate, vanno. fare: faccio, fai, fa, facciamo, fate, fanno. stare: sto, stai, sta … dare: do, dai, dà …', 'Stasera vado al cinema.'],
    irr_venire: ['venire, uscire, dire, rimanere', 'venire: vengo, vieni, viene, veniamo, venite, vengono. uscire: esco, esci, esce, usciamo, uscite, escono. dire: dico, dici, dice, diciamo, dite, dicono. rimanere: rimango … rimangono.', 'Vieni con noi?'],
    irr_modali: ['volere, potere, dovere, sapere', 'volere: voglio, vuoi, vuole, vogliamo, volete, vogliono. potere: posso, puoi, può … dovere: devo, devi, deve … sapere: so, sai, sa, sappiamo, sapete, sanno.', 'Non posso uscire.'],
    irr_bere: ['bere: bev-', 'bere works from the old stem bev-: bevo, bevi, beve, beviamo, bevete, bevono.', 'Che cosa bevete?'],
    rf_form: ['Reflexive verbs: mi, ti, si, ci, vi, si', 'The reflexive pronoun goes before the verb: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano.', 'Mi alzo alle sette.'],
    rf_reciproco: ['ci, vi, si: each other', 'In the plural the reflexive often means “each other”: ci vediamo (we see each other), si sposano.', 'Ci vediamo in piazza.'],
    rf_non: ['Not reflexive when the action is done to someone else', 'The same verb without a pronoun acts on someone or something else: lavo la macchina (but mi lavo), sveglio mio figlio (but mi sveglio).', 'Lavo la macchina.']
  },
  data: `
reg|Io ___ in un ufficio.|I work in an office.|lavorare|are;ere;ire|are|lavoro;lavora;lavori;lavorano|lavoro|r_are|Io|
reg|Noi ___ la TV la sera.|We watch TV in the evening.|guardare|are;ere;ire|are|guardiamo;guardate;guardano;guardamo|guardiamo|r_are|Noi|
reg|Tu ___ molto bene.|You sing very well.|cantare|are;ere;ire|are|canti;canta;cante;cantate|canti|r_are|Tu|
reg|Loro ___ a Milano.|They live in Milan.|vivere|are;ere;ire|ere|vivono;vivano;viveno;vivete|vivono|r_ere|Loro|
reg|Voi ___ il giornale?|Do you read the newspaper?|leggere|are;ere;ire|ere|leggete;leggite;leggiamo;leggate|leggete|r_ere|Voi|
reg|Lei ___ molte email.|She writes a lot of emails.|scrivere|are;ere;ire|ere|scrive;scriva;scrivi;scriviamo|scrive|r_ere|Lei|
reg|A che ora ___ il negozio?|What time does the shop open?|aprire|are;ere;ire|ire|apre;apra;aprisce;aprono|apre|r_ire|il negozio|
reg|La domenica ___ fino alle nove.|On Sundays I sleep until nine.|dormire (io)|are;ere;ire|ire|dormo;dormisco;dorma;dormi|dormo|r_ire|La domenica|
reg|Voi ___ il treno o l’aereo?|Are you taking the train or the plane?|prendere|are;ere;ire|ere|prendete;prendite;prendiamo;prendono|prendete|r_ere|Voi|
reg|Tu ___ la musica?|Can you hear the music?|sentire|are;ere;ire|ire|senti;sente;senta;sentisci|senti|r_ire|Tu|
reg|Noi ___ domani mattina.|We leave tomorrow morning.|partire|are;ere;ire|ire|partiamo;partite;partono;partisciamo|partiamo|r_ire|Noi|
reg|Tu ___ la carne?|Do you eat meat?|mangiare|are;ere;ire|are|mangi;mangii;mangia;mangiate|mangi|r_ciare|Tu||A2
reg|Noi ___ i compiti adesso.|We’re starting our homework now.|cominciare|are;ere;ire|are|cominciamo;comincimo;cominciiamo|cominciamo|r_ciare|Noi||A2
reg|Tu ___ il conto?|Are you paying the bill?|pagare|are;ere;ire|are|paghi;pagi;paga;paghe|paghi|r_care|Tu||A2
reg|Che cosa ___?|What are you looking for?|cercare (tu)|are;ere;ire|are|cerchi;cerci;cerca;cercate|cerchi|r_care|Che cosa||A2
isc|Scusi, non ___.|Sorry, I don’t understand.|capire (io)|ire;isc|isc|capo;capisco||isc_yes|non|
isc|A che ora ___ di lavorare?|What time do you finish work?|finire (tu)|ire;isc|isc|fini;finisci||isc_yes|A che ora|
isc|Loro ___ il mare.|They prefer the sea.|preferire|ire;isc|isc|preferono;preferiscono||isc_yes|Loro|
isc|Noi ___ alle sette.|We finish at seven.|finire|ire;isc|ire|finiamo;finisciamo||isc_noi|Noi|noi: no -isc-.
isc|Voi ___ bene l’italiano.|You understand Italian well.|capire|ire;isc|ire|capite;capiscete||isc_noi|Voi|voi: no -isc-.
isc|Il sabato Paolo ___ la casa.|On Saturdays Paolo cleans the house.|pulire|ire;isc|isc|pule;pulisce||isc_yes|Paolo|
isc|Il bambino ___ la porta.|The child opens the door.|aprire|ire;isc|ire|apre;aprisce||isc_no|Il bambino|aprire never takes -isc-.
isc|Io ___ la mia camera ogni settimana.|I clean my room every week.|pulire|ire;isc|isc|pulo;pulisco||isc_yes|Io|
isc|Tu ___ il tè o il caffè?|Do you prefer tea or coffee?|preferire|ire;isc|isc|preferi;preferisci||isc_yes|Tu|
isc|Loro ___ alle sei.|They leave at six.|partire|ire;isc|ire|partono;partiscono||isc_no|Loro|
isc|Noi ___ la cena stasera.|We’re paying for dinner tonight.|offrire|ire;isc|ire|offriamo;offrisciamo||isc_no|Noi|
isc|Lei ___ il pacco oggi.|She’s sending the parcel today.|spedire|ire;isc|isc|spede;spedisce||isc_yes|Lei||B1
isc|Tu ___ bene la notte?|Do you sleep well at night?|dormire|ire;isc|ire|dormi;dormisci||isc_no|Tu|
irr|Stasera ___ al cinema.|Tonight I’m going to the cinema.|andare (io)|are;irr|irr|ando;vado;vaio||irr_andare|Stasera|
irr|Oggi ___ la spesa.|Today we’re doing the shopping.|fare (noi)|are;irr|irr|fariamo;facciamo;faciamo|facciamo|irr_andare|Oggi|
irr|Tu ___ con noi?|Are you coming with us?|venire|ire;irr|irr|veni;vieni;venisci|vieni|irr_venire|con noi|
irr|Loro ___ stanchi.|They are tired.|essere|ere;irr|irr|essono;sono;siamo|sono|irr_essere|Loro|
irr|Voi ___ fame?|Are you hungry?|avere|ere;irr|irr|avete;abete;hate|avete|irr_essere|fame|avere is irregular, but voi looks regular.
irr|Stasera non ___ uscire.|I can’t go out tonight.|potere (io)|ere;irr|irr|poto;posso;può|posso|irr_modali|uscire|
irr|Tu ___ dove abita Marco?|Do you know where Marco lives?|sapere|ere;irr|irr|sapi;sai;sei|sai|irr_modali|dove abita|
irr|Che cosa ___?|What are you drinking?|bere (voi)|ere;irr|irr|berete;bevete;bete|bevete|irr_bere|Che cosa|
irr|Io ___ sempre la verità.|I always tell the truth.|dire|ire;irr|irr|diro;dico;dice|dico|irr_venire|la verità|
irr|Loro ___ uscire.|They want to go out.|volere|ere;irr|irr|volono;vogliono;vuole|vogliono|irr_modali|uscire|
irr|Stasera ___ a casa.|Tonight I’m staying at home.|rimanere (io)|ere;irr|irr|rimano;rimango;rimanno|rimango|irr_venire|a casa||B1
irr|La mattina ___ alle otto.|In the morning I go out at eight.|uscire (io)|ire;irr|irr|usco;esco;uscio|esco|irr_venire|La mattina|
irr|Come ___?|How are you?|stare (tu)|are;irr|irr|sti;stai;sta|stai|irr_andare|Come|
irr|Lui ___ il libro a sua madre.|He gives the book to his mother.|dare|are;irr|irr|da;dà;dai|dà|irr_andare|il libro|dà (gives) has an accent; da (from) doesn’t.|A2
irr|Domani ___ lavorare.|Tomorrow I have to work.|dovere (io)|ere;irr|irr|dovo;devo;deve|devo|irr_modali|lavorare|
rifl|___ alle sette.|I get up at seven.|alzarsi (io)|rifl;non|rifl|Mi alzo;Alzo;Si alzo|Mi alzo|rf_form|alle sette|
rifl|Come ___?|What’s your name?|chiamarsi (tu)|rifl;non|rifl|ti chiami;chiami;si chiami|ti chiami|rf_form|Come|
rifl|___ in piazza alle otto.|We’ll meet in the square at eight.|vedersi (noi)|rifl;non|rifl|Ci vediamo;Vediamo;Si vediamo|Ci vediamo|rf_reciproco|in piazza|
rifl|Marco e Giulia ___ a giugno.|Marco and Giulia are getting married in June.|sposarsi|rifl;non|rifl|si sposano;sposano;ci sposano|si sposano|rf_reciproco|a giugno|
rifl|Voi ___ la doccia la mattina?|Do you shower in the morning?|farsi|rifl;non|rifl|vi fate;fate;si fate|vi fate|rf_form|Voi|
rifl|Lei ___ molto alle feste.|She has a lot of fun at parties.|divertirsi|rifl;non|rifl|si diverte;diverte;si divertisce|si diverte|rf_form|alle feste|
rifl|Ogni sera ___ i denti.|Every evening I brush my teeth.|lavarsi (io)|rifl;non|rifl|mi lavo;lavo;si lavo|mi lavo|rf_form|i denti|
rifl|Tu ___ sempre!|You’re always complaining!|lamentarsi|rifl;non|rifl|ti lamenti;lamenti;si lamenti|ti lamenti|rf_form|sempre||B1
rifl|Il sabato ___ la macchina.|On Saturdays I wash the car.|lavare (io)|rifl;non|non|mi lavo;lavo||rf_non|la macchina|The car is washed, not me.
rifl|La mattina ___ presto.|In the morning we wake up early.|svegliarsi (noi)|rifl;non|rifl|ci svegliamo;svegliamo||rf_form|presto|
rifl|Alle sette ___ mio figlio.|At seven I wake my son.|svegliare (io)|rifl;non|non|mi sveglio;sveglio||rf_non|mio figlio|
`
});
