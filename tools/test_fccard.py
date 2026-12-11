"""Checks the flashcard study screen: the card is the same size and the word stays in place when you turn it (unless the back
holds more than fits), and the page doesn't scroll when the card fits. Several phone sizes, both directions.
Needs `python3 -m http.server 8765` in the repo root. Run: python3 tools/test_fccard.py"""
import asyncio, sys
from playwright.async_api import async_playwright
B = "http://localhost:8765/"
M = """(() => { const c = document.getElementById('fcard'), t = c && c.querySelector('.fc-front .fc-term, .fc-front .fc-mean');
  const r = c.getBoundingClientRect(), mh = c.style.minHeight; c.style.minHeight = '0px'; const ct = c.getBoundingClientRect().height - 22; c.style.minHeight = mh;
  return { h: Math.round(r.height), top: Math.round(r.top), term: t ? Math.round(t.getBoundingClientRect().top) : null, over: document.documentElement.scrollHeight - innerHeight, content: Math.ceil(ct) } })()"""
async def main():
    fails = []; n = 0
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, h in ((375, 667), (390, 844), (430, 932), (360, 740)):
            c = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=True, has_touch=True)
            await c.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, body=""))
            pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            for lang in ('de', 'es', 'ru'):
                path = (lang + '/' if lang != 'ru' else '') + 'vocabulary/'
                for d in ('r', 'p'):
                    await pg.goto(B + path); await pg.evaluate(f"localStorage.clear(); localStorage.setItem(window.VOC_CFG.prefix + 'settings', JSON.stringify({{dir:'{d}', speak:false}}))")
                    await pg.goto(B + path + '#study'); await pg.reload(); await pg.wait_for_timeout(1200)
                    for i in range(5):
                        if not await pg.locator('#fcard').count(): break
                        f = await pg.evaluate(M)
                        await pg.locator('.fc-show').click(); await pg.wait_for_timeout(350)
                        bk = await pg.evaluate(M)
                        n += 1
                        fits = bk['content'] + 22 <= f['h'] + 2   # the back fits in the front's card (content = the card's height without its minimum, less its 22 px bottom padding)
                        bad = []
                        if fits and abs(bk['h'] - f['h']) > 1: bad.append(f"card {f['h']}→{bk['h']} px")
                        if f['term'] is not None and bk['term'] is not None and abs(bk['term'] - f['term']) > 1: bad.append(f"word moved {bk['term'] - f['term']} px")
                        if fits and f['over'] > 0: bad.append(f"page scrolls {f['over']} px (front)")
                        if fits and bk['over'] > 0: bad.append(f"page scrolls {bk['over']} px (back)")
                        if bk['h'] < f['h'] - 1: bad.append('card shrank')
                        if bad: fails.append(f'{w}x{h} {lang} {d} #{i}: ' + ', '.join(bad)); print('FAIL', fails[-1])
                        if d == 'r' and lang == 'de' and i == 0:
                            col = await pg.evaluate("getComputedStyle(document.querySelector('.fc-back-side > .fc-mean')).color")
                            if col not in ('rgb(106, 63, 200)',): fails.append(f'{w}x{h}: answer not purple ({col})')
                        await pg.locator('.fc-rate.good').click(); await pg.wait_for_timeout(300)
                        st = await pg.locator('.fc-streak').inner_text() if await pg.locator('.fc-streak').count() else ''
                        if i >= 1 and str(i + 1) not in st: fails.append(f'{w}x{h} {lang} {d}: streak shows {st!r} after {i + 1} Good'); print('FAIL', fails[-1])
                    if await pg.locator('#fcard').count():
                        await pg.locator('.fc-show').click(); await pg.wait_for_timeout(200); await pg.locator('.fc-rate.again').click(); await pg.wait_for_timeout(250)
                        if await pg.locator('.fc-streak').count(): fails.append(f'{w}x{h} {lang} {d}: Again doesn\'t reset the streak')
                        await pg.locator('.fc-shead [data-act="undo"]').click(); await pg.wait_for_timeout(250)
                        st = await pg.locator('.fc-streak').inner_text() if await pg.locator('.fc-streak').count() else ''
                        if '5' not in st and '6' not in st: fails.append(f'{w}x{h} {lang} {d}: undo doesn\'t bring the streak back ({st!r})'); print('FAIL', fails[-1])
            if errs: fails.append(f'{w}x{h} script errors {errs[:2]}')
            await c.close()
        await b.close()
    print(f'{n} cards checked.', 'All passed.' if not fails else f'{len(fails)} failed.')
    sys.exit(1 if fails else 0)
if __name__ == '__main__': asyncio.run(main())
