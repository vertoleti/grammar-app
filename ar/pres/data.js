/* المضارع · The present tense: prefixes and endings by person, أُرِيدُ / أُحِبُّ / أَسْتَطِيعُ, the prefix vowel (يَـ or يُـ),
   the stem vowel (يَكْتُبُ, يَفْتَحُ, يَجْلِسُ) and common weak verbs. Written fully vowelled; shared/lines.js fades by level. */
buildLine({
  id: 'ar-pres', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    pres: 'أَكْتُبُ، تَكْتُبُ، يَكْتُبُونَ · Present: prefixes and endings',
    want: 'أُرِيدُ، أُحِبُّ، أَسْتَطِيعُ · Want, like, can',
    prefix: 'يَكْتُبُ أَوْ يُرْسِلُ · The prefix vowel',
    vowel: 'يَكْتُبُ، يَفْتَحُ، يَجْلِسُ · The stem vowel',
    presq: 'يَقُولُ، يَمْشِي، يَصِلُ · Weak verbs in the present'
  },
  levels: { pres: 'A1', want: 'A1', prefix: 'A2', vowel: 'A2', presq: 'A2' },
  opts: {
    ana: { name: 'أَنَا · I', use: 'prefix أَـ: أَكْتُبُ' },
    anta: { name: 'أَنْتَ · you (man)', use: 'prefix تَـ: تَكْتُبُ' },
    anti: { name: 'أَنْتِ · you (woman)', use: 'prefix تَـ and ending ـِينَ: تَكْتُبِينَ' },
    huwa: { name: 'هُوَ · he', use: 'prefix يَـ: يَكْتُبُ' },
    hiya: { name: 'هِيَ · she (and plurals of things)', use: 'prefix تَـ: تَكْتُبُ (the same as “you”, man)' },
    nahnu: { name: 'نَحْنُ · we', use: 'prefix نَـ: نَكْتُبُ' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'prefix تَـ and ending ـُونَ: تَكْتُبُونَ' },
    antunna: { name: 'أَنْتُنَّ · you (several women)', use: 'prefix تَـ and ending ـْنَ: تَكْتُبْنَ' },
    hum: { name: 'هُمْ · they (people)', use: 'prefix يَـ and ending ـُونَ: يَكْتُبُونَ' },
    hunna: { name: 'هُنَّ · they (women)', use: 'prefix يَـ and ending ـْنَ: يَكْتُبْنَ' },
    ya: { name: 'يَـ · prefix with a', use: 'basic verbs (form I) and forms V–X: يَكْتُبُ, يَتَكَلَّمُ, يَسْتَخْدِمُ' },
    yu: { name: 'يُـ · prefix with u', use: 'forms II, III and IV (past with a doubled letter, a long ā, or أَ at the start): يُدَرِّسُ, يُسَاعِدُ, يُرْسِلُ' },
    u: { name: 'يَفْعُلُ · u in the stem', use: 'كَتَبَ يَكْتُبُ, دَخَلَ يَدْخُلُ, سَكَنَ يَسْكُنُ' },
    a: { name: 'يَفْعَلُ · a in the stem', use: 'often with a guttural letter (ح ع ه خ غ): فَتَحَ يَفْتَحُ, ذَهَبَ يَذْهَبُ; and past verbs with i: شَرِبَ يَشْرَبُ' },
    i: { name: 'يَفْعِلُ · i in the stem', use: 'جَلَسَ يَجْلِسُ, عَرَفَ يَعْرِفُ, رَجَعَ يَرْجِعُ' }
  },
  rules: {
    pres: ['The present tense', 'The present (المُضَارِع) adds a prefix for the person and, for some persons, an ending: أَـ I, تَـ you and she, يَـ he, نَـ we; ـِينَ for “you” to a woman, ـُونَ for “you” and “they” in the plural, ـْنَ for women in the plural. تَكْتُبُ is both “you write” (to a man) and “she writes”. It means both I write and I am writing.', 'أَكْتُبُ، تَكْتُبِينَ، يَكْتُبُ، نَكْتُبُ، يَكْتُبُونَ'],
    want: ['Want, like, can', 'أُرِيدُ (I want), أُحِبُّ (I like, love), أُفَضِّلُ (I prefer) and أَسْتَطِيعُ (I can) take a noun, or أَنْ + a verb in the present: أُرِيدُ قَهْوَةً, أُرِيدُ أَنْ أَنَامَ. Their prefixes follow the usual pattern; note أُ and تُ (with u) in أُرِيدُ, أُحِبُّ, أُفَضِّلُ.', 'أُرِيدُ أَنْ أُسَافِرَ. هَلْ تَسْتَطِيعُ أَنْ تُسَاعِدَنِي؟'],
    prefix: ['The prefix vowel: يَـ or يُـ', 'Most verbs have a in the prefix: يَكْتُبُ, يَتَكَلَّمُ, يَسْتَخْدِمُ. Verbs of forms II, III and IV have u: يُدَرِّسُ (past دَرَّسَ, with a doubled letter), يُسَاعِدُ (سَاعَدَ, with ā after the first letter), يُرْسِلُ (أَرْسَلَ, with أَ at the start). The same goes for every person: أُرْسِلُ, تُرْسِلُ, نُرْسِلُ.', 'يَدْرُسُ (studies) but يُدَرِّسُ (teaches)'],
    vowel: ['The stem vowel', 'Basic verbs have a, i or u after the second root letter in the present, and you learn it with the verb, the way a dictionary lists it: كَتَبَ يَكْتُبُ, فَتَحَ يَفْتَحُ, جَلَسَ يَجْلِسُ. Two patterns help: verbs with i in the past (شَرِبَ, فَهِمَ) have a in the present; verbs with a guttural (ح ع ه خ غ) as their second or third letter often have a.', 'يَكْتُبُ، يَفْتَحُ، يَجْلِسُ، يَشْرَبُ'],
    presq: ['Weak verbs in the present', 'Verbs with و or ي in the root change in the present. Hollow verbs show their long vowel: قَالَ يَقُولُ, نَامَ يَنَامُ, زَارَ يَزُورُ. Verbs ending in a vowel end in ـِي, ـُو or ـَى: يَمْشِي, يَدْعُو, يَنْسَى, يَرَى. Verbs starting with و lose it: وَصَلَ يَصِلُ, وَجَدَ يَجِدُ.', 'يَقُولُ، يَمْشِي، يَدْعُو، يَصِلُ']
  },
  data: `
pres|___ العَرَبِيَّةَ فِي الجَامِعَةِ.|I study Arabic at university.|دَرَسَ|ana;anta;huwa;nahnu|ana|أَدْرُسُ;تَدْرُسُ;يَدْرُسُ;نَدْرُسُ||pres||
pres|مَاذَا ___ يَا هِنْدُ؟|What are you reading, Hind?|قَرَأَ|anti;anta;ana;nahnu|anti|تَقْرَئِينَ;تَقْرَأُ;أَقْرَأُ;نَقْرَأُ||pres|يَا هِنْدُ|
pres|أَبِي ___ فِي المُسْتَشْفَى.|My father works at the hospital.|عَمِلَ|huwa;hum;ana;nahnu|huwa|يَعْمَلُ;يَعْمَلُونَ;أَعْمَلُ;نَعْمَلُ||pres|أَبِي|
pres|أُمِّي ___ كُلَّ يَوْمٍ.|My mother cooks every day.|طَبَخَ|hiya;hunna;ana;nahnu|hiya|تَطْبُخُ;يَطْبُخْنَ;أَطْبُخُ;نَطْبُخُ||pres|أُمِّي|
pres|___ كُرَةَ القَدَمِ يَوْمَ الجُمُعَةِ.|We play football on Fridays.|لَعِبَ|ana;nahnu;hum;antum|nahnu|أَلْعَبُ;نَلْعَبُ;يَلْعَبُونَ;تَلْعَبُونَ||pres||
pres|هَلْ ___ العَرَبِيَّةَ يَا أَصْدِقَاءُ؟|Do you speak Arabic, friends?|تَكَلَّمَ|anta;antum;hum;nahnu|antum|تَتَكَلَّمُ;تَتَكَلَّمُونَ;يَتَكَلَّمُونَ;نَتَكَلَّمُ||pres|يَا أَصْدِقَاءُ|
pres|الأَطْفَالُ ___ فِي الحَدِيقَةِ.|The children are playing in the garden.|لَعِبَ|huwa;hum;nahnu;antum|hum|يَلْعَبُ;يَلْعَبُونَ;نَلْعَبُ;تَلْعَبُونَ||pres|الأَطْفَالُ|The subject comes first, so the verb is plural.
pres|أَيْنَ ___ يَا خَالِدُ؟|Where do you live, Khalid?|سَكَنَ|anta;anti;huwa;ana|anta|تَسْكُنُ;تَسْكُنِينَ;يَسْكُنُ;أَسْكُنُ||pres|يَا خَالِدُ|
pres|البَنَاتُ ___ فِي المَكْتَبَةِ.|The girls study in the library.|دَرَسَ|hiya;hunna;hum;nahnu|hunna|تَدْرُسُ;يَدْرُسْنَ;يَدْرُسُونَ;نَدْرُسُ||pres|البَنَاتُ|
pres|___ القَهْوَةَ فِي الصَّبَاحِ.|I drink coffee in the morning.|شَرِبَ|ana;anta;huwa;nahnu|ana|أَشْرَبُ;تَشْرَبُ;يَشْرَبُ;نَشْرَبُ||pres||
pres|مَتَى ___ العَمَلَ يَا سَلْمَى؟|When do you start work, Salma?|بَدَأَ|anta;anti;huwa;ana|anti|تَبْدَأُ;تَبْدَئِينَ;يَبْدَأُ;أَبْدَأُ||pres|يَا سَلْمَى|
pres|المُوَظَّفُونَ ___ العَمَلَ فِي الثَّامِنَةِ.|The employees start work at eight.|بَدَأَ|huwa;hum;nahnu;antum|hum|يَبْدَأُ;يَبْدَؤُونَ;نَبْدَأُ;تَبْدَؤُونَ||pres|المُوَظَّفُونَ|
pres|___ الجَرِيدَةَ كُلَّ صَبَاحٍ.|He reads the paper every morning.|قَرَأَ|huwa;ana;nahnu;hum|huwa|يَقْرَأُ;أَقْرَأُ;نَقْرَأُ;يَقْرَؤُونَ||pres||
pres|لِمَاذَا ___ يَا أَوْلَادُ؟|Why are you laughing, kids?|ضَحِكَ|anta;antum;hum;nahnu|antum|تَضْحَكُ;تَضْحَكُونَ;يَضْحَكُونَ;نَضْحَكُ||pres|يَا أَوْلَادُ|
pres|أَنْتُنَّ ___ بِسُرْعَةٍ.|You (women) write fast.|كَتَبَ|antum;antunna;hunna;anti|antunna|تَكْتُبُونَ;تَكْتُبْنَ;يَكْتُبْنَ;تَكْتُبِينَ||pres|أَنْتُنَّ|
pres|هِيَ ___ التِّلْفَازَ.|She is watching TV.|شَاهَدَ|hiya;huwa;ana;nahnu|hiya|تُشَاهِدُ;يُشَاهِدُ;أُشَاهِدُ;نُشَاهِدُ||pres|هِيَ|
pres|___ إِلَى العَمَلِ بِالحَافِلَةِ.|I go to work by bus.|ذَهَبَ|ana;anta;huwa;nahnu|ana|أَذْهَبُ;تَذْهَبُ;يَذْهَبُ;نَذْهَبُ||pres||
pres|هَلْ ___ هٰذَا المَطْعَمَ يَا سَيِّدَتِي؟|Do you know this restaurant, madam?|عَرَفَ|anta;anti;huwa;ana|anti|تَعْرِفُ;تَعْرِفِينَ;يَعْرِفُ;أَعْرِفُ||pres|يَا سَيِّدَتِي|
pres|الطُّلَّابُ ___ إِلَى الأُسْتَاذِ.|The students are listening to the teacher.|اسْتَمَعَ|huwa;hum;nahnu;antum|hum|يَسْتَمِعُ;يَسْتَمِعُونَ;نَسْتَمِعُ;تَسْتَمِعُونَ||pres|الطُّلَّابُ|
pres|___ أَنَّكَ مَشْغُولٌ.|I know you’re busy.|عَرَفَ|ana;anta;huwa;nahnu|ana|أَعْرِفُ;تَعْرِفُ;يَعْرِفُ;نَعْرِفُ||pres|أَنَّكَ|
pres|النِّسَاءُ ___ فِي السُّوقِ.|The women are shopping at the market.|تَسَوَّقَ|hiya;hunna;hum|hunna|تَتَسَوَّقُ;يَتَسَوَّقْنَ;يَتَسَوَّقُونَ||pres|النِّسَاءُ|
want|___ فِنْجَانَ قَهْوَةٍ، مِنْ فَضْلِكَ.|I’d like a cup of coffee, please.|أَرَادَ|ana;anta;huwa;nahnu|ana|أُرِيدُ;تُرِيدُ;يُرِيدُ;نُرِيدُ||want||
want|مَاذَا ___ يَا فَاطِمَةُ؟|What would you like, Fatima?|أَرَادَ|anta;anti;huwa;ana|anti|تُرِيدُ;تُرِيدِينَ;يُرِيدُ;أُرِيدُ||want|يَا فَاطِمَةُ|
want|الأَوْلَادُ ___ الشُّوكُولَاتَةَ.|Children love chocolate.|أَحَبَّ|huwa;hum;nahnu;antum|hum|يُحِبُّ;يُحِبُّونَ;نُحِبُّ;تُحِبُّونَ||want|الأَوْلَادُ|
want|هَلْ ___ أَنْ تُسَاعِدَنِي؟|Can you help me? (to a man)|اسْتَطَاعَ|anta;anti;huwa;ana|anta|تَسْتَطِيعُ;تَسْتَطِيعِينَ;يَسْتَطِيعُ;أَسْتَطِيعُ||want|تُسَاعِدَنِي|
want|نَحْنُ ___ السِّبَاحَةَ.|We love swimming.|أَحَبَّ|ana;nahnu;hum;antum|nahnu|أُحِبُّ;نُحِبُّ;يُحِبُّونَ;تُحِبُّونَ||want|نَحْنُ|
want|لَا ___ أَنْ أَنَامَ.|I can’t sleep.|اسْتَطَاعَ|ana;anta;huwa;nahnu|ana|أَسْتَطِيعُ;تَسْتَطِيعُ;يَسْتَطِيعُ;نَسْتَطِيعُ||want|أَنَامَ|
want|أُخْتِي ___ أَنْ تَدْرُسَ الطِّبَّ.|My sister wants to study medicine.|أَرَادَ|hiya;huwa;ana;nahnu|hiya|تُرِيدُ;يُرِيدُ;أُرِيدُ;نُرِيدُ||want|أُخْتِي|
want|هَلْ ___ القَهْوَةَ أَمِ الشَّايَ؟|Do you (all) prefer coffee or tea?|فَضَّلَ|anta;antum;hum;nahnu|antum|تُفَضِّلُ;تُفَضِّلُونَ;يُفَضِّلُونَ;نُفَضِّلُ||want||
want|جَدِّي لَا ___ أَنْ يَمْشِيَ كَثِيرًا.|My grandfather can’t walk much.|اسْتَطَاعَ|huwa;hiya;ana;hum|huwa|يَسْتَطِيعُ;تَسْتَطِيعُ;أَسْتَطِيعُ;يَسْتَطِيعُونَ||want|جَدِّي|
want|مَاذَا ___ أَنْ تَأْكُلُوا؟|What do you (all) want to eat?|أَرَادَ|anta;antum;hum;nahnu|antum|تُرِيدُ;تُرِيدُونَ;يُرِيدُونَ;نُرِيدُ||want|تَأْكُلُوا|
want|___ أَنْ نَذْهَبَ إِلَى البَحْرِ.|We want to go to the sea.|أَرَادَ|ana;nahnu;antum;hum|nahnu|أُرِيدُ;نُرِيدُ;تُرِيدُونَ;يُرِيدُونَ||want|نَذْهَبَ|
want|هُوَ ___ كُرَةَ السَّلَّةِ كَثِيرًا.|He loves basketball.|أَحَبَّ|huwa;hiya;ana;hum|huwa|يُحِبُّ;تُحِبُّ;أُحِبُّ;يُحِبُّونَ||want|هُوَ|
want|هَلْ ___ أَنْ تَأْتِيَ مَعَنَا يَا رِيمُ؟|Would you like to come with us, Reem?|أَحَبَّ|anta;anti;ana;nahnu|anti|تُحِبُّ;تُحِبِّينَ;أُحِبُّ;نُحِبُّ||want|يَا رِيمُ|
want|المَرْضَى لَا ___ أَنْ يَخْرُجُوا.|The patients can’t go out.|اسْتَطَاعَ|huwa;hum;nahnu|hum|يَسْتَطِيعُ;يَسْتَطِيعُونَ;نَسْتَطِيعُ||want|المَرْضَى|
prefix|المُعَلِّمُ ___ الرِّيَاضِيَّاتِ.|The teacher teaches maths.|دَرَّسَ|ya;yu|yu|يَدَرِّسُ;يُدَرِّسُ||prefix|المُعَلِّمُ|دَرَّسَ (with a doubled letter) is form II: يُـ.
prefix|أَخِي ___ فِي الجَامِعَةِ.|My brother studies at university.|دَرَسَ|ya;yu|ya|يَدْرُسُ;يُدْرُسُ||prefix|أَخِي|دَرَسَ is a basic verb: يَـ. Compare يُدَرِّسُ (teaches).
prefix|هَلْ ___ رَسَائِلَ كَثِيرَةً؟|Do you send a lot of messages?|أَرْسَلَ|ya;yu|yu|تَرْسِلُ;تُرْسِلُ||prefix|رَسَائِلَ|أَرْسَلَ starts with أَ: form IV, prefix with u.
prefix|___ أَنْ أُسَافِرَ إِلَى تُونِسَ.|I want to travel to Tunisia.|أَرَادَ|ya;yu|yu|أَرِيدُ;أُرِيدُ||prefix|أُسَافِرَ|أَرَادَ is form IV: أُرِيدُ.
prefix|نَحْنُ ___ أُمَّنَا فِي المَطْبَخِ.|We help our mother in the kitchen.|سَاعَدَ|ya;yu|yu|نَسَاعِدُ;نُسَاعِدُ||prefix|نَحْنُ|سَاعَدَ (long ā after the first letter) is form III: نُـ.
prefix|هِيَ ___ العَرَبِيَّةَ بِطَلَاقَةٍ.|She speaks Arabic fluently.|تَكَلَّمَ|ya;yu|ya|تَتَكَلَّمُ;تُتَكَلَّمُ||prefix|هِيَ|Form V (تَكَلَّمَ) has a in the prefix.
prefix|الطُّلَّابُ ___ فِي الصَّفِّ.|The students sit in the classroom.|جَلَسَ|ya;yu|ya|يَجْلِسُونَ;يُجْلِسُونَ||prefix|الطُّلَّابُ|
prefix|لَا ___ هٰذَا الكَلَامَ.|I don’t understand what you’re saying.|فَهِمَ|ya;yu|ya|أَفْهَمُ;أُفْهَمُ||prefix|لَا|أُفْهَمُ would mean “I am understood”.
prefix|الشَّرِكَةُ ___ بَرْنَامَجًا جَدِيدًا.|The company uses a new program.|اسْتَخْدَمَ|ya;yu|ya|تَسْتَخْدِمُ;تُسْتَخْدِمُ||prefix|الشَّرِكَةُ|Form X (اسْتَفْعَلَ) has a in the prefix.
prefix|أَبِي ___ السَّيَّارَةَ بِنَفْسِهِ.|My father repairs the car himself.|أَصْلَحَ|ya;yu|yu|يَصْلِحُ;يُصْلِحُ||prefix|أَبِي|
prefix|الأَطْفَالُ ___ مُبَكِّرًا.|The children wake up early.|اسْتَيْقَظَ|ya;yu|ya|يَسْتَيْقِظُونَ;يُسْتَيْقِظُونَ||prefix|الأَطْفَالُ|
prefix|___ مَعَكَ تَمَامًا.|I completely agree with you.|اتَّفَقَ|ya;yu|ya|أَتَّفِقُ;أُتَّفِقُ||prefix|مَعَكَ|Form VIII (اتَّفَقَ) has a in the prefix.
prefix|المُدِيرُ ___ المُوَظَّفِينَ كُلَّ صَبَاحٍ.|The manager meets the employees every morning.|قَابَلَ|ya;yu|yu|يَقَابِلُ;يُقَابِلُ||prefix|المُدِيرُ|
prefix|هَلْ ___ بِالتَّدْخِينِ هُنَا؟|Do you allow smoking here?|سَمَحَ|ya;yu|ya|تَسْمَحُ;تُسْمَحُ||prefix|هُنَا|
prefix|المُمَرِّضَةُ ___ المَرِيضَ.|The nurse is preparing the patient.|جَهَّزَ|ya;yu|yu|تَجَهِّزُ;تُجَهِّزُ||prefix|المُمَرِّضَةُ|
vowel|هُوَ ___ رِسَالَةً طَوِيلَةً.|He is writing a long letter.|كَتَبَ|u;a;i|u|يَكْتُبُ;يَكْتَبُ;يَكْتِبُ||vowel|هُوَ|كَتَبَ يَكْتُبُ.
vowel|هِيَ ___ النَّافِذَةَ.|She is opening the window.|فَتَحَ|u;a;i|a|تَفْتُحُ;تَفْتَحُ;تَفْتِحُ||vowel|هِيَ|فَتَحَ يَفْتَحُ: ح is a guttural.
vowel|أَبِي ___ عَلَى الكُرْسِيِّ.|My father sits on the chair.|جَلَسَ|u;a;i|i|يَجْلُسُ;يَجْلَسُ;يَجْلِسُ||vowel|أَبِي|جَلَسَ يَجْلِسُ.
vowel|___ المَاءَ كَثِيرًا فِي الصَّيْفِ.|I drink a lot of water in summer.|شَرِبَ|u;a;i|a|أَشْرُبُ;أَشْرَبُ;أَشْرِبُ||vowel||شَرِبَ has i in the past, so a in the present: يَشْرَبُ.
vowel|الطُّلَّابُ ___ الصَّفَّ.|The students go into the classroom.|دَخَلَ|u;a;i|u|يَدْخُلُونَ;يَدْخَلُونَ;يَدْخِلُونَ||vowel|الطُّلَّابُ|
vowel|هَلْ ___ أَيْنَ المَحَطَّةُ؟|Do you know where the station is?|عَرَفَ|u;a;i|i|تَعْرُفُ;تَعْرَفُ;تَعْرِفُ||vowel|المَحَطَّةُ|
vowel|نَحْنُ ___ إِلَى السُّوقِ.|We go to the market.|ذَهَبَ|u;a;i|a|نَذْهُبُ;نَذْهَبُ;نَذْهِبُ||vowel|نَحْنُ|
vowel|هُمْ ___ فِي الرِّيَاضِ.|They live in Riyadh.|سَكَنَ|u;a;i|u|يَسْكُنُونَ;يَسْكَنُونَ;يَسْكِنُونَ||vowel|هُمْ|
vowel|مَتَى ___ إِلَى البَيْتِ؟|When do you come back home?|رَجَعَ|u;a;i|i|تَرْجُعُ;تَرْجَعُ;تَرْجِعُ||vowel|البَيْتِ|
vowel|أَنَا ___ كُلَّ شَيْءٍ.|I understand everything.|فَهِمَ|u;a;i|a|أَفْهُمُ;أَفْهَمُ;أَفْهِمُ||vowel|أَنَا|
vowel|مَتَى ___ مِنَ العَمَلِ؟|When do you leave work?|خَرَجَ|u;a;i|u|تَخْرُجُ;تَخْرَجُ;تَخْرِجُ||vowel|العَمَلِ|
vowel|الأَوْلَادُ ___ فِي الشَّارِعِ.|The boys play in the street.|لَعِبَ|u;a;i|a|يَلْعُبُونَ;يَلْعَبُونَ;يَلْعِبُونَ||vowel|الأَوْلَادُ|
vowel|أَنَا ___ الصُّحُونَ بَعْدَ العَشَاءِ.|I wash the dishes after dinner.|غَسَلَ|u;a;i|i|أَغْسُلُ;أَغْسَلُ;أَغْسِلُ||vowel|الصُّحُونَ|
vowel|مَاذَا ___ لِلْعَشَاءِ؟|What are you ordering for dinner?|طَلَبَ|u;a;i|u|تَطْلُبُ;تَطْلَبُ;تَطْلِبُ||vowel|لِلْعَشَاءِ|
vowel|لِمَاذَا ___ النَّاسُ مِنَ الحَرْبِ؟|Why do people run away from war?|هَرَبَ|u;a;i|u|يَهْرُبُ;يَهْرَبُ;يَهْرِبُ||vowel|النَّاسُ|هَرَبَ يَهْرُبُ: a guttural, but still u. The rule of thumb has exceptions.
presq|مَاذَا ___ يَا أُمِّي؟|What are you saying, Mum?|قَالَ|anta;anti;huwa;ana|anti|تَقُولُ;تَقُولِينَ;يَقُولُ;أَقُولُ||presq|يَا أُمِّي|
presq|الطِّفْلُ ___ الآنَ.|The child is sleeping now.|نَامَ|huwa;hiya;nahnu;hum|huwa|يَنَامُ;تَنَامُ;نَنَامُ;يَنَامُونَ||presq|الطِّفْلُ|
presq|___ إِلَى العَمَلِ كُلَّ يَوْمٍ.|I walk to work every day.|مَشَى|ana;anta;huwa;nahnu|ana|أَمْشِي;تَمْشِي;يَمْشِي;نَمْشِي||presq||
presq|جَدَّتِي ___ لَنَا دَائِمًا.|My grandmother always prays for us.|دَعَا|hiya;huwa;ana;hum|hiya|تَدْعُو;يَدْعُو;أَدْعُو;يَدْعُونَ||presq|جَدَّتِي|
presq|هَلْ ___ ذٰلِكَ الطَّائِرَ؟|Can you see that bird? (to a man)|رَأَى|anta;anti;huwa;ana|anta|تَرَى;تَرَيْنَ;يَرَى;أَرَى||presq||
presq|___ جَدِّي كُلَّ جُمُعَةٍ.|We visit my grandfather every Friday.|زَارَ|ana;nahnu;hum;anta|nahnu|أَزُورُ;نَزُورُ;يَزُورُونَ;تَزُورُ||presq||
presq|لِمَاذَا ___ يَا حَبِيبَتِي؟|Why are you crying, darling?|بَكَى|anta;anti;ana;nahnu|anti|تَبْكِي;تَبْكِينَ;أَبْكِي;نَبْكِي||presq|يَا حَبِيبَتِي|
presq|أَيْنَ ___ الخُضَارَ؟|Where do you (all) buy vegetables?|اشْتَرَى|anta;antum;hum;nahnu|antum|تَشْتَرِي;تَشْتَرُونَ;يَشْتَرُونَ;نَشْتَرِي||presq||
presq|أَنَا ___ أَسْمَاءَ النَّاسِ دَائِمًا.|I always forget people’s names.|نَسِيَ|ana;anta;huwa;nahnu|ana|أَنْسَى;تَنْسَى;يَنْسَى;نَنْسَى||presq|أَنَا|
presq|القِطَارُ ___ فِي السَّاعَةِ الخَامِسَةِ.|The train arrives at five o’clock.|وَصَلَ|huwa;hiya;nahnu;hum|huwa|يَصِلُ;تَصِلُ;نَصِلُ;يَصِلُونَ||presq|القِطَارُ|وَصَلَ loses its و in the present: يَصِلُ.
presq|لَا ___ مَفَاتِيحِي!|I can’t find my keys!|وَجَدَ|ana;anta;huwa;nahnu|ana|أَجِدُ;تَجِدُ;يَجِدُ;نَجِدُ||presq|مَفَاتِيحِي|
presq|سَوْفَ ___ الجَوُّ حَارًّا غَدًا.|The weather will be hot tomorrow.|كَانَ|huwa;hiya;ana;nahnu|huwa|يَكُونُ;تَكُونُ;أَكُونُ;نَكُونُ||presq|الجَوُّ|The present of كَانَ is يَكُونُ.
presq|الأُسْتَاذُ ___ الطُّلَّابَ وَاجِبًا كُلَّ يَوْمٍ.|The teacher gives the students homework every day.|أَعْطَى|huwa;hiya;ana;hum|huwa|يُعْطِي;تُعْطِي;أُعْطِي;يُعْطُونَ||presq|الأُسْتَاذُ|
presq|مَتَى ___ مِنَ العَمَلِ يَا أَبِي؟|When do you get back from work, Dad?|عَادَ|anta;anti;huwa;ana|anta|تَعُودُ;تَعُودِينَ;يَعُودُ;أَعُودُ||presq|يَا أَبِي|
presq|أَخِي ___ فِي البَيْتِ اليَوْمَ.|My brother is staying at home today.|بَقِيَ|huwa;hiya;ana;hum|huwa|يَبْقَى;تَبْقَى;أَبْقَى;يَبْقَوْنَ||presq|أَخِي|
`
});
