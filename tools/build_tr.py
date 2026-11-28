# Builds the Turkish grammar lines (tr/<line>/data.js) from tools/tr_grammar.py, the Turkish tables data,
# and every Turkish page that uses the grammar engine, from the same template as the Russian and German sides.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_tr.py
import os, re, sys, json
sys.path.insert(0, 'tools')
import tr_morph as M
import tr_grammar as G

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'tr\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  ('<h3>Level · Уровень</h3>', '<h3>Level · Seviye</h3>'), ('<h3>Topic · Тема</h3>', '<h3>Topic · Konu</h3>'),
  ('<h3>Answer by · Как отвечать</h3>', '<h3>Answer by · Cevap</h3>'), ('<h3>Steps · Шаги</h3>', '<h3>Steps · Adımlar</h3>'),
  ('<h3>Questions per round · Вопросов в раунде</h3>', '<h3>Questions per round · Tur başına soru</h3>'),
  ('<a href="../#progress">Back it up or sync it between devices · Сохранить прогресс</a>', '<a href="../../profile/">Sign in to keep it on every device · Profil</a>'),
  (' Tap any Russian word to look it up.', ' Tap any Turkish word to look it up.'),
  ('Quick reference <a href="../grammar/">Full grammar guide →</a>', 'Özet · Quick reference <a href="../grammar/">Dilbilgisi · Full guide →</a>'),
  ('<p class="home"><a href="../">← All exercises</a> · <a href="../grammar/">Grammar guide</a></p>', '<p class="home"><a href="../">← Tüm alıştırmalar · All exercises</a> · <a href="../grammar/">Dilbilgisi · Guide</a></p>'),
  ('<h3>Translation · Перевод</h3>', '<h3>Translation · Çeviri</h3>'),
]


