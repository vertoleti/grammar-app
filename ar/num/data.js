/* الأعداد · Numbers: one and two and the dual, 3–10 with the opposite gender, 11–99 and 100 with the right noun form,
   ordinals, and telling the time. Written fully vowelled; shared/lines.js fades by level. */
buildLine({
  id: 'ar-num', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    one2: 'وَاحِدٌ، كِتَابَانِ · One, two and the dual',
    n310: 'ثَلَاثَةُ كُتُبٍ، ثَلَاثُ سَيَّارَاتٍ · Three to ten',
    n1199: 'عِشْرُونَ طَالِبًا، مِئَةُ كِتَابٍ · 11 and up',
    ord: 'الأَوَّلُ، الأُولَى، الثَّالِثُ · First, second, third',
    time: 'السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ · Telling the time'
  },
  levels: { one2: 'A1', time: 'A2', n310: 'A2', ord: 'A2', n1199: 'B1' },
  opts: {
    m: { name: 'مُذَكَّر · masculine', use: 'with a masculine noun: وَاحِدٌ, الأَوَّلُ, الثَّالِثُ' },
    f: { name: 'مُؤَنَّث · feminine', use: 'with a feminine noun: وَاحِدَةٌ, الأُولَى, الثَّالِثَةُ; clock hours use the feminine ordinal (السَّاعَةُ الثَّالِثَةُ)' },
    card: { name: 'cardinal · three, eight', use: 'a counting number: ثَلَاثٌ; clock times use the ordinal instead' },
    dunom: { name: 'المُثَنَّى المَرْفُوع · dual, ـَانِ', use: 'two of something as subject or after عِنْدَ: كِتَابَانِ' },
    duacc: { name: 'المُثَنَّى المَنْصُوب/المَجْرُور · dual, ـَيْنِ', use: 'two of something as object, or after a preposition: كِتَابَيْنِ' },
    pl: { name: 'الجَمْع · plural', use: 'three or more' },
    mform: { name: 'العَدَد بِالتَّاء · number with ـة', use: '3–10 with a masculine noun take ـة (opposite gender): ثَلَاثَةُ كُتُبٍ' },
    fform: { name: 'العَدَد بِلَا تَاء · number without ـة', use: '3–10 with a feminine noun have no ـة: ثَلَاثُ سَيَّارَاتٍ' },
    accsg: { name: 'مُفْرَد مَنْصُوب · singular, accusative', use: 'after 11–99 and after كَمْ: عِشْرُونَ طَالِبًا' },
    gensg: { name: 'مُفْرَد مَجْرُور · singular, genitive', use: 'after 100 and 1000 (and their multiples): مِئَةُ كِتَابٍ' },
    genpl: { name: 'جَمْع مَجْرُور · plural, genitive', use: 'after 3–10: خَمْسُ دَقَائِقَ' },
    half: { name: 'وَالنِّصْفُ · half past', use: 'السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ = 3:30' },
    quarter: { name: 'وَالرُّبْعُ · quarter past', use: 'السَّاعَةُ الثَّالِثَةُ وَالرُّبْعُ = 3:15' },
    third: { name: 'وَالثُّلْثُ · twenty past', use: 'السَّاعَةُ الثَّالِثَةُ وَالثُّلْثُ = 3:20' },
    toquarter: { name: 'إِلَّا رُبْعًا · quarter to', use: 'السَّاعَةُ الثَّالِثَةُ إِلَّا رُبْعًا = 2:45' }
  },
  rules: {
    one2: ['One, two and the dual', 'وَاحِدٌ / وَاحِدَةٌ (one) is an adjective after the noun and agrees with it: كِتَابٌ وَاحِدٌ, سَيَّارَةٌ وَاحِدَةٌ. For two, Arabic uses the dual: add ـَانِ (subject) or ـَيْنِ (object, or after a preposition) to the noun: كِتَابَانِ, كِتَابَيْنِ; ـة becomes ـت: سَيَّارَتَانِ. Adjectives take the same ending: طَالِبَانِ جَدِيدَانِ.', 'عِنْدِي أَخٌ وَاحِدٌ وَأُخْتَانِ. اشْتَرَيْتُ قَمِيصَيْنِ.'],
    n310: ['Three to ten', 'The numbers 3 to 10 take the opposite gender of the singular noun: with a masculine noun they end in ـة (ثَلَاثَةُ كُتُبٍ, كِتَاب is masculine), with a feminine noun they don’t (ثَلَاثُ سَيَّارَاتٍ). The noun follows in the genitive plural. The number itself takes the case of its place in the sentence: اشْتَرَيْتُ أَرْبَعَةَ كُتُبٍ.', 'خَمْسَةُ أَيَّامٍ، خَمْسُ سَاعَاتٍ، عَشْرُ سَنَوَاتٍ'],
    n1199: ['Eleven and up', 'After 11–99 the noun is singular and accusative: عِشْرُونَ طَالِبًا, خَمْسُونَ دِرْهَمًا. After 100 (مِئَة) and 1000 (أَلْف) it is singular and genitive: مِئَةُ كِتَابٍ, أَلْفُ سَنَةٍ. كَمْ (how many) also takes a singular accusative: كَمْ أَخًا؟ The last number in a compound decides the noun form: مِئَةٌ وَعِشْرُونَ طَالِبًا.', 'ثَلَاثُونَ يَوْمًا، مِئَتَا رِيَالٍ، أَلْفُ شَخْصٍ'],
    ord: ['Ordinals: first, second, third', 'Ordinals are adjectives and agree with their noun: الدَّرْسُ الأَوَّلُ, الحِصَّةُ الأُولَى; from two on they follow the pattern فَاعِل: الثَّانِي / الثَّانِيَةُ, الثَّالِثُ / الثَّالِثَةُ, الرَّابِعُ, الخَامِسُ … العَاشِرُ. Note الأُولَى (first, feminine) and الحَادِي (first, in 21st and 11th: الحَادِي عَشَرَ).', 'الطَّابِقُ الثَّالِثُ، المَرَّةُ الثَّانِيَةُ، القَرْنُ الحَادِي وَالعِشْرُونَ'],
    time: ['Telling the time', 'Clock times use السَّاعَةُ + the feminine ordinal (because سَاعَة is feminine): السَّاعَةُ الثَّالِثَةُ (3 o’clock), except one o’clock: السَّاعَةُ الوَاحِدَةُ. Then add وَالرُّبْعُ (quarter past), وَالثُّلْثُ (twenty past), وَالنِّصْفُ (half past) or إِلَّا رُبْعًا (quarter to). “At” is فِي, with the genitive: فِي السَّاعَةِ الثَّامِنَةِ.', 'كَمِ السَّاعَةُ؟ السَّاعَةُ الخَامِسَةُ وَالنِّصْفُ.']
  },
  data: `
one2|عِنْدِي أَخٌ ___.|I have one brother.|وَاحِد|m;f|m|وَاحِدٌ;وَاحِدَةٌ||one2|أَخٌ|
one2|أُرِيدُ تَذْكِرَةً ___ فَقَطْ.|I’d like just one ticket.|وَاحِد|m;f|f|وَاحِدًا;وَاحِدَةً||one2|تَذْكِرَةً|
one2|عِنْدَهَا ___.|She has two sons.|وَلَد|dunom;duacc;pl|dunom|وَلَدَانِ;وَلَدَيْنِ;أَوْلَادٌ||one2|عِنْدَهَا|After عِنْدَ, the thing you have is the subject: ـَانِ.
one2|اشْتَرَيْتُ ___.|I bought two shirts.|قَمِيص|dunom;duacc;pl|duacc|قَمِيصَانِ;قَمِيصَيْنِ;قُمْصَانًا||one2|اشْتَرَيْتُ|The object of the verb: ـَيْنِ.
one2|فِي الصَّفِّ طَالِبَانِ ___.|There are two new students in the class.|جَدِيد|dunom;duacc;pl|dunom|جَدِيدَانِ;جَدِيدَيْنِ;جُدُدٌ||one2|طَالِبَانِ|The adjective takes the same dual ending.
one2|سَكَنْتُ فِي القَاهِرَةِ ___.|I lived in Cairo for two years.|سَنَة|dunom;duacc;pl|duacc|سَنَتَانِ;سَنَتَيْنِ;سَنَوَاتٍ||one2|سَكَنْتُ|A length of time is accusative: سَنَتَيْنِ.
one2|هٰذَانِ ___ مِنْ تُونِسَ.|These two are students from Tunisia.|طَالِب|dunom;duacc;pl|dunom|طَالِبَانِ;طَالِبَيْنِ;طُلَّابٌ||one2|هٰذَانِ|
one2|قَابَلْتُ ___ مِنْ مِصْرَ.|I met two engineers from Egypt.|مُهَنْدِس|dunom;duacc;pl|duacc|مُهَنْدِسَانِ;مُهَنْدِسَيْنِ;مُهَنْدِسِينَ||one2|قَابَلْتُ|
one2|لِلْقِطَّةِ ___ خَضْرَاوَانِ.|The cat has two green eyes.|عَيْن|dunom;duacc;pl|dunom|عَيْنَانِ;عَيْنَيْنِ;عُيُونٌ||one2|خَضْرَاوَانِ|
one2|عِنْدَنَا سَيَّارَتَانِ: ___ قَدِيمَةٌ وَوَاحِدَةٌ جَدِيدَةٌ.|We have two cars: one old and one new.|وَاحِد|m;f|f|وَاحِدٌ;وَاحِدَةٌ||one2|سَيَّارَتَانِ|
one2|الكِتَابَانِ ___.|The two books are expensive.|غَالٍ|dunom;duacc;pl|dunom|غَالِيَانِ;غَالِيَيْنِ;غَالِيَةٌ||one2|الكِتَابَانِ|
one2|نَامَ الطِّفْلُ ___ فَقَطْ.|The child slept only two hours.|سَاعَة|dunom;duacc;pl|duacc|سَاعَتَانِ;سَاعَتَيْنِ;سَاعَاتٍ||one2|نَامَ|
one2|رَأَيْتُ ___ فِي الحَدِيقَةِ.|I saw two cats in the garden.|قِطَّة|dunom;duacc;pl|duacc|قِطَّتَانِ;قِطَّتَيْنِ;قِطَطًا||one2|رَأَيْتُ|
one2|أُرِيدُ ___ مِنْ فَضْلِكَ.|Two cups, please.|فِنْجَان|dunom;duacc;pl|duacc|فِنْجَانَانِ;فِنْجَانَيْنِ;فَنَاجِينَ||one2|أُرِيدُ|
one2|فِي بَيْتِنَا ___ لِلنَّوْمِ.|There are two bedrooms in our house.|غُرْفَة|dunom;duacc;pl|dunom|غُرْفَتَانِ;غُرْفَتَيْنِ;غُرَفٌ||one2|فِي بَيْتِنَا|
n310|عِنْدِي ___ إِخْوَةٍ.|I have three brothers.|٣|mform;fform|mform|ثَلَاثَةُ;ثَلَاثُ||n310|إِخْوَةٍ|أَخ is masculine, so the number takes ـة.
n310|فِي الصَّفِّ ___ طَالِبَاتٍ.|There are five female students in the class.|٥|mform;fform|fform|خَمْسَةُ;خَمْسُ||n310|طَالِبَاتٍ|طَالِبَة is feminine, so no ـة on the number.
n310|اشْتَرَيْتُ ___ كُتُبٍ.|I bought four books.|٤|mform;fform|mform|أَرْبَعَةَ;أَرْبَعَ||n310|كُتُبٍ|
n310|بَقِيتُ هُنَاكَ ___ أَيَّامٍ.|I stayed there for seven days.|٧|mform;fform|mform|سَبْعَةَ;سَبْعَ||n310|أَيَّامٍ|يَوْم is masculine.
n310|فِي البَيْتِ ___ غُرَفٍ.|The house has six rooms.|٦|mform;fform|fform|سِتَّةُ;سِتُّ||n310|غُرَفٍ|غُرْفَة is feminine.
n310|انْتَظَرْتُ ___ سَاعَاتٍ.|I waited three hours.|٣|mform;fform|fform|ثَلَاثَةَ;ثَلَاثَ||n310|سَاعَاتٍ|
n310|عِنْدَهُمْ ___ أَوْلَادٍ.|They have eight children.|٨|mform;fform|mform|ثَمَانِيَةُ;ثَمَانِي||n310|أَوْلَادٍ|
n310|دَرَسْتُ العَرَبِيَّةَ ___ سَنَوَاتٍ.|I studied Arabic for ten years.|١٠|mform;fform|fform|عَشَرَةَ;عَشْرَ||n310|سَنَوَاتٍ|Ten: عَشَرَة with a masculine noun, عَشْر with a feminine one.
n310|زُرْنَا ___ مُدُنٍ فِي المَغْرِبِ.|We visited four cities in Morocco.|٤|mform;fform|fform|أَرْبَعَةَ;أَرْبَعَ||n310|مُدُنٍ|مَدِينَة is feminine (judge by the singular, not the plural).
n310|فِي الشَّرِكَةِ ___ مُهَنْدِسِينَ.|There are nine engineers in the company.|٩|mform;fform|mform|تِسْعَةُ;تِسْعُ||n310|مُهَنْدِسِينَ|
n310|كَتَبْتُ ___ رَسَائِلَ.|I wrote five letters.|٥|mform;fform|fform|خَمْسَةَ;خَمْسَ||n310|رَسَائِلَ|رِسَالَة is feminine.|A2
n310|سَافَرَ ___ رِجَالٍ إِلَى الحَجِّ.|Three men went on the Hajj.|٣|mform;fform|mform|ثَلَاثَةُ;ثَلَاثُ||n310|رِجَالٍ|
n310|الأُسْبُوعُ ___ أَيَّامٍ.|A week is seven days.|٧|mform;fform|mform|سَبْعَةُ;سَبْعُ||n310|أَيَّامٍ|
n310|لِي ___ أَخَوَاتٍ.|I have three sisters.|٣|mform;fform|fform|ثَلَاثَةُ;ثَلَاثُ||n310|أَخَوَاتٍ|
n310|قَرَأْتُ ___ قِصَصٍ قَصِيرَةٍ.|I read six short stories.|٦|mform;fform|fform|سِتَّةَ;سِتَّ||n310|قِصَصٍ|قِصَّة is feminine.
n310|جَاءَ ___ ضُيُوفٍ.|Ten guests came.|١٠|mform;fform|mform|عَشَرَةُ;عَشْرُ||n310|ضُيُوفٍ|
n310|يَعْمَلُ أَبِي ___ سَاعَاتٍ فِي اليَوْمِ.|My father works eight hours a day.|٨|mform;fform|fform|ثَمَانِيَةَ;ثَمَانِيَ||n310|سَاعَاتٍ|
n1199|فِي الصَّفِّ عِشْرُونَ ___.|There are twenty students in the class.|طَالِب|accsg;gensg;genpl|accsg|طَالِبًا;طَالِبٍ;طُلَّابٍ||n1199|عِشْرُونَ|After 11–99: a singular in the accusative.
n1199|عُمْرُ جَدِّي تِسْعُونَ ___.|My grandfather is ninety.|سَنَة|accsg;gensg;genpl|accsg|سَنَةً;سَنَةٍ;سَنَوَاتٍ||n1199|تِسْعُونَ|
n1199|فِي الكِتَابِ مِئَةُ ___.|The book has a hundred pages.|صَفْحَة|accsg;gensg;genpl|gensg|صَفْحَةً;صَفْحَةٍ;صَفَحَاتٍ||n1199|مِئَةُ|After مِئَة: a singular in the genitive.
n1199|ثَمَنُ التَّذْكِرَةِ خَمْسُونَ ___.|The ticket costs fifty dirhams.|دِرْهَم|accsg;gensg;genpl|accsg|دِرْهَمًا;دِرْهَمٍ;دَرَاهِمَ||n1199|خَمْسُونَ|
n1199|عَاشَ فِي القَرْيَةِ أَلْفُ ___.|A thousand people lived in the village.|شَخْص|accsg;gensg;genpl|gensg|شَخْصًا;شَخْصٍ;أَشْخَاصٍ||n1199|أَلْفُ|
n1199|انْتَظَرْنَا خَمْسَ ___.|We waited five minutes.|دَقِيقَة|accsg;gensg;genpl|genpl|دَقِيقَةً;دَقِيقَةٍ;دَقَائِقَ||n1199|خَمْسَ|After 3–10: a plural in the genitive.
n1199|فِي الشَّرِكَةِ ثَلَاثُونَ ___.|There are thirty employees in the company.|مُوَظَّف|accsg;gensg;genpl|accsg|مُوَظَّفًا;مُوَظَّفٍ;مُوَظَّفِينَ||n1199|ثَلَاثُونَ|
n1199|قَرَأْتُ أَحَدَ عَشَرَ ___ هٰذِهِ السَّنَةَ.|I read eleven books this year.|كِتَاب|accsg;gensg;genpl|accsg|كِتَابًا;كِتَابٍ;كُتُبٍ||n1199|أَحَدَ عَشَرَ|
n1199|سَافَرَتْ إِلَى عَشْرِ ___.|She has travelled to ten countries.|دَوْلَة|accsg;gensg;genpl|genpl|دَوْلَةً;دَوْلَةٍ;دُوَلٍ||n1199|عَشْرِ|
n1199|دَفَعْتُ مِئَتَيْ ___.|I paid two hundred riyals.|رِيَال|accsg;gensg;genpl|gensg|رِيَالًا;رِيَالٍ;رِيَالَاتٍ||n1199|مِئَتَيْ|مِئَتَا / مِئَتَيْ (200) works like مِئَة: a genitive singular.
n1199|كَانَ فِي المَلْعَبِ أَرْبَعُونَ أَلْفَ ___.|There were forty thousand spectators in the stadium.|مُتَفَرِّج|accsg;gensg;genpl|gensg|مُتَفَرِّجًا;مُتَفَرِّجٍ;مُتَفَرِّجِينَ||n1199|أَلْفَ|The noun follows أَلْف, the last word of the number: genitive singular.
n1199|كَمْ ___ عِنْدَكَ؟|How many brothers do you have?|أَخ|accsg;gensg;genpl|accsg|أَخًا;أَخٍ;إِخْوَةٍ||n1199|كَمْ|After كَمْ: a singular in the accusative.
n1199|تَبْعُدُ المَدِينَةُ سِتِّينَ ___.|The city is sixty kilometres away.|كِيلُومِتْر|accsg;gensg;genpl|accsg|كِيلُومِتْرًا;كِيلُومِتْرٍ;كِيلُومِتْرَاتٍ||n1199|سِتِّينَ|
n1199|عِنْدَهُ ثَلَاثُ ___.|He has three cars.|سَيَّارَة|accsg;gensg;genpl|genpl|سَيَّارَةً;سَيَّارَةٍ;سَيَّارَاتٍ||n1199|ثَلَاثُ|
n1199|فِي الفَرِيقِ ثَلَاثَ عَشْرَةَ ___.|There are thirteen girls on the team.|بِنْت|accsg;gensg;genpl|accsg|بِنْتًا;بِنْتٍ;بَنَاتٍ||n1199|ثَلَاثَ عَشْرَةَ|
n1199|يَسْكُنُ فِي المَدِينَةِ مِلْيُونُ ___.|A million people live in the city.|نَسَمَة|accsg;gensg;genpl|gensg|نَسَمَةً;نَسَمَةٍ;نَسَمَاتٍ||n1199|مِلْيُونُ|مِلْيُون works like أَلْف. (نَسَمَة = inhabitant)|B2
ord|هٰذَا دَرْسُنَا ___.|This is our first lesson.|أَوَّل|m;f|m|الأَوَّلُ;الأُولَى||ord|دَرْسُنَا|
ord|أَسْكُنُ فِي الطَّابِقِ ___.|I live on the third floor.|ثَالِث|m;f|m|الثَّالِثِ;الثَّالِثَةِ||ord|الطَّابِقِ|
ord|هٰذِهِ زِيَارَتِي ___ إِلَى المَغْرِبِ.|This is my second visit to Morocco.|ثَانٍ|m;f|f|الثَّانِي;الثَّانِيَةُ||ord|زِيَارَتِي|
ord|جَاءَ فِي المَرْتَبَةِ ___.|He came first (in first place).|أَوَّل|m;f|f|الأَوَّلِ;الأُولَى||ord|المَرْتَبَةِ|مَرْتَبَة is feminine: الأُولَى.
ord|اليَوْمُ ___ مِنْ رَمَضَانَ.|The tenth day of Ramadan.|عَاشِر|m;f|m|العَاشِرُ;العَاشِرَةُ||ord|اليَوْمُ|
ord|خُذِ الشَّارِعَ ___ عَلَى اليَمِينِ.|Take the second street on the right.|ثَانٍ|m;f|m|الثَّانِيَ;الثَّانِيَةَ||ord|الشَّارِعَ|
ord|هِيَ ابْنَتُهُمُ ___.|She is their fourth daughter.|رَابِع|m;f|f|الرَّابِعُ;الرَّابِعَةُ||ord|ابْنَتُهُمُ|
ord|نَحْنُ فِي القَرْنِ ___ وَالعِشْرِينَ.|We are in the twenty-first century.|حَادٍ|m;f|m|الحَادِي;الحَادِيَةِ||ord|القَرْنِ|In compound ordinals “first” is الحَادِي.|B1
ord|الحِصَّةُ ___ تَبْدَأُ فِي التَّاسِعَةِ.|The first class starts at nine.|أَوَّل|m;f|f|الأَوَّلُ;الأُولَى||ord|الحِصَّةُ|
ord|نُسَافِرُ فِي الأُسْبُوعِ ___ مِنْ يُولْيُو.|We travel in the second week of July.|ثَانٍ|m;f|m|الثَّانِي;الثَّانِيَةِ||ord|الأُسْبُوعِ|
ord|هٰذِهِ المَرَّةُ ___ الَّتِي أَرَاهُ فِيهَا.|This is the third time I’ve seen him.|ثَالِث|m;f|f|الثَّالِثُ;الثَّالِثَةُ||ord|المَرَّةُ|
ord|فَازَتْ بِالجَائِزَةِ ___.|She won first prize.|أَوَّل|m;f|f|الأَوَّلِ;الأُولَى||ord|بِالجَائِزَةِ|
ord|الفَصْلُ ___ مِنَ الرِّوَايَةِ طَوِيلٌ.|The fifth chapter of the novel is long.|خَامِس|m;f|m|الخَامِسُ;الخَامِسَةُ||ord|الفَصْلُ|
time|كَمِ السَّاعَةُ؟ السَّاعَةُ ___.|What time is it? It’s three o’clock.||f;m;card|f|الثَّالِثَةُ;الثَّالِثُ;ثَلَاثٌ||time|السَّاعَةُ|Clock hours: the feminine ordinal, because سَاعَة is feminine.
time|يَبْدَأُ الفِيلْمُ فِي السَّاعَةِ ___.|The film starts at eight.||f;m;card|f|الثَّامِنَةِ;الثَّامِنِ;ثَمَانٍ||time|السَّاعَةِ|
time|أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ ___.|I wake up at half past six.||half;quarter;toquarter|half|وَالنِّصْفِ;وَالرُّبْعِ;إِلَّا رُبْعًا||time|السَّادِسَةِ|
time|السَّاعَةُ الآنَ الخَامِسَةُ ___.|It’s quarter past five now.||half;quarter;toquarter|quarter|وَالنِّصْفُ;وَالرُّبْعُ;إِلَّا رُبْعًا||time|الخَامِسَةُ|
time|نَلْتَقِي فِي السَّاعَةِ العَاشِرَةِ ___.|Let’s meet at quarter to ten.||half;quarter;toquarter|toquarter|وَالنِّصْفِ;وَالرُّبْعِ;إِلَّا رُبْعًا||time|العَاشِرَةِ|
time|يُغْلَقُ المَحَلُّ فِي السَّاعَةِ ___.|The shop closes at nine.||f;m;card|f|التَّاسِعَةِ;التَّاسِعِ;تِسْعٍ||time|يُغْلَقُ|
time|وَصَلَ القِطَارُ فِي السَّاعَةِ ___.|The train arrived at one o’clock.||f;m;card|f|الوَاحِدَةِ;الأُولَى;وَاحِدٍ||time|القِطَارُ|One o’clock is السَّاعَةُ الوَاحِدَةُ, not الأُولَى.
time|السَّاعَةُ الرَّابِعَةُ ___.|It’s twenty past four.||third;quarter;half|third|وَالثُّلْثُ;وَالرُّبْعُ;وَالنِّصْفُ||time|الرَّابِعَةُ|
time|مَوْعِدُ الطَّبِيبِ فِي السَّاعَةِ الحَادِيَةَ عَشْرَةَ ___.|The doctor’s appointment is at half past eleven.||half;quarter;toquarter|half|وَالنِّصْفِ;وَالرُّبْعِ;إِلَّا رُبْعًا||time|الحَادِيَةَ عَشْرَةَ|
time|تَبْدَأُ المُحَاضَرَةُ فِي ___ صَبَاحًا.|The lecture starts at seven in the morning.||f;m;card|f|السَّابِعَةِ;السَّابِعِ;سَبْعٍ||time|صَبَاحًا|
time|كَانَتِ السَّاعَةُ ___ إِلَّا رُبْعًا.|It was quarter to two.||f;m;card|f|الثَّانِيَةَ;الثَّانِيَ;اثْنَتَيْنِ||time|كَانَتِ|After كَانَ the time is accusative: الثَّانِيَةَ.
time|نَتَغَدَّى عَادَةً فِي السَّاعَةِ ___.|We usually have lunch at two.||f;m;card|f|الثَّانِيَةِ;الثَّانِي;اثْنَتَيْنِ||time|نَتَغَدَّى|
`
});
