"""Builds the Finnish vocabulary files from tools/fi_deck.txt:
  fi/vocabulary/decks/fi-core.tsv    the flashcard deck (same columns as the other decks)
  fi/vocabulary/decks/fi-forms.json  word tables: nouns and adjectives (the main cases, singular and plural),
                                     adjectives also their comparison, verbs (present, past, perfect)
Irregular forms come from the deck source (f=, pres=, past=, pp=, pres6=); the rest is built here.
The "all" list also holds the usual case forms, so that lookup and the cloze builder find inflected words.
Run from the repo root:  python3 tools/build_fi_deck.py"""
import json, os, unicodedata as U
from collections import Counter

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)
PRON = ['minä', 'sinä', 'hän', 'me', 'te', 'he']
FRONT = lambda w: next((c in 'äöy' for c in reversed(w) if c in 'aouäöy'), True)   # vowel harmony from the last a/o/u or ä/ö/y (lentokenttä → front)
H = lambda w, s: s.translate(str.maketrans('aou', 'äöy')) if FRONT(w) else s


def entries():
    seen = set()
    for l in open('tools/fi_deck.txt', encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'):
            continue
        f = [NFC(x.strip()) for x in l.split('|')] + [''] * 8
        term, cat, mean, ex, exen, lv, theme, extra = f[:8]
        if term in seen:
            raise SystemExit('duplicate ' + term)
        seen.add(term)
        opts = {}
        for part in [p.strip() for p in extra.split(';') if p.strip()]:
            k, v = part.split('=', 1); opts[k.strip()] = v.strip()
        yield dict(term=term, cat=cat, mean=mean, ex=ex, exen=exen, lv=lv, theme=theme, opts=opts)


STRONG = {'k', 'p', 't', 'kk', 'pp', 'tt', 'nk', 'mp', 'lt', 'nt', 'rt'}
WEAK = {'', 'v', 'd', 'g', 'n', 'l', 'r', 'm', 'k', 'p', 't', 'ng', 'mm', 'll', 'nn', 'rr'}
VOW = set('aeiouyäö')


def weaken(pst, part, st):
    """The plural -i- cases take the weak grade too: put the genitive's consonants into the plural stem (kauppoi- → kaupoi-)."""
    i = 0
    while i < min(len(part), len(st)) and part[i] == st[i]:
        i += 1
    run = lambda w: w[i:len(w) - len(w[i:].lstrip('bcdfghjklmnpqrstvwxz'))]
    a, b = run(part), run(st)
    if a in STRONG and b in WEAK and a != b and pst.startswith(part[:i] + a):
        return st[:i] + b + pst[i + len(a):]
    return pst


def nominal(t, o):
    """Case table and lookup forms for a noun or adjective from f=genitive,partitive,illative,plural partitive."""
    gen, part, ill, ppart = [x.strip() for x in o['f'].split(',')]
    st = gen[:-1]                                  # weak (genitive) stem: kadu-
    npl = st + 't'                                 # kadut
    if ppart.endswith(('ja', 'jä')):
        pst = ppart[:-2] + 'i'                     # taloja → taloi-
    elif ppart.endswith(('ta', 'tä')):
        pst = ppart[:-2]                           # perunoi-, puita → pui-
    else:
        pst = ppart[:-1]                           # avaimi-, lapsi-
    pst = weaken(pst, part, st)
    loc = ['ssa', 'sta', 'lla', 'lta', 'lle', 'ksi']
    sg = [st + H(t, e) for e in loc]
    pl = [pst + H(t, e) for e in loc[:5]] + [pst + 'hin' if pst.endswith(('ui', 'oi', 'ei', 'äi', 'öi', 'yi', 'ai')) and len(pst) < 4 else pst + 'in']
    rows = [['Nominatiivi', t, npl], ['Genetiivi', gen, ''], ['Partitiivi', part, ppart], ['Inessiivi', sg[0], pl[0]], ['Illatiivi', ill, ''], ['Adessiivi', sg[2], pl[2]]]
    return rows, {t, gen, part, ill, ppart, npl, *sg, *pl}


def vtype(inf, o):
    if 't' in o:
        return o['t']
    if inf.endswith(('da', 'dä')):
        return '2'
    if inf.endswith(('lla', 'llä', 'nna', 'nnä', 'rra', 'rrä', 'sta', 'stä')):
        return '3'
    if inf[-2] in 'aeiouyäö':
        return '1'
    if inf.endswith(('ita', 'itä')):
        return '5'
    if inf.endswith(('eta', 'etä')):
        return '6'
    return '4'


def verb(t, o):
    if 'pres6' in o:
        pr = [x.strip() for x in o['pres6'].split(',')]
    else:
        mina, han = [x.strip() for x in o['pres'].split(',')]
        s = mina[:-1]
        he = (han if han == s else han[:-1]) + H(t, 'vat')   # tapaa → tapaavat, puhuu → puhuvat
        pr = [mina, s + 't', han, s + 'mme', s + 'tte', he]
    pm, ph = [x.strip() for x in o['past'].split(',')]
    ps = pm[:-1]
    pa = [pm, ps + 't', ph, ps + 'mme', ps + 'tte', ph + H(t, 'vat')]
    pp = o['pp']; ppl = pp[:-2] + 'eet'
    ole = ['olen', 'olet', 'on', 'olemme', 'olette', 'ovat']
    pf = [f'{ole[k]} {pp if k < 3 else ppl}' for k in range(6)]
    neg = 'en ' + pr[0][:-1]
    rows = [[PRON[k], pr[k], pa[k], pf[k]] for k in range(6)]
    return rows, neg, set(pr + pa + [pp, ppl, t, pr[0][:-1]])


E = list(entries())
os.makedirs('fi/vocabulary/decks', exist_ok=True)
rows, forms = [], {}
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['opts'], e['term'], f'fi-wrd-{i:04d}'
    fm = gram = ''
    if e['cat'] in ('noun', 'adjective'):
        if 'f' not in o:
            raise SystemExit('no forms for ' + t)
        tab, allf = nominal(t, o)
        x = []
        if e['cat'] == 'adjective':
            cmp, sup = o.get('cmp', ''), o.get('sup', '')
            x = [f'vertailu · comparison: {t} – {cmp} – {sup}']
            allf |= {cmp, sup}
        forms[wid] = {'t': 'noun' if e['cat'] == 'noun' else 'adj', 'h': ['Yksikkö', 'Monikko'], 'r': tab, 'x': x, 'all': sorted(a for a in allf if a)}
        g, p = o['f'].split(',')[:2]
        fm = f'{g.strip()}, {p.strip()}' + (f'; {o["cmp"]}' if o.get('cmp') else '')
    elif e['cat'] == 'verb':
        tab, neg, allf = verb(t, o)
        vt = vtype(t, o)
        forms[wid] = {'t': 'verb', 'h': ['Preesens', 'Imperfekti', 'Perfekti'], 'r': tab, 'x': [f'verbityyppi {vt} · verb type {vt} · kielteinen: {neg}'], 'all': sorted(allf)}
        fm = f'{tab[0][1]}, {tab[2][1]}; {tab[0][2]}'
        gram = 'type ' + vt
    r.update(term=t, language='fi', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='fi_FI', id=wid, tags=f"fi word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Finnish', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('fi/vocabulary/decks/fi-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('fi/vocabulary/decks/fi-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('Finnish deck', len(rows), 'words', dict(Counter(e['cat'] for e in E)), 'tables', len(forms))
