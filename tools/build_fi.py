# Builds every Finnish page that uses the grammar engine (fi/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_uk.py.
# The line data in fi/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_fi.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'fi\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Finnish word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def fi(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'fi/{slug}', exist_ok=True)
    open(f'fi/{slug}/index.html', 'w').write(topnav(h, f'fi/{slug}/index.html'))


def page(slug, v):
    write(slug, fi(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'verbs': dict(num='1', color='#2f5fc4', title='Verbit', en='Verbs and tenses', sub='pick the verb type, then the form', desc='Finnish verbs: the six verb types in the present, the negative, the past, perfect and pluperfect, and the imperative.',
  cheat=C2('<h3>Verb types</h3><p>1 puhua → puhun; 2 syödä → syön; 3 tulla → tulen; 4 haluta → haluan; 5 tarvita → tarvitsen; 6 vanheta → vanhenen. Endings: -n, -t, long vowel, -mme, -tte, -vat.</p>',
   '<h3>Negative and past</h3><p>en, et, ei, emme, ette, eivät + stem: en puhu. Past -i-: puhuin, söin. Perfect: olen puhunut, olemme puhuneet.</p>')),
 'cases': dict(num='2', color='#1f8a3b', title='Sijamuodot', en='Cases', sub='pick the case, then the form', desc='The grammatical cases of Finnish: genitive, partitive, essive and translative, and the personal pronouns.',
  cheat=C2('<h3>Genitive and partitive</h3><p>-n: talon, kadun. Partitive: -a / -ä (taloa), -ta (maata, avainta), -tta (huonetta). Partitive after numbers, amounts and negatives.</p>',
   '<h3>Essive and translative</h3><p>-na / -nä = as, on a day (lapsena, maanantaina); -ksi = becoming (lääkäriksi).</p>')),
 'local': dict(num='3', color='#00796b', title='Paikallissijat', en='Place cases', sub='in, out of, into; on, off, onto', desc='Finnish place cases: -ssa, -sta, -Vn; -lla, -lta, -lle; minulla on; and verbs that take a place case (pidän kahvista, soitan äidille).',
  cheat=C2('<h3>Inner cases</h3><p>missä? -ssa (talossa); mistä? -sta (talosta); mihin? -Vn, -hVn, -seen (taloon, maahan, huoneeseen). The illative keeps the strong grade.</p>',
   '<h3>Outer cases</h3><p>-lla (pöydällä), -lta (pöydältä), -lle (pöydälle); people and having: minulla on, äidiltä, äidille.</p>')),
 'obj': dict(num='4', color='#8d5b2d', title='Objekti', en='The object', sub='partitive, -n or no ending', desc='The case of the Finnish object: a whole result (ostin auton), a partial or ongoing action (luen kirjaa), negatives, partitive verbs and the nominative object.',
  cheat=C2('<h3>Which case?</h3><p>Whole and finished: -n (ostin auton). Amount or ongoing: partitive (juon maitoa, luen kirjaa). Negative: always partitive.</p>',
   '<h3>No ending</h3><p>After an imperative (Osta leipä!), täytyy (täytyy ostaa auto) and the passive. Whole plural: luin kirjat.</p>')),
 'grad': dict(num='5', color='#c25e00', title='Astevaihtelu', en='Consonant gradation', sub='strong or weak grade', desc='Finnish consonant gradation: kk/k, pp/p, tt/t; k/–, p/v, t/d; nk/ng, mp/mm, lt/ll, nt/nn, rt/rr; and inverse gradation (tavata → tapaan).',
  cheat=C2('<h3>Weak grade</h3><p>In a closed syllable: kauppa → kaupassa, katu → kadulla, ilta → illalla, ottaa → otan. The basic form, partitive and illative keep the strong grade.</p>',
   '<h3>Inverse</h3><p>Types 3, 4, 6 and words in -as, -es: the basic form is weak, the rest strong: tavata → tapaan, rengas → renkaan.</p>')),
 'plural': dict(num='6', color='#5d7a00', title='Monikko', en='Plural', sub='-t, -i- and the plural partitive', desc='Finnish plurals: the nominative -t, the -i- in the other cases, the plural partitive and the plural genitive.',
  cheat=C2('<h3>Forms</h3><p>-t: talot, kadut. -i- + case: taloissa, kaduilla. Partitive: taloja, perunoita, avaimia. Genitive: talojen, ihmisten, maiden.</p>',
   '<h3>Vowel changes</h3><p>o, u, y, ö stay; e drops; i → e (naapureille); a → o or drops (kirjoissa, päivissä).</p>')),
 'num': dict(num='7', color='#5e35b1', title='Numerot', en='Numbers and time', sub='numbers, the time, dates', desc='Finnish numbers: number + partitive, numbers in cases, telling the time (puoli kolme, viittä vaille) and ordinals and dates.',
  cheat=C2('<h3>Numbers</h3><p>2+ takes the singular partitive: kaksi kahvia. In other cases both agree: kahdessa päivässä.</p>',
   '<h3>Time</h3><p>puoli neljä = half past three; viittä yli / vaille; at: kolmelta. Dates: viides toukokuuta.</p>')),
 'adj': dict(num='8', color='#c2185b', title='Adjektiivit', en='Adjectives', sub='agreement and comparison', desc='Finnish adjectives: agreement with the noun, after olla, the comparative -mpi, the superlative -in, and kuin or the partitive.',
  cheat=C2('<h3>Agreement</h3><p>Same case and number as the noun: isossa talossa, uusilla autoilla. After olla: kahvi on kuumaa (mass).</p>',
   '<h3>Comparison</h3><p>iso, isompi, isoin; vanha, vanhempi, vanhin; hyvä, parempi, paras. isompi kuin minä = minua isompi.</p>')),
 'syntax': dict(num='9', color='#7a2a8c', title='Lauseoppi', en='Sentences', sub='questions, conjunctions, joka, possessives', desc='Finnish sentence building: -ko / -kö questions, että, kun, jos, koska, vaikka; joka in the cases; possessive suffixes; minun täytyy.',
  cheat=C2('<h3>Questions and joka</h3><p>Puhutko? Onko? Eikö? joka, jonka, jota, jossa, jolle; jotka, joita.</p>',
   '<h3>Possessives and must</h3><p>kirjani, kirjasi, kirjansa, kirjamme, kirjanne; talossani. Minun täytyy, sinun pitää, meidän ei tarvitse.</p>')),
 'adv': dict(num='17', color='#9a7b00', title='Vaativammat muodot', en='Advanced verb forms', sub='B1 to B2', desc='Advanced Finnish: the conditional and past conditional, the passive, the MA-infinitive, -matta and participles.',
  cheat=C2('<h3>Conditional and passive</h3><p>-isi-: puhuisin, olisin tullut. Passive: puhutaan, mennään; puhuttiin, mentiin; ei puhuta.</p>',
   '<h3>MA-infinitive and participles</h3><p>menen syömään, olen syömässä, tulin syömästä, syömättä. lukeva, lukenut, luettu.</p>')),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = fi(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-fi.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'Päivän sekoitus', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Finnish session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Finnish grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Tasotesti', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your Finnish level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Finnish grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = fi(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='10', color='#37474f', title='Lauseet', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Finnish practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; word order is fairly free, and subject pronouns can be left out. Capital letters don’t matter; type ä and ö (a and o are wrong letters in Finnish). If your translation is right but different from ours, tap <b>My answer was right too</b>.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually a case ending, consonant gradation (Helsingissä), the object case, a number with its noun (kaksi kahvia), or a verb that takes a place case (pidän kahvista).</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tables', 'tables', dict(num='20', color='#37474f', title='Taulukot', en='Tables', sub='conjugation and declension tables', desc='Fill in Finnish tables: the present, the past and negative, the perfect and conditional, the imperative and passive, nouns, adjectives and pronouns.',
  cheat=C2('<h3>Verbs</h3><p>Present endings: -n, -t, long vowel, -mme, -tte, -vat. Past -i-: puhuin. Negative: en puhu. Conditional -isi-: puhuisin. Passive: puhutaan, puhuttiin.</p>',
   '<h3>Nouns and adjectives</h3><p>Cases in order: Nominatiivi, Genetiivi, Partitiivi, Inessiivi, Elatiivi, Illatiivi, Adessiivi, Ablatiivi, Allatiivi, Essiivi, Translatiivi. A cell with two forms (ihmisten / ihmisien) accepts either.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('Finnish pages ok:', len(pages), 'lines')
