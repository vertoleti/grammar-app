# Builds every Arabic page that uses the grammar engine (ar/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_he.py.
# The line data in ar/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_ar.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'ar\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Arabic word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def ar(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'ar/{slug}', exist_ok=True)
    open(f'ar/{slug}/index.html', 'w').write(topnav(h, f'ar/{slug}/index.html'))


def page(slug, v):
    write(slug, ar(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
A = lambda s: f'<span lang="ar">{s}</span>'
pages = {
 'basics': dict(num='1', color='#1f8a3b', title='الأساسيات', en='The basics', sub='this, the article, agreement', desc='Arabic basics: هٰذَا and هٰذِهِ, the article ال and the adjective, gender and number agreement, nationalities and question words.',
  cheat=C2('<h3>The article and the adjective</h3><p>' + A('البَيْتُ الكَبِيرُ') + ' = the big house; ' + A('البَيْتُ كَبِيرٌ') + ' = the house is big; ' + A('بَيْتٌ كَبِيرٌ') + ' = a big house. Plurals of things are feminine singular: ' + A('كُتُبٌ جَدِيدَةٌ') + '.</p>',
   '<h3>This and that</h3><p>' + A('هٰذَا') + ' (m.), ' + A('هٰذِهِ') + ' (f. and plurals of things), ' + A('هٰؤُلَاءِ') + ' (people); far: ' + A('ذٰلِكَ') + ', ' + A('تِلْكَ') + ', ' + A('أُولٰئِكَ') + '.</p>')),
 'pron': dict(num='2', color='#00838f', title='الضمائر', en='Pronouns and possession', sub='I, my, I have, me', desc='Arabic pronouns: أَنَا, أَنْتَ, هُوَ; possessive endings (كِتَابِي); I have (عِنْدِي, لِي, مَعِي); object endings on verbs; كُلّ, بَعْض, نَفْس.',
  cheat=C2('<h3>Endings</h3><p>' + A('ـِي، ـُكَ، ـُكِ، ـُهُ، ـُهَا، ـُنَا، ـُكُمْ، ـُهُمْ') + '. On a verb “me” is ' + A('ـنِي') + '. ـة → ـت: ' + A('سَيَّارَتِي') + '.</p>',
   '<h3>I have</h3><p>' + A('عِنْدِي سَيَّارَةٌ') + ' (I have a car), ' + A('لِي أَخٌ') + ' (I have a brother), ' + A('مَعِي قَلَمٌ') + ' (I have a pen on me); ' + A('لَيْسَ عِنْدِي') + ' = I don’t have.</p>')),
 'past': dict(num='3', color='#c25e00', title='الماضي', en='Past tense', sub='who did it? then the form', desc='The Arabic past tense: endings by person, كَانَ, the verb before and after its subject, short and irregular pasts, قَدْ and كَانَ يَفْعَلُ.',
  cheat=C2('<h3>Endings</h3><p>' + A('كَتَبْتُ، كَتَبْتَ، كَتَبْتِ، كَتَبَ، كَتَبَتْ، كَتَبْنَا، كَتَبْتُمْ، كَتَبُوا، كَتَبْنَ') + '</p>',
   '<h3>Verb first</h3><p>A verb before its subject is singular: ' + A('ذَهَبَ الطُّلَّابُ') + '; after it, it agrees: ' + A('الطُّلَّابُ ذَهَبُوا') + '.</p>')),
 'pres': dict(num='4', color='#2f5fc4', title='المضارع', en='Present tense', sub='prefixes and endings', desc='The Arabic present tense: prefixes and endings by person, want, like and can, the prefix vowel (يَـ or يُـ), the stem vowel and weak verbs.',
  cheat=C2('<h3>Prefixes and endings</h3><p>' + A('أَكْتُبُ، تَكْتُبُ، تَكْتُبِينَ، يَكْتُبُ، تَكْتُبُ، نَكْتُبُ، تَكْتُبُونَ، يَكْتُبُونَ، يَكْتُبْنَ') + '</p>',
   '<h3>يَـ or يُـ</h3><p>Forms II, III and IV have u in the prefix: ' + A('يُدَرِّسُ، يُسَاعِدُ، يُرْسِلُ') + '; all others a: ' + A('يَكْتُبُ، يَتَكَلَّمُ') + '.</p>')),
 'neg': dict(num='5', color='#7a2a8c', title='النفي والمستقبل', en='Negation and future', sub='لَا، لَمْ، لَنْ، لَيْسَ; سَـ', desc='Saying no in Arabic: لَا, مَا, لَمْ, لَنْ and لَيْسَ; the forms of لَيْسَ; the future with سَـ and سَوْفَ; and لَا, غَيْر, عَدَم.',
  cheat=C2('<h3>Which not?</h3><p>' + A('لَا أَفْهَمُ') + ' (present), ' + A('لَمْ أَفْهَمْ') + ' (past), ' + A('لَنْ أَفْهَمَ') + ' (future), ' + A('لَسْتُ مُتْعَبًا') + ' (no verb).</p>',
   '<h3>Future</h3><p>' + A('سَأُسَافِرُ') + ' = ' + A('سَوْفَ أُسَافِرُ') + '. Not both.</p>')),
 'prep': dict(num='6', color='#00796b', title='حروف الجر والإضافة', en='Prepositions and iḍāfa', sub='in, on, to; the … of …', desc='Arabic prepositions and place words, prepositions with endings, the iḍāfa (كِتَابُ الطَّالِبِ) and verbs with a fixed preposition.',
  cheat=C2('<h3>Prepositions</h3><p>' + A('فِي، عَلَى، إِلَى، مِنْ، عَنْ، مَعَ، بِـ، لِـ') + ' + genitive. With endings: ' + A('لِي، مِنِّي، عَلَيْهِ، إِلَيْهَا، فِيهِ') + '.</p>',
   '<h3>Iḍāfa</h3><p>' + A('كِتَابُ الطَّالِبِ') + ': the first noun has no ال and no tanwin, the second is genitive.</p>')),
 'num': dict(num='7', color='#8d5b2d', title='الأعداد', en='Numbers', sub='with masculine or feminine nouns', desc='Arabic numbers: one, two and the dual; 3 to 10 with the opposite gender; 11 and up; ordinals; telling the time.',
  cheat=C2('<h3>3–10</h3><p>Opposite gender: ' + A('ثَلَاثَةُ كُتُبٍ') + ' (كِتَاب m.), ' + A('ثَلَاثُ سَيَّارَاتٍ') + ' (سَيَّارَة f.).</p>',
   '<h3>11 and up</h3><p>11–99 + accusative singular: ' + A('عِشْرُونَ طَالِبًا') + '; 100, 1000 + genitive singular: ' + A('مِئَةُ كِتَابٍ') + '.</p>')),
 'plur': dict(num='8', color='#c2185b', title='الجمع والمثنى', en='Plural and dual', sub='sound, broken, dual, collective', desc='Arabic plurals: sound plurals (ـُونَ, ـَات), broken plurals (كُتُب, بُيُوت), the dual in verbs and pronouns, and collective nouns.',
  cheat=C2('<h3>Plurals</h3><p>' + A('مُهَنْدِسُونَ / مُهَنْدِسِينَ، سَيَّارَاتٌ') + '; broken: ' + A('كِتَاب → كُتُب، بَيْت → بُيُوت، وَلَد → أَوْلَاد') + '.</p>',
   '<h3>Dual</h3><p>' + A('هُمَا، يَكْتُبَانِ، كَتَبَا، كَتَبَتَا، طَالِبَانِ') + '.</p>')),
 'mood': dict(num='9', color='#5e35b1', title='المنصوب والمجزوم والأمر', en='Moods and the imperative', sub='أَنْ يَكْتُبَ، لَمْ يَكْتُبْ، اُكْتُبْ', desc='The subjunctive after أَنْ, لَنْ and لِـ, the jussive after لَمْ and لَا, and the imperative.',
  cheat=C2('<h3>Endings</h3><p>' + A('يَكْتُبُ') + ' → ' + A('أَنْ يَكْتُبَ') + ' → ' + A('لَمْ يَكْتُبْ') + '; ' + A('يَكْتُبُونَ') + ' → ' + A('أَنْ يَكْتُبُوا') + '.</p>',
   '<h3>Imperative</h3><p>' + A('اُكْتُبْ، اِجْلِسْ، أَرْسِلْ، قُلْ، اِمْشِ، خُذْ') + '; ـِي to a woman, ـُوا to several.</p>')),
 'case': dict(num='10', color='#37474f', title='الإعراب', en='Case endings', sub='nominative, accusative, genitive', desc='Arabic case endings: the three cases, كَانَ and its sisters, إِنَّ and its sisters, the five nouns and nouns without tanwin.',
  cheat=C2('<h3>Cases</h3><p>' + A('كِتَابٌ، كِتَابًا، كِتَابٍ') + '. After ' + A('كَانَ') + ' the predicate is accusative; after ' + A('إِنَّ') + ' the subject is.</p>',
   '<h3>Five nouns</h3><p>' + A('أَبُو، أَبَا، أَبِي') + ' in an iḍāfa: ' + A('جَاءَ أَبُو خَالِدٍ') + '.</p>')),
 'forms': dict(num='11', color='#ad1457', title='أوزان الفعل', en='Verb forms', sub='forms II–X, verbal nouns, participles, passive', desc='The Arabic verb forms (II–X) and their meanings, verbal nouns, participles and the passive.',
  cheat=C2('<h3>Forms</h3><p>' + A('عَلِمَ، عَلَّمَ، تَعَلَّمَ') + ' (know, teach, learn); ' + A('سَاعَدَ، أَرْسَلَ، تَعَاوَنَ، انْكَسَرَ، اجْتَمَعَ، اسْتَعْمَلَ') + '.</p>',
   '<h3>Participles and passive</h3><p>' + A('كَاتِب / مَكْتُوب، مُدَرِّس / مُدَرَّس') + '; ' + A('كُتِبَ، يُكْتَبُ، قِيلَ') + '.</p>')),
 'weak': dict(num='12', color='#6d4c41', title='الأفعال المعتلة', en='Weak verbs', sub='hollow, defective, و-, doubled, hamza', desc='Arabic weak verbs: قَالَ, مَشَى, وَصَلَ, رَدَّ and سَأَلَ in the past, present, jussive and imperative.',
  cheat=C2('<h3>Hollow and defective</h3><p>' + A('قَالَ، قُلْتُ، يَقُولُ، لَمْ يَقُلْ، قُلْ') + '; ' + A('مَشَى، مَشَيْتُ، يَمْشِي، لَمْ يَمْشِ') + '.</p>',
   '<h3>و- and doubled</h3><p>' + A('وَصَلَ، يَصِلُ، ضَعْ') + '; ' + A('رَدَّ، رَدَدْتُ، يَرُدُّ') + '.</p>')),
 'syn': dict(num='13', color='#455a64', title='تركيب الجملة', en='Sentences', sub='who, if, because, -est, except', desc='Arabic sentences: relative clauses, conditionals (إِذَا, إِنْ, لَوْ), linking words, comparing, exceptions and the ḥāl.',
  cheat=C2('<h3>Clauses</h3><p>' + A('الكِتَابُ الَّذِي قَرَأْتُهُ') + '; ' + A('إِذَا وَصَلْتَ فَاتَّصِلْ') + '; ' + A('لَوْ عَرَفْتُ لَأَخْبَرْتُكَ') + '.</p>',
   '<h3>Comparing</h3><p>' + A('أَكْبَرُ مِنْ، أَكْبَرُ مَدِينَةٍ، المَدِينَةُ الكُبْرَى') + '.</p>')),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = ar(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-ar.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'تمرين يومي', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Arabic session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Arabic grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'اختبار المستوى', 'Placement test', '15 questions, A1 to C1',
 'Find your Arabic grammar level in 15 questions.',
 '<h2>How the test works</h2><div class="cols"><div><p>Three questions at each level from A1 to C1, easiest first, from all the Arabic grammar lines. You pass a level with 2 of 3 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = ar(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../ru/{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='10', color='#37474f', title='جمل', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Arabic practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; word order is fairly free, and pronouns can usually be left out because the verb shows the person. Vowel marks don’t matter, and أ, إ, آ count as ا, ى as ي and a final ه as ة. Where “I” or “you” could be a man or a woman, both are accepted.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually gender agreement (a plural of things needs the feminine singular), ال in an iḍāfa, a number with its noun (ثَلَاثَةُ كُتُبٍ), the verb after لَمْ or أَنْ, or a case ending.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tables', 'tables', dict(num='20', color='#37474f', title='جداول', en='Tables', sub='conjugation and declension tables', desc='Fill in Arabic tables: the past and present of sound and weak verbs, the verb forms, pronoun endings and prepositions with endings.',
  cheat=C2('<h3>Verbs</h3><p>Past: endings ـْتُ, ـْتَ, ـْتِ, —, ـَتْ, ـْنَا, ـْتُمْ, ـُوا, ـْنَ. Present: prefixes أَـ, تَـ, يَـ, نَـ with ـِينَ, ـُونَ, ـْنَ. Vowel marks are optional when you type.</p>',
   '<h3>Prepositions</h3><p>Possessive endings on nouns (كِتَابِي, كِتَابُكَ …) and on prepositions (لِي, مِنِّي, عَلَيْهِ, إِلَيْهَا). A cell with two forms accepts either.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('Arabic pages ok:', len(pages), 'lines')
