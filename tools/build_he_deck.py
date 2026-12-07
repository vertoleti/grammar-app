"""Builds the Hebrew flashcard deck from tools/he_deck.txt:
  he/vocabulary/decks/he-core.tsv   the cards (same columns as the other decks)
  he/vocabulary/decks/he-forms.json the form tables shown on a card, and every form for the word lookup
Run: python3 tools/build_he_deck.py"""
import json, os, re

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
CAT = {'noun': 'noun', 'adj': 'adjective', 'verb': 'verb', 'phrase': 'phrase'}
BIN = {'paal': 'פעל · pa’al', 'piel': 'פיעל · pi’el', 'hifil': 'הפעיל · hif’il', 'hitpael': 'התפעל · hitpa’el', 'nifal': 'נפעל · nif’al', 'pual': 'פועל · pu’al', 'hufal': 'הופעל · huf’al'}


def entries():
    theme = None
    for n, line in enumerate(open('tools/he_deck.txt', encoding='utf-8'), 1):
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
        for tok in re.findall(r'(\w+)=(\S+)|\b([mf])\b', opts):
            if tok[0]: o[tok[0]] = tok[1]
            else: o['g'] = tok[2]
        yield dict(cat=CAT[cat], term=term, mean=mean, o=o, lv=lv, ex=ex, exen=exen, theme=theme, line=n)


def split4(o, k, e):
    v = [x.strip() for x in o.get(k, '').split(',')]
    if len(v) != 4 or not all(v):
        raise SystemExit(f"line {e['line']}: {e['term']}: {k}= needs four forms")
    return v


E = list(entries())
os.makedirs('he/vocabulary/decks', exist_ok=True)
rows, forms, seen = [], {}, set()
for i, e in enumerate(E, 1):
    if e['term'] in seen:
        raise SystemExit(f"line {e['line']}: {e['term']} twice")
    seen.add(e['term'])
    r = dict.fromkeys(COLS, '')
    o, t, wid = e['o'], e['term'], f'he-wrd-{i:04d}'
    fm = gram = gen = ''
    if e['cat'] == 'noun':
        gen = {'m': 'masculine', 'f': 'feminine'}.get(o.get('g'), '')
        if not gen:
            raise SystemExit(f"line {e['line']}: {t}: noun needs m or f")
        pl = o.get('pl', '')
        fm = pl
        forms[wid] = {'t': 'noun', 'h': ['יחיד · singular', 'רבים · plural'], 'r': [['זכר · m.' if gen == 'masculine' else 'נקבה · f.', t, pl]], 'x': [], 'all': sorted({t, pl} - {''})}
    elif e['cat'] == 'adjective':
        f = [x.strip() for x in o.get('f', '').split(',')]
        if len(f) != 3:
            raise SystemExit(f"line {e['line']}: {t}: f= needs three forms")
        fm = ', '.join(f)
        forms[wid] = {'t': 'adj', 'h': ['יחיד · singular', 'רבים · plural'], 'r': [['זכר · m.', t, f[1]], ['נקבה · f.', f[0], f[2]]], 'x': [], 'all': sorted({t, *f})}
    elif e['cat'] == 'verb':
        pres, past, fut = split4(o, 'pres', e), split4(o, 'past', e), split4(o, 'fut', e)
        b = o.get('b', '')
        if b not in BIN:
            raise SystemExit(f"line {e['line']}: {t}: b= must be one of {', '.join(BIN)}")
        root = o.get('root', '').replace('-', '־')
        gram = BIN[b]
        fm = f'{pres[0]}, {pres[1]}; {past[1]}; {fut[1]}'
        rws = [['אני', f'{pres[0]} / {pres[1]}', past[0], fut[0]], ['הוא', pres[0], past[1], fut[1]], ['היא', pres[1], past[2], fut[2]], ['הם', pres[2], past[3], fut[3]], ['הן', pres[3], past[3], fut[3]]]
        forms[wid] = {'t': 'verb', 'h': ['הווה · present', 'עבר · past', 'עתיד · future'], 'r': rws,
                      'x': [f'{gram} · שורש · root {root}' if root else gram], 'all': sorted({t, *pres, *past, *fut})}
    r.update(term=t, language='he', kind='phrase' if e['cat'] == 'phrase' else 'word', category=e['cat'], gender=gen, forms=fm, grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], voice='he_IL', id=wid,
             tags=f"he {'phrase' if e['cat'] == 'phrase' else 'word'} {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(str(r[c]).replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Hebrew', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('he/vocabulary/decks/he-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
json.dump(forms, open('he/vocabulary/decks/he-forms.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
themes = {}
for e in E: themes[e['theme']] = themes.get(e['theme'], 0) + 1
print(f'{len(rows)} cards, {len(forms)} form tables;', ', '.join(f'{k} {v}' for k, v in themes.items()))
