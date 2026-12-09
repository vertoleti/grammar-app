"""Text size and quick word lookup.

Text size: the default is a step smaller than the browser's (15px of 16), the "Aa" button in an exercise header
and the Appearance setting on the home page change it, it is kept after a reload, and it reaches every page.
Lookup: the page's decks load in the background before any word is tapped, and meanings from the decks show at
once while the web suggestions (held back here for 2.5 s) are still on their way."""
import asyncio, json
from playwright.async_api import async_playwright
from testkit import check, done, block_fonts, launch, BASE as B

WIK = {"de": [{"partOfSpeech": "Noun", "language": "German", "definitions": [{"definition": "<a>family</a>"}]}]}
MM = {"responseData": {"translatedText": "family"}, "matches": [{"translation": "family", "quality": "80"}]}

ROOT_PX = "parseFloat(getComputedStyle(document.documentElement).fontSize)"


async def main():
    async with async_playwright() as p:
        b = await launch(p)
        c = await b.new_context(viewport={'width': 390, 'height': 800})
        await block_fonts(c)

        async def slow(body):
            async def h(route):
                await asyncio.sleep(2.5)
                try:
                    await route.fulfill(status=200, content_type='application/json', body=json.dumps(body), headers={'Access-Control-Allow-Origin': '*'})
                except Exception:
                    pass
            return h
        await c.route('https://en.wiktionary.org/**', await slow(WIK))
        await c.route('https://api.mymemory.translated.net/**', await slow(MM))
        pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))

        # ---- text size ----
        await pg.goto(B + 'ru/cases/'); await pg.wait_for_selector('.fbtn')
        check(await pg.evaluate(ROOT_PX) == 15, 'default text is 15px', await pg.evaluate(ROOT_PX))
        sent = await pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.ru')).fontSize)")
        await pg.click('.fbtn'); await pg.wait_for_selector('.fpop:not([hidden])')
        check((await pg.inner_text('.fpop output')) == 'Default', 'the control says Default')
        await pg.click('.fpop [data-fs="1"]'); await pg.click('.fpop [data-fs="1"]')
        check(await pg.evaluate(ROOT_PX) == 17.5, 'A+ twice: 17.5px', await pg.evaluate(ROOT_PX))
        bigger = await pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.ru')).fontSize)")
        check(bigger > sent * 1.1, 'the exercise sentence grows with it', (sent, bigger))
        check(await pg.is_visible('.fpop [data-fs="0"]'), 'Reset shows once changed')
        await pg.keyboard.press('Escape')
        check(await pg.is_hidden('.fpop'), 'Escape closes the panel')
        await pg.goto(B + 'de/vocabulary/'); await pg.wait_for_timeout(300)
        check(await pg.evaluate(ROOT_PX) == 17.5, 'kept on another page after loading', await pg.evaluate(ROOT_PX))
        await pg.goto(B + 'de/#me'); await pg.wait_for_selector('.fontpick output', state='attached')
        await pg.evaluate("document.querySelectorAll('details.fold').forEach(d => d.open = true)")
        check((await pg.inner_text('.fontpick output')) == '109%', 'home Appearance shows the size', await pg.inner_text('.fontpick output'))
        for _ in range(6):
            if await pg.is_enabled('.fontpick [data-fs="-1"]'):
                await pg.click('.fontpick [data-fs="-1"]')
        check(await pg.evaluate(ROOT_PX) == 13, 'A− stops at the smallest size', await pg.evaluate(ROOT_PX))
        check(await pg.is_disabled('.fontpick [data-fs="-1"]'), 'A− is disabled at the smallest')
        await pg.click('.fontpick [data-fs="0"]')
        check(await pg.evaluate(ROOT_PX) == 15 and await pg.evaluate("localStorage.getItem('gr-font')") is None, 'Reset goes back to the default and forgets the setting')

        # ---- lookup ----
        await pg.goto(B + 'de/reading/#t=de-a1-familie'); await pg.wait_for_selector('.rtext .sent')
        await pg.wait_for_timeout(3500)
        decks = await pg.evaluate("performance.getEntriesByType('resource').filter(e => /vocabulary\\/.*\\.tsv/.test(e.name)).length")
        check(decks > 0, 'decks load in the background before any tap', decks)
        r = await pg.evaluate("""new Promise(res => { const t0 = performance.now(), seen = [];
            GRLookup.suggestLive('de', 'Familie', ['family'], (x, done) => { seen.push({ ms: Math.round(performance.now() - t0), n: x.list.length, done }); if (done) res(seen); }); })""")
        check(r[0]['ms'] < 100 and r[0]['n'] >= 1 and not r[0]['done'], 'deck meaning shows at once, web still loading', r[0])
        check(r[-1]['done'], 'then finishes when the web answers', r[-1])
        t = await pg.evaluate("""GRLookup.load('de').then(cards => { const t0 = performance.now(); for (let i = 0; i < 200; i++) GRLookup.find(cards, 'Familie', 'de'); return [performance.now() - t0, GRLookup.find(cards, 'Familie', 'de').exact]; })""")
        check(t[1] and t[0] < 50, '200 exact lookups take under 50 ms', round(t[0], 1))
        # the popover: tap a word; chips appear before the web answers
        box = await pg.evaluate("""(()=>{const s=document.querySelector('.rtext .sent');const w=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const m=n.textContent.match(/[A-Za-zÄÖÜäöüß]{4,}/);if(m){const r=document.createRange();r.setStart(n,m.index+1);r.setEnd(n,m.index+2);const b=r.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}}}})()""")
        await pg.mouse.click(box['x'], box['y'])
        await pg.wait_for_selector('.lk:not([hidden]) #lksug', timeout=3000)
        await pg.wait_for_timeout(300)
        check(await pg.locator('#lksug .lk-wait').count() == 1, 'the popover says it is still looking', await pg.inner_text('#lksug'))
        await pg.wait_for_timeout(3000)
        check(await pg.locator('#lksug .lk-wait').count() == 0, 'and stops saying so when done', await pg.inner_text('#lksug'))
        done(errs)
        await b.close()

asyncio.run(main())
