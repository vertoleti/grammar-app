"""Tests the German course: home tabs, units, grammar path, lesson and unit pages, a checkpoint that awards a badge,
pronunciation, culture notes and the review queue. Needs `python3 -m http.server 8765` in the repo root.
Run: python3 tools/test_course.py"""
import asyncio, json, sys
from playwright.async_api import async_playwright
B = "http://localhost:8765/de/"
fails = []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

async def answer_all(pg, n):
    for i in range(n):
        if not await pg.locator('#card button[data-act="f"]').count():
            if await pg.locator('#card button[data-act="a"]').count():
                await pg.locator('#card button[data-act="a"]').first.click(); await pg.wait_for_timeout(50)
        await pg.wait_for_timeout(120)
        want = await pg.evaluate("window.__gr.answer()")
        ks = await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
        if want not in ks: return False
        await pg.locator('#card button[data-act="f"]').nth(ks.index(want)).click(); await pg.wait_for_timeout(100)
        await pg.click('#next'); await pg.wait_for_timeout(120)
    return True

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(B); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(800)
        tabs = await pg.locator('.tabs a').evaluate_all("as=>as.map(a=>a.dataset.tab)")
        check(tabs == ['today', 'course', 'read', 'review', 'me'], f'five tabs: {tabs}')
        today = await pg.locator('#sess').inner_text()
        check('Find your level' in today and 'Unit 1' in today, 'Today: placement first for a new learner, then Unit 1')
        await pg.goto(B + '#course'); await pg.wait_for_timeout(500)
        n_units = await pg.locator('#units .cu').count(); n_open = await pg.locator('#units .cu[open]').count()
        n_less = await pg.locator('#units .grow:not(.chk):not(.side)').count(); n_chk = await pg.locator('#units .grow.chk').count(); n_area = await pg.locator('#units .grow:not(.chk):not(.side) .gt small').filter(has_text='·').count()
        check(n_units == 16 and n_open >= 1, f'Course tab: {n_units} units, {n_open} open')
        check(n_less == 65 and n_chk == 16 and n_area == 65, f'Course tab: {n_less} lessons, {n_chk} checkpoints, {n_area} with a topic area')
        for old, new in (('#progress', 'me'), ('#words', 'review'), ('#reading', 'read'), ('#units', 'course'), ('#grammar', 'course')):
            await pg.goto(B + old); await pg.wait_for_timeout(300)
            vis = await pg.evaluate("[...document.querySelectorAll('.tab')].filter(t=>!t.hidden).map(t=>t.id)")
            check(vis == ['t-' + new], f'old tab {old} opens {new}')
        # every lesson's drills, guide sections and every unit's assets exist
        bad = await pg.evaluate("""(async()=>{const K=GRCourse,out=[];const doc=new DOMParser().parseFromString(await fetch('grammar/').then(r=>r.text()),'text/html');
          for(const [id,L] of Object.entries(K.LESSONS)){ if(!doc.getElementById(L.g)) out.push(id+' guide '+L.g);
            for(const d of L.d){const x=K.split(d),ln=CATALOG.find(c=>c.id===x.line),t=ln&&ln.topics.find(t=>t.k===x.topic); if(!t) out.push(id+' drill '+d); else if(x.sub&&!(t.subs||[]).some(s=>s.k===x.sub)) out.push(id+' sub '+d);} }
          for(const u of K.UNITS){ if(u.read&&!TEXTS.find(t=>t.id===u.read)) out.push(u.id+' text '+u.read); (u.extra||[]).forEach(e=>{if(!TEXTS.find(t=>t.id===e)) out.push(u.id+' extra '+e)});
            const t=TEXTS.find(t=>t.id===u.read); if(t&&!t.culture) out.push(u.id+' no culture note '+u.read); }
          return out})()""")
        check(not bad, f'curriculum references resolve {bad[:8]}')
        # unit and lesson pages
        await pg.goto(B + 'course/#u2'); await pg.wait_for_timeout(600)
        check(await pg.locator('.usteps li').count() >= 8, 'unit page lists its steps')
        await pg.goto(B + 'course/#g07'); await pg.wait_for_timeout(1500)
        rule = await pg.locator('#rule').inner_text()
        check('accusative' in rule.lower(), 'lesson page shows the rule from the guide')
        assets = await pg.evaluate("[WRITING.length, PRON.length, PHRASES.length]")
        check(all(assets), f'course page has writing, pronunciation and phrasebook data {assets}')
        missing = await pg.evaluate("GRCourse.UNITS.flatMap(u=>[u.write&&!WRITING.find(w=>w.id===u.write)?u.write:null,u.pron&&!PRON.find(p=>p.id===u.pron)?u.pron:null,u.dialog&&!PHRASES.find(p=>p.id===u.dialog)?u.dialog:null]).filter(Boolean)")
        check(not missing, f'writing, pronunciation and dialogues exist {missing}')
        # the course bar: opening a step from the unit shows where you are
        await pg.goto(B + 'course/#u2'); await pg.wait_for_timeout(600)
        await pg.click('a[data-k="5"]'); await pg.wait_for_timeout(1200)
        bar = await pg.locator('.cbar').inner_text() if await pg.locator('.cbar').count() else ''
        check('Step 6 of' in bar and 'Family and home' in bar and 'Next' in bar, f'course bar on the unit’s reading step: {bar[:80]!r}')
        await pg.click('a.cbar-next'); await pg.wait_for_timeout(1200)
        bar = await pg.locator('.cbar').inner_text() if await pg.locator('.cbar').count() else ''
        check('Step 7 of' in bar, f'Next in the bar moves to the next step: {pg.url}')
        await pg.goto(B + '#today'); await pg.wait_for_timeout(500)
        check(await pg.locator('.cbar').count() == 0, 'no course bar on the home page')
        # checkpoint: all right → badge
        await pg.goto(B + 'checkpoint/#u1'); await pg.wait_for_timeout(900)
        total = int((await pg.locator('#card .meta').first.inner_text()).split('/')[-1].strip())
        ok = await answer_all(pg, total)
        await pg.wait_for_timeout(400)
        badge = await pg.evaluate("JSON.parse(localStorage.getItem('de-badges')||'{}')")
        check(ok and 'u1' in badge and badge['u1']['pct'] == 100, f'checkpoint u1 answered ({total} questions) and badge awarded: {badge}')
        check('First words' in await pg.locator('#card').inner_text(), 'result shows the new badge')
        await pg.goto(B + '#me'); await pg.wait_for_timeout(500)
        check(await pg.locator('#badges .bdg.got').count() == 1, 'Me tab shows 1 earned badge')
        await pg.goto(B + '#today'); await pg.wait_for_timeout(500)
        check('Unit 2' in await pg.locator('#sess').inner_text(), 'Today moves on to Unit 2 after the badge')
        # the checkpoint answers count as practice: the grammar path shows progress
        st = await pg.evaluate("GRCourse.lessonState('g03')")
        check(st['n'] > 0, f'lesson 3 has answers after the checkpoint ({st["st"]})')
        # spaced repetition: due grammar rules show up in Review and on the lesson
        keys = await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('de-gram-srs')||'{}')).filter(k=>k.startsWith('L:'))")
        check(len(keys) > 0, f'checkpoint answers made grammar review cards ({len(keys)})')
        # make lesson 3 solid and its rules due
        await pg.evaluate("""(()=>{const k='de-gram-srs',S=JSON.parse(localStorage.getItem(k)||'{}');S['L:de-basics:wo:wo_v2']=Object.assign(S['L:de-basics:wo:wo_v2']||{ease:2.5,ivl:3},{due:Date.now()-1000,m:Date.now()});localStorage.setItem(k,JSON.stringify(S));
          const st=JSON.parse(localStorage.getItem('de-basics-stats')||'{}');st.wo={n:10,ok:10,r:'1111111111',t:Date.now()};localStorage.setItem('de-basics-stats',JSON.stringify(st))})()""")
        await pg.goto(B + '#review'); await pg.reload(); await pg.wait_for_timeout(600)
        rv = await pg.locator('#rev').inner_text()
        check('grammar rule' in rv and 'Start the review' in rv, 'Review tab lists due grammar rules')
        check('Lesson 3' in rv, 'Review tab lists lesson 3 to refresh')
        await pg.click('#revgo'); await pg.wait_for_timeout(800)
        check('/mix/' in pg.url, f'Start the review opens the first queue item: {pg.url}')
        # pronunciation: listening round
        await pg.goto(B + 'pronunciation/#p2'); await pg.wait_for_timeout(500)
        for i in range(8):
            a = await pg.evaluate("(()=>{const b=[...document.querySelectorAll('[data-pick]')];return b.length})()")
            if not a: break
            # pick the word that was "played": read it from the play button
            w = await pg.locator('#pcard [data-say]').first.get_attribute('data-say')
            await pg.locator('#pcard [data-pick]', has_text=w).first.click(); await pg.wait_for_timeout(60)
            await pg.click('#pcard [data-next]'); await pg.wait_for_timeout(60)
        pr = await pg.evaluate("JSON.parse(localStorage.getItem('de-pron')||'{}')")
        check(pr.get('p2', {}).get('listen') == 100, f'pronunciation listening scored: {pr}')
        # reading: culture note
        await pg.goto(B + 'reading/#t=de-a2-haus'); await pg.wait_for_timeout(600)
        check('Culture note' in await pg.locator('#main').inner_text(), 'reading shows the culture note')
        # old addresses redirect
        await pg.goto(B + 'saetze/#tr'); await pg.wait_for_timeout(600)
        check('/de/sentences/#tr' in pg.url, f'old saetze address redirects: {pg.url}')
        check(not errs, f'no page errors {errs[:5]}')
        await b.close()
    print('FAILED' if fails else 'all passed', len(fails))
    sys.exit(1 if fails else 0)
asyncio.run(main())
