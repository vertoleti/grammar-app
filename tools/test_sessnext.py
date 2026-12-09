"""Today's session (older home layout, Turkish): each step opened from Today ends with a "Next on Today" link
that leads to the following step: daily mix → words in context → Read & listen → back to Today."""
import asyncio
from playwright.async_api import async_playwright
from testkit import check, done, block_fonts, BASE as B


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        c = await b.new_context(viewport={"width": 393, "height": 852}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await block_fonts(c)
        pg = await c.new_page(); e = []; pg.on("pageerror", lambda x: e.append(str(x)))
        await pg.goto(B + "tr/"); await pg.wait_for_timeout(800)
        # daily mix
        await pg.locator('#sess .step').nth(1).click(); await pg.wait_for_timeout(800)
        check("/tr/mix/?s=1" in pg.url, "Today opens the daily mix as a session step", pg.url)
        for i in range(40):
            if await pg.locator("#again").count(): break
            if await pg.locator("#next").count() == 0: await pg.locator('#card .opt:not([aria-disabled="true"])').first.click(); await pg.wait_for_timeout(120)
            else: await pg.click("#next"); await pg.wait_for_timeout(450)
        t = (await pg.locator(".sessnext").inner_text()).replace("\n", " | ")
        check("Words in context" in t, "after the mix: next is words in context", t)
        await pg.click(".sessgo"); await pg.wait_for_timeout(1200)
        check("/tr/cloze/?s=1" in pg.url, "the link opens words in context", pg.url)
        for i in range(10):
            q = await pg.evaluate("window.__gr.q()"); await pg.locator(f'.opt[data-v="{q["a"]}"]').first.click(); await pg.wait_for_timeout(100); await pg.click("#next"); await pg.wait_for_timeout(100)
        t = (await pg.locator(".sessnext").inner_text()).replace("\n", " | ")
        check("Read:" in t, "after words in context: next is a text", t)
        await pg.click(".sessgo"); await pg.wait_for_timeout(1200)
        check("/tr/reader/?s=1#t=" in pg.url, "the link opens the text in Read & listen", pg.url)
        await pg.click('[data-act="finish"]'); await pg.wait_for_timeout(600)
        t = (await pg.locator("#lrdone .sessnext").inner_text()).replace("\n", " | ")
        check("Mistakes" in t, "finishing the text offers the next step (the new mistakes)", t)
        await pg.goto(B + "tr/"); await pg.wait_for_timeout(800)
        rows = [((await x.get_attribute("class")), (await x.inner_text()).replace("\n", " ")) for x in await pg.locator("#sess .step").all()]
        ticked = [t for c, t in rows if "done" in c]
        check(len(ticked) == 3 and all(any(k in t for t in ticked) for k in ("Daily mix", "Words in context", "Read:")), "Today ticks the mix, words in context and the text", rows)
        check(any("mistakes" in t and "done" not in c for c, t in rows), "the mix's wrong answers make Mistakes a step to do", rows)
        await b.close()
    done(e)

asyncio.run(main())
