"""The Arabic course: every course page opens without errors, every lesson finds its rule in the grammar guide,
every unit step points at something that exists, the new drill line works, and the pronunciation sets open.
Needs a local server: python3 -m http.server 8765, then python3 tools/test_fr_course.py"""
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/'
fails = []
def check(ok, msg): print(('ok   ' if ok else 'FAIL ') + msg); ok or fails.append(msg)
PAGES = ['ar/#today', 'ar/#course', 'ar/#read', 'ar/#review', 'ar/#me', 'ar/basics/', 'ar/tables/', 'ar/vocabulary/', 'ar/sentences/', 'ar/reading/', 'ar/reader/', 'ar/reader/#t=ar-c1-shir',
         'ar/phrases/', 'ar/writing/', 'ar/pronunciation/', 'ar/pronunciation/#p7', 'ar/grammar/', 'ar/checkpoint/#u1', 'ar/exam/', 'ar/mix/', 'ar/placement/']
with sync_playwright() as pw:
    br = pw.chromium.launch(); ctx = br.new_context(viewport={'width': 390, 'height': 844})
    def opened(p, wait=900):
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 and 'localhost' in r.url else None)
        pg.goto(B + p); pg.wait_for_timeout(wait)
        return pg, errs
    for p in PAGES:
        pg, errs = opened(p); check(not errs, f'{p} opens cleanly {errs[:2]}'); pg.close()
    pg, errs = opened('ar/#course', 1200)
    C = pg.evaluate("""() => { const C = window.CURRICULUM, T = new Set((window.TEXTS || []).map(t => t.id));
      return { units: C.units.length, lessons: Object.keys(C.lessons).length, used: C.units.flatMap(u => u.lessons).length,
        missingText: C.units.flatMap(u => [u.read, ...(u.extra || [])]).filter(id => !T.has(id)),
        noCulture: C.units.map(u => u.read).filter(id => !(window.TEXTS.find(t => t.id === id) || {}).culture),
        lessonIds: Object.keys(C.lessons), unitIds: C.units.map(u => u.id) }; }""")
    check(C['units'] == 16 and C['lessons'] == 64 and C['used'] == 64, f"16 units, 64 lessons, each in one unit: {C['units']}, {C['lessons']}, {C['used']}")
    check(not C['missingText'], f"every unit text exists {C['missingText']}")
    check(not C['noCulture'], f"every main text has a culture note {C['noCulture']}")
    check('Marhaba! I’m new here' in pg.inner_text('body'), 'Course tab lists unit 1')
    pg.close()
    # unit steps: dialogs, writing tasks and pronunciation sets exist
    pg, errs = opened('ar/course/#u1', 1000)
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
        pg.goto(B + 'ar/course/#' + lid); pg.wait_for_timeout(350)
        t = pg.inner_text('#rule') if pg.locator('#rule').count() else ''
        if not t.strip() or 'Loading' in t or 'couldn' in t: norule.append(lid)
    check(not norule, f'every lesson shows its rule {norule}')
    check(not errs, f'lesson pages open cleanly {errs[:2]}')
    hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
    pg.goto(B + 'ar/course/#a09'); pg.wait_for_timeout(500)
    hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
    check(any(h.startswith('../tables/#pres') for h in hrefs) and '../sentences/' in hrefs, f'lesson parts link to the Arabic tables and sentences {hrefs}')
    pg.close()
    # the new drill line can be answered
    pg, errs = opened('ar/basics/#dem', 1200)
    ok = 0
    for i in range(3):
        if pg.locator('#card button[data-act="a"]').count() and not pg.locator('#card button[data-act="f"]').count():
            pg.locator('#card button[data-act="a"]').first.click(); pg.wait_for_timeout(80)
        want = pg.evaluate("window.__gr && window.__gr.answer()")
        ks = pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
        if want in ks:
            pg.locator('#card button[data-act="f"]').nth(ks.index(want)).click(); pg.wait_for_timeout(120); ok += 1
            pg.click('#next'); pg.wait_for_timeout(150)
    check(ok == 3 and not errs, f'this and that: answered {ok} of 3 {errs[:2]}')
    pg.close()
    # Arabic: right to left, vowel marks fade by level, transliteration at A1 only
    pg, errs = opened('ar/reading/', 1200)
    r = pg.evaluate("""() => { const T = window.TEXTS, a1 = T.find(t => t.id === 'ar-a1-marhaba'), b2 = T.find(t => t.id === 'ar-b2-lugha'), b1 = T.find(t => t.id === 'ar-b1-jamia');
      const M = /[\u064B-\u0652]/; return { a1marks: M.test(a1.p[0][0]), a1tr: /marḥaban|ismī/.test(a1.p[0][1]), b1fatha: /\u064E/.test(b1.p[0][0]), b1damma: /[\u064F\u0650]/.test(b1.p[0][0]),
        b2marks: /[\u064B-\u0650\u0652]/.test(b2.p[0][0]), b2tr: /ḥ|ā/.test(b2.p[0][1]) }; }""")
    check(r['a1marks'] and r['a1tr'], f'A1 texts keep all vowel marks and add a transliteration {r}')
    check(not r['b1fatha'] and r['b1damma'], f'B1 texts drop fatha and sukun but keep damma and kasra {r}')
    check(not r['b2marks'] and not r['b2tr'], f'B2 texts have no vowels and no transliteration {r}')
    pg.close()
    pg, errs = opened('ar/basics/#dem', 1200)
    d = pg.evaluate("() => [document.documentElement.dir, getComputedStyle(document.querySelector('#card [lang=ar]') || document.body).direction, window.GR_L && GR_L.rtl]")
    check(d[1] == 'rtl' or d[0] == 'rtl', f'Arabic drill text runs right to left {d}')
    norm = pg.evaluate("() => GR_L.norm('أَكَلْتُ') === GR_L.norm('اكلت')")
    check(norm, 'typed answers ignore vowel marks and hamza seats')
    pg.close()
    pg, errs = opened('ar/vocabulary/', 1500)
    n = pg.evaluate("(window.__fc && window.__fc.cards ? window.__fc.cards.length : document.body.innerText.length)")
    check(not errs, f'flashcards open cleanly {errs[:2]}')
    pg.close()
    pg, errs = opened('ar/pronunciation/', 1000)
    n = pg.evaluate("(window.PRON || []).length")
    check(n == 10, f'10 Arabic sound sets ({n})')
    pg.close()
    br.close()
print('FAILED', len(fails)) if fails else print('all passed')
sys.exit(1 if fails else 0)
