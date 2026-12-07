/* تركيب الجملة · Sentences: relative clauses (الَّذِي, الَّتِي), conditionals (إِذَا, إِنْ, لَوْ), linking words, comparing (أَكْبَرُ),
   exceptions (إِلَّا, غَيْر, سِوَى) and the circumstantial ḥāl. Written fully vowelled; shared/lines.js fades the sentence by level. */
buildLine({
  id: 'ar-syn', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    rel: 'الَّذِي، الَّتِي، الَّذِينَ · Relative clauses',
    cond: 'إِذَا، إِنْ، لَوْ · If',
    conn: 'لِأَنَّ، لِذٰلِكَ، رَغْمَ، بَيْنَمَا · Linking words',
    comp: 'أَكْبَرُ مِنْ، أَكْبَرُ مَدِينَةٍ، الكُبْرَى · Comparing',
    except: 'إِلَّا، غَيْر، سِوَى · Except, only',
    hal: 'جَاءَ مُبْتَسِمًا · The ḥāl (how)'
  },
  levels: { rel: 'B1', comp: 'B1', conn: 'B1', cond: 'B2', except: 'C1', hal: 'C1' },
  opts: {
    alladhi: { name: 'الَّذِي · who, which (masculine)', use: 'after a definite masculine noun: الكِتَابُ الَّذِي قَرَأْتُهُ' },
    allati: { name: 'الَّتِي · who, which (feminine, and plurals of things)', use: 'after a definite feminine noun or a plural of things: البُيُوتُ الَّتِي بُنِيَتْ' },
    alladhina: { name: 'الَّذِينَ · who (men, people)', use: 'after a definite plural of people: الرِّجَالُ الَّذِينَ رَأَيْتَهُمْ' },
    allawati: { name: 'اللَّوَاتِي · who (women)', use: 'after a definite plural of women: النِّسَاءُ اللَّوَاتِي تَكَلَّمْنَ (also اللَّاتِي)' },
    alladhani: { name: 'اللَّذَانِ · who (two)', use: 'after a definite dual (masculine), as subject: الطَّالِبَانِ اللَّذَانِ سَأَلَا' },
    none: { name: 'no relative word', use: 'after an indefinite noun the clause follows directly: قَرَأْتُ كِتَابًا يَتَكَلَّمُ عَنْ …' },
    ma: { name: 'مَا · what', use: 'what, whatever (with no noun before it): سَمِعْتُ مَا قُلْتَهُ' },
    man: { name: 'مَنْ · whoever, the one who', use: 'a person, with no noun before it: مَنْ يَدْرُسْ يَنْجَحْ' },
    idha: { name: 'إِذَا · if, when (real)', use: 'a real or likely condition, usually + the past tense: إِذَا وَصَلْتَ فَاتَّصِلْ بِي; also “whether”' },
    in: { name: 'إِنْ · if (formal)', use: 'a condition in formal style, + the jussive in both halves: إِنْ تَدْرُسْ تَنْجَحْ' },
    law: { name: 'لَوْ · if (unreal)', use: 'an imagined or past condition; the result often starts with لَـ: لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ' },
    la: { name: 'لَـ + past · would (have)', use: 'the result of لَوْ: لَسَافَرْتُ (I would travel / would have travelled)' },
    fa: { name: 'فَـ · then', use: 'starts the result of إِذَا when it is an order, a question, a negation or a sentence without a verb: فَانْتَظِرْنِي' },
    ind: { name: 'المَرْفُوع · ordinary present', use: 'a present with its normal ending' },
    jus: { name: 'المَجْزُوم · jussive', use: 'both halves of an إِنْ or مَنْ condition' },
    past: { name: 'المَاضِي · past tense', use: 'after إِذَا, even for the future' },
    sub: { name: 'المَنْصُوب · subjunctive', use: 'after أَنْ, حَتَّى' },
    liann: { name: 'لِأَنَّ · because', use: '+ a noun or pronoun ending: لِأَنَّنِي مَرِيضٌ' },
    lidhalika: { name: 'لِذٰلِكَ · so, therefore', use: 'the result comes after it: كُنْتُ مَرِيضًا، لِذٰلِكَ لَمْ أَذْهَبْ' },
    lakin: { name: 'لٰكِنْ / لٰكِنَّ · but', use: 'لٰكِنَّ + a noun or pronoun ending: لٰكِنَّهَا جَمِيلَةٌ' },
    raghm: { name: 'رَغْمَ · despite, although', use: 'رَغْمَ + a noun (رَغْمَ المَطَرِ) or رَغْمَ أَنَّ + a clause' },
    baynama: { name: 'بَيْنَمَا · while, whereas', use: 'two things at the same time, or a contrast' },
    indama: { name: 'عِنْدَمَا · when', use: 'at the time that: عِنْدَمَا وَصَلْتُ' },
    qabla: { name: 'قَبْلَ أَنْ · before', use: '+ the subjunctive: قَبْلَ أَنْ تَأْكُلَ' },
    bada: { name: 'بَعْدَ أَنْ · after', use: 'usually + the past: بَعْدَ أَنْ أَنْهَيْتُ عَمَلِي' },
    hatta: { name: 'حَتَّى · until, so that', use: '+ the past (until it happened) or + the subjunctive (so that)' },
    bisabab: { name: 'بِسَبَبِ · because of', use: '+ a noun: بِسَبَبِ الزَّحْمَةِ' },
    comp: { name: 'أَفْعَلُ مِنْ · -er than', use: 'the comparative, the same for both genders: القَاهِرَةُ أَكْبَرُ مِنْ عَمَّانَ' },
    supi: { name: 'أَفْعَلُ + noun · the …-est', use: 'the superlative in an iḍāfa with an indefinite noun: أَكْبَرُ مَدِينَةٍ' },
    supd: { name: 'الأَفْعَلُ / الفُعْلَى · the …-est (one)', use: 'with ال after a noun, agreeing in gender: المَدِينَةُ الكُبْرَى, أُخْتِي الكُبْرَى' },
    pos: { name: 'the plain adjective', use: 'no comparison: جَمِيلٌ' },
    akthar: { name: 'أَكْثَرُ + noun · more …', use: 'for adjectives with no أَفْعَل form, or long ones: أَكْثَرُ صُعُوبَةً' },
    nom: { name: 'مَرْفُوع · nominative', use: 'after إِلَّا in a negative sentence missing its subject, or the subject of a clause' },
    acc: { name: 'مَنْصُوب · accusative', use: 'after إِلَّا in a full affirmative sentence; the ḥāl' },
    gen: { name: 'مَجْرُور · genitive', use: 'after غَيْر and سِوَى' },
    illa: { name: 'إِلَّا · except', use: 'followed by the accusative in a full affirmative sentence' },
    ghayr: { name: 'غَيْرَ / سِوَى · except', use: 'followed by the genitive' }
  },
  rules: {
    rel: ['Relative clauses', 'After a definite noun use a relative word that agrees with it: الَّذِي (m.), الَّتِي (f. and plurals of things), الَّذِينَ (people), اللَّوَاتِي (women), اللَّذَانِ / اللَّتَانِ (two). After an indefinite noun use none: قَرَأْتُ كِتَابًا يَتَكَلَّمُ عَنْ مِصْرَ. If the noun is the object inside the clause, a pronoun refers back to it: الكِتَابُ الَّذِي قَرَأْتُهُ (the book that I read it). مَا (what) and مَنْ (who) stand alone.', 'الطَّالِبَةُ الَّتِي فَازَتْ مِنْ مِصْرَ. سَمِعْتُ مَا قُلْتَهُ.'],
    cond: ['If: إِذَا, إِنْ, لَوْ', 'إِذَا is the everyday “if, when” for real possibilities, followed by the past tense even for the future: إِذَا وَصَلْتَ مُبَكِّرًا فَانْتَظِرْنِي. The result takes فَـ when it is an order, a question, a negation or has no verb. إِنْ is more formal and puts both verbs in the jussive: إِنْ تَدْرُسْ تَنْجَحْ. لَوْ is for the unreal or the past, with لَـ + past in the result: لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ.', 'إِذَا سَمَحْتَ … ، لَوْ عَرَفْتُ لَأَخْبَرْتُكَ'],
    conn: ['Linking words', 'لِأَنَّ (because) and لٰكِنَّ (but) are sisters of إِنَّ: they take a noun in the accusative or a pronoun ending (لِأَنَّنِي, لٰكِنَّهَا). لِذٰلِكَ (so), بَيْنَمَا (while, whereas) and عِنْدَمَا (when) are followed by a normal sentence. قَبْلَ أَنْ takes the subjunctive, بَعْدَ أَنْ usually the past. بِسَبَبِ (because of) and رَغْمَ (despite) take a noun; رَغْمَ أَنَّ takes a clause.', 'لَمْ أَذْهَبْ لِأَنَّنِي مَرِيضٌ. كُنْتُ مَرِيضًا، لِذٰلِكَ لَمْ أَذْهَبْ.'],
    comp: ['Comparing', 'Adjectives of three root letters have a comparative on أَفْعَل, the same for both genders and without tanwin: كَبِير → أَكْبَرُ مِنْ, جَمِيل → أَجْمَلُ, جَيِّد → أَفْضَلُ / أَحْسَنُ; doubled roots: جَدِيد → أَجَدُّ, حَارّ → أَحَرُّ. For “the …-est”, put it before an indefinite noun (أَكْبَرُ مَدِينَةٍ) or use it with ال after the noun: البَيْتُ الأَكْبَرُ, feminine فُعْلَى: المَدِينَةُ الكُبْرَى. With longer adjectives use أَكْثَرُ + an accusative noun: أَكْثَرُ صُعُوبَةً.', 'القَاهِرَةُ أَكْبَرُ مِنْ عَمَّانَ. هِيَ أَكْبَرُ مَدِينَةٍ عَرَبِيَّةٍ.'],
    except: ['Except, only', 'إِلَّا (except): after a complete affirmative sentence the excepted noun is accusative: حَضَرَ الطُّلَّابُ إِلَّا خَالِدًا. After a negative that lacks a part, the word after إِلَّا fills that part and takes its case, giving “only”: مَا حَضَرَ إِلَّا خَالِدٌ (only Khalid came), لَا أُحِبُّ إِلَّا الشَّايَ. غَيْر and سِوَى (except) are followed by the genitive: نَجَحَ الجَمِيعُ غَيْرَ طَالِبَيْنِ.', 'حَضَرُوا إِلَّا وَاحِدًا. مَا حَضَرَ إِلَّا وَاحِدٌ.'],
    hal: ['The ḥāl: how or in what state', 'The ḥāl describes the state of someone while the action happens. It is an indefinite adjective, participle or verbal noun in the accusative: جَاءَتْ مُبْتَسِمَةً (she came smiling), عَادُوا مُنْتَصِرِينَ, وَصَلُوا مَشْيًا (on foot). It can also be a clause: a present verb (جَلَسَتْ تَقْرَأُ) or وَ + a sentence with a nominative subject (خَرَجْتُ وَالمَطَرُ يَنْزِلُ).', 'دَخَلَ الطِّفْلُ بَاكِيًا. خَرَجْتُ وَالمَطَرُ يَنْزِلُ.']
  },
  data: `
rel|هٰذَا هُوَ الكِتَابُ ___ قَرَأْتُهُ.|This is the book I read.||alladhi;allati;alladhina|alladhi|الَّذِي;الَّتِي;الَّذِينَ||rel|الكِتَابُ|The ـهُ in قَرَأْتُهُ refers back to the book.
rel|الطَّالِبَةُ ___ فَازَتْ بِالجَائِزَةِ مِنْ مِصْرَ.|The student who won the prize is from Egypt.||alladhi;allati;alladhina|allati|الَّذِي;الَّتِي;الَّذِينَ||rel|الطَّالِبَةُ|
rel|الرِّجَالُ ___ رَأَيْتَهُمْ أَمْسِ جِيرَانِي.|The men you saw yesterday are my neighbours.||alladhi;allati;alladhina|alladhina|الَّذِي;الَّتِي;الَّذِينَ||rel|الرِّجَالُ|
rel|قَرَأْتُ كِتَابًا ___ عَنْ تَارِيخِ مِصْرَ.|I read a book about the history of Egypt.||none;alladhi;allati|none|يَتَكَلَّمُ;الَّذِي يَتَكَلَّمُ;الَّتِي تَتَكَلَّمُ||rel|كِتَابًا|كِتَابًا is indefinite: no relative word.
rel|المَدِينَةُ ___ وُلِدْتُ فِيهَا صَغِيرَةٌ.|The town I was born in is small.||alladhi;allati;alladhina|allati|الَّذِي;الَّتِي;الَّذِينَ||rel|المَدِينَةُ|فِيهَا refers back to the town.
rel|هَلْ تَعْرِفُ المُهَنْدِسِينَ ___ يَعْمَلُونَ هُنَا؟|Do you know the engineers who work here?||alladhi;allati;alladhina|alladhina|الَّذِي;الَّتِي;الَّذِينَ||rel|المُهَنْدِسِينَ|
rel|النِّسَاءُ ___ تَكَلَّمْنَ فِي المُؤْتَمَرِ خَبِيرَاتٌ.|The women who spoke at the conference are experts.||alladhina;allawati;allati|allawati|الَّذِينَ;اللَّوَاتِي;الَّتِي||rel|النِّسَاءُ|
rel|سَمِعْتُ ___ قُلْتَهُ.|I heard what you said.||ma;man;alladhi|ma|مَا;مَنْ;الَّذِي||rel|سَمِعْتُ|الَّذِي is also possible here (= the thing that).|B1|الَّذِي
rel|___ يَدْرُسْ يَنْجَحْ.|Whoever studies succeeds.||man;ma;alladhi|man|مَنْ;مَا;الَّذِي||rel|يَدْرُسْ|مَنْ as “whoever” works like إِنْ: both verbs in the jussive.
rel|البُيُوتُ ___ بُنِيَتْ فِي القَرْنِ المَاضِي جَمِيلَةٌ.|The houses that were built last century are beautiful.||alladhi;allati;alladhina|allati|الَّذِي;الَّتِي;الَّذِينَ||rel|البُيُوتُ|Houses are things: الَّتِي.
rel|أَيْنَ الطَّالِبَانِ ___ سَأَلَا عَنِّي؟|Where are the two students who asked about me?||alladhani;alladhina;alladhi|alladhani|اللَّذَانِ;الَّذِينَ;الَّذِي||rel|الطَّالِبَانِ|Two: اللَّذَانِ.|B2
rel|هٰذَا صَدِيقٌ ___.|This is a friend I trust.||none;alladhi;allati|none|أَثِقُ بِهِ;الَّذِي أَثِقُ بِهِ;الَّتِي أَثِقُ بِهَا||rel|صَدِيقٌ|
rel|الشَّخْصُ ___ اتَّصَلَ بِكَ هُوَ أَخِي.|The person who called you is my brother.||alladhi;allati;alladhina|alladhi|الَّذِي;الَّتِي;الَّذِينَ||rel|الشَّخْصُ|
rel|لَا أَفْهَمُ ___ تَقُولُهُ.|I don’t understand what you’re saying.||ma;man;allati|ma|مَا;مَنْ;الَّتِي||rel|تَقُولُهُ|
rel|الأَخْبَارُ ___ سَمِعْنَاهَا مُقْلِقَةٌ.|The news we heard is worrying.||alladhi;allati;alladhina|allati|الَّذِي;الَّتِي;الَّذِينَ||rel|الأَخْبَارُ|
rel|شَكَرْتُ كُلَّ ___ سَاعَدَنِي.|I thanked everyone who helped me.||man;ma;allati|man|مَنْ;مَا;الَّتِي||rel|سَاعَدَنِي|
rel|رَأَيْتُ رَجُلًا ___ فِي الحَدِيقَةِ.|I saw a man sitting in the park.||none;alladhi;alladhina|none|يَجْلِسُ;الَّذِي يَجْلِسُ;الَّذِينَ يَجْلِسُونَ||rel|رَجُلًا|
rel|زُرْنَا القُرَى ___ تَقَعُ عَلَى النِّيلِ.|We visited the villages on the Nile.||alladhi;allati;alladhina|allati|الَّذِي;الَّتِي;الَّذِينَ||rel|القُرَى|
cond|___ وَصَلْتَ مُبَكِّرًا فَانْتَظِرْنِي.|If you get there early, wait for me.||idha;in;law|idha|إِذَا;إِنْ;لَوْ||cond|فَانْتَظِرْنِي|A real possibility with the past tense: إِذَا.
cond|___ كُنْتُ غَنِيًّا لَسَافَرْتُ حَوْلَ العَالَمِ.|If I were rich, I’d travel around the world.||idha;in;law|law|إِذَا;إِنْ;لَوْ||cond|لَسَافَرْتُ|Imagined, with لَـ in the result: لَوْ.
cond|___ تَدْرُسْ تَنْجَحْ.|If you study, you’ll succeed.||idha;in;law|in|إِذَا;إِنْ;لَوْ||cond|تَدْرُسْ|Two jussives (تَدْرُسْ, تَنْجَحْ): إِنْ.
cond|___ أَمْطَرَتْ غَدًا فَلَنْ نَخْرُجَ.|If it rains tomorrow, we won’t go out.||idha;in;law|idha|إِذَا;إِنْ;لَوْ||cond|غَدًا|
cond|___ عَرَفْتُ لَأَخْبَرْتُكَ.|If I had known, I would have told you.||idha;in;law|law|إِذَا;إِنْ;لَوْ||cond|لَأَخْبَرْتُكَ|
cond|سَأَتَّصِلُ بِكَ ___ احْتَجْتُ إِلَى مُسَاعَدَةٍ.|I’ll call you if I need help.||idha;in;law|idha|إِذَا;إِنْ;لَوْ||cond|احْتَجْتُ|
cond|___ تَأْتِ مَعَنَا تَسْتَمْتِعْ.|If you come with us, you’ll enjoy yourself.||idha;in;law|in|إِذَا;إِنْ;لَوْ||cond|تَأْتِ|
cond|___ لَمْ يَكُنِ الطَّرِيقُ مُزْدَحِمًا لَوَصَلْنَا فِي الوَقْتِ.|If the road hadn’t been so busy, we’d have arrived on time.||idha;in;law|law|إِذَا;إِنْ;لَوْ||cond|لَوَصَلْنَا|
cond|___ سَمَحْتَ، أَيْنَ المَحَطَّةُ؟|Excuse me, where is the station?||idha;in;law|idha|إِذَا;إِنْ;لَوْ||cond|سَمَحْتَ|إِذَا سَمَحْتَ (if you allow) = excuse me, please.
cond|لَوْ كُنْتُ مَكَانَكَ ___ هٰذَا العَرْضَ.|If I were you, I’d accept this offer.||la;fa;ind|la|لَقَبِلْتُ;فَأَقْبَلُ;أَقْبَلُ||cond|لَوْ|The result of لَوْ: لَـ + past.
cond|إِذَا كُنْتَ جَائِعًا ___ شَيْئًا.|If you’re hungry, eat something.||fa;la|fa|فَكُلْ;لَأَكَلْتَ||cond|إِذَا|An order as the result of إِذَا: start it with فَـ.
cond|إِنْ تَزُرْنَا ___ بِكَ.|If you visit us, we’ll welcome you.||jus;ind;la|jus|نُرَحِّبْ;نُرَحِّبُ;لَرَحَّبْنَا||cond|إِنْ|
cond|___ كَانَ عِنْدِي وَقْتٌ لَتَعَلَّمْتُ العَزْفَ عَلَى البِيَانُو.|If I had time, I’d learn to play the piano.||idha;in;law|law|إِذَا;إِنْ;لَوْ||cond|لَتَعَلَّمْتُ|
cond|إِذَا ___ إِلَى القَاهِرَةِ فَزُرِ الأَهْرَامَاتِ.|If you go to Cairo, visit the pyramids.||past;jus;ind|past|ذَهَبْتَ;تَذْهَبْ;تَذْهَبُ||cond|إِذَا|After إِذَا: the past, though it means the future.
conn|لَمْ أَذْهَبْ إِلَى العَمَلِ ___ مَرِيضٌ.|I didn’t go to work because I’m ill.||liann;lidhalika;lakin;raghm|liann|لِأَنَّنِي;لِذٰلِكَ;لٰكِنَّنِي;رَغْمَ أَنَّنِي||conn|مَرِيضٌ|
conn|كُنْتُ مَرِيضًا، ___ لَمْ أَذْهَبْ إِلَى العَمَلِ.|I was ill, so I didn’t go to work.||liann;lidhalika;lakin;raghm|lidhalika|لِأَنَّ;لِذٰلِكَ;لٰكِنْ;رَغْمَ أَنَّ||conn|لَمْ أَذْهَبْ|
conn|الشَّقَّةُ صَغِيرَةٌ ___ جَمِيلَةٌ.|The flat is small but nice.||liann;lidhalika;lakin;indama|lakin|لِأَنَّهَا;لِذٰلِكَ;لٰكِنَّهَا;عِنْدَمَا||conn|جَمِيلَةٌ|
conn|___ أَنَّهُ غَنِيٌّ، يَعِيشُ بِبَسَاطَةٍ.|Although he’s rich, he lives simply.||raghm;liann;lidhalika;baynama|raghm|رَغْمَ;لِأَنَّ;لِذٰلِكَ;بَيْنَمَا||conn|أَنَّهُ|
conn|___ كُنْتُ أَطْبُخُ، رَنَّ الهَاتِفُ.|While I was cooking, the phone rang.||baynama;lidhalika;raghm;qabla|baynama|بَيْنَمَا;لِذٰلِكَ;رَغْمَ;قَبْلَ||conn|كُنْتُ أَطْبُخُ|
conn|___ وَصَلْتُ إِلَى البَيْتِ نِمْتُ فَوْرًا.|When I got home I went straight to sleep.||indama;liann;lakin;hatta|indama|عِنْدَمَا;لِأَنَّ;لٰكِنَّ;حَتَّى||conn|وَصَلْتُ|
conn|اغْسِلْ يَدَيْكَ ___ أَنْ تَأْكُلَ.|Wash your hands before you eat.||qabla;bada;hatta;indama|qabla|قَبْلَ;بَعْدَ;حَتَّى;عِنْدَمَا||conn|تَأْكُلَ|
conn|___ أَنْ أَنْهَيْتُ عَمَلِي خَرَجْتُ مَعَ أَصْدِقَائِي.|After I finished work I went out with my friends.||bada;qabla;baynama;liann|bada|بَعْدَ;قَبْلَ;بَيْنَمَا;لِأَنَّ||conn|أَنْهَيْتُ|
conn|انْتَظَرْتُ ___ وَصَلَتِ الحَافِلَةُ.|I waited until the bus came.||hatta;qabla;liann;lakin|hatta|حَتَّى;قَبْلَ;لِأَنَّ;لٰكِنَّ||conn|وَصَلَتِ|
conn|أَدْرُسُ كَثِيرًا ___ أَنْجَحَ فِي الامْتِحَانِ.|I study a lot so that I pass the exam.||hatta;lidhalika;liann;raghm|hatta|حَتَّى;لِذٰلِكَ;لِأَنَّ;رَغْمَ||conn|أَنْجَحَ|حَتَّى + the subjunctive: so that.
conn|الطَّقْسُ جَمِيلٌ، ___ سَنَذْهَبُ إِلَى البَحْرِ.|The weather’s nice, so we’ll go to the sea.||liann;lidhalika;lakin;baynama|lidhalika|لِأَنَّ;لِذٰلِكَ;لٰكِنَّ;بَيْنَمَا||conn|سَنَذْهَبُ|
conn|أُحِبُّ القَهْوَةَ، ___ أُخْتِي تُفَضِّلُ الشَّايَ.|I like coffee, whereas my sister prefers tea.||baynama;lidhalika;liann;qabla|baynama|بَيْنَمَا;لِذٰلِكَ;لِأَنَّ;قَبْلَ||conn|تُفَضِّلُ|
conn|تَأَخَّرْنَا ___ الزَّحْمَةِ.|We were late because of the traffic.||bisabab;liann;lidhalika;raghm|bisabab|بِسَبَبِ;لِأَنَّ;لِذٰلِكَ;رَغْمَ||conn|الزَّحْمَةِ|A noun after it: بِسَبَبِ.
conn|خَرَجْنَا ___ المَطَرِ.|We went out despite the rain.||raghm;bisabab;liann;hatta|raghm|رَغْمَ;بِسَبَبِ;لِأَنَّ;حَتَّى||conn|المَطَرِ|
conn|لَا أَعْرِفُ ___ كَانَ سَيَأْتِي أَمْ لَا.|I don’t know whether he’ll come or not.||idha;liann;indama;lakin|idha|إِذَا;لِأَنَّ;عِنْدَمَا;لٰكِنْ||conn|أَمْ لَا|إِذَا also means “whether”.
conn|ذَهَبَ إِلَى الطَّبِيبِ ___ يَشْعُرُ بِأَلَمٍ.|He went to the doctor because he was in pain.||liann;lidhalika;raghm;hatta|liann|لِأَنَّهُ;لِذٰلِكَ;رَغْمَ أَنَّهُ;حَتَّى||conn|يَشْعُرُ|
comp|القَاهِرَةُ ___ مِنْ عَمَّانَ.|Cairo is bigger than Amman.|كَبِير|comp;pos;supd|comp|أَكْبَرُ;كَبِيرَةٌ;الكُبْرَى||comp|مِنْ|أَفْعَلُ مِنْ: the same form for a feminine subject.
comp|القَاهِرَةُ ___ مَدِينَةٍ فِي العَالَمِ العَرَبِيِّ.|Cairo is the largest city in the Arab world.|كَبِير|supi;supd;pos|supi|أَكْبَرُ;الكُبْرَى;كَبِيرَةٌ||comp|مَدِينَةٍ|Before an indefinite noun: أَكْبَرُ مَدِينَةٍ.
comp|هٰذِهِ هِيَ المَدِينَةُ ___.|This is the biggest city.|كَبِير|supd;comp;pos|supd|الكُبْرَى;أَكْبَرُ;كَبِيرَةٌ||comp|المَدِينَةُ|After a feminine noun with ال: الكُبْرَى.
comp|أَخِي ___ مِنِّي بِسَنَتَيْنِ.|My brother is two years older than me.|كَبِير|comp;pos;supd|comp|أَكْبَرُ;كَبِيرٌ;الأَكْبَرُ||comp|مِنِّي|
comp|هٰذَا ___ فِيلْمٍ شَاهَدْتُهُ.|This is the best film I’ve seen.|جَيِّد|supi;supd;pos|supi|أَفْضَلُ;الأَفْضَلُ;جَيِّدٌ||comp|فِيلْمٍ|
comp|أُخْتِي ___ تَعْمَلُ فِي دُبَيّ.|My older sister works in Dubai.|كَبِير|supd;comp;pos|supd|الكُبْرَى;أَكْبَرُ;كَبِيرَةٌ||comp|أُخْتِي|
comp|الطَّقْسُ اليَوْمَ ___ مِنْ أَمْسِ.|The weather is hotter today than yesterday.|حَارّ|comp;pos;supd|comp|أَحَرُّ;حَارٌّ;الأَحَرُّ||comp|مِنْ|A doubled root: حَارّ → أَحَرُّ.
comp|هٰذَا الدَّرْسُ ___ صُعُوبَةً مِنَ الأَوَّلِ.|This lesson is more difficult than the first.|صَعْب|akthar;comp;pos|akthar|أَكْثَرُ;أَصْعَبُ;صَعْبٌ||comp|صُعُوبَةً|With a noun after it (صُعُوبَةً): أَكْثَرُ.
comp|مَنْ ___ لَاعِبٍ فِي الفَرِيقِ؟|Who is the best player in the team?|حَسَن|supi;supd;pos|supi|أَحْسَنُ;الأَحْسَنُ;حَسَنٌ||comp|لَاعِبٍ|
comp|هٰذِهِ السَّيَّارَةُ ___ مِنْ تِلْكَ.|This car is cheaper than that one.|رَخِيص|comp;pos;supd|comp|أَرْخَصُ;رَخِيصَةٌ;الأَرْخَصُ||comp|مِنْ|
comp|زُرْنَا ___ مَسْجِدٍ فِي المَدِينَةِ.|We visited the oldest mosque in the city.|قَدِيم|supi;supd;pos|supi|أَقْدَمَ;الأَقْدَمَ;قَدِيمًا||comp|مَسْجِدٍ|
comp|نَحْنُ فِي حَاجَةٍ إِلَى بَيْتٍ ___.|We need a bigger house.|كَبِير|comp;pos;supd|comp|أَكْبَرَ;كَبِيرٍ;الأَكْبَرِ||comp|بَيْتٍ|أَكْبَر takes no tanwin; its genitive ends in ـَ.
comp|هِيَ ___ طَالِبَةٍ فِي الصَّفِّ.|She is the cleverest student in the class.|ذَكِيّ|supi;pos;supd|supi|أَذْكَى;ذَكِيَّةٌ;الذَّكِيَّةُ||comp|طَالِبَةٍ|
comp|الجَوُّ هُنَا ___ جِدًّا.|The weather here is very nice.|جَمِيل|pos;comp;supd|pos|جَمِيلٌ;أَجْمَلُ;الأَجْمَلُ||comp|جِدًّا|No comparison: the plain adjective.
except|حَضَرَ الطُّلَّابُ إِلَّا ___.|All the students came except Khalid.|خَالِد|acc;nom;gen|acc|خَالِدًا;خَالِدٌ;خَالِدٍ||except|حَضَرَ الطُّلَّابُ|A complete affirmative sentence: accusative after إِلَّا.
except|مَا حَضَرَ إِلَّا ___.|Only Khalid came.|خَالِد|acc;nom;gen|nom|خَالِدًا;خَالِدٌ;خَالِدٍ||except|مَا حَضَرَ|The verb lacks its subject: خَالِدٌ is the subject, nominative.
except|لَا أُحِبُّ إِلَّا ___.|I only like tea.|شَاي|acc;nom;gen|acc|الشَّايَ;الشَّايُ;الشَّايِ||except|لَا أُحِبُّ|The verb lacks its object: accusative.
except|قَرَأْتُ الكُتُبَ كُلَّهَا إِلَّا ___.|I read all the books except one.|كِتَاب|acc;nom;gen|acc|كِتَابًا وَاحِدًا;كِتَابٌ وَاحِدٌ;كِتَابٍ وَاحِدٍ||except|كُلَّهَا|
except|نَجَحَ الطُّلَّابُ غَيْرَ ___.|All the students passed except two.|طَالِب|nom;gen|gen|طَالِبَانِ;طَالِبَيْنِ||except|غَيْرَ|After غَيْر: the genitive.
except|لَيْسَ عِنْدِي إِلَّا ___.|I have only one brother.|أَخ|nom;acc;gen|nom|أَخٌ وَاحِدٌ;أَخًا وَاحِدًا;أَخٍ وَاحِدٍ||except|لَيْسَ عِنْدِي|لَيْسَ lacks its subject: nominative.
except|كُلُّ المَحَلَّاتِ مُغْلَقَةٌ ___ الصَّيْدَلِيَّةَ.|All the shops are closed except the pharmacy.||illa;ghayr|illa|إِلَّا;غَيْرَ||except|الصَّيْدَلِيَّةَ|الصَّيْدَلِيَّةَ is accusative, so إِلَّا. After غَيْرَ it would be الصَّيْدَلِيَّةِ.
except|جَاءَ الضُّيُوفُ كُلُّهُمْ ___ رَجُلٍ وَاحِدٍ.|All the guests came except one man.||illa;ghayr|ghayr|إِلَّا;غَيْرَ||except|رَجُلٍ|رَجُلٍ is genitive, so غَيْرَ.
except|مَا الحَيَاةُ إِلَّا ___.|Life is nothing but a journey.|رِحْلَة|acc;nom;gen|nom|رِحْلَةً;رِحْلَةٌ;رِحْلَةٍ||except|مَا الحَيَاةُ|The sentence lacks its predicate: nominative.
except|لَمْ يَبْقَ فِي الثَّلَّاجَةِ إِلَّا ___ مِنَ الجُبْنِ.|There’s only a little cheese left in the fridge.|قَلِيل|acc;nom;gen|nom|قَلِيلًا;قَلِيلٌ;قَلِيلٍ||except|لَمْ يَبْقَ|
except|أَعْرِفُ كُلَّ الجِيرَانِ سِوَى ___.|I know all the neighbours except the new one.|جَار|acc;nom;gen|gen|الجَارَ الجَدِيدَ;الجَارُ الجَدِيدُ;الجَارِ الجَدِيدِ||except|سِوَى|
except|نَجَحَ الطُّلَّابُ إِلَّا ___.|All the students passed except two.|طَالِب|acc;nom|acc|طَالِبَيْنِ;طَالِبَانِ||except|نَجَحَ الطُّلَّابُ|
hal|دَخَلَ الطِّفْلُ الغُرْفَةَ ___.|The child came into the room crying.|بَاكٍ|acc;nom|acc|بَاكِيًا;بَاكٍ||hal|دَخَلَ|The state while acting (the ḥāl): accusative.
hal|عَادَ الجُنُودُ ___.|The soldiers returned victorious.|مُنْتَصِر|acc;nom|acc|مُنْتَصِرِينَ;مُنْتَصِرُونَ||hal|عَادَ|
hal|خَرَجْتُ مِنَ البَيْتِ ___ يَنْزِلُ.|I left the house while it was raining.|المَطَر|nom;acc;gen|nom|وَالمَطَرُ;وَالمَطَرَ;وَالمَطَرِ||hal|يَنْزِلُ|A ḥāl clause with وَ: its subject is nominative.
hal|جَاءَتْ سَارَةُ ___.|Sara came in smiling.|مُبْتَسِم|acc;nom|acc|مُبْتَسِمَةً;مُبْتَسِمَةٌ||hal|جَاءَتْ|
hal|نَامَ الأَطْفَالُ ___.|The children went to sleep happy.|سَعِيد|acc;nom|acc|سُعَدَاءَ;سُعَدَاءُ||hal|نَامَ|سُعَدَاء takes no tanwin: accusative ـَ.
hal|رَأَيْتُهُ ___ فِي المَقْهَى.|I saw him sitting in the café.|جَالِس|acc;nom|acc|جَالِسًا;جَالِسٌ||hal|رَأَيْتُهُ|
hal|تَكَلَّمَ المُدِيرُ ___.|The manager spoke angrily.|غَاضِب|acc;nom|acc|غَاضِبًا;غَاضِبٌ||hal|تَكَلَّمَ|
hal|وَصَلَ الطُّلَّابُ إِلَى المَدْرَسَةِ ___.|The students arrived at school on foot.|مَشْي|acc;nom|acc|مَشْيًا;مَشْيٌ||hal|وَصَلَ|A verbal noun can be a ḥāl: مَشْيًا (walking).
hal|عَاشَ فِي المَدِينَةِ ___ عَنْ أَهْلِهِ.|He lived in the city far from his family.|بَعِيد|acc;nom|acc|بَعِيدًا;بَعِيدٌ||hal|عَاشَ|
hal|جَلَسَتِ البِنْتُ ___ كِتَابًا.|The girl sat reading a book.|قَرَأَ|ind;past;sub|ind|تَقْرَأُ;قَرَأَتْ;تَقْرَأَ||hal|جَلَسَتِ|A present verb can be a ḥāl: جَلَسَتْ تَقْرَأُ.
hal|سَافَرَ أَبِي ___ وَعَادَ بِالطَّائِرَةِ.|My father travelled by car and came back by plane.|رَاكِب|acc;nom|acc|رَاكِبًا سَيَّارَتَهُ;رَاكِبٌ سَيَّارَتَهُ||hal|سَافَرَ|
`
});