def tr(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def cap(s):
    return ('İ' if s[0] == 'i' else s[0].upper()) + s[1:] if s else s


def tidy(l):
    """Typographic apostrophes; capital first letter when the blank starts the sentence."""
    f = l.split('|')
    f = [x.replace("'", '’') for x in f]
    if f[1].startswith('___'):
        f[6] = ';'.join(cap(x) for x in f[6].split(';'))
        if f[7]:
            f[7] = cap(f[7])
    return '|'.join(f)


# ---------- grammar lines ----------
total = 0
for slug, head, gen in G.LINES:
    items = [tidy(l) for l in gen()]
    total += len(items)
    os.makedirs(f'tr/{slug}', exist_ok=True)
    open(f'tr/{slug}/data.js', 'w').write(head + '\n'.join(items) + '\n`\n});\n')
print('Turkish grammar items', total)


def page(slug, v):
    h = tr(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>')
    os.makedirs(f'tr/{slug}', exist_ok=True)
    open(f'tr/{slug}/index.html', 'w').write(h)


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
HARM = tbl(['Last vowel', '2-way (a/e)', '4-way (ı/i/u/ü)'], [['a, ı', 'a', 'ı'], ['o, u', 'a', 'u'], ['e, i', 'e', 'i'], ['ö, ü', 'e', 'ü']])
pages = {
 'cases': dict(num='2', color='#1f8a3b', title='Hâller', en='Cases', sub='pick the case, then the form', desc='Turkish cases: accusative, dative, locative, ablative and genitive, with vowel harmony.',
  cheat=C2('<h3>The six cases</h3>' + tbl(['Case', 'Ending', 'ev', 'okul', 'araba'], [['Yalın', '–', 'ev', 'okul', 'araba'], ['Belirtme (acc)', '-(y)ı', 'evi', 'okulu', 'arabayı'], ['Yönelme (dat)', '-(y)a', 'eve', 'okula', 'arabaya'], ['Bulunma (loc)', '-da', 'evde', 'okulda', 'arabada'], ['Ayrılma (abl)', '-dan', 'evden', 'okuldan', 'arabadan'], ['Tamlayan (gen)', '-(n)ın', 'evin', 'okulun', 'arabanın']]),
   '<h3>Vowel harmony</h3>' + HARM + '<p class="note">-da and -dan become -ta and -tan after f, s, t, k, ç, ş, h, p (parkta, sokaktan). Longer words in p, ç, k soften before a vowel: kitap → kitabı, ağaç → ağacı, çocuk → çocuğu. Names take an apostrophe: İstanbul’da.</p>')),
 'poss': dict(num='3', color='#c2185b', title='İyelik', en='Possession', sub='pick the person, then the form', desc='Turkish possessive endings, noun compounds (Ali’nin arabası, Türk kahvesi) and possessives with cases.',
  cheat=C2('<h3>Possessive endings</h3>' + tbl(['', 'ev', 'araba', 'okul'], [['benim', 'evim', 'arabam', 'okulum'], ['senin', 'evin', 'araban', 'okulun'], ['onun', 'evi', 'arabası', 'okulu'], ['bizim', 'evimiz', 'arabamız', 'okulumuz'], ['sizin', 'eviniz', 'arabanız', 'okulunuz'], ['onların', 'evleri', 'arabaları', 'okulları']]),
   '<h3>Noun compounds</h3>' + tbl(['Type', 'Example', 'Meaning'], [['owner + -(n)ın … -(s)ı', 'Ali’nin arabası', 'Ali’s car'], ['kind + -(s)ı', 'Türk kahvesi', 'Turkish coffee'], ['place word', 'masanın altında', 'under the table']]) + '<p class="note">After -ı / -sı a case ending takes n: evi → evinde, evine, evinden.</p>')),
 'verbs': dict(num='1', color='#0a68b0', title='Fiiller & Zamanlar', en='Verbs and tenses', sub='pick the tense, then the form', desc='Turkish tenses: present -iyor, past -di, future -ecek, the aorist and -miş, positive and negative.',
  cheat=C2('<h3>Tenses of gelmek</h3>' + tbl(['', '-iyor', '-di', '-ecek', '-r'], [['ben', 'geliyorum', 'geldim', 'geleceğim', 'gelirim'], ['sen', 'geliyorsun', 'geldin', 'geleceksin', 'gelirsin'], ['o', 'geliyor', 'geldi', 'gelecek', 'gelir'], ['biz', 'geliyoruz', 'geldik', 'geleceğiz', 'geliriz'], ['siz', 'geliyorsunuz', 'geldiniz', 'geleceksiniz', 'gelirsiniz'], ['onlar', 'geliyorlar', 'geldiler', 'gelecekler', 'gelirler']]),
   '<h3>Negative</h3>' + tbl(['Tense', 'Negative'], [['-iyor', 'gelmiyorum'], ['-di', 'gelmedim'], ['-ecek', 'gelmeyeceğim'], ['-r', 'gelmem, gelmezsin, gelmez, gelmeyiz, gelmezsiniz, gelmezler']]) + '<p class="note">Aorist vowel: -r after a vowel (okur); -ar/-er after most one-syllable stems (yapar, gider); -ır/-ir/-ur/-ür after longer stems and after al, bil, bul, dur, gel, gör, kal, ol, öl, san, var, ver, vur.</p>')),
 'be': dict(num='4', color='#00897b', title='Ek-fiil', en='To be, questions and not', sub='pick the person or particle, then the form', desc='Turkish “to be” endings, the question particle mi, değil, yok and -ma, and the past was/were.',
  cheat=C2('<h3>To be</h3>' + tbl(['', 'öğretmen', 'hasta', 'past'], [['ben', 'öğretmenim', 'hastayım', 'hastaydım'], ['sen', 'öğretmensin', 'hastasın', 'hastaydın'], ['o', 'öğretmen', 'hasta', 'hastaydı'], ['biz', 'öğretmeniz', 'hastayız', 'hastaydık'], ['siz', 'öğretmensiniz', 'hastasınız', 'hastaydınız'], ['onlar', 'öğretmenler', 'hastalar', 'hastaydılar']]),
   '<h3>Questions and “not”</h3>' + tbl(['', 'Use', 'Example'], [['mı, mi, mu, mü', 'yes/no question', 'Hasta mısın? Geliyor musun?'], ['değil', 'not, with nouns and adjectives', 'Hasta değilim.'], ['yok', 'there isn’t, I haven’t got', 'Vaktim yok.'], ['-ma, -me', 'not, inside a verb', 'Gelmiyorum.']]))),
 'post': dict(num='5', color='#8d5b2d', title='Edatlar', en='Postpositions', sub='pick the case, then the form', desc='Turkish postpositions: ile, için, gibi, göre, sonra, önce, kadar, and location words like altında and yanında.',
  cheat=C2(tbl(['Case before it', 'Postpositions'], [['bare (nouns), genitive (pronouns)', 'için, gibi, kadar (as … as), ile'], ['dative -(y)a', 'göre, kadar (until), doğru, karşı, rağmen, ait'], ['ablative -dan', 'sonra, önce, beri, itibaren, dolayı, başka']]),
   '<h3>Location words</h3>' + tbl(['Word', 'Meaning', 'Example'], [['alt', 'under', 'masanın altında'], ['üst', 'on, above', 'masanın üstünde'], ['iç', 'inside', 'kutunun içinde'], ['yan', 'next to', 'benim yanımda'], ['ön / arka', 'in front / behind', 'evin önünde'], ['ara', 'between', 'iki evin arasında'], ['karşı', 'opposite', 'bankanın karşısında']]))),
 'modal': dict(num='6', color='#c25e00', title='Kipler', en='Can, must, let’s, if only', sub='pick the meaning, then the form', desc='Turkish -abil (can), -ama (can’t), -malı (must), -alım (let’s) and -sa (wishes and suggestions).',
  cheat=C2('<h3>The forms of gelmek (ben)</h3>' + tbl(['Meaning', 'Form'], [['can', 'gelebilirim'], ['can’t', 'gelemem'], ['must', 'gelmeliyim'], ['let me', 'geleyim'], ['if only I came', 'keşke gelsem']]),
   '<h3>Endings</h3><p>-abil + aorist: gelebilirim, gelebilirsin. Negative -ama: gelemem, gelemezsin, gelemeyiz. -malı + to be: gelmeliyim, gelmelisin. -sa + -m, -n, –, -k, -nız, -lar: gelsem, gelsen, gelse. Let’s: -alım (gelelim, gidelim).</p>')),
 'clause': dict(num='7', color='#7a2a8c', title='Yan cümleler', en='Linking clauses', sub='B1 to B2', desc='Turkish converbs (-ince, -ken, -dikten sonra, -madan, -ip), participles (-en, -diği, -eceği), verbal nouns and causative/passive.',
  cheat=C2('<h3>When, while, after</h3>' + tbl(['Ending', 'Meaning', 'Example'], [['-(y)ınca', 'when', 'eve gelince'], ['-(ı)rken', 'while', 'yürürken'], ['-dıktan sonra', 'after', 'yedikten sonra'], ['-madan (önce)', 'without (before)', 'söylemeden'], ['-(y)ıp', 'and then', 'gidip aldım']]),
   '<h3>Who, which, that</h3>' + tbl(['Ending', 'Example', 'Meaning'], [['-(y)an', 'bekleyen adam', 'the man who is waiting'], ['-dığım', 'okuduğum kitap', 'the book I read'], ['-(y)acağım', 'izleyeceğimiz film', 'the film we will watch'], ['-ması', 'gelmeni istiyorum', 'I want you to come'], ['-dığı', 'geldiğini biliyorum', 'I know (that) you came']]))),
}
for k, v in pages.items():
    page(k, v)

# ---------- Günlük karışık and Seviye testi ----------
LINES = [slug for slug, _, _ in G.LINES]


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = tr(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-tr.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    os.makedirs(f'tr/{slug}', exist_ok=True)
    open(f'tr/{slug}/index.html', 'w').write(h)


multi('mix', 'buildMix', '#141414', 'Günlük karışık', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Turkish session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Turkish grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that have the most topics left to learn.</p></div><div><p>Your level filter applies here too. Answers count toward each line’s progress, your daily goal and your streak.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Seviye testi', 'Placement test', '16 questions, A1 to B2',
 'Find your Turkish grammar level in 16 questions.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Turkish grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>If you accept the result, your Turkish level is set to the next one up, and topics at and below your level are marked as known. Your Russian and German progress isn’t touched.</p></div></div>', True)


# ---------- Cümleler and Tablolar (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = tr(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    os.makedirs(f'tr/{slug}', exist_ok=True)
    open(f'tr/{slug}/index.html', 'w').write(h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level · Seviye</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device · Profil</a></p>'
practice('cumleler', 'sentences', dict(num='8', color='#3949ab', title='Cümleler', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Turkish practice: translate, put words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word. Turkish word order is flexible as long as the verb comes last, so other orders of the same words count too, and you can leave out ben, sen and so on. Capital letters don’t matter, and a one-letter slip in a long word counts as right. You can type c, s, g for ç, ş, ğ. If your translation is right but different from ours, tap <b>My answer was right too</b>.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually vowel harmony (evda for evde), a missing or wrong case ending, a wrong personal ending, or a softened consonant (kitapı for kitabı). Check the endings against the last vowel of the word first.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise · Alıştırma</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round · Tur başına soru</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tablolar', 'tables', dict(num='9', color='#5d7a00', title='Tablolar', en='Tables', sub='conjugation and endings', desc='Fill in Turkish tables: verb tenses, case endings, possessives and pronouns.',
  cheat=C2('<h3>Verbs</h3><p>Personal endings after -iyor, -ecek and the aorist: -um, -sun, –, -uz, -sunuz, -lar (with harmony). After the past -di: -m, -n, –, -k, -nız, -lar. The k of -ecek becomes ğ before a vowel: geleceğim.</p>',
   '<h3>Nouns</h3><p>Every ending follows the last vowel: a-type (a/e) or i-type (ı/i/u/ü). After a vowel a buffer letter comes in: y for cases (arabaya), s for -ı (arabası), n for the genitive (arabanın) and for cases after -ı (arabasında).</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table · Tablo</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps · Boşluklar</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round · Tur başına tablo</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')

# ---------- tables data ----------
PL = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar']
TB = []
VERBS_T = [('A1', 'gelmek', 'to come'), ('A1', 'gitmek', 'to go'), ('A1', 'okumak', 'to read'), ('A1', 'yapmak', 'to do, make'), ('A1', 'içmek', 'to drink'), ('A1', 'yemek', 'to eat'),
           ('A1', 'çalışmak', 'to work'), ('A1', 'görmek', 'to see'), ('A1', 'başlamak', 'to start'), ('A2', 'almak', 'to take, buy'), ('A2', 'demek', 'to say'), ('A2', 'beklemek', 'to wait'),
           ('A2', 'bilmek', 'to know'), ('A2', 'oturmak', 'to sit, live'), ('A2', 'söylemek', 'to say, tell'), ('A2', 'etmek', 'to do (in compounds)'), ('A2', 'unutmak', 'to forget'), ('A2', 'öğrenmek', 'to learn')]
for lv, v, en in VERBS_T:
    TB.append({'t': 'pres', 'lv': lv, 'key': 'pres:' + v, 'title': v, 'sub': f'{en} · şimdiki ve geçmiş zaman, present and past', 'cols': ['', '-iyor', '-di'],
               'rows': [{'h': PL[p], 'cells': [M.present(v, p), M.past(v, p)]} for p in range(6)]})
for lv, v, en in VERBS_T:
    TB.append({'t': 'fut', 'lv': 'A2', 'key': 'fut:' + v, 'title': v, 'sub': f'{en} · gelecek ve geniş zaman, future and aorist', 'cols': ['', '-ecek', '-r'],
               'rows': [{'h': PL[p], 'cells': [M.future(v, p), M.aorist(v, p)]} for p in range(6)]})
NOUNS_T = [('A1', 'ev', 'house'), ('A1', 'okul', 'school'), ('A1', 'araba', 'car'), ('A1', 'kitap', 'book'), ('A1', 'göz', 'eye'), ('A1', 'kapı', 'door'), ('A2', 'çocuk', 'child'), ('A2', 'şehir[şehr]', 'city'),
           ('A2', 'süt[süt]', 'milk'), ('A2', 'ağaç', 'tree'), ('A2', 'oda', 'room'), ('A2', 'Türkiye', 'Turkey')]
CN = [('yalın', 'nom'), ('belirtme -(y)ı', 'acc'), ('yönelme -(y)a', 'dat'), ('bulunma -da', 'loc'), ('ayrılma -dan', 'abl'), ('tamlayan -(n)ın', 'gen')]
for lv, n, en in NOUNS_T:
    w = M.Noun(n).word
    TB.append({'t': 'case', 'lv': lv, 'key': 'case:' + w, 'title': w, 'sub': f'{en} · hâller, the six cases', 'cols': ['', 'tekil · singular', 'çoğul · plural'],
               'rows': [{'h': h, 'cells': [M.case(n, c).replace("'", '’'), M.case(M.plural(n).replace("'", '') if w != 'Türkiye' else 'Türkiyeler', c)]} for h, c in CN]} if w != 'Türkiye' else
              {'t': 'case', 'lv': lv, 'key': 'case:' + w, 'title': w, 'sub': f'{en} · hâller, a name: endings after an apostrophe', 'cols': ['', 'tekil · singular'],
               'rows': [{'h': h, 'cells': [M.case(n, c).replace("'", '’')]} for h, c in CN]})
for lv, n, en in [('A1', 'ev', 'house'), ('A1', 'araba', 'car'), ('A2', 'kitap', 'book'), ('A2', 'oda', 'room'), ('A2', 'göz', 'eye'), ('A2', 'çocuk', 'child')]:
    TB.append({'t': 'poss', 'lv': lv, 'key': 'poss:' + n, 'title': n, 'sub': f'{en} · iyelik, possessive (+ in, to)', 'cols': ['', 'iyelik', '+ -da', '+ -a'],
               'rows': [{'h': PN, 'cells': [M.poss(n, p), M.poss(n, p, 'loc'), M.poss(n, p, 'dat')]} for p, PN in enumerate(['benim', 'senin', 'onun', 'bizim', 'sizin', 'onların'])]})
TB.append({'t': 'pron', 'lv': 'A1', 'key': 'pron:1', 'title': 'ben, sen, o', 'sub': 'kişi zamirleri · personal pronouns', 'cols': ['', 'ben', 'sen', 'o'],
           'rows': [{'h': h, 'cells': [M.PRON[p][i] for p in ('ben', 'sen', 'o')]} for i, (h, _) in enumerate(CN)]})
TB.append({'t': 'pron', 'lv': 'A2', 'key': 'pron:2', 'title': 'biz, siz, onlar', 'sub': 'kişi zamirleri · personal pronouns', 'cols': ['', 'biz', 'siz', 'onlar'],
           'rows': [{'h': h, 'cells': [M.PRON[p][i] for p in ('biz', 'siz', 'onlar')]} for i, (h, _) in enumerate(CN)]})
TOP = {'smart': 'Önerilen · Recommended', 'pres': 'Şimdiki ve geçmiş · Present and past', 'fut': 'Gelecek ve geniş · Future and aorist', 'case': 'Hâller · Noun cases', 'poss': 'İyelik · Possessives', 'pron': 'Zamirler · Pronouns'}
os.makedirs('tr/tablolar', exist_ok=True)
open('tr/tablolar/data.js', 'w').write('/* Tablolar: Turkish conjugation and declension tables. Generated by tools/build_tr.py with tools/tr_morph.py. */\nwindow.TABLES = ' +
  json.dumps({'TOP': TOP, 'T': TB}, ensure_ascii=False, indent=0).replace('\n', '') + ';\n')
print('Turkish pages ok; tables', len(TB))
