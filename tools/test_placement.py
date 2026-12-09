"""Tests the adaptive placement test: it starts where you say you are, moves up after right answers and down after wrong
ones, mixes in heard sentences, stops when it is sure, asks about words, and places simulated learners at the right level.
Needs `python3 -m http.server 8765` in the repo root. Run: python3 tools/test_placement.py"""
import asyncio, random, sys
from playwright.async_api import async_playwright
B = "http://localhost:8765/"
ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
fails = []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

async def learner(pg, lang, self_k, gram, words, noise=0.1, seed=1):
    """A simulated learner who knows grammar up to `gram` and words up to `words` (with a little noise)."""
    rnd = random.Random(seed)
    knows = lambda lv, top: (ORDER.index(lv) <= ORDER.index(top)) != (rnd.random() < noise)
    await pg.goto(B + lang + 'placement/'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(900)
    await pg.locator(f'#card [data-act="begin"][data-k="{self_k}"]').click(); await pg.wait_for_timeout(300)
    for i in range(40):
        if await pg.locator('#ptwords').count(): break
        if await pg.locator('#card button[data-act="a"]').count() and not await pg.locator('#card button[data-act="f"]').count():
            await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(60)
        lv = await pg.evaluate("document.querySelector('#card .meta') && window.__gr && (()=>{const t=window.__pt(); return null})()")
        q = await pg.evaluate("(() => { const k = document.querySelector('#card'); return null })()")
        ans = await pg.evaluate("window.__gr.answer()")
        qlv = await pg.evaluate("window.__gr.level()")
        ks = await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
        pick = ans if knows(qlv, gram) and ans in ks else next((k for k in ks if k != ans), ks[0])
        await pg.locator('#card button[data-act="f"]').nth(ks.index(pick)).click(); await pg.wait_for_timeout(60)
        await pg.click('#next'); await pg.wait_for_timeout(260)
    info = await pg.evaluate("window.__pt()")
    for i in range(14):
        await pg.wait_for_timeout(500)
        if await pg.locator('#accept').count(): break
        w = await pg.evaluate("window.__ptw")
        if not w: continue
        btns = pg.locator('#ptwords [data-pw]')
        idx = w['right'] if knows(w['level'], words) else -1
        await pg.locator(f'#ptwords [data-pw="{idx}"]').click(); await pg.wait_for_timeout(1300)
    await pg.wait_for_timeout(400)
    res = await pg.evaluate("window.__placed")
    return info, res

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 390, 'height': 844})
        await ctx.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, body=""))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(B + 'de/placement/'); await pg.wait_for_timeout(900)
        check(await pg.locator('#card [data-act="begin"]').count() == 5, 'starts by asking how you see yourself (5 choices)')
        check('adapts' in await pg.locator('.brand .sub').inner_text(), 'subtitle says the test adapts')
        for (lang, self_k, gram, words, want) in [('de/', 'mid', 'B1', 'A2', ('A2', 'B1')), ('de/', 'new', 'A1', 'A1', ('A1',)), ('de/', 'some', 'B2', 'B2', ('B1', 'B2', 'C1')), ('es/', '?', 'A2', 'B1', ('A2', 'B1')), ('', 'mid', 'B1', 'B1', ('A2', 'B1', 'B2'))]:
            info, res = await learner(pg, lang, self_k, gram, words)
            name = f"{lang or 'ru/'} learner (grammar {gram}, words {words}, says {self_k})"
            check(res is not None, f'{name}: a result')
            if not res: continue
            check(12 <= info['n'] <= 26, f"{name}: {info['n']} questions, SE {info['se']:.2f}")
            check(info['listen'] >= 3, f"{name}: {info['listen']} heard sentences")
            check(res['grammar'] in want, f"{name}: grammar placed at {res['grammar']} (start {res['next']}), levels asked {''.join(x[:2] for x in info['levels'])}")
            if res.get('words'): check(abs(ORDER.index(res['words']) - ORDER.index(words)) <= 1, f"{name}: words at {res['words']}")
        # it moves: after all right answers the questions get harder
        info, res = await learner(pg, 'de/', 'some', 'C2', 'C2', noise=0)
        lv = info['levels']
        check(ORDER.index(lv[-1]) > ORDER.index(lv[0]), f'all right: questions get harder ({lv[0]} → {lv[-1]})')
        await pg.locator('#accept').click(); await pg.wait_for_timeout(800)
        lvk = await pg.evaluate("JSON.parse(localStorage.getItem('de-level'))"); pl = await pg.evaluate("JSON.parse(localStorage.getItem('de-placed'))")
        check(lvk == res['next'] and pl and pl.get('start') == res['next'], f"accepting sets the level ({lvk}) and remembers the result")
        check(not errs, f'no script errors: {errs[:3]}')
        await b.close()
    print('\n' + ('All passed.' if not fails else f'{len(fails)} failed.'))
    sys.exit(1 if fails else 0)

if __name__ == '__main__': asyncio.run(main())
