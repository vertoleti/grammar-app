"""Speaking check without built-in speech recognition (the iPhone home-screen app): record yourself, then let
the on-device Whisper model check the words. The model library (jsDelivr) is replaced by a stub that "hears"
a fixed sentence, so the test needs no network and no 40 MB download."""
import asyncio
from playwright.async_api import async_playwright
from testkit import check, done, block_fonts, BASE as B

STUB = """export const env = {};
export async function pipeline(task, model, o) {
  if (o && o.progress_callback) o.progress_callback({status: 'progress', file: 'm', loaded: 5, total: 10});
  return async () => ({ text: window.__heard || '' });
}"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"])
        c = await b.new_context(viewport={"width": 393, "height": 852}, is_mobile=True, has_touch=True, permissions=["microphone"])
        await block_fonts(c)
        await c.route("https://cdn.jsdelivr.net/npm/@huggingface/transformers@*/**", lambda r: r.fulfill(status=200, body=STUB, headers={"content-type": "text/javascript", "access-control-allow-origin": "*"}))
        await c.add_init_script("delete window.webkitSpeechRecognition; delete window.SpeechRecognition;")
        pg = await c.new_page(); e = []; pg.on("pageerror", lambda x: e.append(str(x)))
        await pg.goto(B + "de/reading/#t=de-a1-familie"); await pg.wait_for_timeout(600)
        check(await pg.evaluate("GRASR.supported"), "on-device recognition is supported here")
        check(await pg.evaluate("GRSpeech.mode()") == "record", "without built-in recognition, speaking means recording yourself")
        await pg.click('[data-act="speak"]'); m = pg.locator(".mic").first
        await m.click(); await pg.wait_for_timeout(1200); await m.click(); await pg.wait_for_timeout(800)
        panel = (await pg.locator(".sp-rec").first.inner_text()).replace("\n", " | ")
        check("▶ You" in panel and await pg.locator('.sp-rec [data-sp="dl"]').count() == 1, "after recording: play it back, or check the words", panel)
        await pg.evaluate("window.__heard = document.querySelector('.sent[data-s=\"0\"]').textContent")
        await pg.click('.sp-rec [data-sp="dl"]'); await pg.wait_for_timeout(1500)
        msg = await pg.locator(".sp-msg").first.inner_text() if await pg.locator(".sp-msg").count() else ""
        check(msg.startswith("100% recognised"), "the model's transcript is scored against the sentence", msg)
        check(await pg.evaluate("GRSpeech.mode()") == "whisper", "after one check, later recordings are checked straight away")
        await b.close()
    done(e)

asyncio.run(main())
