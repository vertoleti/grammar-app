/* Congiuntivo: after verbs of thinking, wanting and feeling, after conjunctions, in if-clauses,
   and the sequence of tenses. Format: see shared/lines.js. */
buildLine({
  id: 'it-cong', step1: 'Which mood?', step1Short: 'Mood', scoreLabel: 'Moods right', autoParallel: true, labels: true,
  kinds: ['ind', 'cong', 'inf'],
  topics: {
    trigger: 'Penso che, voglio che · Verbs that need the subjunctive',
    sub: 'Benché, affinché, prima che · Conjunctions',
    ipot: 'Periodo ipotetico · se avessi, se fossi',
    conc: 'Concordanza · pensavo che fosse'
  },
  levels: { trigger: 'B1', sub: 'B1', ipot: 'B2', conc: 'B2' },
  opts: {
    ind: { name: 'indicativo · indicative', use: 'facts and certainty: so che, è vero che, sono sicuro che, anche se, perché (because), siccome; and real conditions: se piove' },
    cong: { name: 'congiuntivo presente o passato · present or perfect subjunctive', use: 'after penso, credo, spero, voglio, mi sembra, è importante, bisogna, dubito, sono felice che, and after benché, affinché, prima che, a meno che, nonostante (sia, abbia, venga; sia partito)' },
    inf: { name: 'infinito · infinitive', use: 'when the subject is the same: voglio venire, spero di vincere, penso di partire' },
    congimp: { name: 'congiuntivo imperfetto · imperfect subjunctive', use: 'after a past or conditional main verb (pensavo che fosse), and in unreal se-clauses about now (se avessi tempo)' },
    congtrap: { name: 'congiuntivo trapassato · past perfect subjunctive', use: 'unreal past conditions (se avessi saputo) and earlier events after a past verb (credevo che fosse partito)' },
    cond: { name: 'condizionale · conditional', use: 'the result of an unreal condition: se avessi tempo, verrei' },
    condp: { name: 'condizionale passato · past conditional', use: 'the result of an unreal past condition: se avessi studiato, avrei passato l’esame' }
  },
  rules: {
    g_opinione: ['Opinion and doubt: congiuntivo', 'After verbs of opinion, hope and doubt (penso, credo, mi sembra, spero, dubito, non sono sicuro) the che-clause is in the congiuntivo: penso che abbia ragione.', 'Penso che Marco abbia ragione.'],
    g_volonta: ['Wanting and needing: congiuntivo', 'After voglio, preferisco, è importante, è necessario, bisogna che, the congiuntivo: voglio che tu venga, bisogna che tu faccia presto.', 'Voglio che tu venga subito.'],
    g_emozione: ['Feelings: congiuntivo', 'After sono felice, mi dispiace, ho paura che, the congiuntivo: sono felice che tu sia qui.', 'Sono felice che tu sia qui.'],
    g_certezza: ['Certainty: indicativo', 'After so che, è vero che, sono sicuro che, è chiaro che, the indicative: so che ha ragione.', 'So che Marco ha ragione.'],
    g_inf: ['Same subject: infinitive', 'If both verbs have the same subject, use the infinitive (with di after penso, spero, credo): voglio venire, spero di vincere.', 'Spero di vincere.'],
    g_forme: ['Present subjunctive forms', '-are: parli, parli, parli, parliamo, parliate, parlino; -ere / -ire: prenda, prenda, prenda … prendano. Irregular: sia, abbia, vada, faccia, venga, stia, sappia, possa, voglia, debba, dica.', 'È importante che lui studi.'],
    s_cong: ['Conjunctions with the congiuntivo', 'benché, sebbene, nonostante (although), affinché, perché (= so that), prima che, a meno che (non), senza che take the congiuntivo.', 'Benché sia stanco, esco.'],
    s_ind: ['Conjunctions with the indicativo', 'anche se (even if, although), perché (because), siccome, quando, mentre, dato che take the indicative.', 'Esco anche se piove.'],
    s_rel: ['A wanted, not a known thing: congiuntivo', 'In a relative clause describing something you are looking for, or after a superlative, the congiuntivo: cerco una casa che abbia un giardino; è il film più bello che io abbia visto.', 'Cerco una casa che abbia un giardino.'],
    i_reale: ['Real condition: se + indicativo', 'A real, possible condition takes the indicative (present or future): se piove, restiamo a casa.', 'Se piove, restiamo a casa.'],
    i_irreale: ['Unreal now: se + congiuntivo imperfetto, condizionale', 'An unreal or unlikely condition: se + congiuntivo imperfetto, then the condizionale: se avessi tempo, verrei. Never se + condizionale.', 'Se avessi tempo, verrei con te.'],
    i_passato: ['Unreal past: se + congiuntivo trapassato, condizionale passato', 'What didn’t happen: se + congiuntivo trapassato, then condizionale passato: se avessi studiato, avrei passato l’esame.', 'Se l’avessi saputo, te l’avrei detto.'],
    c_imp: ['Past main verb: congiuntivo imperfetto', 'After a main verb in a past tense or the conditional, a simultaneous or later action is in the congiuntivo imperfetto: pensavo che fossi a casa; vorrei che tu venissi.', 'Pensavo che tu fossi a casa.'],
    c_trap: ['Earlier than a past main verb: congiuntivo trapassato', 'An action earlier than a past main verb: credevo che fosse già partito.', 'Credevo che fosse già partito.'],
    c_pass: ['Earlier than a present main verb: congiuntivo passato', 'After a present main verb, an earlier action is in the congiuntivo passato: penso che sia partito ieri.', 'Penso che ieri Marco sia partito.']
  },
  data: `
trigger|Penso che Marco ___ ragione.|I think Marco is right.|avere|ind;cong;inf|cong|ha;abbia;avere||g_opinione|Penso che|
trigger|So che Marco ___ ragione.|I know Marco is right.|avere|ind;cong;inf|ind|ha;abbia;avere||g_certezza|So che|
trigger|Voglio che tu ___ subito.|I want you to come straight away.|venire|ind;cong;inf|cong|vieni;venga;venire||g_volonta|Voglio che|
trigger|Voglio ___ subito.|I want to come straight away.|venire (io)|ind;cong;inf|inf|vengo;venga;venire||g_inf|Voglio|
trigger|È importante che lui ___.|It’s important that he studies.|studiare|ind;cong;inf|cong|studia;studi;studiare||g_forme|È importante che|
trigger|Credo che fuori ___.|I think it’s raining outside.|piovere|ind;cong;inf|cong|piove;piova;piovere||g_opinione|Credo che|
trigger|È vero che Luca ___ in Francia.|It’s true that Luca lives in France.|vivere|ind;cong;inf|ind|vive;viva;vivere||g_certezza|È vero che|
trigger|Spero che tu ___ bene.|I hope you’re well.|stare|ind;cong;inf|cong|stai;stia;stare||g_opinione|Spero che|
trigger|Mi sembra che lei ___ stanca.|She seems tired to me.|essere|ind;cong;inf|cong|è;sia;essere||g_opinione|Mi sembra che|
trigger|Dubito che ___ in tempo.|I doubt they’ll arrive in time.|arrivare (loro)|ind;cong;inf|cong|arrivano;arrivino;arrivare||g_opinione|Dubito che|
trigger|Sono sicuro che ___.|I’m sure he’s coming.|venire (lui)|ind;cong;inf|ind|viene;venga;venire||g_certezza|Sono sicuro che|
trigger|Bisogna che tu ___ presto.|You need to hurry.|fare|ind;cong;inf|cong|fai;faccia;fare||g_volonta|Bisogna che|
trigger|Spero di ___.|I hope to win.|vincere (io)|ind;cong;inf|inf|vinco;vinca;vincere||g_inf|Spero di|
trigger|Sono felice che tu ___ qui.|I’m glad you’re here.|essere|ind;cong;inf|cong|sei;sia;essere||g_emozione|Sono felice che|
sub|Benché ___ stanco, esco.|Although I’m tired, I’m going out.|essere (io)|ind;cong|cong|sono;sia||s_cong|Benché|
sub|Ti presto il libro affinché tu lo ___.|I’m lending you the book so that you can read it.|leggere|ind;cong|cong|leggi;legga||s_cong|affinché|
sub|Esco anche se ___.|I’m going out even if it’s raining.|piovere|ind;cong|ind|piove;piova||s_ind|anche se|
sub|Prima che tu ___, voglio parlarti.|Before you leave, I want to talk to you.|partire|ind;cong|cong|parti;parta||s_cong|Prima che|
sub|Vengo a meno che non ___.|I’ll come unless it rains.|piovere|ind;cong|cong|piove;piova||s_cong|a meno che|
sub|Siccome ___ tardi, torno a casa.|Since it’s late, I’m going home.|essere|ind;cong|ind|è;sia||s_ind|Siccome|
sub|Nonostante ___ poco tempo, mi aiuta.|Although he has little time, he helps me.|avere (lui)|ind;cong|cong|ha;abbia||s_cong|Nonostante|
sub|Lo faccio perché mi ___.|I do it because I like it.|piacere|ind;cong|ind|piace;piaccia||s_ind|perché|perché = because: indicative.
sub|Te lo ripeto perché tu lo ___.|I’m telling you again so that you know.|sapere|ind;cong|cong|sai;sappia||s_cong|perché tu|perché = so that: congiuntivo.|B2
sub|Cerco una casa che ___ un giardino.|I’m looking for a house that has a garden.|avere|ind;cong|cong|ha;abbia||s_rel|Cerco una casa che||B2
sub|È il film più bello che io ___.|It’s the best film I’ve ever seen.|vedere|ind;cong|cong|ho visto;abbia visto||s_rel|più bello che||B2
sub|Esco senza che nessuno mi ___.|I go out without anyone seeing me.|vedere|ind;cong|cong|vede;veda||s_cong|senza che|
ipot|Se ___ tempo, verrei con te.|If I had time, I’d come with you.|avere (io)|ind;congimp;cond|congimp|ho;avessi;avrei||i_irreale|verrei|
ipot|Se ___, restiamo a casa.|If it rains, we’ll stay at home.|piovere|ind;congimp;cond|ind|piove;piovesse;pioverebbe||i_reale|restiamo|
ipot|Se l’___, te l’avrei detto.|If I had known, I would have told you.|sapere (io)|congimp;congtrap;cond|congtrap|sapessi;avessi saputo;saprei||i_passato|avrei detto|
ipot|Se fossi ricco, ___ una casa al mare.|If I were rich, I’d buy a house by the sea.|comprare (io)|ind;congimp;cond|cond|compro;comprassi;comprerei||i_irreale|Se fossi ricco|
ipot|Se ___ in te, accetterei.|If I were you, I’d accept.|essere (io)|ind;congimp;cond|congimp|sono;fossi;sarei||i_irreale|accetterei|
ipot|Se avessi studiato, ___ l’esame.|If I had studied, I would have passed the exam.|passare (io)|cond;condp;congtrap|condp|passerei;avrei passato;avessi passato||i_passato|Se avessi studiato|
ipot|Se mi ___, ti rispondo.|If you call me, I’ll answer.|chiamare (tu)|ind;congimp;cond|ind|chiami;chiamassi;chiameresti||i_reale|ti rispondo|
ipot|Se ___, andrei in Giappone.|If I could, I’d go to Japan.|potere (io)|ind;congimp;cond|congimp|posso;potessi;potrei||i_irreale|andrei|
ipot|Mi comporterei diversamente se ___ più giovane.|I’d behave differently if I were younger.|essere (io)|ind;congimp;cond|congimp|sono;fossi;sarei||i_irreale|Mi comporterei|
ipot|Se non ___ il treno, saremmo arrivati in tempo.|If we hadn’t missed the train, we would have arrived on time.|perdere (noi)|congimp;congtrap;cond|congtrap|perdessimo;avessimo perso;perderemmo||i_passato|saremmo arrivati|
conc|Pensavo che tu ___ a casa.|I thought you were at home.|essere|cong;congimp|congimp|sia;fossi||c_imp|Pensavo che|
conc|Penso che ieri Marco ___.|I think Marco left yesterday.|partire|cong;congimp|cong|sia partito;partisse||c_pass|Penso che ieri|
conc|Volevo che tu ___.|I wanted you to come.|venire|cong;congimp|congimp|venga;venissi||c_imp|Volevo che|
conc|Credevo che lui ___ già.|I thought he had already left.|partire|cong;congimp;congtrap|congtrap|sia partito;partisse;fosse partito||c_trap|Credevo che|
conc|Non sapevo che ___ un fratello.|I didn’t know you had a brother.|avere (tu)|cong;congimp|congimp|abbia;avessi||c_imp|Non sapevo che|
conc|Speravo che ___ bel tempo.|I was hoping the weather would be nice.|fare|cong;congimp|congimp|faccia;facesse||c_imp|Speravo che|
conc|Era importante che tutti ___ presenti.|It was important for everyone to be there.|essere|cong;congimp|congimp|siano;fossero||c_imp|Era importante che|
conc|Mi sembrava che lui non ___ niente.|It seemed to me he didn’t understand anything.|capire|cong;congimp|congimp|capisca;capisse||c_imp|Mi sembrava che|
conc|Vorrei che tu mi ___.|I’d like you to help me.|aiutare|cong;congimp|congimp|aiuti;aiutassi||c_imp|Vorrei che|After the conditional vorrei: congiuntivo imperfetto.
conc|Pensavo che ___ già tornati.|I thought you had already come back.|essere (voi)|cong;congimp;congtrap|congtrap|siate;foste;foste stati|foste|c_trap|Pensavo che|tornati follows, so the auxiliary is imperfect: foste tornati.
`
});
