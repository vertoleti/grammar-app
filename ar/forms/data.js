/* أوزان الفعل · Verb forms: which form gives the meaning (II–X), verbal nouns (المَصْدَر), active and passive participles,
   and the passive verb. Written fully vowelled; shared/lines.js fades the sentence by level. */
buildLine({
  id: 'ar-forms', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    form: 'عَلِمَ، عَلَّمَ، تَعَلَّمَ · The verb forms',
    masdar: 'تَعْلِيم، مُسَاعَدَة، اسْتِخْدَام · Verbal nouns',
    part: 'كَاتِب، مَكْتُوب · Participles',
    pass: 'كَتَبَ، كُتِبَ؛ يُقَالُ · The passive'
  },
  levels: { form: 'B1', masdar: 'B1', part: 'B2', pass: 'B2' },
  opts: {
    f1: { name: 'I · فَعَلَ', use: 'the basic verb: عَلِمَ (know), كَتَبَ (write), قَبِلَ (accept)' },
    f2: { name: 'II · فَعَّلَ', use: 'doubled middle letter: makes someone do it or does it intensively: عَلَّمَ (teach), ذَكَّرَ (remind)' },
    f3: { name: 'III · فَاعَلَ', use: 'long ā: doing it with or to someone: سَاعَدَ (help), قَابَلَ (meet)' },
    f4: { name: 'IV · أَفْعَلَ', use: 'أَ at the start: makes something happen: أَخْرَجَ (take out), أَرْسَلَ (send), أَيْقَظَ (wake someone)' },
    f5: { name: 'V · تَفَعَّلَ', use: 'تَـ + form II: doing it to yourself: تَعَلَّمَ (learn), تَذَكَّرَ (remember), تَخَرَّجَ (graduate)' },
    f6: { name: 'VI · تَفَاعَلَ', use: 'تَـ + form III: doing it to each other: تَعَاوَنَ (cooperate), تَكَاتَبَ (write to each other)' },
    f7: { name: 'VII · انْفَعَلَ', use: 'انْـ: it happens to the subject: انْكَسَرَ (got broken)' },
    f8: { name: 'VIII · افْتَعَلَ', use: 'ـتَـ after the first letter: اجْتَمَعَ (meet, gather), انْتَظَرَ (wait), اشْتَغَلَ (work)' },
    f10: { name: 'X · اسْتَفْعَلَ', use: 'اسْتَـ: seeking or using: اسْتَقْبَلَ (receive guests), اسْتَعْمَلَ (use), اسْتَيْقَظَ (wake up)' },
    m1: { name: 'I · various patterns', use: 'basic verbs have many verbal nouns, learnt with the verb: عِلْم, خُرُوج, غِيَاب' },
    m2: { name: 'II · تَفْعِيل', use: 'تَعْلِيم, تَرْتِيب, تَرْحِيب' },
    m3: { name: 'III · مُفَاعَلَة', use: 'مُسَاعَدَة, مُنَاقَشَة, مُشَارَكَة' },
    m4: { name: 'IV · إِفْعَال', use: 'إِرْسَال, إِصْلَاح, إِعَارَة' },
    m5: { name: 'V · تَفَعُّل', use: 'تَعَلُّم, تَخَرُّج' },
    m6: { name: 'VI · تَفَاعُل', use: 'تَعَاوُن, تَنَاقُش' },
    m7: { name: 'VII · انْفِعَال', use: 'انْكِسَار, انْعِقَاد' },
    m8: { name: 'VIII · افْتِعَال', use: 'انْتِظَار, اشْتِرَاك, اجْتِمَاع' },
    m10: { name: 'X · اسْتِفْعَال', use: 'اسْتِخْدَام, اسْتِعَارَة, اسْتِقْبَال' },
    act: { name: 'فَاعِل · active (doer)', use: 'the one who does it: كَاتِب (writer), مُدَرِّس (teacher); an active verb: بَنَى العُمَّالُ' },
    pass: { name: 'مَفْعُول · passive (done)', use: 'what it is done to: مَكْتُوب (written), مُغْلَق (closed); a passive verb: بُنِيَ البَيْتُ' }
  },
  rules: {
    form: ['The verb forms', 'One root gives up to ten verb forms, each with a typical shade of meaning. From ع-ل-م: عَلِمَ (I, know), عَلَّمَ (II, teach = make know), تَعَلَّمَ (V, learn = teach yourself). III (فَاعَلَ) does it with someone (سَاعَدَ, قَابَلَ), VI (تَفَاعَلَ) to each other (تَعَاوَنَ), IV (أَفْعَلَ) makes it happen (أَخْرَجَ), VII (انْفَعَلَ) has it happen (انْكَسَرَ), VIII (افْتَعَلَ) often does it for yourself (اجْتَمَعَ), X (اسْتَفْعَلَ) seeks or uses (اسْتَعْمَلَ). The meanings are tendencies, not rules.', 'المُعَلِّمُ يُعَلِّمُ، وَالطُّلَّابُ يَتَعَلَّمُونَ.'],
    masdar: ['Verbal nouns', 'Every verb has a verbal noun (مَصْدَر), used like an English -ing noun or infinitive: تَعَلُّمُ اللُّغَاتِ (learning languages). From form II on the pattern is regular: تَفْعِيل (II), مُفَاعَلَة (III), إِفْعَال (IV), تَفَعُّل (V), تَفَاعُل (VI), انْفِعَال (VII), افْتِعَال (VIII), اسْتِفْعَال (X). Basic verbs have many patterns, learnt with the verb.', 'شُكْرًا عَلَى مُسَاعَدَتِكَ. أَكْرَهُ الانْتِظَارَ.'],
    part: ['Participles', 'The active participle is the doer: كَاتِب (writer, writing), and from form II on مُـ + the present stem with i: مُدَرِّس, مُرْسِل. The passive participle is what it is done to: مَكْتُوب (written), and from form II on مُـ + a: مُدَرَّس, مُرْسَل, مُغْلَق. Many become everyday nouns and adjectives: مَشْغُول (busy), مَفْتُوح (open).', 'الكَاتِبُ كَتَبَ كِتَابًا مَكْتُوبًا بِالعَرَبِيَّةِ.'],
    pass: ['The passive', 'The passive changes the vowels, not the words: in the past u … i (كَتَبَ → كُتِبَ, أَرْسَلَ → أُرْسِلَ, بَنَى → بُنِيَ, قَالَ → قِيلَ), in the present u … a (يَكْتُبُ → يُكْتَبُ, يُعْلِنُ → يُعْلَنُ, يَقُولُ → يُقَالُ). The thing done becomes the subject. Arabic rarely says who did it; يُقَالُ أَنَّ … = it is said that … .', 'بُنِيَ البَيْتُ سَنَةَ ١٩٥٠. يُقَالُ إِنَّهُ مَرِيضٌ.']
  },
  data: `
form|المُعَلِّمُ ___ الطُّلَّابَ القِرَاءَةَ.|The teacher teaches the students to read.|ع-ل-م|f2;f1;f5|f2|يُعَلِّمُ;يَعْلَمُ;يَتَعَلَّمُ||form|المُعَلِّمُ|عَلَّمَ (II): make someone know, teach.
form|___ العَرَبِيَّةَ فِي الجَامِعَةِ.|I’m learning Arabic at university.|ع-ل-م|f5;f2;f1|f5|أَتَعَلَّمُ;أُعَلِّمُ;أَعْلَمُ||form||تَعَلَّمَ (V): teach yourself, learn.
form|أَنَا وَصَدِيقِي ___ مُنْذُ سَنَوَاتٍ.|My friend and I have been writing to each other for years.|ك-ت-ب|f6;f1;f3|f6|نَتَكَاتَبُ;نَكْتُبُ;نُكَاتِبُ||form|أَنَا وَصَدِيقِي|تَكَاتَبَ (VI): write to each other.
form|___ المُدِيرَ أَمْسِ.|I met the manager yesterday.|ق-ب-ل|f3;f1;f6|f3|قَابَلْتُ;قَبِلْتُ;تَقَابَلْتُ||form|المُدِيرَ|قَابَلَ (III): meet someone.
form|___ الطَّالِبُ عَرْضَ العَمَلِ.|The student accepted the job offer.|ق-ب-ل|f1;f3;f10|f1|قَبِلَ;قَابَلَ;اسْتَقْبَلَ||form|عَرْضَ|
form|العَائِلَةُ ___ الضُّيُوفَ فِي المَطَارِ.|The family welcomed the guests at the airport.|ق-ب-ل|f10;f1;f3|f10|اسْتَقْبَلَتِ;قَبِلَتِ;قَابَلَتِ||form|الضُّيُوفَ|اسْتَقْبَلَ (X): receive, welcome.
form|أُمِّي ___ الكَعْكَةَ مِنَ الفُرْنِ.|My mother took the cake out of the oven.|خ-ر-ج|f4;f1;f5|f4|أَخْرَجَتِ;خَرَجَتِ;تَخَرَّجَتِ||form|مِنَ الفُرْنِ|أَخْرَجَ (IV): make go out, take out.
form|___ أُخْتِي مِنَ الجَامِعَةِ هٰذَا العَامَ.|My sister graduated from university this year.|خ-ر-ج|f5;f4;f1|f5|تَخَرَّجَتْ;أَخْرَجَتْ;خَرَجَتْ||form|مِنَ الجَامِعَةِ|
form|سَقَطَ الكُوبُ وَ___.|The glass fell and broke.|ك-س-ر|f7;f1;f2|f7|انْكَسَرَ;كَسَرَ;كَسَّرَ||form|سَقَطَ|انْكَسَرَ (VII): got broken, no one doing it.
form|مَنْ ___ النَّافِذَةَ؟|Who broke the window?|ك-س-ر|f7;f1;f2|f1|انْكَسَرَ;كَسَرَ;كَسَّرَ||form|مَنْ|
form|___ المُوَظَّفُونَ فِي القَاعَةِ.|The staff gathered in the hall.|ج-م-ع|f8;f1;f2|f8|اجْتَمَعَ;جَمَعَ;جَمَّعَ||form|المُوَظَّفُونَ|اجْتَمَعَ (VIII): meet, come together.
form|هَلْ يُمْكِنُ أَنْ ___ هَاتِفَكَ؟|Could I use your phone?|ع-م-ل|f10;f1;f3|f10|أَسْتَعْمِلَ;أَعْمَلَ;أُعَامِلَ||form|هَاتِفَكَ|اسْتَعْمَلَ (X): use.
form|___ بِمَوْعِدِ الطَّبِيبِ، مِنْ فَضْلِكَ.|Please remind me of the doctor’s appointment.|ذ-ك-ر|f2;f5;f1|f2|ذَكِّرْنِي;تَذَكَّرْنِي;اُذْكُرْنِي||form|بِمَوْعِدِ|ذَكَّرَ (II): make someone remember.
form|هَلْ ___ اسْمِي؟|Do you remember my name?|ذ-ك-ر|f5;f2;f1|f5|تَتَذَكَّرُ;تُذَكِّرُ;تَذْكُرُ||form|اسْمِي|تَذَكَّرَ (V): remember; ذَكَرَ (I): mention.
form|الوَزِيرُ ___ عَنِ الاقْتِصَادِ.|The minister spoke about the economy.|ح-د-ث|f5;f2;f1|f5|تَحَدَّثَ;حَدَّثَ;حَدَثَ||form|الوَزِيرُ|
form|مَاذَا ___ أَمْسِ فِي الاجْتِمَاعِ؟|What happened in the meeting yesterday?|ح-د-ث|f5;f2;f1|f1|تَحَدَّثَ;حَدَّثَ;حَدَثَ||form|مَاذَا|حَدَثَ (I): happen.
form|الأُمُّ ___ أَطْفَالَهَا كُلَّ صَبَاحٍ.|The mother wakes her children every morning.|ي-ق-ظ|f4;f10|f4|تُوقِظُ;تَسْتَيْقِظُ||form|أَطْفَالَهَا|أَيْقَظَ (IV): wake someone up.
form|___ فِي السَّادِسَةِ كُلَّ يَوْمٍ.|I wake up at six every day.|ي-ق-ظ|f10;f4|f10|أَسْتَيْقِظُ;أُوقِظُ||form||اسْتَيْقَظَ (X): wake up yourself.
form|يَجِبُ أَنْ ___ لِنَنْجَحَ.|We must work together to succeed.|ع-و-ن|f6;f3|f6|نَتَعَاوَنَ;نُعَاوِنَ||form|لِنَنْجَحَ|
form|___ أَبِي فِي المِينَاءِ ثَلَاثِينَ عَامًا.|My father worked at the port for thirty years.|ش-غ-ل|f8;f1;f2|f8|اشْتَغَلَ;شَغَلَ;شَغَّلَ||form|فِي المِينَاءِ|اشْتَغَلَ (VIII): work; شَغَّلَ (II): switch on, employ.
form|مَنْ ___ المُكَيِّفَ؟ الجَوُّ بَارِدٌ.|Who switched on the air conditioning? It’s cold.|ش-غ-ل|f8;f1;f2|f2|اشْتَغَلَ;شَغَلَ;شَغَّلَ||form|المُكَيِّفَ|
masdar|شُكْرًا عَلَى ___.|Thank you for your help.|سَاعَدَ|m3;m2;m1|m3|مُسَاعَدَتِكَ;تَسْعِيدِكَ;سِعَادَتِكَ||masdar|شُكْرًا|سَاعَدَ (III) → مُسَاعَدَة.
masdar|___ اللُّغَاتِ مُمْتِعٌ.|Learning languages is fun.|تَعَلَّمَ|m5;m2;m1|m5|تَعَلُّمُ;تَعْلِيمُ;عِلْمُ||masdar|اللُّغَاتِ|تَعَلَّمَ (V) → تَعَلُّم.
masdar|تَعْمَلُ أُمِّي فِي ___.|My mother works in education.|عَلَّمَ|m5;m2;m1|m2|التَّعَلُّمِ;التَّعْلِيمِ;العِلْمِ||masdar|تَعْمَلُ|عَلَّمَ (II) → تَعْلِيم (teaching, education).
masdar|هَلْ تَمَّ ___ الطَّلَبِ؟|Has the application been sent?|أَرْسَلَ|m4;m2;m1|m4|إِرْسَالُ;تَرْسِيلُ;رِسَالَةُ||masdar|الطَّلَبِ|أَرْسَلَ (IV) → إِرْسَال.
masdar|أَكْرَهُ ___.|I hate waiting.|انْتَظَرَ|m8;m1;m6|m8|الانْتِظَارَ;النَّظَرَ;التَّنَاظُرَ||masdar|أَكْرَهُ|انْتَظَرَ (VIII) → انْتِظَار.
masdar|___ الإِنْتَرْنِتِ مُفِيدٌ لِلدِّرَاسَةِ.|Using the internet is useful for studying.|اسْتَخْدَمَ|m10;m1;m4|m10|اسْتِخْدَامُ;خِدْمَةُ;إِخْدَامُ||masdar|الإِنْتَرْنِتِ|اسْتَخْدَمَ (X) → اسْتِخْدَام.
masdar|نَجَحَ المَشْرُوعُ بِفَضْلِ ___ الجَمِيعِ.|The project succeeded thanks to everyone’s cooperation.|تَعَاوَنَ|m6;m3;m1|m6|تَعَاوُنِ;مُعَاوَنَةِ;عَوْنِ||masdar|بِفَضْلِ|تَعَاوَنَ (VI) → تَعَاوُن.
masdar|بَعْدَ ___ السَّيَّارَةِ صَارَتْ تَعْمَلُ جَيِّدًا.|After the car was repaired, it worked well.|أَصْلَحَ|m4;m2;m1|m4|إِصْلَاحِ;تَصْلِيحِ;صَلَاحِ||masdar|السَّيَّارَةِ|أَصْلَحَ (IV) → إِصْلَاح. تَصْلِيح (from صَلَّحَ) is common in speech.|B1|تَصْلِيحِ
masdar|سَمِعْنَا صَوْتَ ___ الزُّجَاجِ.|We heard the sound of glass breaking.|انْكَسَرَ|m7;m1;m2|m7|انْكِسَارِ;كَسْرِ;تَكْسِيرِ||masdar|الزُّجَاجِ|
masdar|نَحْتَاجُ إِلَى ___ الغُرْفَةِ قَبْلَ الحَفْلَةِ.|We need to tidy the room before the party.|رَتَّبَ|m2;m1;m5|m2|تَرْتِيبِ;رُتْبَةِ;تَرَتُّبِ||masdar|الغُرْفَةِ|
masdar|___ بِالضُّيُوفِ وَاجِبٌ.|Welcoming guests is a duty.|رَحَّبَ|m2;m1;m5|m2|التَّرْحِيبُ;الرُّحْبُ;التَّرَحُّبُ||masdar|بِالضُّيُوفِ|
masdar|هٰذِهِ ___ مُهِمَّةٌ لِلْمُسْتَقْبَلِ.|This discussion is important for the future.|نَاقَشَ|m3;m6;m2|m3|مُنَاقَشَةٌ;تَنَاقُشٌ;تَنْقِيشٌ||masdar|مُهِمَّةٌ|نَاقَشَ (III) → مُنَاقَشَة.
masdar|بَعْدَ ___ مِنَ الجَامِعَةِ عَمِلَ فِي شَرِكَةٍ.|After graduating from university he worked for a company.|تَخَرَّجَ|m5;m2;m1|m5|تَخَرُّجِهِ;تَخْرِيجِهِ;خُرُوجِهِ||masdar|مِنَ الجَامِعَةِ|
masdar|أُرِيدُ ___ هٰذَا الكِتَابِ مِنَ المَكْتَبَةِ.|I’d like to borrow this book from the library.|اسْتَعَارَ|m10;m4;m1|m10|اسْتِعَارَةَ;إِعَارَةَ;عَارِيَةَ||masdar|مِنَ المَكْتَبَةِ|اسْتَعَارَ (X) → اسْتِعَارَة (borrowing); إِعَارَة is lending.
masdar|لَاحَظَ المُدِيرُ ___ عَنِ العَمَلِ.|The manager noticed his absence from work.|غَابَ|m1;m2;m4|m1|غِيَابَهُ;تَغْيِيبَهُ;إِغَابَتَهُ||masdar|لَاحَظَ|
masdar|___ فِي النِّقَاشِ مُهِمَّةٌ.|Taking part in the discussion is important.|شَارَكَ|m3;m8;m1|m3|المُشَارَكَةُ;الاشْتِرَاكُ;الشِّرْكَةُ||masdar|فِي النِّقَاشِ|الاشْتِرَاكُ (VIII) is also used for taking part.|B1|الاشْتِرَاكُ
masdar|___ الوَفْدِ سَيَكُونُ فِي المَطَارِ.|The delegation will be received at the airport.|اسْتَقْبَلَ|m10;m1;m3|m10|اسْتِقْبَالُ;قَبُولُ;مُقَابَلَةُ||masdar|الوَفْدِ|
part|هٰذَا الكِتَابُ ___ بِالعَرَبِيَّةِ.|This book is written in Arabic.|كَتَبَ|act;pass|pass|كَاتِبٌ;مَكْتُوبٌ||part|الكِتَابُ|What has been written: مَكْتُوب.
part|نَجِيبُ مَحْفُوظ ___ مِصْرِيٌّ مَشْهُورٌ.|Naguib Mahfouz is a famous Egyptian writer.|كَتَبَ|act;pass|act|كَاتِبٌ;مَكْتُوبٌ||part|مَحْفُوظ|The one who writes: كَاتِب.
part|البَابُ ___.|The door is open.|فَتَحَ|act;pass|pass|فَاتِحٌ;مَفْتُوحٌ||part|البَابُ|
part|هُوَ ___ لُغَةٍ عَرَبِيَّةٍ.|He is an Arabic teacher.|دَرَّسَ|act;pass|act|مُدَرِّسُ;مُدَرَّسُ||part|هُوَ|Form II active participle: مُـ … ـِـ: مُدَرِّس.
part|المَحَلُّ ___ يَوْمَ الأَحَدِ.|The shop is closed on Sunday.|أَغْلَقَ|act;pass|pass|مُغْلِقٌ;مُغْلَقٌ||part|المَحَلُّ|Form IV passive participle: مُـ … ـَـ: مُغْلَق.
part|أَنَا ___ جِدًّا الآنَ.|I’m very busy right now.|شَغَلَ|act;pass|pass|شَاغِلٌ;مَشْغُولٌ||part|جِدًّا|
part|___ الرِّسَالَةِ لَمْ يَكْتُبِ اسْمَهُ.|The sender of the letter didn’t write his name.|أَرْسَلَ|act;pass|act|مُرْسِلُ;مُرْسَلُ||part|الرِّسَالَةِ|
part|هٰذِهِ رِسَالَةٌ ___ مِنَ الوِزَارَةِ.|This is a letter sent by the ministry.|أَرْسَلَ|act;pass|pass|مُرْسِلَةٌ;مُرْسَلَةٌ||part|مِنَ الوِزَارَةِ|
part|الطَّالِبُ ___ عَلَى مِنْحَةٍ.|The student has got a scholarship.|حَصَلَ|act;pass|act|حَاصِلٌ;مَحْصُولٌ||part|عَلَى مِنْحَةٍ|
part|هٰذَا الطَّعَامُ ___ فِي البَيْتِ.|This food is homemade.|صَنَعَ|act;pass|pass|صَانِعٌ;مَصْنُوعٌ||part|فِي البَيْتِ|
part|كُلُّ ___ فِي الامْتِحَانِ يَحْصُلُ عَلَى شَهَادَةٍ.|Everyone who passes the exam gets a certificate.|نَجَحَ|act;pass|act|نَاجِحٍ;مَنْجُوحٍ||part|فِي الامْتِحَانِ|
part|الشَّيْءُ ___ هُوَ الصَّبْرُ.|What is needed is patience.|طَلَبَ|act;pass|pass|الطَّالِبُ;المَطْلُوبُ||part|الشَّيْءُ|
part|الفَرِيقُ ___ يَحْتَفِلُ فِي الشَّوَارِعِ.|The winning team is celebrating in the streets.|فَازَ|act;pass|act|الفَائِزُ;المَفُوزُ||part|الفَرِيقُ|
part|هٰذِهِ الكَلِمَةُ ___ مِنَ الفَارِسِيَّةِ.|This word is borrowed from Persian.|اسْتَعَارَ|act;pass|pass|مُسْتَعِيرَةٌ;مُسْتَعَارَةٌ||part|مِنَ الفَارِسِيَّةِ|
part|نَحْنُ ___ لِلسَّفَرِ.|We are ready to travel.|اسْتَعَدَّ|act;pass|act|مُسْتَعِدُّونَ;مُسْتَعَدُّونَ||part|لِلسَّفَرِ|
part|هٰذَا الكِتَابُ ___ إِلَى عِشْرِينَ لُغَةً.|This book has been translated into twenty languages.|تَرْجَمَ|act;pass|pass|مُتَرْجِمٌ;مُتَرْجَمٌ||part|إِلَى عِشْرِينَ لُغَةً|
pass|___ هٰذَا البَيْتُ سَنَةَ ١٩٥٠.|This house was built in 1950.|بَنَى|act;pass|pass|بَنَى;بُنِيَ||pass|البَيْتُ|The house was built (by someone): بُنِيَ.
pass|___ العُمَّالُ الجِسْرَ فِي سَنَتَيْنِ.|The workers built the bridge in two years.|بَنَى|act;pass|act|بَنَى;بُنِيَ||pass|العُمَّالُ|
pass|___ إِنَّ الرَّئِيسَ مَرِيضٌ.|It is said that the president is ill.|قَالَ|act;pass|pass|يَقُولُ;يُقَالُ||pass|إِنَّ|يُقَالُ: it is said.
pass|___ العَرَبِيَّةُ فِي أَكْثَرَ مِنْ عِشْرِينَ دَوْلَةً.|Arabic is used in more than twenty countries.|اسْتَخْدَمَ|act;pass|pass|تَسْتَخْدِمُ;تُسْتَخْدَمُ||pass|العَرَبِيَّةُ|
pass|___ الرِّسَالَةُ أَمْسِ.|The letter was sent yesterday.|أَرْسَلَ|act;pass|pass|أَرْسَلَتِ;أُرْسِلَتِ||pass|الرِّسَالَةُ|
pass|___ الشُّرْطَةُ اللِّصَّ فِي المَطَارِ.|The police arrested the thief at the airport.|اعْتَقَلَ|act;pass|act|اعْتَقَلَتِ;اعْتُقِلَتِ||pass|الشُّرْطَةُ|
pass|___ اللِّصُّ فِي المَطَارِ.|The thief was arrested at the airport.|اعْتَقَلَ|act;pass|pass|اعْتَقَلَ;اعْتُقِلَ||pass|اللِّصُّ|
pass|مَتَى ___ هٰذَا الكِتَابُ؟|When was this book written?|كَتَبَ|act;pass|pass|كَتَبَ;كُتِبَ||pass|الكِتَابُ|
pass|___ الامْتِحَانُ إِلَى الأُسْبُوعِ القَادِمِ.|The exam has been put off until next week.|أَجَّلَ|act;pass|pass|أَجَّلَ;أُجِّلَ||pass|الامْتِحَانُ|
pass|سَـ___ نَتَائِجُ الانْتِخَابَاتِ غَدًا.|The election results will be announced tomorrow.|أَعْلَنَ|act;pass|pass|تُعْلِنُ;تُعْلَنُ||pass|نَتَائِجُ|
pass|سَـ___ الوِزَارَةُ النَّتَائِجَ غَدًا.|The ministry will announce the results tomorrow.|أَعْلَنَ|act;pass|act|تُعْلِنُ;تُعْلَنُ||pass|الوِزَارَةُ|
pass|___ المَتْحَفُ يَوْمَ الإِثْنَيْنِ.|The museum is closed on Mondays.|أَغْلَقَ|act;pass|pass|يُغْلِقُ;يُغْلَقُ||pass|المَتْحَفُ|
pass|___ لِي إِنَّ المَطْعَمَ مُمْتَازٌ.|I was told the restaurant is excellent.|قَالَ|act;pass|pass|قَالَ;قِيلَ||pass|لِي|قِيلَ لِي: I was told.
pass|___ الجَائِزَةُ لِأَفْضَلِ طَالِبٍ.|The prize was given to the best student.|أَعْطَى|act;pass|pass|أَعْطَتِ;أُعْطِيَتِ||pass|الجَائِزَةُ|
`
});
