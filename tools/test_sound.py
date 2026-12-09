"""Sound and speech: answer sounds (and their switch), Repeat after me in Read & listen, and answering a
flashcard out loud. The browser's voice and speech recognition are replaced by fakes, so this runs headless."""
import asyncio, json
from playwright.async_api import async_playwright
from testkit import check, done, block_fonts, BASE as B

FAKES = """
window.__tones = [];
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) { const o = AC.prototype.createOscillator; AC.prototype.createOscillator = function () { const x = o.call(this); const s = x.start.bind(x); x.start = t => { window.__tones.push(Math.round(x.frequency.value)); s(t); }; return x; }; }
  // a voice that "speaks" each text in 400 ms
  window.__spoken = [];
  const fake = { speaking: false, paused: false, pending: false,
    getVoices: () => [{ name: 'Test', lang: 'de-DE', voiceURI: 'test', default: true }],
    speak(u) { window.__spoken.push(u.text); this.speaking = true; setTimeout(() => { this.speaking = false; u.onend && u.onend(); }, 400); },
    cancel() { this.speaking = false; }, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {} };
  Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  // speech recognition that hears window.__say
  function Rec() {}
  Rec.prototype.start = function () { setTimeout(() => { const alt = { transcript: window.__say || '' }; this.onresult && this.onresult({ results: [[alt]] }); this.onend && this.onend(); }, 50); };
  Rec.prototype.stop = function () {};
  window.webkitSpeechRecognition = window.SpeechRecognition = Rec;
})();
"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
        c = await b.new_context(viewport={"width": 393, "height": 852}, is_mobile=True, has_touch=True)
        await block_fonts(c); await c.add_init_script(FAKES)
        pg = await c.new_page(); e = []; pg.on("pageerror", lambda x: e.append(str(x)))

        # 1. answer sounds in a grammar drill
        await pg.goto(B + "de/cases/"); await pg.wait_for_timeout(600)
        await pg.locator('#card .opt').first.click(); await pg.wait_for_timeout(300)
        tones = await pg.evaluate("window.__tones")
        ok = await pg.locator('#exp .verdict.ok').count() > 0
        check(tones in ([659, 880], [220, 175]), "an answer plays a tone", tones)
        check((tones == [659, 880]) == ok, "rising tone for right, low tone for wrong", (ok, tones))

        # 2. the switch in the voice settings
        await pg.click(".vbtn"); await pg.wait_for_timeout(200)
        check(await pg.locator("#vsfx").is_checked(), "Answer sounds is on by default")
        await pg.click("#vsfx"); await pg.wait_for_timeout(100)
        check(json.loads(await pg.evaluate("localStorage.getItem('gr-voice')")).get("sfx") is False, "switching it off is saved")
        await pg.evaluate("window.__tones = []; GRVoice.sfx('ok')")
        check(await pg.evaluate("window.__tones") == [], "no tones once switched off")
        await pg.evaluate("localStorage.setItem('gr-voice', JSON.stringify({auto:false,rate:1,sfx:true}))")

        # 3. Repeat after me in Read & listen
        await pg.goto(B + "de/reader/#t=de-a1-familie"); await pg.wait_for_timeout(800)
        sh = pg.locator('[data-act="shadow"]')
        check(await sh.count() == 1 and await sh.get_attribute("aria-pressed") == "false", "the player has a Repeat after me button, off at first")
        await sh.click(); await pg.click("#lrplay")
        await pg.wait_for_timeout(600)
        check(await pg.locator("#lrturn").is_visible() and await pg.locator("#lrtext .lr-s.turn").count() == 1, "after a sentence: your turn, with the sentence marked")
        check(len(await pg.evaluate("window.__spoken")) == 1, "the next sentence waits during your turn")
        await pg.wait_for_timeout(2300)
        spoken = await pg.evaluate("window.__spoken")
        check(len(spoken) >= 2 and spoken[0] != spoken[1], "then the next sentence plays", spoken[:2])
        await pg.click("#lrplay"); await pg.wait_for_timeout(100)
        check(not await pg.locator("#lrturn").is_visible() and await pg.locator("#lrtext .lr-s.turn").count() == 0, "pausing clears your turn")
        await pg.reload(); await pg.wait_for_timeout(700)
        check(await pg.locator('[data-act="shadow"]').get_attribute("aria-pressed") == "true", "the choice is remembered")

        # 4. answer a flashcard out loud
        await pg.evaluate("localStorage.setItem('de-voc-srs', JSON.stringify({'de-wrd-0001|r':{q:'review',s:0,ease:2.5,ivl:4,lap:0,reps:3,due:Date.now()+4*864e5,m:Date.now()-864e5}}))")
        await pg.goto(B + "de/vocabulary/#study"); await pg.wait_for_timeout(800)
        seen = False
        for i in range(40):
            if "recall" in await pg.locator(".fc-meta").inner_text(): seen = True; break
            check(await pg.locator('[data-act="sayit"]').count() == 0, "recognise cards have no Say it button") if i == 0 else None
            await pg.click(".fc-show"); await pg.wait_for_timeout(80); await pg.click(".fc-rate.good"); await pg.wait_for_timeout(120)
        check(seen, "a recall card comes up")
        await pg.evaluate("window.__say = 'der Tisch'")
        await pg.evaluate("window.__tones = []")
        await pg.click('[data-act="sayit"]'); await pg.wait_for_timeout(400)
        typed = await pg.locator(".fc-typed").inner_text()
        check("Correct" in typed and "said right" in typed, "saying “der Tisch” answers the card", typed)
        check(await pg.locator(".fc-rate.sug b").inner_text() == "Good", "and suggests Good")
        check(await pg.evaluate("window.__tones") == [659, 880], "with the right-answer tone")

        # 5. listen hands-free to a list of words
        await pg.goto(B + "de/vocabulary/#browse"); await pg.wait_for_timeout(800)
        await pg.evaluate("window.__spoken = []")
        await pg.click("#blplay"); await pg.wait_for_timeout(3300)
        spoken = await pg.evaluate("window.__spoken")
        first = (await pg.locator("#bl li").first.inner_text()).split("\n")
        check(len(spoken) >= 2 and spoken[0] in first[0], "Listen plays the first word, then its English", spoken[:3])
        check(await pg.locator("#blplay").get_attribute("aria-pressed") == "true", "the button turns into Stop")
        await pg.click("#blplay"); await pg.wait_for_timeout(200)
        n = len(await pg.evaluate("window.__spoken")); await pg.wait_for_timeout(2500)
        check(len(await pg.evaluate("window.__spoken")) == n and await pg.locator("#blnow").inner_text() == "", "Stop stops it")
        srs = await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('de-voc-srs')||'{}')).length")
        await pg.click("#blplay"); await pg.wait_for_timeout(500); await pg.evaluate("location.hash='#study'"); await pg.wait_for_timeout(300)
        n = len(await pg.evaluate("window.__spoken")); await pg.wait_for_timeout(2500)
        check(len(await pg.evaluate("window.__spoken")) <= n + 1, "leaving the list stops it")
        check(await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('de-voc-srs')||'{}')).length") == srs, "listening does not change the reviews")
        await b.close()
    done(e)

asyncio.run(main())
