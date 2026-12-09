"""Tests listening and speaking: the Speak answer mode, the Listen & speak session and its Today step, speaking flashcards,
shadowing in the reader, and the iPhone paths (recording instead of recognition, speech that waits after a cancel,
speech retried when it never starts). Speech synthesis, recognition and the microphone are stubbed, so no voice or
microphone is needed. Needs `python3 -m http.server 8765` in the repo root.
Run: python3 tools/test_speech.py"""
import asyncio, sys
from playwright.async_api import async_playwright
B = "http://localhost:8765/"
IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
fails = []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

# A speech synthesizer that logs what it is asked to do. window.__ttsDead: utterances never start (a stuck synthesizer).
TTS = """(() => {
  const log = window.__tts = [];
  const voices = [{ name: 'Anna', lang: 'de-DE', voiceURI: 'anna', default: true, localService: true }, { name: 'Milena', lang: 'ru-RU', voiceURI: 'milena', localService: true }];
  let q = [], cur = null;
  const S = { speaking: false, pending: false, paused: false, getVoices: () => voices, addEventListener() {}, onvoiceschanged: null,
    speak(u) { log.push(['speak', u.text, u.voice ? u.voice.name : '', Date.now()]); q.push(u); S.pending = true; if (!cur) next(); },
    cancel() { log.push(['cancel', '', '', Date.now()]); const all = [cur, ...q].filter(Boolean); q = []; cur = null; S.speaking = false; S.pending = false; all.forEach(u => u.onerror && u.onerror({ error: 'interrupted' })); },
    resume() {}, pause() {} };
  function next() {
    cur = q.shift(); S.pending = q.length > 0; if (!cur) { S.speaking = false; return; }
    S.speaking = true; const u = cur;
    if (window.__ttsDead && u.text.trim()) return;
    setTimeout(() => { if (cur !== u) return; u.onstart && u.onstart(); setTimeout(() => { if (cur !== u) return; log.push(['end', u.text, '', Date.now()]); cur = null; u.onend && u.onend(); next(); }, 30); }, 10);
  }
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
})();"""
# Speech recognition that "hears" what the test puts in window.__heard (null: nothing heard).
REC = """(() => {
  window.__heard = [];
  window.SpeechRecognition = window.webkitSpeechRecognition = function () {
    const r = this; r.start = () => setTimeout(() => { const t = window.__heard.shift();
      if (t == null) { r.onerror && r.onerror({ error: 'no-speech' }); r.onend && r.onend(); return; }
      r.onresult && r.onresult({ results: [[{ transcript: t }]] }); r.onend && r.onend(); }, 40);
    r.stop = () => {}; r.abort = () => {};
  };
})();"""
# A microphone and recorder (iPhone): every recording is a tiny mp4 blob.
MIC = """(() => {
  window.__mic = [];
  const stream = { getTracks: () => [{ stop() { window.__mic.push('stop'); } }] };
  navigator.mediaDevices = navigator.mediaDevices || {};
  navigator.mediaDevices.getUserMedia = () => { window.__mic.push('open'); return Promise.resolve(stream); };
  window.MediaRecorder = function () { const r = this; r.state = 'inactive'; r.mimeType = 'audio/mp4';
    r.start = () => { r.state = 'recording'; };
    r.stop = () => { r.state = 'inactive'; setTimeout(() => { r.ondataavailable && r.ondataavailable({ data: new Blob(['x'], { type: 'audio/mp4' }) }); r.onstop && r.onstop(); }, 10); }; };
  window.MediaRecorder.isTypeSupported = m => m === 'audio/mp4';
  navigator.audioSession = { type: 'auto' };
  window.__sessions = []; let t = 'auto';
  Object.defineProperty(navigator.audioSession, 'type', { get: () => t, set: v => { t = v; window.__sessions.push(v); } });
})();"""

async def setmode(pg, m):
    # on a phone the answer modes are in the Settings sheet
    if not await pg.locator(f'#modes [data-m="{m}"]').is_visible():
        await pg.locator('.setbtn').click(); await pg.wait_for_timeout(300)
    await pg.locator(f'#modes [data-m="{m}"]').click(); await pg.wait_for_timeout(200)
    if await pg.locator('.sheethead .done').is_visible():
        await pg.locator('.sheethead .done').click(); await pg.wait_for_timeout(300)

