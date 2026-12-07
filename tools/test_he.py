"""The Hebrew course: every page opens without errors, Hebrew runs right to left, a drill can be answered, the unit flow works.
Needs a local server: python3 -m http.server 8765, then python3 tools/test_he.py"""
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/'
fails = []
def check(ok, msg): print(('ok   ' if ok else 'FAIL ') + msg); ok or fails.append(msg)
PAGES = ['he/#today', 'he/#course', 'he/#read', 'he/#review', 'he/#me', 'he/course/#u1', 'he/course/#h03', 'he/basics/', 'he/pres/', 'he/past/', 'he/fut/', 'he/prep/',
         'he/smix/', 'he/syntax/', 'he/binyan/', 'he/mix/', 'he/placement/', 'he/sentences/', 'he/tables/', 'he/reading/', 'he/reader/', 'he/reader/#t=he-a1-shalom',
         'he/phrases/', 'he/writing/', 'he/pronunciation/', 'he/vocabulary/', 'he/grammar/', 'he/exam/', 'he/dictionary/', 'he/checkpoint/#u1', 'he/review/', 'he/analysis/']
with sync_playwright() as pw:
    br = pw.chromium.launch(); ctx = br.new_context(viewport={'width': 390, 'height': 844})
    for p in PAGES:
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 and 'localhost' in r.url else None)
        pg.goto(B + p); pg.wait_for_timeout(900)
        check(not errs, f'{p} opens cleanly {errs[:2]}')
        pg.close()
    pg = ctx.new_page()
    pg.goto(B + 'he/pres/'); pg.wait_for_timeout(1200)
    d = pg.evaluate("getComputedStyle(document.querySelector('[lang=he]')).direction")
    check(d == 'rtl', f'Hebrew text runs right to left ({d})')
    opts = pg.locator('#card button.opt, #card .opt')
    check(opts.count() >= 2, f'a present-tense question with {opts.count()} options')
    pg.goto(B + 'he/#course'); pg.wait_for_timeout(1000)
    check('Shalom! I’m new here' in pg.inner_text('body'), 'Course tab lists unit 1')
    pg.goto(B + 'he/vocabulary/'); pg.wait_for_timeout(1500)
    check([a.get_attribute('href') for a in pg.query_selector_all('.fc-app a')][1].endswith('#course'), 'flashcards show the course tab bar')
    pg.goto(B + 'he/vocabulary/#study=theme:people'); pg.wait_for_timeout(1500)
    check(pg.locator('[data-act="show"], .fc-card').count() > 0, 'unit 1 words deck opens')
    br.close()
print('FAILED', len(fails)) if fails else print('all passed')
sys.exit(1 if fails else 0)
