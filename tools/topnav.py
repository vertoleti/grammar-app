"""Exercise page headers: a back button on the left and a Grammar guide link on the right, above the title,
on a flat band in the page's accent colour (class "tint", styled in shared/theme.css).

    python3 tools/topnav.py            # convert every page that still has the old breadcrumb line
    from topnav import apply           # builders run their output through apply()
"""
import pathlib, re, sys

BACK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
HOME_RE = re.compile(r'<p class="home"><a href="([^"]*)">← All exercises</a> · <a href="([^"]*)">Grammar guide</a></p>')
ACCENT_RE = re.compile(r'<style>:root\{--red:(#[0-9a-fA-F]{3,8})\}</style>')


def nav(back, guide):
    return (f'<nav class="topnav" aria-label="Page"><a class="back" href="{back}" aria-label="All exercises" title="All exercises">{BACK_SVG}</a>'
            f'<a class="guide" href="{guide}">Grammar guide</a></nav>')


def apply(html):
    m = HOME_RE.search(html)
    if not m or '<header class="top band">\n  <div class="wrap">' not in html:
        return html
    html = HOME_RE.sub('', html, count=1)
    html = html.replace('<header class="top band">\n  <div class="wrap">',
                        '<header class="top band tint">\n  <div class="wrap">\n    ' + nav(m.group(1), m.group(2)), 1)
    a = ACCENT_RE.search(html)
    if a:  # browser bar in the band's colour
        html = html.replace('<meta name="theme-color" content="#f6f6f4">', f'<meta name="theme-color" content="{a.group(1)}">', 1)
    return html


if __name__ == '__main__':
    root = pathlib.Path(__file__).resolve().parent.parent
    n = 0
    for p in sorted(root.glob('**/index.html')):
        if 'tools' in p.parts or 'node_modules' in p.parts:
            continue
        s = p.read_text(encoding='utf-8')
        t = apply(s)
        if t != s:
            p.write_text(t, encoding='utf-8'); n += 1
    print('converted', n, 'pages', file=sys.stderr)
