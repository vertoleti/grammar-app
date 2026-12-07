/* الجمع والمثنى · Plural and dual: sound plurals (ـُونَ, ـِينَ, ـَات), broken plurals, the dual in verbs and pronouns,
   and collective nouns (تُفَّاح, تُفَّاحَة). Written fully vowelled; shared/lines.js fades by level. */
buildLine({
  id: 'ar-plur', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    sound: 'مُهَنْدِسُونَ، مُهَنْدِسِينَ، سَيَّارَاتٌ · Sound plurals',
    broken: 'كُتُبٌ، بُيُوتٌ، أَوْلَادٌ · Broken plurals',
    dual: 'هُمَا، يَكْتُبَانِ، ذَهَبَتَا · The dual',
    coll: 'تُفَّاحٌ، تُفَّاحَةٌ · Collective nouns'
  },
  levels: { sound: 'A2', broken: 'A2', dual: 'B1', coll: 'B1' },
  opts: {
    mnom: { name: 'ـُونَ · masculine plural, nominative', use: 'men or a mixed group, as subject: المُهَنْدِسُونَ' },
    macc: { name: 'ـِينَ · masculine plural, accusative/genitive', use: 'as object or after a preposition: قَابَلْتُ المُهَنْدِسِينَ' },
    fpl: { name: 'ـَاتٌ · feminine plural', use: 'women, most nouns in ـة, and many loanwords and long nouns: سَيَّارَاتٌ, اجْتِمَاعَاتٌ' },
    fuul: { name: 'فُعُول', use: 'بَيْت → بُيُوت, دَرْس → دُرُوس, شَهْر → شُهُور' },
    fuul_: { name: 'فُعُل', use: 'كِتَاب → كُتُب, مَدِينَة → مُدُن' },
    afaal: { name: 'أَفْعَال', use: 'وَلَد → أَوْلَاد, قَلَم → أَقْلَام, يَوْم → أَيَّام, سُوق → أَسْوَاق' },
    afful: { name: 'أَفْعُل', use: 'شَهْر → أَشْهُر (also شُهُور), نَهْر → أَنْهُر' },
    fial: { name: 'فِعَال', use: 'رَجُل → رِجَال, كَبِير → كِبَار, جَبَل → جِبَال' },
    fuaal: { name: 'فُعَّال', use: 'طَالِب → طُلَّاب, عَامِل → عُمَّال' },
    mafail: { name: 'مَفَاعِل', use: 'مَدْرَسَة → مَدَارِس, مَكْتَب → مَكَاتِب, مَسْجِد → مَسَاجِد' },
    fawail: { name: 'فَوَاعِل', use: 'شَارِع → شَوَارِع' },
    afila: { name: 'أَفْعِلَاء', use: 'صَدِيق → أَصْدِقَاء, غَنِيّ → أَغْنِيَاء' },
    du: { name: 'المُثَنَّى · dual', use: 'exactly two: هُمَا, يَكْتُبَانِ, كَتَبَا, كَتَبَتَا, مُتْعَبَانِ' },
    sg: { name: 'المُفْرَد · singular', use: 'one; and a verb before its subject: الْتَقَى الرَّئِيسَانِ' },
    pl: { name: 'الجَمْع · plural', use: 'three or more' },
    coll: { name: 'اسْم الجِنْس · collective', use: 'the thing in general or as a mass, grammatically masculine singular: أُحِبُّ التُّفَّاحَ' },
    unit: { name: 'اسْم الوَحْدَة · one piece (ـة)', use: 'one of them, with ـة: تُفَّاحَةٌ (an apple)' }
  },
  rules: {
    sound: ['Sound plurals', 'Words for men and people (often participles and nisbas) take ـُونَ as subject and ـِينَ as object or after a preposition: المُهَنْدِسُونَ, قَابَلْتُ المُهَنْدِسِينَ. A mixed group of men and women is masculine. Words for women and most nouns in ـة take ـَات: مُعَلِّمَات, سَيَّارَات; so do many long nouns and loanwords, even masculine ones: اجْتِمَاع → اجْتِمَاعَات, فِيلْم → أَفْلَام (but تِلِفُون → تِلِفُونَات).', 'المُعَلِّمُونَ وَالمُعَلِّمَاتُ، قَابَلْتُ اللَّاعِبِينَ'],
    broken: ['Broken plurals', 'Most nouns for things, and many for people, form the plural by changing their vowels around the root: كِتَاب → كُتُب, بَيْت → بُيُوت, وَلَد → أَوْلَاد, مَدْرَسَة → مَدَارِس. There are patterns but no rule for which noun takes which, so learn the plural with the word. Remember that plurals of things are feminine singular for agreement: البُيُوتُ قَدِيمَةٌ.', 'كُتُب، بُيُوت، أَوْلَاد، رِجَال، طُلَّاب، مَدَارِس، شَوَارِع، أَصْدِقَاء'],
    dual: ['The dual', 'Two of anything have their own forms: nouns and adjectives in ـَانِ / ـَيْنِ (طَالِبَانِ مُتْعَبَانِ), the pronouns هُمَا (they two) and أَنْتُمَا (you two), verbs in ـَا (past: كَتَبَا, feminine كَتَبَتَا) and ـَانِ (present: يَكْتُبَانِ, تَكْتُبَانِ). A verb before a dual subject stays singular: الْتَقَى الرَّئِيسَانِ.', 'الطَّالِبَانِ يَدْرُسَانِ. البِنْتَانِ ذَهَبَتَا. هُمَا صَدِيقَانِ.'],
    coll: ['Collective nouns', 'Fruit, trees, animals and some foods have a collective noun for the thing in general (تُفَّاح apples, شَجَر trees, بَيْض eggs, سَمَك fish), which is masculine singular. Add ـة for one piece: تُفَّاحَة (an apple), and ـَات for a counted number of pieces: ثَلَاثُ تُفَّاحَاتٍ. Some have a broken plural for kinds or large numbers: أَشْجَار, أَسْمَاك.', 'أُحِبُّ التُّفَّاحَ. أَكَلْتُ تُفَّاحَةً. اشْتَرَيْتُ ثَلَاثَ تُفَّاحَاتٍ.']
  },
  data: `
sound|فِي الشَّرِكَةِ ___ كَثِيرُونَ.|There are many engineers in the company.|مُهَنْدِس|mnom;macc;fpl|mnom|مُهَنْدِسُونَ;مُهَنْدِسِينَ;مُهَنْدِسَاتٌ||sound|كَثِيرُونَ|The subject of the sentence: ـُونَ.
sound|قَابَلْتُ ___ فِي المُؤْتَمَرِ.|I met the engineers at the conference.|مُهَنْدِس|mnom;macc;fpl|macc|المُهَنْدِسُونَ;المُهَنْدِسِينَ;المُهَنْدِسَاتِ||sound|قَابَلْتُ|The object: ـِينَ.
sound|فِي مَدْرَسَتِنَا عَشْرُ ___.|There are ten women teachers in our school.|مُعَلِّمَة|mnom;macc;fpl|fpl|مُعَلِّمُونَ;مُعَلِّمِينَ;مُعَلِّمَاتٍ||sound|عَشْرُ|
sound|شَكَرَ المُدِيرُ ___.|The manager thanked the staff.|مُوَظَّف|mnom;macc;fpl|macc|المُوَظَّفُونَ;المُوَظَّفِينَ;المُوَظَّفَاتِ||sound|شَكَرَ|A mixed group is masculine.
sound|___ يَعْمَلُونَ بِجِدٍّ.|The farmers work hard.|فَلَّاح|mnom;macc;fpl|mnom|الفَلَّاحُونَ;الفَلَّاحِينَ;الفَلَّاحَاتُ||sound|يَعْمَلُونَ|
sound|فِي الشَّارِعِ ___ كَثِيرَةٌ.|There are a lot of cars in the street.|سَيَّارَة|mnom;macc;fpl|fpl|سَيَّارُونَ;سَيَّارِينَ;سَيَّارَاتٌ||sound|كَثِيرَةٌ|
sound|تَكَلَّمْتُ مَعَ ___ بَعْدَ المُبَارَاةِ.|I talked with the players after the match.|لَاعِب|mnom;macc;fpl|macc|اللَّاعِبُونَ;اللَّاعِبِينَ;اللَّاعِبَاتُ||sound|مَعَ|After a preposition: ـِينَ (genitive).
sound|عِنْدِي ثَلَاثَةُ ___ اليَوْمَ.|I have three meetings today.|اجْتِمَاع|mnom;macc;fpl|fpl|اجْتِمَاعُونَ;اجْتِمَاعِينَ;اجْتِمَاعَاتٍ||sound|ثَلَاثَةُ|Many masculine nouns for things take ـَات.
sound|___ المِصْرِيُّونَ مَشْهُورُونَ.|Egyptian actors are famous.|مُمَثِّل|mnom;macc;fpl|mnom|المُمَثِّلُونَ;المُمَثِّلِينَ;المُمَثِّلَاتُ||sound|المِصْرِيُّونَ|
sound|رَأَيْتُ ___ فِي المَطْعَمِ.|I saw the musicians in the restaurant.|مُوسِيقِيّ|mnom;macc;fpl|macc|المُوسِيقِيُّونَ;المُوسِيقِيِّينَ;المُوسِيقِيَّاتِ||sound|رَأَيْتُ|
sound|___ تَبْدَأُ غَدًا.|The exams start tomorrow.|امْتِحَان|mnom;macc;fpl|fpl|الامْتِحَانُونَ;الامْتِحَانِينَ;الامْتِحَانَاتُ||sound|تَبْدَأُ|
sound|هٰؤُلَاءِ ___ مِنَ اليَمَنِ.|These are women teachers from Yemen.|مُدَرِّسَة|mnom;macc;fpl|fpl|مُدَرِّسُونَ;مُدَرِّسِينَ;مُدَرِّسَاتٌ||sound|هٰؤُلَاءِ|
sound|كَانَ ___ مُتْعَبِينَ.|The volunteers were tired.|مُتَطَوِّع|mnom;macc;fpl|mnom|المُتَطَوِّعُونَ;المُتَطَوِّعِينَ;المُتَطَوِّعَاتُ||sound|كَانَ|The subject of كَانَ stays nominative; only the word after it (مُتْعَبِينَ) is accusative.
sound|إِنَّ ___ سُعَدَاءُ بِالرِّحْلَةِ.|The travellers are happy with the trip.|مُسَافِر|mnom;macc;fpl|macc|المُسَافِرُونَ;المُسَافِرِينَ;المُسَافِرَاتِ||sound|إِنَّ|After إِنَّ the subject is accusative: ـِينَ.|B1
sound|يَبْحَثُ المَطْعَمُ عَنْ ___ جُدُدٍ.|The restaurant is looking for new waiters.|نَادِل|mnom;macc;fpl|macc|نَادِلُونَ;نَادِلِينَ;نَادِلَاتٍ||sound|عَنْ|After عَنْ: genitive ـِينَ.
broken|فِي حَقِيبَتِي ___ كَثِيرَةٌ.|There are a lot of books in my bag.|كِتَاب|fuul_;fpl;afaal|fuul_|كُتُبٌ;كِتَابَاتٌ;أَكْتَابٌ||broken|كَثِيرَةٌ|كِتَابَات means “writings”.
broken|فِي القَرْيَةِ ___ قَدِيمَةٌ.|There are old houses in the village.|بَيْت|fuul;afaal;fpl|fuul|بُيُوتٌ;أَبْيَاتٌ;بَيْتَاتٌ||broken|قَدِيمَةٌ|أَبْيَات is the plural of بَيْت meaning a line of poetry.
broken|___ يَلْعَبُونَ فِي الشَّارِعِ.|The boys are playing in the street.|وَلَد|afaal;fuul;fpl|afaal|الأَوْلَادُ;الوُلُودُ;الوَلَدَاتُ||broken|يَلْعَبُونَ|
broken|فِي المَقْهَى ___ كَثِيرُونَ.|There are many men in the café.|رَجُل|fial;afaal;mnom|fial|رِجَالٌ;أَرْجَالٌ;رَجُلُونَ||broken|المَقْهَى|
broken|زُرْتُ ___ كَثِيرَةً فِي سُورِيَا.|I visited many cities in Syria.|مَدِينَة|fuul_;fpl;afaal|fuul_|مُدُنًا;مَدِينَاتٍ;أَمْدَانًا||broken|زُرْتُ|
broken|جَاءَ ___ إِلَى المُحَاضَرَةِ.|Students came to the lecture.|طَالِب|fuaal;mnom;afaal|fuaal|طُلَّابٌ;طَالِبُونَ;أَطْلَابٌ||broken|المُحَاضَرَةِ|
broken|هٰذِهِ ___ سَهْلَةٌ.|These lessons are easy.|دَرْس|fuul;afaal;fpl|fuul|الدُّرُوسُ;الأَدْرَاسُ;الدَّرْسَاتُ||broken|سَهْلَةٌ|
broken|لِي ___ فِي كُلِّ مَكَانٍ.|I have friends everywhere.|صَدِيق|afila;mnom;fuul_|afila|أَصْدِقَاءُ;صَدِيقُونَ;صُدُقٌ||broken|كُلِّ مَكَانٍ|
broken|___ هُنَا ضَيِّقَةٌ.|The streets here are narrow.|شَارِع|fawail;fpl;fuul|fawail|الشَّوَارِعُ;الشَّارِعَاتُ;الشُّرُوعُ||broken|ضَيِّقَةٌ|
broken|فِي حَيِّنَا ثَلَاثُ ___.|There are three schools in our area.|مَدْرَسَة|mafail;fpl;fuul_|mafail|مَدَارِسَ;مَدْرَسَاتٍ;مُدُرُسٍ||broken|ثَلَاثُ|مَدَارِس has no tanwin; its genitive ends in a: مَدَارِسَ.
broken|___ مُزْدَحِمَةٌ قَبْلَ العِيدِ.|The markets are crowded before the Eid.|سُوق|afaal;fpl;fuul|afaal|الأَسْوَاقُ;السُّوقَاتُ;السُّيُوقُ||broken|مُزْدَحِمَةٌ|
broken|___ يَبْنُونَ جِسْرًا جَدِيدًا.|The workers are building a new bridge.|عَامِل|fuaal;mnom;fawail|fuaal|العُمَّالُ;العَامِلُونَ;العَوَامِلُ||broken|يَبْنُونَ|العَامِلُونَ is also right; العَوَامِل means “factors”.|A2|العَامِلُونَ
broken|___ مُغْلَقَةٌ يَوْمَ السَّبْتِ.|The offices are closed on Saturday.|مَكْتَب|mafail;fpl;afaal|mafail|المَكَاتِبُ;المَكْتَبَاتُ;الأَكْتَابُ||broken|مُغْلَقَةٌ|المَكْتَبَات are libraries or bookshops (from مَكْتَبَة).
broken|هَلْ عِنْدَكَ ___؟|Have you got any pens?|قَلَم|afaal;fuul;fpl|afaal|أَقْلَامٌ;قُلُومٌ;قَلَمَاتٌ||broken|عِنْدَكَ|
broken|هٰذَا الفِيلْمُ ___ فَقَطْ.|This film is for adults only.|كَبِير|fial;macc;afaal|fial|لِلْكِبَارِ;لِلْكَبِيرِينَ;لِلْأَكْبَارِ||broken|الفِيلْمُ|
broken|فِي القَاهِرَةِ ___ كَثِيرَةٌ.|There are many universities in Cairo.|جَامِعَة|fpl;fawail;fuul|fpl|جَامِعَاتٌ;جَوَامِعُ;جُمُوعٌ||broken|كَثِيرَةٌ|جَوَامِع are mosques (from جَامِع).
broken|بَقِيتُ هُنَاكَ ثَلَاثَةَ ___.|I stayed there for three months.|شَهْر|afful;fpl;mafail|afful|أَشْهُرٍ;شَهْرَاتٍ;شَهَائِرَ||broken|ثَلَاثَةَ|
broken|سَافَرْتُ لِعِدَّةِ ___.|I travelled for several days.|يَوْم|afaal;fpl;fuul|afaal|أَيَّامٍ;يَوْمَاتٍ;يُيُومٍ||broken|لِعِدَّةِ|
broken|فِي إِسْطَنْبُولَ ___ جَمِيلَةٌ.|There are beautiful mosques in Istanbul.|مَسْجِد|mafail;fpl;afaal|mafail|مَسَاجِدُ;مَسْجِدَاتٌ;أَسْجَادٌ||broken|جَمِيلَةٌ|
broken|الأَطِبَّاءُ وَ___ فِي المُسْتَشْفَى.|The doctors and nurses are in the hospital.|مُمَرِّض|mnom;fuaal;afaal|mnom|المُمَرِّضُونَ;المُمَرَّاضُ;الأَمْرَاضُ||broken|الأَطِبَّاءُ|مُمَرِّض has a sound plural; أَمْرَاض means “diseases”.
broken|فِي هٰذِهِ المِنْطَقَةِ ___ عَالِيَةٌ.|There are high mountains in this region.|جَبَل|fial;fuul_;fpl|fial|جِبَالٌ;جُبُلٌ;جَبَلَاتٌ||broken|عَالِيَةٌ|
dual|الطَّالِبَانِ ___ فِي المَكْتَبَةِ.|The two students are studying in the library.|دَرَسَ|du;sg;pl|du|يَدْرُسَانِ;يَدْرُسُ;يَدْرُسُونَ||dual|الطَّالِبَانِ|
dual|___ صَدِيقَانِ مُنْذُ الطُّفُولَةِ.|The two of them have been friends since childhood.||du;sg;pl|du|هُمَا;هُوَ;هُمْ||dual|صَدِيقَانِ|
dual|البِنْتَانِ ___ إِلَى المَدْرَسَةِ.|The two girls went to school.|ذَهَبَ|du;sg;pl|du|ذَهَبَتَا;ذَهَبَتْ;ذَهَبْنَ||dual|البِنْتَانِ|
dual|أَخَوَايَ ___ فِي الخَارِجِ.|My two brothers live abroad.|سَكَنَ|du;sg;pl|du|يَسْكُنَانِ;يَسْكُنُ;يَسْكُنُونَ||dual|أَخَوَايَ|أَخَوَايَ = my two brothers.
dual|هَلْ ___ مُسْتَعِدَّانِ؟|Are you two ready?||du;sg;pl|du|أَنْتُمَا;أَنْتَ;أَنْتُمْ||dual|مُسْتَعِدَّانِ|
dual|الوَلَدَانِ ___.|The two boys are tired.|مُتْعَب|du;sg;pl|du|مُتْعَبَانِ;مُتْعَبٌ;مُتْعَبُونَ||dual|الوَلَدَانِ|
dual|___ الرَّئِيسَانِ فِي القِمَّةِ.|The two presidents met at the summit.|الْتَقَى|sg;du;pl|sg|الْتَقَى;الْتَقَيَا;الْتَقَوْا||dual|الرَّئِيسَانِ|The verb comes first, so it stays singular.
dual|المُدِيرَتَانِ ___ الاقْتِرَاحَ.|The two (women) directors rejected the proposal.|رَفَضَ|du;sg;pl|du|رَفَضَتَا;رَفَضَتْ;رَفَضْنَ||dual|المُدِيرَتَانِ|
dual|لِلْبَيْتِ بَابَانِ ___.|The house has two big doors.|كَبِير|du;sg;pl|du|كَبِيرَانِ;كَبِيرٌ;كِبَارٌ||dual|بَابَانِ|
dual|شَاهَدْتُ ___ رَائِعَيْنِ.|I watched two great films.|فِيلْم|du;sg;pl|du|فِيلْمَيْنِ;فِيلْمًا;أَفْلَامًا||dual|رَائِعَيْنِ|
dual|يَا وَلَدَانِ، ___ هُنَا!|Boys, come here, you two!|تَعَالَ|du;sg;pl|du|تَعَالَيَا;تَعَالَ;تَعَالَوْا||dual|يَا وَلَدَانِ|
dual|___ البِنْتَانِ أُخْتَايَ.|These two girls are my sisters.||du;sg;pl|du|هَاتَانِ;هٰذِهِ;هٰؤُلَاءِ||dual|البِنْتَانِ|
dual|سَافَرَ وَالِدَايَ، وَ___ فِي فَرَنْسَا الآنَ.|My parents went away, and they’re in France now.||du;sg;pl|du|هُمَا;هُوَ;هُمْ||dual|وَالِدَايَ|
dual|كَتَبَ الطَّالِبَانِ ___ مَعًا.|The two students wrote their report together.|تَقْرِير|du;sg;pl|du|تَقْرِيرَهُمَا;تَقْرِيرَهُ;تَقْرِيرَهُمْ||dual|الطَّالِبَانِ|“Their” for two: ـهُمَا.
coll|أُحِبُّ ___.|I love apples.|تُفَّاح|coll;unit;pl|coll|التُّفَّاحَ;التُّفَّاحَةَ;التُّفَّاحَاتِ||coll|أُحِبُّ|Apples in general: the collective.
coll|أَكَلْتُ ___ وَاحِدَةً.|I ate one apple.|تُفَّاح|coll;unit;pl|unit|تُفَّاحًا;تُفَّاحَةً;تُفَّاحَاتٍ||coll|وَاحِدَةً|
coll|اشْتَرَيْتُ ثَلَاثَ ___.|I bought three apples.|تُفَّاح|coll;unit;pl|pl|تُفَّاحٍ;تُفَّاحَةٍ;تُفَّاحَاتٍ||coll|ثَلَاثَ|Counted pieces: ـَات.
coll|فِي الحَدِيقَةِ ___ كَثِيرٌ.|There are a lot of trees in the garden.|شَجَر|coll;unit;pl|coll|شَجَرٌ;شَجَرَةٌ;أَشْجَارٌ||coll|كَثِيرٌ|كَثِيرٌ is masculine: it agrees with the collective شَجَرٌ. (أَشْجَارٌ كَثِيرَةٌ is also fine.)
coll|جَلَسْنَا تَحْتَ ___ كَبِيرَةٍ.|We sat under a big tree.|شَجَر|coll;unit;pl|unit|شَجَرٍ;شَجَرَةٍ;أَشْجَارٍ||coll|كَبِيرَةٍ|
coll|يُرَبِّي جَدِّي ___.|My grandfather keeps chickens.|دَجَاج|coll;unit;pl|coll|الدَّجَاجَ;الدَّجَاجَةَ;الدَّجَاجَاتِ||coll|يُرَبِّي|
coll|أَعْطِنِي ___ وَاحِدَةً.|Give me one egg.|بَيْض|coll;unit;pl|unit|بَيْضًا;بَيْضَةً;بَيْضَاتٍ||coll|وَاحِدَةً|
coll|أُحِبُّ ___ الأَحْمَرَ.|I love red roses.|وَرْد|coll;unit;pl|coll|الوَرْدَ;الوَرْدَةَ;الوُرُودَ||coll|الأَحْمَرَ|The adjective is masculine singular: it goes with the collective.
coll|نَأْكُلُ ___ يَوْمَ الجُمُعَةِ.|We eat fish on Fridays.|سَمَك|coll;unit;pl|coll|السَّمَكَ;السَّمَكَةَ;الأَسْمَاكَ||coll|نَأْكُلُ|
coll|اصْطَادَ أَبِي ___ كَبِيرَةً.|My father caught a big fish.|سَمَك|coll;unit;pl|unit|سَمَكًا;سَمَكَةً;أَسْمَاكًا||coll|كَبِيرَةً|
coll|فِي السُّوقِ أَنْوَاعٌ كَثِيرَةٌ مِنَ ___.|There are many kinds of fish at the market.|سَمَك|coll;unit;pl|coll|السَّمَكِ;السَّمَكَةِ;الأَسْمَاكِ||coll|أَنْوَاعٌ|الأَسْمَاكِ (the plural, for kinds) is also right.|B1|الأَسْمَاكِ
coll|كَمْ ___ فِي العُلْبَةِ؟|How many eggs are there in the box?|بَيْض|coll;unit;pl|unit|بَيْضًا;بَيْضَةً;بَيْضَاتٍ||coll|كَمْ|After كَمْ: one piece, accusative.
`
});
