"""The Russian course (at the root of the site): every course page opens without errors, every lesson finds its rule in the grammar guide,
every unit step points at something that exists, the new drill line works, and the pronunciation sets open.
Needs a local server: python3 -m http.server 8765, then python3 tools/test_ru_course.py"""
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/'
fails = []
def check(ok, msg): print(('ok   ' if ok else 'FAIL ') + msg); ok or fails.append(msg)
PAGES = ['#today', '#course', '#read', '#review', '#me', 'basics/', 'reading/', 'reader/', 'reader/#t=ru-b1-poezd',
         'phrases/', 'writing/', 'pronunciation/', 'pronunciation/#p7', 'grammar/', 'checkpoint/#u1', 'exam/', 'mix/', 'placement/', 'verbs-of-motion/#walk']
with sync_playwright() as pw:
    br = pw.chromium.launch(); ctx = br.new_context(viewport={'width': 390, 'height': 844})
    def opened(p, wait=900):
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 and 'localhost' in r.url else None)
        pg.goto(B + 'ru/' + p); pg.wait_for_timeout(wait)   # Russian lives in ru/
        return pg, errs
    for p in PAGES:
        pg, errs = opened(p); check(not errs, f'{p} opens cleanly {errs[:2]}'); pg.close()
    # the old addresses (before Russian moved into ru/) still lead to the same place
    for old, new in [('cases/', 'ru/cases/'), ('vocabulary/#study', 'ru/vocabulary/#study'), ('reading/?s=1#t=ru-a1-semya', 'ru/reading/?s=1#t=ru-a1-semya'),
                     ('?ru#course', 'ru/#course'), ('#me', 'ru/#me')]:
        pg = ctx.new_page(); pg.goto(B + old); pg.wait_for_timeout(500)
        check(pg.url == B + new, f'old address {old} → {pg.url[len(B):]}'); pg.close()
    pg = ctx.new_page(); pg.goto(B + 'de/'); pg.wait_for_timeout(400); pg.goto(B); pg.wait_for_timeout(500)
    check(pg.url == B + 'de/', f'the site root opens the language used last: {pg.url[len(B):]}'); pg.close()
    pg, errs = opened('#course', 1200)
    C = pg.evaluate("""() => { const C = window.CURRICULUM, T = new Set((window.TEXTS || []).map(t => t.id));
      return { units: C.units.length, lessons: Object.keys(C.lessons).length, used: C.units.flatMap(u => u.lessons).length,
        missingText: C.units.flatMap(u => [u.read, ...(u.extra || [])]).filter(id => !T.has(id)),
        noCulture: C.units.map(u => u.read).filter(id => !(window.TEXTS.find(t => t.id === id) || {}).culture),
        lessonIds: Object.keys(C.lessons), unitIds: C.units.map(u => u.id) }; }""")
    check(C['units'] == 14 and C['lessons'] == 62 and C['used'] == 62, f"14 units, 62 lessons, each in one unit: {C['units']}, {C['lessons']}, {C['used']}")
    check(not C['missingText'], f"every unit text exists {C['missingText']}")
    check(not C['noCulture'], f"every main text has a culture note {C['noCulture']}")
    check('Привет! I’m new here' in pg.inner_text('body'), 'Course tab lists unit 1')
    pg.close()
    # unit steps: dialogs, writing tasks and pronunciation sets exist
    pg, errs = opened('course/#u1', 1000)
    miss = pg.evaluate("""() => { const C = window.CURRICULUM, P = new Set((window.PHRASES || []).map(x => x.id)), W = new Set((window.WRITING || []).map(x => x.id)), R = new Set((window.PRON || []).map(x => x.id));
      return C.units.flatMap(u => [u.dialog && !P.has(u.dialog) ? u.id + ' dialog ' + u.dialog : '', u.write && !W.has(u.write) ? u.id + ' write ' + u.write : '', u.pron && !R.has(u.pron) ? u.id + ' pron ' + u.pron : '']).filter(Boolean); }""")
    check(not miss, f'every dialog, writing task and sound set exists {miss}')
    check(not errs, f'unit page opens cleanly {errs[:2]}')
    # every drill points at a real topic of a real line
    bad = pg.evaluate("""() => { const C = window.CURRICULUM, out = [];
      Object.entries(C.lessons).forEach(([id, L]) => L.d.forEach(d => { const [ln, tp] = d.split(':'), x = (window.CATALOG || []).find(c => c.id === ln);
        if (!x || !(x.topics || []).some(t => (t.k || t.id || t) === tp)) out.push(id + ' ' + d); }));
      return out; }""")
    check(not bad, f'every lesson drill is a real topic {bad[:5]}')
    pg.close()
    # every lesson page loads its rule from the guide
    norule = []
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    for lid in C['lessonIds']:
        pg.goto(B + 'ru/course/#' + lid); pg.wait_for_timeout(350)
        t = pg.inner_text('#rule') if pg.locator('#rule').count() else ''
        if not t.strip() or 'Loading' in t or 'couldn' in t: norule.append(lid)
    check(not norule, f'every lesson shows its rule {norule}')
    check(not errs, f'lesson pages open cleanly {errs[:2]}')
    hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
    pg.goto(B + 'ru/course/#r02'); pg.wait_for_timeout(500)
    hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
    check('../basics/#conj1' in hrefs and '../tables/#pres' in hrefs and '../sentences/' in hrefs, f'lesson parts link to the drill, table and sentences {hrefs}')
    pg.goto(B + 'ru/course/#r18'); pg.wait_for_timeout(500)
    hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
    check('../verbs-of-motion/#walk' in hrefs, f'a motion lesson links to the motion-verb page {hrefs}')
    pg.close()
    # the new drill line can be answered
    pg, errs = opened('basics/#u', 1200)
    ok = 0
    for i in range(3):
        if pg.locator('#card button[data-act="a"]').count() and not pg.locator('#card button[data-act="f"]').count():
            pg.locator('#card button[data-act="a"]').first.click(); pg.wait_for_selector('#card button[data-act="f"]')
        want = pg.evaluate("window.__gr && window.__gr.answer()")
        ks = pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
        if want in ks:
            pg.locator('#card button[data-act="f"]').nth(ks.index(want)).click(); ok += 1
            pg.wait_for_selector('#next'); pg.click('#next')
            pg.wait_for_selector('#card button[data-act="a"]:not([aria-disabled="true"]), #card button[data-act="f"]:not([aria-disabled="true"])')
    check(ok == 3 and not errs, f'у меня есть: answered {ok} of 3 {errs[:2]}')
    pg.close()
    pg, errs = opened('pronunciation/', 1000)
    n = pg.evaluate("(window.PRON || []).length")
    check(n == 10, f'10 Russian sound sets ({n})')
    pg.close()
    br.close()
print('FAILED', len(fails)) if fails else print('all passed')
sys.exit(1 if fails else 0)
