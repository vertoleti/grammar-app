/* Expressions de temps: depuis, il y a, pendant, en, dans; days, dates and times; an or année;
   hier or la veille. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fr-time', step1: 'Which expression?', step1Short: 'Expression', scoreLabel: 'Expressions right',
  kinds: [],
  topics: {
    duree: 'Combien de temps ? · depuis, il y a, pendant, en, dans',
    quand: 'Quand ? · le lundi, en mai, au printemps, à 8 heures',
    an: 'an ou année, jour ou journée · an, année, soir, soirée',
    rel: 'hier ou la veille · demain, le lendemain'
  },
  levels: { duree: 'A2', quand: 'A1', an: 'B1', rel: 'B2' },
  subs: {
    duree: [['depuis', 'depuis or il y a', 'depuis ilya'], ['pendant', 'pendant, en, pour', 'pendant en_duree pour'], ['dans', 'dans: in (from now)', 'dans']],
    quand: [['jour', 'lundi or le lundi', 'jour'], ['mois', 'en mai, en 2020, au printemps', 'mois'], ['heure', 'à 8 heures, vers midi', 'heure']],
    an: [['an', 'an or année', 'an'], ['jour', 'jour or journée, soir or soirée', 'jour_j']]
  },
  opts: {
    depuis: { name: 'depuis · since, for (still true)', use: 'an action that started in the past and is still going on, with the present: j’habite ici depuis trois ans, depuis 2019' },
    ilya: { name: 'il y a · ago', use: 'how long ago a finished event happened, with a past tense: je suis arrivé il y a trois ans' },
    pendant: { name: 'pendant · for, during', use: 'the length of an action, usually finished: j’ai dormi pendant dix heures' },
    en: { name: 'en · in (time taken)', use: 'how long it takes to do something: j’ai lu le livre en deux jours' },
    dans: { name: 'dans · in (from now)', use: 'when something will happen, counted from now: je pars dans deux jours' },
    pour: { name: 'pour · for (planned)', use: 'a planned length with partir, aller, venir: je pars pour une semaine' },
    le: { name: 'le + day · every', use: 'le lundi = on Mondays, every Monday; le matin = in the mornings' },
    none: { name: 'day alone · this', use: 'lundi = this (coming or last) Monday' },
    en2: { name: 'en · months, years, seasons', use: 'en mai, en 2020, en été, en automne, en hiver' },
    au: { name: 'au · spring', use: 'au printemps (the only season with au); au mois de mai; au XXe siècle' },
    a: { name: 'à · clock time', use: 'à 8 heures, à midi, à minuit; vers 8 heures = around 8' },
    court: { name: 'an, jour, matin, soir', use: 'a point in time or a unit you count: deux ans, trois jours, ce soir, tous les matins' },
    long: { name: 'année, journée, matinée, soirée', use: 'the length, with what fills it: toute la journée, une bonne année, une belle soirée, chaque année' },
    now: { name: 'hier, demain · from today', use: 'counted from now: hier, demain, la semaine dernière, l’année prochaine' },
    then: { name: 'la veille, le lendemain · from then', use: 'counted from a moment in the past or in a story: la veille, le lendemain, la semaine précédente, l’année suivante' }
  },
  rules: {
    depuis: ['depuis: still going on', 'depuis + a length or a starting point, with the present tense when the action continues now: J’apprends le français depuis deux ans (and I still do). English uses “have been … for / since”.', 'J’habite à Lyon depuis 2018.'],
    ilya: ['il y a: ago', 'il y a + a length, with a past tense, for a finished event: Je suis arrivé il y a deux ans.', 'J’ai vu ce film il y a une semaine.'],
    pendant: ['pendant: for, during', 'pendant + a length or a noun, for how long an action lasted: j’ai travaillé pendant trois heures; pendant les vacances. It can often be left out: j’ai dormi dix heures.', 'Il a vécu à Rome pendant cinq ans.'],
    en_duree: ['en: how long it takes', 'en + a length gives the time needed to complete something: J’ai fait le trajet en deux heures.', 'Elle a appris le français en un an.'],
    pour: ['pour: a planned length', 'pour + a length after partir, aller, venir and similar verbs, for a planned stay: Je pars pour deux semaines.', 'Il est parti au Canada pour un an.'],
    dans: ['dans: in (from now)', 'dans + a length tells when something will happen, counted from now: Le train part dans dix minutes. Not en.', 'Je reviens dans cinq minutes.'],
    jour: ['lundi or le lundi?', 'le lundi (with the article) = every Monday, on Mondays. lundi alone = this Monday (next or last). Same with le matin, le soir = in the mornings, evenings.', 'Le samedi, je fais du sport.'],
    mois: ['Months, years, seasons', 'en mai, en 2020, en été, en automne, en hiver; but au printemps. Also au mois de mai. Dates: le 14 juillet (no preposition).', 'Nous partons en vacances en août.'],
    heure: ['Clock times: à', 'à 8 heures, à midi, à minuit; vers 8 heures (around), entre 8 et 9 heures, de 9 h à 17 h.', 'Le cours commence à neuf heures.'],
    an: ['an or année?', 'an for a point or a count (deux ans, l’an dernier, le jour de l’An, tous les ans). année for the duration, or with an adjective or a determiner (toute l’année, une bonne année, chaque année, l’année dernière, quelle année ?).', 'Bonne année !'],
    jour_j: ['jour or journée, soir or soirée', 'jour, matin, soir for a point in time or a count (trois jours, ce soir, tous les matins). journée, matinée, soirée for the whole length, often with toute, bonne, belle (toute la journée, bonne soirée).', 'J’ai travaillé toute la journée.'],
    rel: ['hier or la veille?', 'Counting from today: hier, demain, aujourd’hui, la semaine dernière, l’année prochaine. In a story or reported speech, counted from another moment: la veille (the day before), le lendemain (the next day), ce jour-là, la semaine précédente / suivante.', 'Il est arrivé le 3 mai et il est reparti le lendemain.']
  },
  data: `
duree|J’habite à Lyon ___ 2018.|I’ve lived in Lyon since 2018.||depuis;ilya;pendant;en;dans|depuis|depuis;il y a;pendant;dans||depuis|J’habite|
duree|Je suis arrivé en France ___ trois ans.|I arrived in France three years ago.||depuis;ilya;pendant;en;dans|ilya|il y a;depuis;pendant;dans||ilya|Je suis arrivé|
duree|J’apprends le français ___ deux ans.|I’ve been learning French for two years.||depuis;ilya;pendant;en;dans|depuis|depuis;pendant;il y a;dans||depuis|J’apprends|
duree|Elle a téléphoné ___ dix minutes.|She phoned ten minutes ago.||depuis;ilya;pendant;en;dans|ilya|il y a;depuis;dans;pendant||ilya|Elle a téléphoné|
duree|Nous attendons le bus ___ un quart d’heure.|We’ve been waiting for the bus for a quarter of an hour.||depuis;ilya;pendant;en;dans|depuis|depuis;il y a;pendant;en||depuis|Nous attendons|
duree|On s’est rencontrés ___ longtemps.|We met a long time ago.||depuis;ilya;pendant;en;dans|ilya|il y a;depuis;pendant;dans||ilya|On s’est rencontrés|
duree|Ils se connaissent ___ l’école primaire.|They’ve known each other since primary school.||depuis;ilya;pendant;en;dans|depuis|depuis;il y a;pendant;dès||depuis|Ils se connaissent|
duree|J’ai dormi ___ dix heures.|I slept for ten hours.||depuis;ilya;pendant;en;dans|pendant|pendant;depuis;il y a;dans||pendant|J’ai dormi|
duree|Il a vécu à Rome ___ cinq ans.|He lived in Rome for five years.||depuis;ilya;pendant;en;dans|pendant|pendant;depuis;il y a;dans||pendant|Il a vécu|
duree|J’ai lu ce roman ___ deux jours.|I read this novel in two days.||depuis;ilya;pendant;en;dans|en|en;dans;pendant;depuis||en_duree|J’ai lu|
duree|Elle a appris à conduire ___ un mois.|She learned to drive in a month.||depuis;ilya;pendant;en;dans|en|en;dans;depuis;il y a||en_duree|Elle a appris|
duree|Le train part ___ cinq minutes.|The train leaves in five minutes.||depuis;ilya;pendant;en;dans|dans|dans;en;depuis;il y a||dans|Le train part|
duree|Je reviens ___ une heure.|I’ll be back in an hour.||depuis;ilya;pendant;en;dans|dans|dans;en;depuis;pendant||dans|Je reviens|
duree|Nous partons en vacances ___ deux semaines.|We go on holiday in two weeks.||depuis;ilya;pendant;en;dans|dans|dans;en;depuis;il y a||dans|Nous partons|
duree|Il est parti au Canada ___ un an.|He’s gone to Canada for a year.||depuis;ilya;pendant;en;dans;pour|pour|pour;depuis;il y a;dans||pour|Il est parti|B1
duree|Je pars ___ une semaine à la montagne.|I’m going to the mountains for a week.||depuis;ilya;pendant;en;dans;pour|pour|pour;depuis;en;il y a||pour|Je pars|B1
duree|___ les vacances, nous sommes allés à la mer.|During the holidays we went to the seaside.||depuis;ilya;pendant;en;dans|pendant|Pendant;Depuis;Dans;Il y a||pendant|les vacances|
duree|Le travail sera fini ___ trois jours.|The work will be finished in three days.||depuis;ilya;pendant;en;dans|dans|dans;depuis;il y a;pendant||dans|sera fini|B1
quand|___, je fais du sport.|On Saturdays I do sport.||le;none|le|Le samedi;Samedi;Au samedi;En samedi||jour|je fais du sport|
quand|On se voit ___ prochain ?|Shall we meet next Monday?||le;none|none|lundi;le lundi;au lundi;en lundi||jour|prochain|
quand|___, je bois toujours un café.|In the mornings I always drink a coffee.||le;none|le|Le matin;Matin;Au matin;En matin||jour|je bois toujours|
quand|Le musée est fermé ___.|The museum is closed on Tuesdays.||le;none|le|le mardi;mardi;au mardi;en mardi||jour|est fermé|
quand|Je l’ai vu ___ dernier.|I saw him last Friday.||le;none|none|vendredi;le vendredi;au vendredi;en vendredi||jour|dernier|
quand|Nous partons en vacances ___ août.|We go on holiday in August.||en2;au;a|en2|en;au;à;dans||mois|août|
quand|Il est né ___ 1995.|He was born in 1995.||en2;au;a|en2|en;au;à;dans||mois|1995|
quand|___ printemps, il y a beaucoup de fleurs.|In spring there are lots of flowers.||en2;au;a|au|Au;En;À;Dans||mois|printemps|
quand|Il neige souvent ___ hiver.|It often snows in winter.||en2;au;a|en2|en;au;à;dans l’||mois|hiver|
quand|J’adore la Provence ___ été.|I love Provence in summer.||en2;au;a|en2|en;au;à;dans l’||mois|été|
quand|Le cours commence ___ neuf heures.|The lesson starts at nine.||en2;au;a|a|à;en;au;dans||heure|neuf heures|
quand|On déjeune ___ midi ?|Shall we have lunch at noon?||en2;au;a|a|à;au;en;le||heure|midi|
quand|Je finis le travail ___ six heures, environ.|I finish work around six, more or less.||en2;au;a|a|vers;à vers;en;au||heure|six heures|A2
quand|Le magasin est ouvert ___ 9 h à 19 h.|The shop is open from 9 am to 7 pm.||en2;au;a|a|de;à;en;depuis||heure|à 19 h|A2
quand|Le film commence ___ minuit.|The film starts at midnight.||en2;au;a|a|à;au;en;le||heure|minuit|
an|Il a vingt ___.|He’s twenty.||court;long|court|ans;années;an;année||an|vingt|
an|Bonne ___ !|Happy New Year!||court;long|long|année;an;ans;années||an|Bonne|
an|Elle a travaillé à Paris pendant toute l’___.|She worked in Paris the whole year.||court;long|long|année;an;ans;années||an|toute l’|
an|Nous allons en Bretagne tous les ___.|We go to Brittany every year.||court;long|court|ans;années;an;année||an|tous les|
an|L’___ dernière, j’ai changé de travail.|Last year I changed jobs.||court;long|long|année;an;ans;années||an|dernière|B1
an|Il est arrivé il y a trois ___.|He arrived three years ago.||court;long|court|ans;années;an;année||an|il y a trois|
an|J’ai passé une très bonne ___ en France.|I had a very good year in France.||court;long|long|année;an;ans;années||an|très bonne|B1
an|J’ai travaillé toute la ___.|I worked all day.||court;long|long|journée;jour;jours;journées||jour_j|toute la|
an|Je vous souhaite une bonne ___ !|Have a nice evening!||court;long|long|soirée;soir;soirées;soirs||jour_j|une bonne|
an|Ce ___, on va au restaurant.|Tonight we’re going to a restaurant.||court;long|court|soir;soirée;soirs;soirées||jour_j|Ce|
an|Je reste trois ___ à Nice.|I’m staying in Nice for three days.||court;long|court|jours;journées;jour;journée||jour_j|trois|
an|J’ai passé la ___ à ranger la maison.|I spent the morning tidying the house.||court;long|long|matinée;matin;matins;matinées||jour_j|J’ai passé la|B1
an|Tous les ___, je cours dans le parc.|Every morning I go running in the park.||court;long|court|matins;matinées;matin;matinée||jour_j|Tous les|
an|Quelle belle ___ !|What a beautiful day!||court;long|long|journée;jour;jours;journées||jour_j|Quelle belle|
rel|Il est arrivé le 3 mai et il est reparti ___.|He arrived on 3 May and left again the next day.||now;then|then|le lendemain;demain;hier;la veille||rel|le 3 mai|
rel|Elle m’a dit qu’elle avait vu Paul ___.|She told me she had seen Paul the day before.||now;then|then|la veille;hier;demain;le lendemain||rel|m’a dit|
rel|Je l’ai vu ___, au marché.|I saw him yesterday at the market.||now;then|now|hier;la veille;le lendemain;demain||rel|au marché|
rel|___ de son mariage, il était très nerveux.|The day before his wedding, he was very nervous.||now;then|then|La veille;Hier;Demain;Le lendemain||rel|de son mariage|
rel|Nous sommes arrivés à Rome un lundi, et ___ nous avons visité le Vatican.|We arrived in Rome on a Monday, and the next day we visited the Vatican.||now;then|then|le lendemain;demain;hier;la veille||rel|un lundi|
rel|Je pars en vacances ___ prochaine.|I’m going on holiday next week.||now;then|now|la semaine;la semaine suivante;la semaine précédente;une semaine||rel|prochaine|
rel|Il a dit qu’il viendrait ___.|He said he would come the following week.||now;then|then|la semaine suivante;la semaine prochaine;la semaine dernière;cette semaine||rel|Il a dit|
rel|En 2010, il a déménagé à Lyon ; ___, il s’est marié.|In 2010 he moved to Lyon; the following year he got married.||now;then|then|l’année suivante;l’année prochaine;l’année dernière;cette année||rel|En 2010|
rel|___, il fait très beau.|Today the weather is lovely.||now;then|now|Aujourd’hui;Ce jour-là;Le lendemain;La veille||rel|il fait très beau|
rel|Je me souviens bien de ce mariage : ___, il pleuvait.|I remember that wedding well: that day it was raining.||now;then|then|ce jour-là;aujourd’hui;hier;demain||rel|ce mariage|
`
});
