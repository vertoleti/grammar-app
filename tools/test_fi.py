import asyncio, json
from playwright.async_api import async_playwright
B="http://localhost:8765/"
LINES=['verbs','cases','local','obj','grad','plural','num','adj','syntax','adv']
async def answer_round(pg, n, tag):
    for i in range(n):
        if not await pg.locator('#card button[data-act="f"]').count():
            if await pg.locator('#card button[data-act="a"]').count():
                await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(50)
        await pg.wait_for_timeout(150)
        want=await pg.evaluate("window.__gr.answer()")
        btn=pg.locator('#card button[data-act="f"]').filter(has_text=want)
        ks=await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
        if want not in ks: print(tag,"answer not offered:",want,ks); return False
        await pg.locator('#card button[data-act="f"]').nth(ks.index(want)).click(); await pg.wait_for_timeout(120)
        v=await pg.locator('#card .verdict').first.inner_text()
        if '✓' not in v: print(tag,"marked wrong:",want,v, await pg.locator('#card .ru').first.inner_text()); return False
        await pg.click('#next'); await pg.wait_for_timeout(150)
    return True
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for vp,mob in [({"width":390,"height":844},True),({"width":1280,"height":900},False)]:
            tag="phone" if mob else "desktop"
            ctx=await b.new_context(viewport=vp,device_scale_factor=2,is_mobile=mob,has_touch=mob)
            for h in ["https://fonts.googleapis.com/**","https://fonts.gstatic.com/**"]: await ctx.route(h,lambda r:r.fulfill(status=200,body=""))
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(B+"?ru"); await pg.evaluate("localStorage.setItem('gr-level',JSON.stringify('B1'))")
            # every Finnish grammar line: a full correct round, all topics, all levels
            for l in LINES:
                await pg.goto("about:blank"); await pg.goto(B+f"fi/{l}/#all"); await pg.wait_for_timeout(350)
                await pg.evaluate("localStorage.setItem('fi-level',JSON.stringify('all'))")
                await pg.reload(); await pg.wait_for_timeout(350)
                ok=await answer_round(pg, 10, f"{tag} {l}")
                if l=='cases' and mob: await pg.screenshot(path="/tmp/fi-cases.png")
                print(tag, l, "round ok" if ok else "round FAILED", "| title:", await pg.locator("h1").inner_text())
            # typing the right form, and a/o instead of ä/ö must be wrong
            await pg.goto("about:blank"); await pg.goto(B+"fi/verbs/#pres"); await pg.evaluate("localStorage.setItem('fi-verbs-prefs',JSON.stringify({topic:'pres',mode:'type'}))"); await pg.reload(); await pg.wait_for_timeout(400)
            okt=0
            for i in range(5):
                want=await pg.evaluate("window.__gr.answer()")
                await pg.fill('#ans',want); await pg.press("#ans","Enter"); await pg.wait_for_timeout(200)
                if '✓' in await pg.locator('#card .verdict').first.inner_text(): okt+=1
                await pg.click('#next'); await pg.wait_for_timeout(250)
            print(tag,"typed answers right:",okt,"of 5")
            await pg.goto("about:blank"); await pg.goto(B+"fi/local/#in"); await pg.evaluate("localStorage.setItem('fi-local-prefs',JSON.stringify({topic:'in',mode:'type'}))"); await pg.reload(); await pg.wait_for_timeout(400)
            bad=0
            for i in range(6):
                want=await pg.evaluate("window.__gr.answer()")
                plain=want.replace('ä','a').replace('ö','o')
                if plain==want: await pg.click('#next') if await pg.locator('#next').count() else None; continue
                await pg.fill('#ans',plain); await pg.press("#ans","Enter"); await pg.wait_for_timeout(200)
                if '✓' in await pg.locator('#card .verdict').first.inner_text(): bad+=1
                await pg.click('#next'); await pg.wait_for_timeout(250)
            print(tag,"a/o for ä/ö accepted (should be 0):",bad)
            # sentences: translate exactly
            await pg.goto("about:blank"); await pg.goto(B+"fi/sentences/#tr"); await pg.wait_for_timeout(400)
            ans=await pg.evaluate("window.__gr.answer()")
            await pg.fill("#ans",ans); await pg.press("#ans","Enter"); await pg.wait_for_timeout(150)
            print(tag,"sentence translate:",(await pg.locator(".verdict").inner_text())[:40])
            # subtopic link
            await pg.goto("about:blank"); await pg.goto(B+"fi/verbs/#pres/t1"); await pg.wait_for_timeout(500)
            print(tag,"subtopic:",await pg.evaluate("document.body.dataset.where"))
            print(tag,"page errors:",errs[:3])
            await ctx.close()
        await b.close()
asyncio.run(main())

async def extra():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        for h in ["https://fonts.googleapis.com/**","https://fonts.gstatic.com/**"]: await ctx.route(h,lambda r:r.fulfill(status=200,body=""))
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        for path in ["fi/","fi/challenge/","fi/tables/","fi/reading/","fi/phrases/","fi/writing/","fi/exam/","fi/cloze/","fi/dictionary/","fi/vocabulary/","fi/grammar/","fi/mix/","fi/placement/","fi/analysis/","fi/review/"]:
            await pg.goto("about:blank"); await pg.goto(B+path); await pg.wait_for_timeout(700)
            t=(await pg.locator("body").inner_text())[:60].replace("\n"," ")
            print("page",path,"|",t)
        await pg.goto("about:blank"); await pg.goto(B+"fi/"); await pg.wait_for_timeout(800); await pg.screenshot(path="/tmp/fi-home.png")
        print("extra page errors:",errs[:5]); await b.close()
asyncio.run(extra())
