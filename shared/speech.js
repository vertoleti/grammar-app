/* Speech for every page that listens to you: read aloud (through shared/voice.js) and a speaking check.
   Chrome and Edge use the browser's speech recognition. iPhone and iPad always record instead: WebKit gives home-screen apps
   no recognition at all (bug 225298), and in Safari it goes deaf after the page has played sound, which this app does all
   the time. A recording is checked on the phone by Whisper once you have downloaded it, or compared by ear. */
/* On-device speech recognition with Whisper (transformers.js from jsDelivr), for browsers without built-in
   recognition such as the iPhone home-screen app. The model (about 40 MB) downloads once and is then cached. */
window.GRASR = (function () {
  const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';   // loaded only when you turn word checking on
  const MODELS = () => (localStorage.getItem('gr-asr-model') === '"base"' ? ['onnx-community/whisper-base', 'Xenova/whisper-base'] : ['onnx-community/whisper-tiny', 'Xenova/whisper-tiny']);
  const supported = typeof WebAssembly === 'object' && !!(window.OfflineAudioContext || window.webkitOfflineAudioContext) && !!(window.AudioContext || window.webkitAudioContext);
  let pipeP = null;
  const state = () => { try { return JSON.parse(localStorage.getItem('gr-asr') || 'null'); } catch (e) { return null; } };
  function load(onProgress) {
    if (pipeP) return pipeP;
    pipeP = (async () => {
      const T = await import(LIB);
      T.env.allowLocalModels = false;
      const files = {};
      const progress_callback = x => { if (x.status === 'progress' && x.total) { files[x.file] = [x.loaded, x.total]; const v = Object.values(files), a = v.reduce((s, f) => s + f[0], 0), t = v.reduce((s, f) => s + f[1], 0); if (onProgress) onProgress(Math.round(a / t * 100)); } };
      let last;
      for (const m of MODELS()) { try { const p = await T.pipeline('automatic-speech-recognition', m, { progress_callback, device: 'wasm', dtype: 'q8' }); localStorage.setItem('gr-asr', '"on"'); return p; } catch (e) { last = e; } }
      throw last || new Error('The speech model could not be loaded.');
    })();
    pipeP.catch(() => { pipeP = null; });
    return pipeP;
  }
  async function pcm(blob) {
    const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const ctx = new AC(), data = await blob.arrayBuffer();
    const buf = await new Promise((res, rej) => ctx.decodeAudioData(data, res, rej));
    try { ctx.close(); } catch (e) {}
    const off = new OAC(1, Math.max(1, Math.ceil(buf.duration * 16000)), 16000), src = off.createBufferSource();
    src.buffer = buf; src.connect(off.destination); src.start();
    return (await off.startRendering()).getChannelData(0);
  }
  async function transcribe(blob, lang, onProgress) {
    const p = await load(onProgress), audio = await pcm(blob);
    const out = await p(audio, { language: ({ de: 'german', tr: 'turkish', vi: 'vietnamese', it: 'italian', fr: 'french', uk: 'ukrainian', fi: 'finnish', es: 'spanish', he: 'hebrew', ar: 'arabic' })[lang] || 'russian', task: 'transcribe' });
    return String((out && out.text) || '').trim();
  }
  return { supported, state, load, transcribe, on: () => state() === 'on' };
})();

