import asyncio
from playwright.async_api import async_playwright
from testkit import check, done
B="http://localhost:8765/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        c=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True)
        for h in ["https://fonts.googleapis.com/**","https://fonts.gstatic.com/**"]: await c.route(h,lambda r:r.fulfill(status=200,body=""))
        pg=await c.new_page(); e=[]; pg.on("pageerror",lambda x:e.append(str(x)))
        await pg.goto(B+"de/"); await pg.wait_for_timeout(800)
        steps=[t.split("\n")[1] for t in await pg.locator("#sess .step").all_inner_texts()]
        check(steps[:2]==["Review","Find your level"] and any(x.startswith("Unit 1") for x in steps) and steps[-1].startswith("Read:"), "fresh German Today: review, placement, unit 1, a text", steps)
        await pg.screenshot(path="/tmp/sess.png", full_page=True)
        # do the mix via the session link
        await pg.click("#sess .hbtn"); await pg.wait_for_timeout(700)
        check("/de/placement/?s=1" in pg.url, "the Today button opens the placement test", pg.url)
        await pg.goto(B+"de/mix/?s=1"); await pg.wait_for_timeout(700)
        for i in range(30):
            if await pg.locator("#again").count(): break
            if await pg.locator("#next").count()==0:
                await pg.locator('#card .opt:not([aria-disabled="true"])').first.click(); await pg.wait_for_timeout(120)
            else:
                await pg.click("#next"); await pg.wait_for_timeout(450)
        check(await pg.locator("#again").count()>0, "a session mix round can be finished")
        check(await pg.evaluate("localStorage.getItem('de-done-de-mix')") is not None, "finishing it saves the day's done mark")
        await pg.click(".topnav .back"); await pg.wait_for_timeout(800)
        check(pg.url.endswith("/de/#today") and await pg.locator("#t-today").is_visible(), "Back returns to Today", pg.url)
        rv=await pg.locator("#sess .step").first.inner_text()
        check("Nothing due" not in rv, "wrong answers in the mix make Review a to-do", rv)
        await b.close()
    done(e)
asyncio.run(main())
