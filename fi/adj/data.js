/* Adjektiivit: agreement with the noun, comparative -mpi, superlative -in, kuin.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-adj', step1: 'Which adjective form?', step1Short: 'Form', scoreLabel: 'Adjectives right',
  kinds: ['agr', 'pred', 'comp', 'sup', 'kuin'],
  topics: {
    agree: 'Kongruenssi · isossa talossa',
    pred: 'Predikatiivi · talo on iso, kahvi on kuumaa',
    comp: 'Komparatiivi · isompi kuin',
    sup: 'Superlatiivi · isoin, kaunein'
  },
  levels: { agree: 'A2', pred: 'A2', comp: 'A2', sup: 'B1' },
  opts: {
    agr: { name: 'Sama sija · isossa talossa', use: 'an adjective before a noun takes the same case and number: isossa talossa, uudella autolla, kauniita kukkia' },
    pred: { name: 'Predikatiivi', use: 'after olla: nominative for a countable thing (talo on iso), partitive for a mass (kahvi on kuumaa), nominative plural or partitive plural for plurals (kengät ovat uudet / uusia)' },
    comp: { name: 'Komparatiivi · -mpi', use: 'add -mpi to the stem; a, ä in two-syllable words become e: iso → isompi, vanha → vanhempi, kallis → kalliimpi; hyvä → parempi' },
    sup: { name: 'Superlatiivi · -in', use: 'add -in (inflected -impa-): iso → isoin, kaunis → kaunein, hyvä → paras; in cases: isoimmassa, parhaassa' },
    kuin: { name: 'kuin vai partitiivi', use: 'compare with kuin + the same case (isompi kuin minä) or with the partitive before the adjective (minua isompi)' }
  },
  rules: {
    a_agr: ['The adjective agrees', 'An adjective in front of a noun takes the same case and number as the noun: iso talo → isossa talossa, isoissa taloissa; uusi auto → uudella autolla; kaunis kukka → kauniita kukkia.', 'Asumme isossa talossa.'],
    a_pred: ['Adjective after olla', 'A countable singular subject: nominative (Talo on iso). A mass noun: partitive (Kahvi on kuumaa, Vesi on kylmää). A plural: nominative plural for a set that belongs together (Kenkäni ovat uudet), partitive plural for a general statement (Kengät ovat kalliita).', 'Kahvi on kuumaa.'],
    a_comp: ['Comparative -mpi', 'Add -mpi to the vowel stem: iso → isompi, nopea → nopeampi, kallis → kalliimpi, lämmin → lämpimämpi. Two-syllable words ending in a or ä change it to e: vanha → vanhempi, halpa → halvempi. Irregular: hyvä → parempi. In cases: -mma-/-mpa- (isommassa talossa).', 'Tämä on halvempi.'],
    a_sup: ['Superlative -in', 'Add -in: iso → isoin, kaunis → kaunein, vanha → vanhin, halpa → halvin. Irregular: hyvä → paras (parhaassa). In cases: -imma-/-impa- (isoimmassa kaupungissa).', 'Hän on luokan nopein.'],
    a_kuin: ['Comparing: kuin or partitive', 'Either kuin + the compared thing in the same case as the subject (Matti on pitempi kuin minä) or the partitive in front of the comparative (Matti on minua pitempi).', 'Olen sinua vanhempi.']
  },
  data: `
agree|Asumme ___ talossa.|We live in a big house.|iso||agr|isossa;iso;ison;isolla||a_agr|talossa|
agree|Hän ajaa ___ autolla.|He drives a new car.|uusi||agr|uudella;uusi;uusilla;uudessa||a_agr|autolla|
agree|Ostin ___ kukkia.|I bought beautiful flowers.|kaunis||agr|kauniita;kaunis;kauniin;kauniit||a_agr|kukkia|
agree|Haluaisin ___ kahvin.|I’d like a hot coffee.|kuuma||agr|kuuman;kuuma;kuumaa;kuumassa||a_agr|kahvin|
agree|Söimme ___ ravintolassa.|We ate in a good restaurant.|hyvä||agr|hyvässä;hyvä;hyvän;hyvällä||a_agr|ravintolassa|
agree|Tapasin ___ ihmisiä.|I met nice people.|mukava||agr|mukavia;mukava;mukavat;mukavan||a_agr|ihmisiä|
agree|Matkustamme ___ kaupunkiin.|We’re travelling to a small town.|pieni||agr|pieneen;pieni;pienen;pienessä||a_agr|kaupunkiin|
agree|Hän pitää ___ ruoasta.|She likes spicy food.|tulinen||agr|tulisesta;tulinen;tulista;tulisen||a_agr|ruoasta|
agree|Asuin ___ maissa.|I’ve lived in warm countries.|lämmin||agr|lämpimissä;lämmin;lämpimässä;lämpimiä||a_agr|maissa|
pred|Talo on ___.|The house is big.|iso||pred|iso;isoa;ison;isot||a_pred|Talo on|
pred|Kahvi on ___.|The coffee is hot.|kuuma||pred|kuumaa;kuuma;kuuman;kuumat||a_pred|Kahvi on|A mass noun takes the partitive.
pred|Vesi on ___.|The water is cold.|kylmä||pred|kylmää;kylmä;kylmän;kylmät||a_pred|Vesi on|
pred|Kenkäni ovat ___.|My shoes are new.|uusi||pred|uudet;uusia;uusi;uuden||a_pred|Kenkäni ovat|One set that belongs together: nominative plural.
pred|Suomalaiset ovat ___.|Finns are quiet.|hiljainen||pred|hiljaisia;hiljaiset;hiljainen;hiljaista||a_pred|Suomalaiset ovat|A general statement about a group: partitive plural.
pred|Ruoka oli ___.|The food was good.|hyvä||pred|hyvää;hyvä;hyvän;hyvät||a_pred|Ruoka oli|
pred|Elokuva oli ___.|The film was long.|pitkä||pred|pitkä;pitkää;pitkän;pitkät||a_pred|Elokuva oli|
comp|Tämä takki on ___.|This coat is cheaper.|halpa||comp|halvempi;halpampi;halpempi;halvampi||a_comp|takki on|
comp|Isä on ___ kuin äiti.|Dad is older than Mum.|vanha||comp|vanhempi;vanhampi;vanhemmi;vanhin||a_comp|kuin äiti|
comp|Tämä on ___ idea.|This is a better idea.|hyvä||comp|parempi;hyvempi;hyvämpi;paras||a_comp|idea|
comp|Juna on ___ kuin bussi.|The train is faster than the bus.|nopea||comp|nopeampi;nopeempi;nopempi;nopein||a_comp|kuin bussi|
comp|Helsinki on ___ kuin Turku.|Helsinki is more expensive than Turku.|kallis||comp|kalliimpi;kallismpi;kalliempi;kallein||a_comp|kuin Turku|
comp|Muutimme ___ asuntoon.|We moved into a bigger flat.|iso||comp|isompaan;isompi;isommassa;isompaa||a_comp|asuntoon|In cases: -mpa- / -mma-.
comp|Tänään on ___ kuin eilen.|It’s warmer today than yesterday.|lämmin||comp|lämpimämpi;lämminmpi;lämpimempi;lämpimin||a_comp|kuin eilen|
sup|Hän on luokan ___.|He’s the fastest in the class.|nopea||sup|nopein;nopeampi;nopeain;nopeimpi||a_sup|luokan|
sup|Tämä on ___ ratkaisu.|This is the best solution.|hyvä||sup|paras;parempi;hyvin;parhain||a_sup|ratkaisu|
sup|Mikä on Suomen ___ kaupunki?|What’s the oldest town in Finland?|vanha||sup|vanhin;vanhempi;vanhain;vanhoin||a_sup|kaupunki|
sup|Asumme kaupungin ___ talossa.|We live in the tallest building in town.|korkea||sup|korkeimmassa;korkeimpassa;korkeammassa;korkein||a_sup|talossa|
sup|Se oli elämäni ___ päivä.|It was the most beautiful day of my life.|kaunis||sup|kaunein;kauniimpi;kauniin;kaunihin||a_sup|päivä|
sup|Söimme kaupungin ___ ravintolassa.|We ate in the best restaurant in town.|hyvä||sup|parhaassa;parhaimmassa;parassa;paremmassa||a_sup|ravintolassa|
sup|Osta ___ lippu.|Buy the cheapest ticket.|halpa||sup|halvin;halpin;halvempi;halvain||a_sup|lippu|
comp|Olen ___ vanhempi.|I’m older than you.|sinä||kuin|sinua;sinä;sinun;sinusta||a_kuin|vanhempi|The partitive before a comparative means “than”.
comp|Matti on pitempi kuin ___.|Matti is taller than me.|minä||kuin|minä;minua;minun;minulla||a_kuin|pitempi kuin|After kuin: the same case as the subject.
comp|Kissa on ___ pienempi.|The cat is smaller than the dog.|koira||kuin|koiraa;koira;koiran;koirasta||a_kuin|pienempi|
`
});
