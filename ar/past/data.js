/* الماضي · The past tense: endings by person, كَانَ, the verb and its subject, common irregular pasts, and قَدْ / كَانَ يَفْعَلُ.
   Written fully vowelled; shared/lines.js fades the sentence by level. Format: see shared/lines.js. */
buildLine({
  id: 'ar-past', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    sound: 'كَتَبْتُ، كَتَبَ، كَتَبَتْ · Past endings',
    kana: 'كُنْتُ، كَانَ، كَانُوا · كَانَ (was)',
    vagr: 'ذَهَبَ الطُّلَّابُ، الطُّلَّابُ ذَهَبُوا · Verb and subject',
    pastq: 'قُلْتُ، نِمْتُ، مَشَيْتُ · Short and irregular pasts',
    qad: 'قَدْ فَعَلْتُ، كُنْتُ أَفْعَلُ · Have done, used to'
  },
  levels: { sound: 'A1', kana: 'A1', vagr: 'A2', pastq: 'A2', qad: 'B1' },
  opts: {
    ana: { name: 'أَنَا · I', use: 'ending ـْتُ: كَتَبْتُ' },
    anta: { name: 'أَنْتَ · you (man)', use: 'ending ـْتَ: كَتَبْتَ' },
    anti: { name: 'أَنْتِ · you (woman)', use: 'ending ـْتِ: كَتَبْتِ' },
    huwa: { name: 'هُوَ · he', use: 'the basic form, no ending: كَتَبَ' },
    hiya: { name: 'هِيَ · she (and plurals of things)', use: 'ending ـَتْ: كَتَبَتْ' },
    nahnu: { name: 'نَحْنُ · we', use: 'ending ـْنَا: كَتَبْنَا' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'ending ـْتُمْ: كَتَبْتُمْ' },
    antunna: { name: 'أَنْتُنَّ · you (several women)', use: 'ending ـْتُنَّ: كَتَبْتُنَّ' },
    hum: { name: 'هُمْ · they (people)', use: 'ending ـُوا (the alif is silent): كَتَبُوا' },
    hunna: { name: 'هُنَّ · they (women)', use: 'ending ـْنَ: كَتَبْنَ' },
    sgm: { name: 'فِعْل مُفْرَد مُذَكَّر · singular masculine verb', use: 'a verb before its subject stays singular: ذَهَبَ الطُّلَّابُ; also after a masculine singular subject' },
    sgf: { name: 'فِعْل مُفْرَد مُؤَنَّث · singular feminine verb', use: 'a feminine subject (a woman, a feminine thing, a plural of things), and a verb before women: ذَهَبَتِ الطَّالِبَاتُ' },
    plm: { name: 'فِعْل جَمْع مُذَكَّر · masculine plural verb', use: 'after a plural subject of people: الطُّلَّابُ ذَهَبُوا' },
    plf: { name: 'فِعْل جَمْع مُؤَنَّث · feminine plural verb', use: 'after a plural subject of women: الطَّالِبَاتُ ذَهَبْنَ' },
    past: { name: 'المَاضِي · simple past', use: 'one finished event: سَافَرْتُ سَنَةَ ٢٠١٠' },
    kana: { name: 'كَانَ + المُضَارِع · used to, was doing', use: 'a habit in the past or something going on at the time: كُنْتُ أَلْعَبُ (I used to play, I was playing)' },
    qad: { name: 'قَدْ + المَاضِي · has (already) done', use: 'something done with a result now: قَدْ وَصَلَ القِطَارُ (the train has arrived)' }
  },
  rules: {
    sound: ['The past tense: endings', 'Start from the he form (كَتَبَ) and add an ending for the person: ـْتُ I, ـْتَ you (m.), ـْتِ you (f.), ـَتْ she, ـْنَا we, ـْتُمْ you (pl.), ـْتُنَّ you (pl. f.), ـُوا they, ـْنَ they (f.). Note كَتَبْنَا (we) and كَتَبْنَ (they, women): only the long ā tells them apart. The alif written after ـُوا is silent.', 'كَتَبْتُ، كَتَبَتْ، كَتَبْنَا، كَتَبُوا'],
    kana: ['كَانَ: was', 'كَانَ (was, were) is a hollow verb: its middle ā shortens to u before a consonant ending: كُنْتُ, كُنْتَ, كُنْتِ, كُنَّا, كُنْتُمْ; but كَانَ, كَانَتْ, كَانُوا. After كَانَ the adjective or noun that describes is accusative: كَانَ الجَوُّ جَمِيلًا.', 'كُنْتُ فِي البَيْتِ. كَانَتِ الحَفْلَةُ رَائِعَةً.'],
    vagr: ['The verb and its subject', 'A verb that comes before its subject is always singular, masculine or feminine to match: ذَهَبَ الطُّلَّابُ, ذَهَبَتِ الطَّالِبَاتُ. A verb after its subject agrees fully: الطُّلَّابُ ذَهَبُوا, الطَّالِبَاتُ ذَهَبْنَ. A plural of things is feminine singular in both orders: سَقَطَتِ الأَمْطَارُ, السَّيَّارَاتُ وَقَفَتْ.', 'وَصَلَ الضُّيُوفُ. = الضُّيُوفُ وَصَلُوا.'],
    pastq: ['Short and irregular pasts', 'Hollow verbs (قَالَ, نَامَ, زَارَ, كَانَ) shorten the middle ā before a consonant ending: قُلْتُ, نِمْتُ, زُرْتُ (u or i, learn it with the verb). Verbs ending in a vowel keep a y or w there: مَشَى → مَشَيْتُ, دَعَا → دَعَوْتُ, اشْتَرَى → اشْتَرَيْتُ; their they-form is ـَوْا: مَشَوْا, بَنَوْا. Verbs like نَسِيَ have ـِيتُ: نَسِيتُ, and نَسُوا.', 'قُلْتُ، نِمْتُ، زُرْتُ، مَشَيْتُ، نَسِيتُ'],
    qad: ['قَدْ فَعَلَ and كَانَ يَفْعَلُ', 'The past tense alone tells a finished event. قَدْ (often لَقَدْ) + the past stresses that it has happened, with a result now (قَدْ وَصَلَ = it has arrived). كَانَ + the present tense describes a habit or a background action in the past: كُنْتُ أَلْعَبُ (I used to play / I was playing). Both parts take the person: كُنَّا نَذْهَبُ.', 'كُنْتُ أُشَاهِدُ التِّلْفَازَ عِنْدَمَا رَنَّ الهَاتِفُ.']
  },
  data: `
sound|___ رِسَالَةً لِصَدِيقِي أَمْسِ.|I wrote a letter to my friend yesterday.|كَتَبَ|ana;anta;huwa;hiya|ana|كَتَبْتُ;كَتَبْتَ;كَتَبَ;كَتَبَتْ||sound|لِصَدِيقِي|
sound|أَيْنَ ___ يَا لَيْلَى؟|Where did you study, Layla?|دَرَسَ|anta;anti;hiya;ana|anti|دَرَسْتَ;دَرَسْتِ;دَرَسَتْ;دَرَسْتُ||sound|يَا لَيْلَى|
sound|الأَوْلَادُ ___ فِي الحَدِيقَةِ.|The boys played in the garden.|لَعِبَ|huwa;hum;nahnu;antum|hum|لَعِبَ;لَعِبُوا;لَعِبْنَا;لَعِبْتُمْ||sound|الأَوْلَادُ|
sound|أُخْتِي ___ إِلَى القَاهِرَةِ.|My sister went to Cairo.|ذَهَبَ|huwa;hiya;ana;anti|hiya|ذَهَبَ;ذَهَبَتْ;ذَهَبْتُ;ذَهَبْتِ||sound|أُخْتِي|
sound|___ العَشَاءَ مَعًا.|We had dinner together.|أَكَلَ|ana;nahnu;hum;antum|nahnu|أَكَلْتُ;أَكَلْنَا;أَكَلُوا;أَكَلْتُمْ||sound||
sound|هَلْ ___ الفِيلْمَ يَا أَصْدِقَائِي؟|Did you watch the film, my friends?|شَاهَدَ|anta;antum;hum;nahnu|antum|شَاهَدْتَ;شَاهَدْتُمْ;شَاهَدُوا;شَاهَدْنَا||sound|يَا أَصْدِقَائِي|
sound|المُدِيرُ ___ الاجْتِمَاعَ.|The director opened the meeting.|فَتَحَ|huwa;hiya;hum;ana|huwa|فَتَحَ;فَتَحَتْ;فَتَحُوا;فَتَحْتُ||sound|المُدِيرُ|
sound|الطَّالِبَاتُ ___ الدَّرْسَ.|The students (women) understood the lesson.|فَهِمَ|hiya;hum;hunna;nahnu|hunna|فَهِمَتْ;فَهِمُوا;فَهِمْنَ;فَهِمْنَا||sound|الطَّالِبَاتُ|فَهِمْنَ (they, women) and فَهِمْنَا (we) differ only in the final ā.
sound|مَتَى ___ إِلَى البَيْتِ يَا أَحْمَدُ؟|When did you get home, Ahmad?|رَجَعَ|anta;anti;huwa;ana|anta|رَجَعْتَ;رَجَعْتِ;رَجَعَ;رَجَعْتُ||sound|يَا أَحْمَدُ|
sound|___ القَهْوَةَ بِدُونِ سُكَّرٍ.|She drank the coffee without sugar.|شَرِبَ|huwa;hiya;ana;anta|hiya|شَرِبَ;شَرِبَتْ;شَرِبْتُ;شَرِبْتَ||sound||
sound|أَبِي ___ فِي هٰذِهِ الشَّرِكَةِ عِشْرِينَ سَنَةً.|My father worked in this company for twenty years.|عَمِلَ|huwa;hiya;hum;ana|huwa|عَمِلَ;عَمِلَتْ;عَمِلُوا;عَمِلْتُ||sound|أَبِي|
sound|___ مِنَ الجَامِعَةِ قَبْلَ سَنَتَيْنِ.|I graduated from university two years ago.|تَخَرَّجَ|ana;huwa;hiya;nahnu|ana|تَخَرَّجْتُ;تَخَرَّجَ;تَخَرَّجَتْ;تَخَرَّجْنَا||sound||
sound|هَلْ ___ الوَاجِبَ يَا بَنَاتُ؟|Did you do the homework, girls?|كَتَبَ|antum;antunna;hunna;anti|antunna|كَتَبْتُمْ;كَتَبْتُنَّ;كَتَبْنَ;كَتَبْتِ||sound|يَا بَنَاتُ|
sound|الضُّيُوفُ ___ مُتَأَخِّرِينَ.|The guests arrived late.|وَصَلَ|huwa;hum;hunna;nahnu|hum|وَصَلَ;وَصَلُوا;وَصَلْنَ;وَصَلْنَا||sound|الضُّيُوفُ|
sound|___ البَابَ وَخَرَجْتُ.|I closed the door and went out.|أَغْلَقَ|ana;anta;huwa;hiya|ana|أَغْلَقْتُ;أَغْلَقْتَ;أَغْلَقَ;أَغْلَقَتْ||sound|خَرَجْتُ|
sound|مَاذَا ___ فِي العُطْلَةِ يَا سَارَةُ؟|What did you do on holiday, Sara?|فَعَلَ|anta;anti;hiya;ana|anti|فَعَلْتَ;فَعَلْتِ;فَعَلَتْ;فَعَلْتُ||sound|يَا سَارَةُ|
sound|الأُمَّهَاتُ ___ الطَّعَامَ لِلْحَفْلَةِ.|The mothers cooked the food for the party.|طَبَخَ|hiya;hunna;hum;nahnu|hunna|طَبَخَتْ;طَبَخْنَ;طَبَخُوا;طَبَخْنَا||sound|الأُمَّهَاتُ|
sound|___ إِلَى المَطْعَمِ أَمْسِ، أَنَا وَزَوْجَتِي.|My wife and I went to the restaurant yesterday.|ذَهَبَ|ana;nahnu;hum;antum|nahnu|ذَهَبْتُ;ذَهَبْنَا;ذَهَبُوا;ذَهَبْتُمْ||sound|أَنَا وَزَوْجَتِي|
sound|هَلْ ___ الخَبَرَ؟|Did you hear the news? (to a man)|سَمِعَ|anta;anti;huwa;nahnu|anta|سَمِعْتَ;سَمِعْتِ;سَمِعَ;سَمِعْنَا||sound||
sound|جَدِّي ___ فِي قَرْيَةٍ صَغِيرَةٍ.|My grandfather was born in a small village.|وُلِدَ|huwa;hiya;hum;ana|huwa|وُلِدَ;وُلِدَتْ;وُلِدُوا;وُلِدْتُ||sound|جَدِّي|“Was born” is a passive verb in Arabic: وُلِدَ, وُلِدْتُ.
sound|البَنَاتُ ___ أُغْنِيَةً جَمِيلَةً.|The girls sang a beautiful song.|غَنَّى|hiya;hunna;hum|hunna|غَنَّتْ;غَنَّيْنَ;غَنَّوْا||sound|البَنَاتُ|
kana|___ فِي البَيْتِ أَمْسِ.|I was at home yesterday.|كَانَ|ana;anta;huwa;hiya|ana|كُنْتُ;كُنْتَ;كَانَ;كَانَتْ||kana||
kana|أَيْنَ ___ يَا مُنَى؟|Where were you, Muna?|كَانَ|anta;anti;hiya;ana|anti|كُنْتَ;كُنْتِ;كَانَتْ;كُنْتُ||kana|يَا مُنَى|
kana|الجَوُّ ___ جَمِيلًا.|The weather was nice.|كَانَ|huwa;hiya;hum|huwa|كَانَ;كَانَتْ;كَانُوا||kana|الجَوُّ|After كَانَ the adjective is accusative: جَمِيلًا.
kana|الحَفْلَةُ ___ رَائِعَةً.|The party was great.|كَانَ|huwa;hiya;hum|hiya|كَانَ;كَانَتْ;كَانُوا||kana|الحَفْلَةُ|
kana|___ فِي المَدْرَسَةِ نَفْسِهَا.|We were at the same school.|كَانَ|ana;nahnu;hum;antum|nahnu|كُنْتُ;كُنَّا;كَانُوا;كُنْتُمْ||kana||
kana|الأَطْفَالُ ___ نَائِمِينَ.|The children were asleep.|كَانَ|huwa;hiya;hum|hum|كَانَ;كَانَتْ;كَانُوا||kana|الأَطْفَالُ|
kana|هَلْ ___ مَرِيضًا أَمْسِ يَا عُمَرُ؟|Were you ill yesterday, Omar?|كَانَ|anta;anti;huwa;ana|anta|كُنْتَ;كُنْتِ;كَانَ;كُنْتُ||kana|يَا عُمَرُ|
kana|___ هُنَاكَ مُشْكِلَةٌ فِي الكَهْرَبَاءِ.|There was a problem with the electricity.|كَانَ|huwa;hiya;hum|hiya|كَانَ;كَانَتْ;كَانُوا||kana|مُشْكِلَةٌ|كَانَتْ agrees with مُشْكِلَة; كَانَ هُنَاكَ is also heard.|A1|كَانَ
kana|___ طَالِبَاتٍ فِي هٰذِهِ الجَامِعَةِ.|They (women) were students at this university.|كَانَ|hiya;hum;hunna|hunna|كَانَتْ;كَانُوا;كُنَّ||kana|طَالِبَاتٍ|
kana|أَيْنَ ___ أَمْسِ يَا شَبَابُ؟|Where were you yesterday, guys?|كَانَ|anta;antum;hum|antum|كُنْتَ;كُنْتُمْ;كَانُوا||kana|يَا شَبَابُ|
kana|البَيْتُ ___ قَدِيمًا جِدًّا.|The house was very old.|كَانَ|huwa;hiya;hum|huwa|كَانَ;كَانَتْ;كَانُوا||kana|البَيْتُ|
kana|الأَسْعَارُ ___ مُرْتَفِعَةً.|Prices were high.|كَانَ|huwa;hiya;hum|hiya|كَانَ;كَانَتْ;كَانُوا||kana|الأَسْعَارُ|A plural of things: كَانَتْ.
kana|___ صَغِيرًا عِنْدَمَا انْتَقَلْنَا إِلَى عَمَّانَ.|I was little when we moved to Amman.|كَانَ|ana;anta;huwa;nahnu|ana|كُنْتُ;كُنْتَ;كَانَ;كُنَّا||kana||
kana|المُدَرِّسَةُ ___ غَاضِبَةً.|The teacher (woman) was angry.|كَانَ|huwa;hiya;hum|hiya|كَانَ;كَانَتْ;كَانُوا||kana|المُدَرِّسَةُ|
kana|هَلْ ___ فِي الحَفْلَةِ يَا بَنَاتُ؟|Were you at the party, girls?|كَانَ|antum;antunna;hunna|antunna|كُنْتُمْ;كُنْتُنَّ;كُنَّ||kana|يَا بَنَاتُ|
kana|الطَّرِيقُ ___ مُزْدَحِمًا جِدًّا.|The road was very busy.|كَانَ|huwa;hiya;hum|huwa|كَانَ;كَانَتْ;كَانُوا||kana|الطَّرِيقُ|
vagr|___ الطُّلَّابُ إِلَى الرِّحْلَةِ.|The students went on the trip.|ذَهَبَ|sgm;sgf;plm|sgm|ذَهَبَ;ذَهَبَتْ;ذَهَبُوا||vagr|الطُّلَّابُ|The verb comes first, so it stays singular.
vagr|الطُّلَّابُ ___ إِلَى الرِّحْلَةِ.|The students went on the trip.|ذَهَبَ|sgm;sgf;plm|plm|ذَهَبَ;ذَهَبَتْ;ذَهَبُوا||vagr|الطُّلَّابُ|The subject comes first, so the verb is plural.
vagr|___ المُعَلِّمَةُ إِلَى الصَّفِّ.|The teacher (woman) came into the classroom.|دَخَلَ|sgm;sgf;plf|sgf|دَخَلَ;دَخَلَتِ;دَخَلْنَ||vagr|المُعَلِّمَةُ|Before ال, ـَتْ takes a helping vowel: دَخَلَتِ المُعَلِّمَةُ.
vagr|___ الطَّالِبَاتُ الجَوَائِزَ.|The students (women) took the prizes.|أَخَذَ|sgm;sgf;plf|sgf|أَخَذَ;أَخَذَتِ;أَخَذْنَ||vagr|الطَّالِبَاتُ|A verb before women: feminine singular.
vagr|الطَّالِبَاتُ ___ الجَوَائِزَ.|The students (women) took the prizes.|أَخَذَ|sgm;sgf;plf|plf|أَخَذَ;أَخَذَتْ;أَخَذْنَ||vagr|الطَّالِبَاتُ|
vagr|___ الأَمْطَارُ طُولَ اللَّيْلِ.|The rain fell all night.|سَقَطَ|sgm;sgf;plm|sgf|سَقَطَ;سَقَطَتِ;سَقَطُوا||vagr|الأَمْطَارُ|أَمْطَار is a plural of things: feminine singular.
vagr|___ الرَّئِيسُ وَالوَزِيرُ إِلَى بَارِيسَ.|The president and the minister travelled to Paris.|سَافَرَ|sgm;sgf;plm|sgm|سَافَرَ;سَافَرَتْ;سَافَرُوا||vagr|الرَّئِيسُ وَالوَزِيرُ|
vagr|الضُّيُوفُ ___ فِي السَّاعَةِ الثَّامِنَةِ.|The guests arrived at eight o’clock.|وَصَلَ|sgm;sgf;plm|plm|وَصَلَ;وَصَلَتْ;وَصَلُوا||vagr|الضُّيُوفُ|
vagr|___ الشَّمْسُ فِي السَّادِسَةِ.|The sun rose at six.|طَلَعَ|sgm;sgf;plm|sgf|طَلَعَ;طَلَعَتِ;طَلَعُوا||vagr|الشَّمْسُ|شَمْس is feminine.
vagr|السَّيَّارَاتُ ___ فِي الشَّارِعِ.|The cars stopped in the street.|وَقَفَ|sgm;sgf;plm;plf|sgf|وَقَفَ;وَقَفَتْ;وَقَفُوا;وَقَفْنَ||vagr|السَّيَّارَاتُ|Cars are things: even after the subject, feminine singular.
vagr|___ الأَوْلَادُ فِي البَحْرِ.|The boys swam in the sea.|سَبَحَ|sgm;sgf;plm|sgm|سَبَحَ;سَبَحَتْ;سَبَحُوا||vagr|الأَوْلَادُ|
vagr|البَنَاتُ ___ فِي البَحْرِ.|The girls swam in the sea.|سَبَحَ|sgm;sgf;plf|plf|سَبَحَ;سَبَحَتْ;سَبَحْنَ||vagr|البَنَاتُ|
vagr|___ الطَّائِرَةُ فِي مَوْعِدِهَا.|The plane took off on time.|أَقْلَعَ|sgm;sgf;plm|sgf|أَقْلَعَ;أَقْلَعَتِ;أَقْلَعُوا||vagr|الطَّائِرَةُ|
vagr|المُوَظَّفُونَ ___ عَنِ العَمَلِ أَمْسِ.|The employees went on strike yesterday.|أَضْرَبَ|sgm;sgf;plm|plm|أَضْرَبَ;أَضْرَبَتْ;أَضْرَبُوا||vagr|المُوَظَّفُونَ|
vagr|___ الجِيرَانُ لِمُسَاعَدَتِنَا.|The neighbours came to help us.|جَاءَ|sgm;sgf;plm|sgm|جَاءَ;جَاءَتْ;جَاءُوا||vagr|الجِيرَانُ|
vagr|الأَسْعَارُ ___ كَثِيرًا هٰذِهِ السَّنَةَ.|Prices went up a lot this year.|ارْتَفَعَ|sgm;sgf;plm|sgf|ارْتَفَعَ;ارْتَفَعَتْ;ارْتَفَعُوا||vagr|الأَسْعَارُ|
pastq|___ لَهُ «شُكْرًا» وَخَرَجْتُ.|I said “thank you” to him and left.|قَالَ|ana;huwa;hiya;nahnu|ana|قُلْتُ;قَالَ;قَالَتْ;قُلْنَا||pastq|خَرَجْتُ|قَالَ shortens before a consonant ending: قُلْتُ.
pastq|___ مُبَكِّرًا لِأَنِّي كُنْتُ مُتْعَبًا.|I went to bed early because I was tired.|نَامَ|ana;huwa;hiya;nahnu|ana|نِمْتُ;نَامَ;نَامَتْ;نِمْنَا||pastq|لِأَنِّي|نَامَ → نِمْتُ (with i).
pastq|هَلْ ___ مُتْحَفَ اللُّوفْرِ يَا هُدَى؟|Did you visit the Louvre, Huda?|زَارَ|anta;anti;hiya;ana|anti|زُرْتَ;زُرْتِ;زَارَتْ;زُرْتُ||pastq|يَا هُدَى|
pastq|___ إِلَى المَحَطَّةِ مَشْيًا.|We walked to the station.|مَشَى|ana;nahnu;hum;huwa|nahnu|مَشَيْتُ;مَشَيْنَا;مَشَوْا;مَشَى||pastq||مَشَى keeps a y before consonant endings: مَشَيْنَا.
pastq|أَخِي ___ مِفْتَاحَهُ فِي السَّيَّارَةِ.|My brother forgot his key in the car.|نَسِيَ|huwa;hiya;hum;ana|huwa|نَسِيَ;نَسِيَتْ;نَسُوا;نَسِيتُ||pastq|أَخِي|
pastq|___ صَدِيقِي القَدِيمَ فِي السُّوقِ.|I saw my old friend in the market.|رَأَى|ana;huwa;hiya;hum|ana|رَأَيْتُ;رَأَى;رَأَتْ;رَأَوْا||pastq|صَدِيقِي|
pastq|مَتَى ___ إِلَى هُنَا يَا رَامِي؟|When did you come here, Rami?|جَاءَ|anta;anti;huwa;ana|anta|جِئْتَ;جِئْتِ;جَاءَ;جِئْتُ||pastq|يَا رَامِي|
pastq|أُمِّي ___ فُسْتَانًا جَدِيدًا.|My mother bought a new dress.|اشْتَرَى|huwa;hiya;hum;ana|hiya|اشْتَرَى;اشْتَرَتْ;اشْتَرَوْا;اشْتَرَيْتُ||pastq|أُمِّي|
pastq|هَلْ ___ المُدِيرَ التَّقْرِيرَ؟|Did you (all) give the manager the report?|أَعْطَى|anta;antum;hum;nahnu|antum|أَعْطَيْتَ;أَعْطَيْتُمْ;أَعْطَوْا;أَعْطَيْنَا||pastq||
pastq|الجِيرَانُ ___ كُلَّ أَصْدِقَائِهِمْ إِلَى العُرْسِ.|The neighbours invited all their friends to the wedding.|دَعَا|huwa;hiya;hum;ana|hum|دَعَا;دَعَتْ;دَعَوْا;دَعَوْتُ||pastq|الجِيرَانُ|دَعَا keeps a w: دَعَوْتُ, دَعَوْا.
pastq|___ فِي الفُنْدُقِ ثَلَاثَةَ أَيَّامٍ.|I stayed at the hotel for three days.|بَقِيَ|ana;huwa;hiya;hum|ana|بَقِيتُ;بَقِيَ;بَقِيَتْ;بَقُوا||pastq||
pastq|الطَّالِبَةُ ___ وَسَأَلَتْ سُؤَالًا.|The student (woman) stood up and asked a question.|قَامَ|huwa;hiya;ana;hum|hiya|قَامَ;قَامَتْ;قُمْتُ;قَامُوا||pastq|سَأَلَتْ|
pastq|___ مِنَ الكَلْبِ عِنْدَمَا كُنْتُ طِفْلًا.|I was afraid of the dog when I was a child.|خَافَ|ana;huwa;hiya;nahnu|ana|خِفْتُ;خَافَ;خَافَتْ;خِفْنَا||pastq|كُنْتُ|
pastq|العُمَّالُ ___ البَيْتَ فِي سَنَةٍ وَاحِدَةٍ.|The workers built the house in one year.|بَنَى|huwa;hiya;hum;ana|hum|بَنَى;بَنَتْ;بَنَوْا;بَنَيْتُ||pastq|العُمَّالُ|
pastq|مَتَى ___ مِنَ السَّفَرِ؟|When did you get back from your trip? (to a man)|عَادَ|anta;anti;huwa;ana|anta|عُدْتَ;عُدْتِ;عَادَ;عُدْتُ||pastq||
pastq|___ الجَرِيدَةَ صَبَاحَ اليَوْمِ.|I read the paper this morning.|قَرَأَ|ana;huwa;hiya;hum|ana|قَرَأْتُ;قَرَأَ;قَرَأَتْ;قَرَأُوا||pastq||
pastq|لَمَّا وَصَلْنَا، ___ بِالبَابِ.|When we arrived, we knocked on the door.|دَقَّ|ana;nahnu;hum;huwa|nahnu|دَقَقْتُ;دَقَقْنَا;دَقُّوا;دَقَّ||pastq|وَصَلْنَا|A doubled verb (دَقَّ) splits before a consonant ending: دَقَقْنَا.
qad|عِنْدَمَا كُنْتُ صَغِيرًا ___ كُرَةَ القَدَمِ كُلَّ يَوْمٍ.|When I was little I used to play football every day.|لَعِبَ|past;kana;qad|kana|لَعِبْتُ;كُنْتُ أَلْعَبُ;قَدْ لَعِبْتُ||qad|كُلَّ يَوْمٍ|A habit in the past: كُنْتُ + the present tense.
qad|لَا تَقْلَقْ، ___ الرِّسَالَةَ.|Don’t worry, I have sent the letter.|أَرْسَلَ|past;kana;qad|qad|أَرْسَلْتُ;كُنْتُ أُرْسِلُ;قَدْ أَرْسَلْتُ||qad|لَا تَقْلَقْ|Done, with a result now: قَدْ. The plain past is also right.|B1|أَرْسَلْتُ
qad|___ التِّلْفَازَ عِنْدَمَا رَنَّ الهَاتِفُ.|I was watching TV when the phone rang.|شَاهَدَ|past;kana;qad|kana|شَاهَدْتُ;كُنْتُ أُشَاهِدُ;قَدْ شَاهَدْتُ||qad|عِنْدَمَا رَنَّ|The background action: كُنْتُ أُشَاهِدُ.
qad|___ إِلَى المَغْرِبِ قَبْلَ عَشْرِ سَنَوَاتٍ.|I travelled to Morocco ten years ago.|سَافَرَ|past;kana;qad|past|سَافَرْتُ;كُنْتُ أُسَافِرُ;قَدْ سَافَرْتُ||qad|قَبْلَ عَشْرِ سَنَوَاتٍ|One finished event at a time in the past: the plain past.
qad|جَدِّي ___ فِي مَزْرَعَةٍ.|My grandfather used to work on a farm.|عَمِلَ|past;kana;qad|kana|عَمِلَ;كَانَ يَعْمَلُ;قَدْ عَمِلَ||qad|جَدِّي|
qad|انْظُرْ! ___ القِطَارُ.|Look! The train has arrived.|وَصَلَ|past;kana;qad|qad|وَصَلَ;كَانَ يَصِلُ;قَدْ وَصَلَ||qad|انْظُرْ|With a result now: قَدْ وَصَلَ. The plain past is also right.|B1|وَصَلَ
qad|أَمْسِ ___ رِسَالَةً مِنْ خَالَتِي.|Yesterday I got a letter from my aunt.|اسْتَلَمَ|past;kana;qad|past|اسْتَلَمْتُ;كُنْتُ أَسْتَلِمُ;قَدِ اسْتَلَمْتُ||qad|أَمْسِ|
qad|فِي الصَّيْفِ ___ إِلَى البَحْرِ كُلَّ أُسْبُوعٍ.|In summer we used to go to the sea every week.|ذَهَبَ|past;kana;qad|kana|ذَهَبْنَا;كُنَّا نَذْهَبُ;قَدْ ذَهَبْنَا||qad|كُلَّ أُسْبُوعٍ|
qad|هَلْ أَكَلْتَ؟ نَعَمْ، ___.|Have you eaten? Yes, I’ve already eaten.|أَكَلَ|past;kana;qad|qad|أَكَلْتُ;كُنْتُ آكُلُ;قَدْ أَكَلْتُ||qad|أَكَلْتَ|The plain past is also right here.|B1|أَكَلْتُ
qad|بَيْنَمَا ___ فِي الشَّارِعِ رَأَيْتُ حَادِثًا.|While I was walking in the street I saw an accident.|مَشَى|past;kana;qad|kana|مَشَيْتُ;كُنْتُ أَمْشِي;قَدْ مَشَيْتُ||qad|بَيْنَمَا|
qad|فِي الأُسْبُوعِ المَاضِي ___ الطَّبِيبَ.|Last week I went to see the doctor.|زَارَ|past;kana;qad|past|زُرْتُ;كُنْتُ أَزُورُ;قَدْ زُرْتُ||qad|الأُسْبُوعِ المَاضِي|
qad|كَانَ النَّاسُ قَدِيمًا ___ الرَّسَائِلَ بِاليَدِ.|In the old days people used to write letters by hand.|كَتَبَ|past;kana;qad|kana|كَتَبُوا;يَكْتُبُونَ;قَدْ كَتَبُوا||qad|كَانَ النَّاسُ|كَانَ is already there; the action itself is in the present tense.
qad|لَقَدْ ___ هٰذَا الفِيلْمَ مِنْ قَبْلُ.|I have seen this film before.|شَاهَدَ|past;kana|past|شَاهَدْتُ;كُنْتُ أُشَاهِدُ||qad|لَقَدْ|After لَقَدْ comes the past tense.
`
});
