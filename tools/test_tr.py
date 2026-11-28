import asyncio, json
from playwright.async_api import async_playwright
B="http://localhost:8765/"
LINES=['verbs','cases','poss','be','post','modal','clause']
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
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        for vp,mob in [({"width":390,"height":844},True),({"width":1280,"height":900},False)]:
            tag="phone" if mob else "desktop"
            ctx=await b.new_context(viewport=vp,device_scale_factor=2,is_mobile=mob,has_touch=mob)
            for h in ["https://fonts.googleapis.com/**","https://fonts.gstatic.com/**"]: await ctx.route(h,lambda r:r.fulfill(status=200,body=""))
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(B+"?ru"); await pg.evaluate("localStorage.setItem('gr-level',JSON.stringify('B1'))")
            # every German grammar line: a full correct round, all topics, all levels
            for l in LINES:
                await pg.goto("about:blank"); await pg.goto(B+f"tr/{l}/#all"); await pg.wait_for_timeout(350)
                await pg.evaluate("localStorage.setItem('tr-level',JSON.stringify('all'))")
                await pg.reload(); await pg.wait_for_timeout(350)
                ok=await answer_round(pg, 10, f"{tag} {l}")
                if l in ('cases','verbs') and mob: await pg.screenshot(path=f"/tmp/tr-{l}.png")
                print(tag, l, "round ok" if ok else "round FAILED", "| title:", await pg.locator("h1").inner_text())
            # typing without ç, ş, ğ and with a capital I
            await pg.goto("about:blank"); await pg.goto(B+"tr/cases/#loc"); await pg.evaluate("localStorage.setItem('tr-cases-prefs',JSON.stringify({topic:'loc',mode:'type'}))"); await pg.reload(); await pg.wait_for_timeout(500)
            okt=0
            for i in range(5):
                want=await pg.evaluate("window.__gr.answer()")
                typed=want.replace('ç','c').replace('ş','s').replace('ğ','g').replace('İ','I').replace('’',"'")
                await pg.fill('#ans',typed); await pg.press("#ans","Enter"); await pg.wait_for_timeout(200)
                if '✓' in await pg.locator('#card .verdict').first.inner_text(): okt+=1
                await pg.click('#next'); await pg.wait_for_timeout(250)
            print(tag,"typed without ç ş ğ, right:",okt,"of 5")
            if not mob:
                # placement
                await pg.goto("about:blank"); await pg.goto(B+"tr/placement/"); await pg.wait_for_timeout(500)
                n=0
                while await pg.locator('#card button[data-act="f"]').count():
                    await pg.wait_for_timeout(150)
                    want=await pg.evaluate("(()=>{try{return window.__gr.answer()}catch(e){return null}})()")
                    if want is None: break
                    lv=(await pg.locator("#card .meta span").first.inner_text()).strip()[:2]
                    ks=await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
                    k=ks.index(want) if lv in ('A1','A2') else (ks.index(want)+1)%len(ks)
                    await pg.locator('#card button[data-act="f"]').nth(k).click(); await pg.wait_for_timeout(120); n+=1
                    await pg.click('#next'); await pg.wait_for_timeout(150)
                print("placement:",n,"questions, result",await pg.locator("#card .big").inner_text())
                await pg.click("#accept"); await pg.wait_for_timeout(600)
                print("after accept:",pg.url,"| tr-level",await pg.evaluate("localStorage.getItem('tr-level')"),"| ru gr-level untouched:",await pg.evaluate("localStorage.getItem('gr-level')"))
                # mix
                await pg.goto(B+"tr/mix/"); await pg.wait_for_timeout(500)
                lines=set()
                for i in range(10):
                    if not await pg.locator('#card button[data-act="f"]').count() and await pg.locator('#card button[data-act="a"]').count():
                        await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(40)
                    await pg.wait_for_timeout(150); await pg.locator('#card button[data-act="f"]').first.click(); await pg.wait_for_timeout(120)
                    lines.add((await pg.locator("#card .meta span").first.inner_text()).split(":")[0].split(" · ",1)[-1])
                    await pg.click('#next'); await pg.wait_for_timeout(150)
                print("mix lines:",sorted(lines))
            # Sätze
            await pg.goto("about:blank"); await pg.goto(B+"tr/cumleler/#tr"); await pg.wait_for_timeout(400)
            ans=await pg.evaluate("window.__gr.answer()")
            await pg.fill("#ans",ans); await pg.press("#ans","Enter"); await pg.wait_for_timeout(120)
            v1=await pg.locator(".verdict").inner_text(); await pg.click("#next"); await pg.wait_for_timeout(200)
            ans=await pg.evaluate("window.__gr.answer()"); w=ans.rstrip('.?!').split(' '); w=w[1:]+w[:1]
            await pg.fill("#ans"," ".join(w)); await pg.press("#ans","Enter"); await pg.wait_for_timeout(120)
            v2=await pg.locator(".verdict").inner_text()
            print(tag,"translate exact:",v1,"| wrong order:",v2)
            await pg.goto("about:blank"); await pg.goto(B+"tr/cumleler/#order"); await pg.wait_for_timeout(400)
            ans=await pg.evaluate("window.__gr.answer()")
            target=[x for x in ans.replace('.','').replace(',','').replace('?','').replace('!','').split(' ') if x not in ('—','–','-')]
            for wd in target:
                tiles=pg.locator('.bank .tile:not([disabled])'); n=await tiles.count()
                for k in range(n):
                    if (await tiles.nth(k).inner_text()).strip().lower()==wd.lower(): await tiles.nth(k).click(); await pg.wait_for_timeout(30); break
            first=(await pg.locator('.build .tile').first.inner_text()).strip()
            await pg.click('[data-act="check"]'); await pg.wait_for_timeout(120)
            print(tag,"word order:",await pg.locator(".verdict").inner_text(),"| first tile:",first,"| sentence:",ans)
            if mob: await pg.screenshot(path="/tmp/tr-order.png")
            await pg.goto("about:blank"); await pg.goto(B+"tr/cumleler/#err"); await pg.wait_for_timeout(400)
            bad=await pg.evaluate("window.__gr.answer()"); await pg.locator(".wtok").nth(bad).click(); await pg.wait_for_timeout(120)
            print(tag,"find the mistake:",(await pg.locator(".verdict").inner_text())[:60])
            # Tabellen
            await pg.goto("about:blank"); await pg.goto(B+"tr/tablolar/#case"); await pg.wait_for_timeout(400)
            t=await pg.evaluate("window.__gr.table()"); bl=await pg.evaluate("window.__gr.blanks()")
            for c in bl:
                r,k=map(int,c.split(':')); await pg.fill(f'input[data-c="{c}"]',t["rows"][r]["cells"][k].split('/')[0])
            await pg.locator('#f button.btn.go').click(); await pg.wait_for_timeout(120)
            print(tag,"table",t["title"],":",await pg.locator(".verdict").inner_text())
            if mob: await pg.screenshot(path="/tmp/tr-table.png")
            # Wortschatz
            await pg.goto(B+"tr/vocabulary/#study"); await pg.wait_for_timeout(1200)
            print(tag,"flashcards:",await pg.evaluate("window.__fc.cards().length"),"cards | meta:",(await pg.locator(".fc-meta").inner_text()).replace("\n"," ")[:90])
            if await pg.locator(".fc-show").count(): await pg.click(".fc-show"); await pg.wait_for_timeout(80); await pg.locator(".fc-rate.good").click(); await pg.wait_for_timeout(80)
            print(tag,"tr-voc-srs keys:",await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('tr-voc-srs')||'{}')).length"),"| ru voc-srs:",await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('voc-srs')||'{}')).length"))
            # hubs and language switch
            await pg.goto(B+"tr/"); await pg.wait_for_timeout(500)
            await pg.click('.tabs [data-tab="grammar"]'); await pg.wait_for_timeout(200)
            print(tag,"Turkish hub: lines",await pg.locator("#gram a.lc").count(),"| continue:",(await pg.locator("#hero .ht b").inner_text()),"| suggestions:",await pg.locator("#sugs li").count())
            await pg.screenshot(path=f"/tmp/tr-hub-{tag}.png",full_page=True)
            await pg.select_option('#langsel','ru'); await pg.wait_for_timeout(600)
            print(tag,"switch to Russian ->",pg.url.replace(B,'/'))
            await pg.select_option('#langsel','tr'); await pg.wait_for_timeout(600)
            await pg.goto(B); await pg.wait_for_timeout(500)
            print(tag,"opening the app root after choosing Türkçe ->",pg.url.replace(B,'/'))
            # the other Turkish pages
            for u,sel in [("tr/uyum/","#card .art"),("tr/reading/","#main a, #main .tl"),("tr/phrases/","#main a, #main li"),("tr/exam/","#main button"),("tr/dictionary/","#main"),("tr/cloze/","#main button, #main a"),("tr/writing/","#main a, #main li"),("tr/grammar/","#guide section"),("tr/review/","#week")]:
                await pg.goto("about:blank"); await pg.goto(B+u); await pg.wait_for_timeout(900)
                print(tag,u,await pg.locator(sel).count(),"|",(await pg.locator("h1").first.inner_text()))
            await pg.goto(B+"tr/uyum/"); await pg.wait_for_timeout(500)
            okc=0
            for i in range(6):
                it=await pg.evaluate("window.__gr.item()"); await pg.locator('#card .art').nth(it['a']).click(); await pg.wait_for_timeout(120)
                if '✓' in await pg.locator('#card .verdict').inner_text(): okc+=1
                await pg.wait_for_timeout(800)
            print(tag,"harmony drill right:",okc,"of 6")
            if mob: await pg.screenshot(path="/tmp/tr-uyum.png")
            await pg.goto(B+"tr/reading/#t=tr-a1-aile"); await pg.wait_for_timeout(800)
            if mob: await pg.screenshot(path="/tmp/tr-read.png")
            w=pg.locator('.reader [lang="tr"] .w, .reader .w').first
            if await w.count(): await w.click(); await pg.wait_for_timeout(500); print(tag,"lookup popover:",(await pg.locator('.lk, .lkpop, #lk').first.inner_text())[:120].replace("\n"," ") if await pg.locator('.lk, .lkpop, #lk').count() else 'none')
            print(tag,"errors",errs)
            await ctx.close()
        await b.close()
asyncio.run(main())
