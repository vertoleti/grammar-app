/* الإعراب · Case endings: nominative, accusative and genitive; كَانَ and its sisters; إِنَّ and its sisters; the five nouns
   (أَبُو, أَبَا, أَبِي); and nouns without tanwin (diptotes). Written fully vowelled; shared/lines.js fades the sentence by level. */
buildLine({
  id: 'ar-case', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    caseend: 'كِتَابٌ، كِتَابًا، كِتَابٍ · Three cases',
    kana: 'كَانَ الجَوُّ حَارًّا · كَانَ and its sisters',
    inna: 'إِنَّ الجَوَّ جَمِيلٌ · إِنَّ and its sisters',
    five: 'أَبُو، أَبَا، أَبِي · The five nouns',
    dipt: 'مَسَاجِدُ، أَحْمَدُ، أَكْبَرُ · Nouns without tanwin'
  },
  levels: { caseend: 'B1', kana: 'B1', inna: 'B1', five: 'B2', dipt: 'B2' },
  opts: {
    nom: { name: 'مَرْفُوع · nominative (ـُ, ـٌ)', use: 'the subject, the predicate of a sentence without a verb, the subject of كَانَ, and the predicate after إِنَّ' },
    acc: { name: 'مَنْصُوب · accusative (ـَ, ـً)', use: 'the object, time and manner words, the predicate after كَانَ, and the subject after إِنَّ' },
    gen: { name: 'مَجْرُور · genitive (ـِ, ـٍ)', use: 'after a preposition, and the second noun of an iḍāfa' },
    trip: { name: 'with tanwin · ordinary noun', use: 'most indefinite nouns: كِتَابٌ, كِتَابًا, كِتَابٍ; and feminine plurals in ـَات (genitive and accusative ـَاتٍ)' },
    dipt: { name: 'مَمْنُوع مِنَ الصَّرْف · no tanwin', use: 'no tanwin, and ـَ instead of ـِ in the genitive: plurals like مَسَاجِد, colours and comparatives (أَحْمَر, أَكْبَر), most names of women, places and foreign names (فَاطِمَة, مِصْر, أَحْمَد)' }
  },
  rules: {
    caseend: ['Three cases', 'Arabic nouns end in a case vowel: ـُ nominative (the subject, and the predicate of a sentence without a verb), ـَ accusative (the object, and words of time and manner), ـِ genitive (after a preposition or as the second noun of an iḍāfa). Indefinite nouns double it as tanwin: ـٌ, ـً (written with an alif), ـٍ. In speech and in pause the endings are often dropped, but they are part of written and formal Arabic.', 'جَاءَ رَجُلٌ. رَأَيْتُ رَجُلًا. تَكَلَّمْتُ مَعَ رَجُلٍ.'],
    kana: ['كَانَ and its sisters', 'كَانَ (was), أَصْبَحَ and صَارَ (became), ظَلَّ (stayed), مَا زَالَ (is still) and لَيْسَ (is not) leave their subject in the nominative but put the predicate in the accusative: كَانَ الجَوُّ حَارًّا. Sound masculine plurals take ـِينَ, feminine plurals ـَاتٍ (with i), duals ـَيْنِ.', 'أَصْبَحَ أَخِي طَبِيبًا. مَا زَالَ الطَّرِيقُ مُغْلَقًا.'],
    inna: ['إِنَّ and its sisters', 'إِنَّ (indeed; after قَالَ: that), أَنَّ (that), لَكِنَّ (but), لَعَلَّ (perhaps), كَأَنَّ (as if) and لَيْتَ (if only) are followed by a noun in the accusative; the predicate stays nominative: إِنَّ الجَوَّ جَمِيلٌ. With a pronoun they take an ending: إِنَّهُ, أَنَّكَ, لَكِنَّنِي.', 'أَعْرِفُ أَنَّ المُدِيرَ مَشْغُولٌ.'],
    five: ['The five nouns', 'أَب (father), أَخ (brother), حَم (father-in-law), فُو (mouth) and ذُو (owner of, having) show their case with a long vowel when they are the first noun of an iḍāfa or take an ending other than “my”: أَبُو nominative, أَبَا accusative, أَبِي genitive: جَاءَ أَبُو خَالِدٍ, رَأَيْتُ أَبَا خَالِدٍ, مَعَ أَبِي خَالِدٍ. ذُو means “having”: رَجُلٌ ذُو خِبْرَةٍ.', 'أَخُوكَ، أَخَاكَ، أَخِيكَ'],
    dipt: ['Nouns without tanwin', 'Some nouns never take tanwin and use ـَ for the genitive: broken plurals of the patterns مَفَاعِل, فَعَائِل, فُعَلَاء, أَفْعِلَاء (مَسَاجِد, حَدَائِق, زُمَلَاء); colours and comparatives on أَفْعَل (أَحْمَر, أَكْبَر); feminine names and most names of places (فَاطِمَة, مَكَّة, مِصْر); and foreign names (بَارِيس, إِبْرَاهِيم). With ال or in an iḍāfa they behave normally: فِي المَسَاجِدِ.', 'صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ. تَكَلَّمْتُ مَعَ أَحْمَدَ.']
  },
  data: `
caseend|هٰذَا ___.|This is a book.|كِتَاب|nom;acc;gen|nom|كِتَابٌ;كِتَابًا;كِتَابٍ||caseend|هٰذَا|The predicate of a sentence without a verb: nominative.
caseend|اشْتَرَيْتُ ___ أَمْسِ.|I bought a book yesterday.|كِتَاب|nom;acc;gen|acc|كِتَابٌ;كِتَابًا;كِتَابٍ||caseend|اشْتَرَيْتُ|The object: accusative.
caseend|قَرَأْتُ فِي ___ عَنْ مِصْرَ.|I read about Egypt in a book.|كِتَاب|nom;acc;gen|gen|كِتَابٌ;كِتَابًا;كِتَابٍ||caseend|فِي|After a preposition: genitive.
caseend|رَأَيْتُ ___ فِي الشَّارِعِ.|I saw a man in the street.|رَجُل|nom;acc;gen|acc|رَجُلٌ;رَجُلًا;رَجُلٍ||caseend|رَأَيْتُ|
caseend|جَاءَ ___ إِلَى البَابِ.|A man came to the door.|رَجُل|nom;acc;gen|nom|رَجُلٌ;رَجُلًا;رَجُلٍ||caseend|جَاءَ|The subject: nominative.
caseend|تَكَلَّمْتُ مَعَ ___ مِنْ تُونِسَ.|I talked with a man from Tunisia.|رَجُل|nom;acc;gen|gen|رَجُلٌ;رَجُلًا;رَجُلٍ||caseend|مَعَ|
caseend|أَشْرَبُ ___ قَهْوَةٍ كُلَّ صَبَاحٍ.|I drink a cup of coffee every morning.|فِنْجَان|nom;acc;gen|acc|فِنْجَانُ;فِنْجَانَ;فِنْجَانِ||caseend|أَشْرَبُ|The object, and first noun of an iḍāfa: ـَ without tanwin.
caseend|المُدِيرُ ___ اليَوْمَ.|The manager is busy today.|مَشْغُول|nom;acc;gen|nom|مَشْغُولٌ;مَشْغُولًا;مَشْغُولٍ||caseend|المُدِيرُ|
caseend|ذَهَبْتُ إِلَى ___ الكَبِيرِ.|I went to the big market.|سُوق|nom;acc;gen|gen|السُّوقُ;السُّوقَ;السُّوقِ||caseend|إِلَى|
caseend|كَتَبَ ___ رِسَالَةً إِلَى أُمِّهِ.|The student wrote a letter to his mother.|طَالِب|nom;acc;gen|nom|الطَّالِبُ;الطَّالِبَ;الطَّالِبِ||caseend|كَتَبَ|The subject comes after the verb, still nominative.
caseend|سَاعَدَ المُعَلِّمُ ___.|The teacher helped the student.|طَالِب|nom;acc;gen|acc|الطَّالِبُ;الطَّالِبَ;الطَّالِبِ||caseend|سَاعَدَ|المُعَلِّمُ is the subject; the student is the object.
caseend|نِمْتُ ___ كَامِلَةً.|I slept a whole hour.|سَاعَة|nom;acc;gen|acc|سَاعَةٌ;سَاعَةً;سَاعَةٍ||caseend|كَامِلَةً|How long: accusative.
caseend|رَجَعَ مِنَ المَدْرَسَةِ ___.|He came back from school happy.|سَعِيد|nom;acc;gen|acc|سَعِيدٌ;سَعِيدًا;سَعِيدٍ||caseend|رَجَعَ|How he came back (الحَال): accusative.
caseend|شُكْرًا ___!|Thank you very much!|جَزِيل|nom;acc;gen|acc|جَزِيلٌ;جَزِيلًا;جَزِيلٍ||caseend|شُكْرًا|The adjective agrees with شُكْرًا (accusative).
caseend|هٰذِهِ سَيَّارَةُ ___.|This is the doctor’s car.|طَبِيب|nom;acc;gen|gen|الطَّبِيبُ;الطَّبِيبَ;الطَّبِيبِ||caseend|سَيَّارَةُ|The second noun of an iḍāfa: genitive.
caseend|أَعْطَيْتُ ___ هَدِيَّةً.|I gave the boy a present.|وَلَد|nom;acc;gen|acc|الوَلَدُ;الوَلَدَ;الوَلَدِ||caseend|أَعْطَيْتُ|أَعْطَى has two objects, both accusative.
caseend|هَلْ هُنَاكَ ___ قَرِيبٌ؟|Is there a restaurant nearby?|مَطْعَم|nom;acc;gen|nom|مَطْعَمٌ;مَطْعَمًا;مَطْعَمٍ||caseend|هُنَاكَ|After هُنَاكَ (there is) the noun is the subject: nominative.
caseend|عِنْدِي ___ كَثِيرٌ هٰذَا الأُسْبُوعَ.|I have a lot of work this week.|عَمَل|nom;acc;gen|nom|عَمَلٌ;عَمَلًا;عَمَلٍ||caseend|عِنْدِي|What you have is the subject: nominative.
caseend|لَيْسَ عِنْدِي ___.|I have no money.|مَال|nom;acc;gen|nom|مَالٌ;مَالًا;مَالٍ||caseend|لَيْسَ عِنْدِي|Here مَالٌ is the subject of لَيْسَ, so it stays nominative.
caseend|سَافَرْنَا ___ بَعْدَ العِيدِ.|We travelled a week after the Eid.|أُسْبُوع|nom;acc;gen|acc|أُسْبُوعٌ;أُسْبُوعًا;أُسْبُوعٍ||caseend|بَعْدَ العِيدِ|
kana|كَانَ الجَوُّ ___.|The weather was hot.|حَارّ|nom;acc|acc|حَارٌّ;حَارًّا||kana|كَانَ|The predicate of كَانَ: accusative.
kana|أَصْبَحَ أَخِي ___.|My brother became a doctor.|طَبِيب|nom;acc|acc|طَبِيبٌ;طَبِيبًا||kana|أَصْبَحَ|
kana|مَا زَالَ الطَّرِيقُ ___.|The road is still closed.|مُغْلَق|nom;acc|acc|مُغْلَقٌ;مُغْلَقًا||kana|مَا زَالَ|
kana|صَارَتِ المَدِينَةُ ___ جِدًّا.|The city has become very crowded.|مُزْدَحِم|nom;acc|acc|مُزْدَحِمَةٌ;مُزْدَحِمَةً||kana|صَارَتِ|
kana|لَيْسَ الامْتِحَانُ ___.|The exam isn’t hard.|صَعْب|nom;acc|acc|صَعْبٌ;صَعْبًا||kana|لَيْسَ|
kana|كَانَ ___ مَرِيضًا.|The child was ill.|طِفْل|nom;acc;gen|nom|الطِّفْلُ;الطِّفْلَ;الطِّفْلِ||kana|مَرِيضًا|The subject of كَانَ stays nominative.
kana|كَانَتِ الأَسْعَارُ ___.|Prices were low.|مُنْخَفِض|nom;acc|acc|مُنْخَفِضَةٌ;مُنْخَفِضَةً||kana|كَانَتِ|
kana|أَصْبَحَ ___ صَدِيقَيْنِ.|The two men became friends.|رَجُلَانِ|nom;acc|nom|الرَّجُلَانِ;الرَّجُلَيْنِ||kana|صَدِيقَيْنِ|The subject (nominative dual ـَانِ); the predicate صَدِيقَيْنِ is accusative.
kana|كَانُوا ___ فِي الصَّفِّ.|They were present in class.|حَاضِر|nom;acc|acc|حَاضِرُونَ;حَاضِرِينَ||kana|كَانُوا|A masculine plural predicate: ـِينَ.
kana|مَا زِلْتُ ___.|I’m still a student.|طَالِب|nom;acc|acc|طَالِبٌ;طَالِبًا||kana|مَا زِلْتُ|
kana|أَصْبَحَتِ العَرَبِيَّةُ ___ لِي.|Arabic has become easier for me.|أَسْهَل|nom;acc|acc|أَسْهَلُ;أَسْهَلَ||kana|أَصْبَحَتِ|أَسْهَل takes no tanwin: accusative ـَ.
kana|كَانَ المُدِيرُ ___ مِنَ النَّتَائِجِ.|The manager was angry about the results.|غَاضِب|nom;acc|acc|غَاضِبٌ;غَاضِبًا||kana|كَانَ|
kana|ظَلَّ الطَّقْسُ ___ طَوَالَ الأُسْبُوعِ.|The weather stayed cold all week.|بَارِد|nom;acc|acc|بَارِدٌ;بَارِدًا||kana|ظَلَّ|
kana|لَيْسَتِ الطَّالِبَاتُ ___.|The students (women) aren’t here.|حَاضِر|nom;acc|acc|حَاضِرَاتٌ;حَاضِرَاتٍ||kana|لَيْسَتِ|Feminine plurals take ـِ (ـَاتٍ) in the accusative.
inna|إِنَّ ___ جَمِيلٌ اليَوْمَ.|The weather really is beautiful today.|جَوّ|nom;acc|acc|الجَوُّ;الجَوَّ||inna|إِنَّ|After إِنَّ: the subject is accusative.
inna|إِنَّ الجَوَّ ___ اليَوْمَ.|The weather really is beautiful today.|جَمِيل|nom;acc|nom|جَمِيلٌ;جَمِيلًا||inna|إِنَّ الجَوَّ|The predicate after إِنَّ stays nominative.
inna|أَعْرِفُ أَنَّ ___ مَشْغُولٌ.|I know the manager is busy.|مُدِير|nom;acc|acc|المُدِيرُ;المُدِيرَ||inna|أَنَّ|
inna|أُرِيدُ السَّفَرَ، لَكِنَّ ___ غَالِيَةٌ.|I want to travel, but the tickets are expensive.|تَذَاكِر|nom;acc|acc|التَّذَاكِرُ;التَّذَاكِرَ||inna|لَكِنَّ|
inna|لَعَلَّ ___ يَصِلُ اليَوْمَ.|Perhaps the parcel will arrive today.|طَرْد|nom;acc|acc|الطَّرْدُ;الطَّرْدَ||inna|لَعَلَّ|
inna|فِي الفَجْرِ كَأَنَّ ___ نَائِمَةٌ.|At dawn it’s as if the city is asleep.|مَدِينَة|nom;acc|acc|المَدِينَةُ;المَدِينَةَ||inna|كَأَنَّ|
inna|إِنَّ ___ مُجْتَهِدُونَ.|The students are hard-working.|طُلَّاب|nom;acc|acc|الطُّلَّابُ;الطُّلَّابَ||inna|إِنَّ|
inna|سَمِعْتُ أَنَّ ___ مُتَزَوِّجَانِ.|I heard the two teachers are married.|مُدَرِّسَانِ|nom;acc|acc|المُدَرِّسَانِ;المُدَرِّسَيْنِ||inna|أَنَّ|A dual after أَنَّ: ـَيْنِ.
inna|إِنَّ المُهَنْدِسِينَ ___.|The engineers are busy.|مَشْغُول|nom;acc|nom|مَشْغُولُونَ;مَشْغُولِينَ||inna|إِنَّ المُهَنْدِسِينَ|
inna|لَيْتَ ___ أَطْوَلُ!|If only the holiday were longer!|عُطْلَة|nom;acc|acc|العُطْلَةُ;العُطْلَةَ||inna|لَيْتَ|
inna|قَالَ إِنَّ ___ سَيُسَافِرُ غَدًا.|He said his brother will travel tomorrow.|أَخُوهُ|nom;acc|acc|أَخُوهُ;أَخَاهُ||inna|قَالَ إِنَّ|After قَالَ, “that” is إِنَّ. أَخ is one of the five nouns: accusative أَخَاهُ.
inna|إِنَّ ___ فِي الصَّحْرَاءِ قَلِيلٌ.|Water in the desert is scarce.|مَاء|nom;acc|acc|المَاءُ;المَاءَ||inna|إِنَّ|
inna|إِنَّ الطَّالِبَاتِ ___.|The students (women) are clever.|ذَكِيّ|nom;acc|nom|ذَكِيَّاتٌ;ذَكِيَّاتٍ||inna|إِنَّ الطَّالِبَاتِ|
inna|أَظُنُّ أَنَّ ___ صَحِيحَةٌ.|I think the news is true.|أَخْبَار|nom;acc|acc|الأَخْبَارُ;الأَخْبَارَ||inna|أَنَّ|
five|جَاءَ ___ خَالِدٍ.|Khalid’s father came.|أَب|nom;acc;gen|nom|أَبُو;أَبَا;أَبِي||five|جَاءَ|The subject: أَبُو.
five|رَأَيْتُ ___ مُحَمَّدٍ فِي المَسْجِدِ.|I saw Muhammad’s father at the mosque.|أَب|nom;acc;gen|acc|أَبُو;أَبَا;أَبِي||five|رَأَيْتُ|The object: أَبَا.
five|سَلِّمْ عَلَى ___ سَامِي.|Say hello to Sami’s father.|أَب|nom;acc;gen|gen|أَبُو;أَبَا;أَبِي||five|عَلَى|After a preposition: أَبِي.
five|هٰذَا ___.|This is your brother.|أَخ|nom;acc;gen|nom|أَخُوكَ;أَخَاكَ;أَخِيكَ||five|هٰذَا|
five|أُحِبُّ ___ كَثِيرًا.|I like your brother a lot.|أَخ|nom;acc;gen|acc|أَخُوكَ;أَخَاكَ;أَخِيكَ||five|أُحِبُّ|
five|ذَهَبْتُ إِلَى السُّوقِ مَعَ ___.|I went to the market with your brother.|أَخ|nom;acc;gen|gen|أَخُوكَ;أَخَاكَ;أَخِيكَ||five|مَعَ|
five|هُوَ رَجُلٌ ___ خِبْرَةٍ.|He is a man of experience.|ذُو|nom;acc;gen|nom|ذُو;ذَا;ذِي||five|رَجُلٌ|ذُو agrees in case with رَجُلٌ.
five|نَحْتَاجُ إِلَى مُوَظَّفٍ ___ خِبْرَةٍ.|We need an experienced employee.|ذُو|nom;acc;gen|gen|ذُو;ذَا;ذِي||five|مُوَظَّفٍ|
five|قَابَلْتُ رَجُلًا ___ أَخْلَاقٍ عَالِيَةٍ.|I met a man of high morals.|ذُو|nom;acc;gen|acc|ذُو;ذَا;ذِي||five|رَجُلًا|
five|كَانَ ___ يَعْمَلُ فِي التِّجَارَةِ.|His father worked in trade.|أَب|nom;acc;gen|nom|أَبُوهُ;أَبَاهُ;أَبِيهِ||five|كَانَ|The subject of كَانَ: nominative.
five|زُرْنَا ___ فِي المُسْتَشْفَى.|We visited her father in hospital.|أَب|nom;acc;gen|acc|أَبُوهَا;أَبَاهَا;أَبِيهَا||five|زُرْنَا|
five|هٰذِهِ سَيَّارَةُ ___.|This is his brother’s car.|أَخ|nom;acc;gen|gen|أَخُوهُ;أَخَاهُ;أَخِيهِ||five|سَيَّارَةُ|
dipt|صَلَّيْتُ فِي ___ كَثِيرَةٍ فِي القَاهِرَةِ.|I prayed in many mosques in Cairo.|مَسَاجِد|dipt;trip|dipt|مَسَاجِدَ;مَسَاجِدٍ||dipt|فِي|مَسَاجِد takes no tanwin: genitive ـَ.
dipt|تَكَلَّمْتُ مَعَ ___ أَمْسِ.|I talked with Ahmad yesterday.|أَحْمَد|dipt;trip|dipt|أَحْمَدَ;أَحْمَدٍ||dipt|مَعَ|
dipt|سَافَرْتُ إِلَى ___ لِلْعُمْرَةِ.|I travelled to Mecca for the Umrah.|مَكَّة|dipt;trip|dipt|مَكَّةَ;مَكَّةٍ||dipt|إِلَى|
dipt|هٰذَا البَيْتُ ___ مِنْ بَيْتِنَا.|This house is bigger than ours.|أَكْبَر|dipt;trip|dipt|أَكْبَرُ;أَكْبَرٌ||dipt|مِنْ|
dipt|لَبِسَتْ فُسْتَانًا ___.|She wore a red dress.|أَحْمَر|dipt;trip|dipt|أَحْمَرَ;أَحْمَرًا||dipt|فُسْتَانًا|
dipt|قَرَأْتُ ___ كَثِيرَةً لِنَجِيبِ مَحْفُوظ.|I’ve read many novels by Naguib Mahfouz.|رِوَايَات|dipt;trip|trip|رِوَايَاتَ;رِوَايَاتٍ||dipt|قَرَأْتُ|رِوَايَات is an ordinary feminine plural: accusative ـَاتٍ.
dipt|مَرَرْنَا بِـ___ جَمِيلَةٍ.|We walked past beautiful gardens.|حَدَائِق|dipt;trip|dipt|حَدَائِقَ;حَدَائِقٍ||dipt|جَمِيلَةٍ|
dipt|هٰذِهِ رِسَالَةٌ مِنْ ___.|This is a letter from Fatima.|فَاطِمَة|dipt;trip|dipt|فَاطِمَةَ;فَاطِمَةٍ||dipt|مِنْ|
dipt|عَاشَ فِي ___ عِدَّةَ سَنَوَاتٍ.|He lived in Paris for several years.|بَارِيس|dipt;trip|dipt|بَارِيسَ;بَارِيسٍ||dipt|عَاشَ فِي|
dipt|تَكَلَّمْتُ مَعَ ___ فِي العَمَلِ.|I talked with colleagues at work.|زُمَلَاء|dipt;trip|dipt|زُمَلَاءَ;زُمَلَاءٍ||dipt|مَعَ|
dipt|فِي السُّوقِ ___ رَخِيصَةٌ.|There are cheap things at the market.|أَشْيَاء|dipt;trip|dipt|أَشْيَاءُ;أَشْيَاءٌ||dipt|رَخِيصَةٌ|
dipt|تَعَشَّيْنَا فِي ___ قَدِيمٍ.|We had dinner in an old restaurant.|مَطْعَم|dipt;trip|trip|مَطْعَمَ;مَطْعَمٍ||dipt|قَدِيمٍ|An ordinary noun: genitive ـٍ.
dipt|هُوَ مِنْ ___.|He’s from Egypt.|مِصْر|dipt;trip|dipt|مِصْرَ;مِصْرٍ||dipt|مِنْ|
dipt|فِي ___ الكَبِيرَةِ مَكْتَبَاتٌ.|There are libraries in the big schools.|مَدَارِس|dipt;trip|trip|المَدَارِسَ;المَدَارِسِ||dipt|الكَبِيرَةِ|With ال a diptote takes the normal genitive ـِ.
`
});
