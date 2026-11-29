/* Pronoms et relatives: object pronouns, y and en, two pronouns together, relative pronouns,
   lequel and ce qui / ce que, stressed pronouns. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-pron', step1: 'Which pronoun?', step1Short: 'Pronoun', scoreLabel: 'Pronouns right',
  kinds: [],
  topics: {
    cod: 'COD ou COI · le, la, les or lui, leur',
    yen: 'y et en · j’y vais, j’en veux',
    ordre: 'Deux pronoms · je le lui donne',
    rel: 'Relatifs · qui, que, dont, où',
    lequel: 'lequel, ce qui, ce que · avec lequel, ce dont',
    ton: 'Pronoms toniques · moi, toi, lui, eux'
  },
  levels: { cod: 'A2', yen: 'B1', ordre: 'B2', rel: 'B1', lequel: 'B2', ton: 'A2' },
  subs: {
    cod: [['cod', 'le, la, les: direct object', 'cod'], ['coi', 'lui, leur: à + person', 'coi'], ['pc', 'je l’ai vue: passé composé', 'cod_pc']],
    yen: [['y', 'y: there, à + thing', 'y'], ['en', 'en: some, of it, de + thing', 'en'], ['le', 'le, la or en?', 'yen_le']],
    rel: [['qq', 'qui or que', 'rel_qui rel_que'], ['dont', 'dont', 'rel_dont'], ['ou', 'où: place and time', 'rel_ou']],
    lequel: [['ce', 'ce qui, ce que, ce dont', 'rel_ce'], ['leq', 'avec lequel, auquel, duquel', 'rel_leq']]
  },
  opts: {
    cod: { name: 'COD · direct object', use: 'le, la, l’, les replace a thing or person with no preposition: je vois Marie → je la vois' },
    coi: { name: 'COI · indirect object', use: 'lui, leur replace à + person: je parle à Marie → je lui parle. me, te, nous, vous can be either' },
    y: { name: 'y · there, to it', use: 'replaces a place (à Paris, chez moi, dans la boîte) or à + thing (penser à ses vacances → y penser)' },
    en: { name: 'en · some, of it, from there', use: 'replaces de + thing (du pain, de l’eau, des amis, parler de ça), a quantity (j’en ai deux), and de + place (j’en viens)' },
    le: { name: 'le, la, les · it, them', use: 'a definite thing (le pain, cette voiture, mes clés): je le prends' },
    o1: { name: 'me, te, se, nous, vous + le, la, les', use: 'first: me / te / se / nous / vous, then le / la / les: il me le donne' },
    o2: { name: 'le, la, les + lui, leur', use: 'le / la / les come before lui / leur: je le lui donne' },
    o3: { name: 'y and en last', use: 'y and en always come last, and en after y: je lui en parle, il y en a' },
    qui: { name: 'qui · subject', use: 'the person or thing that does the action; the verb follows: l’homme qui parle' },
    que: { name: 'que · object', use: 'the object of the next verb, which has its own subject: le livre que je lis' },
    dont: { name: 'dont · of which, whose', use: 'replaces de + noun: le film dont je parle (parler de), l’ami dont le frère …' },
    ou: { name: 'où · where, when', use: 'a place or a time: la ville où j’habite, le jour où il est né' },
    lequel: { name: 'préposition + lequel · with which', use: 'after a preposition for a thing: le stylo avec lequel j’écris, la raison pour laquelle' },
    auquel: { name: 'auquel · to which', use: 'à + lequel: le projet auquel je pense, les questions auxquelles' },
    duquel: { name: 'duquel · near which', use: 'de + lequel after a compound preposition: le parc près duquel j’habite' },
    cequi: { name: 'ce qui · what (subject)', use: 'what, as the subject: ce qui m’intéresse, c’est …' },
    ceque: { name: 'ce que · what (object)', use: 'what, as the object: dis-moi ce que tu veux' },
    cedont: { name: 'ce dont · what (+ de)', use: 'what, with a verb that takes de: ce dont j’ai besoin' },
    moi: { name: 'moi, toi, nous, vous', use: 'stressed pronouns for me, you, us, you all: après prepositions (avec moi), after c’est, for emphasis (Moi, je …)' },
    lui: { name: 'lui, elle, eux, elles', use: 'stressed pronouns for him, her, them: chez lui, avec elle, sans eux' }
  },
  rules: {
    cod: ['Direct object: le, la, les', 'A noun with no preposition after the verb (regarder, voir, aimer, attendre, chercher, écouter) becomes le, la, l’, les, placed before the verb: je regarde la télé → je la regarde.', 'Le film ? Je l’ai déjà vu.'],
    coi: ['Indirect object: lui, leur', 'à + a person becomes lui (one person) or leur (several): parler à, téléphoner à, répondre à, donner à, demander à, écrire à. Never use leur with -s here.', 'Je téléphone à ma mère → Je lui téléphone.'],
    cod_pc: ['Object pronouns in the passé composé', 'The pronoun goes before avoir: je l’ai vu. With a direct object pronoun before avoir, the participle agrees: la lettre, je l’ai écrite; les clés, je les ai prises.', 'Ta sœur ? Je l’ai vue hier.'],
    y: ['y: places and à + thing', 'y replaces a place (à, en, chez, dans + place) or à + a thing (penser à, répondre à une lettre, s’intéresser à): Tu vas à Paris ? Oui, j’y vais. For people with à use lui / leur or à + stressed pronoun.', 'Tu penses à ton examen ? Oui, j’y pense.'],
    en: ['en: de + thing, quantities', 'en replaces de + a thing (parler de, avoir besoin de), the partitive (du, de la, des) and quantities (j’en ai trois, il y en a beaucoup). Keep the number: J’en veux deux.', 'Tu veux du café ? Oui, j’en veux.'],
    yen_le: ['le, la or en?', 'A definite thing (le, la, les, mon, ce + noun) → le, la, les. An indefinite amount (du, de la, des, un, a number, beaucoup de) → en.', 'Tu as mon livre ? Oui, je l’ai. Tu as des livres ? Oui, j’en ai.'],
    ordre: ['Two pronouns: the order', 'me / te / se / nous / vous → le / la / les → lui / leur → y → en: il me le donne, je le lui donne, je leur en parle, il y en a.', 'Je le lui ai donné.'],
    rel_qui: ['qui: the subject', 'qui is the subject of the verb that follows (often directly): la femme qui parle, le train qui arrive. qui never becomes qu’.', 'C’est le train qui va à Lyon.'],
    rel_que: ['que: the object', 'que is the object; the next verb has its own subject: le livre que je lis, la femme que tu connais. Before a vowel: qu’.', 'Le gâteau que tu as fait est délicieux.'],
    rel_dont: ['dont: replaces de', 'dont replaces de + noun after verbs and expressions with de (parler de, avoir besoin de, se souvenir de, être fier de) and expresses whose: l’homme dont la fille est médecin.', 'C’est le livre dont je t’ai parlé.'],
    rel_ou: ['où: place and time', 'où for a place (la ville où je suis né) and a time (le jour où, l’année où, au moment où). Never quand in this use.', 'Je me souviens du jour où nous nous sommes rencontrés.'],
    rel_ce: ['ce qui, ce que, ce dont', 'When there is no noun before the relative: ce qui (subject), ce que (object), ce dont (with de). Dis-moi ce que tu veux. Ce qui compte, c’est la santé.', 'Je ne comprends pas ce qu’il dit.'],
    rel_leq: ['preposition + lequel', 'After a preposition, for things: avec lequel, pour laquelle, sans lesquels. à + lequel = auquel, auxquels, auxquelles; de + lequel = duquel (after près de, à côté de, au milieu de). For people, preposition + qui is common: l’ami avec qui je travaille.', 'Voici le stylo avec lequel j’ai signé.'],
    ton: ['Stressed pronouns', 'moi, toi, lui, elle, nous, vous, eux, elles after prepositions (avec moi, chez eux), after c’est (c’est lui), in short answers (Et toi ?), for emphasis (Moi, je préfère le thé) and in comparisons (plus grand que moi).', 'Tu viens avec moi ?']
  },
  data: `
cod|Tu regardes la télé ? Oui, je ___ regarde.|Are you watching TV? Yes, I’m watching it.|la télé|cod;coi|cod|la;lui;le;leur||cod|regardes la télé|
cod|Tu connais Pierre ? Oui, je ___ connais bien.|Do you know Pierre? Yes, I know him well.|Pierre|cod;coi|cod|le;lui;la;leur||cod|connais Pierre|
cod|Tu as téléphoné à ta mère ? Oui, je ___ ai téléphoné.|Did you phone your mother? Yes, I phoned her.|à ta mère|cod;coi|coi|lui;l’;la;leur||coi|à ta mère|
cod|Tu parles à tes voisins ? Non, je ne ___ parle pas.|Do you talk to your neighbours? No, I don’t talk to them.|à tes voisins|cod;coi|coi|leur;les;leurs;lui||coi|à tes voisins|
cod|J’attends mes amis. Je ___ attends depuis une heure.|I’m waiting for my friends. I’ve been waiting for them for an hour.|mes amis|cod;coi|cod|les;leur;eux;lui||cod|J’attends mes amis|
cod|Tu as répondu à Julie ? Oui, je ___ ai répondu.|Did you reply to Julie? Yes, I replied to her.|à Julie|cod;coi|coi|lui;l’;la;elle||coi|à Julie|
cod|Elle cherche ses clés. Elle ___ cherche partout.|She’s looking for her keys. She’s looking for them everywhere.|ses clés|cod;coi|cod|les;leur;lui;en||cod|ses clés|
cod|Il écrit souvent à ses parents ? Oui, il ___ écrit chaque semaine.|Does he often write to his parents? Yes, he writes to them every week.|à ses parents|cod;coi|coi|leur;les;leurs;lui||coi|à ses parents|
cod|J’aime beaucoup cette chanson. Je ___ écoute tout le temps.|I love this song. I listen to it all the time.|cette chanson|cod;coi|cod|l’;lui;la;y||cod|cette chanson|
cod|Il demande l’heure au passant ? Oui, il ___ demande l’heure.|Is he asking the passer-by the time? Yes, he’s asking him the time.|au passant|cod;coi|coi|lui;le;l’;leur||coi|au passant|
cod|Ta sœur ? Je ___ hier.|Your sister? I saw her yesterday.|voir, passé composé|cod;coi|cod|l’ai vue;l’ai vu;lui ai vue;la ai vue||cod_pc|Ta sœur|B1
cod|Les photos ? Je ___ à Paul.|The photos? I showed them to Paul.|montrer, passé composé|cod;coi|cod|les ai montrées;les ai montré;leur ai montrées;ai les montrées||cod_pc|Les photos|B1
cod|Ces chaussures, je ___ en solde.|These shoes, I bought them in the sale.|acheter, passé composé|cod;coi|cod|les ai achetées;les ai acheté;les ai achetés;ai achetées les||cod_pc|Ces chaussures|B1
cod|Les clés ? Je ne ___ pas trouvées.|The keys? I didn’t find them.|trouver, passé composé|cod;coi|cod|les ai;leur ai;les ont;ai les||cod_pc|Les clés|B1
yen|Tu vas à Paris ? Oui, j’___ vais demain.|Are you going to Paris? Yes, I’m going there tomorrow.|à Paris|y;en;le|y|y;en;le;lui||y|à Paris|
yen|Tu veux du café ? Oui, j’___ veux bien.|Would you like some coffee? Yes, I’d love some.|du café|y;en;le|en|en;y;le;la||en|du café|
yen|Tu penses à ton examen ? Oui, j’___ pense tout le temps.|Are you thinking about your exam? Yes, I think about it all the time.|à ton examen|y;en;le|y|y;en;lui;le||y|à ton examen|
yen|Combien de frères as-tu ? J’___ ai deux.|How many brothers do you have? I have two.|de frères|y;en;le|en|en;y;les;leur||en|Combien de frères|
yen|Il y a du lait ? Non, il n’y ___ a plus.|Is there any milk? No, there isn’t any more.|du lait|y;en;le|en|en;y;le;a||en|du lait|
yen|Tu es déjà allé au Japon ? Non, je n’___ suis jamais allé.|Have you ever been to Japan? No, I’ve never been there.|au Japon|y;en;le|y|y;en;le;lui||y|au Japon|
yen|Tu parles de ton travail ? Non, je n’___ parle jamais.|Do you talk about your work? No, I never talk about it.|de ton travail|y;en;le|en|en;y;le;lui||en|de ton travail|
yen|Tu as besoin de ton ordinateur ? Oui, j’___ ai besoin.|Do you need your computer? Yes, I need it.|de ton ordinateur|y;en;le|en|en;y;l’;le||en|besoin de ton ordinateur|
yen|Elle s’intéresse à la politique ? Oui, elle s’___ intéresse beaucoup.|Is she interested in politics? Yes, she’s very interested in it.|à la politique|y;en;le|y|y;en;la;lui||y|à la politique|B1
yen|Tu as mon livre ? Oui, je ___ ai.|Have you got my book? Yes, I’ve got it.|mon livre|y;en;le|le|l’;en;y;le||yen_le|mon livre|
yen|Tu as des livres en français ? Oui, j’___ ai beaucoup.|Do you have books in French? Yes, I have a lot.|des livres|y;en;le|en|en;les;y;l’||yen_le|des livres|
yen|Tu prends la voiture ? Oui, je ___ prends.|Are you taking the car? Yes, I’m taking it.|la voiture|y;en;le|le|la;en;y;lui||yen_le|la voiture|
yen|Tu manges des fruits ? Oui, j’___ mange tous les jours.|Do you eat fruit? Yes, I eat some every day.|des fruits|y;en;le|en|en;les;y;l’||yen_le|des fruits|
yen|Tu connais cette ville ? Oui, je ___ connais bien.|Do you know this town? Yes, I know it well.|cette ville|y;en;le|le|la;en;y;lui||yen_le|cette ville|
ordre|Il me donne le livre. Il ___ donne.|He gives me the book. He gives it to me.|me + le|o1;o2;o3|o1|me le;le me;me lui;le lui||ordre|me donne le livre|
ordre|Je donne la clé à Paul. Je ___ donne.|I give the key to Paul. I give it to him.|la + lui|o1;o2;o3|o2|la lui;lui la;la le;l’y||ordre|à Paul|
ordre|Tu montres les photos à tes parents ? Oui, je ___ montre.|Are you showing the photos to your parents? Yes, I’m showing them to them.|les + leur|o1;o2;o3|o2|les leur;leur les;les leurs;leurs les||ordre|à tes parents|
ordre|Elle nous explique la règle. Elle ___ explique.|She explains the rule to us. She explains it to us.|nous + la|o1;o2;o3|o1|nous l’;la nous;l’nous;nous la||ordre|nous explique la règle|
ordre|Il parle de ses projets à sa femme. Il ___ parle.|He talks about his plans to his wife. He talks to her about them.|lui + en|o1;o2;o3|o3|lui en;en lui;y en;la en||ordre|à sa femme|
ordre|Il y a des pommes ? Oui, il ___ a.|Are there any apples? Yes, there are some.|y + en|o1;o2;o3|o3|y en;en y;les y;y les||ordre|des pommes|
ordre|Tu m’as rendu les clés ? Oui, je ___ ai rendues.|Did you give me back the keys? Yes, I gave them back to you.|te + les|o1;o2;o3|o1|te les;les te;te leur;les t’||ordre|m’as rendu les clés|
ordre|Tu as envoyé le colis à ta sœur ? Oui, je ___ ai envoyé.|Did you send the parcel to your sister? Yes, I sent it to her.|le + lui|o1;o2;o3|o2|le lui;lui le;l’ lui;la lui||ordre|à ta sœur|
ordre|Donne-___ !|Give it to me!||o1;o2;o3|o1|le-moi;moi-le;me-le;le-me||ordre|Donne|In the affirmative imperative: verb-le-moi.|
ordre|Vous avez parlé du problème au directeur ? Oui, nous ___ avons parlé.|Did you speak to the director about the problem? Yes, we spoke to him about it.|lui + en|o1;o2;o3|o3|lui en;en lui;le lui;y en||ordre|au directeur|
rel|C’est le train ___ va à Lyon.|It’s the train that goes to Lyon.||qui;que;dont;ou|qui|qui;que;dont;où||rel_qui|va à Lyon|
rel|Le gâteau ___ tu as fait est délicieux.|The cake you made is delicious.||qui;que;dont;ou|que|que;qui;dont;où||rel_que|tu as fait|
rel|La ville ___ j’habite est très calme.|The town where I live is very quiet.||qui;que;dont;ou|ou|où;que;dont;qui||rel_ou|j’habite|
rel|C’est le livre ___ je t’ai parlé.|It’s the book I told you about.|parler de|qui;que;dont;ou|dont|dont;que;qui;où||rel_dont|je t’ai parlé|
rel|La femme ___ parle avec Paul est ma tante.|The woman talking with Paul is my aunt.||qui;que;dont;ou|qui|qui;que;dont;où||rel_qui|parle avec Paul|
rel|Le film ___ nous avons vu était génial.|The film we saw was great.||qui;que;dont;ou|que|que;qui;dont;où||rel_que|nous avons vu|
rel|Je me souviens du jour ___ nous nous sommes rencontrés.|I remember the day we met.||qui;que;dont;ou|ou|où;quand;que;dont||rel_ou|du jour|
rel|Voici l’ordinateur ___ j’ai besoin.|Here’s the computer I need.|avoir besoin de|qui;que;dont;ou|dont|dont;que;qui;où||rel_dont|j’ai besoin|
rel|C’est un ami ___ le frère est acteur.|He’s a friend whose brother is an actor.||qui;que;dont;ou|dont|dont;qui;que;où||rel_dont|le frère est acteur|
rel|Les gens ___ j’ai rencontrés étaient sympas.|The people I met were nice.||qui;que;dont;ou|que|que;qui;dont;où||rel_que|j’ai rencontrés|
rel|C’est un restaurant ___ on mange très bien.|It’s a restaurant where you eat very well.||qui;que;dont;ou|ou|où;que;qui;dont||rel_ou|on mange|
rel|J’ai un collègue ___ habite à Lille.|I have a colleague who lives in Lille.||qui;que;dont;ou|qui|qui;qu’;dont;où||rel_qui|habite à Lille|
rel|C’est le projet ___ il est le plus fier.|It’s the project he is proudest of.|être fier de|qui;que;dont;ou|dont|dont;que;qui;où||rel_dont|le plus fier|B2
rel|L’année ___ je suis né, il a beaucoup neigé.|The year I was born, it snowed a lot.||qui;que;dont;ou|ou|où;quand;que;dont||rel_ou|L’année|
lequel|Dis-moi ___ tu veux.|Tell me what you want.||cequi;ceque;cedont|ceque|ce que;ce qui;ce dont;que||rel_ce|tu veux|
lequel|___ m’intéresse, c’est l’histoire.|What interests me is history.||cequi;ceque;cedont|cequi|Ce qui;Ce que;Ce dont;Qui||rel_ce|m’intéresse|
lequel|Voilà ___ j’ai besoin.|That’s what I need.|avoir besoin de|cequi;ceque;cedont|cedont|ce dont;ce que;ce qui;dont||rel_ce|j’ai besoin|
lequel|Je ne comprends pas ___ il dit.|I don’t understand what he’s saying.||cequi;ceque;cedont|ceque|ce qu’;ce qui;qu’;ce dont||rel_ce|il dit|
lequel|Tout ___ brille n’est pas or.|All that glitters is not gold.||cequi;ceque;cedont|cequi|ce qui;ce que;qui;ce dont||rel_ce|brille|
lequel|Raconte-moi ___ tu te souviens.|Tell me what you remember.|se souvenir de|cequi;ceque;cedont|cedont|ce dont;ce que;ce qui;dont||rel_ce|tu te souviens|
lequel|Voici le stylo avec ___ j’ai signé.|Here’s the pen I signed with.|avec + thing|lequel;auquel;duquel|lequel|lequel;qui;que;laquelle||rel_leq|avec|
lequel|C’est la raison pour ___ je suis parti.|That’s the reason I left.|pour + thing|lequel;auquel;duquel|lequel|laquelle;lequel;que;quoi||rel_leq|la raison pour|
lequel|C’est le projet ___ je pense.|It’s the project I’m thinking about.|penser à|lequel;auquel;duquel|auquel|auquel;à lequel;dont;que||rel_leq|je pense|
lequel|Les questions ___ il a répondu étaient difficiles.|The questions he answered were difficult.|répondre à|lequel;auquel;duquel|auquel|auxquelles;auxquels;auquel;à lesquelles||rel_leq|il a répondu|
lequel|C’est le parc près ___ j’habite.|It’s the park I live near.|près de|lequel;auquel;duquel|duquel|duquel;dont;de lequel;lequel||rel_leq|près|In compound prepositions like près de: duquel, not dont.|
lequel|L’ami avec ___ je travaille est italien.|The friend I work with is Italian.||lequel;auquel;duquel|lequel|qui;que;dont;où||rel_leq|avec|For a person: avec qui (or avec lequel).|
ton|Tu viens avec ___ ?|Are you coming with me?|me|moi;lui|moi|moi;me;je;mon||ton|avec|
ton|Ce soir, je dîne chez ___ (mes parents).|Tonight I’m having dinner at their place (my parents’).|them (m)|moi;lui|lui|eux;leur;les;ils||ton|chez|
ton|C’est ___ qui a gagné ? (Marie)|Is she the one who won? (Marie)|her|moi;lui|lui|elle;la;lui;elles||ton|C’est|
ton|___, je préfère le thé.|Me, I prefer tea.||moi;lui|moi|Moi;Je;Me;Mon||ton|je préfère|
ton|Il est plus grand que ___.|He’s taller than you.|you|moi;lui|moi|toi;tu;te;ton||ton|plus grand que|
ton|— J’ai faim. — ___ aussi !|— I’m hungry. — Me too!|me|moi;lui|moi|Moi;Je;Me;Mon||ton|aussi|
ton|Ces cadeaux sont pour ___ (les enfants).|These presents are for them (the children).|them (m)|moi;lui|lui|eux;leur;les;elles||ton|pour|
ton|On part sans ___ (Paul) ?|Shall we leave without him (Paul)?|him|moi;lui|lui|lui;le;il;eux||ton|sans|
ton|Je pense souvent à ___ (ma grand-mère).|I often think of her (my grandmother).||moi;lui|lui|elle;lui;la;y||ton|Je pense souvent à|With penser à, a person stays after the verb: à elle.|B1
`
});
