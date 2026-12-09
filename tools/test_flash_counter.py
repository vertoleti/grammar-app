"""Flashcards: one card size, and a counter you can trust.

- The study card is the same height on its front and back, and for every word, on a phone and on a computer;
  a long back side scrolls inside the card.
- The counter (new · learning · due) goes down and up as cards are answered, and Undo puts it back.
- "learning" counts the cards due within 20 minutes, as the home page does; one due later today is not counted
  but is named on the Done screen."""
import asyncio, json, time
from playwright.async_api import async_playwright
from testkit import check, done, block_fonts, launch, BASE as B

COUNTS = "[...document.querySelectorAll('.fc-hsub em')].map(e => +e.textContent)"


async def main():
    async with async_playwright() as p:
        b = await launch(p); errs = []
        for vw, vh in [(390, 760), (1200, 850)]:
            c = await b.new_context(viewport={'width': vw, 'height': vh}); await block_fonts(c)
            pg = await c.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(B + 'de/vocabulary/'); await pg.evaluate('localStorage.clear()')
            await pg.goto(B + 'de/vocabulary/#study'); await pg.wait_for_selector('#fcard')
            hs = set()
            for _ in range(4):
                hs.add(await pg.evaluate("Math.round(document.getElementById('fcard').getBoundingClientRect().height)"))
                await pg.click('[data-act=show]'); await pg.wait_for_selector('#fcard.shown')
                hs.add(await pg.evaluate("Math.round(document.getElementById('fcard').getBoundingClientRect().height)"))
                await pg.click('[data-act=rate][data-r="3"]'); await pg.wait_for_timeout(150)
            check(len(hs) == 1, f'{vw}px: every card, front and back, is one height', sorted(hs))
            bottom = await pg.evaluate("document.getElementById('fcard').getBoundingClientRect().bottom <= document.querySelector('.fc-bottom').getBoundingClientRect().top")
            check(bottom, f'{vw}px: the card ends above the answer buttons')
            await c.close()

        c = await b.new_context(viewport={'width': 390, 'height': 700}); await block_fonts(c)
        pg = await c.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        # a long back side (Russian noun with its table open) scrolls inside the card
        await pg.goto(B + 'ru/vocabulary/'); await pg.evaluate('localStorage.clear()')
        await pg.goto(B + 'ru/vocabulary/#study'); await pg.wait_for_selector('#fcard')
        for _ in range(10):
            await pg.click('[data-act=show]'); await pg.wait_for_selector('#fcard.shown')
            if await pg.locator('#fcard details.fc-forms').count():
                await pg.click('#fcard details.fc-forms summary'); await pg.wait_for_timeout(150)
                r = await pg.evaluate("(() => { const e = document.getElementById('fcard'); return [e.clientHeight, e.scrollHeight, e.classList.contains('more')]; })()")
                if r[1] > r[0]:
                    check(r[2], 'a long back side scrolls inside the card, with a fade at the edge', r)
                    break
            await pg.click('[data-act=rate][data-r="3"]'); await pg.wait_for_timeout(150)
        else:
            check(False, 'found a card with a long back side')

        # the counter
        await pg.goto(B + 'de/vocabulary/'); await pg.evaluate('localStorage.clear()')
        await pg.goto(B + 'de/vocabulary/#study'); await pg.wait_for_selector('#fcard')
        seen = [await pg.evaluate(COUNTS)]
        for r in [3, 1, 4]:
            await pg.click('[data-act=show]'); await pg.click(f'[data-act=rate][data-r="{r}"]'); await pg.wait_for_timeout(150)
            seen.append(await pg.evaluate(COUNTS))
        check(seen == [[20, 0, 0], [19, 1, 0], [18, 2, 0], [17, 2, 0]], 'new and learning change with each answer (Easy leaves learning)', seen)
        await pg.click('[data-act=undo]'); await pg.wait_for_timeout(150)
        check(await pg.evaluate(COUNTS) == [18, 2, 0], 'Undo puts the counter back', await pg.evaluate(COUNTS))
        await pg.goto(B + 'de/#review'); await pg.wait_for_timeout(700)
        check('2 flashcards due' in await pg.inner_text('body'), 'the home page counts the same 2 learning cards')

        # a learning card due in 45 minutes is not "learning" now, but the Done screen names it
        now = int(time.time() * 1000)
        srs = {'de-wrd-0005|r': {'q': 'learn', 's': 1, 'ease': 2.5, 'ivl': 0, 'lap': 0, 'reps': 2, 'due': now + 45 * 60000, 'm': now}}
        await pg.evaluate(f"localStorage.clear(); localStorage.setItem('de-voc-srs', {json.dumps(json.dumps(srs))}); localStorage.setItem('de-voc-settings', JSON.stringify({{perDay: 0}}))")
        await pg.goto(B + 'de/vocabulary/#study'); await pg.wait_for_selector('.fc-empty')
        check(await pg.evaluate(COUNTS) == [0, 0, 0], 'a card due later today is not counted as learning now', await pg.evaluate(COUNTS))
        txt = await pg.inner_text('.fc-empty')
        check('1 card is still being learned' in txt, 'the Done screen says it comes back later today', txt[:160])
        done(errs)
        await b.close()

asyncio.run(main())