async def mic_tap(pg, sel='#card [data-act="mic"]'):
    await pg.locator(sel).first.click(); await pg.wait_for_timeout(250)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        # ---------- desktop: recognition ----------
        ctx = await b.new_context(viewport={'width': 390, 'height': 844})
        await ctx.add_init_script(TTS); await ctx.add_init_script(REC)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(B + 'de/'); await pg.evaluate("localStorage.clear()")
        await pg.goto(B + 'de/cases/'); await pg.wait_for_timeout(600)
        check(await pg.locator('#modes [data-m="say"]').count() == 1, 'drill page: a Speak button among the answer modes')
        await setmode(pg, 'say'); await pg.wait_for_timeout(300)
        check(await pg.locator('#card [data-act="mic"]').count() == 1, 'Speak mode: a microphone button instead of the choices')
        check(await pg.locator('#card button[data-act="f"]').count() == 0, 'Speak mode: no choices shown before speaking')
        # right answer said
        sent = await pg.evaluate("window.__gr.sentence()")
        await pg.evaluate("s => window.__heard.push(s)", sent)
        await mic_tap(pg); await pg.wait_for_timeout(300)
        v = await pg.locator('#card .verdict').inner_text() if await pg.locator('#card .verdict').count() else ''
        check('Correct' in v, f'Speak: saying the right sentence is marked correct ({v[:40]!r})')
        check(await pg.locator('#card .heardl').count() == 1, 'Speak: the answer shows what was heard')
        spoken = await pg.evaluate("window.__tts.filter(x => x[0] === 'speak').map(x => x[1])")
        check(any(sent.replace('  ', ' ')[:12] in t for t in spoken), 'Speak: the voice then says the sentence')
        await pg.click('#next'); await pg.wait_for_timeout(400)
        # a wrong form said
        ans = await pg.evaluate("window.__gr.answer()"); fo = await pg.evaluate("window.__gr.forms()")
        wrong = next((f for f in fo if f.lower() != ans.lower() and ans.lower() not in f.lower()), None)
        sent = await pg.evaluate("window.__gr.sentence()")
        if wrong:
            await pg.evaluate("s => window.__heard.push(s)", sent.replace(ans, wrong, 1))
            await mic_tap(pg); await pg.wait_for_timeout(300)
            v = await pg.locator('#card .verdict').inner_text() if await pg.locator('#card .verdict').count() else ''
            yours = await pg.locator('#card .cmp .yours').inner_text() if await pg.locator('#card .cmp .yours').count() else ''
            check('Not correct' in v and wrong.split()[-1] in yours, f'Speak: saying a wrong form is marked wrong, with the form said ({wrong!r} / {yours!r})')
            await pg.click('#next'); await pg.wait_for_timeout(400)
        # nothing recognisable twice: choose instead
        await pg.evaluate("window.__heard.push('blah blah', 'hmm')")
        await mic_tap(pg); await pg.wait_for_timeout(300)
        m = await pg.locator('#saymsg').inner_text()
        check('Try once more' in m, f'Speak: an unclear answer asks for another try ({m[:50]!r})')
        await mic_tap(pg); await pg.wait_for_timeout(300)
        check(await pg.locator('#card button[data-act="f"]').count() >= 2, 'Speak: after two unclear tries the choices appear')
        await setmode(pg, 'pick')

        # ---------- Listen & speak ----------
        await pg.goto(B + 'de/mix/#speak'); await pg.wait_for_timeout(1200)
        h1 = await pg.locator('.brand h1').inner_text()
        check(h1 == 'Listen & speak', f'Listen & speak: page title ({h1!r})')
        check(await pg.locator('#modes').evaluate("e => e.closest('.grp').hidden"), 'Listen & speak: the answer-mode switch is hidden')
        n = await pg.evaluate("document.querySelector('.track .stops') ? document.querySelectorAll('.track .stops .st').length : 0")
        check(n == 8, f'Listen & speak: 8 sentences ({n})')
        modes = []
        for i in range(8):
            md = await pg.evaluate("window.__gr.mode()"); modes.append(md)
            if md == 'listen':
                await pg.wait_for_timeout(450)
                ans = await pg.evaluate("window.__gr.answer()")
                ks = await pg.locator('#card button[data-act="f"]').evaluate_all("bs=>bs.map(b=>b.dataset.k)")
                if ans in ks: await pg.locator('#card button[data-act="f"]').nth(ks.index(ans)).click()
            else:
                await pg.evaluate("s => window.__heard.push(s)", await pg.evaluate("window.__gr.sentence()"))
                await mic_tap(pg); await pg.wait_for_timeout(200)
            await pg.wait_for_timeout(150); await pg.click('#next'); await pg.wait_for_timeout(350)
        check(modes == ['listen', 'say'] * 4, f'Listen & speak: alternates hearing and saying ({modes})')
        big = await pg.locator('#card .big').inner_text() if await pg.locator('#card .big').count() else ''
        check(big == '8/8', f'Listen & speak: all eight right ({big!r})')
        done = await pg.evaluate("JSON.parse(localStorage.getItem('de-done-de-speak') || 'null')")
        check(bool(done), 'Listen & speak: finishing it is saved for Today')
        await pg.goto(B + 'de/#today'); await pg.wait_for_timeout(700)
        row = await pg.locator('#sess a.step', has_text='Listen & speak').first.evaluate("a => a.className + ' ' + a.getAttribute('href')") if await pg.locator('#sess a.step', has_text='Listen & speak').count() else ''
        check('done' in row and 'mix/' in row and '#speak' in row, f'Today: a Listen & speak step, ticked ({row!r})')
        await pg.goto(B + '#today'); await pg.wait_for_timeout(700)
        check(await pg.locator('#sess', has_text='Listen & speak').count() == 1, 'Today (Russian): the Listen & speak step is there too')

        # ---------- flashcards ----------
        await pg.goto(B + 'de/vocabulary/'); await pg.wait_for_timeout(300)
        await pg.evaluate("localStorage.setItem('de-voc-settings', JSON.stringify({dir:'p', speak:true}))")
        await pg.goto(B + 'de/vocabulary/#study'); await pg.reload(); await pg.wait_for_timeout(1500)
        check(await pg.locator('.fc-sayrow [data-act="mic"]').count() == 1, 'flashcards: a Say it button next to Show answer on EN → DE cards')
        term = await pg.evaluate("(() => { const s = window.__fc.state(); return window.__fc.cards().find(c => c.id === s.cur.split('|')[0]).term })()")
        await pg.evaluate("t => window.__heard.push(t)", term)
        await pg.locator('.fc-sayrow [data-act="mic"]').click(); await pg.wait_for_timeout(400)
        t = await pg.locator('.fc-typed').first.inner_text() if await pg.locator('.fc-typed').count() else ''
        check('You said it' in t, f'flashcards: saying the word is checked ({term!r}: {t[:40]!r})')
        check(await pg.locator('.fc-rate.good.sug').count() == 1, 'flashcards: Good is suggested after saying it right')
        await pg.locator('.fc-rate.good').click(); await pg.wait_for_timeout(300)
        term = await pg.evaluate("(() => { const s = window.__fc.state(); return window.__fc.cards().find(c => c.id === s.cur.split('|')[0]).term })()")
        if term.startswith(('der ', 'die ', 'das ')):
            await pg.evaluate("t => window.__heard.push(t)", term.split(' ', 1)[1])
            await pg.locator('.fc-sayrow [data-act="mic"]').click(); await pg.wait_for_timeout(400)
            t = await pg.locator('.fc-typed').first.inner_text()
            check('article' in t, f'flashcards: a noun said without its article is nearly right ({t[:40]!r})')

        # ---------- shadowing ----------
        await pg.goto(B + 'de/reader/'); await pg.wait_for_timeout(600)
        first = await pg.locator('a[href^="#t="]').first.get_attribute('href')
        await pg.goto(B + 'de/reader/' + first); await pg.wait_for_timeout(800)
        check(await pg.locator('.lr-player [data-act="shadow"]').count() == 1, 'reader: a Shadow button in the player')
        await pg.locator('.lr-player [data-act="shadow"]').click(); await pg.wait_for_timeout(500)
        check(await pg.locator('#lrshadow').count() == 1, 'shadowing: the bar opens with the first sentence')
        s1 = await pg.locator('#lrshs').inner_text()
        words = s1.split()
        await pg.evaluate("t => window.__heard.push(t)", ' '.join(words[:-1]) if len(words) > 2 else s1)
        await pg.locator('#lrshadow [data-act="shmic"]').click(); await pg.wait_for_timeout(400)
        ok_w = await pg.locator('#lrshs .wok').count(); bad_w = await pg.locator('#lrshs .wno').count()
        check(ok_w >= 1 and (bad_w >= 1 or len(words) <= 2), f'shadowing: words marked ({ok_w} heard, {bad_w} missed)')
        await pg.locator('#lrshadow [data-act="shnext"]').click(); await pg.wait_for_timeout(300)
        check('sentence 2' in await pg.locator('#lrshadow .lr-sh-top').inner_text(), 'shadowing: Next goes to sentence 2')
        await pg.locator('#lrshadow .lr-sh-x').click(); await pg.wait_for_timeout(200)
        check(await pg.locator('#lrshadow').count() == 0, 'shadowing: closes')
        check(not errs, f'no script errors (desktop): {errs[:3]}')
        await ctx.close()

        # ---------- iPhone: recording, audio session, speech timing ----------
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, user_agent=IPHONE, has_touch=True, is_mobile=True)
        await ctx.add_init_script(TTS); await ctx.add_init_script(REC); await ctx.add_init_script(MIC)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(B + 'de/cases/'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(600)
        check(await pg.evaluate("window.GRVoice.ios"), 'iPhone: detected')
        await setmode(pg, 'say'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("window.GRSpeech && window.GRSpeech.mode()") == 'record', 'iPhone: records instead of using Safari recognition')
        await pg.locator('#card [data-act="mic"]').tap(); await pg.wait_for_timeout(250)
        lab = await pg.locator('#card [data-act="mic"] .ml').inner_text()
        check(lab == 'Stop', f'iPhone Speak: recording, the button says Stop ({lab!r})')
        check(await pg.evaluate("window.__sessions.includes('play-and-record')"), 'iPhone: audio session set to play-and-record while recording')
        await pg.locator('#card [data-act="mic"]').tap(); await pg.wait_for_timeout(400)
        check(await pg.locator('#card .sayself').count() == 1, 'iPhone Speak: after recording, compare yourself with the voice')
        check(await pg.evaluate("window.__mic.includes('stop') && window.__sessions[window.__sessions.length - 1] === 'playback'"), 'iPhone: microphone closed and audio session back to playback')
        check(await pg.locator('#card [data-act="asr"]').count() == 1, 'iPhone Speak: offers the one-time speech-check download')
        await pg.locator('#card [data-act="selfok"]').tap(); await pg.wait_for_timeout(300)
        check('Correct' in await pg.locator('#card .verdict').inner_text(), 'iPhone Speak: “Yes” counts as right')
        # speech after a cancel waits a moment on WebKit; the first tap primes the synthesizer
        await pg.evaluate("window.__tts.length = 0")
        await pg.evaluate("window.GRVoice.say('Eins zwei drei vier fünf sechs', 'de')"); await pg.wait_for_timeout(15)
        await pg.evaluate("window.GRVoice.say('Hallo', 'de')"); await pg.wait_for_timeout(400)
        lg = await pg.evaluate("window.__tts")
        ci = next((i for i, x in enumerate(lg) if x[0] == 'cancel'), None); hi = next((i for i, x in enumerate(lg) if x[0] == 'speak' and x[1] == 'Hallo'), None)
        check(ci is not None and hi is not None and lg[hi][3] - lg[ci][3] >= 100, 'iPhone: after cutting speech off, the next sentence waits ~0.1 s (Safari drops it otherwise)')
        check(await pg.evaluate("window.__sessions.includes('playback')"), 'iPhone: audio session set to playback before speaking (heard with the silent switch on)')
        # a stuck synthesizer: retried once with the default voice, then a hint
        await pg.evaluate("window.__tts.length = 0; window.__ttsDead = true")
        await pg.evaluate("window.GRVoice.say('Guten Morgen', 'de')"); await pg.wait_for_timeout(5600)
        lg = await pg.evaluate("window.__tts.filter(x => x[0] === 'speak' && x[1] === 'Guten Morgen')")
        check(len(lg) == 2 and lg[0][2] == 'Anna' and lg[1][2] == '', f'iPhone: speech that never starts is retried once without the chosen voice ({[x[2] for x in lg]})')
        check(await pg.locator('.vhint').count() == 1, 'iPhone: then a hint about the voice settings')
        await pg.evaluate("window.__ttsDead = false")
        # flashcards on iPhone: record, then compare
        await pg.evaluate("localStorage.setItem('de-voc-settings', JSON.stringify({dir:'p', speak:true}))")
        await pg.goto(B + 'de/vocabulary/#study'); await pg.reload(); await pg.wait_for_timeout(1500)
        await pg.locator('.fc-sayrow [data-act="mic"]').tap(); await pg.wait_for_timeout(250)
        await pg.locator('.fc-sayrow [data-act="mic"]').tap(); await pg.wait_for_timeout(500)
        check(await pg.locator('.fc-back-side [data-act="me"]').count() == 1, 'iPhone flashcards: the answer shows with ▶ You to compare')
        check(not errs, f'no script errors (iPhone): {errs[:3]}')
        await b.close()
    print('\n' + ('All passed.' if not fails else f'{len(fails)} failed.'))
    sys.exit(1 if fails else 0)

if __name__ == "__main__": asyncio.run(main())
