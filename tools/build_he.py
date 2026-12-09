# Builds every Hebrew page that uses the grammar engine (he/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_fi.py.
# The line data in he/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_he.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'he\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Hebrew word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def he(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'he/{slug}', exist_ok=True)
    open(f'he/{slug}/index.html', 'w').write(topnav(h, f'he/{slug}/index.html'))


def page(slug, v):
    write(slug, he(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'basics': dict(num='1', color='#1f8a3b', title='היסודות', en='The basics', sub='this, gender, ה, את, יש', desc='Hebrew basics: זה, זאת, אלה; masculine and feminine; the article ה; adjectives with ה; את before a definite object; יש and אין.',
  cheat=C2('<h3>Gender and ה</h3><p>Adjectives agree: גדול, גדולה, גדולים, גדולות. ה = the; no word for “a”. הבית הגדול = the big house, הבית גדול = the house is big.</p>',
   '<h3>את, יש, אין</h3><p>את before a definite object: ראיתי את הסרט. יש לי = I have, אין לי = I don’t have.</p>')),
 'pres': dict(num='2', color='#2f5fc4', title='הווה', en='Present tense', sub='who is it? then the form', desc='The Hebrew present tense: four forms by gender and number, in pa’al, pi’el, hif’il and hitpa’el, and verbs like גר and קונה.',
  cheat=C2('<h3>Four forms</h3><p>כותב (he), כותבת (she), כותבים (they, m.), כותבות (they, f.). אני, אתה, את use the same forms by gender.</p>',
   '<h3>Patterns</h3><p>מדבר, מזמין, מתלבש: pi’el, hif’il and hitpa’el start with מ־. גר, גרה; קונה (he and she).</p>')),
 'past': dict(num='3', color='#c25e00', title='עבר', en='Past tense', sub='who did it? then the form', desc='The Hebrew past tense: endings by person (כתבתי, כתב, כתבה, כתבנו, כתבו), היה, and the past of the other patterns.',
  cheat=C2('<h3>Endings</h3><p>-תי (I), -ת (you), — (he), -ה (she), -נו (we), -תם (you pl.), -ו (they): כתבתי, כתב, כתבה, כתבו.</p>',
   '<h3>היה</h3><p>הייתי, היה, הייתה, היינו, היו. “Had” agrees with the thing: היה לי כלב, הייתה לי עבודה.</p>')),
 'fut': dict(num='4', color='#5e35b1', title='עתיד ושם הפועל', en='Future and infinitive', sub='which form? then the form', desc='The Hebrew future tense (אכתוב, יכתוב, נכתוב) in each pattern, and the infinitive with ל־.',
  cheat=C2('<h3>Future prefixes</h3><p>א־ (I), ת־ (you, she), י־ (he), נ־ (we); -י for את, -ו for the plural: אכתוב, תכתבי, יכתבו.</p>',
   '<h3>Infinitive</h3><p>ל־ + verb: ללמוד, לדבר, להזמין, להתלבש. After רוצה, צריך, יכול, אפשר, אסור.</p>')),
 'prep': dict(num='5', color='#00796b', title='מילות יחס', en='Prepositions with endings', sub='who? then the form', desc='Hebrew prepositions with personal endings: שלי, לי, בי, איתי, אותי, עליי, ממני.',
  cheat=C2('<h3>Endings</h3><p>-י (me), -ך (you), -ו (him), -ה (her), -נו (us), -כם (you pl.), -הם (them): שלי, שלך, שלו, שלה.</p>',
   '<h3>Special stems</h3><p>עם → איתי, את → אותי, על → עליי, מ → ממני. “It” follows the gender of the thing.</p>')),
 'smix': dict(num='6', color='#8d5b2d', title='מספרים וסמיכות', en='Numbers and construct', sub='with a masculine or feminine noun', desc='Hebrew numbers with masculine and feminine nouns, and the construct state (עוגת שוקולד, בית הספר).',
  cheat=C2('<h3>Numbers</h3><p>With a masculine noun: שלושה ילדים; with a feminine noun: שלוש ילדות. Two: שני / שתי.</p>',
   '<h3>Construct</h3><p>-ה → -ת, -ים → -י: עוגת שוקולד, ילדי הכיתה. ה goes on the second noun: בית הספר.</p>')),
 'syntax': dict(num='7', color='#7a2a8c', title='משפטים', en='Sentences', sub='questions, linking words, saying no', desc='Hebrew sentence building: צריך, רוצה, יכול; question words; ש, כי, אם, כש; לא, אין, אל; comparison.',
  cheat=C2('<h3>Questions and links</h3><p>מה, מי, איפה, לאן, מאיפה, מתי, למה, כמה, איך. ש = that (joined: שהוא), כש = when, כי = because, אם = if.</p>',
   '<h3>No and more</h3><p>לא + verb; אין = there is no; אל + future = don’t. יותר … מ, הכי, כמו.</p>')),
 'binyan': dict(num='8', color='#c2185b', title='בניינים', en='Verb patterns', sub='B1: which pattern?', desc='Hebrew verb patterns (binyanim): learn or teach, see or show; hitpa’el for yourself; and the passive (נכתב, נוקה, הוחלט).',
  cheat=C2('<h3>Patterns</h3><p>פעל לומד (learns), פיעל מלמד (teaches), הפעיל מראה (shows), התפעל מתלבש (gets dressed).</p>',
   '<h3>Passive</h3><p>פעל → נפעל: נכתב; פיעל → פועל: נוקה; הפעיל → הופעל: הוחלט.</p>')),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = he(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-he.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'תרגול יומי', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Hebrew session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Hebrew grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'מבחן רמה', 'Placement test', '12 questions, A1 to B1',
 'Find your Hebrew level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B1, easiest first, from all the Hebrew grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = he(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='10', color='#37474f', title='משפטים', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Hebrew practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; word order is fairly free, and pronouns can often be left out in the past and future. Vowel points don’t matter, and a final letter typed as a normal one (מ for ם) counts as right. Where “I” could be a man or a woman, both are accepted.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually gender agreement, a number with its noun (שלושה אחים), את before a definite object, a past or future ending, or ה in the construct state.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tables', 'tables', dict(num='20', color='#37474f', title='טבלאות', en='Tables', sub='conjugation and declension tables', desc='Fill in Hebrew tables: the present, past and future of the main verb patterns, and prepositions with endings.',
  cheat=C2('<h3>Verbs</h3><p>Present: four forms by gender and number (כותב, כותבת, כותבים, כותבות). Past: endings -תי, -ת, —, -ה, -נו, -תם, -ו. Future: prefixes א־, ת־, י־, נ־.</p>',
   '<h3>Prepositions</h3><p>של, ל, עם, את, על, מ with endings: שלי, לי, איתי, אותי, עליי, ממני. A cell with two forms (מאיתנו / ממנו) accepts either.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('Hebrew pages ok:', len(pages), 'lines')
