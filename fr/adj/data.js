/* Adjectifs: agreement, irregular forms (beau, bel, belle), position, comparison and possessives.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-adj', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    accord: 'Accord · petit, petite, petits, petites',
    irr: 'Formes irrégulières · beau, bel, belle; heureuse, sportive',
    place: 'Place de l’adjectif · une belle maison, une maison rouge',
    comp: 'Comparer · plus … que, meilleur, mieux',
    poss: 'Possessifs · mon, ma, mes, son, leur'
  },
  levels: { accord: 'A1', irr: 'A2', place: 'B1', comp: 'A2', poss: 'A1' },
  subs: {
    accord: [['reg', 'Regular: petit, petite, petits', 'acc_reg acc_e'], ['group', 'Mixed groups and -s, -x endings', 'acc_group acc_s']],
    irr: [['bnv', 'beau, nouveau, vieux: bel, nouvel, vieil', 'irr_bnv'], ['end', 'heureuse, sportive, chère, ancienne', 'irr_end'], ['other', 'blanche, longue, gentille', 'irr_other']],
    comp: [['comp', 'plus, moins, aussi … que', 'comp'], ['bon', 'meilleur or mieux', 'comp_bon'], ['sup', 'le plus, le meilleur', 'sup']],
    poss: [['mon', 'mon, ma, mes; mon amie', 'poss_1'], ['son', 'son, sa, ses: his or her', 'poss_3'], ['leur', 'notre, votre, leur', 'poss_pl']]
  },
  opts: {
    ms: { name: 'masculin singulier · masculine singular', use: 'the dictionary form: petit, grand, heureux' },
    mv: { name: 'masculin devant voyelle · masculine before a vowel', use: 'beau, nouveau, vieux before a masculine noun starting with a vowel or silent h: un bel homme, un nouvel ami, un vieil arbre' },
    fs: { name: 'féminin singulier · feminine singular', use: 'usually + e: petite; but -eux → -euse, -if → -ive, -er → -ère, -en → -enne, and blanche, longue, gentille, belle' },
    mp: { name: 'masculin pluriel · masculine plural', use: '+ s (petits); -eau → -eaux, -al → -aux; no change after -s or -x (gris, heureux). A mixed group is masculine' },
    fp: { name: 'féminin pluriel · feminine plural', use: 'feminine + s: petites, heureuses, belles' },
    avant: { name: 'avant le nom · before the noun', use: 'short, common adjectives of beauty, age, goodness and size: beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, gros' },
    apres: { name: 'après le nom · after the noun', use: 'most adjectives: colours, nationalities, shapes, long adjectives and participles (une voiture rouge, un film français)' },
    plus: { name: 'plus … que · more … than', use: 'plus + adjective or adverb + que: Paris est plus grand que Lyon' },
    moins: { name: 'moins … que · less … than', use: 'moins + adjective + que: le train est moins cher que l’avion' },
    aussi: { name: 'aussi … que · as … as', use: 'aussi + adjective + que: il est aussi grand que son père' },
    meilleur: { name: 'meilleur · better (adjective)', use: 'the comparative of bon, with a noun: ce gâteau est meilleur; le meilleur restaurant' },
    mieux: { name: 'mieux · better (adverb)', use: 'the comparative of bien, with a verb: elle chante mieux que moi; ça va mieux' },
    sup: { name: 'superlatif · the most', use: 'le / la / les plus + adjective (+ de): la plus belle ville du monde' },
    mon: { name: 'mon · my (m, or before a vowel)', use: 'masculine nouns, and feminine nouns starting with a vowel: mon frère, mon amie' },
    ma: { name: 'ma · my (f)', use: 'feminine nouns starting with a consonant: ma sœur' },
    mes: { name: 'mes · my (pl)', use: 'all plural nouns: mes parents' },
    son: { name: 'son · his, her (m, or before a vowel)', use: 'the gender of the thing owned, not of the owner: son livre (his or her book), son école' },
    sa: { name: 'sa · his, her (f)', use: 'feminine nouns starting with a consonant: sa voiture (his or her car)' },
    ses: { name: 'ses · his, her (pl)', use: 'all plural nouns: ses enfants' },
    notre: { name: 'notre · our', use: 'one thing: notre maison; plural nos: nos amis' },
    votre: { name: 'votre · your', use: 'one thing: votre adresse; plural vos: vos papiers' },
    leur: { name: 'leur · their', use: 'one thing: leur fils; several things: leurs enfants' },
    leurs: { name: 'leurs · their (pl)', use: 'several things owned by several people: leurs enfants' },
    nos: { name: 'nos · our (pl)', use: 'several things: nos amis' },
    vos: { name: 'vos · your (pl)', use: 'several things: vos papiers' }
  },
  rules: {
    acc_reg: ['Add -e for feminine, -s for plural', 'Adjectives agree with the noun: petit, petite, petits, petites. In speech the -e often makes the last consonant heard: petit [ti] → petite [tit].', 'Elle a une petite voiture.'],
    acc_e: ['Adjectives in -e: same for both genders', 'Adjectives that already end in -e do not change for the feminine: jeune, rouge, facile, rapide, sympathique. They still add -s in the plural.', 'C’est une ville très calme.'],
    acc_group: ['A mixed group is masculine', 'If the adjective describes masculine and feminine nouns together, it takes the masculine plural: Paul et Marie sont contents.', 'Mon frère et ma sœur sont grands.'],
    acc_s: ['No -s after -s or -x', 'Adjectives ending in -s or -x do not change in the masculine plural: gris, français, heureux, vieux. -al usually becomes -aux: national → nationaux.', 'Ils sont français.'],
    irr_bnv: ['beau, nouveau, vieux', 'Before a masculine noun starting with a vowel or silent h: bel, nouvel, vieil (un bel homme, un nouvel appartement, un vieil ami). Feminine: belle, nouvelle, vieille. Masculine plural: beaux, nouveaux, vieux.', 'C’est un bel hôtel.'],
    irr_end: ['Regular irregulars: -eux, -if, -er, -en, -on', '-eux → -euse (heureux, heureuse), -if → -ive (sportif, sportive), -er → -ère (cher, chère), -en → -enne (ancien, ancienne), -on → -onne (bon, bonne), -el → -elle (naturel, naturelle).', 'Elle est très heureuse.'],
    irr_other: ['Others to learn', 'blanc → blanche, frais → fraîche, long → longue, gentil → gentille, gros → grosse, faux → fausse, doux → douce, public → publique, fou → folle.', 'Une chemise blanche.'],
    place_avant: ['Short, common adjectives go before', 'BAGS: Beauty (beau, joli), Age (jeune, vieux, nouveau), Goodness (bon, mauvais), Size (grand, petit, gros) usually go before the noun: une belle maison, un petit chien.', 'Ils ont une jolie maison.'],
    place_apres: ['Most adjectives go after', 'Colours, nationalities, shapes, long adjectives and participles go after the noun: une voiture rouge, un film italien, une table ronde, un livre intéressant.', 'J’ai acheté une robe bleue.'],
    place_sens: ['A change of meaning', 'Some adjectives change meaning with their place: un ancien collègue (former) / une maison ancienne (old); mon propre lit (own) / un lit propre (clean); un grand homme (great) / un homme grand (tall); un pauvre homme (unfortunate) / un homme pauvre (poor).', 'C’est un ancien collègue.'],
    comp: ['plus, moins, aussi … que', 'plus (more), moins (less), aussi (as) + adjective + que. With a noun use plus de, moins de, autant de: il a plus d’argent que moi.', 'Le train est moins cher que l’avion.'],
    comp_bon: ['meilleur or mieux?', 'bon (good, an adjective) → meilleur, never plus bon: ce vin est meilleur. bien (well, an adverb, with a verb) → mieux, never plus bien: il parle mieux que moi; je vais mieux.', 'Ce restaurant est meilleur que l’autre.'],
    sup: ['The superlative', 'le / la / les + plus or moins + adjective, then de for the group: la ville la plus chère de France. Irregular: le meilleur (best, adjective), le mieux (best, adverb). Adjectives that go after the noun repeat the article: le film le plus long.', 'C’est le meilleur film de l’année.'],
    poss_1: ['mon, ma, mes', 'The possessive agrees with the thing owned: mon frère, ma sœur, mes parents. Before a feminine noun starting with a vowel, use mon: mon amie, mon école.', 'Mon amie Claire habite à Nice.'],
    poss_3: ['son, sa, ses: his or her', 'son, sa, ses agree with the thing owned, not with the owner: son vélo can be his bike or her bike; sa voiture is his or her car.', 'Paul adore sa voiture.'],
    poss_pl: ['notre, votre, leur', 'One thing: notre, votre, leur (notre maison, leur fils). Several things: nos, vos, leurs (nos amis, leurs enfants). leur never takes -s for one thing.', 'Ils ont vendu leur maison.']
  },
  data: `
accord|Elle a une ___ voiture.|She has a small car.|petit|ms;fs;mp;fp|fs|petite;petit;petites;petits||acc_reg|voiture|
accord|Mes frères sont ___.|My brothers are tall.|grand|ms;fs;mp;fp|mp|grands;grand;grandes;grande||acc_reg|Mes frères|
accord|Les rues sont très ___.|The streets are very busy.|animé|ms;fs;mp;fp|fp|animées;animés;animée;animé||acc_reg|Les rues|
accord|C’est une ville très ___.|It’s a very calm town.|calme|ms;fs;mp;fp|fs|calme;calmee;calmes;calmé||acc_e|une ville|
accord|Ces exercices sont ___.|These exercises are easy.|facile|ms;fs;mp;fp|mp|faciles;facile;facilles;facils||acc_e|Ces exercices|
accord|Paul et Marie sont ___.|Paul and Marie are happy.|content|ms;fs;mp;fp|mp|contents;contentes;content;contente||acc_group|Paul et Marie|
accord|Mon frère et ma sœur sont ___.|My brother and sister are tall.|grand|ms;fs;mp;fp|mp|grands;grandes;grand;grande||acc_group|Mon frère et ma sœur|
accord|Ils sont ___.|They are French.|français|ms;fs;mp;fp|mp|français;françaises;françaiss;française||acc_s|Ils|
accord|Elle a les yeux ___.|She has grey eyes.|gris|ms;fs;mp;fp|mp|gris;grises;griss;grise||acc_s|les yeux|
accord|Ma mère est ___.|My mother is Spanish.|espagnol|ms;fs;mp;fp|fs|espagnole;espagnol;espagnoles;espagnols||acc_reg|Ma mère|
accord|Les fenêtres sont ___.|The windows are open.|ouvert|ms;fs;mp;fp|fp|ouvertes;ouverts;ouverte;ouvert||acc_reg|Les fenêtres|
accord|Les problèmes ___ sont importants.|National problems are important.|national|ms;fs;mp;fp|mp|nationaux;nationals;nationales;nationale||acc_s|Les problèmes|A2
accord|J’ai acheté des chaussures ___.|I bought black shoes.|noir|ms;fs;mp;fp|fp|noires;noirs;noire;noir||acc_reg|des chaussures|
accord|Mes amies sont très ___.|My (girl)friends are very nice.|sympathique|ms;fs;mp;fp|fp|sympathiques;sympathique;sympathiquees;sympathiqes||acc_e|Mes amies|
irr|C’est un ___ hôtel.|It’s a beautiful hotel.|beau|ms;mv;fs;mp;fp|mv|bel;beau;belle;beaux||irr_bnv|hôtel|
irr|Ils ont un ___ appartement.|They have a new flat.|nouveau|ms;mv;fs;mp;fp|mv|nouvel;nouveau;nouvelle;nouveaux||irr_bnv|appartement|
irr|Quelle ___ journée !|What a beautiful day!|beau|ms;mv;fs;mp;fp|fs|belle;bel;beau;belles||irr_bnv|journée|
irr|C’est un ___ ami de mon père.|He’s an old friend of my father’s.|vieux|ms;mv;fs;mp;fp|mv|vieil;vieux;vieille;vieu||irr_bnv|ami|
irr|J’adore les ___ films en noir et blanc.|I love old black-and-white films.|vieux|ms;mv;fs;mp;fp|mp|vieux;vieils;vieilles;vieuxs||irr_bnv|films|
irr|Il a de ___ chaussures.|He has new shoes.|nouveau|ms;mv;fs;mp;fp|fp|nouvelles;nouveaux;nouvels;nouvelle||irr_bnv|chaussures|
irr|Il y a de ___ arbres dans le parc.|There are beautiful trees in the park.|beau|ms;mv;fs;mp;fp|mp|beaux;bels;belles;beau||irr_bnv|arbres|A2
irr|Elle est très ___.|She is very happy.|heureux|ms;fs;mp;fp|fs|heureuse;heureuxe;heureux;heureuses||irr_end|Elle|
irr|Ma sœur est très ___.|My sister is very sporty.|sportif|ms;fs;mp;fp|fs|sportive;sportife;sportif;sportives||irr_end|Ma sœur|
irr|La vie est ___ à Paris.|Life is expensive in Paris.|cher|ms;fs;mp;fp|fs|chère;chere;cher;chères||irr_end|La vie|
irr|C’est une maison ___.|It’s an old (historic) house.|ancien|ms;fs;mp;fp|fs|ancienne;anciene;ancien;anciennes||irr_end|une maison|
irr|Cette soupe est très ___.|This soup is very good.|bon|ms;fs;mp;fp|fs|bonne;bone;bon;bonnes||irr_end|Cette soupe|
irr|Les enfants sont ___.|The children are curious.|curieux|ms;fs;mp;fp|mp|curieux;curieuxs;curieuses;curieuse||irr_end|Les enfants|
irr|Ces explications sont ___.|These explanations are natural.|naturel|ms;fs;mp;fp|fp|naturelles;naturels;naturel;naturelle||irr_end|Ces explications|B1
irr|Il porte une chemise ___.|He’s wearing a white shirt.|blanc|ms;fs;mp;fp|fs|blanche;blance;blanc;blanches||irr_other|une chemise|
irr|C’est une ___ histoire.|It’s a long story.|long|ms;fs;mp;fp|fs|longue;longe;long;longues||irr_other|histoire|
irr|Ta voisine est très ___.|Your neighbour is very kind.|gentil|ms;fs;mp;fp|fs|gentille;gentile;gentil;gentilles||irr_other|Ta voisine|
irr|J’aime l’eau ___.|I like cool water.|frais|ms;fs;mp;fp|fs|fraîche;fraise;frais;fraîches||irr_other|l’eau|B1
irr|Cette réponse est ___.|This answer is wrong.|faux|ms;fs;mp;fp|fs|fausse;fauxe;faux;fausses||irr_other|Cette réponse|B1
place|Ils habitent dans une ___.|They live in a pretty house.|jolie, maison|avant;apres|avant|jolie maison;maison jolie||place_avant|habitent|
place|J’ai acheté une ___.|I bought a red car.|rouge, voiture|avant;apres|apres|voiture rouge;rouge voiture||place_apres|J’ai acheté|
place|C’est un ___.|It’s a French film.|français, film|avant;apres|apres|film français;français film||place_apres|C’est un|
place|Nous avons un ___.|We have a small dog.|petit, chien|avant;apres|avant|petit chien;chien petit||place_avant|Nous avons|
place|Elle a lu un ___.|She read an interesting book.|intéressant, livre|avant;apres|apres|livre intéressant;intéressant livre||place_apres|Elle a lu|
place|C’est une ___.|It’s a good idea.|bonne, idée|avant;apres|avant|bonne idée;idée bonne||place_avant|C’est une|
place|Il porte une ___.|He’s wearing a round hat.|ronde, casquette|avant;apres|apres|casquette ronde;ronde casquette||place_apres|Il porte|
place|Je vous présente un ___.|Let me introduce a former colleague.|ancien, collègue (= former)|avant;apres|avant|ancien collègue;collègue ancien||place_sens|Je vous présente|B2
place|Le musée se trouve dans une ___.|The museum is in an old (historic) house.|ancienne, maison (= old)|avant;apres|apres|maison ancienne;ancienne maison||place_sens|Le musée|B2
place|Victor Hugo était un ___.|Victor Hugo was a great man.|grand, homme (= great)|avant;apres|avant|grand homme;homme grand||place_sens|Victor Hugo|B2
place|J’ai enfin ma ___.|I finally have my own room.|propre, chambre (= own)|avant;apres|avant|propre chambre;chambre propre||place_sens|J’ai enfin ma|B2
place|Mets une ___, s’il te plaît.|Put on a clean shirt, please.|propre, chemise (= clean)|avant;apres|apres|chemise propre;propre chemise||place_sens|Mets une|B2
comp|Paris est ___ Lyon.|Paris is bigger than Lyon.|bigger|plus;moins;aussi|plus|plus grand que;plus grand de;grand plus que;plus grande que||comp|Paris|
comp|Le train est ___ l’avion.|The train is cheaper than the plane.|less expensive|plus;moins;aussi|moins|moins cher que;moins cher de;plus cher que;moins cher comme||comp|Le train|
comp|Mon frère est ___ moi.|My brother is as tall as me.|as tall|plus;moins;aussi|aussi|aussi grand que;aussi grand comme;si grand que;autant grand que||comp|Mon frère|
comp|Ce gâteau est ___ l’autre.|This cake is better than the other one.|bon → ?|meilleur;mieux;plus|meilleur|meilleur que;mieux que;plus bon que;meilleur de||comp_bon|Ce gâteau est|
comp|Elle chante ___ moi.|She sings better than me.|bien → ?|meilleur;mieux;plus|mieux|mieux que;meilleur que;plus bien que;mieux de||comp_bon|chante|
comp|Tu vas ___ aujourd’hui ?|Are you feeling better today?|bien → ?|meilleur;mieux;plus|mieux|mieux;meilleur;plus bien;meilleure||comp_bon|Tu vas|
comp|Cette pizza est ___ que celle d’hier.|This pizza is better than yesterday’s.|bonne → ?|meilleur;mieux;plus|meilleur|meilleure;mieux;plus bonne;meilleur||comp_bon|Cette pizza|
comp|C’est ___ film de l’année.|It’s the best film of the year.|superlative of bon|sup;meilleur;mieux|meilleur|le meilleur;le mieux;le plus bon;le meilleure||sup|de l’année|
comp|C’est la ville ___ de France.|It’s the most expensive city in France.|superlative|sup;plus;meilleur|sup|la plus chère;plus chère;la plus cher;la chère plus||sup|de France|
comp|Elle est ___ de la classe.|She’s the youngest in the class.|superlative|sup;plus;moins|sup|la plus jeune;plus jeune;la jeune plus;la plus jeunes||sup|de la classe|
comp|C’est l’hôtel ___ du quartier.|It’s the least expensive hotel in the area.|superlative (less)|sup;moins;plus|sup|le moins cher;moins cher;le plus cher;le moins chère||sup|du quartier|B1
comp|Il a ___ amis que moi.|He has more friends than me.|more + noun|plus;moins;aussi|plus|plus d’;plus des;plus;autant||comp|amis que moi|B1
comp|C’est elle qui danse ___.|She’s the one who dances best.|superlative of bien|sup;meilleur;mieux|mieux|le mieux;le meilleur;la meilleure;le plus bien||sup|danse|B1
comp|Il fait ___ chaud qu’hier.|It’s less hot than yesterday.|less|plus;moins;aussi|moins|moins;moins de;plus;aussi||comp|qu’hier|
poss|Je te présente ___ frère.|Let me introduce my brother.|my|mon;ma;mes|mon|mon;ma;mes;me||poss_1|frère|
poss|___ sœur habite à Lille.|My sister lives in Lille.|my|mon;ma;mes|ma|Ma;Mon;Mes;Me||poss_1|sœur|
poss|___ parents sont à la retraite.|My parents are retired.|my|mon;ma;mes|mes|Mes;Mon;Ma;Mais||poss_1|parents|
poss|___ amie Claire arrive demain.|My friend Claire arrives tomorrow.|amie (f, vowel)|mon;ma;mes|mon|Mon;Ma;M’;Mes||poss_1|amie|
poss|C’est ___ école.|It’s my school.|école (f, vowel)|mon;ma;mes|mon|mon;ma;m’;mes||poss_1|école|A2
poss|Paul adore ___ voiture.|Paul loves his car.|voiture (f)|son;sa;ses|sa|sa;son;ses;leur||poss_3|voiture|
poss|Marie a perdu ___ portefeuille.|Marie lost her wallet.|portefeuille (m)|son;sa;ses|son|son;sa;ses;leur||poss_3|portefeuille|
poss|Il parle souvent de ___ enfants.|He often talks about his children.|enfants (pl)|son;sa;ses|ses|ses;son;sa;leurs||poss_3|enfants|
poss|Elle a oublié ___ adresse.|She forgot her address.|adresse (f, vowel)|son;sa;ses|son|son;sa;s’;ses||poss_3|adresse|A2
poss|Nous avons vendu ___ maison.|We sold our house.|our|notre;nos;votre|notre|notre;nos;nôtre;leur||poss_pl|maison|
poss|Les voisins promènent ___ chien.|The neighbours are walking their dog.|their (one)|leur;leurs;son|leur|leur;leurs;son;ses||poss_pl|chien|
poss|Les voisins adorent ___ enfants.|The neighbours adore their children.|their (several)|leur;leurs;son|leurs|leurs;leur;ses;son||poss_pl|enfants|
poss|Montrez-moi ___ papiers, s’il vous plaît.|Show me your papers, please.|your (vous, pl)|votre;vos;notre|vos|vos;votre;vôtre;tes||poss_pl|papiers|
poss|Où sont ___ billets ?|Where are our tickets?|our (pl)|notre;nos;votre|nos|nos;notre;nôtres;nous||poss_pl|billets|
`
});
