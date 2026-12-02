/* Lauseoppi: questions with -ko/-kö, conjunctions, joka in cases, possessive suffixes, the necessive.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-syntax', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Sentences right',
  kinds: ['q', 'conj', 'rel', 'poss', 'nec'],
  topics: {
    q: 'Kysymykset · -ko / -kö, -han / -hän',
    conj: 'Konjunktiot · että, kun, jos, koska, vaikka',
    rel: 'Relatiivipronomini · joka, jonka, jossa',
    poss: 'Possessiivisuffiksit · kirjani, talossamme',
    nec: 'Nesessiivi · minun täytyy, sinun pitää'
  },
  levels: { q: 'A1', conj: 'A2', rel: 'B1', poss: 'B1', nec: 'A2' },
  opts: {
    q: { name: '-ko / -kö', use: 'a yes/no question puts the verb first with -ko or -kö (vowel harmony): Puhutko suomea? Onko? Eikö?' },
    conj: { name: 'Konjunktio', use: 'että (that), kun (when), jos (if), koska (because), vaikka (although), mutta (but), joten (so)' },
    rel: { name: 'joka-sanat', use: 'joka takes the case its role needs: joka (subject), jonka (object, whose), jota (partitive), jossa, josta, johon, jolla, jolle; plural jotka, joita, joissa' },
    poss: { name: 'Omistusliite', use: '-ni (my), -si (your), -nsa / -nsä or -Vn (his, her), -mme (our), -nne (your), -nsa (their); the case ending goes first: talossani' },
    nec: { name: 'Genetiivi + täytyy', use: 'täytyy, pitää, on pakko, tarvitsee take a genitive “subject”: minun täytyy, sinun pitää, hänen on pakko' }
  },
  rules: {
    s_q: ['Yes/no questions: -ko, -kö', 'Move the word you ask about to the front and add -ko (back vowels) or -kö (front vowels): Puhutko suomea? Onko sinulla aikaa? Tuletko huomenna? With a negative: Etkö tule? Eikö hän ole kotona? -han / -hän softens a statement or question: Tulethan? (You will come, won’t you?)', 'Puhutko suomea?'],
    s_conj: ['Conjunctions', 'että = that, kun = when (and “as”), jos = if, koska = because, vaikka = although, mutta = but, joten = so. The word order after them stays normal: Tiedän, että hän tulee.', 'Tulen, jos ehdin.'],
    s_rel: ['joka in cases', 'joka (pl. jotka) takes the case of its role in its own clause: Mies, joka asuu tuolla (subject). Kirja, jonka luin (whole object). Talo, jossa asun (in which). Ystävä, jolle soitin (to whom). Ihmiset, joita tapasin (partitive plural). mikä refers to a whole clause or follows kaikki, se, jotain: kaikki, mitä sanoit.', 'Talo, jossa asun, on vanha.'],
    s_poss: ['Possessive suffixes', 'minun kirjani, sinun kirjasi, hänen kirjansa, meidän kirjamme, teidän kirjanne, heidän kirjansa. The pronoun can be left out for 1st and 2nd person (kirjani). The suffix comes after the case ending: talossani, autollamme; it replaces final -n and -t: kirjani (not *kirjanni). In the 3rd person, -Vn often replaces -nsa after a case: talossaan.', 'Missä avaimeni ovat?'],
    s_nec: ['Must: genitive + täytyy', 'täytyy, pitää, on pakko, tarvitsee (+ negative) and on + a -va adjective take the doer in the genitive, and the verb stays in the 3rd person singular: Minun täytyy lähteä. Sinun pitää levätä. Hänen on pakko tehdä se. Meidän ei tarvitse tulla.', 'Minun täytyy mennä.']
  },
  data: `
q|___ suomea?|Do you speak Finnish?|puhua||q|Puhutko;Puhut;Puhukö;Puhutkö||s_q|suomea|
q|___ sinulla aikaa?|Do you have time?|olla||q|Onko;On;Onkö;Ollako||s_q|sinulla aikaa|
q|___ huomenna?|Are you coming tomorrow?|tulla||q|Tuletko;Tulet;Tuletkö;Tulko||s_q|huomenna|
q|___ hän kotona?|Isn’t he at home?|ei olla||q|Eikö;Ei;Eiko;Onko ei||s_q|hän kotona|
q|___ kahvia?|Do you drink coffee?|juoda||q|Juotko;Juot;Juotkö;Juoko||s_q|kahvia|Back vowels: -ko.
q|___ te täällä?|Do you live here?|asua||q|Asutteko;Asutte;Asuttekö;Asuko||s_q|te täällä|
q|___ jo?|Are you leaving already?|lähteä||q|Lähdetkö;Lähdetko;Lähdet;Lähtekö||s_q|jo|Front vowels: -kö.
q|Tulet___ huomenna?|You will come tomorrow, won’t you?|-han||q|han;kö;ko;hän||s_q|huomenna|
conj|Tiedän, ___ hän tulee.|I know that he’s coming.|that||conj|että;kun;jos;koska||s_conj|hän tulee|
conj|Soita minulle, ___ olet perillä.|Call me when you get there.|when||conj|kun;jos;että;vaikka||s_conj|olet perillä|
conj|Tulen, ___ ehdin.|I’ll come if I have time.|if||conj|jos;kun;että;koska||s_conj|ehdin|
conj|Jään kotiin, ___ olen sairas.|I’m staying home because I’m ill.|because||conj|koska;vaikka;jos;että||s_conj|olen sairas|
conj|Menen ulos, ___ sataa.|I’m going out although it’s raining.|although||conj|vaikka;koska;kun;jos||s_conj|sataa|
conj|Olin väsynyt, ___ menin nukkumaan.|I was tired, so I went to bed.|so||conj|joten;koska;mutta;vaikka||s_conj|menin nukkumaan|
conj|Hän on mukava, ___ vähän hiljainen.|She’s nice but a bit quiet.|but||conj|mutta;joten;että;kun||s_conj|vähän hiljainen|
rel|Mies, ___ asuu tuolla, on lääkäri.|The man who lives there is a doctor.|joka||rel|joka;jonka;jota;jossa||s_rel|asuu tuolla|
rel|Kirja, ___ luin, oli hyvä.|The book I read was good.|joka||rel|jonka;joka;jota;jossa||s_rel|luin|A whole object: jonka.
rel|Talo, ___ asun, on vanha.|The house I live in is old.|joka||rel|jossa;johon;josta;jonka||s_rel|asun|
rel|Ystävä, ___ soitin, ei vastannut.|The friend I called didn’t answer.|joka||rel|jolle;jota;jonka;jolla||s_rel|soitin|soittaa takes the allative: jolle.
rel|Ihmiset, ___ tapasin, olivat ystävällisiä.|The people I met were friendly.|joka||rel|jotka;joita;joka;joiden||s_rel|tapasin|
rel|Kaupunki, ___ tulen, on pieni.|The town I come from is small.|joka||rel|josta;jossa;johon;jolta||s_rel|tulen|
rel|Tämä on nainen, ___ auto varastettiin.|This is the woman whose car was stolen.|joka||rel|jonka;jolla;joka;jota||s_rel|auto varastettiin|
rel|Ihmiset, ___ odotimme, eivät tulleet.|The people we were waiting for didn’t come.|joka||rel|joita;jotka;joiden;jota||s_rel|odotimme|odottaa takes the partitive: joita.
rel|Kiitos kaikesta, ___ teit.|Thank you for everything you did.|mikä||rel|mitä;mikä;jota;joka||s_rel|teit|After kaikki: mikä in the partitive.
poss|Missä ___ ovat?|Where are my keys?|avaimet||poss|avaimeni;avaimetni;avaimenni;avaimesi||s_poss|ovat|-ni replaces the plural -t.
poss|Tämä on ___ huone.|This is our room.|me||poss|meidän;meitä;meille;meidät||s_poss|huone|
poss|Asumme ___ talossa.|We live in our own house.|oma||poss|omassa;omamme;omassamme;oman||s_poss|talossa|
poss|Kirja on ___.|The book is in my bag.|laukku||poss|laukussani;laukkuni;laukussa;laukussasi||s_poss|on|The case ending comes before the suffix.
poss|Hän soitti ___.|He called his mother.|äiti||poss|äidilleen;äidille;äidillensä;äidilleni||s_poss|soitti|
poss|Mikä ___ nimi on?|What’s your name?|sinä||poss|sinun;sinua;sinulla;sinut||s_poss|nimi on|
nec|___ täytyy lähteä.|I have to leave.|minä||nec|Minun;Minä;Minua;Minulla||s_nec|täytyy|
nec|___ pitää levätä.|You must rest.|sinä||nec|Sinun;Sinä;Sinua;Sinulla||s_nec|pitää levätä|
nec|___ ei tarvitse tulla.|We don’t need to come.|me||nec|Meidän;Me;Meitä;Meillä||s_nec|ei tarvitse|
nec|___ on pakko tehdä se.|She has to do it.|hän||nec|Hänen;Hän;Häntä;Hänellä||s_nec|on pakko|
nec|Minun ___ mennä töihin.|I have to go to work.|täytyä||nec|täytyy;täydyn;täytyn;täytyvät||s_nec|mennä töihin|The verb stays in the 3rd person singular.
nec|___ täytyy ostaa ruokaa.|The children must buy food.|lapset||nec|Lasten;Lapset;Lapsia;Lapsilla||s_nec|täytyy|
`
});
