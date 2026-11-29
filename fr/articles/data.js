/* Articles et déterminants: definite or indefinite, the partitive, de after negation and quantities,
   à and de + article, demonstratives. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-art', step1: 'Which article?', step1Short: 'Article', scoreLabel: 'Articles right',
  kinds: [],
  topics: {
    def: 'Défini ou indéfini · le café or un café',
    part: 'Partitif · du pain, de l’eau',
    neg: 'Négation et quantité · pas de, beaucoup de',
    contr: 'à et de + article · au, aux, du, des',
    dem: 'Démonstratifs · ce, cet, cette, ces'
  },
  levels: { def: 'A1', part: 'A1', neg: 'A2', contr: 'A1', dem: 'A1' },
  subs: {
    def: [['gen', 'Likes and general truths: j’aime le café', 'def_gen'], ['one', 'One of many: un, une, des', 'indef'], ['known', 'The one we know: le, la, les', 'def_spec']],
    part: [['food', 'Food and drink: du pain, de l’eau', 'part_food'], ['abs', 'Activities and qualities: du sport, de la patience', 'part_abs'], ['vs', 'aimer le café or boire du café', 'part_vs_def']],
    neg: [['pas', 'pas de, plus de, jamais de', 'neg_de'], ['qty', 'beaucoup de, un peu de, assez de', 'qty_de'], ['exc', 'Exceptions: ce n’est pas un …', 'neg_exc']],
    contr: [['a', 'au, à la, à l’, aux', 'contr_a'], ['de', 'du, de la, de l’, des', 'contr_de']]
  },
  opts: {
    def: { name: 'article défini · definite article', use: 'le, la, l’, les: a thing we know or have mentioned, and things in general after aimer, adorer, préférer, détester' },
    indef: { name: 'article indéfini · indefinite article', use: 'un, une, des: one (or some) of many, mentioned for the first time; things you can count' },
    part: { name: 'partitif · partitive', use: 'du, de la, de l’, des: an unknown amount of something you don’t count (du pain, de l’eau), and activities with faire (faire du sport)' },
    de: { name: 'de seul · de alone', use: 'de / d’ with no article: after a negation (pas de, plus de, jamais de) and after quantity words (beaucoup de, un peu de, assez de, un kilo de)' },
    a: { name: 'à + article · au, à la, à l’, aux', use: 'à + le = au, à + les = aux; à la and à l’ do not change' },
    deart: { name: 'de + article · du, de la, de l’, des', use: 'de + le = du, de + les = des; de la and de l’ do not change' },
    ce: { name: 'ce · masculine', use: 'masculine singular before a consonant: ce livre, ce garçon' },
    cet: { name: 'cet · masculine before a vowel', use: 'masculine singular before a vowel or a silent h: cet homme, cet ami, cet hôtel' },
    cette: { name: 'cette · feminine', use: 'every feminine singular noun: cette femme, cette idée' },
    ces: { name: 'ces · plural', use: 'every plural noun, masculine or feminine: ces livres, ces idées' }
  },
  rules: {
    def_gen: ['Likes, dislikes and general truths: le, la, les', 'After aimer, adorer, préférer, détester and in general statements, French uses the definite article where English uses nothing: j’aime le chocolat, les chats sont indépendants.', 'J’adore le fromage.'],
    def_spec: ['A thing we know: le, la, les', 'A thing both speakers know, that is unique, or that was mentioned before takes the definite article: la gare, le président, le livre que tu m’as prêté.', 'Tu as vu la nouvelle voiture de Paul ?'],
    indef: ['One of many: un, une, des', 'un, une for one thing among many, new in the conversation; des for several. English often has no article in the plural (I have friends), French always has one (j’ai des amis).', 'J’ai un frère et deux sœurs.'],
    part_food: ['Food and drink: du, de la, de l’', 'For an amount you don’t count (some bread, some water), use the partitive: du pain, de la soupe, de l’eau, des pâtes.', 'Je bois de l’eau.'],
    part_abs: ['Activities and qualities: faire du sport, avoir de la patience', 'faire + du / de la for sports and activities (faire du vélo, faire de la musique) and for abstract qualities (avoir de la chance, du courage).', 'Elle fait du yoga le mardi.'],
    part_vs_def: ['aimer le café, but boire du café', 'aimer, adorer, préférer talk about the thing in general: le, la, les. manger, boire, acheter, prendre talk about an amount: du, de la, des.', 'J’aime le café, alors je bois du café le matin.'],
    neg_de: ['After a negation: de', 'After ne … pas, ne … plus, ne … jamais, un, une, du, de la and des become de (d’ before a vowel): je n’ai pas de voiture, il ne boit jamais d’alcool.', 'Je n’ai pas de frères.'],
    qty_de: ['After quantities: de', 'Quantity words take de with no article: beaucoup de, un peu de, assez de, trop de, peu de, un kilo de, une bouteille de, un verre de.', 'Il y a beaucoup de monde.'],
    neg_exc: ['Exceptions: être, and the definite article', 'After être the article stays: ce n’est pas un problème. le, la, les never change after a negation: je n’aime pas le café.', 'Ce n’est pas une bonne idée.'],
    contr_a: ['à + article: au, aux', 'à + le = au, à + les = aux. à la and à l’ stay: je vais au cinéma, à la plage, à l’école, aux États-Unis.', 'Je vais au marché.'],
    contr_de: ['de + article: du, des', 'de + le = du, de + les = des. de la and de l’ stay: la voiture du voisin, la fin de la journée, le prix de l’essence, les jouets des enfants.', 'C’est le livre du professeur.'],
    dem: ['ce, cet, cette, ces', 'ce before a masculine noun, cet before a masculine noun starting with a vowel or silent h, cette before any feminine noun, ces in the plural. Add -ci or -là to point: ce livre-ci, cette maison-là.', 'Cet hôtel est très calme.']
  },
  data: `
def|J’adore ___ chocolat noir.|I love dark chocolate.||def;indef;part|def|le;un;du;de||def_gen|J’adore|
def|Il y a ___ pharmacie près d’ici ?|Is there a pharmacy near here?||def;indef;part|indef|une;la;de la;des||indef|Il y a|
def|Mon frère déteste ___ chats.|My brother hates cats.||def;indef;part|def|les;des;de;aux||def_gen|déteste|
def|J’ai ___ idée !|I’ve got an idea!||def;indef;part|indef|une;l’;la;de l’||indef|J’ai|
def|Où est ___ gare, s’il vous plaît ?|Where is the station, please?||def;indef;part|def|la;une;de la;les||def_spec|Où est|
def|Nous avons ___ amis à Montréal.|We have friends in Montreal.||def;indef;part|indef|des;les;de;du||indef|Nous avons|
def|___ soleil se lève à six heures.|The sun rises at six.||def;indef;part|def|Le;Un;Du;De||def_spec|se lève|
def|Elle préfère ___ thé.|She prefers tea.||def;indef;part|def|le;un;du;de||def_gen|préfère|
def|C’est ___ très bon restaurant.|It’s a very good restaurant.||def;indef;part|indef|un;le;du;de||indef|C’est|
def|___ enfants adorent les vacances.|Children love holidays.||def;indef;part|def|Les;Des;De;Aux||def_gen|adorent|
def|Tu as vu ___ film dont je t’ai parlé ?|Have you seen the film I told you about?||def;indef;part|def|le;un;du;ce||def_spec|dont je t’ai parlé|A2
def|Je cherche ___ appartement avec un balcon.|I’m looking for a flat with a balcony.||def;indef;part|indef|un;l’;de l’;une||indef|Je cherche|
def|___ Français mangent beaucoup de pain.|The French eat a lot of bread.||def;indef;part|def|Les;Des;De;Du||def_gen|mangent|A2
def|Il a ___ voiture rouge.|He has a red car.||def;indef;part|indef|une;la;de la;un||indef|Il a|
def|Ferme ___ porte, s’il te plaît.|Close the door, please.||def;indef;part|def|la;une;de la;cette||def_spec|Ferme|
part|Je bois ___ eau.|I drink water.||part;def;indef|part|de l’;l’;une;du||part_food|Je bois|
part|Tu veux ___ pain ?|Do you want some bread?||part;def;indef|part|du;le;un;de||part_food|Tu veux|
part|On mange ___ soupe ce soir.|We’re having soup tonight.||part;def;indef|part|de la;la;une;du||part_food|On mange|
part|Il faut acheter ___ lait.|We need to buy milk.||part;def;indef|part|du;le;de la;un||part_food|acheter|
part|Elle met ___ sucre dans son café.|She puts sugar in her coffee.||part;def;indef|part|du;le;de;un||part_food|met|
part|Il y a ___ pâtes dans le placard.|There’s pasta in the cupboard.||part;def;indef|part|des;les;de;du||part_food|Il y a|
part|Le samedi, je fais ___ vélo.|On Saturdays I go cycling.||part;def;indef|part|du;le;de;un||part_abs|je fais|
part|Ma fille fait ___ piano.|My daughter plays the piano.||part;def;indef|part|du;le;au;de||part_abs|fait|A2
part|Il faut ___ patience avec les enfants.|You need patience with children.||part;def;indef|part|de la;la;une;du||part_abs|Il faut|A2
part|Tu as ___ chance !|You’re lucky!||part;def;indef|part|de la;la;une;du||part_abs|Tu as|A2
part|J’aime ___ fromage, alors j’en mange souvent.|I like cheese, so I often eat it.||part;def;indef|def|le;du;un;de||part_vs_def|J’aime|
part|J’aime le café, alors je bois ___ café tous les matins.|I like coffee, so I drink coffee every morning.||part;def;indef|part|du;le;un;de||part_vs_def|je bois|
part|Nous adorons ___ cuisine italienne.|We love Italian food.||part;def;indef|def|la;de la;une;des||part_vs_def|Nous adorons|
part|Au petit-déjeuner, je prends ___ céréales.|For breakfast I have cereal.||part;def;indef|part|des;les;de;du||part_vs_def|je prends|A2
part|Elle n’aime pas ___ viande, elle est végétarienne.|She doesn’t like meat; she’s a vegetarian.||part;def;indef|def|la;de la;de;une||part_vs_def|n’aime pas|A2
neg|Je n’ai pas ___ voiture.|I don’t have a car.||de;indef;part;def|de|de;une;la;d’une||neg_de|n’ai pas|
neg|Il ne boit jamais ___ alcool.|He never drinks alcohol.||de;indef;part;def|de|d’;de l’;l’;du||neg_de|ne boit jamais|
neg|Il n’y a plus ___ lait.|There’s no more milk.||de;indef;part;def|de|de;du;le;un||neg_de|n’y a plus|
neg|Nous n’avons pas ___ enfants.|We don’t have children.||de;indef;part;def|de|d’;des;les;de les||neg_de|n’avons pas|
neg|Tu ne manges pas ___ viande ?|Don’t you eat meat?||de;indef;part;def|de|de;de la;la;une||neg_de|ne manges pas|
neg|Elle ne fait pas ___ sport.|She doesn’t do any sport.||de;indef;part;def|de|de;du;le;un||neg_de|ne fait pas|
neg|Il y a beaucoup ___ monde ici.|There are a lot of people here.||de;indef;part;def|de|de;du;des;le||qty_de|beaucoup|
neg|Je voudrais un kilo ___ tomates.|I’d like a kilo of tomatoes.||de;indef;part;def|de|de;des;les;du||qty_de|un kilo|
neg|Tu as assez ___ argent ?|Do you have enough money?||de;indef;part;def|de|d’;de l’;l’;du||qty_de|assez|
neg|Ajoute un peu ___ sel.|Add a little salt.||de;indef;part;def|de|de;du;le;des||qty_de|un peu|
neg|J’ai bu trop ___ café.|I drank too much coffee.||de;indef;part;def|de|de;du;le;des||qty_de|trop|
neg|Une bouteille ___ eau, s’il vous plaît.|A bottle of water, please.||de;indef;part;def|de|d’;de l’;l’;du||qty_de|Une bouteille|
neg|Ce n’est pas ___ problème.|It’s not a problem.||de;indef;part;def|indef|un;de;le;du||neg_exc|Ce n’est pas|
neg|Je n’aime pas ___ poisson.|I don’t like fish.|aimer|de;indef;part;def|def|le;de;du;un||neg_exc|Je n’aime pas|
neg|Ce ne sont pas ___ touristes, ce sont des étudiants.|They’re not tourists, they’re students.||de;indef;part;def|indef|des;de;les;d’||neg_exc|Ce ne sont pas|B1
neg|Il ne regarde jamais ___ télé.|He never watches TV.||de;indef;part;def|def|la;de;de la;une||neg_exc|ne regarde jamais|B1
contr|Je vais ___ cinéma ce soir.|I’m going to the cinema tonight.|à + le|a;deart|a|au;à le;à la;aux||contr_a|Je vais|
contr|Les enfants sont ___ école.|The children are at school.|à + l’|a;deart|a|à l’;au;à la;aux||contr_a|sont|
contr|On va ___ plage ?|Shall we go to the beach?|à + la|a;deart|a|à la;au;à l’;aux||contr_a|On va|
contr|Elle parle ___ voisins.|She’s talking to the neighbours.|à + les|a;deart|a|aux;à les;au;des||contr_a|parle|
contr|J’ai mal ___ dos.|My back hurts.|à + le|a;deart|a|au;à le;du;à la||contr_a|J’ai mal|
contr|Il a téléphoné ___ médecin.|He phoned the doctor.|à + le|a;deart|a|au;à le;du;le||contr_a|a téléphoné|
contr|Une glace ___ fraise, s’il vous plaît.|A strawberry ice cream, please.|à + la|a;deart|a|à la;au;de la;à||contr_a|Une glace|A2
contr|C’est la voiture ___ voisin.|It’s the neighbour’s car.|de + le|a;deart|deart|du;de le;de la;au||contr_de|la voiture|
contr|Il revient ___ États-Unis.|He’s coming back from the United States.|de + les|a;deart|deart|des;de les;aux;du||contr_de|revient|
contr|La fin ___ film était triste.|The end of the film was sad.|de + le|a;deart|deart|du;de le;de la;des||contr_de|La fin|
contr|Je sors ___ bureau à six heures.|I leave the office at six.|de + le|a;deart|deart|du;de le;au;de l’||contr_de|Je sors|
contr|Le prix ___ essence a augmenté.|The price of petrol has gone up.|de + l’|a;deart|deart|de l’;du;de la;des||contr_de|Le prix|
contr|Nous parlons ___ vacances.|We’re talking about the holidays.|de + les|a;deart|deart|des;de les;aux;du||contr_de|Nous parlons|
contr|La porte ___ maison est ouverte.|The door of the house is open.|de + la|a;deart|deart|de la;du;à la;des||contr_de|La porte|
contr|Il joue ___ tennis le samedi.|He plays tennis on Saturdays.|jouer à (sport)|a;deart|a|au;du;à le;de||contr_a|joue|
contr|Mon frère joue ___ guitare.|My brother plays the guitar.|jouer de (instrument)|a;deart|deart|de la;à la;du;la||contr_de|joue|A2
contr|On se retrouve à côté ___ musée ?|Shall we meet next to the museum?|à côté de + le|a;deart|deart|du;de le;au;de la||contr_de|à côté|A2
dem|___ livre est très intéressant.|This book is very interesting.|livre (m)|ce;cet;cette;ces|ce|Ce;Cet;Cette;Ces||dem|livre|
dem|___ homme est mon professeur.|This man is my teacher.|homme (m, silent h)|ce;cet;cette;ces|cet|Cet;Ce;Cette;Ces||dem|homme|
dem|Tu connais ___ fille ?|Do you know this girl?|fille (f)|ce;cet;cette;ces|cette|cette;ce;cet;ces||dem|fille|
dem|___ chaussures sont trop petites.|These shoes are too small.|chaussures (f pl)|ce;cet;cette;ces|ces|Ces;Cettes;Ce;Cette||dem|chaussures|
dem|___ hôtel est complet.|This hotel is full.|hôtel (m, silent h)|ce;cet;cette;ces|cet|Cet;Ce;Cette;Ces||dem|hôtel|
dem|J’adore ___ idée !|I love this idea!|idée (f)|ce;cet;cette;ces|cette|cette;cet;ce;ces||dem|idée|
dem|___ ami vient de Belgique.|This friend comes from Belgium.|ami (m)|ce;cet;cette;ces|cet|Cet;Ce;Cette;Ces||dem|ami|
dem|Qui est ___ garçon ?|Who is that boy?|garçon (m)|ce;cet;cette;ces|ce|ce;cet;cette;ces||dem|garçon|
dem|___ été, nous partons en Bretagne.|This summer we’re going to Brittany.|été (m)|ce;cet;cette;ces|cet|Cet;Ce;Cette;Ces||dem|été|A2
dem|___ semaine, je travaille beaucoup.|This week I’m working a lot.|semaine (f)|ce;cet;cette;ces|cette|Cette;Ce;Cet;Ces||dem|semaine|
dem|Je prends ___ pommes-là.|I’ll take those apples.|pommes (f pl)|ce;cet;cette;ces|ces|ces;cette;cettes;ce||dem|pommes|
dem|___ matin, il a plu.|This morning it rained.|matin (m)|ce;cet;cette;ces|ce|Ce;Cet;Cette;Ces||dem|matin|
dem|Tu as lu ___ article ?|Have you read this article?|article (m)|ce;cet;cette;ces|cet|cet;ce;cette;ces||dem|article|
dem|___ exercices sont difficiles.|These exercises are hard.|exercices (m pl)|ce;cet;cette;ces|ces|Ces;Cets;Ce;Cet||dem|exercices|
`
});
