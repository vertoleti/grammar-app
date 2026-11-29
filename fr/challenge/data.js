/* Harder tasks for French. Format: see shared/challenge.js. Areas get fr- added (art → fr-art).
   In a fix task the first wrong option is the mistake shown in the sentence. */
window.CHALLENGE = {
  id: 'fr-chal',
  topics: {
    mix: 'Several rules in one sentence',
    rewrite: 'Rewrite: tenses, pronouns, si-clauses, reported speech',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A2 | gaps
> Hier, nous {1} au cinéma avec {2} amis et nous avons mangé {3} pizza.
~ Yesterday we went to the cinema with some friends and ate pizza.
1 | sommes allés | verbs:être | aller takes être; the participle agrees with nous. | avons allé = aux:avoir with aller ; sommes allé = agree:no agreement ; allions = tense:imparfait for one event
2 | des | art:des | Several friends, mentioned for the first time: des. | les = article:definite ; de = partitive:de without a negation ; du = article:partitive singular
3 | de la | art:de la | Some pizza (an amount): de la. | la = article:definite ; une = article:indefinite ; de = partitive:de without a negation

= mix | A2 | gaps
> Ma sœur habite {1} Lyon, mais mes parents vivent {2} Canada et mon oncle {3} États-Unis.
~ My sister lives in Lyon, but my parents live in Canada and my uncle in the United States.
1 | à | prep:à + city | A city takes à. | en = prep:en with a city ; au = prep:au with a city ; dans = prep:dans
2 | au | prep:au + masculine country | Canada is masculine: au. | en = prep:en with a masculine country ; à = prep:à with a country ; aux = prep:plural
3 | aux | prep:aux + plural country | États-Unis is plural: aux. | au = prep:singular ; en = prep:en with a plural country ; à = prep:à with a country

= mix | A2 | gaps
> Je n’ai pas {1} voiture, alors je vais au travail {2} vélo ou {3} métro.
~ I don’t have a car, so I go to work by bike or by metro.
1 | de | art:pas de | After pas: de. | une = partitive:indefinite after a negation ; la = article:definite ; d’une = partitive:d’une
2 | à | prep:à vélo | You sit on a bike: à vélo. | en = prep:en vélo ; par = prep:par ; avec = prep:avec
3 | en | prep:en métro | You get into the metro: en métro. | à = prep:à métro ; par = prep:par ; dans = prep:dans

= mix | B1 | gaps
> Quand {1} petit, je {2} chez ma grand-mère tous les étés, mais un jour, elle {3} à Paris.
~ When I was little, I went to my grandmother’s every summer, but one day she moved to Paris.
1 | j’étais | verbs:imparfait | Age and description in the past: imparfait. | j’ai été = tense:passé composé for a description ; je serais = cond:conditional ; je suis = tense:present
2 | allais | verbs:imparfait | tous les étés: a habit, imparfait. | suis allé = tense:passé composé for a habit ; irais = cond:conditional ; vais = tense:present
3 | a déménagé | verbs:passé composé | un jour: one event, passé composé. | déménageait = tense:imparfait for one event ; est déménagée = aux:être with déménager ; avait déménagé = tense:plus-que-parfait

= mix | B1 | gaps
> Je pense qu’il {1} raison, mais il faut que nous {2} avant de {3}.
~ I think he’s right, but we need to talk before deciding.
1 | a | subj:indicative after penser | je pense que (affirmative): indicative. | ait = mood:subjunctive after je pense que ; aura = tense:future ; avoir = mood:infinitive
2 | parlions | subj:il faut que | il faut que + subjunctive. | parlons = mood:indicative after il faut que ; parler = mood:infinitive ; parlerions = cond:conditional
3 | décider | conn:avant de + infinitive | avant de + infinitive. | décidions = mood:subjunctive after avant de ; décidé = participle:participle ; décide = form:present

= mix | B1 | gaps
> La lettre ? Je {1} ai envoyée hier, et Paul {2} a répondu ce matin.
~ The letter? I sent it yesterday, and Paul replied to it this morning.
1 | l’ | pron:la → l’ | la lettre is a direct object: la, which becomes l’ before ai. | lui = pronoun:indirect for a thing ; y = pronoun:y for a direct object ; en = pronoun:en
2 | y | pron:répondre à + thing | répondre à + a thing: y. | lui = pronoun:lui for a thing ; l’ = pronoun:direct object ; en = pronoun:en for à

= mix | B1 | gaps
> Si j’{1} plus de temps, j’{2} le chinois, {3} c’est une langue difficile.
~ If I had more time, I’d learn Chinese, although it’s a difficult language.
1 | avais | subj:si + imparfait | An unreal condition: si + imparfait. | aurais = cond:conditional after si ; ai = cond:present for unreal ; avais eu = tense:plus-que-parfait
2 | apprendrais | subj:conditionnel | The result of si + imparfait: conditional. | apprendrai = cond:future ; apprenais = tense:imparfait in the result ; aurais appris = cond:past conditional
3 | même si | conn:même si + indicative | c’est (indicative) after a comma: même si fits. | bien que = mood:bien que needs the subjunctive ; malgré = prep:malgré + noun ; donc = form:consequence

= mix | B1 | gaps
> C’est le film {1} je t’ai parlé et {2} a gagné la Palme d’or.
~ It’s the film I told you about, which won the Palme d’Or.
1 | dont | pron:dont (parler de) | parler de: dont. | que = pronoun:que with parler de ; qui = pronoun:subject ; où = pronoun:place
2 | qui | pron:qui (subject) | The film is the subject of a gagné: qui. | que = pronoun:object for a subject ; dont = pronoun:dont ; lequel = pronoun:lequel

= mix | B1 | gaps
> Elle est très {1} : elle a une {2} maison et deux {3} chiens.
~ She’s very happy: she has a beautiful house and two old dogs.
1 | heureuse | adj:-eux → -euse | Feminine of heureux: heureuse. | heureux = agree:masculine ; heureuxe = form:-euxe ; heureuses = agree:plural
2 | belle | adj:belle | maison is feminine: belle, before the noun. | bel = gender:bel for a feminine noun ; beau = gender:masculine ; maison belle = order:after the noun
3 | vieux | adj:vieux (m pl) | chiens, masculine plural: vieux. | vieils = form:vieils ; vieilles = gender:feminine ; vieil = agree:singular

= mix | B2 | gaps
> Bien qu’il {1} beaucoup, il n’a {2} réussi, {3} je ne m’étonne pas.
~ Although he worked a lot, he didn’t succeed, which doesn’t surprise me.
1 | ait travaillé | adv:subjonctif passé | bien que + subjunctive; the work came before: subjonctif passé. | a travaillé = mood:indicative after bien que ; travaille = tense:present ; avait travaillé = mood:plus-que-parfait
2 | pas | conn:ne … pas around avoir | pas goes between n’ and the participle: n’a pas réussi. | rien = neg:rien changes the meaning ; personne = neg:personne after the participle ; plus = neg:plus = no longer
3 | ce dont | pron:s’étonner de → ce dont | s’étonner de + a whole idea: ce dont. | ce que = pronoun:ce que with de ; dont = pronoun:dont without ce ; ce qui = pronoun:subject

= mix | B2 | gaps
> Il m’a dit qu’il {1} le lendemain et qu’il {2} déjà {3} les billets.
~ He told me he would come the next day and that he had already bought the tickets.
1 | viendrait | adv:futur → conditionnel | Reported in the past: the future becomes the conditional. | viendra = tense:future not shifted ; venait = tense:imparfait ; serait venu = cond:past conditional
2 | avait | adv:passé composé → plus-que-parfait | The earlier past: plus-que-parfait (avait + participle). | a = tense:passé composé not shifted ; aurait = cond:conditional ; était = aux:être with acheter
3 | acheté | verbs:participle | The participle stays acheté: les billets come after the verb. | achetés = agree:object after the verb ; achetait = form:imparfait ; acheter = form:infinitive

= mix | A2 | gaps
> {1} heure est-il ? Je dois être {2} la gare {3} dix minutes.
~ What time is it? I have to be at the station in ten minutes.
1 | Quelle | conn:quel + heure | heure is feminine: quelle. | Quel = gender:masculine ; Qu’est-ce que = form:qu’est-ce que ; Laquelle = pronoun:lequel
2 | à | prep:à + la gare | A place: à la gare. | au = article:au with la ; chez = prep:chez + a place ; en = prep:en
3 | dans | time:dans (from now) | From now: dans. | en = prep:en for time taken ; depuis = tense:depuis ; il y a = tense:ago

= rewrite | A2 | transform | Put the sentence in the passé composé.
< Marie va au marché avec ses amies.
> Marie {1} au marché avec ses amies.
~ Marie went to the market with her friends.
1 | est allée | verbs:être + agreement | aller takes être; the participle agrees with Marie. | a allé = aux:avoir with aller ; est allé = agree:masculine ; allait = tense:imparfait

= rewrite | B1 | transform | Replace “le livre” and “à Paul” with pronouns.
< Je donne le livre à Paul.
> Je {1} donne.
~ I give it to him.
1 | le lui | pron:le lui | le livre = le, à Paul = lui; le comes first. | lui le = order:wrong order ; le leur = pronoun:plural ; la lui = gender:feminine

= rewrite | B1 | transform | Replace “des pommes” with a pronoun.
< J’ai acheté trois pommes.
> {1} ai acheté trois.
~ I bought three (of them).
1 | J’en | pron:en + number | A quantity: en, and the number stays. | Je les = pronoun:les with a number ; J’y = pronoun:y ; Je lui = pronoun:indirect

= rewrite | B1 | transform | Make it an unreal condition.
< Si j’ai le temps, je viendrai.
> Si j’{1} le temps, je {2}.
~ If I had time, I would come.
1 | avais | subj:si + imparfait | Unreal now: si + imparfait. | aurais = cond:conditional after si ; ai = cond:still real ; aie = mood:subjunctive
2 | viendrais | subj:conditionnel | The result: conditional present. | viendrai = cond:future ; venais = tense:imparfait ; serais venu = cond:past conditional

= rewrite | B1 | transform | Start with “Il faut que …”.
< Tu fais tes devoirs.
> Il faut que tu {1} tes devoirs.
~ You have to do your homework.
1 | fasses | subj:subjonctif de faire | il faut que + subjunctive; faire → fasse. | fais = mood:indicative after il faut que ; faire = mood:infinitive ; ferais = cond:conditional

= rewrite | B2 | transform | Put the sentence into reported speech.
< Paul : « Je suis fatigué et je partirai demain. »
> Paul a dit qu’il {1} fatigué et qu’il {2} le lendemain.
~ Paul said he was tired and would leave the next day.
1 | était | adv:présent → imparfait | Present becomes imparfait. | est = tense:not shifted ; serait = cond:conditional ; avait été = tense:plus-que-parfait
2 | partirait | adv:futur → conditionnel | Future becomes conditional. | partira = tense:not shifted ; partait = tense:imparfait ; serait parti = cond:past conditional

= rewrite | B2 | transform | Make it passive.
< Les Romains ont construit ce pont.
> Ce pont {1} par les Romains.
~ This bridge was built by the Romans.
1 | a été construit | subj:passif passé composé | The passé composé passive: a été + participle. | est construit = tense:present passive ; a construit = form:active ; était construit = tense:imparfait passive

= rewrite | B2 | transform | Use a gérondif.
< Il écoute la radio pendant qu’il cuisine.
> Il écoute la radio {1}.
~ He listens to the radio while cooking.
1 | en cuisinant | adv:gérondif | Same subject, same time: en + -ant. | cuisinant = form:participle without en ; en cuisiné = participle:past participle ; en cuisinier = form:noun

= rewrite | B2 | transform | Make it an unreal condition in the past.
< S’il pleut, nous restons à la maison.
> S’il {1}, nous {2} à la maison.
~ If it had rained, we would have stayed at home.
1 | avait plu | subj:si + plus-que-parfait | Unreal past: si + plus-que-parfait. | aurait plu = cond:conditional after si ; pleuvait = tense:imparfait ; a plu = tense:passé composé
2 | serions restés | subj:conditionnel passé | The result: conditionnel passé; rester takes être. | aurions resté = aux:avoir with rester ; resterions = cond:present conditional ; étions restés = tense:plus-que-parfait

= rewrite | B1 | transform | Join the two sentences with a relative pronoun.
< J’habite dans une ville. Cette ville est très calme.
> La ville {1} j’habite est très calme.
~ The town where I live is very quiet.
1 | où | pron:où (place) | A place: où. | que = pronoun:que for a place ; dont = pronoun:dont ; qui = pronoun:subject

= fix | A1 | fix
> J’habite {1} France depuis deux ans.
~ I’ve lived in France for two years.
1 | en | prep:en + feminine country | France is feminine: en France. | à = prep:à with a country ; au = prep:au with a feminine country ; dans la = prep:dans

= fix | A1 | fix
> J’aime beaucoup {1} chocolat.
~ I really like chocolate.
1 | le | art:le after aimer | aimer + a thing in general: le. | du = article:partitive after aimer ; de = partitive:de without a negation ; un = article:indefinite

= fix | A2 | fix
> Je n’ai pas {1} frères.
~ I don’t have any brothers.
1 | de | art:pas de | After pas: de. | des = partitive:des after a negation ; les = article:definite ; aucuns = form:aucuns

= fix | A2 | fix
> Hier, ma mère {1} à la maison.
~ Yesterday my mother stayed at home.
1 | est restée | verbs:être + agreement | rester takes être; the participle agrees with ma mère. | a resté = aux:avoir with rester ; est resté = agree:no agreement ; restait = tense:imparfait for one event

= fix | A2 | fix
> C’est un {1} hôtel.
~ It’s a beautiful hotel.
1 | bel | adj:bel before a vowel | Masculine before a vowel or silent h: bel. | beau = form:beau before a vowel ; belle = gender:feminine ; beaux = agree:plural

= fix | A2 | fix
> {1} amie habite à Nice.
~ My friend lives in Nice.
1 | Mon | adj:mon + vowel | Before a feminine noun starting with a vowel: mon. | Ma = form:ma before a vowel ; M’ = form:elision ; Mes = agree:plural

= fix | B1 | fix
> Ce gâteau est {1} que l’autre.
~ This cake is better than the other one.
1 | meilleur | adj:meilleur | bon → meilleur, never plus bon. | plus bon = form:plus bon ; mieux = form:mieux with a noun ; plus meilleur = form:double comparative

= fix | B1 | fix
> Je pense {1} mes vacances.
~ I’m thinking about my holidays.
1 | à | prep:penser à | penser à. | de = prep:penser de ; sur = prep:sur ; pour = prep:pour

= fix | B1 | fix
> C’est le livre {1} j’ai besoin.
~ It’s the book I need.
1 | dont | pron:dont (avoir besoin de) | avoir besoin de: dont. | que = pronoun:que with a verb + de ; qui = pronoun:subject ; où = pronoun:place

= fix | B1 | fix
> Si {1} riche, j’achèterais un bateau.
~ If I were rich, I’d buy a boat.
1 | j’étais | subj:si + imparfait | si + imparfait, never the conditional. | je serais = cond:conditional after si ; je suis = cond:present for unreal ; je sois = mood:subjunctive

= fix | B1 | fix
> Il faut que tu {1} plus patient.
~ You have to be more patient.
1 | sois | subj:subjonctif d’être | il faut que + subjunctive: sois. | es = mood:indicative after il faut que ; seras = tense:future ; être = mood:infinitive

= fix | B1 | fix
> Ta sœur ? Je {1} hier au marché.
~ Your sister? I saw her yesterday at the market.
1 | l’ai vue | pron:l’ai vue | la → l’ before avoir, and the participle agrees with la before the verb. | lui ai vu = pronoun:indirect for voir ; l’ai vu = agree:no agreement with l’ ; la ai vue = form:no elision

= fix | B2 | fix
> Bien qu’il {1} malade, il est allé travailler.
~ Although he was ill, he went to work.
1 | soit | subj:bien que + subjonctif | bien que + subjunctive. | était = mood:indicative after bien que ; serait = cond:conditional ; est = mood:indicative

= fix | B2 | fix
> Quand je {1} à Paris, je t’appellerai.
~ When I get to Paris, I’ll call you.
1 | serai arrivé / arriverai | adv:futur antérieur | After quand, the earlier future action: futur antérieur (or the future: arriverai). | suis arrivé = tense:present perfect after quand ; arrive = tense:present after quand ; serais arrivé = cond:conditional
`
};
