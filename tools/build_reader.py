"""Builds the Read & listen page (<lang>/reader/, and reader/ for Russian) for every language with graded texts.
Behaviour: shared/lr.js (words, library) and shared/reader.js (the reader); styles: shared/reader.css.
Run: python3 tools/build_reader.py"""
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
LANGS = {'ru': '#c8102e', 'de': '#1f2937', 'tr': '#b4232a', 'vi': '#c8102e', 'it': '#c8102e', 'fr': '#2f5fc4', 'uk': '#0057b7', 'fi': '#003580', 'es': '#c60b1e', 'he': '#0038b8', 'ar': '#007a3d'}

def page(code):
    d = ROOT if code == 'ru' else ROOT / code
    R = '../' if code == 'ru' else '../../'
    rd = d / 'reading'
    if not (rd / 'texts.js').exists(): return None
    extra = ''.join(f'<script src="../reading/{f}"></script>\n' for f in ['series.js', 'course.js'] if (rd / f).exists())
    lang_js = '' if code == 'ru' else f"<script>window.GR_LANG='{code}'</script>\n"
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Read &amp; listen</title>
<meta name="description" content="Read and listen: graded texts and your own, tap any word for its meaning">
<meta name="theme-color" content="#f6f6f4">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<link rel="manifest" href="{R}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="{R}icons/favicon-32.png">
<link rel="apple-touch-icon" href="{R}icons/apple-touch-icon.png">
<script src="{R}shared/progress.js"></script>
<script src="{R}shared/voice.js"></script>
{lang_js}<script src="{R}shared/lang.js"></script>
<script src="{R}shared/config.js"></script>
<script src="{R}shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>:root{{--red:{LANGS[code]}}}</style>
<link rel="stylesheet" href="{R}shared/theme.css">
<link rel="stylesheet" href="{R}shared/course.css">
<link rel="stylesheet" href="{R}shared/reader.css">
</head>
<body class="lr-page">
<div id="lr"></div>
<script>window.LR_CFG={{home:'../'}}</script>
<script src="{R}shared/levels.js"></script>
<script src="{R}shared/coach.js"></script>
<script src="../reading/texts.js"></script>
{extra}<script src="{R}shared/lr.js"></script>
<script src="{R}shared/lookup.js"></script>
<script src="{R}shared/reader.js"></script>
<script>try{{if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('{R}sw.js',{{scope:'{R}'}}).catch(()=>{{}}))}}catch(e){{}}</script>
</body>
</html>
'''
    out = d / 'reader' / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding='utf-8')
    return out

if __name__ == '__main__':
    for c in LANGS:
        o = page(c)
        if o: print('built', o.relative_to(ROOT))
