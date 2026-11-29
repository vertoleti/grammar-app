"""Builds the Vietnamese vocabulary files from tools/vi_deck.txt:
  vi/vocabulary/decks/vi-core.tsv    the flashcard deck (same columns as the other decks)
  vi/vocabulary/decks/vi-forms.json  word tables (Vietnamese words don't inflect, so this is empty)
  vi/thanhdieu/data.js               the tone drill: each one-syllable word in its example sentence, with all six tones
Run from the repo root:  python3 tools/build_vi_deck.py"""
import json, os, re, unicodedata as U

COLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register',
        'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'tags']
NFC = lambda s: U.normalize('NFC', s)


def entries():
    seen = set()
    for l in open('tools/vi_deck.txt', encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'):
            continue
        f = [NFC(x.strip()) for x in l.split('|')] + [''] * 8
        term, cat, mean, ex, exen, lv, theme, note = f[:8]
        if term in seen:
            raise SystemExit('duplicate ' + term)
        seen.add(term)
        yield dict(term=term, cat=cat, mean=mean, ex=ex, exen=exen, lv=lv, theme=theme, note=note)


E = list(entries())
os.makedirs('vi/vocabulary/decks', exist_ok=True)
rows = []
for i, e in enumerate(E, 1):
    r = dict.fromkeys(COLS, '')
    gram = e['note'] if e['note'].startswith('classifier') or e['note'].startswith('counted') else ''
    r.update(term=e['term'], language='vi', kind='word' if ' ' not in e['term'] or e['cat'] != 'phrase' else 'phrase', category=e['cat'], grammar=gram,
             meaning_en=e['mean'], example_target=e['ex'], example_en=e['exen'], cefr=e['lv'], notes='' if gram else e['note'], voice='vi_VN',
             id=f'vi-wrd-{i:04d}', tags=f"vi word {e['theme']} {e['lv'].lower()}")
    rows.append('\t'.join(r[c].replace('\t', ' ') for c in COLS))
head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::Vietnamese', '#guid column:24', '#tags column:25', '#columns:' + '\t'.join(COLS)]
open('vi/vocabulary/decks/vi-core.tsv', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
open('vi/vocabulary/decks/vi-forms.json', 'w').write('{}\n')
print('Vietnamese deck', len(rows), 'words')

# ---------- tone drill ----------
TONES = [('ngang', ''), ('huyen', '̀'), ('sac', '́'), ('hoi', '̉'), ('nga', '̃'), ('nang', '̣')]
TMARKS = {m for _, m in TONES if m}
VOW = set('aeiouy')


def tone_of(w):
    d = U.normalize('NFD', w)
    for k, m in TONES[1:]:
        if m in d:
            return k
    return 'ngang'


def tone_pos(base):
    """Index (in the NFD base without tone) of the letter that carries the tone, by the usual (old-style) rules."""
    d = base
    letters = [(i, c) for i, c in enumerate(d) if not U.combining(c)]
    low = ''.join(c.lower() for _, c in letters)
    marks = {}
    for i, c in enumerate(d):
        if U.combining(c):
            j = max(k for k, _ in letters if k < i); marks.setdefault(j, set()).add(c)
    vow = [n for n, (i, c) in enumerate(letters) if c.lower() in VOW]
    if not vow:
        return None
    # u after q and i after g (before another vowel) belong to the consonant
    if low.startswith('qu') and 1 in vow: vow.remove(1)
    if low.startswith('gi') and 1 in vow and len(vow) > 1: vow.remove(1)
    cluster = vow
    quality = [n for n in cluster if letters[n][0] in marks and marks[letters[n][0]] & {'̂', '̆', '̛'}]
    if quality:
        n = quality[-1]
    elif cluster[-1] < len(letters) - 1:
        n = cluster[-1]
    elif len(cluster) >= 3:
        n = cluster[1]
    elif len(cluster) == 2:
        n = cluster[0]
    else:
        n = cluster[0]
    return letters[n][0]


def with_tone(word, mark):
    d = U.normalize('NFD', word)
    base = ''.join(c for c in d if c not in TMARKS)
    pos = tone_pos(base)
    if pos is None:
        return None
    # insert after the letter and any of its quality marks
    j = pos + 1
    while j < len(base) and U.combining(base[j]):
        j += 1
    return NFC(base[:j] + mark + base[j:])


NAMES = {'ngang': 'ngang · level (a)', 'huyen': 'huyền · falling (à)', 'sac': 'sắc · rising (á)', 'hoi': 'hỏi · dipping (ả)', 'nga': 'ngã · broken rising (ã)', 'nang': 'nặng · heavy, low (ạ)'}
USE = {'ngang': 'no mark: a level, middle tone', 'huyen': 'grave accent: low and falling', 'sac': 'acute accent: high and rising', 'hoi': 'hook above: dips, then rises (in the south it sounds like ngã)',
       'nga': 'tilde: rises with a break in the voice', 'nang': 'dot below: low, short and heavy'}
items, used = [], set()
for e in E:
    w = e['term']
    if ' ' in w or not re.fullmatch(r'[^\W\d_]+', w) or e['cat'] == 'number':
        continue
    syl = e['ex'].split(' ')
    hits = [k for k, s in enumerate(syl) if re.sub(r'[^\w]', '', s).lower() == w.lower()]
    if len(hits) != 1:
        continue
    k = hits[0]
    tok = syl[k]
    m = re.match(r'^(\W*)(\w+)(\W*)$', tok)
    if not m:
        continue
    pre, core, post = m.groups()
    cap = core[0].isupper()
    forms = []
    for t, mk in TONES:
        f = with_tone(core.lower(), mk)
        if f is None:
            break
        forms.append(f[0].upper() + f[1:] if cap else f)
    if len(forms) != 6 or len(set(forms)) != 6:
        continue
    t = tone_of(core)
    a = [x for x, _ in TONES].index(t)
    if NFC(forms[a]) != NFC(core):
        continue                      # the tone rule didn’t reproduce the real spelling: skip rather than risk a wrong option
    sent = ' '.join(syl[:k] + [pre + '___' + post] + syl[k + 1:])
    if sent in used:
        continue
    used.add(sent)
    items.append('|'.join([t, sent, e['exen'], e['mean'], ';'.join(x for x, _ in TONES), t, ';'.join(forms), '', 'tone_' + t, '', '', e['lv']]))

RULES = {k: [NAMES[k].split(' · ')[0] + ': ' + NAMES[k].split(' · ')[1], f'{USE[k][0].upper() + USE[k][1:]}. Every syllable has one of six tones, and the tone changes the meaning: ma (ghost), mà (but), má (mother, cheek), mả (grave), mã (horse, code), mạ (rice seedling).', ex]
         for k, ex in [('ngang', 'Tôi ăn cơm.'), ('huyen', 'Bà tôi ở quê.'), ('sac', 'Mẹ tôi nấu cá.'), ('hoi', 'Bạn hỏi gì?'), ('nga', 'Tôi nghĩ vậy.'), ('nang', 'Cảm ơn bạn.')]}
head = """/* Thanh điệu · Tones. Generated by tools/build_vi_deck.py from the example sentences in tools/vi_deck.txt. */
buildLine({
  id: 'vi-thanh', step1: 'Which tone?', step1Short: 'Tone', scoreLabel: 'Tones right', keepOrder1: true, parallel: true, labels: true,
  kinds: %s,
  topics: %s,
  levels: { ngang: 'A1', huyen: 'A1', sac: 'A1', hoi: 'A1', nga: 'A1', nang: 'A1' },
  opts: %s,
  rules: %s,
  fnote: q => `${q.hint}: ${q.forms[q.a2]}.`,
  data: `
""" % (json.dumps([k for k, _ in TONES]),
       json.dumps({k: NAMES[k].split(' · ')[0] + ' · ' + {'ngang': 'Level tone', 'huyen': 'Falling tone', 'sac': 'Rising tone', 'hoi': 'Dipping tone', 'nga': 'Broken tone', 'nang': 'Heavy tone'}[k] for k, _ in TONES}, ensure_ascii=False),
       json.dumps({k: {'name': NAMES[k], 'use': USE[k]} for k, _ in TONES}, ensure_ascii=False),
       json.dumps(RULES, ensure_ascii=False))
os.makedirs('vi/thanhdieu', exist_ok=True)
open('vi/thanhdieu/data.js', 'w', encoding='utf-8').write(head + '\n'.join(items) + '\n`\n});\n')
from collections import Counter
print('tone drill', len(items), dict(Counter(x.split('|')[0] for x in items)))
