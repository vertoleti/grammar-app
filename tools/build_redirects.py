"""Pages that only send you on:

- index.html at the site root opens the language you used last (gr-lang), Russian if none, and keeps the
  part after # so old links such as ./?ru#course still land on the right tab. It is the home-screen app's
  start page, so it also registers the offline worker.
- Russian moved from the site root into ru/ (December 2026). Every old Russian address (cases/, vocabulary/#study,
  reading/#t=…) keeps working: a small page there forwards to the same place under ru/.
Run: python3 tools/build_redirects.py (tools/build.py runs it)."""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['ru', 'de', 'tr', 'vi', 'it', 'fr', 'uk', 'fi', 'es', 'he', 'ar']
# the Russian folders that used to sit at the site root
OLD_RU = ['advanced', 'analysis', 'aspect', 'basics', 'cases', 'challenge', 'checkpoint', 'cloze', 'compare', 'course',
          'dictionary', 'exam', 'gov', 'grammar', 'mix', 'numbers', 'phrases', 'placement', 'prep', 'pron', 'pronunciation',
          'reader', 'reading', 'review', 'sentences', 'tables', 'time', 'verbs-of-motion', 'vocabulary', 'writing']

HOME = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<script>
// open the language used last; ?ru (old links to the Russian home) and ?de etc. pick one
(function () {
  var L = %s, q = location.search.replace(/^\\?/, '').split(/[&=]/)[0], gl = 'ru';
  try { gl = JSON.parse(localStorage.getItem('gr-lang') || '"ru"'); } catch (e) {}
  if (L.indexOf(q) >= 0) gl = q;
  if (L.indexOf(gl) < 0) gl = 'ru';
  location.replace(gl + '/' + location.hash);
})();
</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Venn</title>
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>body{font:1rem/1.5 Inter,system-ui,sans-serif;margin:40px auto;max-width:420px;padding:0 20px;color:#1b1b1f}a{color:#2f5fc4}</style>
</head>
<body>
<h1>Venn</h1>
<p>Choose a language:</p>
<ul>%s</ul>
<script>try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(function(){})}catch(e){}</script>
</body>
</html>
'''
NAMES = {'ru': 'Russian', 'de': 'German', 'tr': 'Turkish', 'vi': 'Vietnamese', 'it': 'Italian', 'fr': 'French',
         'uk': 'Ukrainian', 'fi': 'Finnish', 'es': 'Spanish', 'he': 'Hebrew', 'ar': 'Arabic'}

MOVED = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<script>location.replace('../ru/%s/' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=../ru/%s/">
<link rel="canonical" href="../ru/%s/">
</head>
<body><p>This page moved to <a href="../ru/%s/">ru/%s/</a>.</p></body>
</html>
'''


def main():
    links = ''.join(f'<li><a href="{k}/">{NAMES[k]}</a></li>' for k in sorted(LANGS, key=lambda k: NAMES[k]))
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(HOME % ('[' + ','.join(f"'{k}'" for k in LANGS) + ']', links))
    for d in OLD_RU:
        os.makedirs(os.path.join(ROOT, d), exist_ok=True)
        with open(os.path.join(ROOT, d, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(MOVED % ((d,) * 5))
    print('redirects:', len(OLD_RU), 'old Russian addresses → ru/, and the root page')


if __name__ == '__main__':
    main()
