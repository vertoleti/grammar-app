/* Objektin sija: the case of the object (partitive, -n, or the basic form).
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-obj', step1: 'Which object case?', step1Short: 'Case', scoreLabel: 'Object cases right',
  kinds: ['P', 'G', 'N'],
  topics: {
    basic: 'Kokonainen vai osa · ostin kirjan, luen kirjaa',
    neg: 'Kielteinen lause · en ostanut kirjaa',
    verbs: 'Partitiiviverbit · rakastan, odotan, autan',
    nom: 'Nominatiiviobjekti · osta leipä, täytyy ostaa auto',
    plural: 'Monikon objekti · ostin kirjat, ostin kirjoja'
  },
  levels: { basic: 'A2', neg: 'A2', verbs: 'A2', nom: 'B1', plural: 'B1' },
  opts: {
    P: { name: 'Partitiivi · kirjaa', use: 'part of something or an amount (maitoa), an action still going on (luen kirjaa), after a negative, with verbs like rakastaa, odottaa, auttaa' },
    G: { name: 'Genetiivi-objekti · kirjan', use: 'one whole thing, a finished result: ostin kirjan, luin kirjan loppuun, löysin avaimen' },
    N: { name: 'Nominatiivi · kirja', use: 'a whole object with no -n: after an imperative (osta leipä), täytyy / pitää (täytyy ostaa auto), in the passive (talo myydään), and whole plurals (luin kirjat)' }
  },
  rules: {
    o_total: ['A whole object: -n', 'When the action affects the whole object and reaches a result, a singular object takes -n (the same form as the genitive): Ostin auton. Luin kirjan loppuun. Löysin avaimen.', 'Luin kirjan loppuun.'],
    o_part: ['A partial object: partitive', 'Use the partitive for an amount of a mass (juon maitoa, ostin leipää), and when the action is still going on or has no result (luen kirjaa, kirjoitin kirjettä koko illan).', 'Luen kirjaa.'],
    o_neg: ['After a negative: partitive', 'In a negative sentence the object is always in the partitive: En ostanut autoa. En löydä avainta. Älä unohda lippua!', 'En ostanut autoa.'],
    o_verb: ['Verbs that take the partitive', 'Some verbs always take a partitive object, because the action never “finishes” the object: rakastaa, odottaa, auttaa, kiittää, ajatella, harrastaa, opiskella, pelata, kuunnella, etsiä.', 'Odotan bussia.'],
    o_nom: ['A whole object with no ending', 'A whole object has no -n after an imperative (Osta leipä!), with täytyy, pitää, on pakko (Minun täytyy ostaa uusi puhelin), and in the passive (Kauppa avataan yhdeksältä).', 'Osta leipä!'],
    o_plural: ['Plural objects', 'A whole group: nominative plural (Luin kirjat = all of them). Some of them, an amount: plural partitive (Ostin kirjoja). Negative: plural partitive (En löydä avaimia).', 'Luin kaikki kirjat.']
  },
  data: `
basic|Ostin uuden ___.|I bought a new car.|auto||G|auton;autoa;auto;autolla||o_total|Ostin uuden|
basic|Luen ___.|I’m reading a book.|kirja||P|kirjaa;kirjan;kirja;kirjassa||o_part|Luen|Still going on: partitive.
basic|Luin ___ loppuun.|I read the book to the end.|kirja||G|kirjan;kirjaa;kirja;kirjasta||o_total|loppuun|
basic|Söin koko ___.|I ate the whole apple.|omena||G|omenan;omenaa;omena;omenasta||o_total|koko|
basic|Syön juuri ___.|I’m just eating an apple.|omena||P|omenaa;omenan;omena;omenasta||o_part|juuri|
basic|Juon ___.|I drink milk.|maito||P|maitoa;maidon;maito;maidosta||o_part|Juon|
basic|Kirjoitan ___ huomenna valmiiksi.|I’ll finish writing the letter tomorrow.|kirje||G|kirjeen;kirjettä;kirje;kirjeellä||o_total|valmiiksi|
basic|Kirjoitin ___ koko illan.|I was writing a letter all evening.|kirje||P|kirjettä;kirjeen;kirje;kirjeestä||o_part|koko illan|
basic|Ostin vähän ___ kaupasta.|I bought some bread at the shop.|leipä||P|leipää;leivän;leipä;leivästä||o_part|vähän|
basic|Hän rakensi ___ itse.|He built the house himself.|talo||G|talon;taloa;talo;talolla||o_total|rakensi|
basic|Rakennamme ___ parhaillaan.|We’re building a house at the moment.|talo||P|taloa;talon;talo;talolla||o_part|parhaillaan|
basic|Löysin ___!|I found the key!|avain||G|avaimen;avainta;avain;avaimella||o_total|Löysin|
neg|En ostanut ___.|I didn’t buy a car.|auto||P|autoa;auton;auto;autolla||o_neg|En ostanut|
neg|Hän ei syönyt ___.|She didn’t eat the apple.|omena||P|omenaa;omenan;omena;omenasta||o_neg|ei syönyt|
neg|En löydä ___.|I can’t find the key.|avain||P|avainta;avaimen;avain;avaimesta||o_neg|En löydä|
neg|Emme nähneet ___.|We didn’t see the film.|elokuva||P|elokuvaa;elokuvan;elokuva;elokuvasta||o_neg|Emme nähneet|
neg|Älä unohda ___!|Don’t forget the ticket!|lippu||P|lippua;lipun;lippu;lipusta||o_neg|Älä unohda|A negative imperative is negative too.
neg|Hän ei koskaan juo ___.|He never drinks coffee.|kahvi||P|kahvia;kahvin;kahvi;kahvista||o_neg|ei koskaan|
verbs|Rakastan ___.|I love Finland.|Suomi||P|Suomea;Suomen;Suomi;Suomessa||o_verb|Rakastan|
verbs|Odotan ___.|I’m waiting for the bus.|bussi||P|bussia;bussin;bussi;bussilla||o_verb|Odotan|
verbs|Autan ___.|I’m helping my neighbour.|naapuri||P|naapuria;naapurin;naapuri;naapurille||o_verb|Autan|
verbs|Kiitämme ___ avusta.|We thank you for your help.|te||P|teitä;teidät;teidän;te||o_verb|Kiitämme|
verbs|Ajattelen ___ usein.|I often think of you.|sinä||P|sinua;sinut;sinun;sinusta||o_verb|Ajattelen|
verbs|Hän harrastaa ___.|He does sport as a hobby.|urheilu||P|urheilua;urheilun;urheilu;urheilusta||o_verb|harrastaa|
verbs|Opiskelen ___.|I’m studying Finnish.|suomi||P|suomea;suomen;suomi;suomessa||o_verb|Opiskelen|
verbs|Pelaatko ___?|Do you play tennis?|tennis||P|tennistä;tenniksen;tennis;tenniksessä||o_verb|Pelaatko|
verbs|Kuuntelen ___.|I’m listening to the radio.|radio||P|radiota;radion;radio;radiossa||o_verb|Kuuntelen|
nom|Osta ___!|Buy a loaf of bread!|leipä||N|leipä;leivän;leipää;leivältä||o_nom|Osta|After an imperative, a whole object has no -n.
nom|Minun täytyy ostaa uusi ___.|I have to buy a new phone.|puhelin||N|puhelin;puhelimen;puhelinta;puhelimella||o_nom|täytyy ostaa|
nom|___ avataan kello yhdeksän.|The shop opens at nine.|kauppa||N|Kauppa;Kaupan;Kauppaa;Kaupassa||o_nom|avataan|
nom|Syö ___ loppuun!|Finish your porridge!|puuro||N|puuro;puuron;puuroa;puurosta||o_nom|Syö|
nom|Täytä ___, kiitos.|Fill in the form, please.|lomake||N|lomake;lomakkeen;lomaketta;lomakkeella||o_nom|Täytä|
nom|Meidän pitää siivota ___ tänään.|We have to clean the house today.|talo||N|talo;talon;taloa;talossa||o_nom|pitää siivota|
nom|___ lähetetään huomenna.|The letter will be sent tomorrow.|kirje||N|Kirje;Kirjeen;Kirjettä;Kirjeellä||o_nom|lähetetään|
plural|Ostin ___.|I bought some books.|kirja||P|kirjoja;kirjat;kirjojen;kirjan||o_plural|Ostin|
plural|Luin kaikki ___.|I read all the books.|kirja||N|kirjat;kirjoja;kirjojen;kirjan||o_plural|kaikki|
plural|Hän söi kaikki ___.|He ate all the biscuits.|keksi||N|keksit;keksejä;keksien;keksin||o_plural|söi kaikki|
plural|Tarvitsen ___.|I need some eggs.|muna||P|munia;munat;munien;munan||o_plural|Tarvitsen|
plural|Pese ___, kiitos.|Wash the dishes, please.|astia||N|astiat;astioita;astioiden;astian||o_plural|Pese|
plural|En löydä ___ mistään.|I can’t find the keys anywhere.|avain||P|avaimia;avaimet;avainten;avaimen||o_plural|mistään|
`
});
