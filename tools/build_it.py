# Builds every Italian page that uses the grammar engine (it/<line>/index.html), the daily mix, the placement test
# and the sentences page, from the same template as the other languages. The line data in it/<line>/data.js is written by hand.
# Run from the repo root after tools/build_pages.py:  python3 tools/build_it.py
import os, re

src = open('tools/build_pages.py').read()
T = re.search(r"T='''(.*?)'''", src, re.S).group(1)
exec(re.search(r"(def tbl\(head,rows\):.*?return [^\n]*\n)", src, re.S).group(1))

HEAD = '<script>window.GR_LANG=\'it\'</script>\n<script src="../../shared/lang.js"></script>\n'
SWAP = [
  ('"../shared/', '"../../shared/'), ('"../icons/', '"../../icons/'), ('"../manifest.webmanifest"', '"../../manifest.webmanifest"'),
  ('<script src="../../shared/lang.js"></script>\n', ''),
  ('<script src="../../shared/progress.js"></script>\n', '<script src="../../shared/progress.js"></script>\n' + HEAD),
  (' Tap any Russian word to look it up.', ' Tap any Italian word to look it up.'),
  ('href="../profile/"', 'href="../../profile/"'),
]


def it(h):
    for a, b in SWAP:
        h = h.replace(a, b)
    return h


def page(slug, v):
    h = it(T.format(**v)).replace('<script src="data.js"></script>', '<script src="../../shared/lines.js"></script>\n<script src="data.js"></script>')
    os.makedirs(f'it/{slug}', exist_ok=True)
    open(f'it/{slug}/index.html', 'w').write(h)


