"""Builds the Spanish vocabulary files from tools/es_deck.txt:
  es/vocabulary/decks/es-core.tsv    the flashcard deck (same columns as the other decks)
  es/vocabulary/decks/es-forms.json  word tables: nouns (singular, plural), adjectives (four forms),
                                     verbs (presente, indefinido, imperfecto, futuro, with the participle)
Irregular forms come from the deck source (stem=, yo=, pres=, pret=, pp=, fut=, impf=, f=, pl=); regular ones are made here.
Run from the repo root:  python3 tools/build_es_deck.py"""
import json, os, unicodedata as U
from collections import Counter

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)
REFL = ['me', 'te', 'se', 'nos', 'os', 'se']
PRON = ['yo', 'tú', 'él, ella, usted', 'nosotros', 'vosotros', 'ellos, ustedes']
HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han']
STRIP = str.maketrans('áéíóú', 'aeiou')
ADD = {'a': 'á', 'e': 'é', 'i': 'í', 'o': 'ó', 'u': 'ú'}


def entries():
    seen = set()
    for l in open('tools/es_deck.txt', encoding='utf-8'):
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


def six(v):
    out = [x.strip() for x in v.split(',')]
    if len(out) != 6:
        raise SystemExit('need six forms: ' + v)
    return out


# ---------- nouns ----------
def split_article(term):
    for a in ('el ', 'la ', 'los ', 'las '):
        if term.startswith(a):
            return a.strip(), term[len(a):]
    return '', term


def last_stressed(w):
    """True when the word is stressed on the last syllable (written accent there)."""
    return any(c in 'áéíóú' for c in w[-3:]) and not any(c in 'áéíóú' for c in w[:-3])


def noun_plural(n):
    words = n.split(' ')
    w = words[0]
    if w[-1] in 'aeiouáéó':
        p = w + 's'
    elif w[-1] in 'íú':
        p = w + 'es'
    elif w.endswith('z'):
        p = w[:-1] + 'ces'
    elif w[-1] in 'sx' and not last_stressed(w) and len(w) > 3 and w not in ('mes', 'país', 'dios'):
        p = w
    elif last_stressed(w) and w[-1] in 'nsl':     # canción → canciones, inglés → ingleses, autobús → autobuses
        p = w.translate(STRIP) + 'es'
    else:
        p = w + 'es'
    return ' '.join([p] + words[1:])


# ---------- adjectives ----------
def adj_forms(w, o):
    if 'f' in o:
        f = o['f']
    elif w.endswith('o'):
        f = w[:-1] + 'a'
    else:
        f = w
    pl = lambda x: x + 's' if x[-1] in 'aeiouáéó' else x[:-1] + 'ces' if x.endswith('z') else x + 'es'
    mp = o['pl'] if 'pl' in o else pl(w)
    fp = mp if f == w else pl(f)
    return [w, f, mp, fp]


# ---------- verbs ----------
def base(inf):
    """'levantarse' -> ('levantar', True, ''); 'darse cuenta' -> ('dar', True, ' cuenta')."""
    head, _, tail = inf.partition(' ')
    tail = (' ' + tail) if tail else ''
    if head.endswith('se') and head[:-2][-2:] in ('ar', 'er', 'ir', 'ír'):
        return head[:-2], True, tail
    return head, False, tail


def ending(b):
    return 'ir' if b.endswith('ír') else b[-2:]


def change_stem(st, kind):
    """Change the last e (or o, u) of the stem: quer → quier, pod → pued, ped → pid, jug → jueg."""
    src, dst = {'ie': ('e', 'ie'), 'ue': ('o', 'ue'), 'i': ('e', 'i'), 'u': ('u', 'ue')}[kind]
    i = st.rfind(src)
    if i < 0:
        raise SystemExit('no ' + src + ' in ' + st)
    return st[:i] + dst + st[i + 1:]


def present(b, o):
    if 'pres' in o:
        return six(o['pres'])
    st, e = b[:-2], ending(b)
    end = {'ar': ['o', 'as', 'a', 'amos', 'áis', 'an'], 'er': ['o', 'es', 'e', 'emos', 'éis', 'en'], 'ir': ['o', 'es', 'e', 'imos', 'ís', 'en']}[e]
    out = [st + x for x in end]
    if 'stem' in o:
        ch = change_stem(st, o['stem'])
        for k in (0, 1, 2, 5):
            out[k] = ch + end[k]
    if 'yo' in o:
        out[0] = o['yo']
    return out


