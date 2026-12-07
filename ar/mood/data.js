/* المنصوب والمجزوم والأمر · Moods of the present: the subjunctive after أَنْ, لَنْ, لِـ, حَتَّى; the jussive after لَمْ, لَا (don’t)
   and إِنْ; and the imperative. Written fully vowelled; shared/lines.js fades by level. */
buildLine({
  id: 'ar-mood', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    subj: 'أَنْ أَذْهَبَ، لَنْ أَذْهَبَ · The subjunctive',
    jus: 'لَمْ أَذْهَبْ، لَا تَذْهَبْ · The jussive',
    imp: 'اُكْتُبْ، اِجْلِسِي، قُولُوا · The imperative'
  },
  levels: { subj: 'B1', jus: 'B1', imp: 'A2' },
  opts: {
    ind: { name: 'المَرْفُوع · indicative (ـُ, ـُونَ, ـِينَ)', use: 'the ordinary present, with no word before it that changes the ending: أَدْرُسُ, يَدْرُسُونَ' },
    sub: { name: 'المَنْصُوب · subjunctive (ـَ, no ن)', use: 'after أَنْ, لَنْ, لِـ / لِكَيْ (in order to) and حَتَّى (until, so that): أُرِيدُ أَنْ أَذْهَبَ, يُرِيدُونَ أَنْ يَذْهَبُوا' },
    jus: { name: 'المَجْزُوم · jussive (ـْ, no ن, short vowel)', use: 'after لَمْ (didn’t), لَا of “don’t”, لِـ of “let”, and in إِنْ clauses: لَمْ أَذْهَبْ, لَا تَقُلْ, لَمْ يَقُولُوا' },
    anta: { name: 'أَنْتَ · you (one man)', use: 'no ending: اُكْتُبْ, اِجْلِسْ' },
    anti: { name: 'أَنْتِ · you (one woman)', use: 'ending ـِي: اُكْتُبِي, اِجْلِسِي' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'ending ـُوا: اُكْتُبُوا, اِجْلِسُوا' },
    antunna: { name: 'أَنْتُنَّ · you (several women)', use: 'ending ـْنَ: اُكْتُبْنَ' }
  },
  rules: {
    subj: ['The subjunctive', 'After أَنْ (that, to), لَنْ (will not), لِـ / لِكَيْ (in order to) and حَتَّى (until, so that) the present takes the subjunctive: the final ـُ becomes ـَ (أَذْهَبُ → أَنْ أَذْهَبَ), and endings with ن lose it: يَذْهَبُونَ → أَنْ يَذْهَبُوا, تَذْهَبِينَ → أَنْ تَذْهَبِي. أَنْ + verb is the Arabic infinitive: أُرِيدُ أَنْ أَنَامَ (I want to sleep). أَنَّ (with shadda) is a different word, “that” before a noun.', 'أُرِيدُ أَنْ أُسَافِرَ. لَنْ يَنْجَحُوا. جِئْتُ لِأَتَعَلَّمَ.'],
    jus: ['The jussive', 'After لَمْ (did not), لَا meaning “don’t” and لِـ meaning “let”, and in both halves of an إِنْ (if) sentence, the present takes the jussive: no final vowel (أَذْهَبُ → لَمْ أَذْهَبْ), endings with ن lose it (لَمْ يَذْهَبُوا, لَا تَقْلَقِي), and a long vowel before the last letter shortens: يَقُولُ → لَمْ يَقُلْ, يَكُونُ → لَمْ يَكُنْ; a final long vowel drops: يَمْشِي → لَمْ يَمْشِ.', 'لَمْ أَفْهَمْ. لَا تَقُلْ هٰذَا. إِنْ تَدْرُسْ تَنْجَحْ.'],
    imp: ['The imperative', 'Take the jussive “you” form and drop the prefix تـ: تَكْتُبْ → كْتُبْ. If it now starts with two consonants, add a helping vowel: اُ when the stem vowel is u (اُكْتُبْ), اِ otherwise (اِجْلِسْ, اِفْتَحْ). Form IV keeps أَ: أَرْسِلْ. Hollow and other weak verbs are short: قُلْ, نَمْ, اِمْشِ, خُذْ, قِفْ. Endings: ـِي to a woman, ـُوا to several people, ـْنَ to several women.', 'اُكْتُبْ، اِجْلِسِي، اِفْتَحُوا، قُلْ، أَرْسِلْ']
  },
  data: `
subj|أُرِيدُ أَنْ ___ إِلَى البَحْرِ.|I want to go to the sea.|ذَهَبَ|ind;sub;jus|sub|أَذْهَبُ;أَذْهَبَ;أَذْهَبْ||subj|أَنْ|After أَنْ: the subjunctive, final ـَ.
subj|لَنْ ___ هٰذَا الخَطَأَ مَرَّةً أُخْرَى.|I won’t make this mistake again.|كَرَّرَ|ind;sub;jus|sub|أُكَرِّرُ;أُكَرِّرَ;أُكَرِّرْ||subj|لَنْ|
subj|يَجِبُ أَنْ ___ الدَّوَاءَ يَا أَحْمَدُ.|You must take the medicine, Ahmad.|أَخَذَ|ind;sub;jus|sub|تَأْخُذُ;تَأْخُذَ;تَأْخُذْ||subj|أَنْ|
subj|جِئْتُ إِلَى مِصْرَ ___ العَرَبِيَّةَ.|I came to Egypt to learn Arabic.|تَعَلَّمَ|ind;sub;jus|sub|لِأَتَعَلَّمُ;لِأَتَعَلَّمَ;لِأَتَعَلَّمْ||subj|مِصْرَ|لِـ meaning “in order to” takes the subjunctive.
subj|يُرِيدُونَ أَنْ ___ بَيْتًا جَدِيدًا.|They want to buy a new house.|اشْتَرَى|ind;sub|sub|يَشْتَرُونَ;يَشْتَرُوا||subj|أَنْ|The ـُونَ ending loses its ن: يَشْتَرُوا.
subj|أَرْجُو أَنْ ___ بِخَيْرٍ.|I hope you are well. (to a woman)|كَانَ|ind;sub|sub|تَكُونِينَ;تَكُونِي||subj|أَنْ|ـِينَ loses its ن: تَكُونِي.
subj|الطِّفْلُ يَحْتَاجُ إِلَى أَنْ ___.|The child needs to sleep.|نَامَ|ind;sub;jus|sub|يَنَامُ;يَنَامَ;يَنَمْ||subj|أَنْ|
subj|نُرِيدُ أَنْ ___ شَيْئًا.|We want to eat something.|أَكَلَ|ind;sub;jus|sub|نَأْكُلُ;نَأْكُلَ;نَأْكُلْ||subj|أَنْ|
subj|انْتَظِرْ حَتَّى ___ الحَافِلَةُ.|Wait until the bus comes.|وَصَلَ|ind;sub;jus|sub|تَصِلُ;تَصِلَ;تَصِلْ||subj|حَتَّى|
subj|أَنَا ___ العَرَبِيَّةَ كُلَّ يَوْمٍ.|I study Arabic every day.|دَرَسَ|ind;sub;jus|ind|أَدْرُسُ;أَدْرُسَ;أَدْرُسْ||subj|كُلَّ يَوْمٍ|Nothing before the verb changes it: the ordinary present.
subj|هَلْ تَسْتَطِيعِينَ أَنْ ___ لِي هٰذِهِ الكَلِمَةَ؟|Can you explain this word to me? (to a woman)|شَرَحَ|ind;sub|sub|تَشْرَحِينَ;تَشْرَحِي||subj|أَنْ|
subj|مِنَ المُهِمِّ أَنْ ___ الطُّلَّابُ بِانْتِظَامٍ.|It’s important that the students attend regularly.|حَضَرَ|ind;sub;jus|sub|يَحْضُرُ;يَحْضُرَ;يَحْضُرْ||subj|أَنْ|
subj|لَنْ ___ اليَوْمَ، الطَّقْسُ سَيِّئٌ.|We won’t go out today; the weather is bad.|خَرَجَ|ind;sub;jus|sub|نَخْرُجُ;نَخْرُجَ;نَخْرُجْ||subj|لَنْ|
subj|هُمْ ___ أَنَّ الامْتِحَانَ سَهْلٌ.|They think the exam is easy.|ظَنَّ|ind;sub|ind|يَظُنُّونَ;يَظُنُّوا||subj|أَنَّ|أَنَّ (with shadda) comes after the verb and doesn’t change it.
subj|قَرَّرْتُ أَنْ ___ عَنِ التَّدْخِينِ.|I decided to stop smoking.|تَوَقَّفَ|ind;sub;jus|sub|أَتَوَقَّفُ;أَتَوَقَّفَ;أَتَوَقَّفْ||subj|أَنْ|
subj|أَتَمَنَّى أَنْ ___ إِلَى الحَفْلَةِ يَا أَصْدِقَاءُ.|I hope you’ll come to the party, friends.|أَتَى|ind;sub|sub|تَأْتُونَ;تَأْتُوا||subj|أَنْ|
subj|ادْرُسْ جَيِّدًا كَيْ ___ فِي الامْتِحَانِ.|Study well so that you pass the exam.|نَجَحَ|ind;sub;jus|sub|تَنْجَحُ;تَنْجَحَ;تَنْجَحْ||subj|كَيْ|
subj|لَا أُحِبُّ أَنْ ___ وَحْدِي.|I don’t like eating alone.|أَكَلَ|ind;sub;jus|sub|آكُلُ;آكُلَ;آكُلْ||subj|أَنْ|
jus|لَمْ ___ الفِيلْمَ.|I didn’t watch the film.|شَاهَدَ|ind;sub;jus|jus|أُشَاهِدُ;أُشَاهِدَ;أُشَاهِدْ||jus|لَمْ|After لَمْ: the jussive, no final vowel.
jus|لَا ___ البَابَ، الجَوُّ بَارِدٌ.|Don’t open the door, it’s cold.|فَتَحَ|ind;sub;jus|jus|تَفْتَحُ;تَفْتَحَ;تَفْتَحْ||jus|لَا|لَا + the jussive is an order: don’t.
jus|لَمْ ___ الطُّلَّابُ الوَاجِبَ.|The students didn’t do the homework.|كَتَبَ|ind;sub;jus|jus|يَكْتُبُ;يَكْتُبَ;يَكْتُبْ||jus|لَمْ|
jus|الأَوْلَادُ لَمْ ___ بَعْدُ.|The children haven’t gone to sleep yet.|نَامَ|ind;jus|jus|يَنَامُونَ;يَنَامُوا||jus|لَمْ|ـُونَ loses its ن in the jussive too.
jus|لَا ___ يَا سَارَةُ، كُلُّ شَيْءٍ بِخَيْرٍ.|Don’t worry, Sara, everything is fine.|قَلِقَ|ind;jus|jus|تَقْلَقِينَ;تَقْلَقِي||jus|لَا|
jus|لَمْ ___ مَا قُلْتَ.|I didn’t understand what you said.|فَهِمَ|ind;sub;jus|jus|أَفْهَمُ;أَفْهَمَ;أَفْهَمْ||jus|لَمْ|
jus|لِمَاذَا لَمْ ___ أَمْسِ؟|Why didn’t you call yesterday?|اتَّصَلَ|ind;sub;jus|jus|تَتَّصِلُ;تَتَّصِلَ;تَتَّصِلْ||jus|لَمْ|
jus|___ كُلُّ طَالِبٍ اسْمَهُ عَلَى الوَرَقَةِ.|Let every student write his name on the sheet.|كَتَبَ|ind;sub;jus|jus|لِيَكْتُبُ;لِيَكْتُبَ;لِيَكْتُبْ||jus|اسْمَهُ|لِـ meaning “let” takes the jussive.
jus|لَمْ ___ شَيْئًا عَنِ المَوْضُوعِ.|He didn’t say anything about the matter.|قَالَ|ind;sub;jus|jus|يَقُولُ;يَقُولَ;يَقُلْ||jus|لَمْ|يَقُولُ shortens to يَقُلْ.
jus|لَا ___ هٰذَا لِأَحَدٍ.|Don’t tell anyone this.|قَالَ|ind;sub;jus|jus|تَقُولُ;تَقُولَ;تَقُلْ||jus|لَا|
jus|لَمْ ___ إِلَى البَيْتِ حَتَّى الآنَ.|She hasn’t come back home yet.|عَادَ|ind;sub;jus|jus|تَعُودُ;تَعُودَ;تَعُدْ||jus|لَمْ|
jus|لَا ___ مُتَأَخِّرِينَ غَدًا!|Don’t be late tomorrow, everyone!|كَانَ|ind;jus|jus|تَكُونُونَ;تَكُونُوا||jus|لَا|
jus|لَمْ ___ عِنْدِي الوَقْتُ الكَافِي.|I didn’t have enough time.|كَانَ|ind;sub;jus|jus|يَكُونُ;يَكُونَ;يَكُنْ||jus|لَمْ|
jus|إِنْ ___ جَيِّدًا تَنْجَحْ.|If you study well, you’ll succeed.|دَرَسَ|ind;sub;jus|jus|تَدْرُسُ;تَدْرُسَ;تَدْرُسْ||jus|إِنْ|Both verbs of an إِنْ sentence are jussive.
jus|لَمْ ___ مَفَاتِيحِي فِي أَيِّ مَكَانٍ.|I couldn’t find my keys anywhere.|وَجَدَ|ind;sub;jus|jus|أَجِدُ;أَجِدَ;أَجِدْ||jus|لَمْ|
jus|لَمْ ___ جَدِّي كَثِيرًا بَعْدَ العَمَلِيَّةِ.|My grandfather didn’t walk much after the operation.|مَشَى|ind;sub;jus|jus|يَمْشِي;يَمْشِيَ;يَمْشِ||jus|لَمْ|A final long vowel drops: يَمْشِي → لَمْ يَمْشِ.
jus|لَمَّا ___ القِطَارُ بَعْدُ.|The train hasn’t arrived yet.|وَصَلَ|ind;sub;jus|jus|يَصِلُ;يَصِلَ;يَصِلْ||jus|لَمَّا|لَمَّا + jussive = not yet.|B2
imp|___ البَابَ، مِنْ فَضْلِكَ.|Open the door, please. (to a man)|فَتَحَ|anta;anti;antum|anta|اِفْتَحْ;اِفْتَحِي;اِفْتَحُوا||imp|مِنْ فَضْلِكَ|
imp|___ هُنَا يَا مَرْيَمُ.|Sit here, Maryam.|جَلَسَ|anta;anti;antum|anti|اِجْلِسْ;اِجْلِسِي;اِجْلِسُوا||imp|يَا مَرْيَمُ|
imp|يَا طُلَّابُ، ___ الجُمْلَةَ.|Students, write the sentence.|كَتَبَ|anta;anti;antum|antum|اُكْتُبْ;اُكْتُبِي;اُكْتُبُوا||imp|يَا طُلَّابُ|يَكْتُبُ has u, so the imperative starts with اُ.
imp|___ لِي رِسَالَةً عِنْدَمَا تَصِلُ.|Send me a message when you arrive. (to a man)|أَرْسَلَ|anta;anti;antum|anta|أَرْسِلْ;أَرْسِلِي;أَرْسِلُوا||imp|تَصِلُ|Form IV keeps أَ: أَرْسِلْ.
imp|___ لَهُ الحَقِيقَةَ.|Tell him the truth. (to a man)|قَالَ|anta;anti;antum|anta|قُلْ;قُولِي;قُولُوا||imp|لَهُ|
imp|___ بِبُطْءٍ، الطَّرِيقُ خَطِرٌ.|Walk slowly, the road is dangerous. (to a woman)|مَشَى|anta;anti;antum|anti|اِمْشِ;اِمْشِي;اِمْشُوا||imp|بِبُطْءٍ|
imp|يَا أَوْلَادُ، ___ إِلَى النَّوْمِ!|Kids, go to bed!|ذَهَبَ|anta;anti;antum|antum|اِذْهَبْ;اِذْهَبِي;اِذْهَبُوا||imp|يَا أَوْلَادُ|
imp|___، مِنْ فَضْلِكِ.|Help me, please. (to a woman)|سَاعَدَ|anta;anti;antum|anti|سَاعِدْنِي;سَاعِدِينِي;سَاعِدُونِي||imp|مِنْ فَضْلِكِ|
imp|يَا بَنَاتُ، ___ بِسُرْعَةٍ!|Girls, come quickly!|تَعَالَ|anta;anti;antunna|antunna|تَعَالَ;تَعَالَيْ;تَعَالَيْنَ||imp|يَا بَنَاتُ|
imp|___ هٰذَا الكِتَابَ، إِنَّهُ رَائِعٌ.|Read this book, it’s wonderful. (to a man)|قَرَأَ|anta;anti;antum|anta|اِقْرَأْ;اِقْرَئِي;اِقْرَؤُوا||imp|إِنَّهُ|
imp|___ يَدَيْكَ قَبْلَ الأَكْلِ.|Wash your hands before eating. (to a boy)|غَسَلَ|anta;anti;antum|anta|اِغْسِلْ;اِغْسِلِي;اِغْسِلُوا||imp|يَدَيْكَ|
imp|___ قَلِيلًا يَا سَيِّدَتِي.|Wait a moment, madam.|انْتَظَرَ|anta;anti;antum|anti|اِنْتَظِرْ;اِنْتَظِرِي;اِنْتَظِرُوا||imp|يَا سَيِّدَتِي|
imp|___ أَنْفُسَكُمْ!|Introduce yourselves!|عَرَّفَ|anta;anti;antum|antum|عَرِّفْ;عَرِّفِي;عَرِّفُوا||imp|أَنْفُسَكُمْ|
imp|___ الدَّوَاءَ ثَلَاثَ مَرَّاتٍ فِي اليَوْمِ.|Take the medicine three times a day. (to a man)|أَخَذَ|anta;anti;antum|anta|خُذْ;خُذِي;خُذُوا||imp|الدَّوَاءَ|أَخَذَ has a short imperative: خُذْ (also كُلْ from أَكَلَ).
imp|___ إِلَيَّ جَيِّدًا!|Listen to me carefully! (to several people)|اسْتَمَعَ|anta;anti;antum|antum|اِسْتَمِعْ;اِسْتَمِعِي;اِسْتَمِعُوا||imp|إِلَيَّ|
imp|___ الضَّوْءَ قَبْلَ أَنْ تَنَامِي.|Turn off the light before you go to sleep.|أَطْفَأَ|anta;anti;antum|anti|أَطْفِئْ;أَطْفِئِي;أَطْفِئُوا||imp|تَنَامِي|
imp|___ هُنَا وَلَا تَتَحَرَّكْ.|Stand here and don’t move. (to a man)|وَقَفَ|anta;anti;antum|anta|قِفْ;قِفِي;قِفُوا||imp|تَتَحَرَّكْ|وَقَفَ loses its و: قِفْ.
imp|___ مِنْ هٰذَا الطَّعَامِ يَا أَوْلَادُ.|Eat some of this food, children.|أَكَلَ|anta;anti;antum|antum|كُلْ;كُلِي;كُلُوا||imp|يَا أَوْلَادُ|
`
});
