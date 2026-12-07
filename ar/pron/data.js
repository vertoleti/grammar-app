/* الضمائر · Pronouns: I, you, he; my, your, his (possessive endings); I have (عِنْدِي، لِي، مَعِي); object endings on verbs;
   كُلّ، بَعْض، نَفْس and وَحْد. Written fully vowelled; shared/lines.js fades the sentence by level. Format: see shared/lines.js. */
buildLine({
  id: 'ar-pron', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    pers: 'أَنَا، أَنْتَ، هُوَ · Personal pronouns',
    poss: 'كِتَابِي، كِتَابُكَ · My, your, his',
    inda: 'عِنْدِي، لِي، مَعِي · I have',
    obj: 'يَعْرِفُنِي، رَأَيْتُهُ · Object endings',
    kull: 'كُلّ، بَعْض، نَفْس، وَحْد · Every, all, some, self'
  },
  levels: { pers: 'A1', poss: 'A1', inda: 'A1', obj: 'A2', kull: 'A2' },
  opts: {
    ana: { name: 'أَنَا · I', use: 'the speaker: verb ending ـتُ (past), prefix أَ (present); ending ـِي on nouns, ـنِي on verbs' },
    anta: { name: 'أَنْتَ · you (man)', use: 'one man: ending ـكَ' },
    anti: { name: 'أَنْتِ · you (woman)', use: 'one woman: ending ـكِ' },
    huwa: { name: 'هُوَ · he, it (masculine)', use: 'a man or a masculine thing: ending ـهُ (ـهِ after i)' },
    hiya: { name: 'هِيَ · she, it (feminine, and plurals of things)', use: 'a woman, a feminine thing, and any plural of things: ending ـهَا' },
    nahnu: { name: 'نَحْنُ · we', use: 'ending ـنَا, on nouns and verbs alike' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'several people (men or mixed): ending ـكُمْ' },
    antunna: { name: 'أَنْتُنَّ · you (several women)', use: 'several women: ending ـكُنَّ' },
    hum: { name: 'هُمْ · they (people)', use: 'several people (men or mixed): ending ـهُمْ (ـهِمْ after i)' },
    hunna: { name: 'هُنَّ · they (women)', use: 'several women: ending ـهُنَّ (ـهِنَّ after i)' },
    every: { name: 'كُلّ + indefinite singular · every', use: 'كُلُّ طَالِبٍ = every student, كُلَّ يَوْمٍ = every day' },
    all: { name: 'كُلّ + definite plural · all', use: 'كُلُّ الطُّلَّابِ = all the students' },
    whole: { name: 'كُلّ + definite singular · the whole', use: 'كُلَّ اللَّيْلِ = the whole night' },
    nafs: { name: 'نَفْس · same, -self', use: 'نَفْسُ الشَّيْءِ = the same thing; بِنَفْسِي = myself' },
    bad: { name: 'بَعْض · some', use: 'بَعْضُ + a definite plural: بَعْضُ الكُتُبِ = some of the books' }
  },
  rules: {
    pers: ['Personal pronouns', 'أَنَا I, أَنْتَ you (m.), أَنْتِ you (f.), هُوَ he, هِيَ she, نَحْنُ we, أَنْتُمْ you (pl.), أَنْتُنَّ you (pl. f.), هُمْ they, هُنَّ they (f.). Because the verb already shows the person, the pronoun is often left out: أَدْرُسُ = I study. You need it in sentences without a verb: أَنَا طَالِبٌ.', 'أَنَا مِنْ مِصْرَ. هِيَ طَبِيبَةٌ. نَحْنُ نَعْمَلُ هُنَا.'],
    poss: ['My, your, his: possessive endings', 'Possession is an ending on the noun: ـِي my, ـُكَ your (m.), ـُكِ your (f.), ـُهُ his, ـُهَا her, ـُنَا our, ـُكُمْ your (pl.), ـُهُمْ their. The noun keeps its case vowel before the ending (كِتَابُكَ, فِي كِتَابِكَ); after an i, ـهُ and ـهُمْ become ـهِ and ـهِمْ. ـة becomes ـت: سَيَّارَة → سَيَّارَتِي. A noun with an ending is definite: no ال.', 'كِتَابِي، سَيَّارَتُكَ، فِي بَيْتِهِمْ'],
    inda: ['I have', 'Arabic has no verb “to have”. It uses عِنْدَ (at), لِ (for) or مَعَ (with) + an ending: عِنْدِي سَيَّارَةٌ = I have a car (at me is a car). The thing you have is the subject, in the nominative. لِي is common for family and body parts (لِي أَخٌ), مَعِي for what you carry now (مَعِي مَالٌ). In the negative: لَيْسَ عِنْدِي; in the past: كَانَ عِنْدِي.', 'عِنْدِي أَخٌ. هَلْ مَعَكَ قَلَمٌ؟ لَيْسَ عِنْدِي وَقْتٌ.'],
    obj: ['Object endings on verbs', 'An object pronoun is an ending on the verb, the same as the possessive endings except “me”, which is ـنِي on a verb (يَعْرِفُنِي, not ـي). A plural of things is “it” in the feminine: المَفَاتِيحُ؟ وَضَعْتُهَا = the keys? I put them (lit. it) there.', 'أَعْرِفُهُ. رَأَيْتُهَا. يُسَاعِدُنَا. تَسْمَعُنِي؟'],
    kull: ['كُلّ, بَعْض, نَفْس and وَحْد', 'كُلّ + an indefinite singular means every (كُلَّ يَوْمٍ), + a definite plural all (كُلُّ الطُّلَّابِ), + a definite singular the whole (كُلَّ اللَّيْلِ). بَعْضُ + a definite plural = some of. نَفْسُ before a noun means the same (نَفْسُ الشَّارِعِ); with an ending it means -self (بِنَفْسِي = myself). وَحْدَ + an ending means alone: وَحْدِي, وَحْدَهَا.', 'أَدْرُسُ كُلَّ يَوْمٍ. قَرَأْتُ بَعْضَ الكُتُبِ. سَافَرَتْ وَحْدَهَا.']
  },
  data: `
pers|___ أَدْرُسُ الطِّبَّ.|I study medicine.||ana;anta;huwa;nahnu|ana|أَنَا;أَنْتَ;هُوَ;نَحْنُ||pers|أَدْرُسُ|The prefix أَ in أَدْرُسُ means “I”.
pers|هَلْ ___ تَسْكُنِينَ فِي دِمَشْقَ؟|Do you live in Damascus? (to a woman)||anta;anti;hiya;huwa|anti|أَنْتَ;أَنْتِ;هِيَ;هُوَ||pers|تَسْكُنِينَ|تَـ…ـِينَ is the ending for “you” said to a woman.
pers|___ نَعْمَلُ فِي شَرِكَةٍ كَبِيرَةٍ.|We work in a big company.||ana;nahnu;hum;antum|nahnu|أَنَا;نَحْنُ;هُمْ;أَنْتُمْ||pers|نَعْمَلُ|The prefix نَـ means “we”.
pers|___ يَلْعَبُونَ كُرَةَ القَدَمِ.|They play football.||huwa;hum;antum;nahnu|hum|هُوَ;هُمْ;أَنْتُمْ;نَحْنُ||pers|يَلْعَبُونَ|يَـ…ـُونَ: they.
pers|___ تَكْتُبُ رِسَالَةً لِأُمِّهَا.|She is writing a letter to her mother.||anta;hiya;huwa;ana|hiya|أَنْتَ;هِيَ;هُوَ;أَنَا||pers|لِأُمِّهَا|تَكْتُبُ can be “you” (m.) or “she”; لِأُمِّهَا (her mother) shows it is “she”.
pers|___ مُهَنْدِسٌ وَهِيَ طَبِيبَةٌ.|He is an engineer and she is a doctor.||huwa;hiya;hum;ana|huwa|هُوَ;هِيَ;هُمْ;أَنَا||pers|مُهَنْدِسٌ|
pers|هَلْ ___ مِنْ تُونِسَ يَا سَامِي؟|Are you from Tunisia, Sami?||anta;anti;huwa;antum|anta|أَنْتَ;أَنْتِ;هُوَ;أَنْتُمْ||pers|يَا سَامِي|
pers|___ طَالِبَاتٌ مُجْتَهِدَاتٌ.|They are hard-working students (women).||hum;hunna;hiya;antunna|hunna|هُمْ;هُنَّ;هِيَ;أَنْتُنَّ||pers|طَالِبَاتٌ|
pers|___ تَتَكَلَّمُونَ العَرَبِيَّةَ جَيِّدًا.|You (all) speak Arabic well.||anta;antum;hum;nahnu|antum|أَنْتَ;أَنْتُمْ;هُمْ;نَحْنُ||pers|تَتَكَلَّمُونَ|تَـ…ـُونَ: you, several people.
pers|هَلْ ___ مُتَزَوِّجَةٌ؟|Are you married? (to a woman)||anta;anti;hiya;ana|anti|أَنْتَ;أَنْتِ;هِيَ;أَنَا||pers|مُتَزَوِّجَةٌ|
pers|___ أُخْتِي الكُبْرَى.|She is my older sister.||huwa;hiya;anti;ana|hiya|هُوَ;هِيَ;أَنْتِ;أَنَا||pers|الكُبْرَى|
pers|مَنْ ___؟ أَنَا أَحْمَدُ.|Who are you? I’m Ahmad.||anta;huwa;hum;nahnu|anta|أَنْتَ;هُوَ;هُمْ;نَحْنُ||pers|أَنَا أَحْمَدُ|
pers|___ مِنْ مِصْرَ، وَأَنْتُمْ؟|We’re from Egypt, and you?||nahnu;ana;hum;antum|nahnu|نَحْنُ;أَنَا;هُمْ;أَنْتُمْ||pers|وَأَنْتُمْ|
pers|___ يَشْرَبُ القَهْوَةَ كُلَّ صَبَاحٍ.|He drinks coffee every morning.||huwa;hiya;ana;nahnu|huwa|هُوَ;هِيَ;أَنَا;نَحْنُ||pers|يَشْرَبُ|
pers|___ يَدْرُسْنَ فِي المَكْتَبَةِ.|They (women) study in the library.||hum;hunna;nahnu;antunna|hunna|هُمْ;هُنَّ;نَحْنُ;أَنْتُنَّ||pers|يَدْرُسْنَ|يَـ…ـْنَ: they, women.
pers|هَلْ ___ مُتْعَبٌ اليَوْمَ يَا عَلِيُّ؟|Are you tired today, Ali?||anta;anti;huwa;ana|anta|أَنْتَ;أَنْتِ;هُوَ;أَنَا||pers|يَا عَلِيُّ|
pers|___ تَعْمَلْنَ فِي المُسْتَشْفَى نَفْسِهِ؟|Do you (women) work in the same hospital?||antum;antunna;hunna;anti|antunna|أَنْتُمْ;أَنْتُنَّ;هُنَّ;أَنْتِ||pers|تَعْمَلْنَ|تَـ…ـْنَ: you, several women.
pers|قَالَتْ لِي: «___ صَدِيقِي».|She said to me: “You are my friend.” (to a man)||anta;anti;huwa;hiya|anta|أَنْتَ;أَنْتِ;هُوَ;هِيَ||pers|صَدِيقِي|
poss|هٰذِهِ ___.|This is my car.|سَيَّارَة|ana;anta;huwa;hiya|ana|سَيَّارَتِي;سَيَّارَتُكَ;سَيَّارَتُهُ;سَيَّارَتُهَا||poss|هٰذِهِ|ـة becomes ـت before an ending: سَيَّارَتِي.
poss|مَا ___؟|What’s your name? (to a man)|اسْم|ana;anta;anti;huwa|anta|اسْمِي;اسْمُكَ;اسْمُكِ;اسْمُهُ||poss|مَا|
poss|مَا ___ يَا مَرْيَمُ؟|What’s your name, Maryam?|اسْم|ana;anta;anti;hiya|anti|اسْمِي;اسْمُكَ;اسْمُكِ;اسْمُهَا||poss|يَا مَرْيَمُ|
poss|___ طَبِيبٌ.|My father is a doctor.|أَب|ana;anta;huwa;hiya|ana|أَبِي;أَبُوكَ;أَبُوهُ;أَبُوهَا||poss|طَبِيبٌ|أَب (and أَخ) add a long vowel before most endings: أَبُوكَ, أَخُوهُ; but “my” is أَبِي.
poss|لَيْلَى فِي ___.|Layla is in her room.|غُرْفَة|ana;anta;huwa;hiya|hiya|غُرْفَتِي;غُرْفَتِكَ;غُرْفَتِهِ;غُرْفَتِهَا||poss|لَيْلَى|After فِي the noun is genitive: غُرْفَتِهَا.
poss|نَحْنُ نُحِبُّ ___ الجَدِيدَ.|We love our new house.|بَيْت|ana;anta;nahnu;hum|nahnu|بَيْتِي;بَيْتَكَ;بَيْتَنَا;بَيْتَهُمْ||poss|نَحْنُ|
poss|أَيْنَ ___ يَا أَوْلَادُ؟|Where are your books, children?|كُتُب|ana;anta;antum;hum|antum|كُتُبِي;كُتُبُكَ;كُتُبُكُمْ;كُتُبُهُمْ||poss|يَا أَوْلَادُ|
poss|الطُّلَّابُ فِي ___.|The students are in their classroom.|صَفّ|ana;anta;huwa;hum|hum|صَفِّي;صَفِّكَ;صَفِّهِ;صَفِّهِمْ||poss|الطُّلَّابُ|After an i, ـهُمْ becomes ـهِمْ.
poss|___ كَبِيرَةٌ.|My family is big.|عَائِلَة|ana;anta;huwa;nahnu|ana|عَائِلَتِي;عَائِلَتُكَ;عَائِلَتُهُ;عَائِلَتُنَا||poss|كَبِيرَةٌ|
poss|هَلْ ___ بَعِيدٌ يَا سَيِّدِي؟|Is your office far, sir?|مَكْتَب|ana;anta;anti;huwa|anta|مَكْتَبِي;مَكْتَبُكَ;مَكْتَبُكِ;مَكْتَبُهُ||poss|يَا سَيِّدِي|
poss|هِيَ تَسْكُنُ مَعَ ___.|She lives with her husband.|زَوْج|ana;anta;huwa;hiya|hiya|زَوْجِي;زَوْجِكَ;زَوْجِهِ;زَوْجِهَا||poss|هِيَ|
poss|___ فِي الثَّلَّاجَةِ.|Your food is in the fridge. (to a woman)|طَعَام|ana;anta;anti;hiya|anti|طَعَامِي;طَعَامُكَ;طَعَامُكِ;طَعَامُهَا||poss|الثَّلَّاجَةِ|
poss|هٰذِهِ صُورَةُ ___.|This is a picture of our family.|عَائِلَة|ana;nahnu;huwa;hum|nahnu|عَائِلَتِي;عَائِلَتِنَا;عَائِلَتِهِ;عَائِلَتِهِمْ||poss|صُورَةُ|
poss|هُمْ يَزُورُونَ ___ كُلَّ أُسْبُوعٍ.|They visit their grandmother every week.|جَدَّة|ana;anta;huwa;hum|hum|جَدَّتِي;جَدَّتَكَ;جَدَّتَهُ;جَدَّتَهُمْ||poss|هُمْ|
poss|___ أُسْتَاذٌ فِي الجَامِعَةِ.|Her brother is a professor at the university.|أَخ|ana;anta;huwa;hiya|hiya|أَخِي;أَخُوكَ;أَخُوهُ;أَخُوهَا||poss|أُسْتَاذٌ|
poss|كَيْفَ ___ الجَدِيدُ؟|How is your new job? (to a woman)|عَمَل|ana;anta;anti;hiya|anti|عَمَلِي;عَمَلُكَ;عَمَلُكِ;عَمَلُهَا||poss|كَيْفَ|
poss|تَعَالَوْا إِلَى ___ مَسَاءً.|Come to our house this evening.|بَيْت|ana;nahnu;antum;hum|nahnu|بَيْتِي;بَيْتِنَا;بَيْتِكُمْ;بَيْتِهِمْ||poss|تَعَالَوْا|
poss|المُدِيرَةُ فِي ___.|The director is in her office.|مَكْتَب|ana;huwa;hiya;hum|hiya|مَكْتَبِي;مَكْتَبِهِ;مَكْتَبِهَا;مَكْتَبِهِمْ||poss|المُدِيرَةُ|
poss|نَسِيتُ ___ فِي البَيْتِ.|I forgot my phone at home.|هَاتِف|ana;anta;huwa;nahnu|ana|هَاتِفِي;هَاتِفَكَ;هَاتِفَهُ;هَاتِفَنَا||poss|نَسِيتُ|
poss|هَلْ هٰذِهِ ___ يَا أَوْلَادُ؟|Is this your ball, children?|كُرَة|ana;antum;hum;nahnu|antum|كُرَتِي;كُرَتُكُمْ;كُرَتُهُمْ;كُرَتُنَا||poss|يَا أَوْلَادُ|
inda|___ أَخٌ وَأُخْتَانِ.|I have a brother and two sisters.||ana;anta;huwa;hiya|ana|عِنْدِي;عِنْدَكَ;عِنْدَهُ;عِنْدَهَا||inda|أَخٌ|
inda|هَلْ ___ سَيَّارَةٌ يَا خَالِدُ؟|Do you have a car, Khalid?||ana;anta;anti;huwa|anta|عِنْدِي;عِنْدَكَ;عِنْدَكِ;عِنْدَهُ||inda|يَا خَالِدُ|
inda|___ ثَلَاثَةُ أَوْلَادٍ.|They have three children.||huwa;hiya;nahnu;hum|hum|عِنْدَهُ;عِنْدَهَا;عِنْدَنَا;عِنْدَهُمْ||inda|ثَلَاثَةُ أَوْلَادٍ|
inda|سَلْمَى ___ امْتِحَانٌ غَدًا.|Salma has an exam tomorrow.||huwa;hiya;anti;ana|hiya|عِنْدَهُ;عِنْدَهَا;عِنْدَكِ;عِنْدِي||inda|سَلْمَى|
inda|لَيْسَ ___ وَقْتٌ الآنَ.|I don’t have time now.||ana;anta;huwa;nahnu|ana|عِنْدِي;عِنْدَكَ;عِنْدَهُ;عِنْدَنَا||inda|لَيْسَ|Not having: لَيْسَ عِنْدِي.
inda|___ اجْتِمَاعٌ فِي العَاشِرَةِ.|We have a meeting at ten.||ana;nahnu;antum;hum|nahnu|عِنْدِي;عِنْدَنَا;عِنْدَكُمْ;عِنْدَهُمْ||inda|اجْتِمَاعٌ|
inda|هَلْ ___ أَسْئِلَةٌ يَا طُلَّابُ؟|Do you have any questions, students?||anta;antum;hum;nahnu|antum|عِنْدَكَ;عِنْدَكُمْ;عِنْدَهُمْ;عِنْدَنَا||inda|يَا طُلَّابُ|
inda|المَطْعَمُ ___ طَعَامٌ نَبَاتِيٌّ.|The restaurant has vegetarian food.||huwa;hiya;hum;ana|huwa|عِنْدَهُ;عِنْدَهَا;عِنْدَهُمْ;عِنْدِي||inda|المَطْعَمُ|مَطْعَم is masculine: عِنْدَهُ.
inda|هَلْ ___ قَلَمٌ؟|Have you got a pen on you? (to a man)||ana;anta;huwa;hiya|anta|مَعِي;مَعَكَ;مَعَهُ;مَعَهَا||inda|قَلَمٌ|Something you carry right now: مَعَ.
inda|لَيْسَ ___ مَالٌ، نَسِيتُ مَحْفَظَتِي.|I have no money on me, I forgot my wallet.||ana;anta;huwa;nahnu|ana|مَعِي;مَعَكَ;مَعَهُ;مَعَنَا||inda|نَسِيتُ|
inda|___ صَدِيقٌ فِي بَيْرُوتَ.|I have a friend in Beirut.||ana;anta;huwa;hiya|ana|لِي;لَكَ;لَهُ;لَهَا||inda|صَدِيقٌ|For people you are related to, لِي is common: لِي صَدِيقٌ.
inda|___ عَيْنَانِ جَمِيلَتَانِ.|You have beautiful eyes. (to a woman)||ana;anta;anti;hiya|anti|لِي;لَكَ;لَكِ;لَهَا||inda|عَيْنَانِ|
inda|الطِّفْلَةُ ___ حُمَّى.|The little girl has a fever.||huwa;hiya;hum;nahnu|hiya|عِنْدَهُ;عِنْدَهَا;عِنْدَهُمْ;عِنْدَنَا||inda|الطِّفْلَةُ|
inda|كَانَ ___ كَلْبٌ عِنْدَمَا كُنْتُ صَغِيرًا.|I had a dog when I was little.||ana;anta;huwa;hum|ana|عِنْدِي;عِنْدَكَ;عِنْدَهُ;عِنْدَهُمْ||inda|كُنْتُ|In the past: كَانَ عِنْدِي.
inda|هَلْ ___ غُرْفَةٌ لِشَخْصَيْنِ؟|Do you have a room for two people? (asking a hotel)||ana;antum;hum;nahnu|antum|عِنْدِي;عِنْدَكُمْ;عِنْدَهُمْ;عِنْدَنَا||inda|غُرْفَةٌ|Speaking to a hotel (a business, several people): عِنْدَكُمْ.
inda|الشَّرِكَةُ ___ فُرُوعٌ فِي الخَلِيجِ.|The company has branches in the Gulf.||huwa;hiya;hum;nahnu|hiya|لَهُ;لَهَا;لَهُمْ;لَنَا||inda|الشَّرِكَةُ|شَرِكَة is feminine: لَهَا.
obj|أَتَذْكُرُ سَارَةَ؟ نَعَمْ، ___ جَيِّدًا.|Do you remember Sara? Yes, I know her well.||huwa;hiya;anta;hum|hiya|أَعْرِفُهُ;أَعْرِفُهَا;أَعْرِفُكَ;أَعْرِفُهُمْ||obj|سَارَةَ|
obj|أَيْنَ الكِتَابُ؟ لَا ___.|Where’s the book? I can’t find it.||huwa;hiya;hum;anta|huwa|أَجِدُهُ;أَجِدُهَا;أَجِدُهُمْ;أَجِدُكَ||obj|الكِتَابُ|كِتَاب is masculine: ـهُ.
obj|أَيْنَ المَفَاتِيحُ؟ ___ عَلَى الطَّاوِلَةِ.|Where are the keys? I put them on the table.||huwa;hiya;hum|hiya|وَضَعْتُهُ;وَضَعْتُهَا;وَضَعْتُهُمْ||obj|المَفَاتِيحُ|Keys are things: a plural of things is “it” in the feminine, ـهَا.
obj|___ غَدًا إِنْ شَاءَ اللّٰهُ.|I’ll visit you tomorrow, God willing. (to a man)||anta;huwa;hiya;antum|anta|سَأَزُورُكَ;سَأَزُورُهُ;سَأَزُورُهَا;سَأَزُورُكُمْ||obj|غَدًا|
obj|هَلْ تُحِبُّنِي؟ نَعَمْ، ___.|Do you love me? Yes, I love you. (to a woman)||anta;anti;huwa;hiya|anti|أُحِبُّكَ;أُحِبُّكِ;أُحِبُّهُ;أُحِبُّهَا||obj|تُحِبُّنِي|
obj|المُعَلِّمُ ___ كُلَّ يَوْمٍ.|The teacher helps us every day.||ana;nahnu;hum;antum|nahnu|يُسَاعِدُنِي;يُسَاعِدُنَا;يُسَاعِدُهُمْ;يُسَاعِدُكُمْ||obj|المُعَلِّمُ|
obj|أُمِّي ___ كُلَّ صَبَاحٍ.|My mother wakes me up every morning.||ana;huwa;nahnu;anta|ana|تُوقِظُنِي;تُوقِظُهُ;تُوقِظُنَا;تُوقِظُكَ||obj|أُمِّي|“Me” on a verb is ـنِي, not ـي.
obj|رَأَيْتُ أَصْدِقَاءَكَ أَمْسِ؛ ___ فِي المَقْهَى.|I saw your friends yesterday; I saw them in the café.||hum;hiya;huwa;antum|hum|رَأَيْتُهُمْ;رَأَيْتُهَا;رَأَيْتُهُ;رَأَيْتُكُمْ||obj|أَصْدِقَاءَكَ|Friends are people: ـهُمْ.
obj|هٰذِهِ رِسَالَةٌ مِنْ جَدَّتِي، ___ أَمْسِ.|This is a letter from my grandmother; I received it yesterday.||huwa;hiya;hum|hiya|اسْتَلَمْتُهُ;اسْتَلَمْتُهَا;اسْتَلَمْتُهُمْ||obj|رِسَالَةٌ|
obj|هَلْ ___؟ الصَّوْتُ ضَعِيفٌ.|Can you hear me? The sound is weak.||ana;huwa;nahnu;hum|ana|تَسْمَعُنِي;تَسْمَعُهُ;تَسْمَعُنَا;تَسْمَعُهُمْ||obj|الصَّوْتُ|
obj|الفِيلْمُ رَائِعٌ، ___ مَرَّتَيْنِ.|The film is great; I’ve watched it twice.||huwa;hiya;hum|huwa|شَاهَدْتُهُ;شَاهَدْتُهَا;شَاهَدْتُهُمْ||obj|الفِيلْمُ|
obj|يَا أُسْتَاذُ، هَلْ يُمْكِنُ أَنْ ___؟|Sir, could you help us?||ana;nahnu;hum;huwa|nahnu|تُسَاعِدَنِي;تُسَاعِدَنَا;تُسَاعِدَهُمْ;تُسَاعِدَهُ||obj|يَا أُسْتَاذُ|
obj|القَهْوَةُ؟ ___ بِدُونِ سُكَّرٍ.|Coffee? I drink it without sugar.||huwa;hiya;hum|hiya|أَشْرَبُهُ;أَشْرَبُهَا;أَشْرَبُهُمْ||obj|القَهْوَةُ|قَهْوَة is feminine: ـهَا.
obj|أَيْنَ أَوْلَادُكِ؟ ___ إِلَى المَدْرَسَةِ.|Where are your children? I took them to school.||hum;hiya;huwa|hum|أَخَذْتُهُمْ;أَخَذْتُهَا;أَخَذْتُهُ||obj|أَوْلَادُكِ|
obj|هٰذَا سُؤَالٌ صَعْبٌ؛ لَا ___.|This is a difficult question; I don’t understand it.||huwa;hiya;anta|huwa|أَفْهَمُهُ;أَفْهَمُهَا;أَفْهَمُكَ||obj|سُؤَالٌ|
obj|الأَخْبَارُ؟ ___ فِي الرَّادْيُو.|The news? I heard it on the radio.||huwa;hiya;hum|hiya|سَمِعْتُهُ;سَمِعْتُهَا;سَمِعْتُهُمْ||obj|الأَخْبَارُ|أَخْبَار is a plural of things: ـهَا.
obj|زَارَنَا خَالِي وَ___ إِلَى المَطَارِ.|My uncle visited us and we took him to the airport.||huwa;hiya;hum|huwa|أَوْصَلْنَاهُ;أَوْصَلْنَاهَا;أَوْصَلْنَاهُمْ||obj|خَالِي|
kull|كُلُّ ___ يُحِبُّ هٰذِهِ المُعَلِّمَةَ.|Every student loves this teacher.|طَالِب|every;all|every|طَالِبٍ;الطُّلَّابِ||kull|يُحِبُّ|كُلّ + an indefinite singular: every. The verb is singular.
kull|كُلُّ ___ حَضَرُوا الحَفْلَةَ.|All the students came to the party.|طَالِب|every;all|all|طَالِبٍ;الطُّلَّابِ||kull|حَضَرُوا|كُلّ + a definite plural: all. The verb is plural.
kull|أَزُورُ جَدَّتِي كُلَّ ___.|I visit my grandmother every week.|أُسْبُوع|every;all|every|أُسْبُوعٍ;الأَسَابِيعِ||kull|أَزُورُ|
kull|قَرَأْتُ كُلَّ ___ فِي المَكْتَبَةِ.|I read all the books in the library.|كِتَاب|every;all|all|كِتَابٍ;الكُتُبِ||kull|قَرَأْتُ|
kull|كُلُّ ___ مُغْلَقَةٌ يَوْمَ الجُمُعَةِ.|All the shops are closed on Friday.|مَحَلّ|every;all|all|مَحَلٍّ;المَحَلَّاتِ||kull|مُغْلَقَةٌ|
kull|كُلُّ ___ لَهُ قِصَّةٌ.|Every person has a story.|إِنْسَان|every;all|every|إِنْسَانٍ;النَّاسِ||kull|لَهُ|
kull|نَامَ الطِّفْلُ كُلَّ ___.|The child slept the whole night.|لَيْل|every;all;whole|whole|لَيْلَةٍ;اللَّيَالِي;اللَّيْلِ||kull|نَامَ|كُلّ + a definite singular: the whole.
kull|أَكَلَ أَخِي كُلَّ ___!|My brother ate the whole cake!|كَعْكَة|every;all;whole|whole|كَعْكَةٍ;الكَعَكَاتِ;الكَعْكَةِ||kull|أَكَلَ|
kull|نَسْكُنُ فِي ___ الشَّارِعِ.|We live on the same street.||nafs;every;bad|nafs|نَفْسِ;كُلِّ;بَعْضِ||kull|الشَّارِعِ|نَفْسُ + a noun: the same.
kull|قَرَأْتُ ___ الكُتُبِ، لَا كُلَّهَا.|I read some of the books, not all of them.||nafs;every;bad|bad|نَفْسَ;كُلَّ;بَعْضَ||kull|لَا كُلَّهَا|
kull|صَنَعْتُ هٰذِهِ الطَّاوِلَةَ بِـ___.|I made this table myself.||ana;huwa;anta|ana|نَفْسِي;نَفْسِهِ;نَفْسِكَ||kull|صَنَعْتُ|بِنَفْسِي = (by) myself.
kull|عَلَّمَ ___ العَزْفَ عَلَى العُودِ.|He taught himself to play the oud.||huwa;hiya;ana|huwa|نَفْسَهُ;نَفْسَهَا;نَفْسِي||kull|عَلَّمَ|
kull|سَافَرَتْ ___ إِلَى المَغْرِبِ.|She travelled to Morocco alone.||ana;huwa;hiya|hiya|وَحْدِي;وَحْدَهُ;وَحْدَهَا||kull|سَافَرَتْ|وَحْدَ + an ending: alone.
kull|أَسْكُنُ ___ مُنْذُ سَنَتَيْنِ.|I have lived alone for two years.||ana;huwa;nahnu|ana|وَحْدِي;وَحْدَهُ;وَحْدَنَا||kull|أَسْكُنُ|
kull|___ النَّاسِ لَا يُحِبُّونَ الشِّتَاءَ.|Some people don’t like winter.||bad;nafs;every|bad|بَعْضُ;نَفْسُ;كُلُّ||kull|لَا يُحِبُّونَ|
kull|عِنْدَنَا ___ المُشْكِلَةِ كُلَّ سَنَةٍ.|We have the same problem every year.||nafs;bad;every|nafs|نَفْسُ;بَعْضُ;كُلُّ||kull|المُشْكِلَةِ|
`
});
