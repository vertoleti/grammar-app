"""Builds the French vocabulary files from tools/fr_deck.txt:
  fr/vocabulary/decks/fr-core.tsv    the flashcard deck (same columns as the other decks)
  fr/vocabulary/decks/fr-forms.json  word tables: nouns (singular, plural), adjectives (four forms),
                                     verbs (présent, passé composé, imparfait, futur)
Irregular forms come from the deck source (pres=, pp=, fut=, nous=, f=, pl=); regular ones are made here.
Run from the repo root:  python3 tools/build_fr_deck.py"""
import json, os, unicodedata as U
from collections import Counter

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)
VOWEL = tuple('aeiouyhéèêâîôûœ')
REFL = ['me', 'te', 'se', 'nous', 'vous', 'se']
AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont']
ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']


def entries():
    seen = set()
    for l in open('tools/fr_deck.txt', encoding='utf-8'):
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
            if '=' in part:
                k, v = part.split('=', 1); opts[k.strip()] = v.strip()
            else:
                opts[part] = True
        yield dict(term=term, cat=cat, mean=mean, ex=ex, exen=exen, lv=lv, theme=theme, opts=opts)


# ---------- nouns ----------
def split_article(term):
    for a in ('le ', 'la ', 'les '):
        if term.startswith(a):
            return a.strip(), term[len(a):]
    if term.startswith('l’') or term.startswith("l'"):
        return 'l’', term[2:]
    return '', term


def noun_plural(noun):
    if noun.endswith(('s', 'x', 'z')):
        return noun
    if noun.endswith(('eau', 'eu', 'au')):
        return noun + 'x'
    if noun.endswith('al'):
        return noun[:-2] + 'aux'
    return noun + 's'


# ---------- adjectives ----------
def adj_forms(w, o):
    if 'f' in o:
        f = o['f']
    elif w.endswith('e'):
        f = w
    elif w.endswith('eux'):
        f = w[:-1] + 'se'
    elif w.endswith('if'):
        f = w[:-1] + 've'
    elif w.endswith('er'):
        f = w[:-2] + 'ère'
    elif w.endswith(('en', 'on', 'el')):
        f = w + w[-1] + 'e'
    else:
        f = w + 'e'
    if 'pl' in o:
        mp, fp = [x.strip() for x in o['pl'].split(',')]
    else:
        mp = w if w.endswith(('s', 'x')) else w[:-2] + 'aux' if w.endswith('al') else w + 'x' if w.endswith('eau') else w + 's'
        fp = f + 's'
    return [w, f, mp, fp]


# ---------- verbs ----------
def base(inf):
    for p in ('se ', 's’', "s'"):
        if inf.startswith(p):
            return inf[len(p):], True
    return inf, False


def present(b, o):
    if 'pres' in o:
        return [x.strip() for x in o['pres'].split(',')]
    st, end = b[:-2], b[-2:]
    if end == 'er':
        nous = st + ('e' if st.endswith('g') else '') + 'ons'
        if st.endswith('c'):
            nous = st[:-1] + 'çons'
        return [st + 'e', st + 'es', st + 'e', nous, st + 'ez', st + 'ent']
    if end == 'ir':
        return [st + 'is', st + 'is', st + 'it', st + 'issons', st + 'issez', st + 'issent']
    if end == 're':
        return [st + 's', st + 's', st, st + 'ons', st + 'ez', st + 'ent']
    raise SystemExit('no present for ' + b)


def participle(b, o):
    if 'pp' in o:
        return o['pp']
    return b[:-2] + {'er': 'é', 'ir': 'i', 're': 'u'}[b[-2:]]


