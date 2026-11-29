/* Imperfetto o passato prossimo: habits and descriptions or single events, background and interruption,
   and the trapassato prossimo. Format: see shared/lines.js. */
buildLine({
  id: 'it-imp', step1: 'Which tense?', step1Short: 'Tense', scoreLabel: 'Tenses right', autoParallel: true, labels: true,
  kinds: ['pp', 'imp', 'trap'],
  topics: {
    abit: 'Abitudini e descrizioni · Habits, descriptions or one event',
    sfondo: 'Sfondo ed evento · Background and interruption',
    trap: 'Trapassato prossimo · Before another past event'
  },
  levels: { abit: 'A2', sfondo: 'B1', trap: 'B1' },
  opts: {
    pp: { name: 'passato prossimo · perfect', use: 'a single, finished event, or one with a set length: ieri ho visto un film, ho vissuto lì cinque anni' },
    imp: { name: 'imperfetto · imperfect', use: 'habits (di solito, ogni estate, da bambino), descriptions, age, time and weather, feelings, and an action in progress (mentre …)' },
    trap: { name: 'trapassato prossimo · past perfect', use: 'something that had already happened before another past event: era già partito, avevo mangiato' }
  },
  rules: {
    i_abit: ['Habits: imperfetto', 'What used to happen, again and again: da bambino giocavo al parco, ogni estate andavamo al mare, di solito mi alzavo alle sette.', 'Da bambino giocavo sempre al parco.'],
    i_descr: ['Descriptions, age, weather: imperfetto', 'Describing people, places, the weather, the time and how someone felt: la casa era grande, aveva i capelli bianchi, faceva freddo, avevo 18 anni.', 'Faceva freddo e nevicava.'],
    i_evento: ['One event: passato prossimo', 'A single, finished event, often with ieri, l’anno scorso, una volta, all’improvviso: ieri ho visto un film, l’anno scorso siamo andati in Grecia.', 'Sabato scorso ho fatto una torta.'],
    s_mentre: ['mentre + imperfetto: the background', 'An action in progress, often after mentre, is imperfetto; the event that interrupts it is passato prossimo.', 'Mentre facevo la doccia, è suonato il telefono.'],
    s_due: ['Two actions at the same time: both imperfetto', 'Two actions going on together are both in the imperfetto: mentre i bambini giocavano, io cucinavo.', 'Mentre i bambini giocavano, io cucinavo.'],
    s_durata: ['A set length of time: passato prossimo', 'Even if it lasted long, a finished period with a stated length is passato prossimo: sono stato tre ore in biblioteca, ho vissuto in Germania cinque anni.', 'Ho vissuto in Germania per cinque anni.'],
    s_stato: ['Reasons and states: imperfetto', 'The reason or state behind an event (avevo mal di testa, ero stanco, volevo, sapevo) is imperfetto.', 'Non sono uscito perché avevo mal di testa.'],
    t_prima: ['trapassato: before another past event', 'avere or essere in the imperfetto + participle: avevo mangiato, era partito. It shows what had already happened before the main past event.', 'Quando sono arrivato, il treno era già partito.'],
    t_non: ['Not every earlier event needs the trapassato', 'If the events are told in order, the passato prossimo is enough: ieri ho visto un film. The trapassato is for stepping back in time.', 'Ieri ho visto un film che avevo già visto.']
  },
  data: `
abit|Da bambino ___ sempre al parco.|As a child I always played in the park.|giocare (io)|pp;imp|imp|ho giocato;giocavo||i_abit|Da bambino|
abit|Quando ero piccola, ___ a Napoli.|When I was little, I lived in Naples.|abitare (io)|pp;imp|imp|ho abitato;abitavo||i_abit|ero piccola|
abit|Ieri sera ___ un bel film.|Last night I watched a good film.|vedere (io)|pp;imp|pp|ho visto;vedevo||i_evento|Ieri sera|
abit|La casa ___ grande e luminosa.|The house was big and bright.|essere|pp;imp|imp|è stata;era||i_descr|grande e luminosa|
abit|Ogni estate ___ al mare.|Every summer we went to the seaside.|andare (noi)|pp;imp|imp|siamo andati;andavamo||i_abit|Ogni estate|
abit|L’anno scorso ___ in Grecia.|Last year we went to Greece.|andare (noi)|pp;imp|pp|siamo andati;andavamo||i_evento|L’anno scorso|
abit|Mio nonno ___ i capelli bianchi.|My grandfather had white hair.|avere|pp;imp|imp|ha avuto;aveva||i_descr|i capelli bianchi|
abit|Sabato scorso ___ una torta.|Last Saturday I made a cake.|fare (io)|pp;imp|pp|ho fatto;facevo||i_evento|Sabato scorso|
abit|___ freddo e nevicava.|It was cold and snowing.|fare|pp;imp|imp|Ha fatto;Faceva||i_descr|nevicava|
abit|Una volta ___ Giulia in treno.|Once I met Giulia on the train.|incontrare (io)|pp;imp|pp|ho incontrato;incontravo||i_evento|Una volta|
abit|Di solito ___ alle sette.|I usually got up at seven.|alzarsi (io)|pp;imp|imp|mi sono alzato;mi alzavo||i_abit|Di solito|
abit|Ieri ___ alle sei.|Yesterday I got up at six.|alzarsi (io)|pp;imp|pp|mi sono alzato;mi alzavo||i_evento|Ieri|
abit|Da giovane mio padre ___ molto.|When he was young, my father used to travel a lot.|viaggiare|pp;imp|imp|ha viaggiato;viaggiava||i_abit|Da giovane|
sfondo|Mentre ___ la doccia, è suonato il telefono.|While I was having a shower, the phone rang.|fare (io)|pp;imp|imp|ho fatto;facevo||s_mentre|Mentre|
sfondo|Mentre leggevo, ___ la luce.|While I was reading, the power went off.|andare via|pp;imp|pp|è andata via;andava via||s_mentre|Mentre leggevo|
sfondo|___ a casa quando ha cominciato a piovere.|We were going home when it started to rain.|tornare (noi)|pp;imp|imp|Siamo tornati;Tornavamo||s_mentre|quando ha cominciato|
sfondo|Quando sono arrivato, Marco ___.|When I arrived, Marco was sleeping.|dormire|pp;imp|imp|ha dormito;dormiva||s_mentre|Quando sono arrivato|
sfondo|Ieri ___ tre ore in biblioteca.|Yesterday I spent three hours in the library.|stare (io)|pp;imp|pp|sono stato;stavo||s_durata|tre ore|
sfondo|___ in Germania per cinque anni.|I lived in Germany for five years.|vivere (io)|pp;imp|pp|Ho vissuto;Vivevo||s_durata|per cinque anni|
sfondo|Non sono uscito perché ___ mal di testa.|I didn’t go out because I had a headache.|avere (io)|pp;imp|imp|ho avuto;avevo||s_stato|perché|
sfondo|Quando ___ diciotto anni, ho preso la patente.|When I was eighteen, I got my driving licence.|avere (io)|pp;imp|imp|ho avuto;avevo||i_descr|diciotto anni|Age is imperfetto.
sfondo|Mentre i bambini ___, io cucinavo.|While the children were playing, I was cooking.|giocare|pp;imp|imp|hanno giocato;giocavano||s_due|io cucinavo|
sfondo|All’improvviso ___ un rumore.|Suddenly we heard a noise.|sentire (noi)|pp;imp|pp|abbiamo sentito;sentivamo||i_evento|All’improvviso|
sfondo|___ chiamarti, ma non avevo il tuo numero.|I wanted to call you, but I didn’t have your number.|volere (io)|pp;imp|imp|Ho voluto;Volevo||s_stato|non avevo|
sfondo|Ieri ho saputo che ___ malato.|Yesterday I found out that you were ill.|essere (tu)|pp;imp|imp|sei stato;eri||s_stato|ho saputo che|
sfondo|Quando ho aperto la porta, ___ a piovere.|When I opened the door, it started to rain.|cominciare|pp;imp|pp|ha cominciato;cominciava||i_evento|ho aperto|
trap|Quando sono arrivato alla stazione, il treno ___ già.|When I got to the station, the train had already left.|partire|pp;imp;trap|trap|è partito;partiva;era partito||t_prima|già|
trap|Non avevo fame perché ___ tardi.|I wasn’t hungry because I had eaten late.|mangiare (io)|pp;imp;trap|trap|ho mangiato;mangiavo;avevo mangiato||t_prima|Non avevo fame|
trap|Ho ritrovato le chiavi che ___ la settimana prima.|I found the keys I had lost the week before.|perdere (io)|pp;imp;trap|trap|ho perso;perdevo;avevo perso||t_prima|la settimana prima|
trap|Era stanca perché non ___ bene.|She was tired because she hadn’t slept well.|dormire|pp;imp;trap|trap|ha dormito;dormiva;aveva dormito||t_prima|Era stanca|
trap|Quando siamo arrivati, la festa ___ già.|When we arrived, the party had already ended.|finire|pp;imp;trap|trap|è finita;finiva;era finita||t_prima|già|
trap|Gli ho chiesto se ___ mai a Roma.|I asked him whether he had ever been to Rome.|essere|pp;imp;trap|trap|è stato;era;era stato||t_prima|ho chiesto|
trap|Ieri ___ un film che avevo già visto.|Yesterday I watched a film I had already seen.|vedere (io)|pp;imp;trap|pp|ho visto;vedevo;avevo visto||t_non|Ieri|
trap|Sono uscito perché ___ i compiti.|I went out because I had finished my homework.|finire (io)|pp;imp;trap|trap|ho finito;finivo;avevo finito||t_prima|Sono uscito|
trap|Prima di quel viaggio non ___ mai il sushi.|Before that trip I had never eaten sushi.|mangiare (io)|pp;imp;trap|trap|ho mangiato;mangiavo;avevo mangiato||t_prima|Prima di quel viaggio||B2
`
});