window.GRSpeech = (function () {
  const LANG = { ru: 'ru-RU', de: 'de-DE', tr: 'tr-TR', vi: 'vi-VN', it: 'it-IT', fr: 'fr-FR', uk: 'uk-UA', fi: 'fi-FI', es: 'es-ES', he: 'he-IL', ar: 'ar-SA', en: 'en-GB' };
  const TTS = 'speechSynthesis' in window;
  const V = () => window.GRVoice || null;
  const UA = navigator.userAgent || '';
  const IOS = V() ? V().ios : (/iP(hone|ad|od)/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  const REC = IOS ? null : (window.SpeechRecognition || window.webkitSpeechRecognition || null);
  function say(text, lang, slow, onend) {
    if (V()) return V().say(text, lang, { slow, onend });   // one voice, speed and accent everywhere (shared/voice.js)
    if (!TTS) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = LANG[lang] || lang; u.rate = slow ? 0.65 : 0.92;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u); return true;
  }
  function stop() { if (V()) return V().stop(); if (TTS) speechSynthesis.cancel(); }
  // Resolves with what was heard (the alternatives), rejects with a readable message and e.code (the recognizer's error)
  function listen(lang) {
    return new Promise((res, rej) => {
      if (!REC) return rej(Object.assign(new Error('Speech recognition isn’t available in this browser.'), { code: 'none' }));
      const r = new REC(); r.lang = LANG[lang] || lang; r.interimResults = false; r.maxAlternatives = 3; r.continuous = false;
      let done = false;
      const fail = (code, msg) => { if (done) return; done = true; clearTimeout(t); try { r.abort(); } catch (e) {} rej(Object.assign(new Error(msg), { code })); };
      const t = setTimeout(() => fail('timeout', 'Speech recognition didn’t answer.'), 12000);
      r.onresult = e => { if (done) return; done = true; clearTimeout(t); try { r.stop(); } catch (x) {} res([...e.results[0]].map(a => a.transcript)); };
      r.onerror = e => fail(e.error, e.error === 'not-allowed' ? 'The microphone is blocked. Allow it for this site in your browser settings.' : e.error === 'no-speech' ? 'Nothing heard. Tap the microphone and speak right away.' : 'Recognition failed (' + e.error + ').');
      r.onend = () => fail('no-speech', 'Nothing heard. Tap the microphone and speak right away.');
      try { r.start(); } catch (e) { fail('start', e.message || 'Recognition couldn’t start.'); }
    });
  }
  // errors after which recording works better than trying recognition again
  const FALLBACK = /^(not-allowed|service-not-allowed|network|language-not-supported|audio-capture|timeout|start|none)$/;
  // Arabic and Hebrew vowel marks and Russian stress marks are not said differently enough to be recognised, so they are ignored
  const norm = s => String(s).normalize('NFC').toLowerCase().replace(/[֑́-ׇً-ٰٟ]/g, '').replace(/ё/g, 'е').replace(/ß/g, 'ss').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  // Which words of the target were recognised (order-tolerant, each heard word used once)
  function score(target, heardAlts) {
    const words = target.split(/\s+/).filter(Boolean);
    let best = null;
    (Array.isArray(heardAlts) ? heardAlts : [heardAlts]).forEach(h => {
      const pool = norm(h).split(' ');
      const marks = words.map(w => { const k = norm(w); if (!k) return { w, ok: true }; const ks = k.split(' '); if (ks.every(x => pool.includes(x))) { ks.forEach(x => pool.splice(pool.indexOf(x), 1)); return { w, ok: true }; } return { w, ok: false }; });
      const n = marks.filter(m => norm(m.w)).length || 1, ok = marks.filter(m => m.ok && norm(m.w)).length;
      const r = { marks, pct: Math.round(ok / n * 100), heard: h };
      if (!best || r.pct > best.pct) best = r;
    });
    return best;
  }
  // Which of the candidate answers was said: { right: [...], wrong: [...] } → { ok, said } or null when none of them was heard
  function said(alts, right, wrong) {
    const has = (h, c) => { const k = norm(c); return !!k && (' ' + norm(h) + ' ').includes(' ' + k + ' '); };
    const L = (alts || []).filter(Boolean);
    for (const h of L) { const r = right.filter(c => has(h, c)).sort((a, b) => b.length - a.length)[0]; if (r) return { ok: true, said: r, heard: h }; }
    for (const h of L) { const w = (wrong || []).filter(c => has(h, c) && !right.some(r => has(c, r))).sort((a, b) => b.length - a.length)[0]; if (w) return { ok: false, said: w, heard: h }; }
    return null;
  }
  // ---------- microphone and recording ----------
  // microphone access: the modern API, or the older prefixed one; recording: MediaRecorder, or raw audio via Web Audio
  const GUM = !!((navigator.mediaDevices && navigator.mediaDevices.getUserMedia) || navigator.getUserMedia || navigator.webkitGetUserMedia);
  const AC0 = window.AudioContext || window.webkitAudioContext;
  const CAN_RECORD = GUM && !!(window.MediaRecorder || AC0);
  function getMic() {
    if (V()) V().mic(true);   // iOS: switch to play-and-record before the microphone opens
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const old = navigator.getUserMedia || navigator.webkitGetUserMedia;
    return new Promise((res, rej) => old.call(navigator, { audio: true }, res, rej));
  }
  const micDone = stream => { try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {} if (V()) V().mic(false); };
  // a recorder with start() and stop() → Promise<Blob>
  function makeRecorder(stream) {
    if (window.MediaRecorder) {
      const mime = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
      let rec; try { rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined); } catch (e) { rec = null; }
      if (rec) {
        const chunks = [];
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        return { start: () => rec.start(), recording: () => rec.state === 'recording', stop: () => new Promise(res => { rec.onstop = () => res(chunks.length ? new Blob(chunks, { type: rec.mimeType || mime || 'audio/mp4' }) : null); rec.stop(); }) };
      }
    }
    // Web Audio fallback: collect samples and write a WAV file
    const ctx = new AC0(), src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), bufs = [];
    let on = false;
    proc.onaudioprocess = e => { if (on) bufs.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
    return {
      start: () => { on = true; src.connect(proc); proc.connect(ctx.destination); if (ctx.resume) ctx.resume(); },
      recording: () => on,
      stop: () => new Promise(res => {
        on = false; try { src.disconnect(); proc.disconnect(); } catch (e) {}
        const n = bufs.reduce((a, b) => a + b.length, 0); if (!n) { res(null); return; }
        const rate = ctx.sampleRate, dv = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, t) => [...t].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
        w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
        let o = 44; bufs.forEach(b => b.forEach(x => { dv.setInt16(o, Math.max(-1, Math.min(1, x)) * 0x7fff, true); o += 2; }));
        try { ctx.close(); } catch (e) {}
        res(new Blob([dv], { type: 'audio/wav' }));
      })
    };
  }
  const diag = () => `(details: secure page ${window.isSecureContext ? 'yes' : 'no'}, microphone API ${GUM ? 'yes' : 'no'}, recorder ${window.MediaRecorder ? 'yes' : AC0 ? 'web audio' : 'no'}, speech recognition ${REC ? 'yes' : IOS ? 'not used on iPhone' : 'no'})`;
  const MIC_BLOCKED = IOS ? 'The microphone is blocked. Allow it when the app asks; in Safari: Settings → Apps → Safari → Microphone → Ask or Allow, then reload.' : 'The microphone is blocked. Allow it for this site in your browser settings.';
  const NO_MIC = 'This browser doesn’t let the page use the microphone.' + (IOS ? ' iPhone: Settings → Apps → Safari → Microphone → Ask, and Screen Time must allow the microphone.' : '');
  let useRecord = !REC, active = null;
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const anc = btn => btn._anchor || btn;
  function note(btn, text) {
    const a = anc(btn); let n = a.nextElementSibling; if (!n || !n.classList.contains('sp-msg')) { n = document.createElement('span'); n.className = 'sp-msg'; a.after(n); }
    n.textContent = text; clearTimeout(n._t); if (!/…|\d%$/.test(text)) n._t = setTimeout(() => n.remove(), 8000);
  }
  const unnote = btn => { const m = anc(btn).nextElementSibling; if (m && m.classList.contains('sp-msg')) m.remove(); };
  // One recording: the first tap starts it, a tap on the same button (or 20 s) ends it. o.keep: leave the button's text alone.
  function recordTake(btn, o = {}) {
    return new Promise(async (res, rej) => {
      let stream, late = false;
      // say at once that something is happening: on iPhone the microphone can take a moment, or never answer at all
      if (!o.quiet) note(btn, 'Opening the microphone…');
      const slow = setTimeout(() => { late = true; micDone(null); rej(new Error('The microphone didn’t open. Close Venn completely and open it again; if it still doesn’t work, open Voice settings → Sound check.')); }, 10000);
      try { stream = await getMic(); }
      catch (e) { clearTimeout(slow); if (late) return; micDone(null); return rej(new Error(/NotAllowed|Permission|denied/i.test(e.name + e.message) ? MIC_BLOCKED : 'The microphone couldn’t be opened: ' + (e.message || e.name))); }
      clearTimeout(slow);
      if (late) { try { stream.getTracks().forEach(t => t.stop()); } catch (e) {} return; }
      let rec; try { rec = makeRecorder(stream); } catch (e) { micDone(stream); return rej(new Error('Recording isn’t possible in this browser ' + diag())); }
      const finish = async () => {
        clearTimeout(timer); active = null;
        const blob = await rec.stop(); micDone(stream);
        if (!o.keep) btn.textContent = '🎤'; btn.classList.remove('sp-on'); btn.removeAttribute('aria-pressed');
        if (!o.quiet) unnote(btn);
        res(blob ? { blob, url: URL.createObjectURL(blob) } : null);
      };
      const timer = setTimeout(() => { if (rec.recording()) finish(); }, o.max || 20000);
      active = { btn, stop: () => { if (rec.recording()) finish(); } };
      stop(); rec.start(); if (!o.keep) btn.textContent = '■'; btn.classList.add('sp-on'); btn.setAttribute('aria-pressed', 'true'); if (o.onState) o.onState('recording');
      if (!o.quiet) note(btn, o.prompt || 'Recording… speak, then tap ■');
    });
  }
  // Hear the learner once. Resolves with { alts, url, blob, via } (alts null: only a recording, to compare by ear),
  // with null when this tap only ended a recording that is already being handled, and rejects with a readable message.
  async function capture(btn, lang, o = {}) {
    if (active) { active.stop(); return null; }
    if (REC && !useRecord) {
      const old = btn.innerHTML; btn.disabled = true; btn.classList.add('sp-on'); if (!o.keep) btn.textContent = '…'; if (o.onState) o.onState('listening');
      try { const alts = await listen(lang); return { alts, via: 'rec' }; }
      catch (e) {
        if (!(FALLBACK.test(e.code || '') && CAN_RECORD)) throw e;
        useRecord = true;   // and record straight away (no new tap needed for the microphone)
      }
      finally { btn.disabled = false; btn.classList.remove('sp-on'); if (!o.keep) btn.innerHTML = old; }
    }
    if (!CAN_RECORD) throw new Error(NO_MIC + ' ' + diag());
    const r = await recordTake(btn, o);
    if (o.onState) o.onState('done');
    if (!r) throw new Error('Nothing was recorded. Tap 🎤, speak, then tap ■.');
    if (window.GRASR.supported && window.GRASR.on()) {
      try {
        if (o.onState) o.onState('checking'); if (o.onBusy) o.onBusy(window.GRASR.state() === 'on' ? 'Checking…' : 'Downloading the speech model…');
        const heard = await window.GRASR.transcribe(r.blob, lang, pct => o.onBusy && o.onBusy(`Downloading the speech model… ${pct}%`));
        return Object.assign(r, { alts: [heard], via: 'whisper' });
      } catch (e) { return Object.assign(r, { alts: null, via: 'self', offline: true }); }
    }
    return Object.assign(r, { alts: null, via: 'self' });
  }
  // How this device hears you: 'check' (recognition), 'whisper' (recording checked on the phone), 'record' (compare by ear), 'none'
  const mode = () => (REC && !useRecord) ? 'check' : CAN_RECORD ? (window.GRASR.supported && window.GRASR.on() ? 'whisper' : 'record') : 'none';
  const canCheck = () => window.GRASR.supported && !window.GRASR.on() && CAN_RECORD && mode() === 'record';

  // ---------- speaking practice for one sentence (reading, phrasebook, pronunciation) ----------
  // With recognition or Whisper: the words that were recognised turn green, the rest red.
  // With a recording only: play yourself, then the model voice, and say whether it sounded right.
  function panel(btn, url, target, lang, onScore, o = {}) {
    const a = anc(btn); let p = a.nextElementSibling; while (p && p.classList.contains('sp-msg')) p = p.nextElementSibling;
    if (!p || !p.classList.contains('sp-rec')) { p = document.createElement('span'); p.className = 'sp-rec'; a.after(p); }
    p.innerHTML = `<button type="button" data-sp="me">▶ You</button>${TTS ? '<button type="button" data-sp="model">▶ Model</button>' : ''}${o.auto ? '' : '<button type="button" data-sp="ok">✓ Sounded right</button>'}<button type="button" data-sp="again">↺ Again</button>${!o.auto && canCheck() ? '<button type="button" data-sp="dl" class="sp-dl">Let the app check my words · one-time download, about 40 MB</button>' : ''}`;
    const audio = new Audio(url); audio.setAttribute('playsinline', '');
    p.onclick = e => {
      const b = e.target.closest('[data-sp]'); if (!b) return; e.stopPropagation();
      const k = b.dataset.sp;
      if (k === 'me') { stop(); audio.currentTime = 0; audio.play().catch(() => {}); }
      else if (k === 'model') { audio.pause(); say(target, lang, false); }
      else if (k === 'ok') { onScore(true, 100); p.innerHTML = '<span class="sp-ok">✓</span>'; btn.textContent = '✓'; }
      else if (k === 'again') { audio.pause(); if (!o.auto) onScore(false, 0); p.remove(); practice(btn, target, lang, o.host || null, onScore); }
      else if (k === 'dl') { p.remove(); check(btn, o.blob, url, target, lang, onScore, o.host); }
    };
  }
  function show(btn, r, target, lang, onScore, host) {
    const s = score(target, r.alts);
    if (host) host.innerHTML = s.marks.map(m => `<span class="${m.ok ? 'wok' : 'wno'}">${esc(m.w)}</span>`).join(' ');
    btn.textContent = s.pct >= 80 ? '✓' : '🎤'; btn.title = `${s.pct}% recognised. Heard: ${s.heard}`;
    note(btn, `${s.pct}% recognised${r.via === 'whisper' && s.heard ? ` · heard: “${s.heard}”` : ''}`);
    onScore(s.pct >= 80, s.pct);
    if (r.url) panel(btn, r.url, target, lang, onScore, { auto: true, host });
  }
  async function check(btn, blob, url, target, lang, onScore, host) {
    note(btn, window.GRASR.on() ? 'Checking…' : 'Downloading the speech model…');
    try {
      const heard = await window.GRASR.transcribe(blob, lang, pct => note(btn, `Downloading the speech model… ${pct}%`));
      show(btn, { alts: [heard], url, blob, via: 'whisper' }, target, lang, onScore, host);
    } catch (e) {
      note(btn, 'Couldn’t check it right now (are you offline?). Compare it yourself.');
      panel(btn, url, target, lang, onScore, { blob, host });
    }
  }
  // host: the element holding the sentence (its words get marked); onScore(ok, pct)
  async function practice(btn, target, lang, host, onScore, anchor) {
    if (anchor) btn._anchor = anchor;
    try {
      const r = await capture(btn, lang, { onBusy: m => note(btn, m), prompt: 'Recording… read the sentence, then tap ■' });
      if (!r) return;
      if (r.alts) show(btn, r, target, lang, onScore, host);
      else { btn.textContent = '🎤'; if (r.offline) note(btn, 'Couldn’t check it right now (are you offline?). Compare it yourself.'); panel(btn, r.url, target, lang, onScore, { blob: r.blob, host }); }
    } catch (e) { btn.textContent = '🎤'; btn.disabled = false; note(btn, e.message); }
  }

  return { tts: TTS, rec: !!REC, ios: IOS, say, stop, listen, score, said, norm, practice, capture, mode, canCheck, diag, recording: () => !!active };
})();
