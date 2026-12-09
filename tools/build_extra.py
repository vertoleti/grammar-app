# Builds the pages that don't use the grammar engine: weekly review, der/die/das, reading, phrasebook, exam.
# Run from the repo root:  python3 tools/build_extra.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

def shell(path, lang, title, en, num, color, body, scripts, sub='', score=True):
    if lang == 'ru' and not path.startswith('ru/'): path = 'ru/' + path   # Russian lives in ru/ like the others
    depth = path.count('/')           # 'review/index.html' -> 1, 'de/review/index.html' -> 2
    R = '../' * depth
    de = lang == 'de'
    head_lang = f"<script>window.GR_LANG='{lang}'</script>\n" if lang != 'ru' else ''
    home = '← All exercises'
    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{en}</title>
<meta name="description" content="{en}">
<meta name="theme-color" content="#f6f6f4">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="{R}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="{R}icons/favicon-32.png">
<link rel="apple-touch-icon" href="{R}icons/apple-touch-icon.png">
<script src="{R}shared/progress.js"></script>
{head_lang}<script src="{R}shared/lang.js"></script>
<script src="{R}shared/config.js"></script>
<script src="{R}shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{R}shared/engine.css">
<link rel="stylesheet" href="{R}shared/ui.css">
<style>:root{{--red:{color}}}</style>
<link rel="stylesheet" href="{R}shared/theme.css">
<link rel="stylesheet" href="{R}shared/extra.css">
</head>
<body>
<header class="top band">
  <div class="wrap">
    <div class="head">
      <div class="brand"><a class="m" href="../" aria-label="All exercises">{num}</a><div><p class="home"><a href="../">{home}</a> · <a href="../grammar/">Grammar guide</a></p><h1>{en}</h1><p class="sub">{sub}</p></div></div>
      {'<div class="score" id="score"></div>' if score else ''}
    </div>
    {'<div class="track" id="track" aria-hidden="true"></div>' if score else ''}
  </div>
</header>
<main class="band">
  <div class="wrap">
{body}
  </div>
</main>
{scripts.replace('{R}', R)}
<script>try{{if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('{R}sw.js',{{scope:'{R}'}}).catch(()=>{{}}))}}catch(e){{}}</script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write(topnav(page, path))
    return path

built = []

# ---------- where you need help (analysis) ----------
ANALYSIS = '''<section class="mstrip" id="mstat"></section>
<section class="xcard"><h2>Mistake notebook <small>your latest wrong answers, corrected</small></h2><div id="notebook"></div></section>
<section class="xcard"><h2>Weak spots <small>where mistakes cluster, last 30 days</small></h2><div id="spots"></div></section>
<section class="xcard"><h2>Focus on these <small>weakest topics first</small></h2><div id="focus" class="focusgrid"></div></section>
<section class="xcard"><h2>Diagnosis</h2><div id="summary"></div></section>
<details class="xcard xfold"><summary><h2>Mix-ups <small>what you chose against what was needed</small></h2></summary><div id="patterns"></div></details>
<details class="xcard xfold"><summary><h2>By area</h2></summary><div id="areas"></div></details>
<details class="xcard xfold"><summary><h2>Strong</h2></summary><div id="strong"></div></details>
<details class="xcard xfold"><summary><h2>Not tested enough</h2></summary><div id="gaps"></div></details>
<details class="xcard xfold"><summary><h2>Over time</h2></summary><div id="trend"></div></details>
<details class="xcard xfold"><summary><h2>Words</h2></summary><div id="words"></div></details>
<section class="xcard"><h2>Plan for this week</h2><div id="plan"></div><p class="abtns"><button class="btn" id="copy" type="button">Copy as text</button></p><p class="note">The text version lists your weak topics, mix-ups and examples. Paste it into a message to a teacher, or to Claude for a deeper look.</p><textarea id="copytext" hidden readonly rows="8" style="width:100%"></textarea></section>'''
for lang, cat in (('ru', 'catalog'), ('de', 'catalog-de'), ('tr', 'catalog-tr'), ('vi', 'catalog-vi'), ('it', 'catalog-it'), ('fr', 'catalog-fr'), ('uk', 'catalog-uk'), ('fi', 'catalog-fi'), ('es', 'catalog-es'), ('he', 'catalog-he'), ('ar', 'catalog-ar')):
    path = (lang + '/') + 'analysis/index.html'
    built.append(shell(path, lang, 'Анализ', 'Mistakes', '!', '#b23a48', ANALYSIS,
      '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/%s.js"></script>\n<script src="{R}shared/guide-map.js"></script>\n<script src="{R}shared/errors.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/analysis.js"></script>' % cat,
      sub='what goes wrong, and how to fix it', score=False))

