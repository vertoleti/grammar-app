/* Aggettivi e possessivi: adjective agreement, bello / buono / quello, possessives with and without the article,
   comparatives and superlatives. Format: see shared/lines.js. */
buildLine({
  id: 'it-agg', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['ms', 'fs', 'mp', 'fp'],
  topics: {
    accordo: 'Accordo · Agreement: -o, -a, -i, -e',
    bello: 'Bello, buono, quello · bel, bell’, begli, buon, quel',
    poss: 'Possessivi · mia madre or la mia macchina',
    comp: 'Comparativi e superlativi · più … di / che, -issimo'
  },
  levels: { accordo: 'A1', bello: 'A2', poss: 'A2', comp: 'B1' },
  opts: {
    ms: { name: 'maschile singolare · masculine singular', use: 'one masculine noun: un ragazzo alto' },
    fs: { name: 'femminile singolare · feminine singular', use: 'one feminine noun: una ragazza alta' },
    mp: { name: 'maschile plurale · masculine plural', use: 'several masculine nouns, or a mix of masculine and feminine: ragazzi alti, Marco e Giulia sono alti' },
    fp: { name: 'femminile plurale · feminine plural', use: 'several feminine nouns: ragazze alte' },
    art: { name: 'con l’articolo · with the article', use: 'possessives normally take the article: la mia macchina, i miei genitori, il loro padre, la mia sorellina' },
    noart: { name: 'senza articolo · without the article', use: 'a singular family word with a possessive (not loro, no diminutive, no adjective): mia madre, tuo fratello, suo zio' },
    di: { name: 'più … di · more … than (di)', use: 'comparing two people or things with one quality: Marco è più alto di Luca' },
    che: { name: 'più … che · more … than (che)', use: 'comparing two qualities, two verbs or two words after a preposition: più facile parlare che scrivere, più gentile che intelligente' },
    ass: { name: '-issimo · very (absolute superlative)', use: 'very, extremely, no comparison: bellissimo, lunghissima' },
    rel: { name: 'il più … · the most (relative superlative)', use: 'the most of a group: la città più bella d’Italia, il migliore' }
  },
  rules: {
    acc_o: ['Adjectives in -o: four forms', 'Adjectives in -o have four endings: -o (m sg), -a (f sg), -i (m pl), -e (f pl): piccolo, piccola, piccoli, piccole.', 'La casa è piccola. I ragazzi sono stanchi.'],
    acc_co: ['-co, -go: the plural sometimes adds h', 'Adjectives in -co and -go keep the hard sound in the feminine plural (-che, -ghe). In the masculine plural most add h too (stanchi, larghi), but those stressed further back don’t: simpatici, pratici.', 'Le strade sono larghe. Gli amici sono simpatici.'],
    acc_e: ['Adjectives in -e: two forms', 'Adjectives in -e have one form for the singular and one for the plural, the same for both genders: intelligente / intelligenti, inglese / inglesi, grande / grandi.', 'Mia sorella è intelligente.'],
    acc_misto: ['Masculine + feminine = masculine plural', 'When an adjective describes a mixed group, it is masculine plural: Marco e Giulia sono contenti.', 'Marco e Giulia sono contenti.'],
    acc_inv: ['Adjectives that never change', 'Some colour adjectives never change: blu, rosa, viola, beige, and the ones made from nouns (arancione is regular: arancioni).', 'Ho una giacca blu. Le scarpe rosa.'],
    bb_bello: ['bello before a noun: like the article', 'Before a noun, bello changes like the definite article: bel (il), bello (lo), bell’ (l’), bella (la), bei (i), begli (gli), belle (le).', 'un bel film, un bell’uomo, dei begli occhi'],
    bb_buono: ['buono before a noun: like un', 'Before a noun, buono changes like un / uno / una / un’: buon (un), buono (uno), buona (una), buon’ (un’). buon has no apostrophe before a masculine vowel: un buon amico.', 'Buon Natale! una buon’amica'],
    bb_quello: ['quello: like the article', 'quello before a noun follows the definite article too: quel (il), quello (lo), quell’ (l’), quella, quei (i), quegli (gli), quelle.', 'quel libro, quegli studenti'],
    poss_fam: ['mia madre: no article', 'With a singular family word, the possessive takes no article: mia madre, tuo padre, suo zio, nostra nonna.', 'Mia madre è medico.'],
    poss_art: ['Otherwise the article', 'In all other cases the possessive takes the article: la mia macchina, il tuo libro, i miei genitori (family in the plural), la mia sorellina (a diminutive), il mio caro zio (an adjective).', 'I miei fratelli abitano a Torino.'],
    poss_loro: ['loro always takes the article', 'loro never changes and always has the article, even with family: il loro padre, la loro madre, i loro figli.', 'La loro madre è simpatica.'],
    c_di: ['più … di: comparing two things', 'To compare two people or things with one quality use più (or meno) + adjective + di: Marco è più alto di Luca. di joins the article: del, della, dell’.', 'Roma è più grande di Firenze.'],
    c_che: ['più … che: comparing qualities or actions', 'Use che when you compare two adjectives, two verbs, two quantities or two words after a preposition: più facile parlare che scrivere, più gentile che intelligente, più amici che nemici.', 'È meglio tardi che mai.'],
    c_ass: ['-issimo: very', 'Add -issimo (-issima, -issimi, -issime) to the stem for “very”: bello → bellissimo, lungo → lunghissimo. Never molto + -issimo.', 'Il gelato era buonissimo.'],
    c_rel: ['il più … : the most', 'The superlative is article + (noun) + più + adjective (+ di): la città più bella d’Italia. buono → il migliore, cattivo → il peggiore; never il più migliore.', 'È il ristorante migliore della città.']
  },
  data: `
accordo|La casa è molto ___.|The house is very small.|piccolo|ms;fs;mp;fp|fs|piccolo;piccola;piccoli;piccole||acc_o|La casa|
accordo|I ragazzi sono ___.|The boys are tired.|stanco|ms;fs;mp;fp|mp|stanco;stanca;stanchi;stanche||acc_co|I ragazzi|
accordo|Le ragazze sono ___.|The girls are nice.|simpatico|ms;fs;mp;fp|fp|simpatico;simpatica;simpatici;simpatiche||acc_co|Le ragazze|
accordo|Ho un amico molto ___.|I have a very nice friend.|simpatico|ms;fs;mp;fp|ms|simpatico;simpatica;simpatici;simpatiche||acc_o|un amico|
accordo|Queste scarpe sono ___.|These shoes are new.|nuovo|ms;fs;mp;fp|fp|nuovo;nuova;nuovi;nuove||acc_o|Queste scarpe|
accordo|Mia sorella è ___.|My sister is intelligent.|intelligente|ms;fs;mp;fp|fs|intelligente;intelligenta;intelligenti|intelligente|acc_e|Mia sorella|
accordo|I miei amici sono ___.|My friends are English.|inglese|ms;fs;mp;fp|mp|inglesi;inglese;inglesa|inglesi|acc_e|I miei amici|
accordo|Le strade sono ___.|The streets are wide.|largo|ms;fs;mp;fp|fp|largo;larga;larghi;larghe||acc_co|Le strade|
accordo|Il vino è ___.|The wine is red.|rosso|ms;fs;mp;fp|ms|rosso;rossa;rossi;rosse||acc_o|Il vino|
accordo|Marco e Giulia sono ___.|Marco and Giulia are happy.|contento|ms;fs;mp;fp|mp|contento;contenta;contenti;contente||acc_misto|Marco e Giulia|
accordo|Le camere sono ___.|The rooms are big.|grande|ms;fs;mp;fp|fp|grandi;grande;grandie|grandi|acc_e|Le camere|
accordo|Gli esercizi sono ___.|The exercises are easy.|facile|ms;fs;mp;fp|mp|facili;facile;facilo|facili|acc_e|Gli esercizi|
accordo|Ho comprato una giacca ___.|I bought a blue jacket.|blu|ms;fs;mp;fp|fs|blu;bla;blue|blu|acc_inv|una giacca||A2
accordo|Le pizze sono ___.|The pizzas are good.|buono|ms;fs;mp;fp|fp|buono;buona;buoni;buone||acc_o|Le pizze|
bello|Che ___ giornata!|What a beautiful day!|bello|ms;fs;mp;fp|fs|bella;bel;bello;bell’|bella|bb_bello|giornata|
bello|Abbiamo visto un ___ film.|We saw a good film.|bello|ms;fs;mp;fp|ms|bel;bello;bell’;bella|bel|bb_bello|film|il film → bel film.
bello|Firenze ha dei ___ musei.|Florence has some beautiful museums.|bello|ms;fs;mp;fp|mp|bei;begli;belli;bel|bei|bb_bello|musei|i musei → bei musei.
bello|Ha dei ___ occhi.|She has beautiful eyes.|bello|ms;fs;mp;fp|mp|begli;bei;belli|begli|bb_bello|occhi|gli occhi → begli occhi.
bello|È un ___ uomo.|He’s a handsome man.|bello|ms;fs;mp;fp|ms|bell’;bel;bello|bell’|bb_bello|uomo|l’uomo → bell’uomo.
bello|È un ___ amico.|He’s a good friend.|buono|ms;fs;mp;fp|ms|buon;buono;buon’|buon|bb_buono|amico|un amico → un buon amico, no apostrophe.
bello|Lei è una ___ amica.|She’s a good friend.|buono|ms;fs;mp;fp|fs|buon’;buona;buon|buon’|bb_buono|amica|un’amica → una buon’amica.
bello|Vorrei ___ libro lì.|I’d like that book there.|quello|ms;fs;mp;fp|ms|quel;quello;quell’|quel|bb_quello|libro|
bello|Mi piacciono ___ scarpe.|I like those shoes.|quello|ms;fs;mp;fp|fp|quelle;quei;quegli|quelle|bb_quello|scarpe|
bello|Chi sono ___ ragazzi?|Who are those boys?|quello|ms;fs;mp;fp|mp|quei;quegli;quelli|quei|bb_quello|ragazzi|i ragazzi → quei ragazzi.
bello|Conosci ___ studenti?|Do you know those students?|quello|ms;fs;mp;fp|mp|quegli;quei;quelli|quegli|bb_quello|studenti|gli studenti → quegli studenti.
bello|___ Natale!|Happy Christmas!|buono|ms;fs;mp;fp|ms|Buon;Buono;Bello|Buon|bb_buono|Natale|
bello|Che ___ zaino!|What a nice backpack!|bello|ms;fs;mp;fp|ms|bello;bel;bell’|bello|bb_bello|zaino|lo zaino → bello zaino.|B1
poss|___ madre è medico.|My mother is a doctor.|mia|art;noart|noart|La mia;Mia||poss_fam|madre|
poss|___ fratelli abitano a Torino.|My brothers live in Turin.|miei|art;noart|art|I miei;Miei||poss_art|fratelli|Family word in the plural: article.
poss|___ macchina è nuova.|My car is new.|mia|art;noart|art|La mia;Mia||poss_art|macchina|
poss|___ padre lavora in banca.|His father works in a bank.|suo|art;noart|noart|Il suo;Suo||poss_fam|padre|
poss|___ nonna ha novant’anni.|My grandmother is ninety.|mia|art;noart|noart|La mia;Mia||poss_fam|nonna|
poss|Ti presento ___ sorellina.|This is my little sister.|mia|art;noart|art|la mia;mia||poss_art|sorellina|A diminutive takes the article.|B1
poss|___ genitori sono in vacanza.|Their parents are on holiday.|loro|art;noart|art|I loro;Loro||poss_loro|genitori|
poss|___ madre è simpatica.|Their mother is nice.|loro|art;noart|art|La loro;Loro||poss_loro|madre|loro always takes the article.|B1
poss|È questa ___ borsa?|Is this your bag?|tua|art;noart|art|la tua;tua||poss_art|borsa|
poss|___ zio vive in America.|My uncle lives in America.|mio|art;noart|noart|Il mio;Mio||poss_fam|zio|
poss|Dov’è ___ cane?|Where’s our dog?|nostro|art;noart|art|il nostro;nostro||poss_art|cane|
poss|___ caro zio ci ha scritto.|Our dear uncle has written to us.|nostro|art;noart|art|Il nostro;Nostro||poss_art|caro zio|With an adjective, family words take the article.|B1
comp|Marco è più alto ___ Luca.|Marco is taller than Luca.|than|di;che|di|di;che||c_di|più alto|
comp|È più facile parlare ___ scrivere.|It’s easier to speak than to write.|than|di;che|che|di;che||c_che|parlare|Two verbs: che.
comp|Roma è più grande ___ Firenze.|Rome is bigger than Florence.|than|di;che|di|di;che||c_di|più grande|
comp|Ho più amici ___ nemici.|I have more friends than enemies.|than|di;che|che|di;che||c_che|più amici|Two quantities: che.
comp|Questa pizza è più buona ___ quella.|This pizza is better than that one.|than|di;che|di|di;che||c_di|più buona|
comp|È meglio tardi ___ mai.|Better late than never.|than|di;che|che|di;che||c_che|tardi|
comp|Lei è più gentile ___ intelligente.|She’s kinder than she is clever.|than|di;che|che|di;che||c_che|gentile|Two adjectives for one person: che.
comp|Il treno è più veloce ___ autobus.|The train is faster than the bus.|than + l’autobus|di;che|di|dell’;che l’||c_di|veloce|di + l’ = dell’.
comp|Il gelato era ___!|The ice cream was very good!|buono|ass;rel|ass|buonissimo;il più buono;molto buonissimo|buonissimo|c_ass|gelato|
comp|È il ristorante ___ della città.|It’s the best restaurant in the city.|buono|ass;rel|rel|migliore;più migliore;buonissimo|migliore|c_rel|della città|Never più migliore.
comp|È la città ___ bella d’Italia.|It’s the most beautiful city in Italy.|the most|ass;rel|rel|più;molto;tanto|più|c_rel|d’Italia|
comp|La lezione è stata ___.|The lesson was very long.|lungo|ass;rel|ass|lunghissima;lunghissimo;la più lunga|lunghissima|c_ass|lezione|
`
});
