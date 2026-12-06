"""Today agrees with the pages it opens, the unit Words step can always be finished, and Read & listen works.
Needs a local server: python3 -m http.server 8765, then python3 tools/test_reader.py"""
import json, sys, time
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/'
fails = []
def check(ok, msg): print(('ok   ' if ok else 'FAIL ') + msg); ok or fails.append(msg)
now = int(time.time() * 1000)
def seeded(ctx, seed):
    ctx.add_init_script('(function(s){ if (!sessionStorage.getItem("seeded")) { localStorage.clear(); for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); sessionStorage.setItem("seeded","1"); } })(' + json.dumps(seed) + ')')
with sync_playwright() as pw:
    br = pw.chromium.launch(); errs = []
    # 1. stale or harder-task mistakes and forgotten-but-not-due cards don't make Today say "due"
    ctx = br.new_context(viewport={'width': 390, 'height': 844}); seeded(ctx, {
        'de-badges': {'u1': {'at': now, 'pct': 90}}, 'de-chal-miss': ['x'], 'de-cases-miss': ['Ein Satz, den es nicht gibt.'],
        'de-voc-srs': {f'de-x{i}|r': {'q': 'relearn', 's': 0, 'ease': 2.5, 'ivl': 1, 'lap': 1, 'reps': 3, 'due': now + 21 * 60000, 'm': now} for i in range(3)}})
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'de/#today'); pg.wait_for_timeout(2500)
    t = pg.inner_text('#sess')
    check('Nothing due right now' in t, 'Review row: nothing due when only stale mistakes and cards due later')
    check(json.loads(pg.evaluate("localStorage.getItem('de-cases-miss')")) == [], 'a sentence that no longer exists is dropped from the mistakes')
    pg.goto(B + 'de/#review'); pg.wait_for_timeout(600)
    check('3 words you forgot before' in pg.inner_text('#rev'), 'Review tab: forgotten words listed as extra practice, not due')
    ctx.close()
    # 2. the unit's Words step, opened from Today, can be finished and ticks the unit row
    parts = {g: {str(i): {'best': 100, 'at': now - 86400000} for i in range(6)} for g in ['g05', 'g06', 'g07', 'g08']}
    ctx = br.new_context(viewport={'width': 390, 'height': 844}); seeded(ctx, {'de-badges': {'u1': {'at': now, 'pct': 90}}, 'de-lesson-parts': parts, 'de-voc-day': {}})
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'de/#today'); pg.wait_for_timeout(1500)
    check('Unit 2 · Words: Home' in pg.inner_text('#sess'), 'Today: the unit row names the next step')
    pg.click('#sess .steps li:nth-child(2) a'); pg.wait_for_timeout(1500)
    for i in range(80):
        if pg.query_selector('.fc-empty'): break
        if pg.query_selector('[data-act="show"]'): pg.click('[data-act="show"]')
        r = pg.query_selector('[data-act="rate"][data-r="4"]')
        if r: r.click()
        pg.wait_for_timeout(40)
    fin = pg.inner_text('.fc-empty')
    check('Up next' in fin.title() or 'UP NEXT' in fin, 'finished deck: the unit says what comes next')
    check(pg.locator('.sessnext').count() == 0, 'finished deck: no second “Next” box next to the unit’s')
    pg.goto(B + 'de/#today'); pg.wait_for_timeout(1500)
    t = pg.inner_text('#sess')
    check('You moved on today' in t and 'Read: Meine Familie' in t, 'Today: unit row ticked for today and shows the next step')
    # 3. Read & listen
    pg.goto(B + 'de/#read'); pg.wait_for_timeout(1000)
    check(pg.locator('#lrlist li').count() > 10, 'Read tab lists the texts')
    pg.click('#lrlist li:first-child a'); pg.wait_for_timeout(1200)
    n = pg.locator('#lrtext .w').count(); check(n > 30, f'reader: {n} tappable words')
    pg.click('#lrtext .w.sn >> nth=2'); pg.wait_for_timeout(500)
    check(pg.locator('.lr-sheet').count() == 1, 'tapping a word opens its sheet')
    check(pg.locator('#lrtext .w.s1').count() >= 1, 'a looked-up word becomes a word you are learning')
    pg.click('.lr-sheet [data-st="5"]'); pg.wait_for_timeout(400)
    while pg.query_selector('[data-act="next"]'): pg.click('[data-act="next"]'); pg.wait_for_timeout(200)
    pg.click('[data-act="finish"]'); pg.wait_for_timeout(600)
    check('Text finished' in pg.inner_text('#lrfoot'), 'finishing the text')
    rd = json.loads(pg.evaluate("localStorage.getItem('de-read-done')") or '{}')
    check('de-a1-familie' in rd or len(rd) == 1, 'finished text counts as read')
    check(pg.locator('#lrfoot .upnext').count() == 1, 'the unit text, read from the unit: the unit says what comes next')
    check(not errs, f'no page errors {errs[:3]}')
    br.close()
print('FAILED', len(fails)) if fails else print('all passed')
sys.exit(1 if fails else 0)
