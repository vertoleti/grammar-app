"""The Spanish and Italian courses: every course page opens without errors, every lesson finds its rule in the
grammar guide, every unit step points at something that exists, lesson parts link to the right folders,
and the pronunciation sets open.
Needs a local server: python3 -m http.server 8765, then python3 tools/test_es_it_course.py [es|it]"""
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/'
fails = []
def check(ok, msg): print(('ok   ' if ok else 'FAIL ') + msg); ok or fails.append(msg)
WANT = {
  'es': dict(units=16, lessons=62, first='¡Hola! I’m new here', sentences='../sentences/', tables='../tables/', lesson='s06', reader='es-b1-camino', extra=[]),
  'it': dict(units=14, lessons=42, first='Ciao! I’m new here', sentences='../frasi/', tables=None, lesson='i02', reader='it-b1-salute', extra=['it/altro/']),
}
langs = [a for a in sys.argv[1:] if a in WANT] or list(WANT)
with sync_playwright() as pw:
    br = pw.chromium.launch(); ctx = br.new_context(viewport={'width': 390, 'height': 844})
    def opened(p, wait=900):
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 and 'localhost' in r.url else None)
        pg.goto(B + p); pg.wait_for_timeout(wait)
        return pg, errs
    for L in langs:
        W = WANT[L]
        print(f'--- {L}')
        PAGES = [f'{L}/#today', f'{L}/#course', f'{L}/#read', f'{L}/#review', f'{L}/#me', f'{L}/reading/', f'{L}/reader/', f'{L}/reader/#t={W["reader"]}',
                 f'{L}/phrases/', f'{L}/writing/', f'{L}/pronunciation/', f'{L}/pronunciation/#p5', f'{L}/grammar/', f'{L}/checkpoint/#u1', f'{L}/exam/', f'{L}/mix/', f'{L}/placement/'] + W['extra']
        for p in PAGES:
            pg, errs = opened(p); check(not errs, f'{p} opens cleanly {errs[:2]}'); pg.close()
        pg, errs = opened(f'{L}/#course', 1200)
        C = pg.evaluate("""() => { const C = window.CURRICULUM, T = new Set((window.TEXTS || []).map(t => t.id));
          return { units: C.units.length, lessons: Object.keys(C.lessons).length, used: C.units.flatMap(u => u.lessons).length, uniq: new Set(C.units.flatMap(u => u.lessons)).size,
            missingText: C.units.flatMap(u => [u.read, ...(u.extra || [])]).filter(id => !T.has(id)),
            noCulture: C.units.map(u => u.read).filter(id => !(window.TEXTS.find(t => t.id === id) || {}).culture),
            areaMiss: Object.keys(C.lessons).filter(id => !Object.values(C.areas).some(a => a.lessons.split(' ').includes(id))),
            lessonIds: Object.keys(C.lessons) }; }""")
        check(C['units'] == W['units'] and C['lessons'] == W['lessons'] and C['used'] == W['lessons'] and C['uniq'] == W['lessons'],
              f"{W['units']} units, {W['lessons']} lessons, each in exactly one unit: {C['units']}, {C['lessons']}, {C['used']}, {C['uniq']}")
        check(not C['areaMiss'], f"every lesson has a topic area {C['areaMiss']}")
        check(not C['missingText'], f"every unit text exists {C['missingText']}")
        check(not C['noCulture'], f"every main text has a culture note {C['noCulture']}")
        check(W['first'] in pg.inner_text('body'), 'Course tab lists unit 1')
        pg.close()
        pg, errs = opened(f'{L}/course/#u1', 1000)
        miss = pg.evaluate("""() => { const C = window.CURRICULUM, P = new Set((window.PHRASES || []).map(x => x.id)), W = new Set((window.WRITING || []).map(x => x.id)), R = new Set((window.PRON || []).map(x => x.id));
          return C.units.flatMap(u => [u.dialog && !P.has(u.dialog) ? u.id + ' dialog ' + u.dialog : '', u.write && !W.has(u.write) ? u.id + ' write ' + u.write : '', u.pron && !R.has(u.pron) ? u.id + ' pron ' + u.pron : '']).filter(Boolean); }""")
        check(not miss, f'every dialog, writing task and sound set exists {miss}')
        check(not errs, f'unit page opens cleanly {errs[:2]}')
        bad = pg.evaluate("""() => { const C = window.CURRICULUM, out = [];
          Object.entries(C.lessons).forEach(([id, L]) => L.d.forEach(d => { const [ln, tp] = d.split(':'), x = (window.CATALOG || []).find(c => c.id === ln);
            if (!x || !(x.topics || []).some(t => (t.k || t.id || t) === tp)) out.push(id + ' ' + d); }));
          return out; }""")
        check(not bad, f'every lesson drill is a real topic {bad[:5]}')
        pg.close()
        norule = []
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        for lid in C['lessonIds']:
            pg.goto(B + f'{L}/course/#' + lid); pg.wait_for_timeout(350)
            t = pg.inner_text('#rule') if pg.locator('#rule').count() else ''
            if not t.strip() or 'Loading' in t or 'couldn' in t: norule.append(lid)
        check(not norule, f'every lesson shows its rule {norule}')
        check(not errs, f'lesson pages open cleanly {errs[:2]}')
        pg.goto(B + f'{L}/course/#' + W['lesson']); pg.wait_for_timeout(500)
        hrefs = pg.locator('.usteps a').evaluate_all('as => as.map(a => a.getAttribute("href"))')
        ok = W['sentences'] in hrefs and (W['tables'] is None or any(h.startswith(W['tables']) for h in hrefs))
        check(ok, f'lesson parts link to this language’s tables and sentences {hrefs}')
        pg.close()
        pg, errs = opened(f'{L}/pronunciation/', 1000)
        n = pg.evaluate("(window.PRON || []).length")
        check(n == 10, f'10 sound sets ({n})')
        pg.close()
    br.close()
print('FAILED', len(fails)) if fails else print('all passed')
sys.exit(1 if fails else 0)
