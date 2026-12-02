/* Monikko: nominative plural -t, the plural -i- in other cases, plural partitive and genitive.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-plural', step1: 'Which plural form?', step1Short: 'Form', scoreLabel: 'Plurals right',
  kinds: ['nom', 'icase', 'part', 'gen'],
  topics: {
    nom: 'Monikon nominatiivi · talot, kadut',
    icase: 'Monikon -i- · taloissa, kaduilla',
    part: 'Monikon partitiivi · taloja, kirjoja',
    gen: 'Monikon genetiivi · talojen, ihmisten'
  },
  levels: { nom: 'A1', icase: 'A2', part: 'A2', gen: 'B1' },
  opts: {
    nom: { name: 'Nominatiivi · -t', use: 'the subject or a whole plural object: talot, kadut, kirjat (weak grade before -t)' },
    icase: { name: '-i- + sijapääte', use: 'plural marker -i- before the case ending: taloissa, kaduilla, kirjoihin; a, ä often change (kirja → kirjoissa, kala → kaloissa)' },
    part: { name: 'Partitiivi · -ja, -ita', use: 'an open amount of countable things, after paljon, and after a negative: taloja, kirjoja, kaloja, perunoita' },
    gen: { name: 'Genetiivi · -jen, -ien, -den', use: 'of many, and with postpositions: talojen, kirjojen, ihmisten, maiden' }
  },
  rules: {
    p_nom: ['Nominative plural: -t', 'Add -t to the genitive stem (the form before -n): talo → talot, katu → kadun → kadut, huone → huoneen → huoneet, avain → avaimen → avaimet.', 'Kadut ovat märkiä.'],
    p_i: ['The plural -i-', 'In all other cases the plural marker is -i-, placed before the case ending. o, u, y, ö stay (taloissa, kaduilla); e and long vowels shorten or drop (huone → huoneissa, maa → maissa); i becomes e (naapuri → naapureille, lasi → laseissa); a and ä drop (päivä → päivissä) or, in two-syllable words with a, e or i in the first syllable, a becomes o (kirja → kirjoissa, kala → kaloissa).', 'Asumme isoissa taloissa.'],
    p_part: ['Plural partitive', 'Ending -ja / -jä after a vowel + i (taloja, kirjoja, päiviä), -ita / -itä in longer words (perunoita, omenoita), -ia / -iä after a consonant stem (huoneita, avaimia).', 'Ostin omenoita.'],
    p_gen: ['Plural genitive', 'Most words: -jen / -ien (talojen, kirjojen, päivien); long-vowel words -iden / -itten (maiden, perunoiden); some consonant stems -ten (ihmisten, naisten).', 'Lasten huone on yläkerrassa.']
  },
  data: `
nom|___ ovat märkiä.|The streets are wet.|katu||nom|Kadut;Katut;Kaduit;Katuja||p_nom|ovat märkiä|Weak grade before -t: kadut.
nom|Missä ___ ovat?|Where are the keys?|avain||nom|avaimet;avaint;avainet;avaimia||p_nom|Missä|
nom|___ ovat suuria.|The rooms are large.|huone||nom|Huoneet;Huonet;Huoneit;Huoneita||p_nom|ovat suuria|
nom|Kaikki ___ ovat lukossa.|All the doors are locked.|ovi||nom|ovet;ovit;ovia;ovien||p_nom|Kaikki|
nom|___ leikkivät pihalla.|The children are playing in the yard.|lapsi||nom|Lapset;Lapsit;Lapsia;Lasten||p_nom|leikkivät|
nom|Uudet ___ ovat kalliita.|New phones are expensive.|puhelin||nom|puhelimet;puhelint;puhelinet;puhelimia||p_nom|Uudet|
nom|___ ovat kaupassa.|The girls are in the shop.|tyttö||nom|Tytöt;Tyttöt;Tytöit;Tyttöjä||p_nom|ovat kaupassa|
nom|___ ovat kiinni sunnuntaisin.|The shops are closed on Sundays.|kauppa||nom|Kaupat;Kauppat;Kaupoit;Kauppoja||p_nom|kiinni|
icase|Asumme isoissa ___.|We live in big houses.|talo||icase|taloissa;talossa;taloisa;taloissä||p_i|isoissa|
icase|Lapset juoksevat ___.|The children are running in the streets.|katu||icase|kaduilla;kaduila;katuilla;kadulla||p_i|juoksevat|
icase|Luin sen ___.|I read it in the newspapers.|lehti||icase|lehdistä;lehteistä;lehtistä;lehdestä||p_i|Luin sen|
icase|Kirjoitan nimet ___.|I write the names in the books.|kirja||icase|kirjoihin;kirjaihin;kirjoiin;kirjaan||p_i|nimet|a → o: kirjoihin.
icase|Kävimme monissa ___.|We visited many museums.|museo||icase|museoissa;museossa;museoisa;museoiissa||p_i|monissa|
icase|Puhuimme ___.|We talked to the neighbours.|naapuri||icase|naapureille;naapurille;naapuriille;naapureilla||p_i|Puhuimme|i → e: naapureille.
icase|Vesi on ___.|The water is in the glasses.|lasi||icase|laseissa;lasissa;lasiissa;laseisa||p_i|on|
icase|Kissat istuvat ___.|The cats are sitting on the chairs.|tuoli||icase|tuoleilla;tuolilla;tuoliilla;tuoleila||p_i|istuvat|
part|Ostin ___.|I bought some apples.|omena||part|omenoita;omenia;omenaa;omenat||p_part|Ostin|
part|Kaupassa on paljon ___.|There are lots of people in the shop.|ihminen||part|ihmisiä;ihmistä;ihmiset;ihmisten||p_part|paljon|
part|Hän lukee ___.|She reads books.|kirja||part|kirjoja;kirjaa;kirjat;kirjoita||p_part|lukee|
part|Meillä ei ole ___.|We don’t have any children.|lapsi||part|lapsia;lasta;lapset;lasten||p_part|ei ole|
part|Tarvitsen uusia ___.|I need new shoes.|kenkä||part|kenkiä;kengät;kenkää;kengiä||p_part|uusia|
part|Järvessä on ___.|There are fish in the lake.|kala||part|kaloja;kalaa;kalat;kaloita||p_part|Järvessä on|
part|Keitä ___ ruoaksi.|Boil some potatoes for dinner.|peruna||part|perunoita;perunoja;perunaa;perunat||p_part|Keitä|
part|Suomessa on paljon ___.|There are many lakes in Finland.|järvi||part|järviä;järveä;järvet;järvien||p_part|paljon|
gen|Tämä on ___ huone.|This is the children’s room.|lapsi||gen|lasten;lapsien;lapsen;lapset||p_gen|huone|
gen|___ hinnat nousevat.|House prices are going up.|talo||gen|Talojen;Talon;Taloiden;Talot||p_gen|hinnat|
gen|Kävelimme ___ välissä.|We walked between the trees.|puu||gen|puiden;puun;puujen;puitten||p_gen|välissä|
gen|Suomi on tuhansien ___ maa.|Finland is the land of a thousand lakes.|järvi||gen|järvien;järven;järvijen;järviä||p_gen|tuhansien|
gen|Se on ___ vika.|It’s the people’s fault.|ihminen||gen|ihmisten;ihmisen;ihmisien;ihmisiä||p_gen|vika|
gen|Euroopan ___ johtajat tapasivat.|The leaders of the European countries met.|maa||gen|maiden;maan;maajen;maita||p_gen|johtajat|
`
});
