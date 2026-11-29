/* Prépositions: cities and countries, where you come from, chez / à / dans / en, verbs with à or de,
   and position words. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-prep', step1: 'Which preposition?', step1Short: 'Preposition', scoreLabel: 'Prepositions right',
  kinds: [],
  topics: {
    lieu: 'Villes et pays · à Paris, en France, au Japon',
    orig: 'D’où ? · de Paris, de France, du Japon',
    place: 'chez, à, dans, en · places and transport',
    verbs: 'Verbe + à ou de · penser à, avoir besoin de',
    pos: 'Position · sur, sous, devant, entre'
  },
  levels: { lieu: 'A1', orig: 'A2', place: 'A2', verbs: 'B1', pos: 'A1' },
  subs: {
    lieu: [['city', 'Cities: à Paris', 'lieu_ville'], ['country', 'Countries: en France, au Japon', 'lieu_f lieu_m lieu_pl']],
    place: [['chez', 'chez + person, à + place', 'chez lieu_a'], ['dans', 'dans: inside something', 'dans'], ['transport', 'en train, à vélo', 'transp']],
    verbs: [['a', 'penser à, s’intéresser à', 'v_a'], ['de', 'avoir besoin de, parler de', 'v_de']]
  },
  opts: {
    a: { name: 'à · à', use: 'cities (à Paris), most places with an article (à la plage, au cinéma), things you ride on (à vélo, à pied), and verbs like penser à, répondre à' },
    en: { name: 'en · en', use: 'feminine countries and continents (en France, en Asie), masculine countries starting with a vowel (en Iran), and closed transport (en train, en voiture)' },
    au: { name: 'au · au', use: 'masculine countries: au Japon, au Canada, au Portugal, au Maroc' },
    aux: { name: 'aux · aux', use: 'plural countries: aux États-Unis, aux Pays-Bas, aux Philippines' },
    de: { name: 'de · de', use: 'where from: cities, feminine countries (de Paris, de France, d’Espagne); verbs like parler de, avoir besoin de, se souvenir de' },
    du: { name: 'du · du', use: 'from a masculine country (du Japon, du Canada); de + le after a verb (parler du film)' },
    des: { name: 'des · des', use: 'from a plural country (des États-Unis); de + les after a verb (parler des vacances)' },
    chez: { name: 'chez · at someone’s', use: 'at or to a person’s home or business: chez moi, chez Paul, chez le médecin, chez le coiffeur' },
    dans: { name: 'dans · in, inside', use: 'inside something with an article or a determiner: dans la boîte, dans ma chambre, dans le train' },
    sur: { name: 'sur · on', use: 'on top of: sur la table' },
    sous: { name: 'sous · under', use: 'under: sous le lit' },
    devant: { name: 'devant · in front of', use: 'in front of: devant la gare' },
    derriere: { name: 'derrière · behind', use: 'behind: derrière la porte' },
    entre: { name: 'entre · between', use: 'between two things: entre la banque et la poste' },
    acote: { name: 'à côté de · next to', use: 'next to: à côté de la fenêtre, à côté du lit' }
  },
  rules: {
    lieu_ville: ['Cities: à', 'Every city takes à, whatever its gender: à Paris, à Londres, à Berlin. A few cities include le: au Caire, au Havre.', 'J’habite à Lyon.'],
    lieu_f: ['Feminine countries: en', 'Countries ending in -e are mostly feminine and take en: en France, en Italie, en Allemagne, en Chine. So do continents (en Europe) and masculine countries starting with a vowel (en Iran, en Israël). Exceptions in -e that are masculine: le Mexique, le Cambodge, le Mozambique.', 'Nous passons l’été en Espagne.'],
    lieu_m: ['Masculine countries: au', 'Masculine countries starting with a consonant take au: au Japon, au Canada, au Brésil, au Maroc, au Portugal, au Mexique.', 'Il travaille au Canada.'],
    lieu_pl: ['Plural countries: aux', 'aux États-Unis, aux Pays-Bas, aux Philippines, aux Antilles.', 'Ils vivent aux États-Unis.'],
    orig: ['Where from: de, du, des', 'de for cities and feminine countries (de Paris, de France, d’Italie), du for masculine countries (du Japon, du Canada), des for plural ones (des États-Unis).', 'Elle vient du Portugal.'],
    chez: ['chez + a person', 'At or to someone’s home or shop, use chez + the person, never à: chez moi, chez mes parents, chez le dentiste, chez le boulanger.', 'Je vais chez le médecin.'],
    lieu_a: ['à + a place', 'For a place (not a person), use à + article: à la pharmacie, au supermarché, à l’hôpital, à la boulangerie.', 'Je vais à la boulangerie.'],
    dans: ['dans: inside', 'dans means inside something, usually with an article or a possessive: dans la boîte, dans mon sac, dans le métro. With a city, dans means “within”: dans Paris (inside the city limits).', 'Les clés sont dans mon sac.'],
    transp: ['en train, but à vélo', 'en for transport you get into (en train, en voiture, en avion, en bus, en métro), à for transport you sit on or for walking (à vélo, à moto, à cheval, à pied).', 'Je vais au travail à vélo.'],
    v_a: ['Verbs with à', 'penser à, répondre à, s’intéresser à, téléphoner à, participer à, réfléchir à, s’habituer à, jouer à (a game or sport), commencer à + infinitive, aider qqn à.', 'Je pense à toi.'],
    v_de: ['Verbs with de', 'parler de, avoir besoin de, avoir envie de, avoir peur de, se souvenir de, s’occuper de, rêver de, jouer de (an instrument), décider de, essayer de, arrêter de + infinitive.', 'J’ai besoin de vacances.'],
    pos: ['Where things are', 'sur (on), sous (under), devant (in front of), derrière (behind), entre (between), à côté de (next to), en face de (opposite), près de (near), loin de (far from).', 'Le chat est sous la table.']
  },
  data: `
lieu|J’habite ___ Paris.|I live in Paris.||a;en;au;aux|a|à;en;au;dans||lieu_ville|Paris|
lieu|Nous passons l’été ___ Espagne.|We spend the summer in Spain.|Espagne (f)|a;en;au;aux|en|en;à;au;dans l’||lieu_f|Espagne|
lieu|Il travaille ___ Canada.|He works in Canada.|Canada (m)|a;en;au;aux|au|au;en;à;aux||lieu_m|Canada|
lieu|Ils vivent ___ États-Unis.|They live in the United States.|États-Unis (pl)|a;en;au;aux|aux|aux;au;en;à||lieu_pl|États-Unis|
lieu|Elle fait ses études ___ Londres.|She’s studying in London.||a;en;au;aux|a|à;en;au;dans||lieu_ville|Londres|
lieu|On part ___ Italie en juillet.|We’re going to Italy in July.|Italie (f)|a;en;au;aux|en|en;à;au;dans l’||lieu_f|Italie|
lieu|Mon cousin habite ___ Japon.|My cousin lives in Japan.|Japon (m)|a;en;au;aux|au|au;en;à;aux||lieu_m|Japon|
lieu|Tu es déjà allé ___ Chine ?|Have you ever been to China?|Chine (f)|a;en;au;aux|en|en;à;au;dans la||lieu_f|Chine|
lieu|J’ai un ami ___ Berlin.|I have a friend in Berlin.||a;en;au;aux|a|à;en;au;de||lieu_ville|Berlin|
lieu|Nous allons ___ Portugal à Pâques.|We’re going to Portugal at Easter.|Portugal (m)|a;en;au;aux|au|au;en;à;aux||lieu_m|Portugal|
lieu|Elle vit ___ Pays-Bas.|She lives in the Netherlands.|Pays-Bas (pl)|a;en;au;aux|aux|aux;au;en;à||lieu_pl|Pays-Bas|
lieu|Il y a beaucoup de volcans ___ Islande.|There are many volcanoes in Iceland.|Islande (f)|a;en;au;aux|en|en;à;au;à l’||lieu_f|Islande|A2
lieu|Ils ont une maison ___ Mexique.|They have a house in Mexico.|Mexique (m, despite the -e)|a;en;au;aux|au|au;en;à;aux||lieu_m|Mexique|B1
lieu|Mes parents voyagent ___ Asie.|My parents are travelling in Asia.||a;en;au;aux|en|en;à;au;aux||lieu_f|Asie|A2
lieu|Il a grandi ___ Maroc.|He grew up in Morocco.|Maroc (m)|a;en;au;aux|au|au;en;à;aux||lieu_m|Maroc|A2
lieu|Nous sommes ___ Bruxelles pour le week-end.|We’re in Brussels for the weekend.||a;en;au;aux|a|à;en;au;dans||lieu_ville|Bruxelles|
orig|Je viens ___ Paris.|I come from Paris.||de;du;des|de|de;du;des;à||orig|Paris|
orig|Elle vient ___ Japon.|She comes from Japan.|Japon (m)|de;du;des|du|du;de;des;au||orig|Japon|
orig|Ils rentrent ___ États-Unis demain.|They come back from the United States tomorrow.|États-Unis (pl)|de;du;des|des|des;du;de;aux||orig|États-Unis|
orig|Ce fromage vient ___ Suisse.|This cheese comes from Switzerland.|Suisse (f)|de;du;des|de|de;du;des;de la||orig|Suisse|
orig|Mon collègue est originaire ___ Portugal.|My colleague is from Portugal.|Portugal (m)|de;du;des|du|du;de;des;au||orig|Portugal|
orig|Nous arrivons ___ Italie.|We’re arriving from Italy.|Italie (f, vowel)|de;du;des|de|d’;de l’;du;des||orig|Italie|
orig|Le vol ___ Canada a du retard.|The flight from Canada is late.|Canada (m)|de;du;des|du|du;de;des;au||orig|Canada|
orig|Elle revient ___ Pays-Bas.|She’s coming back from the Netherlands.|Pays-Bas (pl)|de;du;des|des|des;du;de;aux||orig|Pays-Bas|
orig|Ces oranges viennent ___ Maroc.|These oranges come from Morocco.|Maroc (m)|de;du;des|du|du;de;des;au||orig|Maroc|
orig|Je suis ___ Lyon, mais j’habite à Lille.|I’m from Lyon, but I live in Lille.||de;du;des|de|de;du;à;des||orig|Lyon|
orig|Il est parti ___ Allemagne en 2010.|He left Germany in 2010.|Allemagne (f, vowel)|de;du;des|de|d’;de l’;du;des||orig|Allemagne|B1
place|Je vais ___ médecin cet après-midi.|I’m going to the doctor’s this afternoon.||chez;a;dans;en|chez|chez le;au;à le;dans le||chez|médecin|
place|Ce soir, on dîne ___ mes parents.|Tonight we’re having dinner at my parents’.||chez;a;dans;en|chez|chez;à;aux;dans||chez|mes parents|
place|Il faut acheter du pain ___ boulangerie.|We need to buy bread at the bakery.||chez;a;dans;en|a|à la;chez la;dans;en||lieu_a|boulangerie|
place|Je dois passer ___ pharmacie.|I have to stop by the pharmacy.||chez;a;dans;en|a|à la;chez la;en;dans||lieu_a|pharmacie|
place|Tu viens ___ moi ce soir ?|Are you coming to my place tonight?||chez;a;dans;en|chez|chez;à;avec;dans||chez|moi|
place|J’ai rendez-vous ___ coiffeur.|I have an appointment at the hairdresser’s.||chez;a;dans;en|chez|chez le;au;à le;dans le||chez|coiffeur|
place|Les clés sont ___ mon sac.|The keys are in my bag.||chez;a;dans;en|dans|dans;en;à;chez||dans|mon sac|
place|Il y a du lait ___ le frigo.|There’s milk in the fridge.||chez;a;dans;en|dans|dans;en;à;sur||dans|le frigo|
place|J’ai lu un article intéressant ___ le journal.|I read an interesting article in the paper.||chez;a;dans;en|dans|dans;en;à;sur||dans|le journal|A2
place|Je vais au travail ___ vélo.|I go to work by bike.||chez;a;dans;en|a|à;en;par;avec||transp|vélo|
place|Nous partons ___ train.|We’re going by train.||chez;a;dans;en|en|en;à;par;avec||transp|train|
place|Elle vient ___ pied.|She’s coming on foot.||chez;a;dans;en|a|à;en;par;avec||transp|pied|
place|Ils voyagent toujours ___ voiture.|They always travel by car.||chez;a;dans;en|en|en;à;par;avec||transp|voiture|
place|Il est encore ___ l’hôpital.|He’s still in hospital.||chez;a;dans;en|a|à;chez;en;dans||lieu_a|hôpital|
place|Je vais ___ dentiste demain.|I’m going to the dentist tomorrow.||chez;a;dans;en|chez|chez le;au;à le;dans le||chez|dentiste|
place|Il a dormi ___ le train.|He slept on the train.||chez;a;dans;en|dans|dans;en;à;sur||dans|le train|
verbs|Je pense souvent ___ mes grands-parents.|I often think about my grandparents.|penser|a;de|a|à;de;sur;pour||v_a|pense|
verbs|Nous avons besoin ___ vacances.|We need a holiday.|avoir besoin|a;de|de|de;des;à;pour||v_de|avons besoin|
verbs|Tu as répondu ___ son message ?|Did you reply to his message?|répondre|a;de|a|à;de;—;pour||v_a|répondu|
verbs|Il parle toujours ___ son travail.|He always talks about his work.|parler|a;de|de|de;à;sur;avec||v_de|parle|
verbs|Elle s’intéresse ___ la politique.|She’s interested in politics.|s’intéresser|a;de|a|à;de;pour;dans||v_a|s’intéresse|
verbs|J’ai peur ___ chiens.|I’m afraid of dogs.|avoir peur|a;de|de|des;de les;aux;de||v_de|J’ai peur|
verbs|Tu te souviens ___ notre premier voyage ?|Do you remember our first trip?|se souvenir|a;de|de|de;à;—;sur||v_de|te souviens|
verbs|Il a décidé ___ changer de travail.|He decided to change jobs.|décider|a;de|de|de;à;pour;—||v_de|décidé|
verbs|Elle a commencé ___ apprendre le chinois.|She began to learn Chinese.|commencer|a;de|a|à;de;pour;—||v_a|commencé|
verbs|J’ai téléphoné ___ ma mère hier.|I phoned my mother yesterday.|téléphoner|a;de|a|à;de;avec;—||v_a|téléphoné|
verbs|Il faut s’occuper ___ chat ce week-end.|We have to look after the cat this weekend.|s’occuper|a;de|de|du;de le;au;de||v_de|s’occuper|
verbs|Mon fils joue ___ foot le mercredi.|My son plays football on Wednesdays.|jouer (sport)|a;de|a|au;du;à le;de||v_a|joue|
verbs|Sa fille joue ___ violon.|Her daughter plays the violin.|jouer (instrument)|a;de|de|du;au;de le;le||v_de|joue|
verbs|Arrête ___ crier !|Stop shouting!|arrêter|a;de|de|de;à;—;pour||v_de|Arrête|
verbs|Il participe ___ un concours de cuisine.|He’s taking part in a cooking competition.|participer|a;de|a|à;de;dans;pour||v_a|participe|B1
verbs|J’ai envie ___ une glace.|I feel like an ice cream.|avoir envie|a;de|de|d’;à;pour;de la||v_de|J’ai envie|
verbs|Tu t’es habitué ___ ta nouvelle vie ?|Have you got used to your new life?|s’habituer|a;de|a|à;de;avec;dans||v_a|habitué|B2
verbs|Il essaie ___ arrêter de fumer.|He’s trying to stop smoking.|essayer|a;de|de|d’;à;pour;—||v_de|essaie|
verbs|Je n’arrive pas ___ dormir.|I can’t manage to sleep.|arriver (manage)|a;de|a|à;de;pour;—||v_a|n’arrive pas|B2
pos|Le chat dort ___ la table.|The cat is sleeping under the table.||sur;sous;devant;derriere;entre;acote|sous|sous;sur;devant;entre||pos|dort|
pos|Ton téléphone est ___ le canapé.|Your phone is on the sofa.||sur;sous;devant;derriere;entre;acote|sur|sur;sous;dans;entre||pos|est|
pos|Je t’attends ___ la gare.|I’ll wait for you in front of the station.||sur;sous;devant;derriere;entre;acote|devant|devant;derrière;sous;entre||pos|t’attends|
pos|La poste est ___ la banque et le café.|The post office is between the bank and the café.||sur;sous;devant;derriere;entre;acote|entre|entre;devant;à côté;sous||pos|la banque et le café|
pos|Le jardin est ___ la maison.|The garden is behind the house.||sur;sous;devant;derriere;entre;acote|derriere|derrière;devant;sous;entre||pos|Le jardin|
pos|Assieds-toi ___ moi.|Sit next to me.||sur;sous;devant;derriere;entre;acote|acote|à côté de;à côté;près;entre||pos|Assieds-toi|
pos|La boulangerie est ___ cinéma.|The bakery is next to the cinema.||sur;sous;devant;derriere;entre;acote|acote|à côté du;à côté de le;à côté le;près le||pos|La boulangerie|A2
pos|Il y a un tapis ___ le lit.|There’s a rug under the bed.||sur;sous;devant;derriere;entre;acote|sous|sous;sur;dans;derrière||pos|un tapis|
pos|J’ai mis les fleurs ___ la table.|I put the flowers on the table.||sur;sous;devant;derriere;entre;acote|sur|sur;sous;dans;entre||pos|les fleurs|
pos|Il se cache ___ la porte.|He’s hiding behind the door.||sur;sous;devant;derriere;entre;acote|derriere|derrière;devant;sur;entre||pos|se cache|
`
});