C2 = lambda a, b: f'<div class="cols"><div>{a}</div><div>{b}</div></div>'
pages = {
 'articoli': dict(num='1', color='#1f8a3b', title='Articoli e nomi', en='Articles and nouns', sub='pick the article, then the form', desc='Italian articles (il, lo, l’, la, i, gli, le; un, uno, una, un’), and the gender and plural of tricky nouns.',
  cheat=C2('<h3>The definite article</h3>' + tbl(['Before', 'Masculine', 'Plural', 'Feminine', 'Plural'], [['a consonant', 'il libro', 'i libri', 'la casa', 'le case'], ['s + consonant, z, gn, ps, y', 'lo studente, lo zaino', 'gli studenti', '', ''], ['a vowel', 'l’amico', 'gli amici', 'l’amica', 'le amiche']]) + '<h3>The indefinite article</h3>' + tbl(['', 'Masculine', 'Feminine'], [['a consonant', 'un libro', 'una casa'], ['s + consonant, z …', 'uno studente', 'una studentessa'], ['a vowel', 'un amico (no apostrophe)', 'un’amica']]),
   '<h3>Plurals</h3>' + tbl(['Singular', 'Plural', 'Example'], [['-o (m)', '-i', 'il libro → i libri'], ['-a (f)', '-e', 'la casa → le case'], ['-e (m or f)', '-i', 'il fiore → i fiori, la chiave → le chiavi'], ['-a (m, from Greek)', '-i', 'il problema → i problemi'], ['accent, consonant, short form', 'no change', 'la città → le città, il bar → i bar, la foto → le foto']]) + '<p class="note">Irregular: l’uomo → gli uomini, la mano → le mani, l’uovo → le uova, il braccio → le braccia.</p>')),
 'preposizioni': dict(num='2', color='#8d5b2d', title='Preposizioni', en='Prepositions', sub='pick the preposition, then the form', desc='Italian prepositions: a, in, da, di, su with places and times, the articulated forms (del, al, nel, sul, dal), and verbs with a or di.',
  cheat=C2('<h3>Articulated prepositions</h3>' + tbl(['', 'il', 'lo', 'l’', 'la', 'i', 'gli', 'le'], [['a', 'al', 'allo', 'all’', 'alla', 'ai', 'agli', 'alle'], ['di', 'del', 'dello', 'dell’', 'della', 'dei', 'degli', 'delle'], ['da', 'dal', 'dallo', 'dall’', 'dalla', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', 'nell’', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sull’', 'sulla', 'sui', 'sugli', 'sulle']]),
   '<h3>Where?</h3>' + tbl(['Place', 'Preposition', 'Example'], [['city', 'a', 'a Roma'], ['country, region', 'in', 'in Italia, in Toscana'], ['shop, office (-ia, -teca, -ficio)', 'in', 'in banca, in biblioteca'], ['person, professional', 'da', 'da Marco, dal medico'], ['fixed places', 'a', 'a casa, a scuola, al cinema, al mare']]) + '<h3>When?</h3>' + tbl(['Meaning', 'Form', 'Example'], [['since, for (still going on)', 'da + present', 'Studio italiano da due anni.'], ['for (finished, planned)', 'per', 'per una settimana'], ['in (from now)', 'tra / fra', 'tra due giorni'], ['at (clock)', 'alle', 'alle otto']]))),
 'aggettivi': dict(num='3', color='#c2185b', title='Aggettivi e possessivi', en='Adjectives and possessives', sub='pick the form', desc='Italian adjective agreement, bello / buono / quello before a noun, possessives with and without the article, comparatives and superlatives.',
  cheat=C2('<h3>Agreement</h3>' + tbl(['Type', 'm sg', 'f sg', 'm pl', 'f pl'], [['-o', 'piccolo', 'piccola', 'piccoli', 'piccole'], ['-e', 'grande', 'grande', 'grandi', 'grandi'], ['-co', 'stanco', 'stanca', 'stanchi', 'stanche']]) + '<h3>bello, quello, buono before a noun</h3>' + tbl(['like', 'bello', 'quello', 'buono'], [['il / un', 'bel', 'quel', 'buon'], ['lo / uno', 'bello', 'quello', 'buono'], ['l’ (m)', 'bell’', 'quell’', 'buon'], ['la / una', 'bella', 'quella', 'buona'], ['i', 'bei', 'quei', 'buoni'], ['gli', 'begli', 'quegli', 'buoni'], ['le', 'belle', 'quelle', 'buone']]),
   '<h3>Possessives</h3><p>With the article: <b>la mia macchina, i miei genitori, il loro padre</b>. Without: a singular family word, <b>mia madre, tuo fratello</b> (not loro, not with a diminutive or an adjective).</p><h3>Comparing</h3>' + tbl(['Pattern', 'Use', 'Example'], [['più … di', 'two things, one quality', 'Roma è più grande di Firenze.'], ['più … che', 'two qualities, verbs, quantities', 'più facile parlare che scrivere'], ['il più … (di)', 'the most', 'la città più bella d’Italia'], ['-issimo', 'very', 'bellissimo, lunghissima']]) + '<p class="note">buono → migliore, cattivo → peggiore. Never più migliore.</p>')),
 'presente': dict(num='4', color='#0a68b0', title='Presente', en='Present tense', sub='pick the pattern, then the form', desc='The Italian present tense: regular -are, -ere, -ire verbs, -isc- verbs, the common irregular verbs and reflexive verbs.',
  cheat=C2('<h3>Regular verbs</h3>' + tbl(['', 'parlare', 'prendere', 'dormire', 'capire'], [['io', 'parlo', 'prendo', 'dormo', 'capisco'], ['tu', 'parli', 'prendi', 'dormi', 'capisci'], ['lui, lei', 'parla', 'prende', 'dorme', 'capisce'], ['noi', 'parliamo', 'prendiamo', 'dormiamo', 'capiamo'], ['voi', 'parlate', 'prendete', 'dormite', 'capite'], ['loro', 'parlano', 'prendono', 'dormono', 'capiscono']]) + '<p class="note">-isc-: capire, finire, preferire, pulire, spedire. Not: aprire, dormire, partire, sentire, offrire.</p>',
   '<h3>Irregular verbs</h3>' + tbl(['', 'essere', 'avere', 'andare', 'fare', 'venire'], [['io', 'sono', 'ho', 'vado', 'faccio', 'vengo'], ['tu', 'sei', 'hai', 'vai', 'fai', 'vieni'], ['lui, lei', 'è', 'ha', 'va', 'fa', 'viene'], ['noi', 'siamo', 'abbiamo', 'andiamo', 'facciamo', 'veniamo'], ['voi', 'siete', 'avete', 'andate', 'fate', 'venite'], ['loro', 'sono', 'hanno', 'vanno', 'fanno', 'vengono']]) + '<p class="note">Also: volere (voglio), potere (posso), dovere (devo), sapere (so), uscire (esco), dire (dico), bere (bevo), stare (sto), dare (do, dà). Reflexive: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano.</p>')),
 'passato': dict(num='5', color='#c25e00', title='Passato prossimo', en='Perfect tense', sub='pick the auxiliary, then the form', desc='The Italian passato prossimo: avere or essere, irregular participles, agreement of the participle, reflexive verbs and verbs with both auxiliaries.',
  cheat=C2('<h3>avere or essere?</h3>' + tbl(['Auxiliary', 'Verbs', 'Example'], [['avere', 'a direct object; most activities', 'ho mangiato, ho dormito, abbiamo camminato'], ['essere', 'going, coming, staying, changing; essere, stare, piacere, succedere', 'sono andata, è rimasto, sono nati'], ['essere', 'every reflexive verb', 'mi sono alzato, ci siamo visti'], ['both', 'cominciare, finire, passare: avere with an object', 'ho finito il lavoro / il corso è finito']]) + '<h3>Agreement</h3><p>essere: with the subject (<b>Maria è partita</b>). avere: only with lo, la, li, le, ne before the verb (<b>l’ho vista, ne ho letti tre</b>).</p>',
   '<h3>Irregular participles</h3>' + tbl(['Verb', 'Participle', 'Verb', 'Participle'], [['fare', 'fatto', 'mettere', 'messo'], ['dire', 'detto', 'vedere', 'visto'], ['leggere', 'letto', 'chiudere', 'chiuso'], ['scrivere', 'scritto', 'chiedere', 'chiesto'], ['prendere', 'preso', 'rimanere', 'rimasto'], ['aprire', 'aperto', 'vincere', 'vinto'], ['essere, stare', 'stato', 'nascere', 'nato'], ['venire', 'venuto', 'morire', 'morto']]))),
 'imperfetto': dict(num='6', color='#5d7a00', title='Imperfetto o passato prossimo', en='Imperfect or perfect', sub='pick the tense, then the form', desc='Italian imperfetto or passato prossimo: habits and descriptions or single events, background and interruption, and the trapassato prossimo.',
  cheat=C2('<h3>Which past tense?</h3>' + tbl(['imperfetto', 'passato prossimo'], [['habits: di solito, ogni estate, da bambino', 'one event: ieri, l’anno scorso, una volta'], ['descriptions, age, weather, time', 'a set length: tre ore, cinque anni'], ['an action in progress (mentre …)', 'the event that interrupts it'], ['states and reasons: ero stanco, volevo', 'a sudden change: all’improvviso']]) + '<p class="note">Mentre facevo la doccia, è suonato il telefono.</p>',
   '<h3>Forms</h3>' + tbl(['', 'parlare', 'avere', 'essere'], [['io', 'parlavo', 'avevo', 'ero'], ['tu', 'parlavi', 'avevi', 'eri'], ['lui, lei', 'parlava', 'aveva', 'era'], ['noi', 'parlavamo', 'avevamo', 'eravamo'], ['voi', 'parlavate', 'avevate', 'eravate'], ['loro', 'parlavano', 'avevano', 'erano']]) + '<p class="note">fare → facevo, dire → dicevo, bere → bevevo. Trapassato: avevo / ero + participle: era già partito.</p>')),
 'futuro': dict(num='7', color='#00838f', title='Futuro e condizionale', en='Future and conditional', sub='pick the form', desc='The Italian future and conditional: forms and short stems, guessing with the future, polite requests and advice, and the past conditional.',
  cheat=C2('<h3>Future and conditional</h3>' + tbl(['', 'parlare: future', 'conditional'], [['io', 'parlerò', 'parlerei'], ['tu', 'parlerai', 'parleresti'], ['lui, lei', 'parlerà', 'parlerebbe'], ['noi', 'parleremo', 'parleremmo'], ['voi', 'parlerete', 'parlereste'], ['loro', 'parleranno', 'parlerebbero']]) + '<p class="note">Short stems: andrò, avrò, potrò, dovrò, saprò, vedrò; verrò, vorrò, rimarrò, berrò; sarò, farò, darò, starò.</p>',
   '<h3>Uses</h3>' + tbl(['Form', 'Use', 'Example'], [['futuro', 'plans, predictions; after quando and se', 'Quando sarò grande …'], ['futuro', 'a guess about now', 'Sarà a casa. Saranno le otto.'], ['condizionale', 'polite requests, advice, wishes', 'Vorrei un caffè. Dovresti riposare.'], ['condizionale passato', 'what would have happened', 'Avrei voluto venire.'], ['condizionale passato', 'a future seen from the past', 'Ha detto che sarebbe venuto.']]))),
 'pronomi': dict(num='8', color='#7a2a8c', title='Pronomi', en='Pronouns', sub='pick the pronoun, then the form', desc='Italian object pronouns: lo or gli, ci and ne, combined pronouns (glielo, me lo) and where pronouns go.',
  cheat=C2('<h3>Object pronouns</h3>' + tbl(['', 'direct', 'indirect', '+ lo'], [['me', 'mi', 'mi', 'me lo'], ['you', 'ti', 'ti', 'te lo'], ['him', 'lo', 'gli', 'glielo'], ['her', 'la', 'le', 'glielo'], ['you (formal)', 'La', 'Le', 'Glielo'], ['us', 'ci', 'ci', 'ce lo'], ['you all', 'vi', 'vi', 've lo'], ['them', 'li, le', 'gli', 'glielo']]) + '<p class="note">aspettare, ascoltare, aiutare, ringraziare take a direct object: li aspetto. telefonare, scrivere, dire, chiedere, piacere take an indirect one: gli telefono.</p>',
   '<h3>ci and ne</h3>' + tbl(['Pronoun', 'Replaces', 'Example'], [['ci', 'a place; a + thing', 'Ci vado domani. Ci penso.'], ['ne', 'a quantity; di + thing', 'Ne bevo tre. Ne parliamo.']]) + '<h3>Where they go</h3><p>Before a conjugated verb: <b>ti vedo, l’ho visto</b>. Attached to infinitives, gerunds and the tu / noi / voi imperative: <b>vederti, leggendolo, dimmelo, fammi</b>.</p>')),
 'congiuntivo': dict(num='9', color='#9a7b00', title='Congiuntivo', en='Subjunctive', sub='pick the mood, then the form', desc='The Italian congiuntivo: after verbs of opinion, will and feeling, after conjunctions, in if-clauses, and the sequence of tenses.',
  cheat=C2('<h3>When the congiuntivo?</h3>' + tbl(['congiuntivo', 'indicativo'], [['penso, credo, spero, mi sembra che', 'so, è vero, sono sicuro che'], ['voglio, è importante, bisogna che', 'anche se, perché (because), siccome'], ['benché, affinché, prima che, a meno che', 'quando, mentre, dato che'], ['sono felice, ho paura che', 'se + a real condition']]) + '<p class="note">Same subject: infinitive. Voglio venire. Spero di vincere.</p>',
   '<h3>Forms</h3>' + tbl(['', 'presente', 'imperfetto'], [['essere', 'sia, sia, sia, siamo, siate, siano', 'fossi, fossi, fosse, fossimo, foste, fossero'], ['avere', 'abbia … abbiano', 'avessi … avessero'], ['parlare', 'parli … parlino', 'parlassi … parlassero'], ['prendere', 'prenda … prendano', 'prendessi … prendessero']]) + '<h3>If-clauses</h3>' + tbl(['Type', 'se …', 'result'], [['real', 'se piove', 'restiamo a casa'], ['unreal now', 'se avessi tempo', 'verrei'], ['unreal past', 'se avessi saputo', 'te l’avrei detto']]))),
 'altro': dict(num='10', color='#00695c', title='Altra grammatica', en='More grammar', sub='pick the form', desc='More Italian grammar for the course: question words, negatives, stare + gerund and stare per, the imperative, relative pronouns, the impersonal si, the passive, reported speech and the passato remoto.',
  cheat=C2('<h3>Question words</h3>' + tbl(['Word', 'Example'], [['chi', 'Chi è?'], ['che cosa, che, cosa', 'Che cosa fai?'], ['dove', 'Di dove sei?'], ['quando, come, perché', 'Come stai?'], ['quale, qual è', 'Qual è il tuo numero?'], ['quanto, -a, -i, -e', 'Quanti anni hai?']]) +
   '<h3>Negatives</h3>' + tbl(['Meaning', 'Form'], [['never', 'non … mai'], ['nothing', 'non … niente'], ['nobody', 'non … nessuno / Nessuno …'], ['not any more', 'non … più'], ['not yet', 'non … ancora'], ['me neither', 'neanche io']]) +
   '<h3>Doing, about to, just</h3>' + tbl(['Meaning', 'Form'], [['right now', 'sto facendo'], ['about to', 'sto per fare'], ['just done', 'ho appena fatto']]) +
   '<h3>The imperative</h3>' + tbl(['', 'tu', 'noi', 'voi', 'Lei'], [['parlare', 'parla', 'parliamo', 'parlate', 'parli'], ['prendere', 'prendi', 'prendiamo', 'prendete', 'prenda'], ['venire', 'vieni', 'veniamo', 'venite', 'venga'], ['negative', 'non parlare', 'non parliamo', 'non parlate', 'non parli']]),
   '<h3>Relative pronouns</h3>' + tbl(['Use', 'Word'], [['subject, object', 'che'], ['after a preposition', 'in cui, a cui, per cui'], ['whose', 'il cui, la cui, i cui, le cui'], ['whoever', 'chi'], ['what', 'quello che, ciò che']]) +
   '<h3>si</h3><p>si mangia bene · si vendono case (plural object) · ci si alza presto (reflexive verbs) · si può, si deve</p>' +
   '<h3>The passive</h3>' + tbl(['Form', 'Use'], [['essere + participle', 'always; the only one in compound tenses: è stato venduto'], ['venire + participle', 'an action, simple tenses only: viene servito'], ['andare + participle', 'must be: va firmato']]) +
   '<h3>Reported speech</h3>' + tbl(['Said', 'Reported'], [['presente', 'imperfetto'], ['passato prossimo', 'trapassato prossimo'], ['futuro', 'condizionale passato']]) +
   '<h3>Passato remoto (C1)</h3>' + tbl(['', 'regular', 'irregular'], [['io', 'parlai, credetti, dormii', 'fui, ebbi, feci, dissi'], ['lui, lei', 'parlò, credette, dormì', 'fu, ebbe, fece, disse, nacque, scrisse'], ['loro', 'parlarono, credettero, dormirono', 'furono, ebbero, fecero, dissero']]))),
}
for k, v in pages.items():
    page(k, v)
