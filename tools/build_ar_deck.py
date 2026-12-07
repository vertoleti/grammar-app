"""Builds the Arabic flashcard deck from tools/ar_deck.txt:
  ar/vocabulary/decks/ar-core.tsv   the cards (same columns as the other decks)
  ar/vocabulary/decks/ar-forms.json the form tables shown on a card, and every form for the word lookup
Run: python3 tools/build_ar_deck.py"""
import json, os, re

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
CAT = {'noun': 'noun', 'adj': 'adjective', 'verb': 'verb', 'phrase': 'phrase'}
FORMS = {'I': 'form I', 'II': 'form II', 'III': 'form III', 'IV': 'form IV', 'V': 'form V', 'VI': 'form VI', 'VII': 'form VII', 'VIII': 'form VIII', 'X': 'form X', 'Q': 'four-letter root'}
MARKS = re.compile('[ً-ْٰ]')


def entries():
    theme = None
    for n, line in enumerate(open('tools/ar_deck.txt', encoding='utf-8'), 1):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        if line.startswith('@theme '):
            theme = line[7:].strip(); continue
        f = [x.strip() for x in line.split('|')]
        if len(f) != 7:
            raise SystemExit(f'line {n}: expected 7 fields, got {len(f)}: {line}')
        cat, term, mean, opts, lv, ex, exen = f
        o = {}
        m = re.match(r'([mf])(?:\s+|$)', opts)
        if m:
            o['g'] = m.group(1); opts = opts[m.end():]
        for k, v in re.findall(r'([a-z]+)=(.*?)(?=\s+[a-z]+=|$)', opts):
            o[k] = v.strip()
        if cat not in CAT:
            raise SystemExit(f'line {n}: unknown category {cat}')
        if lv not in ('A1', 'A2', 'B1', 'B2', 'C1'):
            raise SystemExit(f'line {n}: bad level {lv}')
        yield dict(cat=CAT[cat], term=term, mean=mean, o=o, lv=lv, ex=ex, exen=exen, theme=theme, line=n)


def split4(o, k, e):
    v = [x.strip() for x in o.get(k, '').split(',')]
    if len(v) != 4 or not all(v):
        raise SystemExit(f"line {e['line']}: {e['term']}: {k}= needs four forms")
    return v


E = list(entries())
os.makedirs('ar/vocabulary/decks', exist_ok=True)
rows, forms, seen = [], {}, set()
for i, e in enumerate(E, 1):
    key = (e['term'], e['cat'])
    if key in seen:
        raise SystemExit(f"line {e['line']}: {e['term']} twice")
    seen.add(key)
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['o'], e['term'], f'ar-wrd-{i:04d}'
    fm = gram = gen = ''
    if e['cat'] == 'noun':
        gen = {'m': 'masculine', 'f': 'feminine'}.get(o.get('g'), '')
        if not gen:
            raise SystemExit(f"line {e['line']}: {t}: noun needs m or f")
        pl = o.get('pl', '')
        fm = pl
        forms[wid] = {'t': 'noun', 'h': ['مُفْرَد · singular', 'جَمْع · plural'], 'r': [['مُذَكَّر · m.' if gen == 'masculine' else 'مُؤَنَّث · f.', t, pl or '—']], 'x': [], 'all': sorted({t, pl} - {''})}
    elif e['cat'] == 'adjective':
        f = [x.strip() for x in o.get('f', '').split(',')]
        if len(f) != 3 or not all(f):
            raise SystemExit(f"line {e['line']}: {t}: f= needs three forms")
        fm = ', '.join(f)
        forms[wid] = {'t': 'adj', 'h': ['مُفْرَد · singular', 'جَمْع · plural'], 'r': [['مُذَكَّر · m.', t, f[1]], ['مُؤَنَّث · f.', f[0], f[2]]], 'x': [], 'all': sorted({t, *f})}
    elif e['cat'] == 'verb':
        past, pres = split4(o, 'past', e), split4(o, 'pres', e)
        fo = o.get('f', '')
        if fo not in FORMS:
            raise SystemExit(f"line {e['line']}: {t}: f= must be one of {', '.join(FORMS)}")
        root = o.get('root', '').replace('-', ' ')
        vn = o.get('vn', '')
        gram = FORMS[fo]
        fm = f'{pres[1]}; {vn}' if vn else pres[1]
        rws = [['أَنَا', past[0], pres[0]], ['هُوَ', past[1], pres[1]], ['هِيَ', past[2], pres[2]], ['هُمْ', past[3], pres[3]]]
        x = [f'{gram} · root {root}' if root else gram]
        if vn:
            x.append(f'مَصْدَر · verbal noun: {vn}')
        forms[wid] = {'t': 'verb', 'h': ['مَاضٍ · past', 'مُضَارِع · present'], 'r': rws, 'x': x, 'all': sorted({t.split()[0], *past, *pres, *([vn] if vn else [])})}
    r.update(term=t, language='ar', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], gender=gen, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='ar_SA', id=wid,
             tags=f"ar {'phrase' if e['cat'] == 'phrase' else 'word'} {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Arabic', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('ar/vocabulary/decks/ar-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('ar/vocabulary/decks/ar-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
themes, lv = {}, {}
for e in E:
    themes[e['theme']] = themes.get(e['theme'], 0) + 1
    lv[e['lv']] = lv.get(e['lv'], 0) + 1
print(f'{len(rows)} cards, {len(forms)} form tables;', ', '.join(f'{k} {v}' for k, v in themes.items()), '|', lv)
