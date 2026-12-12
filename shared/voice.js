/* Voice: reads sentences aloud in every exercise, with one voice, speed and accent per language.
   - GRVoice.say(text, lang, { slow, rate, onend, btn })  speak now (cancels what is playing); rate multiplies the chosen speed
   - GRVoice.auto(text, lang)                        speak if “Read sentences aloud” is on (after an answer)
   - GRVoice.btn(text, lang)                         HTML for a small speaker button; a second tap within a few seconds repeats it slowly
   - GRVoice.open()                                  the voice settings (also the speaker button in the page header)
   Settings: gr-voice = { auto, rate } (synced with the rest of the progress), vn-voice = the voice and accent chosen
   on this device (voices differ from device to device, so this one is not synced).
   Uses the browser’s own voices (speechSynthesis); nothing is sent anywhere. */
window.GRVoice = (function () {
  const TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const LOC = { ru: 'ru-RU', de: 'de-DE', tr: 'tr-TR', vi: 'vi-VN', it: 'it-IT', fr: 'fr-FR', uk: 'uk-UA', fi: 'fi-FI', es: 'es-ES', he: 'he-IL', ar: 'ar-SA', en: 'en-GB' };
  const NAME = { ru: 'Russian', de: 'German', tr: 'Turkish', vi: 'Vietnamese', it: 'Italian', fr: 'French', uk: 'Ukrainian', fi: 'Finnish', es: 'Spanish', he: 'Hebrew', ar: 'Arabic' };
  // Accents a learner may want; only those with a voice on this device are offered.
  const ACCENTS = {
    es: [['es-ES', 'Spain'], ['es-MX', 'Mexico'], ['es-US', 'United States'], ['es-AR', 'Argentina'], ['es-CO', 'Colombia'], ['es-CL', 'Chile']],
    fr: [['fr-FR', 'France'], ['fr-CA', 'Canada'], ['fr-BE', 'Belgium'], ['fr-CH', 'Switzerland']],
    de: [['de-DE', 'Germany'], ['de-AT', 'Austria'], ['de-CH', 'Switzerland']],
    it: [['it-IT', 'Italy'], ['it-CH', 'Switzerland']]
  };
  const SAMPLE = {
    es: 'Hola, ¿qué tal? Me alegro mucho de que estés aquí.', fr: 'Bonjour ! Je suis très content de te voir.', de: 'Hallo! Schön, dass du da bist.',
    it: 'Ciao! Sono molto contento di vederti.', ru: 'Привет! Я очень рад тебя видеть.', uk: 'Привіт! Я дуже радий тебе бачити.',
    fi: 'Hei! Kiva nähdä sinua.', he: 'שלום! כמה טוב שבאת.', ar: 'مَرْحَبًا! سَعِيدٌ جِدًّا بِلِقَائِكَ.', tr: 'Merhaba! Seni gördüğüme çok sevindim.', vi: 'Xin chào! Rất vui được gặp bạn.'
  };
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cur = () => (window.GR_L && window.GR_L.code) || window.GR_LANG || 'ru';
  const opts = () => Object.assign({ auto: true, rate: 1 }, LS.get('gr-voice', {}));
  const dev = () => LS.get('vn-voice', {});
  const tag = v => String(v.lang || '').replace('_', '-').toLowerCase();

  // ---------- voices ----------
  let list = [];
  const load = () => { if (TTS) { try { list = speechSynthesis.getVoices() || []; } catch (e) { list = []; } } };
  if (TTS) { load(); try { speechSynthesis.addEventListener('voiceschanged', () => { load(); refresh(); }); } catch (e) { speechSynthesis.onvoiceschanged = () => { load(); refresh(); }; } }
  const NOVELTY = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy)\b/i;
  const quality = v => (/premium|enhanced|neural|natural|wavenet|studio|siri/i.test(v.name) ? 4 : 0) + (/google|microsoft .* online/i.test(v.name) ? 3 : 0)
    + (/^(m[oó]nica|paulina|jorge|juan|marisol|diego|carlos|angelica|francisca|thomas|amélie|anna|alice|milena|yuri|satu|lesya|yelda|linh)\b/i.test(v.name) ? 1 : 0)
    - (/compact|espeak|eloquence/i.test(v.name) ? 2 : 0) - (/\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i.test(v.name) ? 1 : 0) - (NOVELTY.test(v.name) ? 20 : 0);
  function voices(lang) {
    lang = lang || cur(); if (!list.length) load();
    const acc = (dev()[lang + '-acc'] || LOC[lang] || lang).toLowerCase();
    return list.filter(v => tag(v).split('-')[0] === lang && !NOVELTY.test(v.name))
      .map(v => ({ v, s: quality(v) + (tag(v) === acc ? 6 : 0) + (v.default ? 0.5 : 0) }))
      .sort((a, b) => b.s - a.s || a.v.name.localeCompare(b.v.name)).map(x => x.v);
  }
  function pick(lang) {
    const all = voices(lang), id = dev()[lang];
    return (id && all.find(v => v.voiceURI === id || v.name === id)) || all[0] || null;
  }
  function accents(lang) {
    const have = new Set(list.filter(v => tag(v).split('-')[0] === lang).map(tag));
    return (ACCENTS[lang] || []).filter(([c]) => have.has(c.toLowerCase()));
  }

  // ---------- speaking ----------
  const clean = (t, lang) => {
    let s = String(t || '').replace(/<[^>]+>/g, ' ').replace(/_{2,}/g, ' … ').replace(/\s+/g, ' ').trim();
    if (lang === 'ru' || lang === 'uk') s = s.normalize('NFD').replace(/́/g, '').normalize('NFC');   // stress marks
    return s;
  };
  // Chrome stops long utterances after about 15 seconds, so long texts are read sentence by sentence.
  const chunks = s => s.length < 180 ? [s] : (s.match(/[^.!?…;:]+[.!?…;:]*[»”"]?\s*/g) || [s]).reduce((a, p) => { if (a.length && (a[a.length - 1] + p).length < 180) a[a.length - 1] += p; else a.push(p); return a; }, []).map(x => x.trim()).filter(Boolean);
  // ---------- iPhone and iPad: sound that is heard ----------
  // 1. The ring/silent switch mutes a page's speech unless the page asks for the media sound: navigator.audioSession
  //    (iOS 17+) set to "playback"; older iOS gets a moment of silence through an <audio> element inside the tap.
  // 2. WebKit only lets a page speak after it has spoken once inside a tap, so the first tap on a page speaks a silent space.
  // 3. Safari drops speech queued straight after speechSynthesis.cancel(), so speech waits a moment when something was cut off.
  // 4. Safari can leave the synthesizer stuck (after the app was in the background, or with a voice it can't use):
  //    speech that hasn't started after 2.5 s is reset and tried once more with the default voice.
  const UA = navigator.userAgent || '';
  const IOS = /iP(hone|ad|od)/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const WEBKIT = IOS || (/Safari\//.test(UA) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|Android/.test(UA));
  const STANDALONE = (navigator.standalone === true) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  let micOpen = false, hush = null, primed = false, primeLive = false;
  function sessionType(t) { try { const a = navigator.audioSession; if (a && a.type !== t) a.type = t; } catch (e) {} }
  function hushWav() {
    const n = 400, dv = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); dv.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, 'data'); dv.setUint32(40, n, true);
    for (let i = 0; i < n; i++) dv.setUint8(44 + i, 128);
    let b = ''; new Uint8Array(dv.buffer).forEach(x => { b += String.fromCharCode(x); }); return 'data:audio/wav;base64,' + btoa(b);
  }
  function media() {   // ask for the media sound before anything is spoken (not while the microphone is open)
    if (!IOS || micOpen) return;
    sessionType('playback');
    if (!navigator.audioSession) { try { if (!hush) { hush = new Audio(hushWav()); hush.setAttribute('playsinline', ''); hush.preload = 'auto'; } hush.currentTime = 0; const p = hush.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  }
  function wake() {   // runs at the start of every tap, before the page's own handlers
    if (!TTS || !IOS) return;
    media();
    try { if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) {}
    if (primed) return; primed = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; held.add(u); primeLive = true; u.onend = u.onerror = () => { held.delete(u); primeLive = false; }; speechSynthesis.speak(u); } catch (e) { primeLive = false; }
  }
  ['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, wake, { capture: true, passive: true }));
  // the microphone is opened and closed by shared/speech.js: iOS needs "play-and-record" while it listens
  function mic(open) { micOpen = !!open; if (IOS) sessionType(open ? 'play-and-record' : 'playback'); }

  // ---------- speaking ----------
  let playing = null, keep = null, warned = false;
  const held = new Set();   // utterances stay referenced until they end, or the browser may drop them unheard
  function mark(btn, on) { if (btn) btn.classList.toggle('on', on); }
  function finish(me) { if (playing !== me) return; mark(me.btn, false); playing = null; clearInterval(keep); clearTimeout(me.dog); }
  function busy() { try { return (speechSynthesis.speaking || speechSynthesis.pending) && !(primeLive && !playing); } catch (e) { return false; } }
  function stop() {
    if (!TTS) return false;
    const cut = busy();
    if (playing) { clearTimeout(playing.dog); mark(playing.btn, false); playing = null; }
    if (cut) { try { speechSynthesis.cancel(); } catch (e) {} }
    clearInterval(keep);
    return cut;
  }
  // the sound check page (soundcheck/), found from where this script was loaded
  const CHECK = (() => { const sc = document.querySelector('script[src*="shared/voice.js"]'); return sc ? sc.getAttribute('src').replace(/shared\/voice\.js.*$/, 'soundcheck/') : '/soundcheck/'; })();
  function hint(lang) {
    if (warned) return; warned = true;
    const n = document.createElement('div'); n.className = 'vhint'; n.setAttribute('role', 'status');
    n.innerHTML = !voices(lang).length
      ? `No ${NAME[lang] || ''} voice on this device, so nothing can be read aloud. <button type="button" data-voice-open>How to add one</button>`
      : `Can’t hear the voice? ${IOS ? 'Turn the volume up, close and reopen the app, or ' : ''}pick another voice in <button type="button" data-voice-open>Voice settings</button>. Still nothing? <a href="${CHECK}">Sound check</a>`;
    document.body.appendChild(n); setTimeout(() => n.remove(), 9000);
  }
  function speakParts(me, parts, lang, v, rate, o, attempt) {
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p), last = i === parts.length - 1;
      u.lang = v && !attempt ? v.lang.replace('_', '-') : (LOC[lang] || lang);
      if (v && !attempt) { try { u.voice = v; } catch (e) {} }
      u.rate = rate; held.add(u);
      u.onstart = () => { if (playing === me) me.started = true; };
      // onend only when this text finished by itself (not when it was stopped or replaced), so read-aloud chains stop cleanly
      u.onend = () => { held.delete(u); if (last && playing === me) { finish(me); if (o.onend) o.onend(); } };
      u.onerror = e => { held.delete(u); if (last && playing === me && !/interrupted|canceled/.test((e && e.error) || '')) { if (!me.started && !attempt) retry(me, parts, lang, v, rate, o); else finish(me); } };
      speechSynthesis.speak(u);
    });
    try { if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) {}
    clearTimeout(me.dog);
    me.dog = setTimeout(() => { if (playing !== me || me.started) return; if (!attempt) retry(me, parts, lang, v, rate, o); else { finish(me); hint(lang); } }, 2500);
  }
  function retry(me, parts, lang, v, rate, o) {
    clearTimeout(me.dog);
    try { speechSynthesis.cancel(); } catch (e) {}
    setTimeout(() => { if (playing === me) speakParts(me, parts, lang, v, rate, o, 1); }, 150);
  }
  function say(text, lang, o) {
    o = o || {}; lang = lang || cur();
    if (!TTS) return false;
    const s = clean(text, lang); if (!s) return false;
    media();
    const cut = stop();
    const v = pick(lang), set = opts(), rate = Math.max(0.5, Math.min(1.5, (+set.rate || 1) * (+o.rate || 1) * (o.slow ? 0.7 : 1) * (lang === 'ru' || lang === 'uk' ? 0.95 : 1)));
    const parts = chunks(s), me = { btn: o.btn || null, started: false };
    playing = me; mark(me.btn, true);
    const go = () => { if (playing === me) speakParts(me, parts, lang, v, rate, o, 0); };
    if (cut && WEBKIT) setTimeout(go, 120); else go();
    // Chrome on desktop pauses long queues; a resume every few seconds keeps it going
    keep = setInterval(() => { try { if (!speechSynthesis.speaking && !speechSynthesis.pending) clearInterval(keep); else if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { clearInterval(keep); } }, 5000);
    return true;
  }
  function auto(text, lang) { if (opts().auto) return say(text, lang); return false; }

  // ---------- buttons ----------
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="w1" d="M15.5 9a4 4 0 0 1 0 6"/><path class="w2" d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
  const btn = (text, lang, cls) => TTS ? `<button type="button" class="vsay${cls ? ' ' + cls : ''}" data-say="${esc(clean(text, lang || cur()))}" data-lang="${esc(lang || cur())}" aria-label="Listen" title="Listen · tap again for slower">${ICON}</button>` : '';
  document.addEventListener('click', e => {
    const o = e.target.closest && e.target.closest('[data-voice-open]'); if (o) { e.stopPropagation(); open(o); return; }
    const b = e.target.closest && e.target.closest('[data-say]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const again = b._t && Date.now() - b._t < 4000; b._t = Date.now();
    say(b.dataset.say, b.dataset.lang || cur(), { slow: again || b.dataset.slow === '1', btn: b });
  }, true);

  // ---------- settings ----------
  function panelHTML() {
    const L = cur(), set = opts(), vs = voices(L), v = pick(L), acc = accents(L), d = dev();
    const none = !TTS ? '<p class="vnote">This browser can’t read text aloud.</p>'
      : !vs.length ? `<p class="vnote">No ${NAME[L] || ''} voice is installed on this device yet. iPhone and iPad: Settings → Accessibility → Spoken Content → Voices → ${NAME[L] || 'the language'}. Android: Settings → System → Languages → Text-to-speech. Windows: Settings → Time &amp; language → Speech → Add voices. Then reload this page.</p>` : '';
    return `<div class="vhead"><h3>Voice${NAME[L] ? ' · ' + NAME[L] : ''}</h3><button type="button" class="vx" data-v="close" aria-label="Close">×</button></div>
<label class="vrow"><input type="checkbox" id="vauto" ${set.auto ? 'checked' : ''}><span>Read each sentence aloud after I answer</span></label>
<label class="vrow vcol"><span>Speed <output id="vrateo">${(+set.rate || 1).toFixed(2).replace(/0$/, '')}×</output></span><input type="range" id="vrate" min="0.6" max="1.3" step="0.05" value="${+set.rate || 1}"></label>
${acc.length > 1 ? `<label class="vrow vcol"><span>Accent</span><select id="vacc">${acc.map(([c, n]) => `<option value="${c}" ${(d[L + '-acc'] || LOC[L]) === c ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}
${vs.length ? `<label class="vrow vcol"><span>Voice</span><select id="vsel">${vs.map(x => `<option value="${esc(x.voiceURI || x.name)}" ${v && x === v ? 'selected' : ''}>${esc(x.name)}${x.lang ? ' · ' + esc(x.lang) : ''}</option>`).join('')}</select></label>` : ''}
${none}
${asrRow()}
${TTS && vs.length ? `<p class="vbtns"><button type="button" class="btn" data-v="test">▶ Try it</button><button type="button" class="btn" data-v="slow">Slower</button></p>
<p class="vnote">Tap <span class="vmini">${ICON}</span> next to any sentence to hear it; tap it again to hear it slowly. Voices called Premium, Enhanced or Natural sound best: on an iPhone you can download them under Settings → Accessibility → Spoken Content → Voices.</p>` : ''}
<p class="vnote">No sound, or the microphone does nothing? <a href="${CHECK}">Sound check</a> finds out where it stops.</p>`;
  }
  // Speaking check: Chrome and Edge recognise speech themselves; iPhone, iPad and Firefox record, and Whisper (about 40 MB,
  // downloaded once, then on the device) checks what you said. Turned on here or from the first recording.
  const NEEDS_ASR = IOS || !(window.SpeechRecognition || window.webkitSpeechRecognition);
  const asrOn = () => { try { return localStorage.getItem('gr-asr') === '"on"'; } catch (e) { return false; } };
  function asrRow() {
    if (!NEEDS_ASR) return '';
    return `<div class="vrow vcol"><span>Speaking check</span><p class="vnote" id="vasr" style="margin:0">${asrOn() ? 'On: what you say is checked on this device ✓' : `When you speak (Speak mode, flashcards, shadowing), the app records you. To have your words checked too, download the speech model once (about 40 MB, Wi-Fi is best). It then works offline. <button type="button" class="btn" data-v="asr" style="margin-top:6px">Download</button>`}</p></div>`;
  }
  function asrLoad() {
    const n = () => pop && pop.querySelector('#vasr');
    const go = () => window.GRASR.load(pct => { const x = n(); if (x) x.textContent = `Downloading… ${pct}%`; }).then(() => { const x = n(); if (x) x.textContent = 'On: what you say is checked on this device ✓'; }).catch(() => { const x = n(); if (x) x.textContent = 'The download didn’t work. Check the connection and try again.'; });
    if (window.GRASR) return go();
    const v = document.querySelector('script[src*="shared/voice.js"]'), sc = document.createElement('script');
    sc.src = v ? v.getAttribute('src').replace('voice.js', 'speech.js') : '../shared/speech.js'; sc.onload = go; document.head.appendChild(sc);
  }
  let pop = null, anchor = null;
  function refresh() { if (pop && !pop.hidden) pop.innerHTML = panelHTML(); headerIcon(); }
  function open(from) {
    if (!pop) {
      pop = document.createElement('div'); pop.className = 'vpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Voice settings'); pop.hidden = true;
      document.body.appendChild(pop);
      pop.addEventListener('change', e => {
        const L = cur(), d = dev(), s = opts();
        if (e.target.id === 'vauto') { s.auto = e.target.checked; LS.set('gr-voice', s); headerIcon(); }
        else if (e.target.id === 'vsel') { d[L] = e.target.value; LS.set('vn-voice', d); say(SAMPLE[L] || 'Hello', L); }
        else if (e.target.id === 'vacc') { d[L + '-acc'] = e.target.value; delete d[L]; LS.set('vn-voice', d); pop.innerHTML = panelHTML(); say(SAMPLE[L] || 'Hello', L); }
      });
      pop.addEventListener('input', e => {
        if (e.target.id !== 'vrate') return;
        const s = opts(); s.rate = +e.target.value; LS.set('gr-voice', s);
        const o = pop.querySelector('#vrateo'); if (o) o.textContent = s.rate.toFixed(2).replace(/0$/, '') + '×';
      });
      pop.addEventListener('click', e => {
        const b = e.target.closest('[data-v]'); if (!b) return;
        const k = b.dataset.v, L = cur();
        if (k === 'close') close(); else if (k === 'asr') { b.disabled = true; asrLoad(); } else if (k === 'test') say(SAMPLE[L] || 'Hello', L); else if (k === 'slow') say(SAMPLE[L] || 'Hello', L, { slow: true });
      });
      document.addEventListener('click', e => { if (pop && !pop.hidden && !pop.contains(e.target) && !(anchor && anchor.contains(e.target))) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop && !pop.hidden) close(); });
    }
    load(); anchor = from || null; pop.innerHTML = panelHTML(); pop.hidden = false;
    const r = from ? from.getBoundingClientRect() : null;
    if (r && innerWidth > 560) { pop.style.top = Math.round(r.bottom + 8) + 'px'; pop.style.right = Math.max(8, Math.round(innerWidth - r.right)) + 'px'; pop.classList.remove('sheet'); }
    else pop.classList.add('sheet');
    const f = pop.querySelector('input,select,button'); if (f) f.focus({ preventScroll: true });
  }
  function close() { if (pop) pop.hidden = true; if (anchor) anchor.focus({ preventScroll: true }); }

  // A speaker button in the page header: shows whether sentences are read aloud, opens the settings.
  function headerIcon() {
    document.querySelectorAll('.vbtn').forEach(b => { const on = opts().auto; b.innerHTML = on ? ICON : MUTE; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.title = on ? 'Voice: sentences are read aloud. Tap for settings.' : 'Voice: off. Tap for settings.'; });
  }
  function mount() {
    if (!TTS || document.querySelector('.vbtn')) return;
    // grammar guide: a speaker button after every example sentence
    document.querySelectorAll('ul.ex > li > span[lang]:first-child').forEach(sp => sp.insertAdjacentHTML('afterend', btn(sp.textContent, sp.getAttribute('lang'), 'vex')));
    const nav = document.querySelector('.top .topnav'), hub = document.querySelector('.hh .hw #sbtn');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'vbtn' + (hub ? ' iconbtn' : ''); b.setAttribute('aria-label', 'Voice settings');
    if (nav) { const g = nav.querySelector('.guide'); nav.insertBefore(b, g); document.documentElement.classList.add('has-vbtn'); }
    else if (hub) hub.parentNode.insertBefore(b, hub);
    else return;
    b.addEventListener('click', e => { e.stopPropagation(); pop && !pop.hidden ? close() : open(b); });
    headerIcon();
  }

  const css = document.createElement('style');
  css.textContent = `
.vsay{display:inline-grid;place-items:center;width:34px;height:34px;margin:0 0 0 6px;padding:0;border:0;border-radius:999px;background:var(--sunk,#f1f1ee);color:var(--ink,#1b1b1f);vertical-align:middle;cursor:pointer;-webkit-tap-highlight-color:transparent;flex:none}
.vsay svg,.vbtn svg,.vmini svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.vsay.on{background:var(--red,#2f5fc4);color:#fff}
.vsay.on .w1,.vsay.on .w2{animation:vwave 1s ease-in-out infinite}.vsay.on .w2{animation-delay:.25s}
@keyframes vwave{50%{opacity:.25}}
@media(prefers-reduced-motion:reduce){.vsay.on .w1,.vsay.on .w2{animation:none}}
.vsay:focus-visible,.vbtn:focus-visible{outline:2px solid var(--blue,#2f6fd6);outline-offset:2px}
.has-vbtn .top.tint .wrap{grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-areas:"back brand voice guide" "score score score score" "track track track track"}
.topnav .vbtn{grid-area:voice;display:inline-grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:999px;background:var(--sunk,#f1f1ee);color:var(--ink,#1b1b1f);cursor:pointer;-webkit-tap-highlight-color:transparent}
.topnav .vbtn[aria-pressed=false]{color:var(--mute,#6b6b72)}
.hh .vbtn{margin-left:auto}.hh .vbtn+#sbtn{margin-left:8px}
@media(max-width:370px){.hh .vbtn{display:none}.hh .vbtn+#sbtn{margin-left:auto}}
.vpop{position:fixed;z-index:60;width:min(360px,calc(100vw - 16px));max-height:min(80vh,560px);overflow:auto;background:var(--surface,#fff);color:var(--ink,#1b1b1f);border:1px solid var(--line,#e3e3df);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.18);padding:14px 16px 16px;font:15px/1.4 Inter,system-ui,sans-serif}
.vpop.sheet{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));top:auto;width:auto}
.vpop[hidden]{display:none}
.vhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.vhead h3{margin:0;font-size:17px;font-weight:650}
.vx{width:36px;height:36px;border:0;background:none;color:var(--mute,#6b6b72);font-size:24px;cursor:pointer;border-radius:999px}
.vrow{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--line,#e3e3df)}.vrow:first-of-type{border-top:0}
.vrow.vcol{flex-direction:column;align-items:stretch;gap:6px}.vrow.vcol>span{display:flex;justify-content:space-between;color:var(--mute,#6b6b72);font-size:13px}
.vrow input[type=checkbox]{width:20px;height:20px;flex:none;accent-color:var(--red,#2f5fc4)}
.vrow input[type=range]{width:100%;accent-color:var(--red,#2f5fc4)}
.vrow select{width:100%;min-height:40px;border:1px solid var(--line,#e3e3df);border-radius:10px;background:var(--sunk,#f1f1ee);color:inherit;font:inherit;padding:0 8px}
.vbtns{display:flex;gap:8px;margin:10px 0 4px}
.vnote{color:var(--mute,#6b6b72);font-size:13px;margin:8px 0 0}
.vmini{display:inline-grid;vertical-align:-4px}
.vsay.vex{width:28px;height:28px;margin:0 6px}.vsay.vex svg{width:15px;height:15px}
.vhint{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:70;max-width:460px;margin:0 auto;background:var(--ink,#1b1b1f);color:#fff;border-radius:12px;padding:10px 14px;font:14px/1.4 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.vhint button,.vhint a{border:0;background:none;color:inherit;font:inherit;text-decoration:underline;padding:0;cursor:pointer}`;
  document.head.appendChild(css);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  return { tts: TTS, say, auto, stop, btn, open, voices, pick, settings: opts, sample: l => SAMPLE[l || cur()], mic, ios: IOS, standalone: STANDALONE, speaking: () => !!playing, ready: () => !IOS || primed };
})();