def preterite(b, o):
    if 'pret' in o:
        return six(o['pret'])
    st, e = b[:-2], ending(b)
    if e == 'ar':
        yo = st + 'é'
        if st.endswith('c'): yo = st[:-1] + 'qué'
        elif st.endswith('g'): yo = st[:-1] + 'gué'
        elif st.endswith('z'): yo = st[:-1] + 'cé'
        return [yo, st + 'aste', st + 'ó', st + 'amos', st + 'asteis', st + 'aron']
    out = [st + 'í', st + 'iste', st + 'ió', st + 'imos', st + 'isteis', st + 'ieron']
    if e == 'ir' and o.get('stem') in ('ie', 'i', 'ue'):     # pidió, sintió, durmió
        src, dst = ('o', 'u') if o['stem'] == 'ue' else ('e', 'i')
        i = st.rfind(src); ch = st[:i] + dst + st[i + 1:]
        out[2], out[5] = ch + 'ió', ch + 'ieron'
    return out


def imperfect(b, o):
    if 'impf' in o:
        return six(o['impf'])
    st, e = b[:-2], ending(b)
    end = ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'] if e == 'ar' else ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']
    return [st + x for x in end]


def future(b, o):
    st = o.get('fut') or b.replace('í', 'i')
    return [st + x for x in ('é', 'ás', 'á', 'emos', 'éis', 'án')]


def participle(b, o):
    if 'pp' in o:
        return o['pp']
    st, e = b[:-2], ending(b)
    return st + ('ado' if e == 'ar' else 'ido')


E = list(entries())
os.makedirs('es/vocabulary/decks', exist_ok=True)
rows, forms = [], {}
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['opts'], e['term'], f'es-wrd-{i:04d}'
    art = gender = fm = gram = ''
    if e['cat'] == 'noun':
        art, noun = split_article(t)
        gender = o.get('g') or ('f' if art in ('la', 'las') else 'm')
        if art in ('los', 'las'):
            sing, pl = '—', t
        else:
            sing = t
            if o.get('pl') == '—':
                pl = '—'
            elif o.get('pl') == 'same':
                pl = ('las ' if gender == 'f' else 'los ') + noun
            elif 'pl' in o:
                pl = o['pl']
            else:
                pl = ('las ' if gender == 'f' else 'los ') + noun_plural(noun)
        fm = '' if pl in ('—', t) else pl
        al = [x for x in {noun, pl.split(' ', 1)[-1] if pl != '—' else ''} if x]
        forms[wid] = {'t': 'noun', 'h': ['Singular', 'Plural'], 'r': [['', sing, pl]], 'x': [{'m': 'Masculine', 'f': 'Feminine'}[gender] + (' (el in the singular)' if gender == 'f' and art == 'el' else '')], 'all': sorted(al)}
    elif e['cat'] == 'adjective':
        a4 = adj_forms(t, o)
        forms[wid] = {'t': 'adj', 'h': ['Singular', 'Plural'], 'r': [['masculino', a4[0], a4[2]], ['femenino', a4[1], a4[3]]], 'x': [], 'all': sorted(set(a4))}
        if len(set(a4)) > 1:
            fm = ', '.join(dict.fromkeys(a4))
    elif e['cat'] == 'verb':
        b, rf, tail = base(t)
        pr, pt, im, fu, pp = present(b, o), preterite(b, o), imperfect(b, o), future(b, o), participle(b, o)

        def full(k, f):
            if f == '—':
                return '—'
            if rf and not f.startswith(REFL[k] + ' '):
                f = REFL[k] + ' ' + f
            return f + (tail if not f.endswith(tail) else '')
        rowsv = [[PRON[k], full(k, pr[k]), full(k, pt[k]), full(k, im[k]), full(k, fu[k])] for k in range(6)]
        forms[wid] = {'t': 'verb', 'h': ['Presente', 'Indefinido', 'Imperfecto', 'Futuro'], 'r': rowsv,
                      'x': ['Participio: ' + pp + (tail or '') + ' (' + full(0, HABER[0] + ' ' + pp) + ')'],
                      'all': sorted({w.split(' ')[-1] if not tail else w for x in pr + pt + im + fu + [pp] for w in [x] if w != '—'})}
        fm = ', '.join(full(k, pr[k]) for k in range(3)) + ' …; ' + full(0, pt[0]) + '; ' + full(0, HABER[0] + ' ' + pp)
    r.update(term=t, language='es', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], article=art, gender=gender, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='es_ES', id=wid, tags=f"es word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Spanish', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('es/vocabulary/decks/es-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('es/vocabulary/decks/es-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('Spanish deck', len(rows), 'words', dict(Counter(e['cat'] for e in E)), 'tables', len(forms))
