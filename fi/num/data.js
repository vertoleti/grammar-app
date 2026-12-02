/* Numerot: number + partitive, numbers in cases, the time, dates and age.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-num', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Numbers right',
  kinds: ['P', 'N', 'case', 'ord', 'time'],
  topics: {
    count: 'Luku + partitiivi · kaksi kahvia',
    cases: 'Luvut sijamuodoissa · kahdessa päivässä',
    time: 'Kellonajat · puoli kolme, viittä vaille',
    date: 'Järjestysluvut ja päivämäärät · viides toukokuuta'
  },
  levels: { count: 'A1', cases: 'B1', time: 'A1', date: 'A2' },
  opts: {
    P: { name: 'Partitiivi · kahvia', use: 'after a number from 2 up: kaksi kahvia, kolme lasta, kymmenen euroa' },
    N: { name: 'Nominatiivi · kahvi', use: 'after yksi, and the number itself as subject: yksi kahvi' },
    case: { name: 'Luku sijassa', use: 'when the phrase is in a case, the number and the noun both take it, in the singular: kahdessa päivässä, kolmelle ystävälle' },
    ord: { name: 'Järjestysluku · viides', use: 'ordinals end in -s: ensimmäinen, toinen, kolmas, neljäs, viides; dates take the month in the partitive (viides toukokuuta)' },
    time: { name: 'Kellonaika', use: 'kello kolme, puoli neljä (half past three), viittä yli kolme, viittä vaille neljä; at a time: kolmelta, kello kolme' }
  },
  rules: {
    n_part: ['Number + partitive', 'After numbers from kaksi up the noun is in the singular partitive: kaksi kahvia, kolme lasta, sata euroa. After yksi the noun is nominative: yksi kahvi. The verb with a number subject is singular: Kolme miestä istuu.', 'Kaksi kahvia, kiitos.'],
    n_case: ['Numbers in other cases', 'If the whole phrase is in another case, the number takes that case too, and the noun stays singular: kahdessa päivässä, kolmelle ystävälle, viidestä eurosta. kaksi → kahde-, kolme → kolme-, neljä → neljä-, viisi → viide-, kuusi → kuude-, seitsemän → seitsemä-, kahdeksan → kahdeksa-, yhdeksän → yhdeksä-, kymmenen → kymmene-.', 'Palaan kahdessa päivässä.'],
    n_time: ['Telling the time', 'Kello on kolme (it’s three). puoli neljä = half past three (half towards four). viittä yli kolme = five past three; viittä vaille neljä = five to four; varttia yli = quarter past. “At” a time: kello kolme or the ablative kolmelta.', 'Kello on puoli kaksi.'],
    n_ord: ['Ordinals and dates', 'Ordinals: ensimmäinen, toinen, kolmas, neljäs, viides, kuudes, seitsemäs, kahdeksas, yhdeksäs, kymmenes. Dates: viides toukokuuta (the month in the partitive). On a date: viidentenä toukokuuta (essive).', 'Tänään on viides toukokuuta.']
  },
  data: `
count|Kaksi ___, kiitos.|Two coffees, please.|kahvi||P|kahvia;kahvi;kahvit;kahvin||n_part|Kaksi|
count|Tässä on yksi ___ ja kaksi teetä.|Here’s one coffee and two teas.|kahvi||N|kahvi;kahvia;kahvin;kahvit||n_part|yksi|
count|Meillä on kolme ___.|We have three children.|lapsi||P|lasta;lapsia;lapsi;lapset||n_part|kolme|Singular partitive after a number: lasta.
count|Lippu maksaa kymmenen ___.|The ticket costs ten euros.|euro||P|euroa;euroja;euro;eurot||n_part|kymmenen|
count|Ostin yhden ___.|I bought one book.|kirja||case|kirjan;kirjaa;kirjoja;kirja||n_part|yhden|After yksi the noun matches the number: yhden kirjan.
count|Saisinko yhden ___?|Could I have one beer?|olut||case|oluen;olutta;oluita;olut||n_part|Saisinko yhden|
count|Hän on ollut täällä viisi ___.|She has been here for five years.|vuosi||P|vuotta;vuosia;vuosi;vuoden||n_part|viisi|
count|Kolme ___ istuu baarissa.|Three men are sitting in the bar.|mies||P|miestä;miehiä;miehet;mies||n_part|Kolme|
count|Odotin kaksikymmentä ___.|I waited twenty minutes.|minuutti||P|minuuttia;minuutteja;minuutti;minuutin||n_part|kaksikymmentä|
count|Huoneessa on neljä ___.|There are four chairs in the room.|tuoli||P|tuolia;tuoleja;tuolit;tuoli||n_part|neljä|
cases|Palaan ___ päivässä.|I’ll be back in two days.|kaksi||case|kahdessa;kahdessä;kaksissa;kahteen||n_case|päivässä|
cases|Lähetin kortin ___ ystävälle.|I sent a card to three friends.|kolme||case|kolmelle;kolmille;kolmeen;kolmelta||n_case|ystävälle|
cases|Ostin sen ___ eurolla.|I bought it for five euros.|viisi||case|viidellä;viisillä;viidelle;viidessä||n_case|eurolla|
cases|Asuin ___ maassa.|I’ve lived in four countries.|neljä||case|neljässä;neljissä;neljään;neljältä||n_case|maassa|
cases|Puhun ___ kieltä.|I speak three languages.|kolme||P|kolmea;kolmen;kolme;kolmessa||n_case|kieltä|As an object the whole phrase is partitive: kolmea kieltä.
cases|Hän saapuu ___ minuutin kuluttua.|He’ll arrive in ten minutes.|kymmenen||case|kymmenen;kymmenien;kymmenessä;kymmentä||n_case|kuluttua|
cases|Tapaamme ___ ihmisen kanssa.|We’ll meet with six people.|kuusi||case|kuuden;kuusien;kuudessa;kuusen||n_case|ihmisen kanssa|
time|Kello on ___ kolme.|It’s half past two.|puoli||time|puoli;puolet;puolta;puolen||n_time|kolme|puoli kolme = half towards three.
time|Juna lähtee ___ yli kuusi.|The train leaves at ten past six.|kymmenen||time|kymmentä;kymmenen;kymmenessä;kymmeneltä||n_time|yli kuusi|
time|Kello on viittä ___ neljä.|It’s five to four.|vaille||time|vaille;yli;puoli;ennen||n_time|viittä|
time|Tulen kotiin ___.|I’ll come home at six.|kuusi||time|kuudelta;kuudessa;kuuteen;kuusilta||n_time|Tulen kotiin|At a time: -lta.
time|Kauppa aukeaa ___ yhdeksän.|The shop opens at nine.|kello||time|kello;kellon;kellolla;kellossa||n_time|aukeaa|
time|Kello on varttia ___ kahdeksan.|It’s quarter past eight.|yli||time|yli;vaille;puoli;jälkeen||n_time|varttia|
time|Tavataan ___ neljä.|Let’s meet at half past three.|puoli||time|puoli;puolelta;puolta;puolen||n_time|Tavataan|
date|Tänään on ___ toukokuuta.|Today is the fifth of May.|viisi||ord|viides;viisi;viidennen;viidettä||n_ord|toukokuuta|
date|Asun ___ kerroksessa.|I live on the third floor.|kolmas||ord|kolmannessa;kolmassa;kolmanessa;kolmesessa||n_ord|kerroksessa|kolmas → kolmannessa.
date|Hän tuli maaliin ___.|He finished second.|toinen||ord|toisena;toinena;toisenä;toisessa||n_ord|maaliin|
date|Syntymäpäiväni on ___ maaliskuuta.|My birthday is on the first of March.|ensimmäinen||ord|ensimmäinen;ensin;ensimmäistä;ensimmäisenä päivänä||n_ord|maaliskuuta|
date|Tämä on ___ kertani Suomessa.|This is my first time in Finland.|ensimmäinen||ord|ensimmäinen;ensimmäisen;ensimmäistä;ensin||n_ord|kertani|
date|Hän täyttää ___ vuotta.|She turns forty.|neljäkymmentä||P|neljäkymmentä;neljäskymmenes;neljäkymmentään;neljäänkymmeneen||n_part|täyttää|
`
});