# ---------- daily mix and placement ----------
LINES = list(pages.keys())


def multi(slug, builder, color, title, en, sub, desc, about, hide):
    h = it(T.format(num='★', color=color, title=title, en=en, sub=sub, desc=desc, cheat=about))
    h = h.replace(' · <span id="count"></span> sentences', '<span id="count" hidden></span>')
    data = ''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h = h.replace('<script src="data.js"></script>\n<script src="../../shared/coach.js"></script>',
      '<script src="../../shared/catalog-it.js"></script>\n<script src="../../shared/coach.js"></script>\n<script src="../../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n' + data +
      f'<script src="../../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide:
        h = h.replace('</style>', '#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    os.makedirs(f'it/{slug}', exist_ok=True)
    open(f'it/{slug}/index.html', 'w').write(h)


multi('mix', 'buildMix', '#141414', 'Esercizio quotidiano', 'Daily mix', 'about 10 minutes of everything',
 'One short daily Italian session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with Italian grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each of your weakest topics, across every line.</p></div><div><p>Every answer counts towards the same topic scores as the line pages, so the home page and the analysis stay up to date.</p></div></div>', False)
multi('placement', 'buildPlacement', '#3d3d3d', 'Test di livello', 'Placement test', 'adapts to you · 3–5 minutes',
 'Find your Italian level with a test that adapts to your answers.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, from all the Italian grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass in a row.</p></div><div><p>Your result sets your level on the home page, so recommended rounds start at the right place.</p></div></div>', True)


# ---------- Frasi (sentences) ----------
def practice(slug, appdir, v, aside, keys):
    h = it(T.format(**v))
    h = re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>', '<aside class="ctrls" data-sheet>' + aside + '</aside>', h, flags=re.S)
    h = h.replace('<script src="../../shared/engine.js"></script>', f'<script src="../../{appdir}/app.js"></script>')
    h = re.sub(r'<p class="keys">.*?</p>', '<p class="keys">' + keys + '</p>', h)
    os.makedirs(f'it/{slug}', exist_ok=True)
    open(f'it/{slug}/index.html', 'w').write(h)


tr_src = open('tools/build_tr.py').read()
m = re.search(r"practice\('cumleler', 'sentences', dict\(.*?\),\n  (LV \+ .*?),\n  ('Keyboard: .*?')\)", tr_src, re.S)
LV = '<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
aside = eval(m.group(1), {'LV': LV, 'NOTE': '<p class="note">Progress is saved in this browser. <a href="../../profile/">Sign in to keep it on every device</a></p>'})
practice('frasi', 'sentences', dict(num='10', color='#3949ab', title='Frasi', en='Sentences', sub='translate, order, dictation, mistakes', desc='Whole-sentence Italian practice: translate, put the words in order, write what you hear, find the mistake.',
  cheat=C2('<h3>How answers are checked</h3><p>Translations are checked word by word against the listed versions; you can leave out io, tu and the other subject pronouns where the versions do. Capital letters don’t matter, and a missing accent counts as a small slip that is shown in the comparison.</p>',
   '<h3>Finding mistakes</h3><p>Every sentence has exactly one mistake: usually an article (il zaino), a preposition (in Roma), avere or essere, the agreement of a participle, the imperfetto or passato prossimo, or the mood after che.</p>')),
  aside, eval(m.group(2)))
print('Italian pages ok:', len(pages), 'lines')
