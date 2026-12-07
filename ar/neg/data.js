/* النفي والمستقبل · Negation and the future: لَا, مَا, لَمْ, لَنْ and لَيْسَ; the forms of لَيْسَ; سَـ and سَوْفَ;
   and saying “no …” with لَا, غَيْر and عَدَم. Written fully vowelled; shared/lines.js fades by level. */
buildLine({
  id: 'ar-neg', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    neg: 'لَا، لَمْ، لَنْ، لَيْسَ · Which “not”?',
    laysa: 'لَسْتُ، لَيْسَ، لَيْسُوا · The forms of لَيْسَ',
    fut: 'سَأُسَافِرُ، سَوْفَ أُسَافِرُ · The future',
    negnoun: 'لَا شَكَّ، غَيْرُ مُمْكِنٍ، عَدَمُ · No, un-, non-'
  },
  levels: { neg: 'A2', laysa: 'A2', fut: 'A2', negnoun: 'B1' },
  opts: {
    la: { name: 'لَا · not (present), don’t', use: 'before a present-tense verb: لَا أَفْهَمُ; before a verb with no ending vowel it is an order: لَا تَقْلَقْ (don’t worry)' },
    ma: { name: 'مَا · not (+ past)', use: 'before a past-tense verb: مَا قَرَأْتُهُ (common, but لَمْ + the jussive is the standard way)' },
    lam: { name: 'لَمْ · did not', use: 'the past in the negative: لَمْ + the present stem with no ending vowel (jussive): لَمْ أَذْهَبْ' },
    lan: { name: 'لَنْ · will not', use: 'the future in the negative: لَنْ + the present with a final a (subjunctive): لَنْ أُسَافِرَ' },
    laysa: { name: 'لَيْسَ · is not', use: 'a sentence without a verb; what follows is accusative: لَيْسَ مِصْرِيًّا. Also لَيْسَ عِنْدِي' },
    ana: { name: 'أَنَا · I', use: 'لَسْتُ' }, anta: { name: 'أَنْتَ · you (man)', use: 'لَسْتَ' }, anti: { name: 'أَنْتِ · you (woman)', use: 'لَسْتِ' },
    huwa: { name: 'هُوَ · he, it', use: 'لَيْسَ' }, hiya: { name: 'هِيَ · she, it (and plurals of things)', use: 'لَيْسَتْ' },
    nahnu: { name: 'نَحْنُ · we', use: 'لَسْنَا' }, antum: { name: 'أَنْتُمْ · you (several)', use: 'لَسْتُمْ' },
    hum: { name: 'هُمْ · they', use: 'لَيْسُوا' }, hunna: { name: 'هُنَّ · they (women)', use: 'لَسْنَ' },
    fut: { name: 'المُسْتَقْبَل · future', use: 'سَـ or سَوْفَ + the present: سَأُسَافِرُ, سَوْفَ أُسَافِرُ' },
    pres: { name: 'المُضَارِع · present', use: 'now, or every day, and right after سَوْفَ (it already makes it future)' },
    past: { name: 'المَاضِي · past', use: 'finished, before now' },
    la_jins: { name: 'لَا + noun · there is no', use: 'لَا + a noun in the accusative without tanwin: لَا شَكَّ, لَا مُشْكِلَةَ' },
    ghayr: { name: 'غَيْر · not, un-', use: 'غَيْرُ + a noun or adjective in the genitive: غَيْرُ مُمْكِنٍ (impossible), غَيْرُ عَادِيٍّ' },
    adam: { name: 'عَدَم · not doing, lack of', use: 'عَدَمُ + a verbal noun: عَدَمُ الحُضُورِ (not attending)' }
  },
  rules: {
    neg: ['Which “not”?', 'لَا negates the present (لَا أَفْهَمُ). لَمْ + the jussive negates the past (لَمْ أَذْهَبْ = I didn’t go); مَا + the past means the same and is common in speech. لَنْ + the subjunctive negates the future (لَنْ أُسَافِرَ). لَيْسَ negates a sentence without a verb (لَيْسَ مِصْرِيًّا). لَا + the jussive is “don’t!”: لَا تَقْلَقْ. The ending of the verb is your clue: no vowel → لَمْ or لَا (order), a final a → لَنْ.', 'لَا أَعْرِفُ. لَمْ أَعْرِفْ. لَنْ أَعْرِفَ. لَسْتُ أَعْرِفُ.'],
    laysa: ['لَيْسَ: is not', 'لَيْسَ looks like a past verb but means “is not” now. Its forms: لَسْتُ, لَسْتَ, لَسْتِ, لَيْسَ, لَيْسَتْ, لَسْنَا, لَسْتُمْ, لَيْسُوا, لَسْنَ. The noun or adjective after it is accusative: لَسْتُ جَائِعًا. A plural of things takes لَيْسَتْ.', 'لَسْتُ مُتْعَبًا. هِيَ لَيْسَتْ هُنَا. هُمْ لَيْسُوا طُلَّابًا.'],
    fut: ['The future', 'Put سَـ (joined) or سَوْفَ (separate) before the present: سَأُسَافِرُ, سَوْفَ أُسَافِرُ. Never both. The present alone can also refer to the near future, as in English “I’m coming”. In the negative the future is لَنْ + the subjunctive: لَنْ أُسَافِرَ.', 'غَدًا سَأَزُورُ جَدَّتِي. سَوْفَ يَكُونُ كُلُّ شَيْءٍ بِخَيْرٍ.'],
    negnoun: ['No …, un-, non-', 'لَا + a noun in the accusative without tanwin says there is none of it at all: لَا شَكَّ (no doubt), لَا أَحَدَ (no one). غَيْرُ + a genitive works like un- or non-: غَيْرُ مُمْكِنٍ (impossible), غَيْرُ مَعْرُوفٍ (unknown); غَيْر takes the case of its place in the sentence. عَدَمُ + a verbal noun means not doing something or the lack of it: عَدَمُ الحُضُورِ.', 'لَا مُشْكِلَةَ. هٰذَا غَيْرُ صَحِيحٍ. عَدَمُ النَّوْمِ مُضِرٌّ.']
  },
  data: `
neg|أَنَا ___ أَفْهَمُ هٰذَا السُّؤَالَ.|I don’t understand this question.||la;lam;lan;laysa|la|لَا;لَمْ;لَنْ;لَيْسَ||neg|أَفْهَمُ|A present verb with its normal ending (ـُ): لَا.
neg|___ أَذْهَبْ إِلَى العَمَلِ أَمْسِ.|I didn’t go to work yesterday.||la;lam;lan;laysa|lam|لَا;لَمْ;لَنْ;لَيْسَ||neg|أَذْهَبْ|No ending vowel (أَذْهَبْ) and “yesterday”: لَمْ.
neg|___ أُسَافِرَ هٰذَا الصَّيْفَ.|I won’t travel this summer.||la;lam;lan;laysa|lan|لَا;لَمْ;لَنْ;لَيْسَ||neg|أُسَافِرَ|A final a (أُسَافِرَ): the subjunctive, after لَنْ.
neg|هُوَ ___ مِصْرِيًّا، هُوَ سُودَانِيٌّ.|He isn’t Egyptian; he’s Sudanese.||la;lam;lan;laysa|laysa|لَا;لَمْ;لَنْ;لَيْسَ||neg|مِصْرِيًّا|No verb: لَيْسَ, with the accusative مِصْرِيًّا.
neg|___ يُحِبُّ القَهْوَةَ.|He doesn’t like coffee.||la;lam;lan;laysa|la|لَا;لَمْ;لَنْ;لَيْسَ||neg|يُحِبُّ|
neg|___ تَأْكُلْ شَيْئًا مُنْذُ الصَّبَاحِ.|She hasn’t eaten anything since the morning.||la;lam;lan;laysa|lam|لَا;لَمْ;لَنْ;لَيْسَ||neg|تَأْكُلْ|
neg|___ نَتْرُكَكَ وَحْدَكَ.|We won’t leave you alone.||la;lam;lan;laysa|lan|لَا;لَمْ;لَنْ;لَيْسَ||neg|نَتْرُكَكَ|
neg|___ عِنْدِي وَقْتٌ الآنَ.|I don’t have time now.||la;lam;lan;laysa|laysa|لَا;لَمْ;لَنْ;لَيْسَ||neg|عِنْدِي|عِنْدِي is not a verb: لَيْسَ عِنْدِي.
neg|___ قَرَأْتُ هٰذَا الكِتَابَ.|I haven’t read this book.||la;ma;lam;lan|ma|لَا;مَا;لَمْ;لَنْ||neg|قَرَأْتُ|Before a past-tense verb: مَا. (Standard: لَمْ أَقْرَأْ.)
neg|الطَّالِبُ ___ يَحْضُرْ اليَوْمَ.|The student didn’t come today.||la;lam;lan;laysa|lam|لَا;لَمْ;لَنْ;لَيْسَ||neg|يَحْضُرْ|
neg|هٰذَا ___ صَحِيحًا.|This isn’t right.||la;lam;lan;laysa|laysa|لَا;لَمْ;لَنْ;لَيْسَ||neg|صَحِيحًا|
neg|أُخْتِي ___ تَشْرَبُ الشَّايَ.|My sister doesn’t drink tea.||la;lam;lan;laysa|la|لَا;لَمْ;لَنْ;لَيْسَ||neg|تَشْرَبُ|
neg|___ يَتَّصِلْ بِي أَحَدٌ.|Nobody called me.||la;lam;lan;laysa|lam|لَا;لَمْ;لَنْ;لَيْسَ||neg|يَتَّصِلْ|
neg|___ أَكُونَ هُنَا غَدًا.|I won’t be here tomorrow.||la;lam;lan;laysa|lan|لَا;لَمْ;لَنْ;لَيْسَ||neg|أَكُونَ|
neg|الجَوُّ ___ بَارِدًا اليَوْمَ.|The weather isn’t cold today.||la;lam;lan;laysa|laysa|لَا;لَمْ;لَنْ;لَيْسَ||neg|بَارِدًا|
neg|___ تَقْلَقْ، كُلُّ شَيْءٍ بِخَيْرٍ.|Don’t worry, everything is fine.||la;lam;lan|la|لَا;لَمْ;لَنْ||neg|تَقْلَقْ|An order not to do something: لَا + the jussive.
neg|لِمَاذَا ___ تَأْتِ إِلَى الحَفْلَةِ؟|Why didn’t you come to the party?||la;lam;lan|lam|لَا;لَمْ;لَنْ||neg|تَأْتِ|تَأْتِي loses its final ي in the jussive: لَمْ تَأْتِ.
neg|المَحَلَّاتُ ___ تَفْتَحُ يَوْمَ الجُمُعَةِ.|The shops don’t open on Friday.||la;lam;lan;laysa|la|لَا;لَمْ;لَنْ;لَيْسَ||neg|تَفْتَحُ|
neg|___ يَنْجَحَ إِلَّا المُجْتَهِدُ.|Only the hard-working will succeed.||la;lam;lan;laysa|lan|لَا;لَمْ;لَنْ;لَيْسَ||neg|يَنْجَحَ|لَنْ … إِلَّا: no one will … except.
neg|___ أَرَ أَخِي مُنْذُ سَنَةٍ.|I haven’t seen my brother for a year.||la;lam;lan;laysa|lam|لَا;لَمْ;لَنْ;لَيْسَ||neg|أَرَ|أَرَى shortens to أَرَ after لَمْ.
neg|الأَطْفَالُ ___ يُحِبُّونَ الخُضَارَ.|Children don’t like vegetables.||la;lam;lan;laysa|la|لَا;لَمْ;لَنْ;لَيْسَ||neg|يُحِبُّونَ|يُحِبُّونَ keeps its ن: an ordinary present, so لَا.
laysa|___ جَائِعًا، شُكْرًا.|I’m not hungry, thanks.||ana;anta;huwa;nahnu|ana|لَسْتُ;لَسْتَ;لَيْسَ;لَسْنَا||laysa|شُكْرًا|
laysa|هِيَ ___ فِي البَيْتِ الآنَ.|She isn’t at home now.||huwa;hiya;anti;hunna|hiya|لَيْسَ;لَيْسَتْ;لَسْتِ;لَسْنَ||laysa|هِيَ|
laysa|أَنْتَ ___ وَحْدَكَ.|You are not alone. (to a man)||ana;anta;anti;huwa|anta|لَسْتُ;لَسْتَ;لَسْتِ;لَيْسَ||laysa|أَنْتَ|
laysa|نَحْنُ ___ مِنْ هُنَا.|We’re not from here.||ana;nahnu;hum;antum|nahnu|لَسْتُ;لَسْنَا;لَيْسُوا;لَسْتُمْ||laysa|نَحْنُ|
laysa|هُمْ ___ طُلَّابًا، هُمْ أَسَاتِذَةٌ.|They aren’t students; they’re teachers.||huwa;hum;nahnu;antum|hum|لَيْسَ;لَيْسُوا;لَسْنَا;لَسْتُمْ||laysa|هُمْ|
laysa|هَلْ أَنْتِ مَرِيضَةٌ؟ لَا، ___ مَرِيضَةً.|Are you ill? No, I’m not ill.||ana;anti;hiya;nahnu|ana|لَسْتُ;لَسْتِ;لَيْسَتْ;لَسْنَا||laysa|مَرِيضَةٌ|She answers about herself: لَسْتُ.
laysa|المَطْعَمُ ___ بَعِيدًا.|The restaurant isn’t far.||huwa;hiya;hum|huwa|لَيْسَ;لَيْسَتْ;لَيْسُوا||laysa|المَطْعَمُ|
laysa|الشُّقَقُ هُنَا ___ رَخِيصَةً.|Flats aren’t cheap here.||huwa;hiya;hum|hiya|لَيْسَ;لَيْسَتْ;لَيْسُوا||laysa|الشُّقَقُ|A plural of things: لَيْسَتْ.
laysa|أَنْتُمْ ___ مُتَأَخِّرِينَ.|You (all) are not late.||anta;antum;hum;nahnu|antum|لَسْتَ;لَسْتُمْ;لَيْسُوا;لَسْنَا||laysa|أَنْتُمْ|
laysa|أَنْتِ ___ مُضْطَرَّةً لِلْمَجِيءِ.|You don’t have to come. (to a woman)||anta;anti;hiya;ana|anti|لَسْتَ;لَسْتِ;لَيْسَتْ;لَسْتُ||laysa|أَنْتِ|
laysa|الطَّالِبَاتُ ___ فِي الصَّفِّ.|The students (women) aren’t in the classroom.||hiya;hunna;hum|hunna|لَيْسَتْ;لَسْنَ;لَيْسُوا||laysa|الطَّالِبَاتُ|
laysa|___ الأَمْرُ سَهْلًا.|It isn’t an easy matter.||huwa;hiya;hum|huwa|لَيْسَ;لَيْسَتْ;لَيْسُوا||laysa|الأَمْرُ|
laysa|المُشْكِلَةُ ___ فِي السَّيَّارَةِ.|The problem isn’t the car.||huwa;hiya;hum|hiya|لَيْسَ;لَيْسَتْ;لَيْسُوا||laysa|المُشْكِلَةُ|
laysa|أَنَا وَأَخِي ___ تَوْأَمَيْنِ.|My brother and I aren’t twins.||ana;nahnu;hum|nahnu|لَسْتُ;لَسْنَا;لَيْسُوا||laysa|أَنَا وَأَخِي|
fut|غَدًا ___ إِلَى دُبَيّ.|Tomorrow I’ll travel to Dubai.|سَافَرَ|fut;pres;past|fut|سَأُسَافِرُ;أُسَافِرُ;سَافَرْتُ||fut|غَدًا|
fut|فِي الأُسْبُوعِ القَادِمِ ___ شَقَّةً جَدِيدَةً.|Next week we’ll rent a new flat.|اسْتَأْجَرَ|fut;pres;past|fut|سَنَسْتَأْجِرُ;نَسْتَأْجِرُ;اسْتَأْجَرْنَا||fut|القَادِمِ|
fut|أَمْسِ ___ مَعَ صَدِيقِي.|Yesterday I had dinner with my friend.|تَعَشَّى|fut;pres;past|past|سَأَتَعَشَّى;أَتَعَشَّى;تَعَشَّيْتُ||fut|أَمْسِ|
fut|الآنَ ___ التِّلْفَازَ.|Right now I’m watching TV.|شَاهَدَ|fut;pres;past|pres|سَأُشَاهِدُ;أُشَاهِدُ;شَاهَدْتُ||fut|الآنَ|
fut|سَوْفَ ___ كُلُّ شَيْءٍ عَلَى مَا يُرَامُ.|Everything will be fine.|كَانَ|pres;past;fut|pres|يَكُونُ;كَانَ;سَيَكُونُ||fut|سَوْفَ|سَوْفَ already makes it future: سَوْفَ يَكُونُ, never سَوْفَ سَيَكُونُ.
fut|بَعْدَ سَاعَةٍ ___ الحَفْلَةُ.|The party will start in an hour.|بَدَأَ|fut;pres;past|fut|سَتَبْدَأُ;تَبْدَأُ;بَدَأَتْ||fut|بَعْدَ سَاعَةٍ|
fut|هَلْ ___ مَعَنَا إِلَى السِّينَمَا اللَّيْلَةَ؟|Will you come with us to the cinema tonight?|أَتَى|fut;pres;past|fut|سَتَأْتِي;تَأْتِي;أَتَيْتَ||fut|اللَّيْلَةَ|The present is also right: “are you coming tonight?”|A2|تَأْتِي
fut|فِي المُسْتَقْبَلِ ___ الطَّاقَةُ الشَّمْسِيَّةُ أَرْخَصَ.|In the future solar energy will be cheaper.|كَانَ|fut;pres;past|fut|سَتَكُونُ;تَكُونُ;كَانَتْ||fut|المُسْتَقْبَلِ|
fut|قَبْلَ سَنَتَيْنِ ___ إِلَى هٰذِهِ المَدِينَةِ.|Two years ago we moved to this city.|انْتَقَلَ|fut;pres;past|past|سَنَنْتَقِلُ;نَنْتَقِلُ;انْتَقَلْنَا||fut|قَبْلَ سَنَتَيْنِ|
fut|لَا تَقْلَقِي، ___ بِكِ مَسَاءً.|Don’t worry, I’ll call you this evening.|اتَّصَلَ|fut;pres;past|fut|سَأَتَّصِلُ;أَتَّصِلُ;اتَّصَلْتُ||fut|مَسَاءً|
fut|كُلَّ يَوْمٍ ___ فِي السَّادِسَةِ.|I get up at six every day.|اسْتَيْقَظَ|fut;pres;past|pres|سَأَسْتَيْقِظُ;أَسْتَيْقِظُ;اسْتَيْقَظْتُ||fut|كُلَّ يَوْمٍ|
fut|الأُسْبُوعَ المُقْبِلَ ___ الامْتِحَانَاتُ.|The exams start next week.|بَدَأَ|fut;pres;past|fut|سَتَبْدَأُ;تَبْدَأُ;بَدَأَتْ||fut|المُقْبِلَ|
fut|بَعْدَ التَّخَرُّجِ ___ فِي شَرِكَةِ أَبِي.|After graduating I’ll work in my father’s company.|عَمِلَ|fut;pres;past|fut|سَأَعْمَلُ;أَعْمَلُ;عَمِلْتُ||fut|بَعْدَ التَّخَرُّجِ|
fut|سَوْفَ ___ لَكَ رِسَالَةً عِنْدَمَا أَصِلُ.|I’ll send you a message when I arrive.|أَرْسَلَ|pres;fut;past|pres|أُرْسِلُ;سَأُرْسِلُ;أَرْسَلْتُ||fut|سَوْفَ|After سَوْفَ: just the present.
negnoun|___ شَكَّ فِي ذٰلِكَ.|There’s no doubt about it.||la_jins;ghayr;adam;laysa|la_jins|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|شَكَّ|لَا + an accusative noun without tanwin (شَكَّ): there is no doubt at all.
negnoun|هٰذَا الحَلُّ ___ مُمْكِنٍ.|This solution is impossible.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|مُمْكِنٍ|مُمْكِنٍ is genitive: it follows غَيْرُ.
negnoun|بِسَبَبِ ___ الحُضُورِ رَسَبَ فِي الامْتِحَانِ.|Because he didn’t attend, he failed the exam.||la_jins;ghayr;adam;laysa|adam|لَا;غَيْرِ;عَدَمِ;لَيْسَ||negnoun|الحُضُورِ|عَدَم + a verbal noun: not attending.
negnoun|___ مُشْكِلَةَ.|No problem.||la_jins;ghayr;adam;laysa|la_jins|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|مُشْكِلَةَ|
negnoun|المُدِيرُ ___ رَاضٍ عَنِ النَّتَائِجِ.|The manager isn’t happy with the results.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|رَاضٍ|رَاضٍ is genitive here, so غَيْرُ. With لَيْسَ it would be لَيْسَ رَاضِيًا.
negnoun|___ أَحَدَ فِي البَيْتِ.|There’s no one at home.||la_jins;ghayr;adam;laysa|la_jins|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|أَحَدَ|
negnoun|الطَّرِيقُ ___ آمِنٍ لَيْلًا.|The road is unsafe at night.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|آمِنٍ|
negnoun|نُلَاحِظُ ___ اهْتِمَامِ النَّاسِ بِالبِيئَةِ.|We notice people’s lack of interest in the environment.||la_jins;ghayr;adam;laysa|adam|لَا;غَيْرَ;عَدَمَ;لَيْسَ||negnoun|اهْتِمَامِ|
negnoun|___ فَائِدَةَ مِنَ الكَلَامِ الآنَ.|There’s no point talking now.||la_jins;ghayr;adam;laysa|la_jins|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|فَائِدَةَ|
negnoun|هٰذِهِ المَعْلُومَاتُ ___ دَقِيقَةٍ.|This information is inaccurate.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|دَقِيقَةٍ|
negnoun|___ الالْتِزَامِ بِالقَوَانِينِ يُسَبِّبُ مَشَاكِلَ.|Not following the rules causes problems.||la_jins;ghayr;adam;laysa|adam|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|الالْتِزَامِ|
negnoun|إِنَّهُ رَجُلٌ ___ عَادِيٍّ.|He’s an unusual man.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|عَادِيٍّ|
negnoun|___ بُدَّ مِنَ الصَّبْرِ.|Patience is a must.||la_jins;ghayr;adam;laysa|la_jins|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|بُدَّ|لَا بُدَّ مِنْ … = … is unavoidable, a must.
negnoun|الدُّخُولُ ___ مَسْمُوحٍ بِهِ.|Entry is not permitted.||la_jins;ghayr;adam;laysa|ghayr|لَا;غَيْرُ;عَدَمُ;لَيْسَ||negnoun|مَسْمُوحٍ|
`
});
