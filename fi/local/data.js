/* Paikallissijat: in, out of and into (-ssa, -sta, -Vn); on, off and onto (-lla, -lta, -lle);
   minulla on; verbs that take a place case. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-local', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Place cases right',
  kinds: [],
  topics: {
    in: 'Sisäpaikallissijat · talossa, talosta, taloon',
    on: 'Ulkopaikallissijat · pöydällä, torilta, asemalle',
    have: 'Omistus · minulla on',
    verbs: 'Verbien rektio · pidän kahvista, soitan äidille'
  },
  levels: { in: 'A1', on: 'A1', have: 'A1', verbs: 'B1' },
  subs: {
    in: [['ine', '-ssa: where', 'in_ine'], ['ela', '-sta: from where', 'in_ela'], ['ill', '-Vn, -hVn, -seen: to where', 'in_ill']],
    on: [['ade', '-lla: where', 'on_ade'], ['abl', '-lta: from where', 'on_abl'], ['all', '-lle: to where', 'on_all']],
    verbs: [['sta', 'pitää, kiinnostua, puhua + -sta', 'v_sta'], ['other', 'tutustua + -Vn, soittaa + -lle, kysyä + -lta', 'v_other']]
  },
  opts: {
    ine: { name: 'Inessiivi · talossa', use: 'in, inside: talossa, Helsingissä, laukussa, koulussa' },
    ela: { name: 'Elatiivi · talosta', use: 'out of, from inside: talosta, Suomesta; and with pitää, kiinnostua, puhua (pidän kahvista)' },
    ill: { name: 'Illatiivi · taloon', use: 'into: taloon, kauppaan, Turkuun, huoneeseen; and with tutustua, luottaa, osallistua, vastata' },
    ade: { name: 'Adessiivi · pöydällä', use: 'on, at: pöydällä, asemalla, mökillä, Tampereella; and having: minulla on' },
    abl: { name: 'Ablatiivi · pöydältä', use: 'off, from (a surface or a person): pöydältä, torilta, äidiltä; and näyttää, maistua, tuntua + -lta' },
    all: { name: 'Allatiivi · pöydälle', use: 'onto, to (a surface or a person): pöydälle, asemalle, äidille; and with soittaa, antaa, sanoa' },
    G: { name: 'Genetiivi · minun', use: 'whose: minun autoni; not for having' }
  },
  rules: {
    in_ine: ['-ssa / -ssä: in', 'The inessive answers missä? (where?) for being inside something, and for most towns and countries: talossa, Helsingissä, Suomessa, koulussa. It uses the weak grade: laukku → laukussa, Helsinki → Helsingissä.', 'Asun Helsingissä.'],
    in_ela: ['-sta / -stä: out of, from', 'The elative answers mistä? (from where?) for coming out of something: Suomesta, talosta, laukusta (weak grade).', 'Tulen Suomesta.'],
    in_ill: ['Illative: into', 'The illative answers mihin? (where to?). Repeat the last vowel + -n, with the strong grade: kauppa → kauppaan, talo → taloon, Turku → Turkuun, jääkaappi → jääkaappiin. One-syllable words with a long vowel: -hVn (maa → maahan, työ → työhön). Long vowel stems in -e and long vowels: -seen (huone → huoneeseen, Lontoo → Lontooseen).', 'Menen kauppaan.'],
    on_ade: ['-lla / -llä: on, at', 'The adessive answers missä? for being on a surface or at an open place: pöydällä, asemalla, torilla, mökillä. Some towns take it too, such as Tampereella and Rovaniemellä.', 'Kirja on pöydällä.'],
    on_abl: ['-lta / -ltä: off, from', 'The ablative answers mistä? for coming off a surface, from an open place or from a person: pöydältä, torilta, äidiltä.', 'Tulin juuri torilta.'],
    on_all: ['-lle: onto, to', 'The allative answers mihin? for going onto a surface, to an open place or to a person: pöydälle, asemalle, lentokentälle, äidille.', 'Laita lautanen pöydälle.'],
    have: ['minulla on: to have', 'Finnish has no verb “to have”: the owner goes in the adessive and the verb is on (always singular): Minulla on auto. Hänellä ei ole aikaa. Kenellä on avain?', 'Minulla on uusi auto.'],
    v_sta: ['Verbs with -sta', 'pitää (like), tykätä (like), kiinnostua (be interested), puhua (talk about), unelmoida (dream of) take the elative: pidän kahvista, olen kiinnostunut musiikista.', 'Pidän kahvista.'],
    v_other: ['Verbs with other place cases', 'tutustua, luottaa, osallistua, vastata + illative (tutustuin häneen, luotan sinuun); soittaa, antaa, sanoa + allative (soitan äidille); kysyä, ostaa (someone) + ablative (kysy opettajalta); näyttää, maistua, tuntua + ablative (näytät väsyneeltä).', 'Soitan äidille illalla.']
  },
  data: `
in|Asun ___.|I live in Helsinki.|Helsinki|ine;ela;ill;ade|ine|Helsingissä;Helsinkissä;Helsingistä;Helsinkiin||in_ine|Asun|nk → ng in the weak grade: Helsingissä.
in|Puhelin on ___.|The phone is in the bag.|laukku|ine;ela;ill;ade|ine|laukussa;laukkussa;laukkuun;laukusta||in_ine|Puhelin on|
in|Olemme ___.|We’re in the kitchen.|keittiö|ine;ela;ill;ade|ine|keittiössä;keittiössa;keittiöön;keittiöstä||in_ine|Olemme|Front vowels: -ssä.
in|Lapset ovat ___.|The children are at school.|koulu|ine;ela;ill;ade|ine|koulussa;kouluun;koulusta;koulussaa||in_ine|ovat|
in|Tulen ___.|I come from Finland.|Suomi|ine;ela;ill;abl|ela|Suomesta;Suomessa;Suomeen;Suomelta||in_ela|Tulen|
in|Otin puhelimen ___.|I took my phone out of the bag.|laukku|ine;ela;ill;abl|ela|laukusta;laukussa;laukkuun;laukkusta||in_ela|Otin puhelimen|
in|Lähden ___ kello viisi.|I leave the office at five.|toimisto|ine;ela;ill;abl|ela|toimistosta;toimistossa;toimistoon;toimistolta||in_ela|Lähden|
in|Mies tuli ulos ___.|The man came out of the house.|talo|ine;ela;ill;abl|ela|talosta;talossa;taloon;talolta||in_ela|ulos|
in|Menen ___.|I’m going to the shop.|kauppa|ine;ela;ill;all|ill|kauppaan;kaupaan;kaupassa;kauppan||in_ill|Menen|The illative has the strong grade: kauppaan.
in|Mennään ___!|Let’s go to the sauna!|sauna|ine;ela;ill;all|ill|saunaan;saunan;saunassa;saunahan||in_ill|Mennään|
in|Hän muutti ___ viime vuonna.|She moved to Turku last year.|Turku|ine;ela;ill;all|ill|Turkuun;Turkuhun;Turussa;Turkuu||in_ill|muutti|
in|Laitoin maidon ___.|I put the milk in the fridge.|jääkaappi|ine;ela;ill;all|ill|jääkaappiin;jääkaapiin;jääkaapissa;jääkaappin||in_ill|Laitoin maidon|
in|Matkustamme ___ kesällä.|We’re travelling to Spain in the summer.|Espanja|ine;ela;ill;all|ill|Espanjaan;Espanjan;Espanjassa;Espanjalle||in_ill|Matkustamme|
in|Hän meni ___.|He went into the room.|huone|ine;ela;ill;all|ill|huoneeseen;huoneen;huoneeen;huoneessa||in_ill|meni|Words in -e: -seen (huoneeseen).
in|Hän matkusti ___.|She travelled to London.|Lontoo|ine;ela;ill;all|ill|Lontooseen;Lontooon;Lontoohon;Lontoossa||in_ill|matkusti|
on|Kirja on ___.|The book is on the table.|pöytä|ade;abl;all;ine|ade|pöydällä;pöytällä;pöydälle;pöydältä||on_ade|on|
on|Odotan sinua ___.|I’ll wait for you at the station.|asema|ade;abl;all;ine|ade|asemalla;asemassa;asemalle;asemalta||on_ade|Odotan sinua|
on|Veljeni asuu ___.|My brother lives in Tampere.|Tampere|ade;abl;all;ine|ade|Tampereella;Tampereessa;Tampereelle;Tampereelta||on_ade|Veljeni asuu|Tampere takes the outer cases: Tampereella.
on|Hän on ___.|She’s at the cottage.|mökki|ade;abl;all;ine|ade|mökillä;mökkillä;mökissä;mökille||on_ade|Hän on|
on|Tulin juuri ___.|I’ve just come from the market.|tori|ade;abl;all;ela|abl|torilta;torilla;torille;torista||on_abl|Tulin juuri|
on|Sain kirjeen ___.|I got a letter from my mother.|äiti|ade;abl;all;ela|abl|äidiltä;äitiltä;äidille;äidistä||on_abl|Sain kirjeen|From a person: -lta.
on|Hän otti lasin ___.|He took the glass from the table.|pöytä|ade;abl;all;ela|abl|pöydältä;pöydällä;pöytältä;pöydälle||on_abl|otti lasin|
on|Hän palasi ___ myöhään.|He got back from the cottage late.|mökki|ade;abl;all;ela|abl|mökiltä;mökillä;mökkiltä;mökistä||on_abl|palasi|
on|Laita lautanen ___.|Put the plate on the table.|pöytä|ade;abl;all;ill|all|pöydälle;pöydällä;pöytälle;pöydältä||on_all|Laita lautanen|
on|Juna saapuu ___ kello viisi.|The train arrives at the station at five.|asema|ade;abl;all;ill|all|asemalle;asemalla;asemaan;asemalta||on_all|saapuu|
on|Lähdemme ___ kuudelta.|We’ll leave for the airport at six.|lentokenttä|ade;abl;all;ill|all|lentokentälle;lentokenttälle;lentokentällä;lentokenttään||on_all|Lähdemme|
on|Kissa hyppäsi ___.|The cat jumped onto the sofa.|sohva|ade;abl;all;ill|all|sohvalle;sohvalla;sohvaan;sohvalta||on_all|hyppäsi|
have|___ on uusi auto.|I have a new car.|minä|ade;ine;all;G|ade|Minulla;Minussa;Minulle;Minun||have|on uusi auto|
have|___ ei ole aikaa.|He doesn’t have time.|hän|ade;ine;all;G|ade|Hänellä;Hänessä;Hänelle;Hänen||have|ei ole aikaa|
have|Onko ___ lapsia?|Do you have children?|sinä|ade;ine;all;G|ade|sinulla;sinussa;sinulle;sinun||have|Onko|
have|___ on kolme koiraa.|The neighbour has three dogs.|naapuri|ade;ine;all;G|ade|Naapurilla;Naapurissa;Naapurille;Naapurin||have|kolme koiraa|
have|___ on kiire.|We’re in a hurry.|me|ade;ine;all;G|ade|Meillä;Meissä;Meille;Meidän||have|kiire|
have|___ on avain?|Who has the key?|kuka|ade;ine;all;G|ade|Kenellä;Kenessä;Kenelle;Kenen||have|avain|
verbs|Pidän ___.|I like coffee.|kahvi|ela;ill;all;abl|ela|kahvista;kahvia;kahvissa;kahville||v_sta|Pidän|pitää (like) takes the elative.
verbs|Hän on kiinnostunut ___.|She’s interested in music.|musiikki|ela;ill;all;abl|ela|musiikista;musiikkia;musiikkiin;musiikissa||v_sta|kiinnostunut|
verbs|Puhuimme ___.|We talked about the weather.|sää|ela;ill;all;abl|ela|säästä;säätä;säähän;säällä||v_sta|Puhuimme|
verbs|Tykkään ___ paljon.|I like you a lot.|sinä|ela;ill;all;abl|ela|sinusta;sinua;sinulle;sinuun||v_sta|Tykkään|
verbs|Tutustuin ___ eilen.|I got to know her yesterday.|hän|ela;ill;all;abl|ill|häneen;hänet;hänestä;hänelle||v_other|Tutustuin|
verbs|Voit luottaa ___.|You can trust me.|minä|ela;ill;all;abl|ill|minuun;minua;minulle;minusta||v_other|luottaa|
verbs|Osallistun ___.|I’ll take part in the meeting.|kokous|ela;ill;all;abl|ill|kokoukseen;kokousta;kokouksessa;kokousseen||v_other|Osallistun|
verbs|Vastaa ___!|Answer the question!|kysymys|ela;ill;all;abl|ill|kysymykseen;kysymystä;kysymykselle;kysymyksestä||v_other|Vastaa|
verbs|Soitan ___ illalla.|I’ll call Mum this evening.|äiti|ela;ill;all;abl|all|äidille;äitiä;äidiltä;äitiin||v_other|Soitan|
verbs|Annoin kirjan ___.|I gave the book to my brother.|veli|ela;ill;all;abl|all|veljelle;veljeä;veljeltä;veljeen||v_other|Annoin kirjan|
verbs|Kysy ___!|Ask the teacher!|opettaja|ela;ill;all;abl|abl|opettajalta;opettajaa;opettajalle;opettajasta||v_other|Kysy|
verbs|Ruoka maistuu ___.|The food tastes good.|hyvä|ela;ill;all;abl|abl|hyvältä;hyvää;hyvälle;hyvästä||v_other|maistuu|
verbs|Näytät ___.|You look tired.|väsynyt|ela;ill;all;abl|abl|väsyneeltä;väsynyttä;väsyneelle;väsyneestä||v_other|Näytät|
`
});
