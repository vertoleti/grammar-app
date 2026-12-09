"""Builds gap sentences ("words in context") for each language from the deck examples and the reading texts.
A word is found in a sentence through its full list of forms (tools/build_forms.py), so inflected forms count.
Writes ru/vocabulary/decks/ru-cloze.json, de/vocabulary/decks/de-cloze.json and tr/vocabulary/decks/tr-cloze.json:
  [ { "id": card id, "s": sentence with ___, "a": the missing form, "en": translation or "", "src": "deck"|"text", "cat": category, "lv": level } ]
Run after build_forms.py: python3 tools/build_cloze.py"""
import json, re, subprocess
from build_forms import rows

STRESS = '́'
WORD = re.compile(r"[\ẃ’'-]+", re.U)


def norm(w):
    return w.replace(STRESS, '').lower().replace('ё', 'е').replace('’', "'").replace('ʼ', "'")


def texts(path):
    js = open(path, encoding='utf-8').read()
    out = subprocess.run(['node', '-e', 'const window={};' + js + ';console.log(JSON.stringify(window.TEXTS))'], capture_output=True, text=True).stdout
    return json.loads(out)


def split_sents(p):
    return [s for s in re.split(r'(?<=[.!?…»“”])\s+(?=[«„"“–—¿¡A-ZÄÖÜÇĞİŞÈÀÁÉÍÓÚÑА-ЯЁІЇЄҐÄÖÅ])', p) if s]


