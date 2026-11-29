/* Pronomi: direct or indirect object pronouns, ci and ne, combined pronouns (glielo, me lo),
   and where pronouns go (vederti, dimmelo). Format: see shared/lines.js. */
buildLine({
  id: 'it-pron', step1: 'Which pronoun?', step1Short: 'Pronoun', scoreLabel: 'Pronouns right', autoParallel: true, labels: true,
  kinds: ['dir', 'ind'],
  topics: {
    dirind: 'Diretti o indiretti · lo, la, li, le or gli, le',
    cine: 'Ci e ne · ci vado, ne prendo due',
    comb: 'Pronomi combinati · me lo, te la, glielo, gliene',
    pos: 'Dove va il pronome · vederti, dimmelo, si accomodi'
  },
  levels: { dirind: 'A2', cine: 'B1', comb: 'B1', pos: 'B1' },
  opts: {
    dir: { name: 'diretto · direct object', use: 'the verb acts on it directly (no a): lo, la, li, le; formal La. vedere, conoscere, aspettare, ascoltare, aiutare, ringraziare take a direct object' },
    ind: { name: 'indiretto · indirect object', use: 'to or for someone (a + person): gli (to him, to them), le (to her), formal Le. telefonare, scrivere, dire, chiedere, piacere take an indirect object' },
    ci: { name: 'ci · ci', use: 'there (ci vado), or a + a thing after pensare, credere, riuscire (ci penso, ci credo)' },
    ne: { name: 'ne · ne', use: 'some, of it, of them with a quantity (ne prendo due), di + a thing (ne parliamo), from there (ne vengo)' },
    c1: { name: 'me lo, te la, ce li … · me / te / ce / ve + lo, la, li, le, ne', use: 'mi, ti, ci, vi become me, te, ce, ve before lo, la, li, le, ne: te lo do, ce ne sono' },
    c2: { name: 'glielo, gliela … · glie- + lo, la, li, le, ne', use: 'gli and le (to him, to her, to them, to you formal) + lo, la, li, le, ne join into one word: glielo, gliela, glieli, gliele, gliene' },
    rf: { name: 'se lo, me ne … · reflexive + lo, ne', use: 'reflexive si + lo / ne: se lo è messo, me ne vado, se ne è andato' },
    prima: { name: 'prima del verbo · before the verb', use: 'with a conjugated verb and with the formal imperative (Lei): ti vedo, l’ho visto, si accomodi' },
    dopo: { name: 'attaccato alla fine · attached to the end', use: 'to an infinitive, a gerund, ecco and the tu, noi, voi imperative: vederti, leggendolo, dimmelo, fammi' }
  },
  rules: {
    p_dir: ['Direct object: lo, la, li, le', 'If the verb takes its object without a preposition, the pronoun is direct: vedo Marco → lo vedo; aspetto i miei amici → li aspetto; aiuto la signora → la aiuto. Watch out: aspettare, ascoltare, ringraziare and aiutare are direct in Italian.', 'Aspetti i tuoi amici? Sì, li aspetto.'],
    p_ind: ['Indirect object: gli, le', 'If there is a + person, the pronoun is indirect: telefono a Marco → gli telefono; scrivo a Giulia → le scrivo. gli also means “to them” (or loro after the verb, more formal).', 'Telefoni a Marco? Sì, gli telefono dopo.'],
    p_lei: ['Formal you: La and Le', 'Speaking formally, “you” is La (direct) and Le (indirect), with a capital in writing: La posso aiutare? Le piace il vino?', 'Signora, La posso aiutare?'],
    p_ci: ['ci: there, or a + a thing', 'ci replaces a place (Vai a Roma? Sì, ci vado) and a + a thing after verbs like pensare a, credere a, riuscire a (ci penso, ci credo, ci riesco).', 'Pensi alle vacanze? Sì, ci penso sempre.'],
    p_ne: ['ne: a quantity, or di + a thing', 'ne replaces a noun with a number or quantity (ne bevo tre, ne prendo un po’), and di + a thing after verbs like parlare di, avere bisogno di (ne parliamo, non ne ho bisogno).', 'Quanti caffè bevi? Ne bevo tre al giorno.'],
    p_ne_da: ['ne: from there; what do you think of it', 'ne can also mean “from there” (ne vengo adesso) and “of it” in Che ne pensi?', 'Che ne pensi di questo libro?'],
    k_me: ['me lo, te lo, ce lo, ve lo', 'Before lo, la, li, le, ne, the pronouns mi, ti, ci, vi become me, te, ce, ve and come first: mi dai il libro? → me lo dai?', 'Mi presti la penna? Sì, te la presto.'],
    k_glie: ['glielo, gliela, glieli, gliele, gliene', 'gli and le both become glie- and join the second pronoun into one word: do il libro a Marco (or Giulia) → glielo do.', 'Porti i fiori a Giulia? Sì, glieli porto.'],
    k_se: ['se lo, me ne', 'A reflexive pronoun + lo or ne becomes se, me, te …: si è messo il cappotto → se l’è messo; andarsene → me ne vado.', 'Me ne vado.'],
    o_prima: ['Before a conjugated verb', 'Pronouns go before a conjugated verb and before the auxiliary: ti vedo, l’ho chiamato, non lo so. With the formal imperative too: si accomodi, mi dica.', 'L’ho chiamato ieri.'],
    o_dopo: ['Attached: infinitive, gerund, imperative', 'Pronouns are attached to the end of an infinitive (drop the final -e: vedere → vederti), a gerund (leggendolo) and the tu, noi, voi imperative (dimmi, fammi). With da’, di’, fa’, sta’, va’ the consonant doubles: dimmelo, fammi, dammi.', 'Dimmelo subito!']
  },
  data: `
dirind|Vedi Marco stasera? Sì, ___ vedo alle otto.|Are you seeing Marco tonight? Yes, I’m seeing him at eight.|Marco|dir;ind|dir|lo;gli||p_dir|Vedi Marco|
dirind|Telefoni a Marco? Sì, ___ telefono dopo.|Are you calling Marco? Yes, I’ll call him later.|a Marco|dir;ind|ind|lo;gli||p_ind|a Marco|
dirind|Conosci Giulia? Sì, ___ conosco bene.|Do you know Giulia? Yes, I know her well.|Giulia|dir;ind|dir|la;le||p_dir|Conosci Giulia|
dirind|Hai scritto a Giulia? Sì, ___ ho scritto ieri.|Have you written to Giulia? Yes, I wrote to her yesterday.|a Giulia|dir;ind|ind|l’;le||p_ind|a Giulia|
dirind|Compri le mele? Sì, ___ compro.|Are you buying the apples? Yes, I’m buying them.|le mele|dir;ind|dir|le;gli||p_dir|le mele|
dirind|Cosa regali ai tuoi genitori? ___ regalo un viaggio.|What are you giving your parents? I’m giving them a trip.|ai tuoi genitori|dir;ind|ind|Li;Gli||p_ind|ai tuoi genitori|gli also means “to them”.
dirind|Aspetti i tuoi amici? Sì, ___ aspetto.|Are you waiting for your friends? Yes, I’m waiting for them.|i tuoi amici|dir;ind|dir|li;gli||p_dir|Aspetti|aspettare takes a direct object: no “for”.
dirind|Chiedi a Luca? Sì, ___ chiedo domani.|Are you asking Luca? Yes, I’ll ask him tomorrow.|a Luca|dir;ind|ind|lo;gli||p_ind|a Luca|
dirind|Signora, ___ posso aiutare?|Madam, can I help you?|Lei (formal)|dir;ind|dir|La;Le||p_lei|aiutare|aiutare takes a direct object: La.|B1
dirind|Signora, ___ piace il vino?|Madam, do you like the wine?|Lei (formal)|dir;ind|ind|La;Le||p_lei|piace||B1
dirind|Ringrazi Paolo? Sì, ___ ringrazio.|Are you thanking Paolo? Yes, I’m thanking him.|Paolo|dir;ind|dir|lo;gli||p_dir|Ringrazi|ringraziare takes a direct object.|B1
dirind|Ascolti la radio? Sì, ___ ascolto ogni mattina.|Do you listen to the radio? Yes, I listen to it every morning.|la radio|dir;ind|dir|la;le||p_dir|Ascolti|
dirind|Hai detto a Giulia della festa? No, non ___ ho detto niente.|Did you tell Giulia about the party? No, I didn’t tell her anything.|a Giulia|dir;ind|ind|l’;le||p_ind|a Giulia|
cine|Vai a Roma? Sì, ___ vado domani.|Are you going to Rome? Yes, I’m going there tomorrow.|a Roma|ci;ne|ci|ci;ne||p_ci|a Roma|
cine|Quanti caffè bevi? ___ bevo tre al giorno.|How many coffees do you drink? I drink three a day.|caffè|ci;ne|ne|Ci;Ne||p_ne|Quanti|
cine|Pensi alle vacanze? Sì, ___ penso sempre.|Do you think about the holidays? Yes, I always think about them.|alle vacanze|ci;ne|ci|ci;ne||p_ci|Pensi alle|
cine|Parlate del film? Sì, ___ parliamo.|Are you talking about the film? Yes, we’re talking about it.|del film|ci;ne|ne|ci;ne||p_ne|Parlate del|
cine|Vuoi del pane? Sì, ___ prendo un po’.|Would you like some bread? Yes, I’ll take a bit.|del pane|ci;ne|ne|ci;ne||p_ne|un po’|
cine|Sei mai stato in Sicilia? Sì, ___ sono stato due volte.|Have you ever been to Sicily? Yes, I’ve been there twice.|in Sicilia|ci;ne|ci|ci;ne||p_ci|in Sicilia|
cine|Credi ai fantasmi? No, non ___ credo.|Do you believe in ghosts? No, I don’t believe in them.|ai fantasmi|ci;ne|ci|ci;ne||p_ci|Credi ai|
cine|Hai bisogno della macchina? No, non ___ ho bisogno.|Do you need the car? No, I don’t need it.|della macchina|ci;ne|ne|ci;ne||p_ne|bisogno della|
cine|Quanti anni hai? ___ ho venti.|How old are you? I’m twenty.|anni|ci;ne|ne|Ci;Ne||p_ne|Quanti anni|
cine|Riesci a finire? Sì, ___ riesco.|Can you manage to finish? Yes, I can.|a finire|ci;ne|ci|ci;ne||p_ci|Riesci a|
cine|Che ___ pensi di questo libro?|What do you think of this book?|di questo libro|ci;ne|ne|ci;ne||p_ne_da|pensi di|pensare di = have an opinion: ne. pensare a = think about: ci.|B2
cine|Quante sorelle hai? ___ ho una.|How many sisters do you have? I have one.|sorelle|ci;ne|ne|Ci;Ne||p_ne|Quante sorelle|
comb|Mi presti la penna? Sì, ___ presto.|Will you lend me the pen? Yes, I’ll lend it to you.|ti + la|c1;c2|c1|te la;ti la;gliela|te la|k_me|Mi presti|
comb|Dai il libro a Marco? Sì, ___ do domani.|Are you giving the book to Marco? Yes, I’ll give it to him tomorrow.|gli + lo|c1;c2|c2|glielo;gli lo;lo gli|glielo|k_glie|a Marco|
comb|Mi dici la verità? Sì, ___ dico.|Will you tell me the truth? Yes, I’ll tell you.|ti + la|c1;c2|c1|te la;ti la;la ti|te la|k_me|Mi dici|
comb|Porti i fiori a Giulia? Sì, ___ porto.|Are you taking the flowers to Giulia? Yes, I’m taking them to her.|le + li|c1;c2|c2|glieli;le li;li le|glieli|k_glie|a Giulia|
comb|Ci mandi le foto? Sì, ___ mando stasera.|Will you send us the photos? Yes, I’ll send them to you tonight.|vi + le|c1;c2|c1|ve le;vi le;gliele|ve le|k_me|Ci mandi|
comb|Quante mele dai a Luca? ___ do tre.|How many apples are you giving Luca? I’m giving him three.|gli + ne|c1;c2|c2|Gliene;Gli ne;Ne gli|Gliene|k_glie|a Luca|
comb|Mi dai un po’ d’acqua? Sì, ___ do subito.|Will you give me some water? Yes, I’ll give you some straight away.|ti + ne|c1;c2|c1|te ne;ti ne;ne ti|te ne|k_me|Mi dai|
comb|Mandi la lettera ai nonni? Sì, ___ mando oggi.|Are you sending the letter to your grandparents? Yes, I’m sending it to them today.|gli + la|c1;c2|c2|gliela;gli la;la gli|gliela|k_glie|ai nonni|
comb|Ci spieghi la regola? Sì, ___ spiego subito.|Will you explain the rule to us? Yes, I’ll explain it to you right away.|vi + la|c1;c2|c1|ve la;vi la;la vi|ve la|k_me|Ci spieghi|
comb|Si è messo il cappotto? Sì, ___ è messo.|Did he put his coat on? Yes, he put it on.|si + lo|c1;c2;rf|rf|se l’;si l’;gliel’|se l’|k_se|Si è messo||B2
comb|È tardi, io ___ vado.|It’s late, I’m off.|andarsene|c1;c2;rf|rf|me ne;mi ne;ne mi|me ne|k_se|È tardi||B2
comb|Hai detto a tua madre del viaggio? Sì, ___ ho parlato ieri.|Did you tell your mother about the trip? Yes, I talked to her about it yesterday.|le + ne|c1;c2|c2|gliene;le ne;ne le|gliene|k_glie|a tua madre||B2
pos|Voglio ___ stasera.|I want to see you tonight.|vedere + ti|prima;dopo|dopo|ti vedere;vederti||o_dopo|Voglio|After the infinitive slot: attached, without the final -e.
pos|___ subito!|Tell me straight away!|dire + me + lo (tu)|prima;dopo|dopo|Me lo di’;Dimmelo||o_dopo|subito|di’ + me + lo = dimmelo: the d doubles.
pos|___ chiamato ieri.|I called him yesterday.|lo + ho|prima;dopo|prima|L’ho;Ho lo||o_prima|ieri|
pos|È importante ___ ogni giorno.|It’s important to practise it every day.|esercitare + lo|prima;dopo|dopo|lo esercitare;esercitarlo||o_dopo|È importante|
pos|___ un favore!|Do me a favour!|fare + mi (tu)|prima;dopo|dopo|Mi fai;Fammi||o_dopo|un favore|
pos|Signora, ___ pure!|Do come in, madam!|accomodarsi (Lei)|prima;dopo|prima|si accomodi;accomodisi||o_prima|Signora|With the formal imperative the pronoun goes before.
pos|Puoi ___?|Can you help me?|aiutare + mi|prima;dopo|dopo|mi aiutare;aiutarmi||o_dopo|Puoi|
pos|___ la mano!|Give me your hand!|dare + mi (tu)|prima;dopo|dopo|Mi dai;Dammi||o_dopo|la mano|
pos|Sto ___ adesso.|I’m reading it now.|leggere + lo|prima;dopo|dopo|lo leggendo;leggendolo||o_dopo|Sto||B2
pos|Non ___.|I don’t know (it).|lo + so|prima;dopo|prima|lo so;so lo||o_prima|Non|
pos|Questo libro? ___ scritto mia zia.|This book? My aunt wrote it.|lo + ha|prima;dopo|prima|L’ha;Ha lo||o_prima|Questo libro|
`
});
