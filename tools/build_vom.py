s=open('tools/verbs-of-motion.src.html').read()
s=s.replace('href="manifest.webmanifest"','href="../manifest.webmanifest"').replace('href="icons/','href="../icons/')
s=s.replace('<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">','<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">\n<script src="../shared/progress.js"></script>\n<script src="../shared/config.js"></script>\n<script src="../shared/account.js"></script>')
s=s.replace('<meta name="apple-mobile-web-app-title" content="Движение">','<meta name="apple-mobile-web-app-title" content="Venn">')
s=s.replace("navigator.serviceWorker.register('sw.js')","navigator.serviceWorker.register('../sw.js',{scope:'../'})")
s=s.replace('<div class="brand"><div class="m" aria-hidden="true">М</div>','<div class="brand"><a class="m" href="../" aria-label="All exercises" title="All exercises">1</a>')
s=s.replace('.m{flex:none;','.m{text-decoration:none;flex:none;')
s=s.replace('<div><h1>Verbs of motion</h1>','<div><p class="home"><a href="../">← All exercises</a> · <a href="../grammar/#motion">Grammar guide</a></p><h1>Verbs of motion</h1>')
s=s.replace('h1{font-size:clamp(1.75rem,5vw*var(--fs,1),2.75rem)','.home{margin:0 0 4px;font-size:.9375rem}\n.home a{color:#fff;opacity:.9}\nh1{font-size:clamp(1.75rem,5vw*var(--fs,1),2.75rem)')
s=s.replace('</body>','<script src="../shared/lookup.js"></script>\n</body>',1)
s=s.replace('<kbd>Enter</kbd> for the next station</p>','<kbd>Enter</kbd> for the next station. Tap any Russian word to look it up.</p>',1)
s=s.replace('<script src="levels.js"></script>','<script src="../shared/levels.js"></script>\n<script src="../shared/guide-map.js"></script>\n<script src="../shared/coach.js"></script>\n<script src="../shared/ui.js"></script>')
s=s.replace("$('sub').textContent=`Verbs of motion: pick the verb, then the form · ${Q.length} sentences`;","$('sub').textContent=`Pick the verb, then the form · ${Q.length} sentences`;")
s=s.replace('</style>\n<link rel="stylesheet" href="../shared/theme.css">\n</head>','</style>\n<link rel="stylesheet" href="../shared/ui.css">\n<link rel="stylesheet" href="../shared/theme.css">\n</head>',1)
s=s.replace('    </aside>','      <p class="note">Progress is saved in this browser. <a href="../#progress">Back it up or sync it between devices</a></p>\n    </aside>',1)
assert '<p class="home"><a href="../">← All exercises</a> · <a href="../grammar/#motion">Grammar guide</a></p><h1>' in s
for must in ['../shared/account.js','../shared/coach.js',"register('../sw.js'",'../shared/levels.js','../shared/progress.js','../shared/ui.css','../shared/ui.js','#progress','data-sheet']:
    assert must in s, must
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav
from rupath import deepen
s = topnav(deepen(s), 'ru/verbs-of-motion/index.html')
assert 'class="topnav"' in s
open('ru/verbs-of-motion/index.html','w').write(s)
print('built vom')
