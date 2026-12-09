# Builds every Ukrainian page that uses the grammar engine (uk/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_de.py.
# The line data in uk/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_uk.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'uk\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Ukrainian word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def uk(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'uk/{slug}', exist_ok=True)
    open(f'uk/{slug}/index.html', 'w').write(topnav(h, f'uk/{slug}/index.html'))


def page(slug, v):
    write(slug, uk(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'verbs': dict(num='1', color='#2f5fc4', title='Дієслова', en='Verbs and tenses', sub='pick the pattern, then the form', desc='Ukrainian verbs: the present tense (I and II conjugation, дати, їсти), the past, the future, verbs with -ся and the imperative.',
  cheat=C2('<h3>Present tense</h3>' + tbl(['', 'читати (I)', 'писати (I)', 'говорити (II)', 'любити (II)'], [['я', 'читаю', 'пишу', 'говорю', 'люблю'], ['ти', 'читаєш', 'пишеш', 'говориш', 'любиш'], ['він, вона', 'читає', 'пише', 'говорить', 'любить'], ['ми', 'читаємо', 'пишемо', 'говоримо', 'любимо'], ['ви', 'читаєте', 'пишете', 'говорите', 'любите'], ['вони', 'читають', 'пишуть', 'говорять', 'люблять']]) +
   '<p class="note">II conjugation я-form: б, п, в, м, ф + л (люблю); д → дж, т → ч, с → ш (ходжу, плачу, прошу). Irregular: дам, даси, дасть, дадуть; їм, їси, їсть, їдять.</p>',
   '<h3>Past</h3><p>-в (він), -ла (вона), -ло (воно), -ли (вони): читав, читала, читали. Consonant stems: ніс, несла; міг, могла; йшов, йшла.</p>' +
   '<h3>Future</h3><p>Imperfective: буду читати = читатиму. Perfective: прочитаю (never *буду прочитати).</p>' +
   '<h3>Imperative</h3>' + tbl(['ти', 'ми', 'ви'], [['читай', 'читаймо', 'читайте'], ['пиши', 'пишімо', 'пишіть'], ['сядь', 'сядьмо', 'сядьте']]))),
 'aspect': dict(num='2', color='#0a68b0', title='Вид дієслова', en='Aspect', sub='imperfective or perfective', desc='Ukrainian aspect: читав or прочитав, буду читати or прочитаю, почав читати or треба прочитати, сідайте or сядьте.',
  cheat=C2('<h3>Imperfective</h3><p>A process and its length (цілий вечір), habits and repetition (щодня, часто), two actions at once (поки), and “did it ever happen?” (колись). After почати, закінчити, перестати, любити, не треба.</p>',
   '<h3>Perfective</h3><p>One finished result (вже, нарешті, за годину) and chains of events. After треба, можна, хочу for one action, and after встигнути, забути, вдатися.</p>' +
   '<h3>Imperative</h3><p>Invitations: Сідайте! Заходьте! (ipf). Requests: Зачиніть вікно (pf). Не відчиняй! (ipf). Не впади! (pf warning).</p>')),
 'motion': dict(num='3', color='#c25e00', title='Дієслова руху', en='Verbs of motion', sub='one way or there and back, and the prefixes', desc='Ukrainian verbs of motion: іти or ходити, їхати or їздити, летіти, бігти, нести, вести, везти, and the prefixes при-, ви-, за-, пере-, про-, об-.',
  cheat=C2('<h3>The pairs</h3>' + tbl(['one way, now', 'habits, round trips'], [['іти (іду)', 'ходити (ходжу)'], ['їхати (їду)', 'їздити (їжджу)'], ['летіти (лечу)', 'літати'], ['бігти (біжу)', 'бігати'], ['нести (несу)', 'носити (ношу)'], ['вести (веду)', 'водити (воджу)'], ['везти (везу)', 'возити (вожу)']]),
   '<h3>Prefixes</h3>' + tbl(['Prefix', 'Meaning', 'Example'], [['при-', 'arrive', 'прийти, приїхати'], ['ви-', 'out', 'вийти з кімнати'], ['у-, в-', 'in', 'увійти'], ['за-', 'drop in', 'зайти в аптеку'], ['пере-', 'across, move', 'перейти, переїхати'], ['про-', 'past', 'пройти повз'], ['об-', 'around', 'обійти'], ['до-', 'as far as', 'дійти до'], ['під-', 'up to', 'підійти до'], ['від-', 'away from', 'відійти від'], ['по-', 'set off', 'піти, поїхати']]))),
 'cases': dict(num='4', color='#1f8a3b', title='Відмінки', en='Cases', sub='pick the case, then the form', desc='The seven Ukrainian cases: accusative, genitive, dative, instrumental, locative and vocative, singular and plural.',
  cheat=C2('<h3>Singular endings</h3>' + tbl(['', 'стіл, брат', 'книга', 'земля', 'місто'], [['Н', 'стіл, брат', 'книга', 'земля', 'місто'], ['Р', 'стола, брата', 'книги', 'землі', 'міста'], ['Д', 'столу, братові', 'книзі', 'землі', 'місту'], ['З', 'стіл, брата', 'книгу', 'землю', 'місто'], ['О', 'столом, братом', 'книгою', 'землею', 'містом'], ['М', '(на) столі', '(у) книзі', '(на) землі', '(у) місті'], ['К', 'брате', 'книго', 'земле', 'місто']]),
   '<h3>When to use them</h3>' + tbl(['Case', 'Uses'], [['Родовий', 'немає; of; з, до, від, без, для, біля, після; quantities'], ['Давальний', 'to whom; мені подобається, треба'], ['Знахідний', 'object; в / на + where to'], ['Орудний', 'with what; з + who; працює ким; над, під, перед, між'], ['Місцевий', 'у / в, на + where'], ['Кличний', 'Олено! Андрію! друже!']]) +
   '<p class="note">Plural: -ам / -ям, -ами / -ями, -ах / -ях for every gender. Genitive plural: -ів, -ей or no ending (братів, людей, книг).</p>')),
 'prep': dict(num='5', color='#8d5b2d', title='Прийменники', en='Prepositions', sub='pick the preposition and the case', desc='Ukrainian prepositions: в / на + locative or accusative, з, від, до, other prepositions and their cases, and в or у, з, із or зі.',
  cheat=C2('<h3>Where and where to</h3>' + tbl(['Where (locative)', 'Where to (accusative)'], [['у театрі', 'у театр'], ['на роботі, на пошті', 'на роботу, на пошту'], ['на концерті, на морі', 'на концерт, на море'], ['в Україні', 'в Україну']]) +
   '<h3>From and to</h3><p>з + G: out of, back from (з роботи). від + G: from a person (від мами). до + G: to a person (до лікаря), until (до вечора).</p>',
   '<h3>Cases after prepositions</h3>' + tbl(['Case', 'Prepositions'], [['Родовий', 'для, без, біля, після, під час, з, від, до'], ['Знахідний', 'про, через, за (for)'], ['Орудний', 'з (with), над, під, перед, за (behind), між'], ['Місцевий', 'у / в, на, при']]) +
   '<h3>в or у</h3><p>в after a vowel; у between consonants and before в, ф, льв (у вівторок, у Львові). з / із / зі: зі школи, зі мною, із села.</p>')),
 'numbers': dict(num='6', color='#5d7a00', title='Числівники', en='Numbers', sub='numbers with nouns, time and dates', desc='Ukrainian numbers: один / два / п’ять with nouns, age and prices, два, дві or двоє, telling the time and dates.',
  cheat=C2('<h3>Numbers and nouns</h3>' + tbl(['Number', 'Noun', 'Example'], [['1, 21', 'singular', 'один рік, одна гривня'], ['2–4, 22', 'nominative plural', 'два роки, три гривні'], ['5–20, 25, 100', 'genitive plural', 'п’ять років, сто гривень']]) +
   '<p class="note">два (m, n), дві (f), двоє дітей, троє друзів.</p>',
   '<h3>Time and dates</h3>' + tbl(['', ''], [['Котра година?', 'Третя.'], ['О котрій?', 'О п’ятій.'], ['2:30', 'пів на третю'], ['4:45', 'за чверть п’ята'], ['the date', 'Сьогодні п’яте травня.'], ['on a date', 'п’ятого травня'], ['in a year', 'у тисяча дев’ятсот дев’яносто першому році']]))),
 'time': dict(num='19', color='#1f8a3b', title='Вирази часу', en='Time expressions', sub='у понеділок, тому, через, за, з … до', desc='Ukrainian time expressions: days, months and seasons; тому, через, за, на; з, до, поки не, відколи.',
  cheat=C2('<h3>When?</h3>' + tbl(['What', 'Form'], [['days', 'у понеділок'], ['every week', 'по понеділках'], ['months', 'у січні'], ['seasons', 'взимку, навесні, влітку, восени'], ['this / last / next', 'цього тижня, минулого року']]),
   '<h3>How long?</h3>' + tbl(['Meaning', 'Form'], [['ago', 'два роки тому'], ['in (from now)', 'через годину'], ['time taken', 'за два дні'], ['planned', 'на тиждень'], ['for', 'чекав годину'], ['since', 'з 2019 року; відколи …'], ['until', 'до вечора; поки не …']]))),
 'adj': dict(num='7', color='#c2185b', title='Прикметники', en='Adjectives', sub='pick the form', desc='Ukrainian adjectives: agreement, hard and soft endings, adjectives in the cases, comparing (кращий, найкращий, за / ніж), possessives and свій.',
  cheat=C2('<h3>Endings</h3>' + tbl(['', 'm, n', 'f', 'pl'], [['Н', 'новий, нове', 'нова', 'нові'], ['Р', 'нового', 'нової', 'нових'], ['Д', 'новому', 'новій', 'новим'], ['З', 'новий / нового', 'нову', 'нові / нових'], ['О', 'новим', 'новою', 'новими'], ['М', 'новому', 'новій', 'нових']]) +
   '<p class="note">Soft: синій, синя, синє, сині.</p>',
   '<h3>Comparing</h3><p>-іший, -ший (цікавіший, дешевший); кращий, гірший, більший, менший, вищий, дорожчий. Superlative: най- (найкращий). Than: за + accusative or ніж.</p>' +
   '<h3>Possessives</h3><p>мій, твій, наш, ваш, їхній agree; його, її never change. свій = the subject’s own: Він любить свою роботу. мамин, батьків = Mum’s, Dad’s.</p>')),
 'pron': dict(num='8', color='#7a2a8c', title='Займенники', en='Pronouns and clauses', sub='pick the pronoun or the linking word', desc='Ukrainian pronouns: мене, мені, у нього; який; ніхто не; хтось or будь-хто; що, щоб, чи, якщо, якби.',
  cheat=C2('<h3>Personal pronouns</h3>' + tbl(['', 'я', 'ти', 'він', 'вона', 'ми', 'вони'], [['Р, З', 'мене', 'тебе', 'його', 'її', 'нас', 'їх'], ['Д', 'мені', 'тобі', 'йому', 'їй', 'нам', 'їм'], ['О', 'мною', 'тобою', 'ним', 'нею', 'нами', 'ними']]) +
   '<p class="note">After a preposition: н- (у нього, до неї, з ними).</p>',
   '<h3>Linking words</h3>' + tbl(['Word', 'Use'], [['що', 'that'], ['щоб', 'so that; want someone to (+ past)'], ['чи', 'whether'], ['якщо', 'if (real)'], ['якби', 'if (unreal)']]) +
   '<p class="note">ніхто, нічого, ніколи always with не. хтось = someone; будь-хто = anyone at all.</p>')),
 'adv': dict(num='9', color='#9a7b00', title='Складніша граматика', en='Advanced grammar', sub='B1 to B2', desc='Advanced Ukrainian: the conditional, дієприслівники, -но / -то and the passive, verbs and their cases, reported speech.',
  cheat=C2('<h3>Conditional</h3><p>Past + б / би: Якби я мав час, я б допоміг. Real conditions: якщо + future.</p><h3>Дієприслівники</h3><p>-учи, -ячи = while doing (ідучи, сидячи); -вши = having done (прочитавши, повернувшись). Same subject as the main verb.</p>',
   '<h3>-но, -то</h3><p>Роботу зроблено (accusative, no agent) = Робота зроблена (participle agrees). Ongoing: будується.</p>' +
   '<h3>Verbs and cases</h3><p>дякувати кому; сміятися з кого; хворіти на що; вибачатися перед ким; пишатися ким; згідно з чим.</p><h3>Reported speech</h3><p>Keeps the tense: Він сказав, що працює.</p>')),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = uk(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-uk.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'Щоденна суміш', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Ukrainian session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Ukrainian grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Тест на рівень', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your Ukrainian level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Ukrainian grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = uk(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='10', color='#37474f', title='Речення', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Ukrainian practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; word order is free, as it is in Ukrainian. Capital letters don’t matter, and the apostrophe can be typed as \' or ’. If your translation is right but different from ours, tap <b>My answer was right too</b>.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually a case ending, a number with its noun (два брати), the aspect, a verb of motion, a preposition (в Україні, до лікаря), свій or the vocative.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tables', 'tables', dict(num='20', color='#37474f', title='Таблиці', en='Tables', sub='conjugation and declension tables', desc='Fill in Ukrainian tables: the present, past and future, the imperative, nouns, adjectives and pronouns in the cases.',
  cheat=C2('<h3>Verbs</h3><p>I conjugation: -ю / -у, -єш / -еш, -є / -е, -ємо, -єте, -ють / -уть. II conjugation: -ю / -у, -иш, -ить, -имо, -ите, -ять / -ать. Past: -в, -ла, -ло, -ли.</p>',
   '<h3>Nouns and adjectives</h3><p>Cases in order: Називний, Родовий, Давальний, Знахідний, Орудний, Місцевий, Кличний. A cell with two forms (братові / брату) accepts either.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('Ukrainian pages ok:', len(pages), 'lines')