def build(lang, decks, forms_path, text_paths, out_path):
    K = (lambda w: w.replace(STRESS, '')) if lang == 'de' else (lambda w: w.replace('İ', 'i').replace('I', 'ı').lower().replace('’', "'")) if lang == 'tr' else norm   # German: case matters (Abend vs abends)
    cards = [c for d in decks for c in rows(d) if c.get('id')]
    forms = json.load(open(forms_path, encoding='utf-8'))
    index = {}   # form -> card ids
    for c in cards:
        if c['kind'] != 'word': continue
        fs = set(forms.get(c['id'], {}).get('all', []))
        head = c['term'].replace(STRESS, '')
        if c['category'] == 'noun' and lang in ('de', 'it', 'fr', 'es'): head = re.sub(r"^l[’']", '', head.split(' ', 1)[-1])
        fs.add(head)
        for f in fs:
            if ' ' in f: continue
            index.setdefault(K(f), set()).add(c['id'])
    byid = {c['id']: c for c in cards}
    items, seen = [], set()
    W = re.compile(r'\w+', re.U) if lang in ('it', 'fr', 'es') else WORD   # Italian and French: l’amico, l’ami are two words

    def add(cid, sent, tok, en, src):
        key = (cid, sent)
        if key in seen: return
        seen.add(key)
        c = byid[cid]
        s = re.sub(r'(?<!\w)' + re.escape(tok) + r'(?!\w)', '___', sent, count=1) if lang in ('it', 'fr', 'es') else sent.replace(tok, '___', 1)
        if '___' not in s: return
        items.append({'id': cid, 's': s, 'a': tok, 'en': en, 'src': src, 'cat': c['category'], 'lv': c['cefr'].upper()})

    for c in cards:
        ex = re.sub(r'<[^>]+>', '', c['example_target'] or '').strip()
        if not ex: continue
        en = re.sub(r'<[^>]+>', '', c['example_en'] or '').strip()
        if c['kind'] == 'phrase' or ' ' in c['term'].replace(STRESS, '').strip('!?.…'):
            t = c['term'].replace(STRESS, '').rstrip('!?.…').replace(' …', '').strip()
            i = ex.lower().find(t.lower())
            if t and i >= 0 and c['kind'] == 'phrase': add(c['id'], ex, ex[i:i + len(t)], en, 'deck')
            if c['kind'] == 'phrase': continue
        for tok in W.findall(ex):
            if c['id'] in index.get(K(tok), ()):
                add(c['id'], ex, tok, en, 'deck'); break
    for tp in text_paths:
        for t in texts(tp):
            for para in t['p']:
                txt = para[0] if isinstance(para, list) else para
                for sent in split_sents(txt):
                    if len(sent) > 160: continue
                    for tok in W.findall(sent):
                        for cid in sorted(index.get(K(tok), ())):
                            if byid[cid]['category'] in ('noun', 'verb', 'adjective', 'adverb') and sum(1 for x in items if x['id'] == cid) < 4:
                                add(cid, sent, tok, '', 'text')
    json.dump(items, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(lang, 'gap sentences:', len(items), '| from texts:', sum(1 for x in items if x['src'] == 'text'), '| words covered:', len({x['id'] for x in items}))


def build_vi(decks, text_paths, out_path):
    """Vietnamese: words are one or more syllables written apart, and never inflect, so a word is found as a run of whole syllables."""
    import unicodedata
    N = lambda x: unicodedata.normalize('NFC', x)
    cards = [c for d in decks for c in rows(d) if c.get('id')]
    pat = {c['id']: re.compile(r'(?<![\w])(' + re.escape(N(c['term'])) + r')(?![\w])', re.I) for c in cards}
    items, seen, per = [], set(), {}

    def add(c, sent, m, en, src):
        key = (c['id'], sent)
        if key in seen or per.get(c['id'], 0) >= 4: return
        seen.add(key); per[c['id']] = per.get(c['id'], 0) + 1
        items.append({'id': c['id'], 's': sent[:m.start(1)] + '___' + sent[m.end(1):], 'a': m.group(1), 'en': en, 'src': src, 'cat': c['category'], 'lv': c['cefr'].upper()})

    for c in cards:
        ex = N(re.sub(r'<[^>]+>', '', c['example_target'] or '').strip())
        m = pat[c['id']].search(ex)
        if m: add(c, ex, m, re.sub(r'<[^>]+>', '', c['example_en'] or '').strip(), 'deck')
    # longer words first, so bệnh viện wins over viện
    # from the texts only words of two or more syllables: a single syllable may be part of a word the deck doesn’t have (lạnh in tủ lạnh)
    order = sorted([c for c in cards if c['category'] in ('noun', 'verb', 'adjective') and ' ' in c['term']], key=lambda c: -len(c['term']))
    for tp in text_paths:
        for t in texts(tp):
            for para in t['p']:
                for sent in split_sents(N(para[0] if isinstance(para, list) else para)):
                    if len(sent) > 160: continue
                    for c in order:
                        m = pat[c['id']].search(sent)
                        if m:
                            add(c, sent, m, '', 'text')
    json.dump(items, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('vi gap sentences:', len(items), '| from texts:', sum(1 for x in items if x['src'] == 'text'), '| words covered:', len({x['id'] for x in items}))


if __name__ == '__main__':
    build('ru', ['ru/vocabulary/decks/ru-core.tsv', 'ru/vocabulary/decks/ru-levels.tsv'], 'ru/vocabulary/decks/ru-forms.json', ['ru/reading/texts.js', 'ru/reading/series.js'], 'ru/vocabulary/decks/ru-cloze.json')
    build('de', ['de/vocabulary/decks/de-core.tsv'], 'de/vocabulary/decks/de-forms.json', ['de/reading/texts.js', 'de/reading/series.js'], 'de/vocabulary/decks/de-cloze.json')
    build('tr', ['tr/vocabulary/decks/tr-core.tsv'], 'tr/vocabulary/decks/tr-forms.json', ['tr/reading/texts.js', 'tr/reading/series.js'], 'tr/vocabulary/decks/tr-cloze.json')
    build_vi(['vi/vocabulary/decks/vi-core.tsv'], ['vi/reading/texts.js'], 'vi/vocabulary/decks/vi-cloze.json')
    build('it', ['it/vocabulary/decks/it-core.tsv'], 'it/vocabulary/decks/it-forms.json', ['it/reading/texts.js'], 'it/vocabulary/decks/it-cloze.json')
    build('fr', ['fr/vocabulary/decks/fr-core.tsv'], 'fr/vocabulary/decks/fr-forms.json', ['fr/reading/texts.js'], 'fr/vocabulary/decks/fr-cloze.json')
    build('uk', ['uk/vocabulary/decks/uk-core.tsv'], 'uk/vocabulary/decks/uk-forms.json', ['uk/reading/texts.js'], 'uk/vocabulary/decks/uk-cloze.json')
    build('fi', ['fi/vocabulary/decks/fi-core.tsv'], 'fi/vocabulary/decks/fi-forms.json', ['fi/reading/texts.js'], 'fi/vocabulary/decks/fi-cloze.json')
    build('es', ['es/vocabulary/decks/es-core.tsv'], 'es/vocabulary/decks/es-forms.json', ['es/reading/texts.js'], 'es/vocabulary/decks/es-cloze.json')
