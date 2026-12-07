/* الأساسيات · The basics: this and that, the article and the adjective, gender and number agreement, nationality adjectives
   and question words. Written fully vowelled; shared/lines.js fades the sentence by level (GR_AR.fade). Format: see shared/lines.js. */
buildLine({
  id: 'ar-basics', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: [],
  topics: {
    dem: 'هٰذَا، هٰذِهِ، ذٰلِكَ · This and that',
    def: 'البَيْتُ الكَبِيرُ، البَيْتُ كَبِيرٌ · The article and the adjective',
    adj: 'كَبِيرٌ، كَبِيرَةٌ · Adjectives agree',
    nisba: 'مِصْرِيٌّ، مِصْرِيَّةٌ · Nationalities',
    q: 'مَا، مَنْ، أَيْنَ · Question words'
  },
  levels: { dem: 'A1', def: 'A1', adj: 'A1', nisba: 'A1', q: 'A1' },
  opts: {
    hadha: { name: 'هٰذَا · this (masculine)', use: 'near, for a masculine noun: هٰذَا كِتَابٌ' },
    hadhihi: { name: 'هٰذِهِ · this (feminine)', use: 'near, for a feminine noun, and for any plural of things: هٰذِهِ سَيَّارَةٌ، هٰذِهِ كُتُبٌ' },
    dhalika: { name: 'ذٰلِكَ · that (masculine)', use: 'far, for a masculine noun: ذٰلِكَ البَيْتُ' },
    tilka: { name: 'تِلْكَ · that (feminine)', use: 'far, for a feminine noun or a plural of things: تِلْكَ المَدِينَةُ' },
    haulai: { name: 'هٰؤُلَاءِ · these (people)', use: 'near, for a plural of people, men or women: هٰؤُلَاءِ طُلَّابٌ' },
    ulaika: { name: 'أُولٰئِكَ · those (people)', use: 'far, for a plural of people: أُولٰئِكَ النَّاسُ' },
    adjdef: { name: 'with ال · the … one', use: 'the adjective describes a definite noun inside a phrase, so it takes ال too: البَيْتُ الكَبِيرُ (the big house)' },
    adjind: { name: 'without ال · is …, or a …', use: 'a definite noun + an adjective without ال is a sentence (البَيْتُ كَبِيرٌ = the house is big); after an indefinite noun the adjective has no ال either (بَيْتٌ كَبِيرٌ)' },
    ms: { name: 'مُذَكَّر مُفْرَد · masculine singular', use: 'one man or one masculine thing: طَالِبٌ ذَكِيٌّ' },
    fs: { name: 'مُؤَنَّث مُفْرَد · feminine singular', use: 'one woman or feminine thing (mostly ending in ـة), and every plural of things: سَيَّارَةٌ جَدِيدَةٌ، كُتُبٌ جَدِيدَةٌ' },
    mpl: { name: 'جَمْع مُذَكَّر · masculine plural', use: 'several men, or a mixed group of people: طُلَّابٌ مِصْرِيُّونَ' },
    fpl: { name: 'جَمْع مُؤَنَّث · feminine plural', use: 'several women: طَالِبَاتٌ ذَكِيَّاتٌ' },
    ma: { name: 'مَا · what (+ noun)', use: 'what, before a noun or a pronoun: مَا اسْمُكَ؟ مَا هٰذَا؟' },
    madha: { name: 'مَاذَا · what (+ verb)', use: 'what, before a verb: مَاذَا تَدْرُسُ؟' },
    man: { name: 'مَنْ · who', use: 'who: مَنْ هٰذَا؟' },
    ayna: { name: 'أَيْنَ · where', use: 'where, and مِنْ أَيْنَ = where from' },
    mata: { name: 'مَتَى · when', use: 'when: مَتَى تَبْدَأُ الحِصَّةُ؟' },
    kayfa: { name: 'كَيْفَ · how', use: 'how: كَيْفَ حَالُكَ؟' },
    kam: { name: 'كَمْ · how many, how much', use: 'how many, + a singular noun in the accusative: كَمْ كِتَابًا؟ and how much: كَمْ سِعْرُهُ؟' },
    limadha: { name: 'لِمَاذَا · why', use: 'why: لِمَاذَا أَنْتَ حَزِينٌ؟' },
    hal: { name: 'هَلْ · yes/no question', use: 'turns a sentence into a yes/no question: هَلْ أَنْتَ طَالِبٌ؟' }
  },
  rules: {
    dem: ['This and that', 'هٰذَا is for a masculine noun, هٰذِهِ for a feminine one; ذٰلِكَ and تِلْكَ are the far forms. For a plural of people use هٰؤُلَاءِ (near) and أُولٰئِكَ (far). A plural of things is treated as feminine singular, so it takes هٰذِهِ and تِلْكَ. هٰذَا كِتَابٌ is a sentence (this is a book); هٰذَا الكِتَابُ is a phrase (this book).', 'هٰذَا بَيْتٌ. هٰذِهِ سَيَّارَةٌ. هٰؤُلَاءِ طُلَّابٌ. هٰذِهِ كُتُبٌ.'],
    def: ['The article and the adjective', 'An adjective follows its noun and copies its definiteness. Noun with ال + adjective with ال is a phrase: البَيْتُ الكَبِيرُ (the big house). Noun with ال + adjective without ال is a whole sentence, because Arabic needs no “is” in the present: البَيْتُ كَبِيرٌ (the house is big). After an indefinite noun the adjective is indefinite too: بَيْتٌ كَبِيرٌ (a big house).', 'البَيْتُ الكَبِيرُ قَدِيمٌ. = The big house is old.'],
    adj: ['Adjectives agree', 'An adjective takes the gender and number of its noun: ـة for feminine, ـُونَ or a broken plural for men, ـَاتٌ for women. Plurals of things (books, streets, prices) are grammatically feminine singular, so their adjective ends in ـة: كُتُبٌ جَدِيدَةٌ.', 'رَجُلٌ طَوِيلٌ، امْرَأَةٌ طَوِيلَةٌ، كُتُبٌ قَدِيمَةٌ'],
    nisba: ['Nationalities: the nisba', 'Add ـِيٌّ to a country or place to say where someone or something is from: مِصْر → مِصْرِيٌّ (Egyptian). The feminine is ـِيَّةٌ, the plural for people ـِيُّونَ (some have a broken plural: عَرَب, مَغَارِبَة), and for women ـِيَّاتٌ. A final ـا or ـة of the country drops: سُورِيَا → سُورِيٌّ.', 'أَنَا مِصْرِيٌّ، وَزَوْجَتِي لُبْنَانِيَّةٌ.'],
    q: ['Question words', 'مَا asks “what” before a noun, مَاذَا before a verb. مَنْ who, أَيْنَ where, مَتَى when, كَيْفَ how, كَمْ how many (+ a singular noun in the accusative), لِمَاذَا why. هَلْ starts a yes/no question; it has no meaning of its own. The question word comes first.', 'مَا اسْمُكَ؟ مَاذَا تَدْرُسُ؟ هَلْ أَنْتَ طَالِبٌ؟']
  },
  data: `
dem|___ كِتَابٌ.|This is a book.||hadha;hadhihi;haulai|hadha|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|كِتَابٌ|كِتَاب is masculine.
dem|___ سَيَّارَةٌ.|This is a car.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|سَيَّارَةٌ|ـة: feminine.
dem|___ طُلَّابٌ.|These are students.||hadha;hadhihi;haulai|haulai|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|طُلَّابٌ|A plural of people: هٰؤُلَاءِ.
dem|___ كُتُبٌ جَدِيدَةٌ.|These are new books.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|كُتُبٌ|Books are things: a plural of things takes the feminine singular, هٰذِهِ.
dem|___ بِنْتٌ ذَكِيَّةٌ.|This is a clever girl.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|بِنْتٌ|
dem|___ الرَّجُلُ أَبِي.|That man is my father.||hadha;dhalika;tilka|dhalika|هٰذَا;ذٰلِكَ;تِلْكَ||dem|الرَّجُلُ|ذٰلِكَ + a noun with ال is a phrase: that man.
dem|___ المَدِينَةُ جَمِيلَةٌ.|That city is beautiful.||hadha;dhalika;tilka|tilka|هٰذَا;ذٰلِكَ;تِلْكَ||dem|المَدِينَةُ|
dem|___ أُمِّي.|This is my mother.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|أُمِّي|أُمّ is feminine without ـة: women are feminine whatever the ending.
dem|___ بَابٌ.|This is a door.||hadha;hadhihi;haulai|hadha|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|بَابٌ|
dem|___ مُدَرِّسُونَ.|These are teachers.||hadha;hadhihi;haulai|haulai|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|مُدَرِّسُونَ|
dem|مَا ___؟|What is this?||hadha;hadhihi;haulai|hadha|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|مَا|Asking about a thing you don’t know yet: the masculine هٰذَا.
dem|___ شَمْسٌ قَوِيَّةٌ.|This is a strong sun.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|شَمْسٌ|شَمْس is one of a few feminine nouns without ـة (also أَرْض, دَار, حَرْب).
dem|___ البَيْتُ قَدِيمٌ.|That house is old.||hadha;dhalika;tilka|dhalika|هٰذَا;ذٰلِكَ;تِلْكَ||dem|البَيْتُ|
dem|___ الطَّالِبَاتُ مِنْ لُبْنَانَ.|These students (f.) are from Lebanon.||hadhihi;haulai|haulai|هٰذِهِ;هٰؤُلَاءِ||dem|الطَّالِبَاتُ|هٰؤُلَاءِ is for people of either gender.
dem|___ أَخِي سَامِي.|This is my brother Sami.||hadha;hadhihi;haulai|hadha|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|أَخِي|
dem|___ الأَيَّامُ صَعْبَةٌ.|These days are hard.||hadhihi;haulai|hadhihi|هٰذِهِ;هٰؤُلَاءِ||dem|الأَيَّامُ|Days are things, not people: هٰذِهِ.
dem|___ مَدْرَسَةٌ.|This is a school.||hadha;hadhihi;haulai|hadhihi|هٰذَا;هٰذِهِ;هٰؤُلَاءِ||dem|مَدْرَسَةٌ|
dem|___ الجَبَلُ عَالٍ.|That mountain is high.||hadha;dhalika;tilka|dhalika|هٰذَا;ذٰلِكَ;تِلْكَ||dem|الجَبَلُ|
dem|___ النَّاسُ لُطَفَاءُ.|Those people are kind.||haulai;ulaika;tilka|ulaika|هٰؤُلَاءِ;أُولٰئِكَ;تِلْكَ||dem|النَّاسُ|Far, people: أُولٰئِكَ.
dem|___ الطَّاوِلَةُ صَغِيرَةٌ.|This table is small.||hadha;hadhihi;tilka|hadhihi|هٰذَا;هٰذِهِ;تِلْكَ||dem|الطَّاوِلَةُ|
dem|___ الأَوْلَادُ أَوْلَادُ جَارِنَا.|Those boys are our neighbour’s children.||haulai;ulaika;dhalika|ulaika|هٰؤُلَاءِ;أُولٰئِكَ;ذٰلِكَ||dem|الأَوْلَادُ|
dem|___ القُمْصَانُ رَخِيصَةٌ.|Those shirts are cheap.||dhalika;tilka;ulaika|tilka|ذٰلِكَ;تِلْكَ;أُولٰئِكَ||dem|القُمْصَانُ|Shirts are things: the feminine singular تِلْكَ.
def|البَيْتُ ___.|The house is big.|كَبِير|adjdef;adjind|adjind|الكَبِيرُ;كَبِيرٌ||def|البَيْتُ|A definite noun + an adjective without ال: “the house is big”.
def|البَيْتُ ___ قَدِيمٌ.|The big house is old.|كَبِير|adjdef;adjind|adjdef|الكَبِيرُ;كَبِيرٌ||def|قَدِيمٌ|“The big house” is a phrase: the adjective takes ال like its noun.
def|هٰذِهِ سَيَّارَةٌ ___.|This is a new car.|جَدِيد|adjdef;adjind|adjind|الجَدِيدَةُ;جَدِيدَةٌ||def|سَيَّارَةٌ|An indefinite noun, an indefinite adjective.
def|السَّيَّارَةُ ___ لِأَخِي.|The new car is my brother’s.|جَدِيد|adjdef;adjind|adjdef|الجَدِيدَةُ;جَدِيدَةٌ||def|لِأَخِي|
def|المَدِينَةُ ___.|The city is beautiful.|جَمِيل|adjdef;adjind|adjind|الجَمِيلَةُ;جَمِيلَةٌ||def|المَدِينَةُ|
def|أَيْنَ الطَّالِبُ ___؟|Where is the new student?|جَدِيد|adjdef;adjind|adjdef|الجَدِيدُ;جَدِيدٌ||def|الطَّالِبُ|
def|القَهْوَةُ ___.|The coffee is hot.|سَاخِن|adjdef;adjind|adjind|السَّاخِنَةُ;سَاخِنَةٌ||def|القَهْوَةُ|
def|الطَّعَامُ ___ لَذِيذٌ.|Lebanese food is delicious.|لُبْنَانِيّ|adjdef;adjind|adjdef|اللُّبْنَانِيُّ;لُبْنَانِيٌّ||def|لَذِيذٌ|
def|هُوَ رَجُلٌ ___.|He is a kind man.|لَطِيف|adjdef;adjind|adjind|اللَّطِيفُ;لَطِيفٌ||def|رَجُلٌ|
def|الدَّرْسُ ___.|The lesson is easy.|سَهْل|adjdef;adjind|adjind|السَّهْلُ;سَهْلٌ||def|الدَّرْسُ|
def|الدَّرْسُ ___ قَصِيرٌ.|The easy lesson is short.|سَهْل|adjdef;adjind|adjdef|السَّهْلُ;سَهْلٌ||def|قَصِيرٌ|
def|البِنْتُ ___ أُخْتِي.|The tall girl is my sister.|طَوِيل|adjdef;adjind|adjdef|الطَّوِيلَةُ;طَوِيلَةٌ||def|أُخْتِي|
def|الجَوُّ ___ اليَوْمَ.|The weather is nice today.|جَمِيل|adjdef;adjind|adjind|الجَمِيلُ;جَمِيلٌ||def|الجَوُّ|
def|الغُرْفَةُ ___ لِلضُّيُوفِ.|The big room is for guests.|كَبِير|adjdef;adjind|adjdef|الكَبِيرَةُ;كَبِيرَةٌ||def|لِلضُّيُوفِ|
def|هٰذَا كِتَابٌ ___.|This is an interesting book.|مُمْتِع|adjdef;adjind|adjind|المُمْتِعُ;مُمْتِعٌ||def|كِتَابٌ|
def|الكِتَابُ ___ عَلَى الطَّاوِلَةِ.|The interesting book is on the table.|مُمْتِع|adjdef;adjind|adjdef|المُمْتِعُ;مُمْتِعٌ||def|عَلَى الطَّاوِلَةِ|
def|الشَّارِعُ ___.|The street is long.|طَوِيل|adjdef;adjind|adjind|الطَّوِيلُ;طَوِيلٌ||def|الشَّارِعُ|
def|سَكَنْتُ فِي الشَّقَّةِ ___ سَنَةً.|I lived in the small flat for a year.|صَغِير|adjdef;adjind|adjdef|الصَّغِيرَةِ;صَغِيرَةٍ||def|الشَّقَّةِ|After فِي the noun is genitive, and the adjective copies that too: الصَّغِيرَةِ.
adj|عِنْدِي سَيَّارَةٌ ___.|I have a small car.|صَغِير|ms;fs;mpl|fs|صَغِيرٌ;صَغِيرَةٌ;صِغَارٌ||adj|سَيَّارَةٌ|
adj|أَحْمَدُ ___ جِدًّا.|Ahmad is very busy.|مَشْغُول|ms;fs;mpl|ms|مَشْغُولٌ;مَشْغُولَةٌ;مَشْغُولُونَ||adj|أَحْمَدُ|
adj|سَارَةُ ___.|Sara is tired.|مُتْعَب|ms;fs;mpl|fs|مُتْعَبٌ;مُتْعَبَةٌ;مُتْعَبُونَ||adj|سَارَةُ|
adj|المُهَنْدِسُونَ ___.|The engineers are busy.|مَشْغُول|ms;fs;mpl|mpl|مَشْغُولٌ;مَشْغُولَةٌ;مَشْغُولُونَ||adj|المُهَنْدِسُونَ|
adj|الكُتُبُ ___.|The books are new.|جَدِيد|ms;fs;mpl|fs|جَدِيدٌ;جَدِيدَةٌ;جُدُدٌ||adj|الكُتُبُ|A plural of things: feminine singular.
adj|البَيْتُ ___.|The house is clean.|نَظِيف|ms;fs;mpl|ms|نَظِيفٌ;نَظِيفَةٌ;نُظَفَاءُ||adj|البَيْتُ|
adj|الطَّالِبَاتُ ___.|The students (f.) are clever.|ذَكِيّ|ms;fs;mpl;fpl|fpl|ذَكِيٌّ;ذَكِيَّةٌ;أَذْكِيَاءُ;ذَكِيَّاتٌ||adj|الطَّالِبَاتُ|
adj|الشَّايُ ___.|The tea is cold.|بَارِد|ms;fs;mpl|ms|بَارِدٌ;بَارِدَةٌ;بَارِدُونَ||adj|الشَّايُ|
adj|المَدِينَةُ ___.|The city is big.|كَبِير|ms;fs;mpl|fs|كَبِيرٌ;كَبِيرَةٌ;كِبَارٌ||adj|المَدِينَةُ|
adj|الأَوْلَادُ ___.|The boys are happy.|سَعِيد|ms;fs;mpl|mpl|سَعِيدٌ;سَعِيدَةٌ;سُعَدَاءُ||adj|الأَوْلَادُ|سُعَدَاءُ is a broken plural: many adjectives have one.
adj|أُمِّي ___ جِدًّا.|My mother is very kind.|لَطِيف|ms;fs;mpl|fs|لَطِيفٌ;لَطِيفَةٌ;لُطَفَاءُ||adj|أُمِّي|
adj|الشَّوَارِعُ ___.|The streets are wide.|وَاسِع|ms;fs;mpl|fs|وَاسِعٌ;وَاسِعَةٌ;وَاسِعُونَ||adj|الشَّوَارِعُ|Streets are things: feminine singular.
adj|هٰذِهِ الأَسْئِلَةُ ___.|These questions are difficult.|صَعْب|ms;fs;mpl|fs|صَعْبٌ;صَعْبَةٌ;صِعَابٌ||adj|الأَسْئِلَةُ|
adj|الرَّجُلُ ___.|The man is tall.|طَوِيل|ms;fs;mpl|ms|طَوِيلٌ;طَوِيلَةٌ;طِوَالٌ||adj|الرَّجُلُ|
adj|المُمَرِّضَاتُ ___.|The nurses (f.) are busy.|مَشْغُول|ms;fs;mpl;fpl|fpl|مَشْغُولٌ;مَشْغُولَةٌ;مَشْغُولُونَ;مَشْغُولَاتٌ||adj|المُمَرِّضَاتُ|
adj|الحَدِيقَةُ ___.|The garden is beautiful.|جَمِيل|ms;fs;mpl|fs|جَمِيلٌ;جَمِيلَةٌ;جَمِيلُونَ||adj|الحَدِيقَةُ|
adj|أَصْدِقَائِي ___.|My friends are Egyptian.|مِصْرِيّ|ms;fs;mpl|mpl|مِصْرِيٌّ;مِصْرِيَّةٌ;مِصْرِيُّونَ||adj|أَصْدِقَائِي|
adj|الأَسْعَارُ ___.|Prices are high.|مُرْتَفِع|ms;fs;mpl|fs|مُرْتَفِعٌ;مُرْتَفِعَةٌ;مُرْتَفِعُونَ||adj|الأَسْعَارُ|Prices are things: feminine singular.
adj|الطَّقْسُ ___ اليَوْمَ.|The weather is cold today.|بَارِد|ms;fs;mpl|ms|بَارِدٌ;بَارِدَةٌ;بَارِدُونَ||adj|الطَّقْسُ|
adj|المُعَلِّمَةُ ___.|The teacher (f.) is new.|جَدِيد|ms;fs;mpl|fs|جَدِيدٌ;جَدِيدَةٌ;جُدُدٌ||adj|المُعَلِّمَةُ|
adj|اللَّاعِبُونَ ___.|The players are tired.|مُتْعَب|ms;fs;mpl|mpl|مُتْعَبٌ;مُتْعَبَةٌ;مُتْعَبُونَ||adj|اللَّاعِبُونَ|
nisba|أَنَا مِنْ مِصْرَ، أَنَا ___.|I’m from Egypt, I’m Egyptian (a man speaking).|مِصْر|ms;fs;mpl|ms|مِصْرِيٌّ;مِصْرِيَّةٌ;مِصْرِيُّونَ||nisba|أَنَا|
nisba|لَيْلَى مِنْ لُبْنَانَ، هِيَ ___.|Layla is from Lebanon; she’s Lebanese.|لُبْنَان|ms;fs;mpl|fs|لُبْنَانِيٌّ;لُبْنَانِيَّةٌ;لُبْنَانِيُّونَ||nisba|هِيَ|
nisba|هُمْ مِنَ المَغْرِبِ، هُمْ ___.|They’re from Morocco; they’re Moroccan.|المَغْرِب|ms;fs;mpl|mpl|مَغْرِبِيٌّ;مَغْرِبِيَّةٌ;مَغْرِبِيُّونَ||nisba|هُمْ|You will also hear the broken plural مَغَارِبَة.
nisba|هُوَ مِنْ سُورِيَا، هُوَ ___.|He’s from Syria; he’s Syrian.|سُورِيَا|ms;fs;mpl|ms|سُورِيٌّ;سُورِيَّةٌ;سُورِيُّونَ||nisba|هُوَ|The final ـا of سُورِيَا drops before ـِيّ.
nisba|أَنْتِ مِنْ أَمْرِيكَا؟ هَلْ أَنْتِ ___؟|You’re from America? Are you American?|أَمْرِيكَا|ms;fs;mpl|fs|أَمْرِيكِيٌّ;أَمْرِيكِيَّةٌ;أَمْرِيكِيُّونَ||nisba|أَنْتِ|
nisba|اللُّغَةُ ___ جَمِيلَةٌ.|The Arabic language is beautiful.|عَرَبِيّ|ms;fs;mpl|fs|العَرَبِيُّ;العَرَبِيَّةُ;العَرَبِيُّونَ||nisba|اللُّغَةُ|
nisba|هٰذَا طَعَامٌ ___.|This is Japanese food.|اليَابَان|ms;fs;mpl|ms|يَابَانِيٌّ;يَابَانِيَّةٌ;يَابَانِيُّونَ||nisba|طَعَامٌ|
nisba|الطُّلَّابُ ___ فِي الصَّفِّ.|The British students are in class.|بَرِيطَانِيَا|ms;fs;mpl|mpl|البَرِيطَانِيُّ;البَرِيطَانِيَّةُ;البَرِيطَانِيُّونَ||nisba|الطُّلَّابُ|
nisba|زَوْجَتِي ___.|My wife is French.|فَرَنْسَا|ms;fs;mpl|fs|فَرَنْسِيٌّ;فَرَنْسِيَّةٌ;فَرَنْسِيُّونَ||nisba|زَوْجَتِي|
nisba|هٰذِهِ جَرِيدَةٌ ___.|This is a Jordanian newspaper.|الأُرْدُنّ|ms;fs;mpl|fs|أُرْدُنِيٌّ;أُرْدُنِيَّةٌ;أُرْدُنِيُّونَ||nisba|جَرِيدَةٌ|
nisba|الرَّئِيسُ ___ فِي القَاهِرَةِ.|The Tunisian president is in Cairo.|تُونِس|ms;fs;mpl|ms|التُّونِسِيُّ;التُّونِسِيَّةُ;التُّونِسِيُّونَ||nisba|الرَّئِيسُ|
nisba|هٰؤُلَاءِ مُهَنْدِسَاتٌ ___.|These are Iraqi engineers (f.).|العِرَاق|ms;fs;mpl;fpl|fpl|عِرَاقِيٌّ;عِرَاقِيَّةٌ;عِرَاقِيُّونَ;عِرَاقِيَّاتٌ||nisba|مُهَنْدِسَاتٌ|
nisba|أَبِي ___ وَأُمِّي أَلْمَانِيَّةٌ.|My father is Spanish and my mother is German.|إِسْبَانِيَا|ms;fs;mpl|ms|إِسْبَانِيٌّ;إِسْبَانِيَّةٌ;إِسْبَانِيُّونَ||nisba|أَبِي|
nisba|نَحْنُ ___، مِنَ الجَزَائِرِ.|We’re Algerian, from Algeria.|الجَزَائِر|ms;fs;mpl|mpl|جَزَائِرِيٌّ;جَزَائِرِيَّةٌ;جَزَائِرِيُّونَ||nisba|نَحْنُ|
nisba|أُحِبُّ المُوسِيقَى ___.|I love Arabic music.|عَرَبِيّ|ms;fs;mpl|fs|العَرَبِيَّ;العَرَبِيَّةَ;العَرَبِيِّينَ||nisba|المُوسِيقَى|مُوسِيقَى is feminine; after a verb the phrase is accusative: المُوسِيقَى العَرَبِيَّةَ.
nisba|هَلْ هٰذِهِ السَّيَّارَةُ ___؟|Is this car Korean?|كُورِيَا|ms;fs;mpl|fs|كُورِيٌّ;كُورِيَّةٌ;كُورِيُّونَ||nisba|السَّيَّارَةُ|
q|___ اسْمُكَ؟|What’s your name?||ma;madha;man;ayna|ma|مَا;مَاذَا;مَنْ;أَيْنَ||q|اسْمُكَ|Before a noun: مَا.
q|___ تَدْرُسُ؟|What are you studying?||ma;madha;man;ayna|madha|مَا;مَاذَا;مَنْ;أَيْنَ||q|تَدْرُسُ|Before a verb: مَاذَا.
q|___ تَسْكُنُ؟|Where do you live?||mata;ayna;kayfa;man|ayna|مَتَى;أَيْنَ;كَيْفَ;مَنْ||q|تَسْكُنُ|
q|___ هٰذَا الرَّجُلُ؟|Who is this man?||ma;man;ayna;kam|man|مَا;مَنْ;أَيْنَ;كَمْ||q|الرَّجُلُ|A person: مَنْ.
q|___ حَالُكَ؟|How are you?||kayfa;kam;mata;ayna|kayfa|كَيْفَ;كَمْ;مَتَى;أَيْنَ||q|حَالُكَ|
q|___ عُمْرُكَ؟|How old are you?||kayfa;kam;ma;mata|kam|كَيْفَ;كَمْ;مَا;مَتَى||q|عُمْرُكَ|كَمْ عُمْرُكَ؟ (literally: how much is your age?)
q|___ تَبْدَأُ الحِصَّةُ؟|When does the lesson start?||mata;ayna;kayfa;man|mata|مَتَى;أَيْنَ;كَيْفَ;مَنْ||q|تَبْدَأُ|
q|___ أَنْتَ حَزِينٌ؟|Why are you sad?||limadha;madha;kayfa;hal|limadha|لِمَاذَا;مَاذَا;كَيْفَ;هَلْ||q|حَزِينٌ|
q|___ أَنْتِ طَالِبَةٌ؟|Are you a student?||hal;ma;man;limadha|hal|هَلْ;مَا;مَنْ;لِمَاذَا||q|أَنْتِ طَالِبَةٌ|A yes/no question: هَلْ.
q|___ كِتَابًا عِنْدَكَ؟|How many books do you have?||kam;ma;kayfa;hal|kam|كَمْ;مَا;كَيْفَ;هَلْ||q|كِتَابًا|After كَمْ: a singular noun in the accusative (كِتَابًا).
q|مِنْ ___ أَنْتَ؟|Where are you from?||ayna;mata;man;ma|ayna|أَيْنَ;مَتَى;مَنْ;مَا||q|مِنْ|
q|___ تَشْرَبُ؟ شَايًا أَمْ قَهْوَةً؟|What will you drink? Tea or coffee?||ma;madha;man;kam|madha|مَا;مَاذَا;مَنْ;كَمْ||q|تَشْرَبُ|
q|___ تُرِيدُ أَنْ تُسَافِرَ؟|When do you want to travel?||mata;ayna;kayfa;limadha|mata|مَتَى;أَيْنَ;كَيْفَ;لِمَاذَا||q|تُسَافِرَ|
q|___ يَعْمَلُ أَبُوكَ؟|Where does your father work?||mata;ayna;man;kam|ayna|مَتَى;أَيْنَ;مَنْ;كَمْ||q|يَعْمَلُ|
q|___ هٰذِهِ؟|What is this (thing)?||ma;madha;man;hal|ma|مَا;مَاذَا;مَنْ;هَلْ||q|هٰذِهِ|
q|___ سِعْرُ هٰذَا القَمِيصِ؟|How much is this shirt?||kam;kayfa;ma;mata|kam|كَمْ;كَيْفَ;مَا;مَتَى||q|سِعْرُ|
q|___ تَعَلَّمْتَ العَرَبِيَّةَ؟|How did you learn Arabic?||kayfa;kam;man;hal|kayfa|كَيْفَ;كَمْ;مَنْ;هَلْ||q|تَعَلَّمْتَ|
q|___ تَتَأَخَّرُ دَائِمًا؟|Why are you always late?||limadha;mata;ayna;hal|limadha|لِمَاذَا;مَتَى;أَيْنَ;هَلْ||q|دَائِمًا|
q|___ يَتَكَلَّمُ عَلَى الهَاتِفِ؟|Who is talking on the phone?||man;ma;ayna;kam|man|مَنْ;مَا;أَيْنَ;كَمْ||q|يَتَكَلَّمُ|
q|___ عِنْدَكَ سَيَّارَةٌ؟|Do you have a car?||hal;ma;kam;man|hal|هَلْ;مَا;كَمْ;مَنْ||q|عِنْدَكَ|
`
});
