import asyncio
from playwright.async_api import async_playwright
from testkit import check, done
B="http://localhost:8765/"
async def main():
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for name,vp in [("ip",{"width":393,"height":852}),("ipad",{"width":820,"height":1180})]:
            c=await b.new_context(viewport=vp,device_scale_factor=2,is_mobile=True,has_touch=True)
            for h in ["https://fonts.googleapis.com/**","https://fonts.gstatic.com/**"]: await c.route(h,lambda r:r.fulfill(status=200,body=""))
            pg=await c.new_page(); e=[]; pg.on("pageerror",lambda x:e.append(str(x)))
            await pg.goto(B+"de/#today"); await pg.wait_for_timeout(800)
            box=await pg.locator(".tabs").bounding_box()
            check(abs(box["y"]+box["height"]-vp["height"])<2, f"{name}: tab bar sits at the bottom", box)
            await pg.evaluate("window.scrollTo(0,400)"); await pg.wait_for_timeout(200)
            box=await pg.locator(".tabs").bounding_box()
            check(abs(box["y"]+box["height"]-vp["height"])<2, f"{name}: tab bar stays at the bottom after scrolling", box)
            if name=="ip":
                await pg.select_option("#langsel","ru"); await pg.wait_for_timeout(800)
                check(pg.url.split("#")[0].split("?")[0]==B+"ru/", "language menu switches to Russian", pg.url)
                await pg.goto(B+"de/vocabulary/#study"); await pg.wait_for_timeout(1200)
                await pg.locator("#fcard").click(); await pg.wait_for_timeout(450)
                check(await pg.locator(".fc-rate").count()>0, "a single tap turns the card")
                await pg.locator("#fcard").click(position={"x":40,"y":40}); await pg.wait_for_timeout(100); await pg.locator("#fcard").click(position={"x":40,"y":40}); await pg.wait_for_timeout(700)
                srs=await pg.evaluate("JSON.parse(localStorage.getItem('de-voc-srs')||'{}')")
                check(len(srs)==1, "a double tap on the turned card rates it Good", srs)
                await pg.locator("#fcard").dblclick(position={"x":40,"y":40}); await pg.wait_for_timeout(700)
                n=len(await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('de-voc-srs')||'{}'))"))
                check(n==2, "a double tap before turning also rates the card", n)
            errs+=e; await c.close()
        await b.close()
    done(errs)
asyncio.run(main())
