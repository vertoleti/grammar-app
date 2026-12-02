/* Verbit: the six verb types in the present, the negative, past tenses and the imperative.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-verbs', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Verb forms right',
  kinds: [],
  topics: {
    pres: 'Preesens · verbityypit 1–6',
    neg: 'Kieltomuoto · en puhu, en puhunut',
    tense: 'Imperfekti, perfekti, pluskvamperfekti',
    imp: 'Imperatiivi · puhu, puhukaa, älä puhu'
  },
  levels: { pres: 'A1', neg: 'A1', tense: 'A2', imp: 'A2' },
  subs: {
    pres: [['t1', 'Type 1: puhua, ottaa', 't1'], ['t2', 'Type 2: syödä, tehdä', 't2'], ['t3', 'Type 3: tulla, mennä', 't3'], ['t4', 'Type 4: haluta, tavata', 't4'], ['t56', 'Types 5 and 6: tarvita, vanheta', 't5 t6']],
    neg: [['pres', 'en puhu', 'neg_pres'], ['past', 'en puhunut', 'neg_past']],
    tense: [['past', 'puhuin or olen puhunut', 'imperf perf'], ['plusq', 'olin puhunut', 'plusq']]
  },
  opts: {
    t1: { name: 'Tyyppi 1 · puhua', use: 'infinitive in a vowel + -a / -ä: drop it and add the endings: puhu-n, puhu-u; with gradation: ottaa → otan' },
    t2: { name: 'Tyyppi 2 · syödä', use: 'infinitive in -da / -dä: drop it: syö-n, syö; tehdä and nähdä: teen, tekee; näen, näkee' },
    t3: { name: 'Tyyppi 3 · tulla', use: 'infinitive in -la, -na, -ra, -sta: drop the -a and add e: tule-n, mene-e, opiskele-n, nouse-n' },
    t4: { name: 'Tyyppi 4 · haluta', use: 'infinitive in -ata, -ota, -uta, -ätä: drop -ta and add a / ä: halua-n, haluaa; strong grade: tavata → tapaan' },
    t5: { name: 'Tyyppi 5 · tarvita', use: 'infinitive in -ita / -itä: drop -ta, add -tse-: tarvitse-n, tarvitsee' },
    t6: { name: 'Tyyppi 6 · vanheta', use: 'infinitive in -eta / -etä: drop -ta, add -ne-: vanhene-n, vanhenee' },
    neg_pres: { name: 'Preesensin kielto · en puhu', use: 'en, et, ei, emme, ette, eivät + the stem without a personal ending, weak grade: en puhu, ei tule, en tiedä' },
    neg_past: { name: 'Imperfektin kielto · en puhunut', use: 'en, et, ei … + the -nut / -nyt participle; plural -neet: en puhunut, emme puhuneet' },
    imperf: { name: 'Imperfekti · puhuin', use: 'a finished action at a known time in the past: eilen, viime kesänä' },
    perf: { name: 'Perfekti · olen puhunut', use: 'up to now: experience (koskaan), a result that matters now, or something that is still going on' },
    plusq: { name: 'Pluskvamperfekti · olin puhunut', use: 'had done: before another past event' },
    sg: { name: 'Yksikkö · puhu!', use: 'to one person: the weak stem, no ending: puhu, odota, sulje' },
    pl: { name: 'Monikko · puhukaa!', use: 'to several people or politely: -kaa / -kää on the infinitive stem: puhukaa, ottakaa, tulkaa, olkaa' },
    negsg: { name: 'Kielto · älä puhu!', use: 'don’t (to one): älä + the stem: älä puhu' },
    negpl: { name: 'Kielto · älkää puhuko!', use: 'don’t (to several): älkää + -ko / -kö: älkää puhuko' }
  },
  rules: {
    t1: ['Verb type 1: puhua', 'Infinitive in a vowel + -a / -ä. Drop the -a / -ä: puhu-n, puhu-t, puhu-u, puhu-mme, puhu-tte, puhu-vat. Consonant gradation: the weak grade in minä, sinä, me, te (otan, luen, kirjoitan, tiedän), the strong grade in hän and he (ottaa, lukee, ottavat). hän lengthens the last vowel.', 'Minä puhun suomea, hän puhuu ruotsia.'],
    t2: ['Verb type 2: syödä', 'Infinitive in -da / -dä. Drop it: syö-n, syö-t, syö, syö-mme, syö-tte, syö-vät. hän adds nothing. tehdä and nähdä: teen, teet, tekee, teemme, teette, tekevät; näen, näkee.', 'Mitä sinä teet huomenna?'],
    t3: ['Verb type 3: tulla', 'Infinitive in -la / -lä, -na / -nä, -ra / -rä or -sta / -stä. Drop the last two letters (or -ta) and add e: tule-n, mene-e, opiskele-n, nouse-e. Inverse gradation: ajatella → ajattelen, kuunnella → kuuntelen. olla: olen, olet, on, olemme, olette, ovat.', 'Milloin sinä tulet kotiin?'],
    t4: ['Verb type 4: haluta', 'Infinitive in -ata / -ätä, -ota / -ötä, -uta / -ytä. Drop -ta / -tä and add a / ä: halua-n, halua-a, halua-vat. The present has the strong grade: tavata → tapaan, luvata → lupaan, hypätä → hyppään.', 'Me tapaamme huomenna.'],
    t5: ['Verb type 5: tarvita', 'Infinitive in -ita / -itä. Drop -ta and add -tse-: tarvitse-n, tarvitse-e, tarvitse-vat.', 'Minä tarvitsen apua.'],
    t6: ['Verb type 6: vanheta', 'Infinitive in -eta / -etä. Drop -ta and add -ne-: vanhene-n, vanhene-e. Often “to become”: kylmetä (get cold), lämmetä → lämpenee (get warm).', 'Kevät tulee ja ilma lämpenee.'],
    neg_pres: ['The negative present', 'The negative verb carries the person: en, et, ei, emme, ette, eivät. The main verb is the stem with no ending, in the weak grade: en puhu, et ota, ei tule, emme syö, ette tiedä, eivät tarvitse.', 'Minä en puhu ruotsia.'],
    neg_past: ['The negative past', 'en, et, ei, emme, ette, eivät + the active past participle: -nut / -nyt in the singular, -neet in the plural: en puhunut, ei ollut, emme katsoneet, eivät nukkuneet.', 'Hän ei ollut eilen töissä.'],
    imperf: ['Imperfekti: puhuin', 'A finished action at a known past time. The past marker -i- goes before the ending: puhuin, söin, tulin, halusin, tarvitsin. Gradation as in the present: otin, otti; luin, luki.', 'Eilen minä luin kirjan.'],
    perf: ['Perfekti: olen puhunut', 'olla in the present + the participle -nut / -nyt (plural -neet): olen puhunut, on asunut, olemme syöneet. For experience (koskaan), a result that matters now, or something still going on.', 'Oletko koskaan syönyt poroa?'],
    plusq: ['Pluskvamperfekti: olin puhunut', 'olla in the past + the participle: olin puhunut, olivat syöneet. An action finished before another past event.', 'Kun tulin kotiin, he olivat jo syöneet.'],
    imp_sg: ['Imperative to one person', 'The minä-form without -n: puhun → puhu, odotan → odota, suljen → sulje, olen → ole.', 'Odota hetki!'],
    imp_pl: ['Imperative to several, or polite', '-kaa / -kää on the infinitive stem, usually in the strong grade: puhukaa, ottakaa, tulkaa, menkää, olkaa, tehkää.', 'Lapset, olkaa hiljaa!'],
    imp_neg: ['Don’t …', 'To one person: älä + the stem (älä puhu, älä unohda). To several: älkää + -ko / -kö (älkää puhuko, älkää koskeko).', 'Älä unohda avaimia!']
  },
  data: `
pres|Minä ___ suomea.|I speak Finnish.|puhua|t1;t2;t3;t4|t1|puhun;puhuu;puhut;puhuun||t1|Minä|
pres|Hän ___ kirjaa.|She’s reading a book.|lukea|t1;t2;t3;t4|t1|lukee;luee;luke;lukeen||t1|Hän|hän has the strong grade: lukee; minä has the weak: luen.
pres|Me ___ Helsingissä.|We live in Helsinki.|asua|t1;t2;t3;t4|t1|asumme;asuamme;asumma;asuvat||t1|Me|
pres|Minä ___ teetä, kiitos.|I’ll have tea, please.|ottaa|t1;t2;t3;t4|t1|otan;ottan;ottaa;otat||t1|Minä|tt → t in the minä-form: otan.
pres|He ___ kirjeitä.|They write letters.|kirjoittaa|t1;t2;t3;t4|t1|kirjoittavat;kirjoitavat;kirjoittaavat;kirjoittamme||t1|He|
pres|Sinä ___ liian vähän.|You sleep too little.|nukkua|t1;t2;t3;t4|t1|nukut;nukkut;nukkuu;nukuut||t1|Sinä|
pres|Minä ___, missä hän asuu.|I know where he lives.|tietää|t1;t2;t3;t4|t1|tiedän;tietän;tiedään;tietää||t1|Minä|t → d in the weak grade: tiedän.
pres|Juna ___ kello kahdeksan.|The train leaves at eight.|lähteä|t1;t2;t3;t4|t1|lähtee;lähdee;lähtä;lähdeen||t1|Juna|
pres|Te ___ hyvin.|You understand well.|ymmärtää|t1;t2;t3;t4|t1|ymmärrätte;ymmärtätte;ymmärtäätte;ymmärrättä||t1|Te|rt → rr in the weak grade: ymmärrätte.
pres|Minä ___ aamulla puuroa.|I eat porridge in the morning.|syödä|t1;t2;t3;t4|t2|syön;syödän;syöön;söin||t2|Minä|
pres|Hän ___ paljon vettä.|He drinks a lot of water.|juoda|t1;t2;t3;t4|t2|juo;juoo;juoda;joi||t2|Hän|Type 2: hän adds nothing.
pres|Mitä sinä ___ huomenna?|What are you doing tomorrow?|tehdä|t1;t2;t3;t4|t2|teet;tehdät;teket;tekee||t2|sinä|
pres|Me ___ meren ikkunasta.|We can see the sea from the window.|nähdä|t1;t2;t3;t4|t2|näemme;nähdämme;näkemme;näkevät||t2|Me|
pres|He ___ kaupassa joka päivä.|They go to the shop every day.|käydä|t1;t2;t3;t4|t2|käyvät;käydävät;käy;käyt||t2|He|
pres|Minä ___ tulla huomenna.|I can come tomorrow.|voida|t1;t2;t3;t4|t2|voin;voidan;voiden;voi||t2|Minä|
pres|Milloin sinä ___ kotiin?|When are you coming home?|tulla|t1;t2;t3;t4|t3|tulet;tullet;tulat;tulee||t3|sinä|
pres|Me ___ elokuviin.|We’re going to the cinema.|mennä|t1;t2;t3;t4|t3|menemme;mennemme;menimme;mennämme||t3|Me|
pres|He ___ kotona.|They’re at home.|olla|t1;t2;t3;t4|t3|ovat;olevat;on;olet||t3|He|
pres|Minä ___ yliopistossa.|I study at university.|opiskella|t1;t2;t3;t4|t3|opiskelen;opiskellen;opiskelin;opiskelan||t3|Minä|
pres|Mitä sinä ___?|What are you thinking?|ajatella|t1;t2;t3;t4|t3|ajattelet;ajatelet;ajatellet;ajatelleet||t3|sinä|Inverse gradation: ajatella → ajattelen (t → tt).
pres|Aurinko ___ kuudelta.|The sun rises at six.|nousta|t1;t2;t3;t4|t3|nousee;noustee;nouse;noustaa||t3|Aurinko|
pres|Hän ___ musiikkia.|She’s listening to music.|kuunnella|t1;t2;t3;t4|t3|kuuntelee;kuunnelee;kuuntelle;kuuntellee||t3|Hän|
pres|Minä ___ kahvia.|I want coffee.|haluta|t3;t4;t5;t6|t4|haluan;halun;halutan;haluaan||t4|Minä|
pres|Me ___ huomenna.|We’ll meet tomorrow.|tavata|t3;t4;t5;t6|t4|tapaamme;tavaamme;tapamme;tavatamme||t4|Me|Type 4 has the strong grade in the present: tavata → tapaan.
pres|Lapset ___ jalkapalloa.|The children are playing football.|pelata|t3;t4;t5;t6|t4|pelaavat;pelavat;pelatavat;pelaat||t4|Lapset|
pres|Sinä ___ joka lauantai.|You clean every Saturday.|siivota|t3;t4;t5;t6|t4|siivoat;siivotat;siivot;siivoot||t4|Sinä|
pres|Minä ___ aina kello seitsemän.|I always wake up at seven.|herätä|t3;t4;t5;t6|t4|herään;herätän;heräen;herätään||t4|Minä|
pres|Hän ___ auttaa meitä.|He promises to help us.|luvata|t3;t4;t5;t6|t4|lupaa;luvaa;luvatta;lupaan||t4|Hän|
pres|Minä ___ apua.|I need help.|tarvita|t3;t4;t5;t6|t5|tarvitsen;tarvin;tarvitan;tarvitaan||t5|Minä|
pres|Kumman sinä ___?|Which one do you choose?|valita|t3;t4;t5;t6|t5|valitset;valit;valitat;valitsit||t5|sinä|
pres|Musiikki ___ minua.|The music bothers me.|häiritä|t3;t4;t5;t6|t5|häiritsee;häiriää;häiritää;häiritsi||t5|Musiikki|
pres|Ilma ___ syksyllä.|The weather gets colder in autumn.|kylmetä|t3;t4;t5;t6|t6|kylmenee;kylmetää;kylmää;kylmeää||t6|Ilma|
pres|Kevät tulee ja ilma ___.|Spring comes and the weather gets warmer.|lämmetä|t3;t4;t5;t6|t6|lämpenee;lämmenee;lämmetää;lämpeää||t6|ilma|Gradation: lämmetä → lämpenee (mm → mp).
pres|Me kaikki ___.|We all get older.|vanheta|t3;t4;t5;t6|t6|vanhenemme;vanhetamme;vanhemme;vanhenamme||t6|Me kaikki|
neg|Minä ___ ruotsia.|I don’t speak Swedish.|puhua|neg_pres;neg_past|neg_pres|en puhu;en puhun;ei puhu;en puhunut||neg_pres|Minä|
neg|Hän ___ tänään.|He isn’t coming today.|tulla|neg_pres;neg_past|neg_pres|ei tule;ei tulee;en tule;ei tullut||neg_pres|tänään|
neg|Me ___ lihaa.|We don’t eat meat.|syödä|neg_pres;neg_past|neg_pres|emme syö;emme syömme;ei syö;emme syöneet||neg_pres|Me|
neg|Sinä ___ minua.|You don’t understand me.|ymmärtää|neg_pres;neg_past|neg_pres|et ymmärrä;et ymmärtää;et ymmärrät;ei ymmärrä||neg_pres|Sinä|
neg|He ___ autoa.|They don’t need a car.|tarvita|neg_pres;neg_past|neg_pres|eivät tarvitse;eivät tarvitsevat;ei tarvitse;eivät tarvinneet||neg_pres|He|
neg|Minä ___, missä hän on.|I don’t know where he is.|tietää|neg_pres;neg_past|neg_pres|en tiedä;en tietä;en tiedän;en tiennyt||neg_pres|Minä|
neg|Eilen minä ___ mitään.|Yesterday I didn’t do anything.|tehdä|neg_pres;neg_past|neg_past|en tehnyt;en tee;en tehdyt;en tekenyt||neg_past|Eilen|
neg|Hän ___ eilen töissä.|She wasn’t at work yesterday.|olla|neg_pres;neg_past|neg_past|ei ollut;ei ole;ei olut;en ollut||neg_past|eilen|
neg|Me ___ elokuvaa loppuun.|We didn’t watch the film to the end.|katsoa|neg_pres;neg_past|neg_past|emme katsoneet;emme katsonut;emme katso;ei katsoneet||neg_past|loppuun|Plural subject: -neet.
neg|Lapset ___ koko yönä.|The children didn’t sleep all night.|nukkua|neg_pres;neg_past|neg_past|eivät nukkuneet;eivät nukkunut;eivät nuku;ei nukkuneet||neg_past|koko yönä|
neg|Sinä ___ minulle eilen.|You didn’t call me yesterday.|soittaa|neg_pres;neg_past|neg_past|et soittanut;et soita;et soittaneet;ei soittanut||neg_past|eilen|
tense|Eilen minä ___ kirjan.|Yesterday I read a book.|lukea|imperf;perf;plusq|imperf|luin;olen lukenut;olin lukenut;luen||imperf|Eilen|
tense|Viime kesänä me ___ Lappiin.|Last summer we travelled to Lapland.|matkustaa|imperf;perf;plusq|imperf|matkustimme;olemme matkustaneet;olimme matkustaneet;matkustamme||imperf|Viime kesänä|
tense|Hän ___ kotiin kello kuusi.|She came home at six.|tulla|imperf;perf;plusq|imperf|tuli;on tullut;oli tullut;tulee||imperf|kello kuusi|
tense|Me ___ eilen ravintolassa.|We ate at a restaurant yesterday.|syödä|imperf;perf;plusq|imperf|söimme;olemme syöneet;syömme;syödimme||imperf|eilen|
tense|Hän ___ minulle eilen illalla.|He called me last night.|soittaa|imperf;perf;plusq|imperf|soitti;on soittanut;oli soittanut;soittaa||imperf|eilen illalla|
tense|Hän ___ Suomessa jo kolme vuotta, ja hän viihtyy täällä.|He has lived in Finland for three years and he likes it here.|asua|imperf;perf;plusq|perf|on asunut;asui;oli asunut;asuu||perf|viihtyy täällä|Still going on: perfekti.
tense|Oletko koskaan ___ poroa?|Have you ever eaten reindeer?|syödä|imperf;perf;plusq|perf|syönyt;syönut;syöneet;söi||perf|koskaan|
tense|Minä ___ tämän elokuvan jo kahdesti.|I’ve already seen this film twice.|nähdä|imperf;perf;plusq|perf|olen nähnyt;näin;olin nähnyt;näen||perf|jo kahdesti|
tense|Sinä ___ paljon töitä tänä vuonna.|You’ve worked a lot this year.|tehdä|imperf;perf;plusq|perf|olet tehnyt;teit;olit tehnyt;teet||perf|tänä vuonna|
tense|Olen ___ tätä kirjaa jo viikon.|I’ve been reading this book for a week.|lukea|imperf;perf;plusq|perf|lukenut;luen;luin;lukeneet||perf|jo viikon|
tense|Kun tulin kotiin, he ___ jo.|When I got home, they had already eaten.|syödä|imperf;perf;plusq|plusq|olivat syöneet;söivät;ovat syöneet;olivat syönyt||plusq|Kun tulin kotiin|
tense|Juna ___ jo, kun saavuimme asemalle.|The train had already left when we got to the station.|lähteä|imperf;perf;plusq|plusq|oli lähtenyt;lähti;on lähtenyt;lähtee||plusq|kun saavuimme|
tense|Ennen kuin muutin Suomeen, olin ___ suomea kaksi vuotta.|Before I moved to Finland, I had studied Finnish for two years.|opiskella|imperf;perf;plusq|plusq|opiskellut;opiskelin;opiskelen;opiskellen||plusq|Ennen kuin muutin|
tense|Hän oli väsynyt, koska hän ___ huonosti.|She was tired because she had slept badly.|nukkua|imperf;perf;plusq|plusq|oli nukkunut;nukkui;on nukkunut;nukkuu||plusq|oli väsynyt|
imp|___ hetki!|Wait a moment!|odottaa|sg;pl;negsg;negpl|sg|Odota;Odottakaa;Älä odota;Odotta||imp_sg|hetki|
imp|___ ovi, kiitos.|Close the door, please.|sulkea|sg;pl;negsg;negpl|sg|Sulje;Sulkekaa;Sulke;Suljet||imp_sg|ovi|
imp|___ minulle huomenna!|Call me tomorrow!|soittaa|sg;pl;negsg;negpl|sg|Soita;Soittakaa;Soitta;Soitat||imp_sg|minulle|
imp|Lapset, ___ hiljaa!|Children, be quiet!|olla|sg;pl;negsg;negpl|pl|olkaa;ole;olla;älkää olko||imp_pl|Lapset|
imp|Tulkaa sisään ja ___ kengät pois.|Come in and take your shoes off.|ottaa|sg;pl;negsg;negpl|pl|ottakaa;ota;otakaa;ottakoo||imp_pl|Tulkaa sisään|
imp|Hyvät kuulijat, ___ tarkkaan!|Dear listeners, listen carefully!|kuunnella|sg;pl;negsg;negpl|pl|kuunnelkaa;kuuntele;kuuntelkaa;kuunnellkaa||imp_pl|Hyvät kuulijat|
imp|___ ole myöhässä!|Don’t be late!|olla|sg;pl;negsg;negpl|negsg|Älä;Älkää;Ei;Et||imp_neg|myöhässä|
imp|___ unohda avaimia!|Don’t forget the keys!|unohtaa|sg;pl;negsg;negpl|negsg|Älä;Älkää;Ei;Et||imp_neg|unohda|
imp|___ koskeko mihinkään, lapset!|Don’t touch anything, children!|koskea|sg;pl;negsg;negpl|negpl|Älkää;Älä;Ei;Ette||imp_neg|koskeko|
imp|Älkää ___ minua!|Don’t wait for me!|odottaa|sg;pl;negsg;negpl|negpl|odottako;odota;odottakaa;odotako||imp_neg|Älkää|
`
});
