/* Pronunciation practice: a list of sets (no hash) or one set (#p3), in three parts.
   Listen: you hear one word of a minimal pair (Wein or Wien?) and pick it. Sounds: how a letter sounds in a word, or which
   syllable is stressed. Speak: say words and sentences aloud; the speech check marks the words it recognised.
   A set is done when Listen and Sounds are both at 70 % or better. Data: window.PRON. Saved in <P>pron. */
(function () {
  const $ = id => document.getElementById(id), D = window.PRON || [], S = window.GRSpeech;
  const LG = window.GR_L || { code: 'de', P: 'de-' }, L = LG.code, P = LG.P || (L + '-'), KEY = P + 'pron';
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const say = (t, slow) => { if (S && S.tts) S.say(t, L, !!slow); };
  const saved = () => LS.get(KEY, {});
  function save(id, part, pct) {
    const all = saved(), x = all[id] = all[id] || {}; x[part] = Math.max(x[part] || 0, pct); x.at = Date.now();
    const set = D.find(s => s.id === id), need = [set.pairs && set.pairs.length ? 'listen' : null, (set.quiz && set.quiz.length) || (set.stress && set.stress.length) ? 'quiz' : null].filter(Boolean);
    x.done = need.every(k => (x[k] || 0) >= 70); LS.set(KEY, all);
    if (window.GRCoach && GRCoach.logCard) try { GRCoach.logCard(true); } catch (e) {}
  }
  let st = null;
  const parts = set => [set.pairs && set.pairs.length ? ['listen', 'Listen'] : null, (set.quiz && set.quiz.length) || (set.stress && set.stress.length) ? ['quiz', set.stress && set.stress.length ? 'Stress' : 'Sounds'] : null, ['say', 'Speak']].filter(Boolean);
  function start(set, part) {
    let items = [];
    if (part === 'listen') items = shuf(set.pairs).map(p => { const k = Math.random() < 0.5 ? 0 : 1; return { kind: 'pair', opts: p, a: k, w: p[k] }; });
    if (part === 'quiz') items = set.stress && set.stress.length ? shuf(set.stress).map(x => ({ kind: 'stress', w: x[0], opts: x[1], a: x[2] })) : shuf(set.quiz).map(x => ({ kind: 'quiz', w: x[0], mark: x[1], opts: x[2], a: x[3], why: x[4], ask: x[5] }));
    st = { set, part, items, i: 0, ok: 0, picked: null };
  }
  function listView() {
    const sv = saved();
    $('main').innerHTML = `<p class="note">Short sets for the sounds that matter most in ${(window.GR_L && GR_L.en) || 'German'}. Each one has a listening game, a sound or stress quiz and words to say aloud.</p>
<ol class="usteps">${D.map(p => { const x = sv[p.id] || {}; return `<li class="${x.done ? 'done' : ''}"><a href="#${p.id}"><span class="sic" aria-hidden="true">${x.done ? '✓' : '◉'}</span><span class="stx"><b>${esc(p.title)}</b><small>${p.lv}${x.listen != null ? ` · listening ${x.listen}%` : ''}${x.quiz != null ? ` · sounds ${x.quiz}%` : ''}</small></span><span class="chev" aria-hidden="true"></span></a></li>`; }).join('')}</ol>`;
  }
  function setView(set) {
    document.body.dataset.where = set.title; document.title = 'Pronunciation: ' + set.title;
    const ps = parts(set); if (!st || st.set !== set) start(set, ps[0][0]);
    const x = saved()[set.id] || {};
    $('main').innerHTML = `<p class="crumb"><a href="#">← All sounds</a></p>
<section class="xcard"><p class="eyebrow">${set.lv} · Pronunciation</p><h2>${esc(set.title)}</h2><p>${esc(set.intro)}</p>
<div class="tw"><table><thead><tr><th>Spelling</th><th>Sound</th><th>Examples</th></tr></thead><tbody>${set.rules.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td lang="${L}">${r[2].split(', ').map(w => `<button class="wbtn" data-say="${esc(w)}">${esc(w)}</button>`).join(' ')}</td></tr>`).join('')}</tbody></table></div>
${S && S.tts ? '' : '<p class="note">This browser has no ' + ((window.GR_L && GR_L.en) || 'German') + ' voice, so the listening parts are silent. Settings → Voice explains how to add one.</p>'}</section>
<div class="seg segctl ptabs" role="tablist">${ps.map(([k, n]) => `<button data-part="${k}" aria-pressed="${st.part === k}">${n}${x[k] != null ? ` <small>${x[k]}%</small>` : ''}</button>`).join('')}</div>
<section class="card pcard" id="pcard" aria-live="polite"></section>`;
    drawPart();
  }
  function drawPart() {
    const box = $('pcard'), set = st.set; if (!box) return;
    if (st.part === 'say') {
      box.innerHTML = `<p class="note">Tap ▶ to hear it, then 🎤 and say it. ${S && S.mode && S.mode() === 'none' ? 'This browser can’t use the microphone, so compare yourself with the model.' : 'Words the check didn’t recognise turn red.'}</p>
<ul class="saylist">${set.say.map((t, i) => `<li><span class="sayt" id="say${i}" lang="${L}">${esc(t)}</span><span class="sayb"><button class="btn" data-say="${esc(t)}">▶</button><button class="btn" data-slow="${esc(t)}">Slowly</button>${S && S.mode && S.mode() !== 'none' ? `<button class="btn mic" data-mic="${i}">🎤</button>` : ''}</span></li>`).join('')}</ul>`;
      return;
    }
    if (st.i >= st.items.length) {
      const pct = Math.round(st.ok / st.items.length * 100); save(set.id, st.part, pct);
      const ps = parts(set), nx = ps[ps.findIndex(p => p[0] === st.part) + 1];
      box.innerHTML = `<p class="big">${pct}%</p><p>${st.ok} of ${st.items.length} right.${pct >= 70 ? ' Well done.' : ' Try it once more: 70% counts as done.'}</p>
<div class="btns"><button class="btn" data-again>Again</button>${nx ? `<button class="btn go" data-part="${nx[0]}">Next: ${nx[1]}</button>` : ''}</div>`;
      return;
    }
    const q = st.items[st.i], picked = st.picked, ans = picked !== null;
    const btn = (o, k) => `<button class="opt${ans && k === q.a ? ' right' : ''}${ans && k === picked && k !== q.a ? ' wrong' : ''}" data-pick="${k}" ${ans ? 'disabled' : ''} lang="${q.kind === 'quiz' ? 'en' : L}">${esc(o)}</button>`;
    let body;
    if (q.kind === 'pair') body = `<p class="meta"><span>Which word do you hear?</span><span>${st.i + 1} / ${st.items.length}</span></p>
<div class="btns"><button class="btn go" data-say="${esc(q.w)}">▶ Play</button><button class="btn" data-slow="${esc(q.w)}">Slowly</button></div><div class="opts two">${q.opts.map(btn).join('')}</div>`;
    else if (q.kind === 'stress') body = `<p class="meta"><span>Which ${q.opts.length > 5 || / /.test(q.w) ? 'word carries the stress' : 'syllable is stressed'}?</span><span>${st.i + 1} / ${st.items.length}</span></p>
<p class="pword" lang="${L}">${esc(q.w)} <button class="wbtn" data-say="${esc(q.w)}" aria-label="Listen">▶</button></p><div class="opts syl">${q.opts.map(btn).join('')}</div>`;
    else { const i = q.mark ? q.w.indexOf(q.mark) : -1, w = i >= 0 ? `${esc(q.w.slice(0, i))}<mark>${esc(q.mark)}</mark>${esc(q.w.slice(i + q.mark.length))}` : esc(q.w);
      body = `<p class="meta"><span>${esc(q.ask || 'How do you say the marked letters?')}</span><span>${st.i + 1} / ${st.items.length}</span></p>
<p class="pword" lang="${L}">${w} <button class="wbtn" data-say="${esc(q.w)}" aria-label="Listen">▶</button></p><div class="opts">${q.opts.map(btn).join('')}</div>`; }
    box.innerHTML = body + (ans ? `<p class="${picked === q.a ? 'ok' : 'no'}">${picked === q.a ? 'Right.' : `It was <b lang="${q.kind === 'quiz' ? 'en' : L}">${esc(q.opts[q.a])}</b>.`} ${q.why ? esc(q.why) : q.kind === 'pair' ? `Compare: ${q.opts.map(o => `<button class="wbtn" data-say="${esc(o)}" lang="${L}">${esc(o)}</button>`).join(' ')}` : ''}</p><div class="btns"><button class="btn go" data-next>Next</button></div>` : '');
    if (q.kind === 'pair' && !ans && !st.played) { st.played = true; setTimeout(() => say(q.w), 300); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.say) { say(b.dataset.say); return; }
    if (b.dataset.slow) { say(b.dataset.slow, true); return; }
    if (b.dataset.part) { start(st.set, b.dataset.part); setView(st.set); return; }
    if (b.hasAttribute('data-again')) { start(st.set, st.part); drawPart(); return; }
    if (b.dataset.pick !== undefined && st && st.picked === null) { st.picked = +b.dataset.pick; if (st.picked === st.items[st.i].a) st.ok++; drawPart(); const q = st.items[st.i]; if (q.kind !== 'pair') say(q.w); return; }
    if (b.hasAttribute('data-next')) { st.i++; st.picked = null; st.played = false; drawPart(); return; }
    if (b.dataset.mic !== undefined && S) { const i = +b.dataset.mic, t = st.set.say[i]; S.practice(b, t, L, $('say' + i), ok => { if (ok) save(st.set.id, 'say', 100); }); }
  });
  document.addEventListener('keydown', e => {
    if (!st || e.target.closest('input,textarea')) return;
    const q = st.items[st.i]; if (!q) return;
    if (st.picked === null && /^[1-9]$/.test(e.key) && +e.key <= q.opts.length) { e.preventDefault(); document.querySelector(`[data-pick="${+e.key - 1}"]`).click(); }
    else if (st.picked !== null && e.key === 'Enter') { e.preventDefault(); document.querySelector('[data-next]').click(); }
    else if (e.key === ' ' && q.kind === 'pair') { e.preventDefault(); say(q.w); }
  });
  function render() { const id = location.hash.slice(1), set = D.find(s => s.id === id); if (set) { if (!st || st.set !== set) st = null; setView(set); } else { st = null; listView(); } window.scrollTo(0, 0); }
  addEventListener('hashchange', render);
  render();
})();
