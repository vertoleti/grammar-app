/* حروف الجر والإضافة · Prepositions and the iḍāfa: which preposition; place words (أَمَامَ, تَحْتَ, بَيْنَ); prepositions with endings
   (لِي, مِنِّي, عَلَيْهَا, إِلَيْهِمْ); the iḍāfa (كِتَابُ الطَّالِبِ); and verbs with a fixed preposition. Written fully vowelled; faded by level. */
buildLine({
  id: 'ar-prep', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    prep: 'فِي، عَلَى، إِلَى، مِنْ · Which preposition?',
    place: 'أَمَامَ، خَلْفَ، تَحْتَ، بَيْنَ · Where exactly',
    prepsuf: 'لِي، مِنِّي، عَلَيْهَا · Prepositions with endings',
    idafa: 'كِتَابُ الطَّالِبِ · The iḍāfa (of)',
    verbprep: 'يَبْحَثُ عَنْ، يَحْتَاجُ إِلَى · Verbs with prepositions'
  },
  levels: { prep: 'A1', place: 'A1', prepsuf: 'A2', idafa: 'A2', verbprep: 'B1' },
  opts: {
    fi: { name: 'فِي · in, at', use: 'inside a place or a time: فِي البَيْتِ, فِي الصَّبَاحِ' },
    ala: { name: 'عَلَى · on', use: 'on top of something, and after many verbs: عَلَى الطَّاوِلَةِ, يُوَافِقُ عَلَى' },
    ila: { name: 'إِلَى · to', use: 'towards a place or a person: أَذْهَبُ إِلَى المَدْرَسَةِ' },
    min: { name: 'مِنْ · from, of', use: 'from a place or a person: أَنَا مِنَ الأُرْدُنِّ (مِنَ before ال)' },
    an: { name: 'عَنْ · about, away from', use: 'about a subject: تَكَلَّمْنَا عَنِ المُشْكِلَةِ (عَنِ before ال)' },
    maa: { name: 'مَعَ · with (together with)', use: 'in the company of: سَافَرْتُ مَعَ عَائِلَتِي' },
    bi: { name: 'بِـ · with, by (joined)', use: 'a tool or means: بِالقَلَمِ, بِالسَّيَّارَةِ; and after some verbs: اتَّصَلَ بِـ' },
    li: { name: 'لِـ · for, belonging to (joined)', use: 'for someone, or whose it is: لَكَ, لِأَخِي' },
    none: { name: 'no preposition · a direct object', use: 'the verb takes its object directly, in the accusative: أَنْتَظِرُ الحَافِلَةَ' },
    amam: { name: 'أَمَامَ · in front of', use: 'أَمَامَ البَيْتِ' }, khalf: { name: 'خَلْفَ · behind', use: 'خَلْفَ المَدْرَسَةِ' },
    taht: { name: 'تَحْتَ · under', use: 'تَحْتَ السَّرِيرِ' }, fawq: { name: 'فَوْقَ · above', use: 'فَوْقَ المَدِينَةِ' },
    bayna: { name: 'بَيْنَ · between', use: 'بَيْنَ أَبِي وَأُمِّي' }, qurb: { name: 'قُرْبَ · near', use: 'قُرْبَ المَحَطَّةِ' },
    janib: { name: 'بِجَانِبِ · next to', use: 'بِجَانِبِ البَنْكِ' },
    ana: { name: 'أَنَا · me', use: 'لِي, مِنِّي, عَنِّي, إِلَيَّ, عَلَيَّ, فِيَّ, بِي, مَعِي' },
    anta: { name: 'أَنْتَ · you (man)', use: 'لَكَ, مِنْكَ, عَنْكَ, إِلَيْكَ, عَلَيْكَ, بِكَ' },
    anti: { name: 'أَنْتِ · you (woman)', use: 'لَكِ, مِنْكِ, عَنْكِ, إِلَيْكِ, بِكِ' },
    huwa: { name: 'هُوَ · him, it', use: 'لَهُ, مِنْهُ, عَنْهُ, إِلَيْهِ, عَلَيْهِ, فِيهِ, بِهِ' },
    hiya: { name: 'هِيَ · her, it (and plurals of things)', use: 'لَهَا, مِنْهَا, عَنْهَا, إِلَيْهَا, عَلَيْهَا, فِيهَا, بِهَا' },
    nahnu: { name: 'نَحْنُ · us', use: 'لَنَا, مِنَّا, عَنَّا, إِلَيْنَا, عَلَيْنَا, بِنَا, مَعَنَا' },
    antum: { name: 'أَنْتُمْ · you (several)', use: 'لَكُمْ, مِنْكُمْ, عَلَيْكُمْ, بِكُمْ' },
    hum: { name: 'هُمْ · them (people)', use: 'لَهُمْ, مِنْهُمْ, عَنْهُمْ, إِلَيْهِمْ, عَلَيْهِمْ, فِيهِمْ, بِهِمْ' },
    idafa: { name: 'إِضَافَة · first noun of an iḍāfa', use: 'no ال and no tanwin; the second noun carries the definiteness and is genitive: كِتَابُ الطَّالِبِ' },
    def: { name: 'with ال', use: 'a definite noun on its own, or with an adjective: الشَّقَّةُ الجَدِيدَةُ' },
    indef: { name: 'with tanwin', use: 'an indefinite noun on its own: هَاتِفًا جَدِيدًا' }
  },
  rules: {
    prep: ['Which preposition?', 'فِي in, عَلَى on, إِلَى to, مِنْ from, عَنْ about, مَعَ with (together with). بِـ (by, with a tool) and لِـ (for, belonging to) are joined to the next word: بِالقَلَمِ, لِأَخِي. Every noun after a preposition is genitive: فِي البَيْتِ. Before ال, مِنْ becomes مِنَ and عَنْ becomes عَنِ.', 'أَنَا مِنَ الأُرْدُنِّ وَأَسْكُنُ فِي عَمَّانَ.'],
    place: ['Where exactly', 'Place words are nouns in the accusative used like prepositions, and the noun after them is genitive: أَمَامَ البَيْتِ (in front of), خَلْفَ (behind), تَحْتَ (under), فَوْقَ (above), بَيْنَ (between), قُرْبَ (near), بِجَانِبِ (next to).', 'السَّيَّارَةُ أَمَامَ البَيْتِ. القِطَّةُ تَحْتَ السَّرِيرِ.'],
    prepsuf: ['Prepositions with endings', 'Prepositions take the same endings as nouns, with a few changes: لِـ becomes لِي, لَكَ, لَهُ; مِنْ and عَنْ double the n before “me” and “us”: مِنِّي, عَنَّا; إِلَى and عَلَى become إِلَيْـ and عَلَيْـ (إِلَيْهِ, عَلَيْهَا), with “me” إِلَيَّ, عَلَيَّ; after an i or y, ـهُ, ـهُمْ become ـهِ, ـهِمْ (فِيهِ, بِهِمْ). A plural of things is ـهَا.', 'هٰذَا لَكَ. سَأَسْأَلُ عَنْهُ. أَشْتَاقُ إِلَيْهِمْ.'],
    idafa: ['The iḍāfa: “the … of …”', 'To say the student’s book or the book of the student, put two nouns side by side: كِتَابُ الطَّالِبِ. The first noun loses ال and tanwin; it takes whatever case its place in the sentence needs. The second noun is genitive and makes the whole phrase definite or indefinite: مِفْتَاحُ بَيْتٍ (a house key), مِفْتَاحُ البَيْتِ (the house key). ـة is pronounced t: مَحَطَّةُ القِطَارِ. Masculine plurals and duals lose their ن: مُعَلِّمُو المَدْرَسَةِ.', 'مَكْتَبُ المُدِيرِ، جَامِعَةُ دِمَشْقَ، صَوْتُ المَطَرِ'],
    verbprep: ['Verbs with a fixed preposition', 'Many verbs need a particular preposition, and it often differs from English: يَبْحَثُ عَنْ (look for), يَحْتَاجُ إِلَى (need), يُفَكِّرُ فِي (think about), يَخَافُ مِنْ (be afraid of), يُوَافِقُ عَلَى (agree to), يَتَّصِلُ بِـ (call), يَهْتَمُّ بِـ (be interested in), يَعْتَمِدُ عَلَى (depend on). Some take a direct object where English uses a preposition: يَنْتَظِرُ الحَافِلَةَ (wait for the bus).', 'أَبْحَثُ عَنْ عَمَلٍ. أَحْتَاجُ إِلَى مُسَاعَدَتِكَ.']
  },
  data: `
prep|الكِتَابُ ___ الطَّاوِلَةِ.|The book is on the table.||fi;ala;ila;min|ala|فِي;عَلَى;إِلَى;مِنَ||prep|الطَّاوِلَةِ|
prep|أَسْكُنُ ___ القَاهِرَةِ.|I live in Cairo.||fi;ala;ila;min|fi|فِي;عَلَى;إِلَى;مِنَ||prep|أَسْكُنُ|
prep|أَذْهَبُ ___ المَدْرَسَةِ كُلَّ يَوْمٍ.|I go to school every day.||fi;ala;ila;min|ila|فِي;عَلَى;إِلَى;مِنَ||prep|أَذْهَبُ|
prep|أَنَا ___ الأُرْدُنِّ.|I’m from Jordan.||fi;ala;ila;min|min|فِي;عَلَى;إِلَى;مِنَ||prep|أَنَا|مِنْ becomes مِنَ before ال.
prep|أَشْرَبُ الشَّايَ ___.|I drink tea with milk.||bi;fi;an;ila|bi|بِالحَلِيبِ;فِي الحَلِيبِ;عَنِ الحَلِيبِ;إِلَى الحَلِيبِ||prep|الشَّايَ|“Tea with milk”: شَايٌ بِالحَلِيبِ.
prep|سَافَرْتُ ___.|I travelled with my family.||maa;bi;an;ila|maa|مَعَ عَائِلَتِي;بِعَائِلَتِي;عَنْ عَائِلَتِي;إِلَى عَائِلَتِي||prep|سَافَرْتُ|Together with people: مَعَ.
prep|تَكَلَّمْنَا ___ المُشْكِلَةِ.|We talked about the problem.||an;fi;min;ila|an|عَنِ;فِي;مِنَ;إِلَى||prep|المُشْكِلَةِ|فِي is also heard (تَكَلَّمْنَا فِي المَوْضُوعِ).|A1|فِي
prep|هٰذِهِ الهَدِيَّةُ ___.|This present is for you. (to a man)||li;maa;an;min|li|لَكَ;مَعَكَ;عَنْكَ;مِنْكَ||prep|الهَدِيَّةُ|
prep|كَتَبْتُ الرِّسَالَةَ ___.|I wrote the letter with a pen.||bi;fi;ala;min|bi|بِالقَلَمِ;فِي القَلَمِ;عَلَى القَلَمِ;مِنَ القَلَمِ||prep|كَتَبْتُ|A tool: بِـ.
prep|نَحْنُ ___ البَيْتِ الآنَ.|We’re at home now.||fi;ila;min;ala|fi|فِي;إِلَى;مِنَ;عَلَى||prep|الآنَ|
prep|وَصَلْتُ ___ المَطَارِ فِي الصَّبَاحِ.|I got to the airport in the morning.||fi;ila;min;ala|ila|فِي;إِلَى;مِنَ;عَلَى||prep|وَصَلْتُ|
prep|خَرَجَ ___ الغُرْفَةِ غَاضِبًا.|He left the room angry.||fi;ila;min;ala|min|فِي;إِلَى;مِنَ;عَلَى||prep|خَرَجَ|
prep|سَأَلَنِي ___ اسْمِي.|He asked me my name.||an;fi;min;ila|an|عَنِ;فِي;مِنَ;إِلَى||prep|سَأَلَنِي|
prep|الصُّورَةُ ___ الحَائِطِ.|The picture is on the wall.||fi;ala;ila;min|ala|فِي;عَلَى;إِلَى;مِنَ||prep|الحَائِطِ|
prep|ذَهَبْنَا إِلَى البَحْرِ ___.|We went to the sea by car.||bi;fi;ala;min|bi|بِالسَّيَّارَةِ;فِي السَّيَّارَةِ;عَلَى السَّيَّارَةِ;مِنَ السَّيَّارَةِ||prep|ذَهَبْنَا|Means of transport: بِـ.
prep|أَعْمَلُ ___ شَرِكَةٍ أَلْمَانِيَّةٍ.|I work at a German company.||fi;ala;ila;min|fi|فِي;عَلَى;إِلَى;مِنْ||prep|أَعْمَلُ|
prep|هٰذَا الكِتَابُ ___.|This book is my brother’s.||li;maa;an;min|li|لِأَخِي;مَعَ أَخِي;عَنْ أَخِي;مِنْ أَخِي||prep|الكِتَابُ|Belonging to: لِـ.
prep|اشْتَرَيْتُ هٰذَا الفُسْتَانَ ___ السُّوقِ.|I bought this dress at the market.||fi;ala;ila;min|min|فِي;عَلَى;إِلَى;مِنَ||prep|اشْتَرَيْتُ|اشْتَرَى مِنْ: buy from (a shop, a market). فِي is also right.|A1|فِي
prep|نَلْتَقِي ___ السَّاعَةِ الخَامِسَةِ.|We’ll meet at five o’clock.||fi;ala;ila;min|fi|فِي;عَلَى;إِلَى;مِنَ||prep|السَّاعَةِ|Clock times: فِي السَّاعَةِ … .
place|السَّيَّارَةُ ___ البَيْتِ.|The car is in front of the house.||amam;khalf;taht;bayna|amam|أَمَامَ;خَلْفَ;تَحْتَ;بَيْنَ||place|السَّيَّارَةُ|
place|القِطَّةُ ___ السَّرِيرِ.|The cat is under the bed.||amam;khalf;taht;fawq|taht|أَمَامَ;خَلْفَ;تَحْتَ;فَوْقَ||place|القِطَّةُ|
place|جَلَسْتُ ___ أَبِي وَأُمِّي.|I sat between my father and my mother.||amam;bayna;taht;qurb|bayna|أَمَامَ;بَيْنَ;تَحْتَ;قُرْبَ||place|أَبِي وَأُمِّي|
place|الحَدِيقَةُ ___ المَدْرَسَةِ.|The garden is behind the school.||amam;khalf;taht;fawq|khalf|أَمَامَ;خَلْفَ;تَحْتَ;فَوْقَ||place|الحَدِيقَةُ|
place|المَتْحَفُ ___ المَحَطَّةِ.|The museum is near the station.||qurb;taht;fawq;bayna|qurb|قُرْبَ;تَحْتَ;فَوْقَ;بَيْنَ||place|المَتْحَفُ|
place|الطَّائِرَةُ تَطِيرُ ___ الغُيُومِ.|The plane is flying above the clouds.||amam;khalf;taht;fawq|fawq|أَمَامَ;خَلْفَ;تَحْتَ;فَوْقَ||place|تَطِيرُ|
place|الصَّيْدَلِيَّةُ ___ البَنْكِ.|The pharmacy is next to the bank.||janib;taht;fawq;bayna|janib|بِجَانِبِ;تَحْتَ;فَوْقَ;بَيْنَ||place|الصَّيْدَلِيَّةُ|
place|انْتَظِرْنِي ___ بَابِ الفُنْدُقِ.|Wait for me in front of the hotel door.||amam;khalf;taht;fawq|amam|أَمَامَ;خَلْفَ;تَحْتَ;فَوْقَ||place|انْتَظِرْنِي|
place|الشَّمْسُ ___ الجِبَالِ.|The sun is behind the mountains.||amam;khalf;taht;bayna|khalf|أَمَامَ;خَلْفَ;تَحْتَ;بَيْنَ||place|الشَّمْسُ|
place|الفَرْقُ ___ الكَلِمَتَيْنِ صَغِيرٌ.|The difference between the two words is small.||amam;khalf;bayna;qurb|bayna|أَمَامَ;خَلْفَ;بَيْنَ;قُرْبَ||place|الفَرْقُ|
place|وَضَعْتُ المِفْتَاحَ ___ السَّجَّادَةِ.|I put the key under the rug.||amam;khalf;taht;fawq|taht|أَمَامَ;خَلْفَ;تَحْتَ;فَوْقَ||place|وَضَعْتُ|
place|نَسْكُنُ ___ البَحْرِ.|We live near the sea.||qurb;taht;fawq;khalf|qurb|قُرْبَ;تَحْتَ;فَوْقَ;خَلْفَ||place|نَسْكُنُ|
prepsuf|هَلْ هٰذَا ___؟|Is this for me?||ana;anta;huwa;hiya|ana|لِي;لَكَ;لَهُ;لَهَا||prepsuf|هٰذَا|
prepsuf|أَيْنَ أَخُوكَ؟ لَا أَعْرِفُ، سَأَسْأَلُ ___.|Where’s your brother? I don’t know, I’ll ask about him.||huwa;hiya;hum;anta|huwa|عَنْهُ;عَنْهَا;عَنْهُمْ;عَنْكَ||prepsuf|أَخُوكَ|
prepsuf|سَارَةُ مَرِيضَةٌ؛ سَأَتَّصِلُ ___.|Sara is ill; I’ll call her.||huwa;hiya;hum;anti|hiya|بِهِ;بِهَا;بِهِمْ;بِكِ||prepsuf|سَارَةُ|
prepsuf|هَلْ تُرِيدُ أَنْ تَأْتِيَ ___؟|Do you want to come with us?||ana;nahnu;hum;anta|nahnu|مَعِي;مَعَنَا;مَعَهُمْ;مَعَكَ||prepsuf|تَأْتِيَ|
prepsuf|أَصْدِقَائِي فِي مِصْرَ، وَأَشْتَاقُ ___.|My friends are in Egypt, and I miss them.||huwa;hiya;hum;anta|hum|إِلَيْهِ;إِلَيْهَا;إِلَيْهِمْ;إِلَيْكَ||prepsuf|أَصْدِقَائِي|إِلَى + an ending becomes إِلَيْـ.
prepsuf|هٰذَا البَيْتُ جَمِيلٌ؛ هَلْ تَسْكُنُ ___؟|This house is lovely; do you live in it?||huwa;hiya;hum;anta|huwa|فِيهِ;فِيهَا;فِيهِمْ;فِيكَ||prepsuf|البَيْتُ|After فِي, ـهُ becomes ـهِ.
prepsuf|الطَّاوِلَةُ وَسِخَةٌ؛ لَا تَضَعِ الطَّعَامَ ___.|The table is dirty; don’t put the food on it.||huwa;hiya;hum|hiya|عَلَيْهِ;عَلَيْهَا;عَلَيْهِمْ||prepsuf|الطَّاوِلَةُ|عَلَى + an ending becomes عَلَيْـ.
prepsuf|شُكْرًا، هٰذَا لُطْفٌ ___.|Thank you, that’s kind of you. (to a man)||anta;anti;huwa;ana|anta|مِنْكَ;مِنْكِ;مِنْهُ;مِنِّي||prepsuf|لُطْفٌ|
prepsuf|لَا تَأْخُذِ القَلَمَ ___!|Don’t take the pen from me!||ana;anta;huwa;hiya|ana|مِنِّي;مِنْكَ;مِنْهُ;مِنْهَا||prepsuf|تَأْخُذِ|مِنْ + “me” doubles the n: مِنِّي.
prepsuf|الأَوْلَادُ جَائِعُونَ؛ أُمُّهُمْ تَشْتَرِي ___ طَعَامًا.|The children are hungry; their mother is buying them food.||huwa;hiya;hum;nahnu|hum|لَهُ;لَهَا;لَهُمْ;لَنَا||prepsuf|الأَوْلَادُ|
prepsuf|هَلْ سَمِعْتَ عَنْ مُنَى؟ لَا، لَمْ أَسْمَعْ ___ شَيْئًا.|Have you heard about Muna? No, I haven’t heard anything about her.||huwa;hiya;hum;anti|hiya|عَنْهُ;عَنْهَا;عَنْهُمْ;عَنْكِ||prepsuf|مُنَى|
prepsuf|أَيْنَ كُنْتَ؟ بَحَثْتُ ___ فِي كُلِّ مَكَانٍ.|Where were you? I looked for you everywhere. (to a man)||anta;anti;huwa;hiya|anta|عَنْكَ;عَنْكِ;عَنْهُ;عَنْهَا||prepsuf|كُنْتَ|
prepsuf|المُدِيرُ يَثِقُ ___.|The manager trusts us.||ana;nahnu;hum;antum|nahnu|بِي;بِنَا;بِهِمْ;بِكُمْ||prepsuf|يَثِقُ|
prepsuf|هَلْ مَعَكَ قَلَمٌ؟ نَعَمْ، ___ قَلَمَانِ.|Have you got a pen? Yes, I’ve got two.||ana;anta;huwa;nahnu|ana|مَعِي;مَعَكَ;مَعَهُ;مَعَنَا||prepsuf|نَعَمْ|
prepsuf|المَدِينَةُ كَبِيرَةٌ وَ___ مَتَاحِفُ كَثِيرَةٌ.|The city is big and there are many museums in it.||huwa;hiya;hum|hiya|فِيهِ;فِيهَا;فِيهِمْ||prepsuf|المَدِينَةُ|
prepsuf|تَعَالَ ___ يَا ابْنِي!|Come to me, my son!||ana;anta;huwa;hiya|ana|إِلَيَّ;إِلَيْكَ;إِلَيْهِ;إِلَيْهَا||prepsuf|تَعَالَ|إِلَى + “me” = إِلَيَّ.
prepsuf|الأَسْئِلَةُ صَعْبَةٌ، وَلَمْ أُجِبْ ___ كُلِّهَا.|The questions are hard, and I didn’t answer all of them.||huwa;hiya;hum|hiya|عَنْهُ;عَنْهَا;عَنْهُمْ||prepsuf|الأَسْئِلَةُ|A plural of things: ـهَا. (أَجَابَ عَنْ = answer)
idafa|هٰذَا ___ الطَّالِبِ.|This is the student’s book.|كِتَاب|idafa;def;indef|idafa|كِتَابُ;الكِتَابُ;كِتَابٌ||idafa|الطَّالِبِ|The first noun of an iḍāfa has no ال and no tanwin.
idafa|___ المُدِيرِ كَبِيرٌ.|The director’s office is big.|مَكْتَب|idafa;def;indef|idafa|مَكْتَبُ;المَكْتَبُ;مَكْتَبٌ||idafa|المُدِيرِ|
idafa|أَيْنَ ___ القِطَارِ؟|Where is the train station?|مَحَطَّة|idafa;def;indef|idafa|مَحَطَّةُ;المَحَطَّةُ;مَحَطَّةٌ||idafa|القِطَارِ|ـة is pronounced t in an iḍāfa: maḥaṭṭatu l-qiṭār.
idafa|أَدْرُسُ فِي ___ دِمَشْقَ.|I study at Damascus University.|جَامِعَة|idafa;def;indef|idafa|جَامِعَةِ;الجَامِعَةِ;جَامِعَةٍ||idafa|دِمَشْقَ|After فِي the first noun is genitive too, still without ال.
idafa|اشْتَرَيْتُ ___ جَدِيدًا.|I bought a new phone.|هَاتِف|idafa;def;indef|indef|هَاتِفَ;الهَاتِفَ;هَاتِفًا||idafa|جَدِيدًا|No iḍāfa here: an indefinite noun with its adjective.
idafa|___ أَبِي طَبِيبٌ.|My father’s friend is a doctor.|صَدِيق|idafa;def;indef|idafa|صَدِيقُ;الصَّدِيقُ;صَدِيقٌ||idafa|أَبِي|
idafa|هٰذَا ___ بَيْتٍ، لَا مِفْتَاحُ سَيَّارَةٍ.|This is a house key, not a car key.|مِفْتَاح|idafa;def;indef|idafa|مِفْتَاحُ;المِفْتَاحُ;مِفْتَاحٌ||idafa|بَيْتٍ|An indefinite iḍāfa: still no tanwin on the first noun.
idafa|___ الجَدِيدَةُ وَاسِعَةٌ.|The new flat is spacious.|شَقَّة|idafa;def;indef|def|شَقَّةُ;الشَّقَّةُ;شَقَّةٌ||idafa|الجَدِيدَةُ|A noun and its adjective, not an iḍāfa: both take ال.
idafa|شَرِبْتُ ___ البُرْتُقَالِ.|I drank the orange juice.|عَصِير|idafa;def;indef|idafa|عَصِيرَ;العَصِيرَ;عَصِيرًا||idafa|البُرْتُقَالِ|
idafa|هٰذِهِ صُورَةُ ___ أَبِي.|This is a picture of my father’s house.|بَيْت|idafa;def;indef|idafa|بَيْتِ;البَيْتِ;بَيْتٍ||idafa|أَبِي|An iḍāfa can have three nouns; only the last one is definite.
idafa|مَا ___ هٰذَا الشَّارِعِ؟|What’s the name of this street?|اسْم|idafa;def;indef|idafa|اسْمُ;الاسْمُ;اسْمٌ||idafa|الشَّارِعِ|
idafa|رَأَيْتُ ___ الجَامِعَةِ فِي المَكْتَبَةِ.|I saw the university president in the library.|رَئِيس|idafa;def;indef|idafa|رَئِيسَ;الرَّئِيسَ;رَئِيسًا||idafa|الجَامِعَةِ|
idafa|أُحِبُّ ___ المَطَرِ.|I love the sound of rain.|صَوْت|idafa;def;indef|idafa|صَوْتَ;الصَّوْتَ;صَوْتًا||idafa|المَطَرِ|
idafa|حَضَرَ ___ المَدْرَسَةِ الاجْتِمَاعَ.|The school’s teachers attended the meeting.|مُعَلِّمُونَ|idafa;indef;def|idafa|مُعَلِّمُو;مُعَلِّمُونَ;المُعَلِّمُونَ||idafa|المَدْرَسَةِ|The plural ـُونَ loses its ن in an iḍāfa: مُعَلِّمُو.|B1
idafa|هَاتَانِ ___ أَخِي.|These are my brother’s two cars.|سَيَّارَتَانِ|idafa;indef;def|idafa|سَيَّارَتَا;سَيَّارَتَانِ;السَّيَّارَتَانِ||idafa|أَخِي|The dual loses its ن too: سَيَّارَتَا.|B1
idafa|أَعْطِنِي ___ مَاءٍ مِنْ فَضْلِكَ.|Give me a glass of water, please.|كَأْس|idafa;def;indef|idafa|كَأْسَ;الكَأْسَ;كَأْسًا||idafa|مَاءٍ|
verbprep|أَبْحَثُ ___ عَمَلٍ جَدِيدٍ.|I’m looking for a new job.||an;ila;fi;min|an|عَنْ;إِلَى;فِي;مِنْ||verbprep|أَبْحَثُ|بَحَثَ عَنْ = look for.
verbprep|أَحْتَاجُ ___ مُسَاعَدَتِكَ.|I need your help.||an;ila;fi;min|ila|عَنْ;إِلَى;فِي;مِنْ||verbprep|أَحْتَاجُ|
verbprep|أُفَكِّرُ ___ المُسْتَقْبَلِ كَثِيرًا.|I think about the future a lot.||an;ila;fi;min|fi|عَنِ;إِلَى;فِي;مِنَ||verbprep|أُفَكِّرُ|
verbprep|أَخَافُ ___ الكِلَابِ.|I’m afraid of dogs.||an;ila;fi;min|min|عَنِ;إِلَى;فِي;مِنَ||verbprep|أَخَافُ|
verbprep|هَلْ تُوَافِقُ ___ هٰذَا الاقْتِرَاحِ؟|Do you agree to this proposal?||ala;an;ila;fi|ala|عَلَى;عَنْ;إِلَى;فِي||verbprep|تُوَافِقُ|
verbprep|تَكَلَّمْتُ ___ المُدِيرِ أَمْسِ.|I spoke to the manager yesterday.||maa;ala;ila;min|maa|مَعَ;عَلَى;إِلَى;مِنَ||verbprep|تَكَلَّمْتُ|تَكَلَّمَ مَعَ = talk with someone.
verbprep|هِيَ تَهْتَمُّ ___.|She is interested in art.||bi;fi;an;ila|bi|بِالفَنِّ;فِي الفَنِّ;عَنِ الفَنِّ;إِلَى الفَنِّ||verbprep|تَهْتَمُّ|
verbprep|اتَّصَلْتُ ___ أَمْسِ.|I called my mother yesterday.||bi;ila;maa;an|bi|بِأُمِّي;إِلَى أُمِّي;مَعَ أُمِّي;عَنْ أُمِّي||verbprep|اتَّصَلْتُ|اتَّصَلَ بِـ = call (on the phone).
verbprep|أَنْتَظِرُ ___ مُنْذُ سَاعَةٍ.|I’ve been waiting for the bus for an hour.||none;li;an;ila|none|الحَافِلَةَ;لِلْحَافِلَةِ;عَنِ الحَافِلَةِ;إِلَى الحَافِلَةِ||verbprep|أَنْتَظِرُ|انْتَظَرَ takes a direct object: no preposition.
verbprep|سَأَلْتُ الشُّرْطِيَّ ___ الطَّرِيقِ.|I asked the policeman the way.||an;ila;fi;min|an|عَنِ;إِلَى;فِي;مِنَ||verbprep|سَأَلْتُ|
verbprep|كُلُّ شَيْءٍ يَعْتَمِدُ ___ الظُّرُوفِ.|Everything depends on the circumstances.||ala;an;ila;min|ala|عَلَى;عَنِ;إِلَى;مِنَ||verbprep|يَعْتَمِدُ|
verbprep|اعْتَذَرَ ___ التَّأَخُّرِ.|He apologised for being late.||an;ala;ila;fi|an|عَنِ;عَلَى;إِلَى;فِي||verbprep|اعْتَذَرَ|
verbprep|نَجَحَتْ ___ الامْتِحَانِ.|She passed the exam.||fi;ala;min;an|fi|فِي;عَلَى;مِنَ;عَنِ||verbprep|نَجَحَتْ|
verbprep|شَكَرْتُهُ ___ الهَدِيَّةِ.|I thanked him for the present.||ala;an;fi;ila|ala|عَلَى;عَنِ;فِي;إِلَى||verbprep|شَكَرْتُهُ|
verbprep|أُرِيدُ أَنْ أَشْتَرِكَ ___ النَّادِي.|I want to join the club.||fi;ala;ila;min|fi|فِي;عَلَى;إِلَى;مِنَ||verbprep|أَشْتَرِكَ|
verbprep|رَحَّبْنَا ___.|We welcomed the guests.||bi;ila;ala;an|bi|بِالضُّيُوفِ;إِلَى الضُّيُوفِ;عَلَى الضُّيُوفِ;عَنِ الضُّيُوفِ||verbprep|رَحَّبْنَا|
verbprep|حَصَلْتُ ___ مِنْحَةٍ دِرَاسِيَّةٍ.|I got a scholarship.||ala;fi;min;ila|ala|عَلَى;فِي;مِنْ;إِلَى||verbprep|حَصَلْتُ|حَصَلَ عَلَى = get, obtain.
verbprep|تَزَوَّجَ ___ قَبْلَ سَنَةٍ.|He married his colleague a year ago.||none;bi;maa;min|none|زَمِيلَتَهُ;بِزَمِيلَتِهِ;مَعَ زَمِيلَتِهِ;مِنْ زَمِيلَتِهِ||verbprep|تَزَوَّجَ|In standard Arabic تَزَوَّجَ takes a direct object; تَزَوَّجَ بِـ and مِنْ are also common.|B1|بِزَمِيلَتِهِ;مِنْ زَمِيلَتِهِ
verbprep|هَلْ تُؤْمِنُ ___؟|Do you believe in luck?||bi;fi;ala;min|bi|بِالحَظِّ;فِي الحَظِّ;عَلَى الحَظِّ;مِنَ الحَظِّ||verbprep|تُؤْمِنُ|آمَنَ بِـ = believe in.
`
});
