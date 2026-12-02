/* Harder tasks for Finnish. Format: see shared/challenge.js. Areas get fi- added (cases → fi-cases).
   In a fix task the first wrong option is the mistake shown in the sentence. */
window.CHALLENGE = {
  id: 'fi-chal',
  topics: {
    mix: 'Several rules in one sentence',
    rewrite: 'Rewrite: negative, past, plural, passive',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A2 | gaps
> Eilen {1} kauppaan ja ostin {2} ja {3}.
~ Yesterday I went to the shop and bought some bread and a newspaper.
1 | menin | verbs:past of mennä | mennä → menin. | menen = tense:present ; mennin = form:double n ; meni = form:hän form
2 | leipää | obj:partitive for an amount | An amount of bread: partitive. | leivän = obj:whole object ; leipä = obj:nominative ; leivät = num:plural
3 | lehden | obj:one whole object | One whole newspaper: -n. | lehteä = obj:partitive ; lehti = obj:nominative ; lehdet = num:plural

= mix | A2 | gaps
> {1} on kaksi {2}, mutta {3} ei ole koiraa.
~ I have two cats, but my brother doesn’t have a dog.
1 | Minulla | local:adessive for having | Having: adessive. | Minun = case:genitive ; Minussa = local:inessive ; Minä = case:nominative
2 | kissaa | num:partitive after a number | After kaksi: singular partitive. | kissat = num:nominative plural ; kissoja = num:plural partitive ; kissa = case:nominative
3 | veljelläni | local:adessive with a possessive | Having + my: veljelläni. | veljeni = local:no case ; veljelleni = local:allative ; veljessäni = local:inessive

= mix | A2 | gaps
> Asun {1} ja käyn töissä {2}.
~ I live in Turku and work in Helsinki.
1 | Turussa | grad:k → Ø in the weak grade | Turku → Turussa. | Turkussa = grad:no weak grade ; Turkuun = local:illative ; Turulla = local:adessive
2 | Helsingissä | grad:nk → ng | Helsinki → Helsingissä. | Helsinkissä = grad:no weak grade ; Helsinkiin = local:illative ; Helsingistä = local:elative

= mix | B1 | gaps
> En {1} vielä {2}, koska {3} täytyy tehdä töitä.
~ I haven’t read the book yet because I have to work.
1 | ole lukenut | tense:negative perfect | Negative perfect: en ole lukenut. | lukenut = neg:missing ole ; ole lukea = form:infinitive ; luin = neg:affirmative form
2 | kirjaa | obj:partitive after a negative | A negative sentence takes the partitive. | kirjan = obj:whole object ; kirja = obj:nominative ; kirjoja = num:plural
3 | minun | syntax:genitive with täytyy | täytyy takes the genitive. | minä = case:nominative ; minulla = local:adessive ; minua = case:partitive

= mix | B1 | gaps
> Jos {1} rahaa, {2} uuden auton {3}.
~ If I had money, I’d buy a new car for my sister.
1 | minulla olisi | adv:conditional of on | Having in the conditional: minulla olisi. | minulla on = tense:indicative ; minä olisin = local:no adessive ; minulla oli = tense:past
2 | ostaisin | adv:conditional | ostaa → ostaisin. | ostin = tense:past ; ostan = tense:present ; osteisin = form:stem
3 | siskolleni | local:allative for “for, to” | Buying for someone: allative. | siskolleen = poss:third person ; siskollani = local:adessive ; siskoni = local:no case

= mix | B1 | gaps
> Talo, {1} asumme, {2} vuonna 1950 ja se on kaupungin {3}.
~ The house we live in was built in 1950 and it’s the oldest in town.
1 | jossa | syntax:joka in the inessive | Living in a house: jossa. | joka = case:nominative ; johon = local:illative ; jonka = case:genitive
2 | rakennettiin | adv:passive past | rakentaa → rakennettiin. | rakennetaan = tense:passive present ; rakensi = form:active ; rakentiin = grad:no weak grade
3 | vanhin | adj:superlative | vanha → vanhin. | vanhempi = form:comparative ; vanhain = form:stem ; vanhoin = form:stem

= mix | B2 | gaps
> Lähdin kotoa {1} mitään ja menin {2} ystäväni {3}.
~ I left home without eating anything and went to swim with my friend.
1 | syömättä | adv:-matta | Without doing: -matta. | syömässä = adv:MA in the inessive ; syöden = form:instructive ; syötyä = form:participle
2 | uimaan | adv:MA-infinitive -maan | Going to do: -maan. | uimassa = adv:MA in the inessive ; uida = form:infinitive ; uimasta = adv:MA in the elative
3 | kanssa | syntax:genitive + kanssa | With someone: genitive + kanssa. | kanssaan = poss:third person ; kanssani = poss:first person ; luona = form:at someone’s place

= rewrite | A2 | transform | Make the sentence negative.
< Ostin uuden auton.
> En {1} uutta {2}.
~ I didn’t buy a new car.
1 | ostanut | neg:negative past | Negative past: en + -nut. | ostin = neg:affirmative form ; osta = tense:present ; ostaneet = agree:plural
2 | autoa | obj:partitive after a negative | A negative sentence takes the partitive. | auton = obj:whole object ; auto = obj:nominative ; autoja = num:plural

= rewrite | A2 | transform | Put the sentence in the past tense.
< Me luemme ja hän kirjoittaa.
> Me {1} ja hän {2}.
~ We read and she wrote.
1 | luimme | verbs:past of lukea | lukea → luimme (e drops before -i-). | luemme = tense:present ; lukimme = grad:no weak grade ; luettiin = adv:passive
2 | kirjoitti | verbs:past of kirjoittaa | kirjoittaa → kirjoitti. | kirjoittaa = tense:present ; kirjoittoi = form:stem ; kirjoitit = agree:second person

= rewrite | B1 | transform | Put the noun phrases in the plural.
< Pieni lapsi leikkii vanhassa talossa.
> {1} leikkivät {2}.
~ Small children are playing in old houses.
1 | Pienet lapset | plural:nominative plural | The subject: nominative plural. | Pieniä lapsia = plural:partitive ; Pienet lapsit = form:stem ; Pieni lapset = agree:adjective not plural
2 | vanhoissa taloissa | plural:plural inessive | -i- + -ssa: vanhoissa taloissa. | vanhassa taloissa = agree:adjective not plural ; vanhoissa talossa = plural:singular noun ; vanhoilla taloilla = local:adessive

= rewrite | B1 | transform | Use the passive.
< Ihmiset puhuvat Suomessa suomea ja ruotsia.
> Suomessa {1} suomea ja ruotsia.
~ Finnish and Swedish are spoken in Finland.
1 | puhutaan | adv:passive present | puhua → puhutaan. | puhuvat = form:active ; puhuttiin = tense:passive past ; puhutan = form:stem

= rewrite | B1 | transform | Ask a yes/no question.
< Sinulla on aikaa huomenna.
> {1} sinulla aikaa huomenna?
~ Do you have time tomorrow?
1 | Onko | syntax:-ko question | Verb first + -ko. | Onkö = harm:wrong vowel harmony ; On = form:no -ko ; Eikö = neg:negative question

= rewrite | B2 | transform | Report the past condition: “If I had known …”
< Jos tiedän, tulen.
> Jos {1} tiennyt, {2} tullut.
~ If I had known, I would have come.
1 | olisin | adv:past conditional | olisin + -nut. | olin = tense:pluperfect ; olen = tense:perfect ; olisi = agree:third person
2 | olisin | adv:past conditional | olisin + -nut. | olin = tense:pluperfect ; olen = tense:perfect ; olisimme = agree:plural

= fix | A1 | fix
> Minä {1} suomea vähän.
~ I speak a little Finnish.
1 | puhun | verbs:minä form | minä → -n. | puhuu = verbtype:hän form ; puhut = agree:second person ; puhumme = agree:plural

= fix | A1 | fix
> Kaksi {1}, kiitos.
~ Two coffees, please.
1 | kahvia | num:partitive after a number | After kaksi: singular partitive. | kahvit = num:nominative plural ; kahveja = num:plural partitive ; kahvi = case:nominative

= fix | A2 | fix
> Menen huomenna {1}.
~ I’m going to the shop tomorrow.
1 | kauppaan | local:illative, strong grade | The illative has the strong grade. | kaupaan = grad:weak grade in the illative ; kaupassa = local:inessive ; kaupalle = local:allative

= fix | A2 | fix
> Pidän paljon {1}.
~ I really like coffee.
1 | kahvista | local:pitää + elative | pitää (like) takes the elative. | kahvia = obj:partitive ; kahviin = local:illative ; kahvin = obj:whole object

= fix | B1 | fix
> Odotan {1} pysäkillä.
~ I’m waiting for the bus at the stop.
1 | bussia | obj:odottaa + partitive | odottaa takes the partitive. | bussin = obj:whole object ; bussi = obj:nominative ; bussille = local:allative

= fix | B1 | fix
> Mies, {1} tapasin eilen, on opettaja.
~ The man I met yesterday is a teacher.
1 | jonka | syntax:joka as a whole object | A whole object: jonka. | joka = case:nominative ; jota = case:partitive ; jolle = local:allative

= fix | B2 | fix
> Kirjat {1} pöydälle.
~ The books were left on the table.
1 | jätettiin | adv:passive past | jättää → jätettiin. | jättiin = grad:missing tt ; jätetään = tense:passive present ; jättivät = form:active
`
};
