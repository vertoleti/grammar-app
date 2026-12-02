/* Edistyneet verbimuodot: conditional, passive, MA-infinitive, participles, -matta.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-adv', step1: 'Which verb form?', step1Short: 'Form', scoreLabel: 'Verb forms right',
  kinds: ['cond', 'condp', 'pass', 'passp', 'ma', 'part', 'matta'],
  topics: {
    cond: 'Konditionaali · tulisin, olisin tullut',
    pass: 'Passiivi · puhutaan, mennään, tehtiin',
    ma: 'MA-infinitiivi · menen syömään, olen syömässä',
    part: 'Partisiipit ja -matta · lukeva, luettu, sanomatta'
  },
  levels: { cond: 'B1', pass: 'B1', ma: 'B1', part: 'B2' },
  subs: {
    cond: [['pres', 'Present: -isi-', 'c_pres'], ['perf', 'Perfect: olisin tehnyt', 'c_perf']],
    pass: [['pres', 'Present: puhutaan', 'p_pres'], ['past', 'Past: puhuttiin', 'p_past']]
  },
  opts: {
    cond: { name: 'Konditionaali · -isi-', use: 'would: -isi- after the verb stem (puhuisin, tulisit, olisi); a final e or i drops, other vowels stay (lukisin, ostaisin); söisin, joisin' },
    condp: { name: 'olisin + -nut', use: 'would have: olisin tullut, olisit tehnyt, olisimme ostaneet' },
    pass: { name: 'Passiivi · -taan / -daan', use: 'one, people, “we” in speech: puhutaan, syödään, mennään; negative ei puhuta' },
    passp: { name: 'Passiivin imperfekti · -ttiin', use: 'was done: puhuttiin, syötiin, mentiin; negative ei puhuttu' },
    ma: { name: 'MA-infinitiivi', use: '-maan (going to do: menen syömään), -massa (in the middle of: olen syömässä), -masta (coming from: tulen syömästä)' },
    part: { name: 'Partisiippi', use: 'present active -va (lukeva = reading), past active -nut (lukenut), past passive -ttu (luettu = read, done)' },
    matta: { name: '-matta', use: 'without doing: sanomatta mitään, syömättä' }
  },
  rules: {
    c_pres: ['Conditional: -isi-', 'Take the strong stem of the minä form and add -isi- + the person ending: puhua → puhuisin, ostaa → ostaisin, tulla → tulisin, olla → olisin. A short e or i before -isi- drops (lukea → lukisin, oppia → oppisin); a long vowel shortens (saada → saisin, juoda → joisin, syödä → söisin). Polite requests: Haluaisin kahvin. Voisitko auttaa?', 'Haluaisin kahvin.'],
    c_perf: ['Past conditional', 'olla in the conditional + the -nut / -neet participle: olisin tullut, olisit tehnyt, hän olisi tiennyt, olisimme ostaneet. Jos olisin tiennyt, olisin tullut.', 'Jos olisin tiennyt, olisin tullut.'],
    p_pres: ['Passive present', 'Type 1: the weak stem + -taan / -tään (puhua → puhutaan, ottaa → otetaan; a/ä → e). Other types: the infinitive + -an / -än (syödä → syödään, tulla → tullaan, mennä → mennään). Negative: ei + the form without -an (ei puhuta). Spoken Finnish uses it for “we”: Mennään!', 'Suomessa puhutaan suomea ja ruotsia.'],
    p_past: ['Passive past', 'Replace -taan / -tään with -ttiin / -tiin: puhutaan → puhuttiin, syödään → syötiin, mennään → mentiin. Negative: ei + -ttu / -tu (ei puhuttu, ei menty).', 'Talo rakennettiin vuonna 1920.'],
    ma: ['MA-infinitive', 'Stem of the hän form + -ma-, then a case: -maan with going verbs (menen syömään, opin uimaan), -massa for being in the middle of or at an activity (olen syömässä), -masta for coming from it (tulin kävelemästä).', 'Menen syömään.'],
    part: ['Participles', 'Present active -va / -vä: lukeva poika (a boy who reads). Past active -nut / -nyt: väsynyt mies (a tired man). Past passive -ttu / -tty: luettu kirja (a read book), suljettu ovi.', 'Suljettu ovi.'],
    matta: ['-matta: without', 'The MA-stem + -matta / -mättä: Hän lähti sanomatta mitään. Älä mene syömättä.', 'Hän lähti sanomatta mitään.']
  },
  data: `
cond|___ kahvin, kiitos.|I’d like a coffee, please.|haluta||cond|Haluaisin;Haluan;Halusin;Haluisin||c_pres|kahvin, kiitos|
cond|___ auttaa minua?|Could you help me?|voida||cond|Voisitko;Voitko;Voisit;Voitkoisi||c_pres|auttaa minua|
cond|Jos minulla olisi rahaa, ___ talon.|If I had money, I’d buy a house.|ostaa||cond|ostaisin;ostin;ostan;osteisin||c_pres|talon|
cond|Hän ___ mielellään.|She’d gladly come.|tulla||cond|tulisi;tuli;tulee;tulisin||c_pres|mielellään|
cond|Mitä ___ syödä?|What would you like to eat?|haluta||cond|haluaisit;halusit;haluat;haluisit||c_pres|syödä|
cond|Me ___ mieluummin teetä.|We’d rather drink tea.|juoda||cond|joisimme;juoisimme;joimme;juomme||c_pres|mieluummin teetä|juoda → joisi-.
cond|Minä ___ enemmän, jos ehtisin.|I’d read more if I had time.|lukea||cond|lukisin;lukeisin;luin;luen||c_pres|enemmän|e drops before -isi-.
cond|Se ___ hienoa!|That would be great!|olla||cond|olisi;oli;on;olisit||c_pres|hienoa|
cond|Jos olisin tiennyt, ___ tullut.|If I had known, I would have come.|olla||condp|olisin;olin;olen;olisi||c_perf|tullut|
cond|Sinun olisi pitänyt ___ aikaisemmin.|You should have said so earlier.|sanoa||condp|sanoa;sanonut;sanoisit;sanottu||c_perf|aikaisemmin|
cond|Olisimme ___, jos olisi ollut aikaa.|We would have stayed if there had been time.|jäädä||condp|jääneet;jäänyt;jäisimme;jäimme||c_perf|Olisimme|me → -neet.
cond|Hän olisi ___ sen.|She would have known it.|tietää||condp|tiennyt;tietänyt;tietäisi;tiesi||c_perf|olisi|
pass|Suomessa ___ suomea ja ruotsia.|Finnish and Swedish are spoken in Finland.|puhua||pass|puhutaan;puhuvat;puhuttiin;puhuaan||p_pres|suomea ja ruotsia|
pass|___ kahville!|Let’s go for coffee!|mennä||pass|Mennään;Menemme;Mentiin;Menään||p_pres|kahville|
pass|Täällä ei ___.|You don’t smoke here.|tupakoida||pass|tupakoida;tupakoidaan;tupakoitu;tupakoi||p_pres|Täällä ei|Negative: ei + the form without -an.
pass|Kauppa ___ kello yhdeksän.|The shop is opened at nine.|avata||pass|avataan;avaa;avattiin;avaataan||p_pres|kello yhdeksän|
pass|Mitä huomenna ___?|What are we doing tomorrow?|tehdä||pass|tehdään;tehtiin;tehdäan;teemme||p_pres|huomenna|
pass|Tässä ravintolassa ___ hyvin.|You eat well in this restaurant.|syödä||pass|syödään;syötiin;syödä;syövät||p_pres|hyvin|
pass|Talo ___ vuonna 1920.|The house was built in 1920.|rakentaa||passp|rakennettiin;rakennetaan;rakensi;rakentiin||p_past|vuonna 1920|
pass|Eilen ___ elokuviin.|We went to the cinema yesterday.|mennä||passp|mentiin;mennään;menimme;menttiin||p_past|elokuviin|
pass|Juhlissa ___ paljon.|There was a lot of dancing at the party.|tanssia||passp|tanssittiin;tanssitaan;tanssivat;tanssiin||p_past|paljon|
pass|Asiasta ei ___ mitään.|Nothing was said about it.|sanoa||passp|sanottu;sanottiin;sanota;sanonut||p_past|mitään|Negative past: ei + -ttu.
pass|Ikkuna ___ eilen.|The window was broken yesterday.|rikkoa||passp|rikottiin;rikotaan;rikkottiin;rikkoi||p_past|eilen|
pass|Kirje ___ eilen.|The letter was sent yesterday.|lähettää||passp|lähetettiin;lähetetään;lähetti;lähettettiin||p_past|eilen|
ma|Menen ___.|I’m going to eat.|syödä||ma|syömään;syömässä;syödä;syömästä||ma|Menen|Going to do: -maan.
ma|Olen ___.|I’m in the middle of eating.|syödä||ma|syömässä;syömään;syömästä;syön||ma|Olen|
ma|Tulin juuri ___.|I’ve just come back from shopping.|ostaa||ma|ostamasta;ostamassa;ostamaan;ostaa||ma|Tulin juuri|
ma|Opin ___ viisivuotiaana.|I learnt to swim at five.|uida||ma|uimaan;uida;uimassa;uimasta||ma|viisivuotiaana|oppia takes -maan.
ma|Hän on ___.|She’s out walking.|kävellä||ma|kävelemässä;kävelemään;kävelemästä;kävelee||ma|Hän on|
ma|Lapset lähtivät ___.|The children went off to play.|leikkiä||ma|leikkimään;leikkimässä;leikkiä;leikkimästä||ma|lähtivät|
part|Hän lähti ___ mitään.|He left without saying anything.|sanoa||matta|sanomatta;sanomassa;sanoen;sanottu||matta|mitään|
part|Älä mene ___!|Don’t go without eating!|syödä||matta|syömättä;syömättää;syömässä;syömätön||matta|Älä mene|
part|___ mies istui penkillä.|A tired man was sitting on the bench.|väsyä||part|Väsynyt;Väsyvä;Väsytty;Väsymättä||part|mies istui|
part|Tämä on ___ kirja.|This is a much-read book.|lukea||part|paljon luettu;paljon lukeva;paljon lukenut;paljon lukematta||part|kirja|
part|Ovi on ___.|The door is locked.|lukita||part|lukittu;lukinnut;lukitseva;lukitsematta||part|Ovi on|
part|Itkevä lapsi ja ___ äiti.|A crying child and a laughing mother.|nauraa||part|naurava;nauranut;naurettu;nauramatta||part|äiti|
`
});