def imperfect(b, pr, o):
    if 'nous' in o:
        st = o['nous'][:-4] if o['nous'].endswith('ions') else o['nous']
    elif b == 'être':
        st = 'ét'
    elif pr[3] in ('—', ''):
        st = ''
    else:
        st = pr[3][:-3]
    if not st:
        return ['—', '—', 'fallait' if b == 'falloir' else '—', '—', '—', '—']
    out = []
    for e in ('ais', 'ais', 'ait', 'ions', 'iez', 'aient'):
        s = st
        if e.startswith('i'):
            if s.endswith('ge'):
                s = s[:-1]
            s = s[:-1] + 'c' if s.endswith('ç') else s
        out.append(s + e)
    return out


def future(b, o):
    st = o.get('fut') or (b[:-1] if b.endswith('re') else b)
    if b == 'falloir':
        return ['—', '—', 'faudra', '—', '—', '—']
    return [st + e for e in ('ai', 'as', 'a', 'ons', 'ez', 'ont')]


def subj(p, form):
    """Subject pronoun before a form: j’ before a vowel."""
    if p == 'je' and form.startswith(VOWEL):
        return 'j’' + form
    return p + ' ' + form


def refl(i, form):
    r = REFL[i]
    if r in ('me', 'te', 'se') and form.startswith(VOWEL):
        return r[0] + '’' + form
    return r + ' ' + form


PRON = ['je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles']

E = list(entries())
os.makedirs('fr/vocabulary/decks', exist_ok=True)
rows, forms = [], {}
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['opts'], e['term'], f'fr-wrd-{i:04d}'
    art = gender = fm = gram = ''
    if e['cat'] == 'noun':
        art, noun = split_article(t)
        gender = o.get('g') or ('f' if art == 'la' else 'm')
        pl = o['pl'] if 'pl' in o else 'les ' + noun_plural(noun)
        fm = '' if pl == '—' else pl
        sing = '—' if art == 'les' else t
        al = [x for x in {noun, pl.split(' ', 1)[-1] if pl != '—' else ''} if x]
        forms[wid] = {'t': 'noun', 'h': ['Singulier', 'Pluriel'], 'r': [['', sing, pl]], 'x': [{'m': 'Masculine', 'f': 'Feminine'}[gender]], 'all': sorted(al)}
    elif e['cat'] == 'adjective':
        a4 = adj_forms(t, o)
        forms[wid] = {'t': 'adj', 'h': ['Singulier', 'Pluriel'], 'r': [['masculin', a4[0], a4[2]], ['féminin', a4[1], a4[3]]], 'x': [], 'all': sorted(set(a4))}
        if len(set(a4)) > 1:
            fm = ', '.join(dict.fromkeys(a4))
    elif e['cat'] == 'verb':
        b, rf = base(t)
        ess = rf or o.get('aux') == 'être'
        pr, pp, im, fu = present(b, o), participle(b, o), None, future(b, o)
        im = imperfect(b, pr, o)
        aux = ETRE if ess else AVOIR
        pc = []
        for k in range(6):
            p = pp + ('s' if ess and k >= 3 and not pp.endswith('s') else '')
            pc.append('—' if pr[k] == '—' else aux[k] + ' ' + p)

        def full(k, f):
            if f == '—':
                return '—'
            return refl(k, f) if rf else f
        rowsv = [[PRON[k], full(k, pr[k]), full(k, pc[k]), full(k, im[k]), full(k, fu[k])] for k in range(6)]
        forms[wid] = {'t': 'verb', 'h': ['Présent', 'Passé composé', 'Imparfait', 'Futur'], 'r': rowsv, 'x': ['être' if ess else 'avoir'],
                      'all': sorted({w for x in pr + im + fu + [pp] for w in [x] if w != '—'})}
        fm = ', '.join(x for x in pr[:3] if x != '—') + ' …; ' + (AVOIR[0] if not ess else ETRE[0]) + ' ' + pp
        gram = 'être' if ess else ''
    r.update(term=t, language='fr', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], article=art, gender=gender, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='fr_FR', id=wid, tags=f"fr word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::French', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('fr/vocabulary/decks/fr-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('fr/vocabulary/decks/fr-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('French deck', len(rows), 'words', dict(Counter(e['cat'] for e in E)), 'tables', len(forms))
