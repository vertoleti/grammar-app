# Builds the "Harder tasks" pages (challenge/ and de/challenge/) from the exercise page template.
# Run from the repo root:  python3 tools/build_challenge.py
import re
from rupath import deepen
src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)

ASIDE = '''    <aside class="ctrls" data-sheet>
      <section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>
      <section class="grp" data-all="All topics"><h3>Topic</h3><div class="seg list" id="topics" role="group" aria-label="Topic"></div></section>
      <section class="grp" data-fmt="{v} the answer"><h3>Answer by</h3><div class="seg segctl" id="modes" role="group" aria-label="Answer mode"><button data-m="pick">Choose</button><button data-m="type">Type</button></div></section>
      <section class="grp" data-fmt="{v} per round" data-all="Every task"><h3>Tasks per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tasks per round"></div></section>
      <p class="note">Every wrong option is a typical mistake. What you pick feeds the <a href="../analysis/">Where you need help</a> page.</p>
    </aside>'''

def page(lang):
    ru = lang == 'ru'
    v = dict(num='★', color='#b23a48', title={'ru': 'Сложные задания', 'de': 'Schwierigere Aufgaben', 'vi': 'Bài khó hơn', 'it': 'Esercizi più difficili', 'fr': 'Exercices plus difficiles', 'uk': 'Складніші завдання', 'fi': 'Vaativampia tehtäviä', 'es': 'Ejercicios más difíciles'}[lang], en='Harder tasks',
             sub='several gaps, rewriting, finding the mistake', desc='Harder ' + {'ru': 'Russian', 'de': 'German', 'vi': 'Vietnamese', 'it': 'Italian', 'fr': 'French', 'uk': 'Ukrainian', 'fi': 'Finnish', 'es': 'Spanish'}[lang] + ' grammar tasks: several rules in one sentence, rewriting sentences and finding mistakes.',
             cheat='<h2>How these tasks work</h2><div class="cols"><div><p><b>Several gaps:</b> one sentence tests two or three rules at once (a case, an ending, an aspect). Fill the gaps in order.</p><p><b>Rewrite:</b> turn a sentence into another construction: a participle, the passive, reported speech, an unreal condition.</p></div><div><p><b>Find the mistake:</b> tap the wrong word first, then correct it.</p><p>Every wrong option is a typical learner mistake with a name (wrong case, aspect, verb position …). The analysis page counts them, so it can tell you <em>what kind</em> of mistake you make most.</p></div></div>')
    h = T.format(**v)
    h = re.sub(r'    <aside class="ctrls" data-sheet>.*?</aside>', ASIDE, h, flags=re.S)
    h = h.replace('<p class="keys">Keyboard: <kbd>1</kbd>–<kbd>6</kbd> to choose, <kbd>Enter</kbd> for the next station. Tap any Russian word to look it up.</p>', '<p class="keys">Keyboard: <kbd>1</kbd>–<kbd>6</kbd> to choose, <kbd>Enter</kbd> for the next task.</p>')
    h = h.replace('<link rel="stylesheet" href="../shared/theme.css">', '<link rel="stylesheet" href="../shared/theme.css">\n<link rel="stylesheet" href="../shared/challenge.css">')
    h = h.replace('<script src="data.js"></script>\n<script src="../shared/coach.js"></script>\n<script src="../shared/ui.js"></script>\n<script src="../shared/engine.js"></script>\n<script src="../shared/lookup.js"></script>',
                  '<script src="../shared/catalog%s.js"></script>\n<script src="../shared/errors.js"></script>\n<script src="data.js"></script>\n<script src="../shared/coach.js"></script>\n<script src="../shared/ui.js"></script>\n<script src="../shared/challenge.js"></script>' % ('' if ru else '-' + lang))
    assert 'challenge.js' in h and 'id="modes"' in h
    if lang in ('vi', 'it', 'fr', 'uk', 'fi', 'es'):
        h = h.replace('<script src="../shared/progress.js"></script>\n', '<script src="../shared/progress.js"></script>\n<script>window.GR_LANG=\'%s\'</script>\n' % lang, 1)
        for a, b in [('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'), ('href="../profile/"', 'href="../../profile/"')]:
            h = h.replace(a, b)
    elif not ru:
        de_src = open('tools/build_de.py').read()
        swaps = eval(re.search(r'SWAP = (\[.*?\n\])', de_src, re.S).group(1).replace("HEAD", repr('<script>window.GR_LANG=\'de\'</script>\n<script src="../../shared/lang.js"></script>\n')))
        for a, b in swaps: h = h.replace(a, b)
        h = h.replace('"../shared/', '"../../shared/')
    if ru: h = deepen(h)
    open(lang + '/challenge/index.html', 'w').write(h)

page('ru'); page('de'); page('vi'); page('it'); page('fr'); page('uk'); page('fi'); page('es')
print('challenge pages ok')
