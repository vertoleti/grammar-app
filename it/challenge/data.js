/* Harder tasks for Italian. Format: see shared/challenge.js. Areas get it- added (art → it-art). */
window.CHALLENGE = {
  id: 'it-chal',
  topics: {
    mix: 'Several rules in one sentence',
    rewrite: 'Rewrite: tenses, pronouns, if-clauses',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A2 | gaps
> Ieri {1} al mare con {2} amici e abbiamo mangiato {3} pesce buonissimo.
~ Yesterday we went to the seaside with some friends and ate some delicious fish.
1 | siamo andati | pass:essere | Going somewhere: essere, and the participle agrees with noi. | abbiamo andato = aux:avere with andare ; siamo andato = agree:no agreement ; andavamo = tense:imperfetto for one event
2 | degli | prep:di + gli | amici starts with a vowel: gli, so di + gli = degli. | dei = article:dei before a vowel ; delle = gender:feminine ; di = prep:no article
3 | un | art:un | pesce is masculine: un, never un’. | un’ = article:un’ for a masculine noun ; uno = article:uno before p ; una = gender:feminine

= mix | A2 | gaps
> {1} madre di Giulia abita {2} Firenze, ma {3} genitori di Marco vivono {4} Svizzera.
~ Giulia’s mother lives in Florence, but Marco’s parents live in Switzerland.
1 | La | art:la | madre is feminine: la. Here there is no possessive, so the article is needed. | Il = gender:masculine ; Lo = article:lo ; – = possessive:no article without a possessive
2 | a | prep:a + city | A city takes a. | in = prep:in with a city ; da = prep:da ; di = prep:di
3 | i | art:i | genitore → genitori, masculine plural of il: i. | gli = article:gli before g ; le = gender:feminine ; il = article:singular
4 | in | prep:in + country | A country takes in. | a = prep:a with a country ; nella = prep:article with a country ; da = prep:da

= mix | B1 | gaps
> Quando {1} piccola, mia nonna {2} sempre una torta la domenica, ma ieri l’{3} io!
~ When I was little, my grandmother always made a cake on Sundays, but yesterday I made it!
1 | ero | imp:description | Age and description in the past: imperfetto. | sono stata = tense:passato prossimo for a description ; fui = tense:passato remoto ; sarò = tense:future
2 | faceva | imp:habit | sempre … la domenica: a habit, imperfetto. | ha fatto = tense:passato prossimo for a habit ; fece = tense:passato remoto ; fa = tense:present
3 | ho fatta | pass:agreement with l’ | l’ (la torta) before avere: the participle agrees. | ho fatto = agree:no agreement with l’ ; sono fatta = aux:essere with fare ; facevo = tense:imperfetto for one event

= mix | B1 | gaps
> Penso che Marco {1} ragione, ma non so se {2} domani.
~ I think Marco is right, but I don’t know whether he’ll come tomorrow.
1 | abbia | cong:penso che | penso che + congiuntivo. | ha = mood:indicative after penso che ; avrebbe = cond:conditional ; avere = mood:infinitive
2 | verrà | fut:future | A future event after non so se: future (the indicative). | venga = mood:congiuntivo after se ; verrebbe = cond:conditional ; venisse = mood:congiuntivo imperfetto

= mix | B1 | gaps
> Hai dato il regalo a Luca? Sì, {1} ho dato ieri, e {2} è piaciuto molto.
~ Did you give the present to Luca? Yes, I gave it to him yesterday, and he liked it a lot.
1 | gliel’ | pron:glielo | gli + lo = glielo, before ho: gliel’. | gli l’ = pronoun:not joined ; l’ = pronoun:missing gli ; lo gli = order:wrong order
2 | gli | pron:gli | piacere takes an indirect object: a Luca = gli. | lo = pronoun:direct with piacere ; le = pronoun:feminine ; si = pronoun:reflexive

= mix | A2 | gaps
> Domani {1} alle sette perché il treno parte {2} otto.
~ Tomorrow I’ll get up at seven because the train leaves at eight.
1 | mi alzerò / mi alzo | fut:reflexive future | A reflexive verb keeps mi: mi alzerò (or the present mi alzo). | alzerò = form:missing mi ; mi alzerei = cond:conditional ; mi sono alzato = tense:passato prossimo
2 | alle | prep:alle | Clock time: a + le = alle. | a = prep:no article ; nelle = prep:in ; dalle = prep:da

= mix | B2 | gaps
> Se {1} saputo che eri a Roma, ti {2} chiamato.
~ If I had known you were in Rome, I would have called you.
1 | avessi | cong:se + trapassato | Unreal past: se + congiuntivo trapassato. | avrei = cond:conditional after se ; avevo = mood:indicative ; abbia = mood:congiuntivo presente
2 | avrei | cong:condizionale passato | The result of an unreal past: condizionale passato. | avessi = mood:congiuntivo in the result ; avrò = cond:future ; ho = tense:passato prossimo

= mix | B1 | gaps
> Non ho comprato le mele perché {1} avevo già comprate e ne {2} ancora molte.
~ I didn’t buy the apples because I had already bought some and I still have lots.
1 | le | pron:le | le mele: direct object, feminine plural: le. | li = pronoun:masculine ; ne = pronoun:ne without a quantity ; gli = pronoun:indirect
2 | ho | pres:avere | ne + avere in the present: ne ho. | sono = aux:essere ; ho avute = tense:passato prossimo ; avevo = tense:imperfetto

= mix | A2 | gaps
> Questa è {1} città più {2} che io conosca: ci sono dei {3} musei.
~ This is the most beautiful city I know: there are some beautiful museums.
1 | la | agg:il più | The superlative needs the article: la città più bella. | una = article:indefinite in a superlative ; – = article:missing ; il = gender:masculine
2 | bella | agg:agreement | città is feminine singular: bella. | bello = agree:masculine ; belle = agree:plural ; bellissima = compare:-issimo with più
3 | bei | agg:bei | i musei → bei musei. | begli = article:begli before m ; belli = form:belli before a noun ; bel = agree:singular

= rewrite | B1 | transform | Put the sentence in the passato prossimo.
< Maria va al cinema con le amiche.
> Maria {1} al cinema con le amiche.
~ Maria went to the cinema with her friends.
1 | è andata | pass:essere + agreement | andare takes essere; the participle agrees with Maria. | ha andato = aux:avere with andare ; è andato = agree:masculine ; andava = tense:imperfetto

= rewrite | B1 | transform | Replace “il libro” and “a Marco” with pronouns.
< Do il libro a Marco.
> {1} do.
~ I give it to him.
1 | Glielo | pron:glielo | a Marco = gli, il libro = lo: glielo. | Gli lo = pronoun:not joined ; Lo gli = order:wrong order ; Gliela = gender:feminine

= rewrite | B1 | transform | Replace “giornali” with a pronoun.
< Ho comprato tre giornali.
> {1} ho {2} tre.
~ I bought three (of them).
1 | Ne | pron:ne | A quantity: ne. | Li = pronoun:li with a number ; Ci = pronoun:ci ; Gli = pronoun:indirect
2 | comprati | pass:agreement with ne | With ne the participle agrees with what ne stands for: giornali → comprati. | comprato = agree:no agreement with ne ; comprate = gender:feminine ; comprata = agree:singular

= rewrite | B2 | transform | Make it an unreal condition.
< Se ho tempo, vengo.
> Se {1} tempo, {2}.
~ If I had time, I’d come.
1 | avessi | cong:congiuntivo imperfetto | Unreal now: se + congiuntivo imperfetto. | avrei = cond:conditional after se ; avevo = mood:indicative ; abbia = mood:congiuntivo presente
2 | verrei | cong:condizionale | The result: condizionale presente. | venissi = mood:congiuntivo in the result ; verrò = cond:future ; sarei venuto = cond:past conditional

= rewrite | B1 | transform | Start with “Penso che …”.
< Luca è stanco.
> Penso che Luca {1} stanco.
~ I think Luca is tired.
1 | sia | cong:sia | penso che + congiuntivo: sia. | è = mood:indicative after penso che ; fosse = mood:congiuntivo imperfetto ; sarebbe = cond:conditional

= rewrite | B2 | transform | Report it: “Ha detto che …”.
< Marco: «Verrò domani.»
> Marco ha detto che {1} il giorno dopo.
~ Marco said he would come the next day.
1 | sarebbe venuto | fut:future in the past | A future seen from the past: condizionale passato. | verrebbe = cond:simple conditional ; verrà = cond:future ; venisse = mood:congiuntivo

= rewrite | B1 | transform | Put the sentence in the past: habit or one event?
< Ogni estate andiamo in Sardegna.
> Ogni estate {1} in Sardegna.
~ Every summer we used to go to Sardinia.
1 | andavamo | imp:habit | A repeated habit: imperfetto. | siamo andati = tense:passato prossimo for a habit ; andammo = tense:passato remoto ; eravamo andati = tense:trapassato

= fix | A1 | fix
> Ho visto {1} zaino di Marco in cucina.
~ I saw Marco’s backpack in the kitchen.
1 | lo | art:lo | z- takes lo: lo zaino. | il = article:il before z ; l’ = article:l’ before a consonant ; la = gender:feminine

= fix | A1 | fix
> Ho {1} amico in Germania.
~ I have a friend in Germany.
1 | un | art:un | amico is masculine: un, without an apostrophe. | un’ = article:un’ for a masculine noun ; uno = article:uno before a vowel ; una = gender:feminine

= fix | A2 | fix
> Ieri Giulia {1} a casa tutto il giorno.
~ Yesterday Giulia stayed at home all day.
1 | è rimasta | pass:essere | rimanere takes essere; the participle agrees with Giulia. | ha rimasto = aux:avere with rimanere ; è rimasto = agree:masculine ; ha rimasta = aux:avere with rimanere

= fix | A2 | fix
> {1} madre è medico.
~ My mother is a doctor.
1 | Mia | agg:no article | Singular family word + possessive: no article. | La mia = possessive:article with a singular family word ; Il mio = gender:masculine ; Mio = agree:masculine

= fix | A2 | fix
> Studio italiano {1} due anni.
~ I’ve been studying Italian for two years.
1 | da | prep:da + present | Still going on: present + da. | per = prep:per for something still going on ; fa = prep:fa ; tra = prep:tra

= fix | B1 | fix
> Penso che domani {1} bel tempo.
~ I think the weather will be nice tomorrow.
1 | faccia / farà | cong:penso che | After penso che: congiuntivo (or, for the future, farà). | fa = mood:present indicative after penso che ; farebbe = cond:conditional ; fare = mood:infinitive

= fix | B1 | fix
> Aspetto i miei amici: {1} aspetto da un’ora.
~ I’m waiting for my friends: I’ve been waiting for them for an hour.
1 | li | pron:li | aspettare takes a direct object: li. | gli = pronoun:indirect with aspettare ; le = gender:feminine ; ne = pronoun:ne

= fix | B1 | fix
> Mentre {1} la doccia, è suonato il telefono.
~ While I was having a shower, the phone rang.
1 | facevo | imp:mentre | The background action after mentre: imperfetto. | ho fatto = tense:passato prossimo for the background ; avevo fatto = tense:trapassato ; farei = cond:conditional

= fix | B2 | fix
> Se {1} più tempo, verrei con te.
~ If I had more time, I’d come with you.
1 | avessi | cong:se + congiuntivo imperfetto | Never se + condizionale: se avessi. | avrei = cond:conditional after se ; ho = mood:indicative ; abbia = mood:congiuntivo presente

= fix | B1 | fix
> Roma è più grande {1} Milano.
~ Rome is bigger than Milan.
1 | di | agg:più … di | Two places compared on one quality: di. | che = compare:che with two nouns ; come = compare:come ; del = prep:article with a city
`
};
