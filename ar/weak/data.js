/* الأفعال المعتلة والمهموزة · Weak verbs: hollow (قَالَ، بَاعَ), defective (مَشَى، دَعَا، نَسِيَ), assimilated (وَصَلَ، وَضَعَ),
   doubled (رَدَّ، مَرَّ) and hamzated (سَأَلَ، قَرَأَ، أَخَذَ، جَاءَ) verbs in the past, present, jussive and imperative.
   Written fully vowelled; shared/lines.js fades the sentence by level. */
buildLine({
  id: 'ar-weak', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    hollow: 'قَالَ، قُلْتُ، يَقُولُ، لَمْ يَقُلْ · Hollow verbs',
    defect: 'مَشَى، مَشَيْتُ، يَمْشِي · Verbs ending in a vowel',
    assim: 'وَصَلَ، يَصِلُ، ضَعْ · Verbs starting with و',
    doubled: 'رَدَّ، رَدَدْتُ · Doubled verbs',
    hamz: 'سَأَلَ، يَقْرَؤُونَ، جِئْتُ · Verbs with hamza'
  },
  levels: { hollow: 'B1', defect: 'B1', assim: 'B1', doubled: 'B2', hamz: 'B1' },
  opts: {
    ana: { name: 'أَنَا · I', use: 'past ـْتُ, present أَـ' }, anta: { name: 'أَنْتَ · you (man)', use: 'past ـْتَ, present تَـ' },
    anti: { name: 'أَنْتِ · you (woman)', use: 'past ـْتِ, present تَـ … ـِينَ' }, huwa: { name: 'هُوَ · he', use: 'past: the basic form; present يَـ' },
    hiya: { name: 'هِيَ · she (and plurals of things)', use: 'past ـَتْ, present تَـ' }, nahnu: { name: 'نَحْنُ · we', use: 'past ـْنَا, present نَـ' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'past ـْتُمْ, present تَـ … ـُونَ, imperative ـُوا' },
    hum: { name: 'هُمْ · they (people)', use: 'past ـُوا (ـَوْا after a vowel), present يَـ … ـُونَ' },
    hunna: { name: 'هُنَّ · they (women)', use: 'past ـْنَ, present يَـ … ـْنَ' },
    ind: { name: 'المَرْفُوع · ordinary present', use: 'no particle before the verb: يَقُولُ, يَمْشِي' },
    sub: { name: 'المَنْصُوب · subjunctive', use: 'after أَنْ, لَنْ: أَنْ يَقُولَ, أَنْ يَمْشِيَ' },
    jus: { name: 'المَجْزُوم · jussive', use: 'after لَمْ and “don’t” لَا: the long vowel shortens or drops: لَمْ يَقُلْ, لَمْ يَمْشِ' }
  },
  rules: {
    hollow: ['Hollow verbs', 'Hollow verbs have و or ي as their middle root letter, which appears as a long vowel: قَالَ يَقُولُ (say), بَاعَ يَبِيعُ (sell), نَامَ يَنَامُ (sleep). Before a past ending that starts with a consonant the long vowel shortens: قُلْتُ, بِعْتُ, نِمْتُ, and the women’s plural قُلْنَ, عُدْنَ. In the jussive and imperative it shortens too: لَمْ يَقُلْ, قُلْ, لَا تَخَفْ.', 'قُلْتُ، يَقُولُ، لَمْ يَقُلْ، قُلْ'],
    defect: ['Verbs ending in a vowel', 'Defective verbs end in و or ي: مَشَى يَمْشِي (walk), دَعَا يَدْعُو (invite), نَسِيَ يَنْسَى (forget). In the past the root letter comes back before consonant endings: مَشَيْتُ, دَعَوْتُ, نَسِيتُ; “they” is مَشَوْا, دَعَوْا, نَسُوا. In the present the plurals are يَمْشُونَ, يَدْعُونَ (men) and يَمْشِينَ, يَدْعُونَ (women). In the jussive the final long vowel drops: لَمْ يَمْشِ, لَمْ يَنْسَ.', 'مَشَيْنَا، يَمْشُونَ، لَمْ يَمْشِ، اِمْشِ'],
    assim: ['Verbs starting with و', 'Assimilated verbs start with و: وَصَلَ (arrive), وَجَدَ (find), وَضَعَ (put), وَقَفَ (stand), وَعَدَ (promise), وَصَفَ (describe). The و stays in the past (وَصَلْتُ) but drops in the present, jussive and imperative: يَصِلُ, لَمْ يَجِدْ, ضَعْ, قِفْ.', 'وَصَلْتُ، يَصِلُ، ضَعْ'],
    doubled: ['Doubled verbs', 'Doubled verbs have the same second and third root letter, written once with shadda: رَدَّ (reply), مَرَّ (pass), ظَنَّ (think), دَلَّ (show the way), أَحَبَّ (love). Before a past ending with a consonant they split: رَدَدْتُ, مَرَرْنَا, أَحْبَبْتُ, رَدَدْنَ. Otherwise they stay together: رَدَّ, رَدُّوا, يَرُدُّ. The jussive is usually لَمْ يَرُدَّ (or لَمْ يَرْدُدْ).', 'رَدَدْتُ، رَدُّوا، يَرُدُّ، لَمْ يَرُدَّ'],
    hamz: ['Verbs with hamza', 'Verbs with hamza (ء) are regular in their sounds; only the seat of the hamza changes with the vowels around it: سَأَلَ يَسْأَلُ, قَرَأَ يَقْرَأُ, يَقْرَؤُونَ (on و after u), تَقْرَئِينَ (on ي before i). A few are irregular: أَخَذَ and أَكَلَ have short imperatives (خُذْ, كُلْ); جَاءَ is hollow and hamzated: جِئْتُ, يَجِيءُ; رَأَى loses its hamza in the present: يَرَى.', 'سَأَلْتُ، يَقْرَؤُونَ، خُذْ، جِئْتُ، أَرَى']
  },
  data: `
hollow|___ سَيَّارَتِي القَدِيمَةَ.|I sold my old car.|بَاعَ|ana;huwa;hiya;nahnu|ana|بِعْتُ;بَاعَ;بَاعَتْ;بِعْنَا||hollow|سَيَّارَتِي|بَاعَ → بِعْتُ (with i).
hollow|هَلْ ___ لَهُ الحَقِيقَةَ يَا لَيْلَى؟|Did you tell him the truth, Layla?|قَالَ|anta;anti;hiya;ana|anti|قُلْتَ;قُلْتِ;قَالَتْ;قُلْتُ||hollow|يَا لَيْلَى|
hollow|الطُّلَّابُ ___ عِنْدَمَا دَخَلَ المُدِيرُ.|The students stood up when the director came in.|قَامَ|hum;nahnu;huwa;antum|hum|قَامُوا;قُمْنَا;قَامَ;قُمْتُمْ||hollow|الطُّلَّابُ|
hollow|التَّاجِرُ ___ الخُضَارَ فِي السُّوقِ.|The trader sells vegetables at the market.|بَاعَ|huwa;hiya;ana;hum|huwa|يَبِيعُ;تَبِيعُ;أَبِيعُ;يَبِيعُونَ||hollow|التَّاجِرُ|
hollow|لَمْ ___ جَيِّدًا أَمْسِ.|I didn’t sleep well last night.|نَامَ|ind;sub;jus|jus|أَنَامُ;أَنَامَ;أَنَمْ||hollow|لَمْ|In the jussive the ā shortens: لَمْ أَنَمْ.
hollow|مَتَى ___ جَدَّتَكُمْ آخِرَ مَرَّةٍ؟|When did you (all) last visit your grandmother?|زَارَ|antum;hum;nahnu;anta|antum|زُرْتُمْ;زَارُوا;زُرْنَا;زُرْتَ||hollow|جَدَّتَكُمْ|
hollow|لَا ___ مِنَ الامْتِحَانِ.|Don’t be afraid of the exam.|خَافَ|ind;sub;jus|jus|تَخَافُ;تَخَافَ;تَخَفْ||hollow|لَا|
hollow|هِيَ ___ مَلَابِسَهَا القَدِيمَةَ عَلَى الإِنْتَرْنِتِ.|She sells her old clothes online.|بَاعَ|hiya;huwa;ana;nahnu|hiya|تَبِيعُ;يَبِيعُ;أَبِيعُ;نَبِيعُ||hollow|هِيَ|
hollow|النِّسَاءُ ___ إِلَى بُيُوتِهِنَّ.|The women went back to their homes.|عَادَ|hunna;hum;hiya|hunna|عُدْنَ;عَادُوا;عَادَتْ||hollow|النِّسَاءُ|Before ـْنَ the ā shortens: عُدْنَ.
hollow|___ مِنَ النَّوْمِ مُتْعَبًا.|I got up tired.|قَامَ|ana;huwa;nahnu;hum|ana|قُمْتُ;قَامَ;قُمْنَا;قَامُوا||hollow|مُتْعَبًا|
hollow|أُرِيدُ أَنْ ___ لَكَ كُلَّ شَيْءٍ.|I want to tell you everything.|قَالَ|ind;sub;jus|sub|أَقُولُ;أَقُولَ;أَقُلْ||hollow|أَنْ|The subjunctive keeps the long vowel: أَنْ أَقُولَ.
hollow|___ يَا بُنَيَّ، تَأَخَّرْتَ!|Get up, son, you’re late!|قَامَ|anta;anti;antum|anta|قُمْ;قُومِي;قُومُوا||hollow|يَا بُنَيَّ|
hollow|___ فِي هٰذِهِ المَدِينَةِ عِشْرِينَ سَنَةً.|I lived in this city for twenty years.|عَاشَ|ana;huwa;hiya;nahnu|ana|عِشْتُ;عَاشَ;عَاشَتْ;عِشْنَا||hollow||
hollow|كَيْفَ ___ هٰذِهِ الكَلِمَةُ بِالعَرَبِيَّةِ؟|How do you say this word in Arabic?|قَالَ|ind;sub;jus|ind|تُقَالُ;تُقَالَ;تُقَلْ||hollow|كَيْفَ|The passive present: تُقَالُ (is said).
defect|___ عَلَى الشَّاطِئِ سَاعَةً.|We walked on the beach for an hour.|مَشَى|nahnu;hum;hiya;ana|nahnu|مَشَيْنَا;مَشَوْا;مَشَتْ;مَشَيْتُ||defect||
defect|البَنَاتُ ___ إِلَى المَدْرَسَةِ.|The girls walk to school.|مَشَى|hunna;hum;hiya|hunna|يَمْشِينَ;يَمْشُونَ;تَمْشِي||defect|البَنَاتُ|Women in the plural: يَمْشِينَ.
defect|الرِّجَالُ ___ إِلَى المَسْجِدِ.|The men walk to the mosque.|مَشَى|hum;hunna;huwa|hum|يَمْشُونَ;يَمْشِينَ;يَمْشِي||defect|الرِّجَالُ|
defect|___ أَصْدِقَاءَنَا إِلَى العَشَاءِ.|We invited our friends to dinner.|دَعَا|nahnu;hum;huwa;hiya|nahnu|دَعَوْنَا;دَعَوْا;دَعَا;دَعَتْ||defect|أَصْدِقَاءَنَا|
defect|المُتَظَاهِرُونَ ___ إِلَى السَّلَامِ.|The demonstrators are calling for peace.|دَعَا|hum;huwa;hiya|hum|يَدْعُونَ;يَدْعُو;تَدْعُو||defect|المُتَظَاهِرُونَ|
defect|لَمْ ___ شَيْئًا هٰذِهِ المَرَّةَ.|I didn’t forget anything this time.|نَسِيَ|ind;jus|jus|أَنْسَى;أَنْسَ||defect|لَمْ|The final ā drops in the jussive: لَمْ أَنْسَ.
defect|___ مِفْتَاحَكِ فِي السَّيَّارَةِ يَا سَلْمَى.|You left your key in the car, Salma.|نَسِيَ|anti;anta;hiya;ana|anti|نَسِيتِ;نَسِيتَ;نَسِيَتْ;نَسِيتُ||defect|يَا سَلْمَى|
defect|الأَوْلَادُ ___ الكُرَةَ فِي الحَدِيقَةِ.|The boys threw the ball into the garden.|رَمَى|hum;huwa;hiya|hum|رَمَوُا;رَمَى;رَمَتِ||defect|الأَوْلَادُ|رَمَوْا takes a helping u before ال: رَمَوُا الكُرَةَ.
defect|___ صَدِيقِي القَدِيمَ فِي المَطَارِ.|I ran into my old friend at the airport.|لَقِيَ|ana;huwa;hum;hiya|ana|لَقِيتُ;لَقِيَ;لَقُوا;لَقِيَتْ||defect|صَدِيقِي|
defect|هَلْ ___ مَعَنَا إِلَى السُّوقِ يَا هُدَى؟|Are you coming to the market with us, Huda?|أَتَى|anta;anti;huwa;ana|anti|تَأْتِي;تَأْتِينَ;يَأْتِي;آتِي||defect|يَا هُدَى|
defect|لَمْ ___ الضُّيُوفُ بَعْدُ.|The guests haven’t come yet.|أَتَى|ind;sub;jus|jus|يَأْتِي;يَأْتِيَ;يَأْتِ||defect|لَمْ|
defect|___ إِلَى المَدْرَسَةِ يَا أَوْلَادُ!|Walk to school, children!|مَشَى|antum;anta;anti|antum|اِمْشُوا;اِمْشِ;اِمْشِي||defect|يَا أَوْلَادُ|
defect|المُعَلِّمَةُ ___ القِصَّةَ لِلْأَطْفَالِ.|The teacher is telling the children the story.|حَكَى|hiya;huwa;anti;ana|hiya|تَحْكِي;يَحْكِي;تَحْكِينَ;أَحْكِي||defect|المُعَلِّمَةُ|
defect|لَا ___ هٰذَا لِأَحَدٍ.|Don’t tell this to anyone.|حَكَى|ind;sub;jus|jus|تَحْكِي;تَحْكِيَ;تَحْكِ||defect|لَا|
assim|مَتَى ___ الطَّائِرَةُ؟|When does the plane arrive?|وَصَلَ|hiya;huwa;nahnu;ana|hiya|تَصِلُ;يَصِلُ;نَصِلُ;أَصِلُ||assim|الطَّائِرَةُ|و drops in the present: تَصِلُ.
assim|أَيْنَ ___ المَفَاتِيحَ يَا أَبِي؟|Where do you put the keys, Dad?|وَضَعَ|anta;anti;huwa;ana|anta|تَضَعُ;تَضَعِينَ;يَضَعُ;أَضَعُ||assim|يَا أَبِي|
assim|___ الكُتُبَ عَلَى الطَّاوِلَةِ يَا أَحْمَدُ.|Put the books on the table, Ahmad.|وَضَعَ|anta;anti;antum|anta|ضَعْ;ضَعِي;ضَعُوا||assim|يَا أَحْمَدُ|
assim|___ أَنْ أَتَّصِلَ بِكَ غَدًا.|I promise to call you tomorrow.|وَعَدَ|ana;anta;huwa;nahnu|ana|أَعِدُ;تَعِدُ;يَعِدُ;نَعِدُ||assim|أَتَّصِلَ|
assim|لَمْ ___ عَمَلًا حَتَّى الآنَ.|I haven’t found a job yet.|وَجَدَ|ind;sub;jus|jus|أَجِدُ;أَجِدَ;أَجِدْ||assim|لَمْ|
assim|نَحْنُ ___ فِي الطَّابُورِ مُنْذُ سَاعَةٍ.|We’ve been standing in the queue for an hour.|وَقَفَ|nahnu;huwa;antum;ana|nahnu|نَقِفُ;يَقِفُ;تَقِفُونَ;أَقِفُ||assim|نَحْنُ|
assim|___ أُمِّي ابْنَتَهَا بِهَدِيَّةٍ.|Mum promised her daughter a present.|وَعَدَ|hiya;huwa;ana;hum|hiya|وَعَدَتْ;وَعَدَ;وَعَدْتُ;وَعَدُوا||assim|أُمِّي|In the past the و stays: وَعَدَتْ.
assim|هِيَ ___ الطِّفْلَ فِي السَّرِيرِ.|She puts the baby in the cot.|وَضَعَ|hiya;huwa;ana;anti|hiya|تَضَعُ;يَضَعُ;أَضَعُ;تَضَعِينَ||assim|هِيَ|
assim|___ إِلَى المَطَارِ قَبْلَ مَوْعِدِ الطَّائِرَةِ بِسَاعَتَيْنِ.|We got to the airport two hours before the flight.|وَصَلَ|nahnu;hum;hiya;ana|nahnu|وَصَلْنَا;وَصَلُوا;وَصَلَتْ;وَصَلْتُ||assim||
assim|هَلْ ___ الكِتَابَ الَّذِي تَبْحَثِينَ عَنْهُ؟|Did you find the book you were looking for?|وَجَدَ|anti;anta;hiya;ana|anti|وَجَدْتِ;وَجَدْتَ;وَجَدَتْ;وَجَدْتُ||assim|تَبْحَثِينَ|
assim|أَرْجُوكَ أَنْ ___ هُنَا.|Please stop here.|وَقَفَ|ind;sub;jus|sub|تَقِفُ;تَقِفَ;تَقِفْ||assim|أَنْ|
assim|___ لِي مَا حَدَثَ، مِنْ فَضْلِكَ.|Please describe to me what happened.|وَصَفَ|anta;anti;antum|anta|صِفْ;صِفِي;صِفُوا||assim|مِنْ فَضْلِكَ|
doubled|___ عَلَى رِسَالَتِكَ أَمْسِ.|I replied to your message yesterday.|رَدَّ|ana;huwa;hiya;hum|ana|رَدَدْتُ;رَدَّ;رَدَّتْ;رَدُّوا||doubled|رِسَالَتِكَ|Before ـْتُ the doubled letter splits: رَدَدْتُ.
doubled|لَمْ ___ عَلَى رَسَائِلِي.|He didn’t reply to my messages.|رَدَّ|ind;jus|jus|يَرُدُّ;يَرُدَّ||doubled|لَمْ|The jussive is لَمْ يَرُدَّ (also written لَمْ يَرْدُدْ).
doubled|___ أَنَّكَ مَشْغُولٌ.|I thought you were busy.|ظَنَّ|ana;huwa;hiya;hum|ana|ظَنَنْتُ;ظَنَّ;ظَنَّتْ;ظَنُّوا||doubled|أَنَّكَ|
doubled|___ بِجَانِبِ المَسْجِدِ فِي طَرِيقِنَا.|We passed the mosque on our way.|مَرَّ|nahnu;hum;huwa;hiya|nahnu|مَرَرْنَا;مَرُّوا;مَرَّ;مَرَّتْ||doubled|طَرِيقِنَا|
doubled|الأَيَّامُ ___ بِسُرْعَةٍ.|The days go by fast.|مَرَّ|hiya;huwa;hum|hiya|تَمُرُّ;يَمُرُّ;يَمُرُّونَ||doubled|الأَيَّامُ|Days are things: تَمُرُّ.
doubled|___ هٰذِهِ المَدِينَةَ مِنْ أَوَّلِ يَوْمٍ.|I loved this city from the first day.|أَحَبَّ|ana;huwa;hiya;hum|ana|أَحْبَبْتُ;أَحَبَّ;أَحَبَّتْ;أَحَبُّوا||doubled|المَدِينَةَ|أَحَبَّ splits too: أَحْبَبْتُ.
doubled|الطِّفْلُ ___ مِنْ وَاحِدٍ إِلَى عَشَرَةٍ.|The child counts from one to ten.|عَدَّ|huwa;hiya;hum|huwa|يَعُدُّ;تَعُدُّ;يَعُدُّونَ||doubled|الطِّفْلُ|
doubled|هِيَ ___ أَنَّهُ سَيَأْتِي.|She thought he would come.|ظَنَّ|hiya;huwa;ana;hunna|hiya|ظَنَّتْ;ظَنَّ;ظَنَنْتُ;ظَنَنَّ||doubled|هِيَ|
doubled|لَمْ ___ الطُّلَّابُ أَنَّ الامْتِحَانَ صَعْبٌ.|The students didn’t think the exam was hard.|ظَنَّ|ind;jus|jus|يَظُنُّ;يَظُنَّ||doubled|لَمْ|
doubled|النِّسَاءُ ___ عَلَى السُّؤَالِ.|The women answered the question.|رَدَّ|hunna;hum;hiya|hunna|رَدَدْنَ;رَدُّوا;رَدَّتْ||doubled|النِّسَاءُ|
doubled|هَلْ ___ بِأَحَدٍ فِي الطَّرِيقِ؟|Did you pass anyone on the way? (to a man)|مَرَّ|anta;huwa;ana;anti|anta|مَرَرْتَ;مَرَّ;مَرَرْتُ;مَرَرْتِ||doubled|بِأَحَدٍ|
doubled|___ السَّائِحَ عَلَى الطَّرِيقِ إِلَى المَتْحَفِ.|I showed the tourist the way to the museum.|دَلَّ|ana;huwa;hiya;hum|ana|دَلَلْتُ;دَلَّ;دَلَّتْ;دَلُّوا||doubled|السَّائِحَ|
hamz|___ المُعَلِّمَ سُؤَالًا.|I asked the teacher a question.|سَأَلَ|ana;huwa;hiya;hum|ana|سَأَلْتُ;سَأَلَ;سَأَلَتْ;سَأَلُوا||hamz|سُؤَالًا|
hamz|الطُّلَّابُ ___ الأُسْتَاذَ كَثِيرًا.|The students ask the teacher a lot.|سَأَلَ|hum;huwa;hiya|hum|يَسْأَلُونَ;يَسْأَلُ;تَسْأَلُ||hamz|الطُّلَّابُ|
hamz|هُمْ ___ الجَرَائِدَ كُلَّ يَوْمٍ.|They read the newspapers every day.|قَرَأَ|hum;huwa;hiya|hum|يَقْرَؤُونَ;يَقْرَأُ;تَقْرَأُ||hamz|هُمْ|After u the hamza sits on و: يَقْرَؤُونَ.
hamz|___ مِعْطَفَكِ، الجَوُّ بَارِدٌ.|Take your coat, it’s cold. (to a woman)|أَخَذَ|anta;anti;antum|anti|خُذْ;خُذِي;خُذُوا||hamz|مِعْطَفَكِ|أَخَذَ has a short imperative: خُذْ, خُذِي.
hamz|هَلْ ___ الفَطُورَ يَا أَوْلَادُ؟|Have you had breakfast, children?|أَكَلَ|antum;hum;nahnu;anta|antum|أَكَلْتُمْ;أَكَلُوا;أَكَلْنَا;أَكَلْتَ||hamz|يَا أَوْلَادُ|
hamz|___ أَخِي مِنَ السَّفَرِ أَمْسِ.|My brother got back from his trip yesterday.|جَاءَ|huwa;ana;hiya;hum|huwa|جَاءَ;جِئْتُ;جَاءَتْ;جَاؤُوا||hamz|أَخِي|
hamz|___ إِلَى هُنَا لِأَتَعَلَّمَ العَرَبِيَّةَ.|I came here to learn Arabic.|جَاءَ|ana;huwa;nahnu;hiya|ana|جِئْتُ;جَاءَ;جِئْنَا;جَاءَتْ||hamz|لِأَتَعَلَّمَ|جَاءَ is hollow too: جِئْتُ.
hamz|الأَوْلَادُ ___ مُبَكِّرًا.|The children came early.|جَاءَ|hum;huwa;nahnu;hiya|hum|جَاؤُوا;جَاءَ;جِئْنَا;جَاءَتْ||hamz|الأَوْلَادُ|
hamz|هِيَ ___ يَوْمَهَا بِالرِّيَاضَةِ.|She starts her day with exercise.|بَدَأَ|hiya;huwa;ana;anti|hiya|تَبْدَأُ;يَبْدَأُ;أَبْدَأُ;تَبْدَئِينَ||hamz|يَوْمَهَا|
hamz|___ أَنَّكِ مُتْعَبَةٌ.|I can see you’re tired.|رَأَى|ana;anta;huwa;nahnu|ana|أَرَى;تَرَى;يَرَى;نَرَى||hamz|مُتْعَبَةٌ|رَأَى drops the hamza in the present: أَرَى.
hamz|هَلْ يُمْكِنُ أَنْ ___ عَنْ رَأْيِكِ؟|May I ask your opinion?|سَأَلَ|ind;sub;jus|sub|أَسْأَلُ;أَسْأَلَ;أَسْأَلْ||hamz|أَنْ|
hamz|المُوَظَّفُونَ ___ إِجَازَةً لِمُدَّةِ أُسْبُوعٍ.|The employees took a week off.|أَخَذَ|hum;huwa;nahnu;hiya|hum|أَخَذُوا;أَخَذَ;أَخَذْنَا;أَخَذَتْ||hamz|المُوَظَّفُونَ|
`
});
