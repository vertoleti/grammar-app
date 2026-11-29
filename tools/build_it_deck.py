"""Builds the Italian vocabulary files from tools/it_deck.txt:
  it/vocabulary/decks/it-core.tsv    the flashcard deck (same columns as the other decks)
  it/vocabulary/decks/it-forms.json  word tables: nouns (singular, plural), adjectives (four forms),
                                     verbs (present, passato prossimo, imperfetto, futuro)
Run from the repo root:  python3 tools/build_it_deck.py"""
import json, os, unicodedata as U

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)
PRON = ['io', 'tu', 'lui, lei', 'noi', 'voi', 'loro']
RPRON = ['mi', 'ti', 'si', 'ci', 'vi', 'si']


def entries():
    seen = set()
    for l in open('tools/it_deck.txt', encoding='utf-8'):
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
    for a in ('il ', 'lo ', 'la ', 'i ', 'gli ', 'le '):
        if term.startswith(a):
            return a.strip(), term[len(a):]
    if term.startswith('l’') or term.startswith("l'"):
        return 'l’', term[2:]
    return '', term


def plural_article(art, g, noun):
    if art in ('i', 'gli', 'le'):
        return art
    if g == 'f':
        return 'le'
    if art == 'lo' or (art == 'l’' and g == 'm'):
        return 'gli'
    return 'i'


def noun_plural(noun, g):
    last = noun[-1]
    if last in 'àèéìòù' or last not in 'aeio' or len(noun) < 3:
        return noun
    if last == 'o':
        return noun[:-1] + ('i' if not noun.endswith('io') else '')
    if last == 'a':
        if g == 'm':
            return noun[:-1] + 'i'
        if noun.endswith('ca') or noun.endswith('ga'):
            return noun[:-1] + 'he'
        return noun[:-1] + 'e'
    if last == 'e':
        return noun[:-1] + 'i'
    return noun


# ---------- adjectives ----------
def adj_forms(w, o):
    if o.get('inv'):
        return [w] * 4
    if 'pl' in o:
        mp, fp = [x.strip() for x in o['pl'].split(',')]
        fs = o.get('f', w[:-1] + 'a')
        return [w, fs, mp, fp]
    if w.endswith('o'):
        s = w[:-1]
        return [w, o.get('f', s + 'a'), s + 'i', s + 'e']
    if w.endswith('e'):
        return [w, w, w[:-1] + 'i', w[:-1] + 'i']
    return [w] * 4


# ---------- verbs ----------
def present(inf, o):
    if 'pres' in o:
        return [x.strip() for x in o['pres'].split(',')]
    refl = inf.endswith('rsi')
    base = inf[:-2] + 'e' if refl else inf
    stem, end = base[:-3], base[-3:]
    if end == 'are':
        st = stem
        tu = st + ('' if st.endswith('i') else 'i')
        if st.endswith('c') or st.endswith('g'):
            tu = st + 'hi'
        noi = (st[:-1] if st.endswith('i') else st) + ('hiamo' if st.endswith(('c', 'g')) else 'iamo')
        if st.endswith('i'):
            noi = st + 'amo'
        forms = [st + 'o', tu, st + 'a', noi, st + 'ate', st + 'ano']
    elif end == 'ere':
        noi = (stem[:-1] if stem.endswith('i') else stem) + 'iamo'
        forms = [stem + 'o', stem + 'i', stem + 'e', noi, stem + 'ete', stem + 'ono']
    else:
        if o.get('isc'):
            forms = [stem + 'isco', stem + 'isci', stem + 'isce', stem + 'iamo', stem + 'ite', stem + 'iscono']
        else:
            forms = [stem + 'o', stem + 'i', stem + 'e', stem + 'iamo', stem + 'ite', stem + 'ono']
    return forms


def participle(inf, o):
    if 'pp' in o:
        return o['pp']
    b = inf[:-2] + 'e' if inf.endswith('rsi') else inf
    return b[:-3] + {'are': 'ato', 'ere': 'uto', 'ire': 'ito'}[b[-3:]]


FUT_STEM = {'essere': 'sar', 'avere': 'avr', 'fare': 'far', 'andare': 'andr', 'venire': 'verr', 'stare': 'star', 'dare': 'dar', 'dire': 'dir', 'volere': 'vorr', 'potere': 'potr',
            'dovere': 'dovr', 'sapere': 'sapr', 'bere': 'berr', 'vedere': 'vedr', 'vivere': 'vivr', 'rimanere': 'rimarr', 'morire': 'morir'}
