# Builds every Spanish page that uses the grammar engine (es/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_fr.py.
# The line data in es/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_es.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'es\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Spanish word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def es(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'es/{slug}', exist_ok=True)
    open(f'es/{slug}/index.html', 'w').write(topnav(h, f'es/{slug}/index.html'))


def page(slug, v):
    write(slug, es(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'verbs': dict(num='1', color='#2f5fc4', title='Verbos y tiempos', en='Verbs and tenses', sub='pick the pattern, then the form', desc='Spanish verbs: the present tense (regular, stem-changing, irregular), reflexive verbs, the pretérito perfecto, the future and the imperative.',
  cheat=C2('<h3>Present</h3><p>-ar: -o, -as, -a, -amos, -áis, -an. -er: -o, -es, -e, -emos, -éis, -en. -ir: like -er but -imos, -ís. Stem changes (quiero, puedo, pido) in every form but nosotros and vosotros.</p>',
   '<h3>Perfecto, future, imperative</h3><p>he, has, ha, hemos, habéis, han + -ado / -ido (hecho, dicho, visto). Future: infinitive + -é, -ás, -á (tendré, haré). Imperative tú: habla, ven, haz; negative: no hables.</p>')),
 'ser': dict(num='2', color='#2f5fc4', title='Ser, estar y hay', en='Ser, estar and hay', sub='pick the verb, then the form', desc='The two Spanish verbs for to be: ser for what something is, estar for where and how it is, hay for what exists, adjectives that change meaning, and estar + gerund.',
  cheat=C2('<h3>ser or estar</h3><p>ser: who, what, job, origin, character, the time, where an event is. estar: where a known thing is, how someone feels, a state (está cerrado). hay: there is (hay un bar).</p>',
   '<h3>estar + gerund</h3><p>-ando, -iendo: estoy hablando, están comiendo; leyendo, durmiendo, pidiendo. For something happening now.</p>')),
 'past': dict(num='3', color='#2f5fc4', title='El pasado', en='Past tenses', sub='pick the tense, then the form', desc='Spanish past tenses: the indefinido (regular and irregular), the imperfecto, choosing between them, the perfecto or the indefinido, and the pluscuamperfecto.',
  cheat=C2('<h3>Forms</h3><p>Indefinido: hablé, habló; comí, comió; fui, tuve, hice, dije. Imperfecto: hablaba, comía; era, iba, veía. Pluscuamperfecto: había hablado.</p>',
   '<h3>Which one?</h3><p>Habits, descriptions, background: imperfecto. Single events, interruptions: indefinido. hoy, este año, alguna vez: perfecto (in Spain); ayer, en 2010: indefinido.</p>')),
 'articles': dict(num='4', color='#1f8a3b', title='Artículos y sustantivos', en='Articles and nouns', sub='pick the pattern, then the form', desc='Spanish articles and nouns: el, un or no article, gender (el problema, la mano, el agua), al and del, plurals, demonstratives and lo.',
  cheat=C2('<h3>Articles</h3><p>el, la, los, las for known things and things in general (me gusta el café); un, una for one of many and after hay; no article for a job after ser and for amounts.</p>',
   '<h3>Gender and plural</h3><p>-o masculine, -a feminine, but el día, el problema, la mano, la foto. el agua (feminine). Plural: -s after a vowel, -es after a consonant, -z → -ces.</p>')),
 'prep': dict(num='5', color='#1f8a3b', title='Preposiciones', en='Prepositions', sub='pick the preposition', desc='Spanish prepositions: en, a and de for places and transport, the personal a, por or para, verbs with a fixed preposition, and mí, ti, conmigo.',
  cheat=C2('<h3>Places and people</h3><p>en Madrid, voy a Madrid, soy de Madrid; en tren, a pie. The personal a: veo a mi madre (not veo la tele).</p>',
   '<h3>por or para</h3><p>para: purpose, recipient, destination, deadline. por: cause, through, price, means, part of the day.</p>')),
 'time': dict(num='6', color='#1f8a3b', title='Expresiones de tiempo', en='Time expressions', sub='pick the expression', desc='Spanish time expressions: hace, desde, desde hace, durante, llevar + gerund; days, months, dates and the clock; dentro de, hasta, a partir de.',
  cheat=C2('<h3>How long</h3><p>hace tres años (ago); desde 2019 (since); desde hace dos años = llevo dos años + gerund (for, still going); durante (for, finished).</p>',
   '<h3>When</h3><p>el lunes, los lunes, en mayo, en 2010, el 5 de mayo, a las tres, por la mañana; dentro de diez minutos (in), hasta (until), a partir de (from … on).</p>')),
 'adj': dict(num='7', color='#c2185b', title='Adjetivos', en='Adjectives', sub='pick the form', desc='Spanish adjectives: agreement, short forms (buen, gran, primer), comparison, superlatives and -ísimo, and possessives (mi, mío, el mío).',
  cheat=C2('<h3>Agreement and short forms</h3><p>rojo, roja, rojos, rojas; grande, grandes; azul, azules. Before a masculine noun: buen, mal, primer, algún, ningún; gran before any singular noun.</p>',
   '<h3>Comparison</h3><p>más / menos … que, tan … como, tanto … como; mejor, peor, mayor, menor. el más alto de; -ísimo.</p>')),
 'pron': dict(num='8', color='#c25e00', title='Pronombres', en='Pronouns', sub='pick the pronoun', desc='Spanish pronouns: lo or le, gustar and similar verbs, two pronouns (se lo), where pronouns go, and the relative pronouns que, quien, donde, lo que and cuyo.',
  cheat=C2('<h3>Object pronouns</h3><p>Direct: me, te, lo / la, nos, os, los / las. Indirect: me, te, le, nos, os, les. le + lo → se lo. me gusta (one thing), me gustan (several).</p>',
   '<h3>Position and relatives</h3><p>Before the verb (lo veo); attached to an infinitive, gerund or positive imperative (verlo, dímelo). que, quien, donde, lo que, cuyo.</p>')),
 'conn': dict(num='9', color='#c25e00', title='Negación, preguntas y conectores', en='Negation, questions and connectors', sub='pick the word', desc='Spanish negatives (no … nada, nunca, tampoco), question words (qué or cuál), linking words (pero or sino, porque or como) and aunque.',
  cheat=C2('<h3>Negatives and questions</h3><p>no quiero nada, no viene nadie, nunca voy. también / tampoco. qué + verb or noun; cuál before ser + noun and to choose.</p>',
   '<h3>Linking words</h3><p>pero (but), sino (but rather, after a negative), porque (because), como (as, at the start), así que (so). aunque + indicative (although) or subjunctive (even if).</p>')),
 'subj': dict(num='10', color='#7a2a8c', title='Subjuntivo', en='Subjunctive', sub='pick the mood, then the form', desc='The Spanish present subjunctive: its forms, and its uses after wishes, feelings, doubt, cuando, para que and antes de que, and in relative clauses.',
  cheat=C2('<h3>Forms</h3><p>-ar → -e (hable), -er / -ir → -a (coma, viva); from the yo form: tenga, haga, conozca. Irregular: sea, vaya, esté, haya, sepa, dé.</p>',
   '<h3>When</h3><p>quiero que vengas, ojalá, me alegra que, no creo que, dudo que, para que, antes de que, cuando + future, busco un piso que tenga.</p>')),
 'cond': dict(num='11', color='#7a2a8c', title='Condicional y si', en='Conditional and si-clauses', sub='pick the form', desc='The Spanish conditional, polite requests and advice, si-clauses (real, unreal and past) and the imperfect subjunctive.',
  cheat=C2('<h3>Conditional</h3><p>Infinitive or future stem + -ía, -ías, -ía: hablaría, tendría, haría. Polite: ¿podrías …?, me gustaría, deberías.</p>',
   '<h3>si-clauses</h3><p>si + present → future; si + tuviera → conditional; si + hubiera sabido → habría venido. Never the future or conditional after si.</p>')),
 'adv': dict(num='12', color='#7a2a8c', title='Avanzado', en='Advanced grammar', sub='B2 to C1', desc='Advanced Spanish: the passive and se, reported speech, verb phrases (acabar de, volver a, seguir + gerund), the future of probability and verbs of change.',
  cheat=C2('<h3>Passive and reported speech</h3><p>fue construido; se venden pisos; se vive bien. Dijo que estaba / vendría / había ido; me pidió que fuera.</p>',
   '<h3>Phrases and change</h3><p>acabar de, volver a, dejar de, seguir + gerund; estará en casa (probably). ponerse nervioso, volverse loco, hacerse médico, quedarse sordo.</p>')),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = es(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-es.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'Mezcla del día', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Spanish session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Spanish grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Prueba de nivel', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your Spanish level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Spanish grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = es(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='13', color='#37474f', title='Frases', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Spanish practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; common alternatives are accepted (tú or usted, with or without the subject pronoun). Capital letters don’t matter, ¿ and ¡ can be left out, and a missing accent counts as a small slip that is shown in the comparison. If your translation is right but different from ours, tap <b>My answer was right too</b>.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually ser or estar, an article, a preposition (por or para, the personal a), agreement, the indefinido or imperfecto, a pronoun (le or lo, se lo), or the mood after que.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tables', 'tables', dict(num='20', color='#37474f', title='Tablas', en='Tables', sub='conjugation and pronoun tables', desc='Fill in Spanish conjugation tables: the present, the indefinido and imperfecto, the perfecto, the future and conditional, the subjunctive and the imperative, plus articles, possessives and pronouns.',
  cheat=C2('<h3>Verbs</h3><p>Present: hablo, hablas, habla, hablamos, habláis, hablan. Indefinido: hablé, hablaste, habló. Imperfecto: hablaba, comía. Future and conditional share one stem (tendr-, har-, dir-). Subjunctive: hable, coma, tenga.</p>',
   '<h3>Accents and pronouns</h3><p>Accents count: habló (he spoke) is not hablo (I speak). Object pronouns: me, te, lo / la, nos, os, los / las (direct); le, les (indirect).</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('Spanish pages ok:', len(pages), 'lines')
