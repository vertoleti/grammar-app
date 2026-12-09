/* Voice: reads sentences aloud in every exercise, with one voice, speed and accent per language.
   - GRVoice.say(text, lang, { slow, rate, onend, btn })  speak now (cancels what is playing); rate multiplies the chosen speed
   - GRVoice.auto(text, lang)                        speak if “Read sentences aloud” is on (after an answer)
   - GRVoice.btn(text, lang)                         HTML for a small speaker button; a second tap within a few seconds repeats it slowly
   - GRVoice.open()                                  the voice settings (also the speaker button in the page header)
   - GRVoice.sfx('ok' | 'bad' | 'done')              a short sound for a right or wrong answer, or a finished round (if “Answer sounds” is on)
   Settings: gr-voice = { auto, rate, sfx } (synced with the rest of the progress), vn-voice = the voice and accent chosen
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
  const opts = () => Object.assign({ auto: true, rate: 1, sfx: true }, LS.get('gr-voice', {}));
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
  let playing = null, keep = null;
  function mark(btn, on) { if (btn) btn.classList.toggle('on', on); }
  function stop() {
    if (!TTS) return;
    try { speechSynthesis.cancel(); } catch (e) {}
    if (playing) { mark(playing.btn, false); playing = null; }
    clearInterval(keep);
  }
  function say(text, lang, o) {
    o = o || {}; lang = lang || cur();
    if (!TTS) return false;
    const s = clean(text, lang); if (!s) return false;
    stop();
    const v = pick(lang), set = opts(), rate = Math.max(0.5, Math.min(1.5, (+set.rate || 1) * (+o.rate || 1) * (o.slow ? 0.7 : 1) * (lang === 'ru' || lang === 'uk' ? 0.95 : 1)));
    const parts = chunks(s), me = { btn: o.btn || null };
    playing = me; mark(me.btn, true);
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = v ? v.lang.replace('_', '-') : (LOC[lang] || lang); if (v) { try { u.voice = v; } catch (e) {} } u.rate = rate;
      if (i === parts.length - 1) {
        // onend only when this text finished by itself (not when it was stopped or replaced), so read-aloud chains stop cleanly
        u.onend = () => { if (playing !== me) return; mark(me.btn, false); playing = null; clearInterval(keep); if (o.onend) o.onend(); };
        u.onerror = () => { if (playing === me) { mark(me.btn, false); playing = null; clearInterval(keep); } };
      }
      speechSynthesis.speak(u);
    });
    // Chrome on desktop pauses long queues; a resume every few seconds keeps it going
    keep = setInterval(() => { try { if (!speechSynthesis.speaking) clearInterval(keep); else if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { clearInterval(keep); } }, 5000);
    return true;
  }
  function auto(text, lang) { if (opts().auto) return say(text, lang); return false; }

  // ---------- answer sounds ----------
  // Made with Web Audio on the spot (no sound files): two rising notes for right, a soft low pair for wrong,
  // a short arpeggio for a finished round. Quiet, under half a second, and off with one switch in the settings.
  const ACx = window.AudioContext || window.webkitAudioContext;
  let actx = null;
  const NOTES = { ok: [[659.25, 0, 0.11], [880, 0.09, 0.16]], bad: [[220, 0, 0.14], [174.6, 0.12, 0.2]], done: [[523.25, 0, 0.12], [659.25, 0.1, 0.12], [783.99, 0.2, 0.12], [1046.5, 0.3, 0.26]] };
  function sfx(kind) {
    if (!opts().sfx || !ACx || !NOTES[kind]) return false;
    try {
      if (!actx) actx = new ACx();
      if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime + 0.01, out = actx.createGain();
      out.gain.value = kind === 'bad' ? 0.11 : 0.09; out.connect(actx.destination);
      NOTES[kind].forEach(([f, at, len]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(1, t0 + at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
        o.connect(g); g.connect(out); o.start(t0 + at); o.stop(t0 + at + len + 0.02);
      });
      if (kind === 'bad' && navigator.vibrate) { try { navigator.vibrate(25); } catch (e) {} }
      return true;
    } catch (e) { return false; }
  }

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
<label class="vrow"><input type="checkbox" id="vsfx" ${set.sfx ? 'checked' : ''}><span>Answer sounds: a short tone for right and wrong</span></label>
<label class="vrow vcol"><span>Speed <output id="vrateo">${(+set.rate || 1).toFixed(2).replace(/0$/, '')}×</output></span><input type="range" id="vrate" min="0.6" max="1.3" step="0.05" value="${+set.rate || 1}"></label>
${acc.length > 1 ? `<label class="vrow vcol"><span>Accent</span><select id="vacc">${acc.map(([c, n]) => `<option value="${c}" ${(d[L + '-acc'] || LOC[L]) === c ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}
${vs.length ? `<label class="vrow vcol"><span>Voice</span><select id="vsel">${vs.map(x => `<option value="${esc(x.voiceURI || x.name)}" ${v && x === v ? 'selected' : ''}>${esc(x.name)}${x.lang ? ' · ' + esc(x.lang) : ''}</option>`).join('')}</select></label>` : ''}
${none}
${TTS && vs.length ? `<p class="vbtns"><button type="button" class="btn" data-v="test">▶ Try it</button><button type="button" class="btn" data-v="slow">Slower</button></p>
<p class="vnote">Tap <span class="vmini">${ICON}</span> next to any sentence to hear it; tap it again to hear it slowly. Voices called Premium, Enhanced or Natural sound best: on an iPhone you can download them under Settings → Accessibility → Spoken Content → Voices.</p>` : ''}`;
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
        else if (e.target.id === 'vsfx') { s.sfx = e.target.checked; LS.set('gr-voice', s); if (s.sfx) sfx('ok'); }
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
        if (k === 'close') close(); else if (k === 'test') say(SAMPLE[L] || 'Hello', L); else if (k === 'slow') say(SAMPLE[L] || 'Hello', L, { slow: true });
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
.vpop{position:fixed;z-index:60;width:min(360px,calc(100vw - 16px));max-height:min(80vh,560px);overflow:auto;background:var(--surface,#fff);color:var(--ink,#1b1b1f);border:1px solid var(--line,#e3e3df);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.18);padding:14px 16px 16px;font:.9375rem/1.4 Inter,system-ui,sans-serif}
.vpop.sheet{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));top:auto;width:auto}
.vpop[hidden]{display:none}
.vhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.vhead h3{margin:0;font-size:1.0625rem;font-weight:650}
.vx{width:36px;height:36px;border:0;background:none;color:var(--mute,#6b6b72);font-size:1.5rem;cursor:pointer;border-radius:999px}
.vrow{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--line,#e3e3df)}.vrow:first-of-type{border-top:0}
.vrow.vcol{flex-direction:column;align-items:stretch;gap:6px}.vrow.vcol>span{display:flex;justify-content:space-between;color:var(--mute,#6b6b72);font-size:.8125rem}
.vrow input[type=checkbox]{width:20px;height:20px;flex:none;accent-color:var(--red,#2f5fc4)}
.vrow input[type=range]{width:100%;accent-color:var(--red,#2f5fc4)}
.vrow select{width:100%;min-height:40px;border:1px solid var(--line,#e3e3df);border-radius:10px;background:var(--sunk,#f1f1ee);color:inherit;font:inherit;padding:0 8px}
.vbtns{display:flex;gap:8px;margin:10px 0 4px}
.vnote{color:var(--mute,#6b6b72);font-size:.8125rem;margin:8px 0 0}
.vmini{display:inline-grid;vertical-align:-4px}
.vsay.vex{width:28px;height:28px;margin:0 6px}.vsay.vex svg{width:15px;height:15px}`;
  document.head.appendChild(css);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  return { tts: TTS, say, auto, stop, btn, open, voices, pick, settings: opts, sfx, sample: l => SAMPLE[l || cur()] };
})();
