# Builds every Vietnamese page that uses the grammar engine (vi/<line>/index.html), the daily mix, the placement test
# and the sentences page, from the same template as the other languages. The line data in vi/<line>/data.js is
# written by hand, except vi/thanhdieu/data.js (tools/build_vi_deck.py).
# Run from the repo root after tools/build_pages.py and tools/build_vi_deck.py:  python3 tools/build_vi.py
import os, re

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'vi\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Vietnamese word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def vi(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def page(slug, v):
    h = vi(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>')
    os.makedirs(f'vi/{slug}', exist_ok=True)
    open(f'vi/{slug}/index.html', 'w').write(h)


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'thanhdieu': dict(num='1', color='#6a1b9a', title='Thanh điệu', en='Tones', sub='pick the tone, then the spelling', desc='Vietnamese tones: pick the spelling with the right tone mark for a word in a real sentence.',
  cheat=C2('<h3>The six tones</h3>' + tbl(['Tone', 'Mark', 'Sound', 'ma'], [['ngang', 'none', 'level, middle', 'ma (ghost)'], ['huyền', 'à', 'low, falling', 'mà (but)'], ['sắc', 'á', 'high, rising', 'má (mother, cheek)'], ['hỏi', 'ả', 'dips, then rises', 'mả (grave)'], ['ngã', 'ã', 'rising, with a break', 'mã (horse, code)'], ['nặng', 'ạ', 'low, short, heavy', 'mạ (rice seedling)']]),
   '<h3>Where the mark goes</h3><p>The tone mark sits on the main vowel of the syllable: on a vowel with a hat or horn (â, ê, ô, ơ, ư, ă: <b>tiếng, người</b>); otherwise before a final consonant on the last vowel (<b>toán</b>), and in an open syllable on the first of two vowels (<b>mùa, hòa</b>; newer spelling also writes hoà).</p><p class="note">In the south, hỏi and ngã sound the same, and the tones are fewer to the ear. Spelling still keeps all six.</p>')),
 'cauhoi': dict(num='2', color='#00897b', title='Câu hỏi & phủ định', en='Questions and negation', sub='pick the word', desc='Vietnamese yes/no questions (có … không, chưa, phải không), the three kinds of “not” and question words.',
  cheat=C2('<h3>Yes/no questions</h3>' + tbl(['Pattern', 'Use', 'Example'], [['(có) … không?', 'now, in general', 'Anh có khỏe không?'], ['(đã) … chưa?', 'has it happened yet?', 'Em ăn cơm chưa?'], ['…, phải không?', 'isn’t it?', 'Chị là người Huế, phải không?']]) + '<h3>“Not”</h3>' + tbl(['Word', 'Before', 'Example'], [['không', 'a verb or adjective', 'Tôi không biết.'], ['chưa', 'a verb: not yet', 'Tôi chưa ăn.'], ['không phải', 'là or a noun', 'Đây không phải là trà.']]),
   '<h3>Question words</h3>' + tbl(['Word', 'Meaning', 'Example'], [['gì', 'what', 'Bạn tên là gì?'], ['ai', 'who', 'Anh ấy là ai?'], ['đâu', 'where', 'Bạn ở đâu?'], ['nào', 'which', 'màu nào?'], ['mấy', 'how many (small)', 'mấy giờ?'], ['bao nhiêu', 'how many, how much', 'bao nhiêu tiền?'], ['bao giờ', 'when', 'Bao giờ anh đi?'], ['sao, tại sao', 'why', 'Sao em buồn?']]) + '<p class="note">Question words stay where the answer goes: Bạn ở đâu? → Tôi ở Hà Nội.</p>')),
 'loaitu': dict(num='3', color='#1f8a3b', title='Loại từ', en='Classifiers', sub='pick the classifier', desc='Vietnamese classifiers: cái, con, chiếc, quyển, tờ, quả, người, bức, căn, đôi, bài, bộ, tấm.',
  cheat=C2('<h3>Number + classifier + noun</h3><p><b>hai con mèo</b> (two cats), <b>một cái bàn</b> (a table), <b>ba quyển sách</b> (three books). Then adjective and này: <b>quyển sách mới này</b>.</p>' + tbl(['Classifier', 'For', 'Examples'], [['cái', 'most things', 'cái bàn, cái cốc'], ['con', 'animals; rivers, roads', 'con mèo, con sông'], ['chiếc', 'vehicles, one of a pair', 'chiếc xe máy'], ['quyển, cuốn', 'books', 'quyển sách'], ['tờ', 'sheets', 'tờ báo, tờ giấy']]),
   tbl(['Classifier', 'For', 'Examples'], [['người', 'people', 'ba người khách'], ['quả, trái', 'fruit, round things', 'quả cam'], ['cây', 'long thin things', 'cây bút'], ['bức', 'pictures, letters', 'bức tranh, bức thư'], ['căn, ngôi', 'houses, temples', 'căn hộ, ngôi chùa'], ['đôi', 'pairs', 'đôi giày, đôi đũa'], ['bài', 'songs, lessons', 'bài hát'], ['bộ', 'sets, films', 'bộ phim'], ['tấm', 'flat pieces', 'tấm ảnh, tấm vé']]))),
 'xungho': dict(num='4', color='#c2185b', title='Xưng hô', en='Pronouns and address', sub='pick the word for the person', desc='How to say you, I, we and he/she in Vietnamese: anh, chị, em, cô, chú, bác, ông, bà, cháu, con, chúng ta, chúng tôi.',
  cheat=C2('<h3>“You” and “I” come in pairs</h3>' + tbl(['The other person', 'You call them', 'You call yourself'], [['a bit older man', 'anh', 'em'], ['a bit older woman', 'chị', 'em'], ['younger', 'em', 'anh / chị'], ['your parents’ age (younger than them)', 'cô (f), chú (m)', 'cháu'], ['older than your parents', 'bác', 'cháu'], ['grandparents’ age', 'ông, bà', 'cháu'], ['your parents', 'bố, mẹ', 'con'], ['a teacher', 'thầy (m), cô (f)', 'em'], ['a friend your age', 'bạn', 'mình, tớ'], ['strangers, work', 'anh, chị, ông, bà', 'tôi']]),
   '<h3>We, they, he, she</h3>' + tbl(['Word', 'Meaning'], [['chúng ta', 'we, including you'], ['chúng tôi', 'we, not you'], ['chúng em', 'we (to someone older)'], ['các bạn, các em', 'you all'], ['họ', 'they'], ['anh ấy, chị ấy, cô ấy', 'he, she (family word + ấy)'], ['nó', 'it; a small child (rude for adults)']]))),
 'soluong': dict(num='5', color='#8d5b2d', title='Số lượng & chỉ định', en='Plural, quantity, this and that', sub='pick the word', desc='Vietnamese plural and quantity words (các, những, mỗi, mọi, cả, vài) and demonstratives (này, kia, đó, đây).',
  cheat=C2('<h3>Plural and “each”</h3>' + tbl(['Word', 'Meaning', 'Example'], [['các', 'all of a known group', 'các bạn, các sinh viên'], ['những', 'some, a number of', 'những người bạn'], ['mỗi', 'each', 'mỗi người, mỗi sáng'], ['mọi', 'every, all', 'mọi người, mọi thứ'], ['cả', 'the whole', 'cả ngày, cả lớp'], ['tất cả', 'all', 'tất cả các sinh viên']]),
   '<h3>This and that</h3>' + tbl(['Word', 'Meaning', 'Example'], [['này', 'this (after the noun)', 'cái này, năm nay'], ['kia', 'that over there', 'ngôi nhà kia'], ['đó, ấy', 'that (known, not here)', 'lúc đó, cái quán ấy'], ['đây', 'this, here (alone)', 'Đây là …, ở đây']]) + '<p class="note">Nouns don’t change for plural: sách = book or books.</p>')),
 'thoigian': dict(num='6', color='#0a68b0', title='Thời & thể', en='Time markers', sub='pick the marker', desc='Vietnamese time markers: đã, đang, sẽ, vừa, sắp, rồi, chưa, từng, vẫn, còn, nữa.',
  cheat=C2('<h3>Before the verb</h3>' + tbl(['Marker', 'Meaning', 'Example'], [['đã', 'past, done', 'Tôi đã ăn.'], ['đang', 'in progress', 'Tôi đang ăn.'], ['sẽ', 'future', 'Tôi sẽ ăn.'], ['vừa, mới', 'just', 'Tôi vừa ăn xong.'], ['sắp', 'about to', 'Tôi sắp ăn.'], ['chưa', 'not yet', 'Tôi chưa ăn.'], ['từng', 'ever, once', 'Tôi đã từng ăn.'], ['vẫn, còn', 'still', 'Tôi vẫn ăn.']]),
   '<h3>After the verb</h3>' + tbl(['Marker', 'Meaning', 'Example'], [['rồi', 'already', 'Tôi ăn rồi.'], ['chưa?', 'yet?', 'Bạn ăn chưa?'], ['nữa', 'more; any more', 'ăn nữa; không ăn nữa']]) + '<p class="note">The verb itself never changes. With a clear time word (hôm qua, ngày mai) the marker is often left out.</p>')),
 'dongtu': dict(num='7', color='#c25e00', title='Động từ', en='Can, must, direction, result', sub='pick the word', desc='Vietnamese modal verbs (phải, nên, có thể, được), direction words (ra, vào, lên, xuống, về) and result words (xong, thấy, hết).',
  cheat=C2('<h3>Must, should, can</h3>' + tbl(['Word', 'Meaning'], [['phải', 'must'], ['nên', 'should'], ['cần', 'need'], ['muốn', 'want'], ['có thể', 'can, may, possibly'], ['được + verb', 'allowed'], ['verb + được', 'able to'], ['không + verb + được', 'can’t, couldn’t']]),
   '<h3>Direction and result</h3>' + tbl(['Word', 'Meaning', 'Example'], [['ra / vào', 'out / in; north / south', 'đi ra, ra Hà Nội, vào Sài Gòn'], ['lên / xuống', 'up / down', 'đứng lên, ngồi xuống'], ['về', 'back home', 'về nhà, về quê'], ['sang', 'across, abroad', 'sang Mỹ'], ['xong', 'finished', 'làm xong'], ['thấy', 'saw, found', 'tìm thấy'], ['hết', 'all gone', 'ăn hết']]))),
 'sosanh': dict(num='8', color='#5d7a00', title='So sánh & mức độ', en='Comparison and degree', sub='pick the word', desc='Vietnamese comparison (hơn, bằng, nhất, như, kém) and degree words (rất, lắm, quá, hơi, khá).',
  cheat=C2('<h3>Comparing</h3>' + tbl(['Word', 'Meaning', 'Example'], [['hơn', 'more … than', 'cao hơn tôi'], ['bằng', 'as … as', 'cao bằng tôi'], ['như', 'like', 'đẹp như tranh'], ['nhất', 'the most', 'cao nhất lớp'], ['kém', 'less, worse than', 'kém anh ấy']]),
   '<h3>Very, too, a bit</h3>' + tbl(['Word', 'Position', 'Example'], [['rất', 'before', 'rất ngon'], ['lắm', 'after', 'ngon lắm'], ['quá', 'after: so! before: too', 'ngon quá! quá đắt'], ['hơi', 'before: a bit', 'hơi mệt'], ['khá', 'before: quite', 'khá hay']]) + '<p class="note">Adjectives follow the noun and need no “to be”: Phòng này rất đẹp.</p>')),
 'noicau': dict(num='9', color='#7a2a8c', title='Nối câu', en='Connectors, bị or được, particles', sub='pick the word', desc='Vietnamese connectors (vì … nên, nếu … thì, tuy … nhưng, để), bị and được, and sentence-end particles (nhé, nhỉ, ạ, đi, à, chứ).',
  cheat=C2('<h3>Connector pairs</h3>' + tbl(['First half', 'Second half', 'Meaning'], [['vì', 'nên', 'because … so'], ['nếu', 'thì', 'if … then'], ['tuy, mặc dù', 'nhưng (… vẫn)', 'although'], ['khi', '(thì)', 'when'], ['', 'để + verb', 'in order to']]) + '<h3>bị and được</h3><p><b>bị</b>: something bad happens to you (bị ốm, bị mất ví, bị mẹ mắng). <b>được</b>: something good or neutral (được thưởng, được mời, được xây năm 1920).</p>',
   '<h3>Particles at the end</h3>' + tbl(['Particle', 'Feeling', 'Example'], [['nhé', 'friendly, OK?', 'Mai gặp nhé!'], ['nhỉ', 'isn’t it?', 'Đẹp nhỉ?'], ['ạ', 'polite', 'Cháu cảm ơn ạ.'], ['đi', 'go on!', 'Ăn đi!'], ['à', 'oh, really?', 'Anh là người Úc à?'], ['chứ', 'surely', 'Bạn đến chứ?']]))),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = vi(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-vi.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    os.makedirs(f'vi/{slug}', exist_ok=True)
    open(f'vi/{slug}/index.html', 'w').write(h)


multi('mix', 'buildMix', '#141414', 'Luyện tập hằng ngày', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Vietnamese session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Vietnamese grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each of your weakest topics, across every line.</p></div><div><p>Every answer counts towards the same topic scores as the line pages, so the home page and the analysis stay up to date.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Kiểm tra trình độ', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your Vietnamese level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Vietnamese grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass in a row.</p></div><div><p>Your result sets your level on the home page, so recommended rounds start at the right place.</p></div></div>', True)


# ---------- Câu (sentences) ----------
def practice(slug, appdir, v, aside, keys):
    h = vi(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    os.makedirs(f'vi/{slug}', exist_ok=True)
    open(f'vi/{slug}/index.html', 'w').write(h)


tr_src = open('tools/build_tr.py').read()
m = re.search(r"practice\('cumleler', 'sentences', dict\(.*?\),\n  (LV \+ .*?),\n  ('Keyboard: .*?')\)", tr_src, re.S)
LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
aside = eval(m.group(1), {'LV': LV, 'NOTE': '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'})
practice('cau', 'sentences', dict(num='10', color='#3949ab', title='Câu', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Vietnamese practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions. Vietnamese word order is grammar, so the order has to match. A wrong tone mark counts as a small slip and is shown in the comparison; get the tones right for full marks.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually a classifier, a time marker, the wrong “not”, a question word, bị / được, or the second half of a connector pair.</p>')),
  aside, eval(m.group(2)))
print('Vietnamese pages ok:', len(pages), 'lines')