IMP_STEM = {'essere': None, 'fare': 'fac', 'dire': 'dic', 'bere': 'bev'}


def future(inf):
    b = inf[:-2] + 'e' if inf.endswith('rsi') else inf
    st = FUT_STEM.get(b)
    if not st:
        st = b[:-3]
        if b.endswith('are'):
            if st.endswith(('c', 'g')):
                st += 'h'
            elif st.endswith(('ci', 'gi')):
                st = st[:-1]
            st += 'er'
        elif b.endswith('ere'):
            st += 'er'
        else:
            st += 'ir'
    return [st + e for e in ('ò', 'ai', 'à', 'emo', 'ete', 'anno')]


def imperfect(inf):
    b = inf[:-2] + 'e' if inf.endswith('rsi') else inf
    if b == 'essere':
        return ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano']
    st = IMP_STEM.get(b)
    if st:
        th = st + 'e'
    else:
        th = b[:-2]
    return [th + e for e in ('vo', 'vi', 'va', 'vamo', 'vate', 'vano')]


def perfect(inf, o):
    refl = inf.endswith('rsi')
    ess = refl or o.get('aux') == 'essere'
    pp = participle(inf, o)
    aux = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'] if ess else ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno']
    out = []
    for i, a in enumerate(aux):
        p = pp[:-1] + 'i' if ess and i >= 3 else pp
        out.append(((RPRON[i] + ' ') if refl else '') + a + ' ' + p)
    return out


E = list(entries())
os.makedirs('it/vocabulary/decks', exist_ok=True)
rows, forms = [], {}
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['opts'], e['term'], f'it-wrd-{i:04d}'
    art = gender = fm = gram = ''
    if e['cat'] == 'noun':
        art, noun = split_article(t)
        gender = o.get('g') or ('f' if art in ('la', 'le') else 'm')
        if 'pl' in o:
            pl = o['pl']
        else:
            pl = plural_article(art, gender, noun) + ' ' + noun_plural(noun, gender)
        fm = '' if pl == '—' else pl
        sing = t if art not in ('i', 'gli', 'le') else ''
        rows_ = [['', sing or '—', pl]]
        al = [x for x in {noun, pl.split(' ', 1)[-1] if pl != '—' else ''} if x]
        forms[wid] = {'t': 'noun', 'h': ['Singolare', 'Plurale'], 'r': rows_, 'x': [{'m': 'Masculine', 'f': 'Feminine'}[gender]], 'all': sorted(al)}
    elif e['cat'] == 'adjective' and t not in ('primo',):
        a4 = adj_forms(t, o)
        forms[wid] = {'t': 'adj', 'h': ['Singolare', 'Plurale'], 'r': [['maschile', a4[0], a4[2]], ['femminile', a4[1], a4[3]]], 'x': [], 'all': sorted(set(a4))}
        if len(set(a4)) > 1:
            fm = ', '.join(dict.fromkeys(a4))
    elif e['cat'] == 'verb':
        refl = t.endswith('rsi')
        pr = present(t, o)
        if refl:
            pr = [RPRON[k] + ' ' + p for k, p in enumerate(pr)]
        pf, im, fu = perfect(t, o), imperfect(t), future(t)
        if refl:
            im = [RPRON[k] + ' ' + p for k, p in enumerate(im)]
            fu = [RPRON[k] + ' ' + p for k, p in enumerate(fu)]
        forms[wid] = {'t': 'verb', 'h': ['Presente', 'Passato prossimo', 'Imperfetto', 'Futuro'],
                      'r': [[PRON[k], pr[k], pf[k], im[k], fu[k]] for k in range(6)], 'x': ['essere' if (refl or o.get('aux') == 'essere') else 'avere'],
                      'all': sorted({w for p in pr + pf + im + fu for w in p.split(' ') if w not in RPRON and w not in ('ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno', 'sono', 'sei', 'è', 'siamo', 'siete')} | {participle(t, o)})}
        fm = ', '.join([pr[0], pr[1], pr[2]]) + ' …; ' + pf[0]
        gram = 'essere' if (refl or o.get('aux') == 'essere') else ''
    r.update(term=t, language='it', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], article=art, gender=gender, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='it_IT', id=wid, tags=f"it word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Italian', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('it/vocabulary/decks/it-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('it/vocabulary/decks/it-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print('Italian deck', len(rows), 'words', dict(Counter(e['cat'] for e in E)), 'tables', len(forms))
