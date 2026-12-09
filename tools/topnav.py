"""Exercise page headers: a back button, the title and a Grammar guide button in one row, on a flat band
in the colour of the exercise type (class "tint", styled in shared/theme.css).

The colour comes from the page's entry in shared/catalog*.js ("c", set by type in tools/build_catalog.js).
Run this after any build_*.py and after node tools/build_catalog.js:

    python3 tools/topnav.py
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BACK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
BOOK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg>'
HOME_RE = re.compile(r'<p class="home"><a href="([^"]*)">← All exercises</a> · <a href="([^"]*)">Grammar guide</a></p>')
NAV_RE = re.compile(r'<nav class="topnav"[^>]*><a class="back" href="([^"]*)"[^>]*>.*?</a><a class="guide" href="([^"]*)"[^>]*>.*?</a></nav>', re.S)
ACCENT_RE = re.compile(r'<style>:root\{--red:(#[0-9a-fA-F]{3,8})\}</style>')
LANGS = {'de': 'catalog-de.js', 'tr': 'catalog-tr.js', 'vi': 'catalog-vi.js', 'it': 'catalog-it.js', 'fr': 'catalog-fr.js', 'uk': 'catalog-uk.js', 'fi': 'catalog-fi.js', 'es': 'catalog-es.js', 'he': 'catalog-he.js', 'ar': 'catalog-ar.js'}
# pages that are not in a catalog: daily mix, reviews, tests and the dictionary
EXTRA_TYPE = {'mix': 'tests', 'review': 'tests', 'placement': 'tests', 'analysis': 'tests', 'exam': 'tests', 'dictionary': 'words', 'checkpoint': 'tests', 'pronunciation': 'skills'}
_cat = {}


def catalog(lang):
    if lang not in _cat:
        f = ROOT / 'shared' / LANGS.get(lang, 'catalog.js')
        s = f.read_text(encoding='utf-8')
        _cat[lang] = json.loads(s[s.index('['):s.rindex(']') + 1])
    return _cat[lang]


def type_colours():
    out = {}
    for lang in ['ru', *LANGS]:
        for e in catalog(lang):
            if e.get('type'):
                out[e['type']] = e['c']
    return out


def colour_for(path):
    """path relative to the repo root, e.g. 'de/genus/index.html' or 'ru/cases/index.html'."""
    parts = pathlib.PurePosixPath(str(path).replace('\\', '/')).parts
    lang, rest = (parts[0], parts[1:]) if parts and (parts[0] in LANGS or parts[0] == 'ru') else ('ru', parts)
    if not rest:
        return None
    folder = rest[0]
    for e in catalog(lang):
        if e.get('href') == folder + '/':
            return e.get('c')
    t = EXTRA_TYPE.get(folder)
    return type_colours().get(t) if t else None


def nav(back, guide):
    return (f'<nav class="topnav" aria-label="Page"><a class="back" href="{back}" aria-label="All exercises" title="All exercises">{BACK_SVG}</a>'
            f'<a class="guide" href="{guide}" aria-label="Grammar guide" title="Grammar guide">{BOOK_SVG}<span>Guide</span></a></nav>')


VOICE_RE = re.compile(r'(<script src="((?:\.\./)*)shared/progress\.js"></script>\n?)')


def voice(html):
    """Every page with progress.js also loads shared/voice.js (reading aloud, the speaker button)."""
    if 'shared/voice.js' in html:
        return html
    return VOICE_RE.sub(lambda m: m.group(1) + ('' if m.group(1).endswith('\n') else '\n') + f'<script src="{m.group(2)}shared/voice.js"></script>\n', html, count=1)


def apply(html, path=None):
    html = voice(html)
    m = HOME_RE.search(html)
    if m and '<header class="top band">\n  <div class="wrap">' in html:
        html = HOME_RE.sub('', html, count=1)
        html = html.replace('<header class="top band">\n  <div class="wrap">',
                            '<header class="top band tint">\n  <div class="wrap">\n    ' + nav(m.group(1), m.group(2)), 1)
    n = NAV_RE.search(html)
    if n:
        html = html[:n.start()] + nav(n.group(1), n.group(2)) + html[n.end():]
    if 'class="top band tint"' not in html:
        return html
    c = colour_for(path) if path else None
    a = ACCENT_RE.search(html)
    if c and a:
        html = html[:a.start()] + '<style>:root{--red:%s}</style>' % c + html[a.end():]
    elif c:
        html = html.replace('<link rel="stylesheet" href="', '<style>:root{--red:%s}</style>\n<link rel="stylesheet" href="' % c, 1)
    # the band is plain white (dark surface in dark mode), so the browser bar matches the page, not the accent
    html = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#ffffff">', html, count=1)
    return html


if __name__ == '__main__':
    n = 0
    for p in sorted(ROOT.glob('**/index.html')):
        rel = p.relative_to(ROOT)
        if rel.parts[0] in ('tools', 'node_modules', '.git'):
            continue
        s = p.read_text(encoding='utf-8')
        t = apply(s, rel.as_posix())
        if t != s:
            p.write_text(t, encoding='utf-8'); n += 1
    print('updated', n, 'pages', file=sys.stderr)
