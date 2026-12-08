"""Builds the course pages for languages that have a written course (LANG/curriculum.js):
   LANG/course/        one unit (#u3) or one grammar lesson (#g09); shared/course.js
   LANG/checkpoint/    the checkpoint quiz that ends a unit and awards its badge; shared/multi.js (buildCheckpoint)
   LANG/pronunciation/ pronunciation sets (LANG/pronunciation/data.js); shared/pron.js
Run after tools/build_de.py (the checkpoint page is made from the daily mix page), then tools/topnav.py:
    python3 tools/build_course.py"""
import os, re

COURSES = ['de', 'he', 'fr', 'ru', 'ar', 'es', 'it']   # Russian lives at the root of the site: course/, checkpoint/, pronunciation/

HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="../../manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="../../icons/favicon-32.png">
<link rel="apple-touch-icon" href="../../icons/apple-touch-icon.png">
<script src="../../shared/progress.js"></script>
<script src="../../shared/voice.js"></script>
<script>window.GR_LANG='{lang}'</script>
<script src="../../shared/lang.js"></script>
<script src="../../shared/config.js"></script>
<script src="../../shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../shared/engine.css">
<link rel="stylesheet" href="../../shared/ui.css">
<style>:root{{--red:{color}}}</style>
<link rel="stylesheet" href="../../shared/theme.css">
<link rel="stylesheet" href="../../shared/extra.css">
{css}<link rel="stylesheet" href="../../shared/course.css">
</head>
<body>
<header class="top band tint">
  <div class="wrap">
    <nav class="topnav" aria-label="Page"><a class="back" href="{back}" aria-label="All exercises" title="All exercises"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><a class="guide" href="../grammar/" aria-label="Grammar guide" title="Grammar guide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg><span>Guide</span></a></nav>
    <div class="head">
      <div class="brand"><a class="m" href="{back}" aria-label="Back">{num}</a><div><h1>{h1}</h1><p class="sub">{sub}</p></div></div>
    </div>
  </div>
</header>
<main class="band">
  <div class="wrap" id="main"></div>
</main>
{scripts}
<script>try{{if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('../../sw.js',{{scope:'../../'}}).catch(()=>{{}}))}}catch(e){{}}</script>
</body>
</html>
'''


def write(path, html):
    if os.path.dirname(path): os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('built', path)


def build(lang):
    base, up = ('', '../') if lang == 'ru' else (lang + '/', '../../')   # the language folder, and the way back to the site root
    R = up + 'shared/'
    H = HEAD.replace('../../', up)
    cat = 'catalog.js' if lang == 'ru' else f'catalog-{lang}.js'
    # unit and lesson page
    write(f'{base}course/index.html', H.format(
        title='Course', desc='Units and grammar lessons', lang=lang, color='#1b1b1f', css='<link rel="stylesheet" href="../../shared/guide.css">\n',
        back='../#course', num='§', h1='Course', sub='units and lessons',
        scripts='\n'.join(f'<script src="{s}"></script>' for s in [R + 'levels.js', R + cat, R + 'coach.js', '../curriculum.js', '../reading/texts.js', '../reading/series.js',
                                                                      '../reading/course.js', '../phrases/data.js', '../writing/tasks.js', '../pronunciation/data.js', R + 'curric.js', R + 'course.js', R + 'lookup.js'])))
    # pronunciation sets
    write(f'{base}pronunciation/index.html', H.format(
        title='Pronunciation', desc='Sounds, stress and speaking practice', lang=lang, color='#8d5b2d', css='',
        back='../#course', num='◉', h1='Pronunciation', sub='listen, compare, speak',
        scripts='\n'.join(f'<script src="{s}"></script>' for s in [R + 'levels.js', R + 'coach.js', R + 'speech.js', 'data.js', R + 'pron.js'])))
    # checkpoint: the daily mix page with the checkpoint builder, without level, topic and size controls
    mix = open(f'{base}mix/index.html', encoding='utf-8').read()
    h = mix.replace('<title>Daily mix</title>', '<title>Checkpoint</title>')
    h = re.sub(r'<h1>[^<]*</h1><p class="sub">[^<]*', '<h1>Checkpoint</h1><p class="sub">pass with 75% to earn the unit’s badge', h, count=1)
    h = re.sub(r'(<a class="back" href=")[^"]*"', r'\1../#course"', h, count=1)
    h = h.replace('<p class="home"><a href="../">', '<p class="home"><a href="../#course">', 1)   # before tools/topnav.py turns it into the back button
    h = h.replace(f'<script src="{R}lines.js"></script>', f'<script src="{R}lines.js"></script>\n<script src="../curriculum.js"></script>\n<script src="{R}curric.js"></script>', 1)
    h = h.replace('<script>buildMix()</script>', '<script>buildCheckpoint()</script>')
    h = h.replace('</style>', '</style>\n<style>#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>\n<link rel="stylesheet" href="' + R + 'course.css">', 1)
    h = re.sub(r'<section class="band ref">.*?</section>\n', '', h, count=1, flags=re.S)
    assert 'buildCheckpoint()' in h and 'curric.js' in h
    write(f'{base}checkpoint/index.html', h)


if __name__ == '__main__':
    for lang in COURSES:
        build(lang)
