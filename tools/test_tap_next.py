import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8765/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        c=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        pg=await c.new_page(); e=[]; pg.on("pageerror",lambda x:e.append(str(x)))
        # A right answer tapped again moves on even straight away (a double tap); after a wrong answer a tap within 0.4 s is ignored
        for u in ["cases/","de/cases/","es/mix/","mix/"]:
            for right in (True, False):
                await pg.goto(B+u); await pg.evaluate("localStorage.setItem('gr-steps', JSON.stringify('one'))"); await pg.reload(); await pg.wait_for_timeout(600)
                before=await pg.locator("#card .meta > span").last.inner_text()
                ans=await pg.evaluate("window.__gr.answer()")
                ks=await pg.locator('#card .opt[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
                i=ks.index(ans) if right else next(j for j,k in enumerate(ks) if k!=ans)
                o=pg.locator('#card .opt[data-act="f"]').nth(i)
                await o.click(); await pg.wait_for_timeout(180); await o.click(force=True); await pg.wait_for_timeout(250)
                after=await pg.locator("#card .meta > span").last.inner_text()
                print(u, "right" if right else "wrong", "| double tap:", before, "→", after, "| ok:", (after!=before)==right)
                if not right:
                    await pg.wait_for_timeout(300); await o.click(force=True); await pg.wait_for_timeout(250)
                    print(u, "wrong, tapped again later →", await pg.locator("#card .meta > span").last.inner_text())
        await pg.goto(B+"de/genus/"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("window.__gr.noun()"); wrong=[g for g in "mfn" if g!=n["g"]][0]
        await pg.click(f'.art[data-g="{wrong}"]'); await pg.wait_for_timeout(500)
        i1=await pg.evaluate("window.__gr.noun().w"); await pg.click(f'.art[data-g="{wrong}"]', force=True); await pg.wait_for_timeout(200)
        print("genus wrong then tap again → new noun:", (await pg.evaluate("window.__gr.noun().w"))!=n["w"])
        await pg.goto(B+"de/phrases/#s=doctor"); await pg.wait_for_timeout(400); await pg.click('[data-tab="x"]'); await pg.wait_for_timeout(200)
        await pg.locator(".pb .opt").first.click(); await pg.wait_for_timeout(500); await pg.locator(".pb .opt").first.click(force=True); await pg.wait_for_timeout(200)
        print("phrase drill question index:", await pg.evaluate("window.__gr.drill().n"))
        print("errors",e); await b.close()
asyncio.run(main())
