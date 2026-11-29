"""Builds the Ukrainian vocabulary files from tools/uk_deck.txt:
  uk/vocabulary/decks/uk-core.tsv    the flashcard deck (same columns as the other decks)
  uk/vocabulary/decks/uk-forms.json  word tables: nouns (nominative and genitive, singular and plural),
                                     adjectives (four forms), verbs (present or perfective future, past, future)
Irregular forms come from the deck source (f=, pres=, pres6=, past=); regular ones are made here.
The "all" list also holds the usual case endings, so that lookup and the cloze builder find inflected words.
Run from the repo root:  python3 tools/build_uk_deck.py"""
import json, os, unicodedata as U
from collections import Counter

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)
PRON = ['я', 'ти', 'він, вона', 'ми', 'ви', 'вони']
BUDU = ['буду', 'будеш', 'буде', 'будемо', 'будете', 'будуть']
GEN = {'m': 'Чоловічий рід · masculine', 'f': 'Жіночий рід · feminine', 'n': 'Середній рід · neuter', 'pl': 'Тільки множина · plural only'}
HUSH = 'жчшщ'
SOFTEN = {'к': 'ц', 'г': 'з', 'х': 'с'}


def entries():
    seen = set()
    for l in open('tools/uk_deck.txt', encoding='utf-8'):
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
def noun_oblique(nom, gen, npl, g):
    """The usual singular and plural case endings, for lookup only (they are not shown)."""
    out = set()
    if g == 'f' and nom.endswith('а'):
        st = nom[:-1]
        loc = st[:-1] + SOFTEN[st[-1]] if st[-1] in SOFTEN else st
        out |= {st + 'у', st + 'ою', loc + 'і', st + 'о'}
    elif g == 'f' and nom.endswith('я'):
        st = nom[:-1]
        out |= {st + 'ю', st + ('єю' if st.endswith(('і', 'ї')) else 'ею'), st + ('ї' if st.endswith('і') else 'і')}
    elif g == 'f':
        out |= {nom + 'ю', gen}
    elif g == 'm' and gen and gen[-1] in 'ау':
        st = gen[:-1]
        out |= {st + 'ові', st + 'у', st + 'ом', st + 'і', st + 'е'}
    elif g == 'm' and gen and gen[-1] in 'яю':
        st = gen[:-1]
        out |= {st + 'еві', st + 'ю', st + 'ем', st + 'і'}
    elif g == 'n' and nom.endswith('о'):
        st = nom[:-1]
        out |= {st + 'у', st + 'ом', st + 'і'}
    elif g == 'n' and nom.endswith('е'):
        st = nom[:-1]
        out |= {st + 'ю', st + 'ем', st + 'і'}
    if npl and npl != '—' and npl[-1] in 'иіая':
        st, soft = npl[:-1], npl[-1] in 'ія'
        out |= {st + ('ям' if soft else 'ам'), st + ('ями' if soft else 'ами'), st + ('ях' if soft else 'ах')}
    return out


# ---------- verbs ----------
def present(inf, o):
    """Six present forms (or perfective future forms) of a verb without -ся."""
    if 'pres6' in o:
        return [x.strip() for x in o['pres6'].split(',')]
    if 'pres' in o:
        ya, ty = [x.strip() for x in o['pres'].split(',')]
    elif inf.endswith(('увати', 'ювати')):
        st = inf[:-5]
        v = 'ю' if inf.endswith('ювати') else 'у'
        ya, ty = st + v + 'ю', st + v + 'єш'
    elif inf.endswith(('ати', 'яти')):
        ya, ty = inf[:-2] + 'ю', inf[:-2] + 'єш'
    else:
        raise SystemExit('no present for ' + inf)
    base = ty[:-1]
    if ty.endswith(('еш', 'єш')):   # I дієвідміна
        return [ya, ty, base, base + 'мо', base + 'те', ya + 'ть']
    if ty.endswith(('иш', 'їш')):   # II дієвідміна
        st = ty[:-2]
        if len(ya) > 2 and ya[-2] == 'л' and ya[-3] in 'бпвмф':
            oni = ya[:-1] + 'ять'
        else:
            oni = st + ('ать' if st[-1] in HUSH else 'ять')
        return [ya, ty, base + 'ть', base + 'мо', base + 'те', oni]
    raise SystemExit('cannot conjugate ' + inf)