# ---------- weekly review ----------
REVIEW = '''<section class="xcard"><h2>This week <small>Monday to Sunday</small></h2><div id="week"></div></section>
<section class="xcard"><h2>What changed <small>since last week</small></h2><div id="changed"></div></section>
<section class="xcard"><h2>Due now</h2><div id="due"></div></section>
<section class="xcard"><h2>Plan for the coming week</h2><div id="plan"></div></section>'''
built.append(shell('review/index.html', 'ru', 'Неделя', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('de/review/index.html', 'de', 'Wochenrückblick', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-de.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))

# ---------- der / die / das ----------
GENUS = '''<div class="seg segctl" id="lvls" role="group" aria-label="Level" style="margin-bottom:14px"></div>
<section class="card" id="card" aria-live="polite"></section>
<p class="note" style="margin-top:12px">Keyboard: <kbd>1</kbd> der, <kbd>2</kbd> die, <kbd>3</kbd> das, <kbd>Enter</kbd> next. Wrong nouns come back sooner; a noun counts as known after three right answers in a row.</p>
<details class="refbox" style="margin-top:16px"><summary>Endings that tell you the gender <a href="../grammar/#gender">Grammar guide →</a></summary><div class="refin">
<div class="tw"><table><thead><tr><th>Article</th><th>Endings and groups</th></tr></thead><tbody>
<tr><td>der</td><td>-ling, -ismus, -or, -ig, -ich, -ant, -ent, -ist; days, months, seasons, weather; most nouns from verbs without an ending (der Lauf)</td></tr>
<tr><td>die</td><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, -ur, -ei, -in (women); most nouns in -e</td></tr>
<tr><td>das</td><td>-chen, -lein (always), -ment, -um, -ma; infinitives used as nouns (das Essen); many nouns with Ge-</td></tr>
</tbody></table></div></div></details>'''
built.append(shell('de/genus/index.html', 'de', 'der · die · das', 'Noun genders', 'Ⓐ', '#1f8a3b', GENUS,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="data.js"></script>\n<script src="app.js"></script>', sub='575 common nouns'))

if __name__ == '__main__':
    for p in built: print('built', p)

# ---------- reading ----------
READ_JS = '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/speech.js"></script>\n<script src="texts.js"></script>\n<script src="series.js"></script>\n<script src="{R}shared/reading.js"></script>\n<script src="{R}shared/lookup.js"></script>'
import os as _os
def rjs(base):
    return READ_JS.replace('<script src="series.js"></script>', '<script src="series.js"></script>\n<script src="course.js"></script>') if _os.path.exists(base + 'reading/course.js') else READ_JS
built.append(shell('reading/index.html', 'ru', 'Чтение', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('ru/'), sub='graded texts and your own', score=False))
built.append(shell('de/reading/index.html', 'de', 'Lesen', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('de/'), sub='graded texts and your own', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- phrasebooks ----------
PB_JS = '<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/speech.js"></script>\n<script src="data.js"></script>\n<script src="{R}shared/phrases.js"></script>\n<script src="{R}shared/lookup.js"></script>'
built.append(shell('phrases/index.html', 'ru', 'Разговорник', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('de/phrases/index.html', 'de', 'Redemittel', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- exam ----------
import re as _re
def exam_js(lang):
    place = open((lang + '/') + 'placement/index.html', encoding='utf-8').read()
    data = ''.join(m + '\n' for m in _re.findall(r'<script src="\.\./[a-z]+/data\.js"></script><script>ALL\.push\(EXERCISE\)</script>', place))
    lines = '<script src="{R}shared/lines.js"></script>\n'
    return ('<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/speech.js"></script>\n' + lines + '<script>window.ALL=[]</script>\n' + data +
            '<script src="../reading/texts.js"></script>\n<script src="../reading/series.js"></script>\n' + ('<script src="../reading/course.js"></script>\n' if _os.path.exists((lang + '/') + 'reading/course.js') else '') + '<script src="../phrases/data.js"></script>\n<script src="{R}shared/lookup.js"></script>\n<script src="{R}shared/exam.js"></script>')
built.append(shell('exam/index.html', 'ru', 'Экзамен', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('ru'), sub='timed, in the style of ТРКИ', score=False))
built.append(shell('de/exam/index.html', 'de', 'Prüfung', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('de'), sub='timed, in the style of the Goethe-Zertifikat', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- dictionary ----------
DICT_JS = '<script src="{R}shared/speech.js"></script>\n<script src="{R}shared/lookup.js"></script>\n<script src="{R}shared/dictionary.js"></script>'
built.append(shell('dictionary/index.html', 'ru', 'Словарь', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('de/dictionary/index.html', 'de', 'Wörterbuch', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- words in context ----------
CZ_JS = '<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/speech.js"></script>\n<script src="{R}shared/cloze.js"></script>'
built.append(shell('cloze/index.html', 'ru', 'Слова в контексте', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('de/cloze/index.html', 'de', 'Wörter im Kontext', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- writing ----------
WR_JS = '<script src="{R}shared/coach.js"></script>\n<script src="tasks.js"></script>\n<script src="{R}shared/writing.js"></script>\n<script src="{R}shared/lookup.js"></script>'
built.append(shell('writing/index.html', 'ru', 'Письмо', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A2 to C1', score=False))
built.append(shell('de/writing/index.html', 'de', 'Schreiben', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-2:]: print('built', p)

# ---------- Turkish ----------
built.append(shell('tr/review/index.html', 'tr', 'Haftalık özet', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-tr.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
UYUM = '''<div class="seg segctl" id="lvls" role="group" aria-label="Level" style="margin-bottom:10px"></div>
<div class="seg segctl kinds" id="kinds" role="group" aria-label="Ending" style="margin-bottom:14px"></div>
<section class="card" id="card" aria-live="polite"></section>
<p class="note" style="margin-top:12px">Keyboard: <kbd>1</kbd>–<kbd>4</kbd> to choose, <kbd>Enter</kbd> next. Tap the answer again to go on. Wrong ones come back sooner; one counts as known after three right answers in a row.</p>
<details class="refbox" style="margin-top:16px"><summary>Vowel harmony in one table <a href="../grammar/#harmony">Grammar guide →</a></summary><div class="refin">
<div class="tw"><table><thead><tr><th>Last vowel</th><th>a-type (-lar, -da, -dan, -a)</th><th>i-type (-ı, -ın, -ım, mı)</th></tr></thead><tbody>
<tr><td>a, ı</td><td>a</td><td>ı</td></tr><tr><td>o, u</td><td>a</td><td>u</td></tr><tr><td>e, i</td><td>e</td><td>i</td></tr><tr><td>ö, ü</td><td>e</td><td>ü</td></tr>
</tbody></table></div><p class="note">-da, -dan become -ta, -tan after f, s, t, k, ç, ş, h, p. After a vowel: y before -a and -ı (arabaya, arabayı), n before -ın (arabanın).</p></div></details>'''
built.append(shell('tr/uyum/index.html', 'tr', 'Ek uyumu', 'Vowel harmony drill', 'ü', '#1f8a3b', UYUM,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="data.js"></script>\n<script src="app.js"></script>', sub='pick the right ending'))
built.append(shell('tr/reading/index.html', 'tr', 'Okuma', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('tr/'), sub='graded texts and your own', score=False))
built.append(shell('tr/phrases/index.html', 'tr', 'Konuşma kalıpları', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('tr/exam/index.html', 'tr', 'Deneme sınavı', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('tr'), sub='timed, in the style of the TYS', score=False))
built.append(shell('tr/dictionary/index.html', 'tr', 'Sözlük', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('tr/cloze/index.html', 'tr', 'Bağlamda kelimeler', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('tr/writing/index.html', 'tr', 'Yazma', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A2 to B2', score=False))
if __name__ == '__main__':
    for p in built[-8:]: print('built', p)

# ---------- Vietnamese ----------
built.append(shell('vi/review/index.html', 'vi', 'Tổng kết tuần', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-vi.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('vi/reading/index.html', 'vi', 'Đọc', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('vi/'), sub='graded texts and your own', score=False))
built.append(shell('vi/phrases/index.html', 'vi', 'Mẫu câu giao tiếp', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('vi/exam/index.html', 'vi', 'Thi thử', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('vi'), sub='timed, in the style of the Vietnamese proficiency test', score=False))
built.append(shell('vi/dictionary/index.html', 'vi', 'Từ điển', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('vi/cloze/index.html', 'vi', 'Từ trong ngữ cảnh', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('vi/writing/index.html', 'vi', 'Viết', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and short essays, A1 to B2', score=False))
if __name__ == '__main__':
    for p in built[-7:]: print('built', p)

# ---------- Italian ----------
built.append(shell('it/review/index.html', 'it', 'Riepilogo', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-it.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('it/reading/index.html', 'it', 'Lettura', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('it/'), sub='graded texts and your own', score=False))
built.append(shell('it/phrases/index.html', 'it', 'Frasario', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('it/exam/index.html', 'it', 'Esame', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('it'), sub='timed, in the style of the CELI exams', score=False))
built.append(shell('it/dictionary/index.html', 'it', 'Dizionario', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('it/cloze/index.html', 'it', 'Parole nel contesto', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('it/writing/index.html', 'it', 'Scrittura', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and short essays, A1 to B2', score=False))
if __name__ == '__main__':
    for p in built[-7:]: print('built', p)

# ---------- French ----------
GENRE = '''<div class="seg segctl" id="lvls" role="group" aria-label="Level" style="margin-bottom:14px"></div>
<section class="card" id="card" aria-live="polite"></section>
<p class="note" style="margin-top:12px">Keyboard: <kbd>1</kbd> le, <kbd>2</kbd> la, <kbd>Enter</kbd> next. Nouns starting with a vowel show un or une, because l’ hides the gender. Wrong nouns come back sooner; a noun counts as known after three right answers in a row.</p>
<details class="refbox" style="margin-top:16px"><summary>Endings that tell you the gender <a href="../grammar/#gender">Grammar guide →</a></summary><div class="refin">
<div class="tw"><table><thead><tr><th>Gender</th><th>Endings and groups</th></tr></thead><tbody>
<tr><td>le</td><td>-age (but la plage, la page, l’image), -ment, -eau (but l’eau, la peau), -isme, -et, -ier, -oir; days, months, seasons, languages, trees, metals</td></tr>
<tr><td>la</td><td>-tion, -sion, -té (but l’été, le côté), -ure, -ance, -ence (but le silence), -ette, -elle, -esse, -ière, -euse, -ie (but le génie)</td></tr>
</tbody></table></div></div></details>'''
built.append(shell('fr/review/index.html', 'fr', 'Bilan de la semaine', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-fr.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('fr/genre/index.html', 'fr', 'le · la', 'Noun genders', 'Ⓐ', '#1f8a3b', GENRE,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="data.js"></script>\n<script src="app.js"></script>', sub='common nouns, le or la'))
built.append(shell('fr/reading/index.html', 'fr', 'Lecture', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('fr/'), sub='graded texts and your own', score=False))
built.append(shell('fr/phrases/index.html', 'fr', 'Situations', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('fr/exam/index.html', 'fr', 'Examen', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('fr'), sub='timed, in the style of the DELF and DALF', score=False))
built.append(shell('fr/dictionary/index.html', 'fr', 'Dictionnaire', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('fr/cloze/index.html', 'fr', 'Mots en contexte', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('fr/writing/index.html', 'fr', 'Écriture', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-8:]: print('built', p)

# ---------- Ukrainian ----------
built.append(shell('uk/review/index.html', 'uk', 'Тиждень', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-uk.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('uk/reading/index.html', 'uk', 'Читання', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('uk/'), sub='graded texts and your own', score=False))
built.append(shell('uk/phrases/index.html', 'uk', 'Розмовник', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('uk/exam/index.html', 'uk', 'Іспит', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('uk'), sub='timed, by CEFR level', score=False))
built.append(shell('uk/dictionary/index.html', 'uk', 'Словник', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('uk/cloze/index.html', 'uk', 'Слова в контексті', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('uk/writing/index.html', 'uk', 'Письмо', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-7:]: print('built', p)

# ---------- Finnish ----------
built.append(shell('fi/review/index.html', 'fi', 'Viikko', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-fi.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('fi/reading/index.html', 'fi', 'Lukeminen', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('fi/'), sub='graded texts and your own', score=False))
built.append(shell('fi/phrases/index.html', 'fi', 'Fraasit', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('fi/exam/index.html', 'fi', 'Koe', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('fi'), sub='timed, by CEFR level', score=False))
built.append(shell('fi/dictionary/index.html', 'fi', 'Sanakirja', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('fi/cloze/index.html', 'fi', 'Sanat yhteydessä', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('fi/writing/index.html', 'fi', 'Kirjoittaminen', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-7:]: print('built', p)

# ---------- Hebrew ----------
built.append(shell('he/review/index.html', 'he', 'סיכום שבועי', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-he.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('he/reading/index.html', 'he', 'קריאה', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('he/'), sub='graded texts and your own', score=False))
built.append(shell('he/phrases/index.html', 'he', 'שיחון', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('he/exam/index.html', 'he', 'מבחן', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('he'), sub='timed, by CEFR level', score=False))
built.append(shell('he/dictionary/index.html', 'he', 'מילון', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('he/writing/index.html', 'he', 'כתיבה', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to B1', score=False))
if __name__ == '__main__':
    for p in built[-6:]: print('built', p)

# ---------- Arabic ----------
built.append(shell('ar/review/index.html', 'ar', 'المراجعة الأسبوعية', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-ar.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('ar/reading/index.html', 'ar', 'القراءة', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('ar/'), sub='graded texts and your own', score=False))
built.append(shell('ar/phrases/index.html', 'ar', 'كتاب العبارات', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('ar/exam/index.html', 'ar', 'امتحان', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('ar'), sub='timed, by CEFR level', score=False))
built.append(shell('ar/dictionary/index.html', 'ar', 'القاموس', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('ar/writing/index.html', 'ar', 'الكتابة', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-6:]: print('built', p)

# ---------- Spanish ----------
GENERO = '''<div class="seg segctl" id="lvls" role="group" aria-label="Level" style="margin-bottom:14px"></div>
<section class="card" id="card" aria-live="polite"></section>
<p class="note" style="margin-top:12px">Keyboard: <kbd>1</kbd> el, <kbd>2</kbd> la, <kbd>Enter</kbd> next. Feminine nouns that take el (el agua, el aula) are left out. Wrong nouns come back sooner; a noun counts as known after three right answers in a row.</p>
<details class="refbox" style="margin-top:16px"><summary>Endings that tell you the gender <a href="../grammar/#gender">Grammar guide →</a></summary><div class="refin">
<div class="tw"><table><thead><tr><th>Gender</th><th>Endings and groups</th></tr></thead><tbody>
<tr><td>el</td><td>-o (but la mano, la foto, la moto, la radio), -or (but la flor), -aje, -án, -ambre; -ma from Greek (el problema, el tema, el idioma); el día, el mapa, el sofá; days, months, rivers, seas, colours</td></tr>
<tr><td>la</td><td>-a (but el día, el mapa), -ción, -sión, -dad, -tad, -tud, -umbre, -ie, -sis (but el análisis)</td></tr>
</tbody></table></div></div></details>'''
built.append(shell('es/review/index.html', 'es', 'Repaso semanal', 'Weekly review', '↻', '#141414', REVIEW,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/catalog-es.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="{R}shared/review.js"></script>', score=False))
built.append(shell('es/genre/index.html', 'es', 'el · la', 'Noun genders', 'Ⓐ', '#1f8a3b', GENERO,
  '<script src="{R}shared/levels.js"></script>\n<script src="{R}shared/coach.js"></script>\n<script src="data.js"></script>\n<script src="app.js"></script>', sub='common nouns, el or la'))
built.append(shell('es/reading/index.html', 'es', 'Lectura', 'Reading', '¶', '#00796b', '<div id="main"></div>', rjs('es/'), sub='graded texts and your own', score=False))
built.append(shell('es/phrases/index.html', 'es', 'Situaciones', 'Phrasebook', '“', '#5c6bc0', '<div id="main"></div>', PB_JS, sub='situations: phrases, dialogues, drills', score=False))
built.append(shell('es/exam/index.html', 'es', 'Examen', 'Mock exam', '✓', '#37474f', '<div id="main"></div>', exam_js('es'), sub='timed, in the style of the DELE', score=False))
built.append(shell('es/dictionary/index.html', 'es', 'Diccionario', 'Dictionary', 'Aa', '#7b5ea7', '<div id="main"></div>', DICT_JS, sub='every word in the app, with your progress', score=False))
built.append(shell('es/cloze/index.html', 'es', 'Palabras en contexto', 'Words in context', '_', '#b04a8a', '<div id="main"></div>', CZ_JS, sub='choose the word that fits the sentence', score=False))
built.append(shell('es/writing/index.html', 'es', 'Escritura', 'Writing', '✎', '#8d6e63', '<div id="main"></div>', WR_JS, sub='messages, emails and essays, A1 to C1', score=False))
if __name__ == '__main__':
    for p in built[-8:]: print('built', p)
