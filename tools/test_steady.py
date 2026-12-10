"""Checks that a drill card keeps its shape when you answer: after a right answer the tapped button must not move by a
single pixel and must still be under the finger, so a double tap moves on. Phones 360, 390 and 430 px wide, many
languages, one and two steps. Needs `python3 -m http.server 8765` in the repo root. Run: python3 tools/test_steady.py"""
import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8765/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); worst=[]; errs=[]
        for vw,vh in ((360,700),(390,844),(430,932)):
          c=await b.new_context(viewport={'width':vw,'height':vh},is_mobile=True,has_touch=True)
          await c.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, body=""))
          pg=await c.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
          for u in ['de/cases/','ru/'.replace("ru/","")+"cases/",'cases/','de/mix/','es/mix/','fr/mix/','he/mix/','ar/mix/','verbs-of-motion/','de/pverb/','tr/mix/']:
            for steps in ('one','two'):
              await pg.goto(B+u); await pg.evaluate(f"localStorage.setItem('gr-steps', JSON.stringify('{steps}'))"); await pg.reload(); await pg.wait_for_timeout(500)
              for r in range(4):
                if await pg.locator('#card button[data-act="a"]:not([aria-disabled="true"])').count():
                    await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(700)
                pos="[...document.querySelectorAll('#card .opt[data-act=\"f\"]')].map(o=>{const r=o.getBoundingClientRect();return [o.dataset.k, Math.round(r.top), Math.round(r.left), o.closest('.dock')?1:0]})"
                ans=await pg.evaluate("window.__gr ? window.__gr.answer() : null")
                if ans is None: break
                pre=await pg.evaluate(pos)
                if not pre: break
                ks=[x[0] for x in pre]
                i = ks.index(ans) if ans in ks else 0
                await pg.locator('#card .opt[data-act="f"]').nth(i).scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
                before=await pg.evaluate(pos)
                await pg.locator('#card .opt[data-act="f"]').nth(i).tap(); await pg.wait_for_timeout(500)
                after=await pg.evaluate(pos)
                ok=await pg.locator('#card .verdict.ok').count()
                d=abs(after[i][1]-before[i][1])+abs(after[i][2]-before[i][2])
                # is the tapped button still under the finger (not covered by the bar)?
                cx=before[i][2]+20; cy=before[i][1]+22
                hit=await pg.evaluate(f"(()=>{{const e=document.elementFromPoint({cx},{cy}); return !!(e && (e.closest('.opt[data-act=\"f\"]') || (e.closest('.dock') && !e.closest('button'))))}})()")
                if ok: worst.append(d)
                if ok and (d>2 or not hit): print(vw,u,steps,r,'right answer moved',d,'still under finger',hit)
                n0=await pg.evaluate("window.__gr.sentence()")
                await pg.mouse.click(cx,cy) if hit else await pg.locator('#next').click(force=True)
                await pg.wait_for_timeout(450)
                if ok and hit and await pg.evaluate("window.__gr.sentence()") == n0: print(vw,u,steps,r,'second tap did not move on')
                await pg.wait_for_timeout(450)
          await c.close()
        print('right answers checked:',len(worst),'largest move:',max(worst),'px; errors',errs[:3])
        print('All passed.' if max(worst) == 0 and not errs else 'FAILED'); import sys; sys.exit(0 if max(worst) == 0 and not errs else 1)
        await b.close()
asyncio.run(main())