def past(inf, o):
    if 'past' in o:
        m, f = [x.strip() for x in o['past'].split(',')]
    else:
        m, f = inf[:-2] + 'в', inf[:-2] + 'ла'
    return [m, f, f[:-1] + 'о', f[:-1] + 'и']


E = list(entries())
os.makedirs('uk/vocabulary/decks', exist_ok=True)
rows, forms = [], {}
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['opts'], e['term'], f'uk-wrd-{i:04d}'
    gender = fm = gram = ''
    if e['cat'] == 'noun':
        gender = o.get('g', '')
        if gender not in GEN:
            raise SystemExit('noun without gender: ' + t)
        gen, npl, gpl = [x.strip() for x in o['f'].split(',')]
        nom = '—' if gender == 'pl' else t
        forms[wid] = {'t': 'noun', 'h': ['Однина', 'Множина'], 'r': [['Називний', nom, npl], ['Родовий', gen, gpl]], 'x': [GEN[gender]],
                      'all': sorted({x for x in [t, gen, npl, gpl] if x and x != '—'} | noun_oblique(t, gen, npl, gender))}
        fm = '; '.join(x for x in [gen, npl] if x != '—')
    elif e['cat'] == 'adjective':
        st, soft = t[:-2], t.endswith('ій')
        a4 = [t, st + ('я' if soft else 'а'), st + ('є' if soft else 'е'), st + 'і']
        sf = 'ь' if soft and st[-1] not in 'аеиіїоуяєю' else ''
        obl = {st + sf + 'ого', st + sf + 'ому', st + 'ім' if soft else st + 'им', st + 'ій', st + ('ю' if soft else 'у'), st + sf + 'ою', st + ('іх' if soft else 'их'), st + ('іми' if soft else 'ими'), st + sf + 'ої'}
        forms[wid] = {'t': 'adj', 'h': ['чол.', 'жін.', 'сер.', 'мн.'], 'r': [[''] + a4], 'x': [], 'all': sorted(set(a4) | obl)}
        fm = ', '.join(a4)
    elif e['cat'] == 'verb':
        refl = t.endswith('ся')
        inf = t[:-2] if refl else t
        add = (lambda x: x + 'ся') if refl else (lambda x: x)
        pf = o.get('asp') == 'pf'
        pr = [add(x) for x in present(inf, o)]
        if refl and pr[2][-3] in 'аеєиіїоуюя':   # він сміє + ся = сміється
            pr[2] = pr[2][:-2] + 'ться'
        pa = [add(x) for x in past(inf, o if 'past' in o else ({'past': 'був,була'} if inf == 'бути' else o))]
        mf = f'{pa[0]} / {pa[1]}'
        pcol = [mf, mf, mf, pa[3], pa[3], pa[3]]
        if inf == 'бути':
            fut = BUDU
        else:
            fut = [b + ' ' + t for b in BUDU]
        if pf:
            rv = [[PRON[k], pr[k], pcol[k]] for k in range(6)]
            h = ['Майбутній', 'Минулий']
        else:
            rv = [[PRON[k], pr[k], pcol[k], fut[k]] for k in range(6)]
            h = ['Теперішній', 'Минулий', 'Майбутній']
        asp = 'доконаний вид · perfective' if pf else 'недоконаний вид · imperfective'
        forms[wid] = {'t': 'verb', 'h': h, 'r': rv, 'x': [asp + (f' · pair: {o["pair"]}' if o.get('pair') else '')],
                      'all': sorted(set(pr + pa + ([] if inf != 'бути' else BUDU)) | {t})}
        fm = ', '.join(dict.fromkeys(pr[:2])) + ' …; ' + pa[0]
        gram = 'pf' if pf else ''
        r['partner_word'] = o.get('pair', '')
    r.update(term=t, language='uk', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], gender=gender, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='uk_UA', id=wid, tags=f"uk word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Ukrainian', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('uk/vocabulary/decks/uk-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('uk/vocabulary/decks/uk-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('Ukrainian deck', len(rows), 'words', dict(Counter(e['cat'] for e in E)), 'tables', len(forms))
