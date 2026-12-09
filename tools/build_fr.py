# Builds every French page that uses the grammar engine (fr/<line>/index.html), the daily mix, the placement test,
# the sentences page and the tables page, from the same template as the other languages. It mirrors tools/build_de.py.
# The line data in fr/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_fr.py   (then python3 tools/topnav.py)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'fr\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any French word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def fr(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def write(slug, h):
    os.makedirs(f'fr/{slug}', exist_ok=True)
    open(f'fr/{slug}/index.html', 'w').write(topnav(h, f'fr/{slug}/index.html'))


def page(slug, v):
    write(slug, fr(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>'))


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'verbs': dict(num='1', color='#2f5fc4', title='Verbes et temps', en='Verbs and tenses', sub='pick the pattern, then the form', desc='French verbs: the present tense, modal verbs, the passé composé with avoir or être, participles, imparfait or passé composé, and the future.',
  cheat=C2('<h3>Present tense</h3>' + tbl(['', 'parler', 'finir', 'attendre', 'être', 'avoir'], [['je', 'parle', 'finis', 'attends', 'suis', 'ai'], ['tu', 'parles', 'finis', 'attends', 'es', 'as'], ['il, elle', 'parle', 'finit', 'attend', 'est', 'a'], ['nous', 'parlons', 'finissons', 'attendons', 'sommes', 'avons'], ['vous', 'parlez', 'finissez', 'attendez', 'êtes', 'avez'], ['ils, elles', 'parlent', 'finissent', 'attendent', 'sont', 'ont']]) +
   '<p class="note">Stem changes where the ending is silent: j’achète, j’appelle, je préfère, but nous achetons. nous mangeons, nous commençons.</p>',
   '<h3>Passé composé: avoir or être?</h3><p><b>être</b>: verbs of moving or changing (aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir, devenir) and all reflexive verbs; the participle agrees (elle est partie). <b>avoir</b>: everything else.</p>' +
   '<h3>Which past?</h3>' + tbl(['imparfait', 'passé composé'], [['habits: tous les jours, d’habitude', 'one event: hier, un jour, en 2010'], ['descriptions, age, weather', 'a series of events'], ['background: je dormais quand …', 'the interruption: … le téléphone a sonné']]) +
   '<h3>Future</h3><p>aller + infinitive (je vais partir), or the futur simple: infinitive + -ai, -as, -a, -ons, -ez, -ont. Irregular stems: ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, devr-, saur-, verr-.</p>')),
 'articles': dict(num='2', color='#1f8a3b', title='Articles et déterminants', en='Articles and determiners', sub='pick the article, then the form', desc='French articles: le or un, the partitive du / de la, de after a negation and quantities, au / du, and ce / cet / cette.',
  cheat=C2('<h3>The articles</h3>' + tbl(['', 'm', 'f', 'before a vowel', 'pl'], [['definite', 'le', 'la', 'l’', 'les'], ['indefinite', 'un', 'une', 'un, une', 'des'], ['partitive', 'du', 'de la', 'de l’', 'des'], ['after a negation', 'de', 'de', 'd’', 'de']]) +
   '<p class="note">aimer, adorer, préférer, détester + le, la, les (j’aime le café); manger, boire, acheter + du, de la (je bois du café).</p>',
   '<h3>à and de + article</h3>' + tbl(['', 'le', 'la', 'l’', 'les'], [['à', '<b>au</b>', 'à la', 'à l’', '<b>aux</b>'], ['de', '<b>du</b>', 'de la', 'de l’', '<b>des</b>']]) + '<h3>Demonstratives</h3>' + tbl(['m', 'm + vowel', 'f', 'pl'], [['ce livre', 'cet homme', 'cette idée', 'ces gens']]))),
 'prep': dict(num='3', color='#1f8a3b', title='Prépositions', en='Prepositions', sub='pick the preposition', desc='French prepositions: à, en, au, aux with cities and countries; chez, à, dans; en train or à vélo; verbs with à or de; position words.',
  cheat=C2('<h3>Cities and countries</h3>' + tbl(['Place', 'in, to', 'from'], [['city', 'à Paris', 'de Paris'], ['feminine country (most in -e)', 'en France', 'de France'], ['masculine country', 'au Japon', 'du Japon'], ['plural country', 'aux États-Unis', 'des États-Unis'], ['masculine, starting with a vowel', 'en Iran', 'd’Iran']]),
   '<h3>Places and transport</h3>' + tbl(['Use', 'Example'], [['chez + person', 'chez le médecin, chez moi'], ['à + place', 'à la pharmacie, au cinéma'], ['dans: inside', 'dans mon sac'], ['en: get into', 'en train, en voiture, en avion'], ['à: ride on, walk', 'à vélo, à moto, à pied']]) +
   '<h3>Verbs with à or de</h3><p><b>à</b>: penser à, répondre à, s’intéresser à, téléphoner à, jouer à (sport). <b>de</b>: parler de, avoir besoin de, avoir peur de, se souvenir de, s’occuper de, jouer de (instrument), décider de.</p>')),
 'adj': dict(num='4', color='#c2185b', title='Adjectifs', en='Adjectives', sub='pick the form', desc='French adjectives: agreement, irregular forms like beau / bel / belle, the place of the adjective, comparing, and possessives.',
  cheat=C2('<h3>Agreement</h3>' + tbl(['Type', 'm', 'f', 'm pl', 'f pl'], [['regular', 'petit', 'petite', 'petits', 'petites'], ['-e', 'jeune', 'jeune', 'jeunes', 'jeunes'], ['-eux', 'heureux', 'heureuse', 'heureux', 'heureuses'], ['-if', 'sportif', 'sportive', 'sportifs', 'sportives'], ['-er', 'cher', 'chère', 'chers', 'chères']]) +
   '<h3>beau, nouveau, vieux</h3>' + tbl(['m', 'm + vowel', 'f', 'm pl', 'f pl'], [['beau', 'bel', 'belle', 'beaux', 'belles'], ['nouveau', 'nouvel', 'nouvelle', 'nouveaux', 'nouvelles'], ['vieux', 'vieil', 'vieille', 'vieux', 'vieilles']]),
   '<h3>Before or after the noun?</h3><p>Before: beauty, age, goodness, size (beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit). After: everything else (une voiture rouge, un film français).</p>' +
   '<h3>Comparing</h3>' + tbl(['', 'Example'], [['plus / moins / aussi … que', 'plus cher que'], ['bon → meilleur', 'ce vin est meilleur'], ['bien → mieux', 'il chante mieux'], ['superlative', 'la ville la plus chère de France']]) +
   '<h3>Possessives</h3>' + tbl(['', 'm', 'f', 'pl'], [['my', 'mon', 'ma (mon + vowel)', 'mes'], ['his, her', 'son', 'sa (son + vowel)', 'ses'], ['our', 'notre', 'notre', 'nos'], ['their', 'leur', 'leur', 'leurs']]))),
 'conn': dict(num='5', color='#c25e00', title='Négation, questions et connecteurs', en='Negation, questions and connectors', sub='pick the word', desc='French negation (ne … pas, jamais, rien, personne, plus, que), questions, and the words that link ideas: parce que, donc, pourtant, bien que, avant de.',
  cheat=C2('<h3>Negation</h3>' + tbl(['', 'Example'], [['ne … pas', 'je ne sais pas'], ['ne … jamais', 'il ne fume jamais'], ['ne … rien', 'je n’ai rien vu'], ['ne … personne', 'je n’ai vu personne'], ['ne … plus', 'il n’habite plus ici'], ['ne … que (only)', 'je n’ai que dix euros']]) +
   '<h3>Questions</h3><p>Est-ce que tu viens ? (yes/no) · Qu’est-ce que tu fais ? (what) · Quelle heure est-il ? · Parlez-vous anglais ? · Parle-t-il ?</p>',
   '<h3>Linking words</h3>' + tbl(['Meaning', 'Words'], [['because', 'parce que, car, puisque; grâce à, à cause de + noun'], ['so', 'donc, alors, c’est pourquoi'], ['but, although', 'mais, pourtant, cependant; bien que + subjunctive; malgré + noun; même si'], ['time', 'quand, pendant que, pendant; avant de + inf., avant que + subj.; après avoir / être + participle']]))),
 'subj': dict(num='6', color='#7a2a8c', title='Subjonctif, conditionnel et passif', en='Subjunctive, conditional and passive', sub='pick the mood, then the form', desc='The French subjunctive (il faut que tu viennes), its forms, the conditional and si-clauses, and the passive.',
  cheat=C2('<h3>When the subjunctive?</h3>' + tbl(['Subjunctive', 'Indicative'], [['il faut que, vouloir que, aimer que', 'je pense que, je crois que'], ['content que, avoir peur que, douter que', 'je suis sûr que, il est évident que'], ['bien que, pour que, avant que, à condition que', 'parce que, pendant que, après que']]) +
   '<h3>Forms</h3><p>Regular: stem of ils + -e, -es, -e, -ions, -iez, -ent (ils partent → que je parte). Irregular: sois, aie, aille, fasse, puisse, sache, veuille.</p>',
   '<h3>si-clauses</h3>' + tbl(['si + …', 'then …', 'Example'], [['présent', 'futur', 'Si tu viens, on ira au cinéma.'], ['imparfait', 'conditionnel', 'Si j’avais le temps, je voyagerais.'], ['plus-que-parfait', 'conditionnel passé', 'Si j’avais su, je serais venu.']]) +
   '<h3>Passive</h3><p>être in any tense + participle (agreeing): est construite, a été construite, sera construite. The agent: par (action), de (feelings, description).</p>')),
 'adv': dict(num='7', color='#7a2a8c', title='Avancé', en='Advanced grammar', sub='B2 to C1', desc='Advanced French: the gérondif and participles, reported speech, the futur antérieur, the past subjunctive and the passé simple.',
  cheat=C2('<h3>Gérondif and participles</h3><p>en + -ant for two actions by the same subject (en travaillant). -ant alone in writing for a cause or instead of qui (ne sachant pas, les personnes habitant ici). ayant / étant + participle for an earlier action.</p>' +
   '<h3>Reported speech in the past</h3>' + tbl(['Direct', 'Reported (il a dit que …)'], [['présent', 'imparfait'], ['futur', 'conditionnel'], ['passé composé', 'plus-que-parfait'], ['demain, hier', 'le lendemain, la veille']]),
   '<h3>Futur antérieur</h3><p>aurai / serai + participle: the earlier of two future actions (quand j’aurai fini), or a guess about the past (il aura oublié).</p><h3>Subjonctif passé</h3><p>aie / sois + participle: earlier than the main verb (je suis content que tu sois venu).</p>' +
   '<h3>Passé simple</h3>' + tbl(['Type', 'il / ils'], [['-er', 'parla / parlèrent'], ['-i', 'finit, prit, fit, dit / prirent'], ['-u', 'fut, eut, put, voulut / furent'], ['venir', 'vint / vinrent']]))),
 'pron': dict(num='8', color='#c25e00', title='Pronoms et relatives', en='Pronouns and relative clauses', sub='pick the pronoun', desc='French pronouns: le or lui, y and en, two pronouns together, qui / que / dont / où, lequel, ce qui / ce que, and stressed pronouns.',
  cheat=C2('<h3>Object pronouns</h3>' + tbl(['', 'direct', 'indirect (à + person)'], [['me', 'me', 'me'], ['you', 'te', 'te'], ['him, her, it', 'le, la', 'lui'], ['us', 'nous', 'nous'], ['you all', 'vous', 'vous'], ['them', 'les', 'leur']]) +
   '<p class="note">y: a place or à + thing. en: de + thing, the partitive, a quantity. Order: me te se nous vous → le la les → lui leur → y → en.</p>',
   '<h3>Relative pronouns</h3>' + tbl(['', 'Use', 'Example'], [['qui', 'subject', 'l’homme qui parle'], ['que', 'object', 'le livre que je lis'], ['dont', 'replaces de', 'le film dont je parle'], ['où', 'place, time', 'la ville où j’habite, le jour où'], ['lequel', 'after a preposition', 'le stylo avec lequel j’écris'], ['ce qui / ce que / ce dont', 'what', 'dis-moi ce que tu veux']]))),
 'time': dict(num='19', color='#1f8a3b', title='Expressions de temps', en='Time expressions', sub='depuis, il y a, pendant, en, dans', desc='French time expressions: depuis or il y a, pendant, en, dans; le lundi or lundi, en mai, au printemps, à 8 heures; an or année; hier or la veille.',
  cheat=C2('<h3>How long, how long ago</h3>' + tbl(['Meaning', 'Word', 'Example'], [['since, for (still true)', 'depuis + present', 'J’habite ici depuis 2019.'], ['ago', 'il y a + past', 'Je suis arrivé il y a deux ans.'], ['for (finished)', 'pendant', 'J’ai dormi pendant dix heures.'], ['time taken', 'en', 'J’ai lu le livre en deux jours.'], ['in (from now)', 'dans', 'Je pars dans deux jours.'], ['planned length', 'pour', 'Je pars pour une semaine.']]),
   '<h3>When?</h3>' + tbl(['What', 'Form'], [['every Monday', 'le lundi'], ['this Monday', 'lundi'], ['months, years, seasons', 'en mai, en 2020, en été (but au printemps)'], ['clock time', 'à 8 heures, vers midi']]) +
   '<h3>an or année?</h3><p>an, jour, matin, soir: a point or a count (deux ans, ce soir). année, journée, matinée, soirée: the whole length, often with toute, bonne, belle (toute la journée, bonne année).</p>')),
 'plus': dict(num='20', color='#2f5fc4', title='Plus de grammaire', en='More grammar', sub='pick the form', desc='More French grammar for the course: avoir or être, venir de and être en train de, c’est or il est, the imperative, tout and chaque, the past conditional, c’est … qui / que, and formal connectors.',
  cheat=C2('<h3>avoir, être, faire</h3>' + tbl(['Verb', 'Examples'], [['avoir', 'faim, soif, froid, chaud, peur, sommeil, raison, tort, besoin de, 20 ans'], ['être', 'fatigué, malade, content, en retard, d’accord'], ['faire (weather)', 'il fait beau, il fait froid, il fait 20 degrés']]) +
   '<h3>Just, now, soon</h3>' + tbl(['Meaning', 'Form', 'Example'], [['have just', 'venir de + inf.', 'je viens de manger'], ['right now', 'être en train de + inf.', 'je suis en train de manger'], ['going to', 'aller + inf.', 'je vais manger']]) +
   '<h3>c’est or il est</h3><p><b>c’est</b> + article or possessive + noun, a name, moi / toi, or a comment on a whole idea (c’est facile). <b>il est / elle est</b> + adjective about someone named, or a job without an article (il est médecin).</p>' +
   '<h3>The imperative</h3>' + tbl(['', 'tu', 'nous', 'vous'], [['parler', 'parle', 'parlons', 'parlez'], ['prendre', 'prends', 'prenons', 'prenez'], ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez']]),
   '<h3>tout and friends</h3>' + tbl(['', 'Example'], [['tout / toute', 'tout le temps, toute la journée'], ['tous / toutes', 'tous les jours, toutes les semaines'], ['chaque + singular', 'chaque matin'], ['ne … aucun(e)', 'je n’ai aucune idée'], ['plusieurs, certain(e)s', 'plusieurs fois, certaines personnes']]) +
   '<h3>The past conditional</h3><p>aurais / serais + participle: si j’avais su, je serais venu. Regret: j’aurais dû. Unconfirmed news: il aurait démissionné.</p>' +
   '<h3>c’est … qui / que</h3><p>qui when the stressed part is the subject (c’est Marie qui a appelé), que for anything else (c’est demain que je pars).</p>' +
   '<h3>Formal connectors (C1)</h3>' + tbl(['Meaning', 'Words', 'Mood'], [['although', 'quoique, bien que', 'subjunctive'], ['provided that', 'pour peu que, à condition que, pourvu que', 'subjunctive'], ['so that (result)', 'si bien que, de sorte que', 'indicative'], ['given that', 'dès lors que, étant donné que, vu que', 'indicative']]))),
}
for k, v in pages.items():
    page(k, v)

# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = fr(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-fr.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    write(slug, h)


multi('mix', 'buildMix', '#141414', 'Mélange du jour', 'Daily mix', 'about 10 minutes of everything',
 'One short daily French session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with French grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that need it most.</p></div><div><p>Every answer counts towards the topic it comes from, so the mix moves your level and your skill map like any other exercise.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Test de niveau', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your French level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the French grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>Your result sets your level on the home page; exercises and flashcards then start there. You can change it any time.</p></div></div>', True)


# ---------- sentences and tables (shared scripts from sentences/ and tables/) ----------
def practice(slug, appdir, v, aside, keys):
    h = fr(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    write(slug, h)


LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE = '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'
practice('sentences', 'sentences', dict(num='8', color='#37474f', title='Phrases', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence French practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; common alternatives are accepted (tu or vous, est-ce que or inversion). Capital letters don’t matter, and a missing accent counts as a small slip that is shown in the comparison. An apostrophe can be typed as \' or ’. If your translation is right but different from ours, tap <b>My answer was right too</b>.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually an article (le or du, de after pas), a preposition (en or au), avoir or être, the agreement of a participle or an adjective, the imparfait or passé composé, or the mood after que.</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>' + NOTE,
  'Keyboard: <kbd>Enter</kbd> to check and for the next station')
practice('tableaux', 'tables', dict(num='9', color='#37474f', title='Tableaux', en='Tables', sub='conjugation tables', desc='Fill in French conjugation tables: the present, the passé composé, the imparfait, the future, the conditional and the subjunctive, plus articles and pronouns.',
  cheat=C2('<h3>Verbs</h3><p>Present: -er verbs end in -e, -es, -e, -ons, -ez, -ent. Imparfait: nous form minus -ons + -ais, -ais, -ait, -ions, -iez, -aient (only être: ét-). Future and conditional share one stem (ser-, aur-, ir-, fer-) with the endings of avoir and of the imparfait.</p>',
   '<h3>Subjunctive and pronouns</h3><p>Subjunctive: stem of ils + -e, -es, -e, -ions, -iez, -ent. Object pronouns: me, te, le / la, nous, vous, les (direct); lui, leur (indirect, à + person).</p>')),
  LV + '<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>' + NOTE,
  '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('French pages ok:', len(pages), 'lines')
