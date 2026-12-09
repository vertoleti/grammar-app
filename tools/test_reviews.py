"""Grammar reviews (Anki-like schedule for rules, harder tasks and sentences). Needs: python3 -m http.server 8765"""
import asyncio, json
from playwright.async_api import async_playwright
B = "http://localhost:8765/"
SRS = "JSON.parse(localStorage.getItem('fi-gram-srs')||'{}')"
DAY = 86400000

async def answer(pg, right=True):
    if not await pg.locator('#card button[data-act="f"]').count():
        if await pg.locator('#card button[data-act="a"]').count(): await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(50)
    want = await pg.evaluate("window.__gr.answer()")
    ks = await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
    i = ks.index(want) if right else next(j for j, k in enumerate(ks) if k != want)
    await pg.locator('#card button[data-act="f"]').nth(i).click(); await pg.wait_for_timeout(120)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        for h in ["https://fonts.googleapis.com/**", "https://fonts.gstatic.com/**"]: await ctx.route(h, lambda r: r.fulfill(status=200, body=""))
        pg = await ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        # 1. answering in a line makes cards: right -> tomorrow or later, wrong -> tomorrow
        await pg.goto(B + "fi/local/#in"); await pg.evaluate("localStorage.setItem('fi-level',JSON.stringify('all'))"); await pg.reload(); await pg.wait_for_timeout(400)
        await answer(pg, True)
        line = await pg.locator('#card .srsline').inner_text(); print("after a right answer:", line)
        await pg.click('#card [data-act="easy"]'); await pg.wait_for_timeout(100)
        print("after Too easy:", await pg.locator('#card .srsline').inner_text())
        S = await pg.evaluate(SRS); k = [x for x in S if x.startswith('L:')][0]; print("too easy interval (days):", S[k]['ivl'], "≥ 55:", S[k]['ivl'] >= 55)
        await pg.click('#card [data-act="easyundo"]'); await pg.wait_for_timeout(100)
        S = await pg.evaluate(SRS); print("undo back to:", S[k]['ivl'], "days")
        await pg.click('#next'); await pg.wait_for_timeout(250)
        await answer(pg, False)
        print("after a wrong answer:", await pg.locator('#card .srsline').inner_text())
        S = await pg.evaluate(SRS); print("cards:", [ (x, v['ivl'], v['ok']) for x, v in S.items() if x.startswith('L:')])
        # 2. make every card due, then the daily mix serves them all, one sentence per rule
        for i in range(6):
            await pg.click('#next'); await pg.wait_for_timeout(200); await answer(pg, True)
        await pg.evaluate(f"(()=>{{const S={SRS};Object.keys(S).forEach(k=>{{if(k[0]!=='_'){{S[k].due=Date.now()-2*{DAY}}}}});localStorage.setItem('fi-gram-srs',JSON.stringify(S))}})()")
        nd = len([x for x in await pg.evaluate(SRS) if x.startswith('L:')])
        await pg.goto("about:blank"); await pg.goto(B + "fi/mix/"); await pg.wait_for_timeout(600)
        note = await pg.locator('#card .coachline.rep').first.inner_text(); print("mix note:", note)
        n = await pg.evaluate("document.querySelectorAll('#track .st').length || 0")
        print("due cards:", nd, "| mix round length:", n)
        for i in range(n):
            await answer(pg, True); await pg.click('#next'); await pg.wait_for_timeout(200)
        left = await pg.evaluate(f"(()=>{{const S={SRS},e=new Date();e.setHours(23,59,59,999);return Object.keys(S).filter(k=>k.startsWith('L:')&&S[k].due<=e.getTime()).length}})()")
        print("still due after the mix:", left)
        # 3. harder tasks: a due card shows on Today and in challenge/#due
        await pg.goto("about:blank"); await pg.goto(B + "fi/challenge/#all"); await pg.wait_for_timeout(500)
        ans = await pg.evaluate("window.__ch.answer()"); kind = await pg.evaluate("window.__ch.items[window.__ch.state.round[0]].kind")
        if kind == 'fix': await pg.locator('#card .cw').first.click(); await pg.wait_for_timeout(80)
        for a in ans:
            if await pg.locator('#card .opt').count(): await pg.locator('#card .opt', has_text=a).first.click()
            await pg.wait_for_timeout(80)
        print("challenge line:", (await pg.locator('#card .srsline').inner_text()) if await pg.locator('#card .srsline').count() else 'none')
        # 4. a sentence card
        await pg.goto("about:blank"); await pg.goto(B + "fi/sentences/#err"); await pg.wait_for_timeout(500)
        await pg.locator('#card .wtok').nth(await pg.evaluate("window.__gr.answer()")).click(); await pg.wait_for_timeout(100)
        await pg.click('#card [data-act="easy"]'); await pg.wait_for_timeout(80); await pg.click('#next'); await pg.wait_for_timeout(150)
        S = await pg.evaluate(SRS); sk = [x for x in S if x.startswith('S:')]; print("sentence card:", sk[:1], "ivl", S[sk[0]]['ivl'] if sk else None)
        await pg.evaluate(f"(()=>{{const S={SRS};Object.keys(S).forEach(k=>{{if(k[0]==='C'||k[0]==='S'){{S[k].due=Date.now()-{DAY}}}}});localStorage.setItem('fi-gram-srs',JSON.stringify(S))}})()")
        await pg.goto("about:blank"); await pg.goto(B + "fi/"); await pg.wait_for_timeout(800)
        print("Today steps:", await pg.locator('#sess .steps b').all_inner_texts())
        await pg.screenshot(path="/tmp/rev-today.png")
        await pg.goto("about:blank"); await pg.goto(B + "fi/challenge/#due"); await pg.wait_for_timeout(500)
        print("challenge #due round:", await pg.evaluate("window.__ch.state.round.length"), "| chip:", await pg.locator('#topics button[data-t="due"]').inner_text())
        await pg.goto("about:blank"); await pg.goto(B + "fi/sentences/#due"); await pg.wait_for_timeout(500)
        print("sentences #due round:", await pg.evaluate("document.querySelectorAll('#track .st').length"))
        print("errors:", errs[:5])
        await ctx.close()
        # 5. starting from history: the home page seeds cards from lines you practised before
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        for h in ["https://fonts.googleapis.com/**", "https://fonts.gstatic.com/**"]: await ctx.route(h, lambda r: r.fulfill(status=200, body=""))
        pg = await ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(B + "fi/"); await pg.wait_for_timeout(300)
        await pg.evaluate("""localStorage.setItem('fi-local-seen',JSON.stringify(['Asun ___.','Menen ___.','Kirja on ___.']));
          localStorage.setItem('fi-local-miss',JSON.stringify(['Menen ___.']));
          localStorage.setItem('fi-local-stats',JSON.stringify({in:{n:9,ok:5,r:'101010110',t:Date.now()},on:{n:9,ok:9,r:'111111111',t:Date.now()}}));""")
        await pg.reload(); await pg.wait_for_timeout(1500)
        S = await pg.evaluate(SRS); print("seeded:", {k: (v.get('ivl'), v.get('ok')) for k, v in S.items()})
        print("Today steps:", await pg.locator('#sess .steps li').all_inner_texts())
        # Russian: same on the root pages
        await pg.goto(B+"ru/"); await pg.wait_for_timeout(300)
        await pg.evaluate("localStorage.setItem('cases-seen',JSON.stringify([]));localStorage.setItem('cases-stats',JSON.stringify({}));")
        await pg.goto("about:blank"); await pg.goto(B + "ru/cases/"); await pg.wait_for_timeout(500)
        await answer(pg, True); print("ru line:", await pg.locator('#card .srsline').inner_text())
        await pg.goto("about:blank"); await pg.goto(B + "ru/mix/"); await pg.wait_for_timeout(600)
        await pg.goto("about:blank"); await pg.goto(B+"ru/"); await pg.wait_for_timeout(1500)
        print("ru cards:", len(await pg.evaluate("JSON.parse(localStorage.getItem('gr-gram-srs')||'{}')")))
        print("errors:", errs[:5])
        await b.close()
asyncio.run(main())
