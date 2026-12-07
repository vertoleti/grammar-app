/* Plus de grammaire · More grammar for the course: avoir and être expressions, c’est or il est, the imperative, venir de and
   être en train de, tout, chaque and aucun, the past conditional, c’est … qui / que, and formal connectors (C1).
   Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'fr-plus', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    avoir: 'Avoir ou être · j’ai faim, je suis fatigué',
    recent: 'Je viens de, je suis en train de, je vais · just, right now, about to',
    cest: 'C’est ou il est · c’est un ami, il est médecin',
    imper: 'Impératif · viens, venons, venez',
    tout: 'Tout, toute, tous, toutes · all, every',
    indef: 'Chaque, aucun, plusieurs, certains · each, none, several',
    condp: 'Conditionnel passé · si j’avais su, je serais venu',
    relief: 'Mise en relief · c’est lui qui, c’est ça que',
    c1conn: 'Connecteurs soutenus · quoique, pour peu que, si bien que'
  },
  levels: { avoir: 'A1', recent: 'A2', cest: 'A2', imper: 'A2', tout: 'B1', indef: 'B1', condp: 'B2', relief: 'B2', c1conn: 'C1' },
  opts: {
    av: { name: 'avoir · have', use: 'feelings of the body and age use avoir: avoir faim, soif, froid, chaud, peur, sommeil, raison, tort, besoin de, 20 ans' },
    et: { name: 'être · be', use: 'adjectives that describe you use être: être fatigué, malade, content, en retard, d’accord' },
    fa: { name: 'faire · do, make', use: 'weather and activities use faire: il fait beau, il fait froid, faire du sport, faire la cuisine' },
    recent: { name: 'venir de · have just', use: 'venir de + infinitive: something that has just happened (je viens de manger = I’ve just eaten)' },
    encours: { name: 'être en train de · be in the middle of', use: 'être en train de + infinitive: happening right now (je suis en train de manger)' },
    proche: { name: 'aller · be going to', use: 'aller + infinitive: about to happen, or planned (je vais manger)' },
    cest: { name: 'c’est · it is, he is, she is', use: 'before a noun with an article or a possessive (c’est un ami, c’est mon frère), a name, a stressed pronoun (c’est moi), or to comment on a whole idea (c’est facile)' },
    ilest: { name: 'il est, elle est · he is, she is, it is', use: 'before an adjective about a person or thing already named (il est grand), and before a job, nationality or religion without an article (elle est médecin)' },
    tu: { name: 'tu · one person you know', use: 'the tu form without tu; -er verbs lose their -s: mange, va (but vas-y)' },
    nous: { name: 'nous · let’s', use: 'the nous form without nous: mangeons, allons' },
    vous: { name: 'vous · several people, or polite', use: 'the vous form without vous: mangez, allez. Irregular: soyez, ayez, sachez' },
    ms: { name: 'masculin singulier · masc. sing.', use: 'tout: tout le monde, tout le temps' },
    fs: { name: 'féminin singulier · fem. sing.', use: 'toute: toute la journée' },
    mp: { name: 'masculin pluriel · masc. plur.', use: 'tous: tous les jours (the s is silent before a noun, said as a pronoun: ils viennent tous)' },
    fp: { name: 'féminin pluriel · fem. plur.', use: 'toutes: toutes les semaines' },
    chaque: { name: 'chaque · each, every', use: 'with one singular noun: chaque jour, chaque élève' },
    aucun: { name: 'aucun, aucune · not a single', use: 'with ne and a singular noun: je n’ai aucune idée' },
    plusieurs: { name: 'plusieurs · several', use: 'plural, the same for masculine and feminine: plusieurs fois, plusieurs amies' },
    certains: { name: 'certains, certaines · some, certain', use: 'plural, agrees in gender: certains jours, certaines personnes' },
    condp: { name: 'conditionnel passé · would have', use: 'avoir or être in the conditional + participle: j’aurais su, elle serait venue; the result in a past si-clause, or a regret' },
    cond: { name: 'conditionnel présent · would', use: 'the result of an imagined present or future: je viendrais' },
    pqp: { name: 'plus-que-parfait · had done', use: 'after si for an unreal past: si j’avais su' },
    qui: { name: 'c’est … qui', use: 'the highlighted word is the subject of the verb that follows: c’est Marie qui a appelé' },
    que: { name: 'c’est … que', use: 'the highlighted word is an object, a time or a place: c’est ce livre que je veux, c’est demain que je pars' },
    concess: { name: 'concession · although', use: 'quoique, bien que (+ subjunctive), encore que; or néanmoins, toutefois, cependant to start a sentence' },
    condit: { name: 'condition · provided that', use: 'pour peu que, à condition que, pourvu que (+ subjunctive); à moins que … ne (unless)' },
    conseq: { name: 'conséquence · so that, so much that', use: 'si bien que, de sorte que (+ indicative for a result), au point que' },
    cause: { name: 'cause · since, given that', use: 'dès lors que, étant donné que, vu que, du moment que (+ indicative)' }
  },
  rules: {
    avoir: ['avoir, être or faire', 'French says “have hunger”: avoir faim, soif, froid, chaud, peur, sommeil, raison, tort, envie de, besoin de, and avoir 20 ans. Adjectives use être (je suis fatigué, en retard). Weather uses faire: il fait beau, il fait chaud.', 'J’ai faim et je suis fatigué. Il fait froid.'],
    recent: ['Just done, happening, about to', 'Three everyday patterns with an infinitive: venir de (have just done), être en train de (in the middle of doing), aller (going to do). Only the first verb changes: je viens de, nous sommes en train de, ils vont.', 'Je viens d’arriver. Je suis en train de cuisiner. On va manger.'],
    cest: ['c’est or il est', 'Use c’est before a noun with an article or a possessive, a name or a stressed pronoun, and to comment on a whole idea (c’est génial). Use il est / elle est before an adjective describing someone or something already named, and before a job without an article.', 'C’est mon voisin. Il est médecin. Il est très gentil.'],
    imper: ['The imperative', 'Take the present tense of tu, nous or vous and drop the pronoun: viens, venons, venez. -er verbs (and aller) drop the -s in the tu form: parle, va. Four are irregular: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache …), vouloir (veuillez). Pronouns follow with a hyphen: donne-le-moi; in the negative they go before: ne le donne pas.', 'Viens ici ! Allons-y. Soyez prudents.'],
    tout: ['tout, toute, tous, toutes', 'Before a noun tout agrees with it: tout le temps, toute la journée, tous les jours, toutes les semaines. As a pronoun, tous is said with the s: ils sont tous là. Tout le monde (everyone) takes a singular verb.', 'Je travaille tous les jours, toute la semaine.'],
    indef: ['chaque, aucun, plusieurs, certains', 'chaque + singular (each one); aucun / aucune + ne + singular (not one); plusieurs + plural, never changes (several); certains / certaines + plural (some, not all).', 'Chaque matin, je cours. Je n’ai aucune idée.'],
    condp: ['The past conditional', 'avoir or être in the conditional + past participle: j’aurais pu, elle serait venue. In an unreal past: si + plus-que-parfait, conditionnel passé (si j’avais su, je serais venu). It also expresses regret (j’aurais dû) and unconfirmed news (le suspect aurait fui).', 'Si tu m’avais appelé, je serais venu.'],
    relief: ['c’est … qui, c’est … que', 'To stress one part of a sentence, put it between c’est and qui or que. Use qui when it is the subject of the next verb (c’est moi qui paie: the verb agrees with moi); use que for anything else: an object, a time, a place (c’est demain que je pars).', 'C’est Marie qui a appelé. C’est à Lyon que je l’ai rencontrée.'],
    c1conn: ['Formal connectors', 'Written French links ideas with formal connectors, each with its own mood. Concession: quoique, bien que + subjunctive. Condition: pour peu que, à condition que, pourvu que + subjunctive. Consequence: si bien que, de sorte que + indicative. Cause: dès lors que, étant donné que, vu que + indicative.', 'Quoiqu’il soit tard, nous continuons. Il a plu, si bien que le match a été annulé.']
  },
  data: `
avoir|J’___ très faim, on mange ?|I’m very hungry, shall we eat?|faim|av;et;fa|av|ai;suis;fais||avoir|faim|Hunger is something you “have”: avoir faim.
avoir|Elle ___ fatiguée ce soir.|She’s tired this evening.|fatiguée|av;et;fa|et|a;est;fait||avoir|fatiguée|fatigué is an adjective: être.
avoir|Il ___ froid aujourd’hui, prends un manteau.|It’s cold today, take a coat.|froid|av;et;fa|fa|a;est;fait||avoir|Il … froid|The weather: il fait froid. (A person who feels cold: j’ai froid.)
avoir|Mon fils ___ dix ans.|My son is ten.|dix ans|av;et;fa|av|a;est;fait||avoir|dix ans|Age uses avoir.
avoir|Tu ___ raison, c’est trop cher.|You’re right, it’s too expensive.|raison|av;et;fa|av|as;es;fais||avoir|raison|“To be right” is avoir raison.
avoir|Nous ___ en retard, désolés !|We’re late, sorry!|en retard|av;et;fa|et|avons;sommes;faisons||avoir|en retard|
avoir|J’___ soif, il y a de l’eau ?|I’m thirsty, is there any water?|soif|av;et;fa|av|ai;suis;fais||avoir|soif|
avoir|Ils ___ du sport le samedi.|They do sport on Saturdays.|sport|av;et;fa|fa|ont;sont;font||avoir|du sport|
avoir|Vous ___ peur des chiens ?|Are you afraid of dogs?|peur|av;et;fa|av|avez;êtes;faites||avoir|peur|
avoir|Je ___ d’accord avec toi.|I agree with you.|d’accord|av;et;fa|et|ai;suis;fais||avoir|d’accord|
recent|Attends, je ___ manger, je te rappelle !|Wait, I’m in the middle of eating, I’ll call you back!|manger|recent;encours;proche|encours|viens de;suis en train de;vais||recent|Attends|Right now, interrupted: être en train de.
recent|Le train ___ partir, il est trop tard.|The train has just left, it’s too late.|partir|recent;encours;proche|recent|vient de;est en train de;va||recent|trop tard|It has just happened: venir de.
recent|Dépêche-toi, le film ___ commencer !|Hurry up, the film is about to start!|commencer|recent;encours;proche|proche|vient de;est en train de;va||recent|Dépêche-toi|
recent|Nous ___ arriver à la gare, on est un peu perdus.|We’ve just arrived at the station, we’re a bit lost.|arriver|recent;encours;proche|recent|venons d’;sommes en train d’;allons||recent|un peu perdus|Before a vowel: venir d’arriver.
recent|Ce soir, je ___ regarder un film.|Tonight I’m going to watch a film.|regarder|recent;encours;proche|proche|viens de;suis en train de;vais||recent|Ce soir|
recent|Ne fais pas de bruit, les enfants ___ dormir.|Don’t make any noise, the children are sleeping.|dormir|recent;encours;proche|encours|viennent de;sont en train de;vont||recent|Ne fais pas de bruit|
recent|Elle ___ avoir un bébé ! Félicitations !|She’s just had a baby! Congratulations!|avoir|recent;encours;proche|recent|vient d’;est en train d’;va||recent|Félicitations|Félicitations for something that has already happened.
cest|___ mon voisin, Paul.|This is my neighbour, Paul.||cest;ilest|cest|C’est;Il est||cest|mon voisin|A possessive and a noun: c’est.
cest|Paul ? ___ médecin.|Paul? He’s a doctor.||cest;ilest|ilest|C’est;Il est||cest|médecin|A job without an article: il est.
cest|Tu as vu sa maison ? ___ immense !|Have you seen his house? It’s huge!||cest;ilest|ilest|C’est;Elle est||cest|sa maison|An adjective about a thing just named (la maison): elle est. In speech many people say c’est immense, commenting on the whole.|A2|C’est
cest|Apprendre une langue, ___ difficile mais passionnant.|Learning a language is hard but exciting.||cest;ilest|cest|c’est;il est||cest|Apprendre une langue|A comment on a whole idea: c’est.
cest|Qui est là ? — ___ moi !|Who’s there? — It’s me!||cest;ilest|cest|C’est;Il est||cest|moi|
cest|Ma sœur ? ___ une excellente avocate.|My sister? She’s an excellent lawyer.||cest;ilest|cest|C’est;Elle est||cest|une excellente avocate|With an article (une avocate), even for a job: c’est.
cest|Ton frère ? ___ très sympa.|Your brother? He’s very nice.||cest;ilest|ilest|C’est;Il est||cest|ton frère|
cest|___ dommage que tu ne viennes pas.|It’s a pity you’re not coming.||cest;ilest|cest|C’est;Il est||cest|dommage|In speech: c’est dommage. In writing you will also see il est dommage que.|A2|Il est
imper|Marc, ___ la porte, s’il te plaît.|Marc, close the door, please.|fermer|tu;nous;vous|tu|ferme;fermons;fermez||imper|s’il te plaît|One person you know (s’il te plaît): tu. -er verbs: no -s.
imper|Il est tard. ___ à la maison !|It’s late. Let’s go home!|rentrer|tu;nous;vous|nous|rentre;rentrons;rentrez||imper|Let’s|
imper|Madame, ___ ici, s’il vous plaît.|Madam, sign here, please.|signer|tu;nous;vous|vous|signe;signons;signez||imper|s’il vous plaît|Polite: vous.
imper|Les enfants, ___ sages !|Children, be good!|être|tu;nous;vous|vous|sois;soyons;soyez||imper|Les enfants|être is irregular: sois, soyons, soyez.
imper|N’___ pas peur, ce n’est rien.|Don’t be afraid, it’s nothing.|avoir|tu;nous;vous|tu|aie;ayons;ayez||imper|ce n’est rien|avoir: aie, ayons, ayez. Negative: n’aie pas peur.
imper|Tu as faim ? ___ un sandwich.|Are you hungry? Have a sandwich.|prendre|tu;nous;vous|tu|Prends;Prenons;Prenez||imper|Tu|-re verbs keep the -s: prends.
imper|___-moi ton adresse, je t’écris.|Give me your address, I’ll write to you.|donner|tu;nous;vous|tu|Donne;Donnons;Donnez||imper|ton adresse|ton: tu. The pronoun follows with a hyphen: donne-moi.
imper|___ calmement, s’il vous plaît.|Please speak calmly.|parler|tu;nous;vous|vous|Parle;Parlons;Parlez||imper|s’il vous plaît|
imper|Tu veux aller au cinéma ? Oui, ___-y !|Do you want to go to the cinema? Yes, let’s go!|aller|tu;nous;vous|nous|va;allons;allez||imper|Let’s|
tout|Je travaille ___ les jours.|I work every day.||ms;fs;mp;fp|mp|tout;toute;tous;toutes||tout|les jours|jours is masculine plural: tous.
tout|Il a plu ___ la journée.|It rained all day.||ms;fs;mp;fp|fs|tout;toute;tous;toutes||tout|la journée|
tout|___ le monde est là ?|Is everyone here?||ms;fs;mp;fp|ms|Tout;Toute;Tous;Toutes||tout|le monde|Tout le monde takes a singular verb.
tout|J’ai lu ___ ses lettres.|I read all her letters.||ms;fs;mp;fp|fp|tout;toute;tous;toutes||tout|ses lettres|lettre is feminine.
tout|Mes amis ? Ils sont ___ venus.|My friends? They all came.||ms;fs;mp;fp|mp|tout;toute;tous;toutes||tout|Ils|As a pronoun the s of tous is pronounced.
tout|Elle a mangé ___ le gâteau !|She ate the whole cake!||ms;fs;mp;fp|ms|tout;toute;tous;toutes||tout|le gâteau|
tout|On se voit ___ les semaines.|We see each other every week.||ms;fs;mp;fp|fp|tout;toute;tous;toutes||tout|les semaines|
tout|J’ai passé ___ l’été à Marseille.|I spent the whole summer in Marseille.||ms;fs;mp;fp|ms|tout;toute;tous;toutes||tout|l’été|été is masculine.
indef|___ matin, je bois un café.|Every morning I drink a coffee.||chaque;aucun;plusieurs;certains|chaque|Chaque;Aucun;Plusieurs;Certains||indef|matin|One singular noun: chaque.
indef|Je n’ai ___ idée.|I have no idea.||chaque;aucun;plusieurs;certains|aucun|chaque;aucune;plusieurs;certaines||indef|n’ai|ne … aucun(e) + singular; idée is feminine: aucune.
indef|Je l’ai appelé ___ fois.|I called him several times.||chaque;aucun;plusieurs;certains|plusieurs|chaque;aucune;plusieurs;certaines||indef|fois|
indef|___ personnes pensent que c’est trop cher.|Some people think it’s too expensive.||chaque;aucun;plusieurs;certains|certains|Chaque;Aucune;Plusieurs;Certaines||indef|personnes|Some, not all: certaines (personne is feminine).
indef|___ élève a reçu un livre.|Each pupil received a book.||chaque;aucun;plusieurs;certains|chaque|Chaque;Aucun;Plusieurs;Certains||indef|élève|
indef|Il n’y a ___ problème.|There’s no problem at all.||chaque;aucun;plusieurs;certains|aucun|chaque;aucun;plusieurs;certains||indef|n’y a|
indef|___ jours, je suis trop fatigué pour sortir.|On some days I’m too tired to go out.||chaque;aucun;plusieurs;certains|certains|Chaque;Aucun;Plusieurs;Certains||indef|jours|
indef|Elle parle ___ langues.|She speaks several languages.||chaque;aucun;plusieurs;certains|plusieurs|chaque;aucune;plusieurs;certaines||indef|langues|
condp|Si j’avais su, je ___ plus tôt.|If I had known, I would have come earlier.|venir|condp;cond;pqp|condp|serais venu;viendrais;étais venu||condp|Si j’avais su|Unreal past: si + plus-que-parfait, then the conditionnel passé.
condp|Si tu m’___, je t’aurais aidé.|If you had asked me, I would have helped you.|demander|condp;cond;pqp|pqp|aurais demandé;demanderais;avais demandé||condp|Si|After si: plus-que-parfait, never the conditional.
condp|J’___ partir plus tôt, je suis en retard.|I should have left earlier, I’m late.|devoir|condp;cond;pqp|condp|aurais dû;devrais;avais dû||condp|plus tôt|A regret about the past: j’aurais dû.
condp|Selon la presse, le ministre ___ démissionné hier.|According to the press, the minister reportedly resigned yesterday.|avoir|condp;cond;pqp|condp|aurait;aurait été;avait||condp|Selon la presse|Unconfirmed news: the conditional (aurait démissionné = has reportedly resigned).
condp|Si nous avions pris le train, nous ___ moins de temps.|If we had taken the train, we would have lost less time.|perdre|condp;cond;pqp|condp|aurions perdu;perdrions;avions perdu||condp|Si nous avions pris|
condp|Sans ton aide, elle n’___ jamais réussi.|Without your help, she would never have succeeded.|avoir|condp;cond;pqp|condp|aurait;aurait eu;avait||condp|Sans ton aide|sans + noun works like a si-clause: elle n’aurait jamais réussi.
condp|Si j’avais le temps, je ___ plus souvent.|If I had the time, I would read more often.|lire|condp;cond;pqp|cond|aurais lu;lirais;avais lu||condp|Si j’avais|si + imparfait (present or future): conditionnel présent.
condp|À ta place, je ne ___ rien dit.|In your place, I wouldn’t have said anything.|dire|condp;cond;pqp|condp|aurais;dirais;avais||condp|À ta place|
relief|C’est Marie ___ a appelé ce matin.|It was Marie who called this morning.||qui;que|qui|qui;que||relief|a appelé|Marie is the subject of a appelé: qui.
relief|C’est ce livre ___ je cherchais !|That’s the book I was looking for!||qui;que|que|qui;que||relief|je cherchais|je is the subject; ce livre is the object: que.
relief|C’est moi ___ paie ce soir.|I’m the one paying tonight.||qui;que|qui|qui;que||relief|paie|After c’est moi qui, the verb agrees with moi: c’est moi qui paie, c’est toi qui paies.
relief|C’est à Lyon ___ je l’ai rencontrée.|It was in Lyon that I met her.||qui;que|que|qui;que||relief|à Lyon|A place: que.
relief|C’est demain ___ nous partons.|It’s tomorrow that we leave.||qui;que|que|qui;que||relief|demain|
relief|Ce sont les enfants ___ ont fait ce dessin.|It was the children who made this drawing.||qui;que|qui|qui;que||relief|ont fait|
relief|C’est pour toi ___ je fais ça.|I’m doing this for you.||qui;que|que|qui;que||relief|pour toi|
c1conn|___ il soit très tard, nous poursuivons la réunion.|Although it is very late, we are continuing the meeting.||concess;condit;conseq;cause|concess|Quoiqu’;Pour peu qu’;Si bien qu’;Dès lors qu’||c1conn|soit|A subjunctive and a contrast: quoique.
c1conn|Il a plu toute la nuit, ___ le match a été annulé.|It rained all night, so the match was cancelled.||concess;condit;conseq;cause|conseq|quoique;pour peu que;si bien que;dès lors que||c1conn|a été annulé|A result, with the indicative: si bien que.
c1conn|___ on fasse un effort, la situation peut s’améliorer.|Provided we make an effort, the situation can improve.||concess;condit;conseq;cause|condit|Quoiqu’;Pour peu qu’;Si bien qu’;Dès lors qu’||c1conn|fasse|A condition with the subjunctive: pour peu que.
c1conn|___ le contrat est signé, il engage les deux parties.|Once the contract is signed, it binds both parties.||concess;condit;conseq;cause|cause|Quoique;Pour peu que;Si bien que;Dès lors que||c1conn|est signé|dès lors que (from the moment that, since) takes the indicative.
c1conn|Le projet est ambitieux ; il reste ___ réalisable.|The project is ambitious; it nonetheless remains feasible.||concess;condit;conseq;cause|concess|néanmoins;pourvu qu’;de sorte qu’;étant donné qu’||c1conn|ambitieux|A contrast inside the sentence: néanmoins.
c1conn|___ les circonstances, la réunion est reportée.|Given the circumstances, the meeting is postponed.||concess;condit;conseq;cause|cause|Quoique;À condition que;De sorte que;Étant donné||c1conn|les circonstances|étant donné + noun: given.
c1conn|Il a parlé lentement, ___ tout le monde a compris.|He spoke slowly, so that everyone understood.||concess;condit;conseq;cause|conseq|bien que;à condition que;de sorte que;vu que||c1conn|a compris|A result that happened: de sorte que + indicative.
c1conn|Je viendrai, ___ tu m’envoies l’adresse.|I’ll come, provided you send me the address.||concess;condit;conseq;cause|condit|bien que;à condition que;si bien que;vu que||c1conn|m’envoies|à condition que + subjunctive (envoies is also the subjunctive form).
`
});
