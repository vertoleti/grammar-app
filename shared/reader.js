/* Read & listen (like LingQ): one text at a time, every word coloured by how well you know it, tap a word for its meaning,
   and the text read aloud sentence by sentence with the sentence lit up.
   Pages: #lib (or nothing) the library, #t=<id> a text, #import paste your own.
   Words and progress live in shared/lr.js (GRLR); meanings come from the flashcard decks and the web (GRLookup in shared/lookup.js);
   the voice is GRVoice (shared/voice.js). Finishing a text counts as reading it (<P>read-done), so Today and the course tick it off. */
(function () {
  const LG = window.GR_L || { code: 'ru', P: 'gr-' }, code = LG.code, P = LG.P || 'gr-', R = window.GRLR, V = window.GRVoice;
  const RTL = !!LG.rtl, DIR = RTL ? ' dir="rtl"' : '';
  const $ = id => document.getElementById(id);
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = R.esc, HOME = (window.LR_CFG && window.LR_CFG.home) || '../';
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const TTS = !!(V && 'speechSynthesis' in window);
  const byId = id => (window.TEXTS || []).find(t => t.id === id) || R.mine().find(t => t.id === id);
  const PAGE_WORDS = 170;
  let view = { t: null, pg: 0, pages: [], sents: [] };
  let play = { on: false, i: 0, loop: false, t0: 0, shadow: LS.get('lr-shadow', false), wait: null };
  const rate = () => +LS.get(P + 'lr-rate', 1) || 1;
  const font = () => +LS.get('lr-font', 20) || 20;

  // ---------- known words from your flashcards (once a day) ----------
  function seedFromCards() {
    if (!window.GRLookup || LS.get(P + 'lr-seeded', '') === R.dkey()) return;
    GRLookup.load(code).then(cards => { const n = R.seed(cards, LS.get((LG.vp || LG.vocPrefix || P + 'voc-') + 'srs', {})); LS.set(P + 'lr-seeded', R.dkey()); if (n && view.t) recolour(); }).catch(() => {});
  }

  // ---------- library and import ----------
  function shell(title, sub, body, right) {
    $('lr').innerHTML = `<header class="top lr-top"><a class="lr-back" href="${HOME}#read" aria-label="Back to Read"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><div class="lr-h"><h1${title.lang ? ` lang="${code}"${DIR}` : ''}>${esc(title.t)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right || ''}</header><main class="lr-main">${body}</main>`;
    window.scrollTo(0, 0);
  }
  function library() {
    stop(); view.t = null; document.body.classList.remove('lr-reading');
    shell({ t: 'Read & listen' }, `${LG.en || ''} texts at your level`, R.libraryHTML({ base: '', level: R.level() }));
  }
  function importer() {
    stop(); view.t = null; document.body.classList.remove('lr-reading');
    shell({ t: 'Import a text' }, 'Paste anything you want to read', `<form class="lr-form" id="lrimp">
<label>Title<input id="lrti" required maxlength="120" placeholder="e.g. A news article"></label>
<label>Level <small>(optional)</small><select id="lrlv"><option value="">–</option>${ORDER.map(l => `<option>${l}</option>`).join('')}</select></label>
<label>Text<textarea id="lrtx" rows="12" required lang="${code}"${DIR} placeholder="${esc((LG.t && LG.t.paste) || 'Paste a text…')}"></textarea></label>
<p class="lr-how">Leave an empty line between paragraphs. The text stays on this device and syncs with your progress.</p>
<button class="lr-btn go">Save and read</button></form>`);
    $('lrimp').addEventListener('submit', e => {
      e.preventDefault();
      const text = $('lrtx').value.trim(); if (!text) return;
      const t = { id: 'my-' + Date.now().toString(36), title: $('lrti').value.trim() || 'My text', lv: $('lrlv').value, p: text.split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean), mine: true };
      const all = R.mine(); all.unshift(t); LS.set(P + 'texts', all);
      location.hash = 't=' + encodeURIComponent(t.id);
    });
  }

  // ---------- a text ----------
  // pages of about PAGE_WORDS words, split between paragraphs
  function paginate(t) {
    const ps = R.paras(t), tr = R.trans(t), pages = []; let cur = [], n = 0;
    ps.forEach((p, i) => { const w = R.tokens(p).length; if (cur.length && n + w > PAGE_WORDS) { pages.push(cur); cur = []; n = 0; } cur.push(i); n += w; });
    if (cur.length) pages.push(cur);
    return { pages, ps, tr };
  }
  const SPLIT = /(?<=[.!?…؟。]["”»“’)]?)\s+(?=\S)/u;
  function wordHTML(seg, m) {
    let out = '', last = 0;
    R.tokens(seg).forEach(x => {
      out += esc(seg.slice(last, x.a)); last = x.b;
      if (/\d/.test(x.w)) { out += esc(x.w); return; }
      const k = R.key(x.w), s = m[k];
      out += `<span class="w ${s === undefined ? 'sn' : s === 5 || s === 0 ? 'sk' : 's' + s}" data-k="${esc(k)}">${esc(x.w)}</span>`;
    });
    return out + esc(seg.slice(last));
  }
  function open(id, pg) {
    const t = byId(id); if (!t) { library(); return; }
    stop();
    const { pages, ps, tr } = paginate(t);
    const saved = R.pos()[id] || {};
    pg = pg != null ? pg : saved.done ? 0 : Math.min(saved.pg || 0, pages.length - 1);
    view = { t, pg, pages, ps, tr, sents: [], showTr: LS.get('lr-showtr', false), blind: false };
    R.setPos(id, { pg });
    document.body.dataset.where = t.title;   // for Continue on the home page (progress.js)
    document.body.classList.add('lr-reading');
    draw();
  }
  function draw() {
    const { t, pg, pages, ps, tr } = view, m = R.statuses(), last = pg === pages.length - 1, x = R.measure(t, m);
    let si = 0; view.sents = [];
    const body = pages[pg].map(i => {
      const sents = ps[i].split(SPLIT).filter(Boolean);
      const html = sents.map(s => { view.sents.push(s); return `<span class="lr-s" data-si="${si++}">${wordHTML(s, m)}</span>`; }).join(' ');
      return `<p class="lr-p">${html}</p>${tr[i] ? `<p class="lr-tr"${view.showTr ? '' : ' hidden'}>${esc(tr[i])}</p>` : ''}`;
    }).join('');
    const blue = pageBlue();
    const qs = last && t.q && t.q.length ? `<section class="lr-q" id="lrq"><h3>Did you get it?</h3>${t.q.map((q, k) => `<fieldset data-q="${k}"><legend>${esc(q.q)}</legend>${q.o.map((o, j) => `<label><input type="radio" name="q${k}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<button type="button" class="lr-btn" data-act="check">Check answers</button><p class="lr-qres" id="lrqres"></p></section>` : '';
    const foot = `<div class="lr-foot" id="lrfoot">${blue ? `<p class="lr-how">${blue} new word${blue > 1 ? 's' : ''} on this page. Moving on marks ${blue > 1 ? 'them' : 'it'} as known; tap any you don’t know first.</p>` : ''}
<div class="lr-nav">${pg ? '<button type="button" class="lr-btn" data-act="prev">← Page ' + pg + '</button>' : ''}${last ? `<button type="button" class="lr-btn go" data-act="finish">Finish the text ✓</button>` : `<button type="button" class="lr-btn go" data-act="next">Next page →</button>`}</div></div>`;
    shell({ t: t.title, lang: true }, `${t.lv ? t.lv + ' · ' : ''}${pages.length > 1 ? `page ${pg + 1} of ${pages.length} · ` : ''}<span id="lrpct">${x.pct}% known</span>`,
      `<article class="lr-text${view.blind ? ' blind' : ''}" id="lrtext" lang="${code}"${DIR} style="font-size:${font()}px">${body}</article>${qs}${foot}`,
      `<button type="button" class="lr-icon" data-act="tr" aria-pressed="${view.showTr}" title="Show the translation"${tr.some(Boolean) ? '' : ' hidden'}>EN</button><button type="button" class="lr-icon" data-act="font" title="Text size">Aa</button>`);
    $('lr').insertAdjacentHTML('beforeend', playerHTML());
    if (window.GRCourseBar) { const c = GRCourseBar.get(); if (c && !document.querySelector('.cbar')) GRCourseBar.draw(c); }
    setPlaying();
  }
  // unique new words on the page
  function pageBlue() { const ks = new Set(); view.pages[view.pg].forEach(i => R.tokens(view.ps[i]).forEach(x => { if (!/\d/.test(x.w)) { const k = R.key(x.w); if (R.statuses()[k] === undefined) ks.add(k); } })); return ks.size; }
  function pageKeys() { const ks = new Set(); view.pages[view.pg].forEach(i => R.tokens(view.ps[i]).forEach(x => { if (!/\d/.test(x.w)) ks.add(R.key(x.w)); })); return [...ks]; }
  function pageWords() { return view.pages[view.pg].reduce((a, i) => a + R.tokens(view.ps[i]).length, 0); }
  function recolour() {
    const m = R.statuses();
    document.querySelectorAll('#lrtext .w').forEach(w => { const s = m[w.dataset.k]; w.className = 'w ' + (s === undefined ? 'sn' : s === 5 || s === 0 ? 'sk' : 's' + s) + (w.classList.contains('sel') ? ' sel' : ''); });
    if (view.t && $('lrpct')) $('lrpct').textContent = R.measure(view.t, m).pct + '% known';
  }
  function turn(d) {
    const blueKeys = pageKeys().filter(k => R.statuses()[k] === undefined);
    if (d > 0) { R.setMany(blueKeys, 5); R.log({ w: pageWords() }); }
    view.pg += d; R.setPos(view.t.id, { pg: view.pg }); stop(); closeSheet(); draw();
  }
  function finish() {
    const t = view.t, blueKeys = pageKeys().filter(k => R.statuses()[k] === undefined);
    R.setMany(blueKeys, 5); R.log({ w: pageWords() }); R.setPos(t.id, { pg: 0, done: true }); stop(); closeSheet();
    const d = LS.get(P + 'read-done', {}); if (d[t.id] === undefined) d[t.id] = view.qpct != null ? view.qpct : 100; LS.set(P + 'read-done', d);
    LS.set(P + 'done-read', R.dkey());
    dispatchEvent(new CustomEvent('gr-task-done'));
    // inside a unit: the Read step is done, and the unit says what comes next
    let upn = '';
    if (window.GRCourseBar) {
      const c = GRCourseBar.get(), w = GRCourseBar.where();
      if (c && w && c.steps[w.i] && c.steps[w.i].kind === 'read') { if (!c.steps[w.i].done) { c.steps[w.i].done = true; GRCourseBar.put(c); } upn = GRCourseBar.upNext({}); try { localStorage.setItem(P + 'course-day', JSON.stringify(R.dkey())); } catch (e) {} }
    }
    const x = R.measure(t);
    $('lrfoot').innerHTML = `<div class="lr-done" id="lrdone"><p class="lr-big">Text finished ✓</p><p class="lr-how">${x.known} of ${x.n} different words known (${x.pct}%).${view.qpct != null ? ` Questions: ${view.qpct}% right.` : ''}</p>${upn}
<div class="lr-nav"><a class="lr-btn" href="#lib">All texts</a><button type="button" class="lr-btn" data-act="again">Read it again</button>${t.mine ? '' : `<a class="lr-btn" href="../reading/#t=${encodeURIComponent(t.id)}">Dictation and speaking</a>`}</div></div>`;
    if (window.GRSession) GRSession.offer($('lrdone'), $('lrdone').querySelector('.lr-nav'));
    $('lrdone').scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function checkQs() {
    const t = view.t; let ok = 0;
    t.q.forEach((q, k) => { const f = document.querySelector(`fieldset[data-q="${k}"]`), v = f.querySelector('input:checked'); f.querySelectorAll('label').forEach((l, j) => { l.classList.toggle('ok', j === q.a); l.classList.toggle('no', !!v && +v.value === j && j !== q.a); }); if (v && +v.value === q.a) ok++; });
    view.qpct = Math.round(ok / t.q.length * 100);
    $('lrqres').textContent = `${ok} of ${t.q.length} right.`;
  }

  // ---------- the word sheet ----------
  let sheet = null;
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } document.querySelectorAll('#lrtext .w.sel').forEach(w => w.classList.remove('sel')); }
  function openWord(el) {
    closeSheet();
    const k = el.dataset.k, w = el.textContent, sEl = el.closest('.lr-s'), sent = sEl ? sEl.textContent : '';
    if (R.statuses()[k] === undefined) { R.setStatus(w, 1); recolour(); }   // looked up: now a word you're learning
    document.querySelectorAll(`#lrtext .w[data-k="${CSS.escape(k)}"]`).forEach(x => x.classList.add('sel'));
    const st = R.statuses()[k];
    const pi = sEl ? [...document.querySelectorAll('#lrtext .lr-p')].indexOf(sEl.closest('.lr-p')) : -1, trp = pi >= 0 ? view.tr[view.pages[view.pg][pi]] : '';
    sheet = document.createElement('div'); sheet.className = 'lr-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Word');
    sheet.innerHTML = `<button type="button" class="lr-x" data-act="close" aria-label="Close">×</button>
<div class="lr-wh"><h3 lang="${code}"${DIR}>${esc(w)}</h3>${TTS ? `<button type="button" class="lr-icon" data-act="sayw" aria-label="Hear the word">🔊</button>` : ''}</div>
<div id="lrdeck"></div><div class="lk-sugs" id="lrsug"><span class="lk-wait">Finding meanings…</span></div>
<div class="lr-stat" role="group" aria-label="How well do you know it? 1 = new to you, 4 = almost known">${[1, 2, 3, 4].map(n => `<button type="button" data-st="${n}" aria-pressed="${st === n}" title="Learning, level ${n}">${n}</button>`).join('')}<button type="button" data-st="5" class="kn" aria-pressed="${st === 5}">✓ Known</button><button type="button" data-st="0" class="ig" aria-pressed="${st === 0}" title="Not a word to learn (a name, a typo)">Ignore</button></div>
<form class="lr-add" id="lradd"><input id="lrm" placeholder="Meaning in English" autocomplete="off" aria-label="Meaning in English"><button class="lr-btn go">Add to flashcards</button></form>
<div class="lr-acts">${TTS ? '<button type="button" class="lr-chip2" data-act="says">▶ Sentence</button>' : ''}${trp ? '<button type="button" class="lr-chip2" data-act="trline">Translation</button>' : ''}</div>
<p class="lr-trline" hidden>${esc(trp)}</p>`;
    sheet.dataset.k = k; sheet.dataset.w = w; sheet.dataset.sent = sent; sheet.dataset.si = sEl ? sEl.dataset.si : '';
    document.body.appendChild(sheet);
    if (window.GRLookup) GRLookup.load(code).then(cards => {
      if (!sheet || sheet.dataset.k !== k) return;
      const r0 = GRLookup.find(cards, w, code, sent), kk = GRLookup.key(w).replace(/^(der|die|das|sich) /, '');
      // the word itself first; phrases that merely contain it only when nothing else matches
      const single = r0.list.filter(c => !/\s/.test(String(c.term).replace(/^(der|die|das|sich) /, '')) || c.b === kk);
      const r = { exact: r0.exact && single.length > 0, phr: !single.length, list: single.length ? single : r0.list.slice(0, 2) }, srs = LS.get((LG.vp || LG.vocPrefix || P + 'voc-') + 'srs', {});
      const has = id => !!(srs[id + '|r'] || srs[id + '|p']);
      if (r.list.length) $('lrdeck').innerHTML = `${r.exact ? '' : `<p class="lr-how">${r.phr ? 'Phrases with this word:' : 'Closest words in your decks:'}</p>`}<ul class="lr-deck">${r.list.map(c => `<li><span><b lang="${code}"${DIR}>${esc(c.term)}</b> <small>${esc(String(c.meaning || '').replace(/<[^>]+>/g, ''))}${c.level ? ' · ' + c.level : ''}</small></span><button type="button" class="lr-btn sm${has(c.id) ? ' did' : ''}" data-pin="${esc(c.id)}">${has(c.id) ? 'In flashcards ✓' : '+ Flashcard'}</button></li>`).join('')}</ul>`;
      const means = r.exact ? r.list.map(c => String(c.meaning || '').replace(/<[^>]+>/g, '')) : [];
      GRLookup.suggest(code, w, means).then(res => { if (!sheet || sheet.dataset.k !== k) return; GRLookup.chips($('lrsug'), res, (mm, b) => { $('lrm').value = mm; sheet.querySelectorAll('.lk-chip').forEach(x => x.setAttribute('aria-pressed', x === b)); }); }).catch(() => { if ($('lrsug')) $('lrsug').innerHTML = '<span class="lk-none">No suggestions offline. Type your own meaning.</span>'; });
    }); else $('lrsug').innerHTML = '';
    $('lradd').addEventListener('submit', e => {
      e.preventDefault(); const mm = $('lrm').value.trim(); if (!mm) { $('lrm').focus(); return; }
      if (window.GRLookup) GRLookup.addCustom(code, w, mm, sent, { notes: 'From: ' + view.t.title });
      if (!(R.statuses()[k] >= 1 && R.statuses()[k] <= 4)) { R.setStatus(w, 1); recolour(); }
      $('lradd').outerHTML = '<p class="lr-how ok">Added to your flashcards ✓ with this sentence as the example</p>';
    });
  }

  // ---------- listening ----------
  function playerHTML() {
    return `<div class="lr-player" id="lrplayer" role="region" aria-label="Listen">${TTS ? `
<div class="lr-turn" id="lrturn" hidden aria-live="polite"><span>Your turn: say it</span><i></i></div>
<button type="button" data-act="shadow" class="lr-pb sm" aria-pressed="${play.shadow}" title="Repeat after me: a pause after each sentence to say it yourself">🗣</button>
<button type="button" data-act="loop" class="lr-pb sm" aria-pressed="${play.loop}" title="Repeat the sentence">⟲</button>
<button type="button" data-act="back" class="lr-pb" aria-label="Previous sentence">⏮</button>
<button type="button" data-act="play" class="lr-pb main" id="lrplay" aria-label="Play">▶</button>
<button type="button" data-act="fwd" class="lr-pb" aria-label="Next sentence">⏭</button>
<button type="button" data-act="rate" class="lr-pb sm" title="Speed">${rate()}×</button>
<button type="button" data-act="blind" class="lr-pb sm" aria-pressed="${view.blind}" title="Listen first: hide the text">${view.blind ? 'Show' : 'Hide'}</button>` : '<p class="lr-how">This device has no voice for reading aloud.</p>'}</div>`;
  }
  function setPlaying() {
    const b = $('lrplay'); if (b) { b.textContent = play.on ? '⏸' : '▶'; b.setAttribute('aria-label', play.on ? 'Pause' : 'Play'); }
    document.querySelectorAll('#lrtext .lr-s').forEach(s => s.classList.toggle('now', play.on && +s.dataset.si === play.i));
  }
  function speak(i) {
    if (i < 0 || i >= view.sents.length) { stop(); if (i >= view.sents.length) { const f = $('lrfoot'); if (f) f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } return; }
    play.i = i; if (!play.on) { play.on = true; play.t0 = Date.now(); }
    setPlaying();
    const el = document.querySelector(`#lrtext .lr-s[data-si="${i}"]`); if (el) { const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 120) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    const t1 = Date.now();
    V.say(view.sents[i], code, { rate: rate(), onend: () => {
      if (!play.on) return;
      const go = () => speak(play.loop ? i : i + 1);
      if (play.shadow) yourTurn(i, Date.now() - t1, go); else go();
    } });
  }
  // Repeat after me: after each sentence, a pause about as long as the sentence took (plus a little), with a bar
  // that runs down on the sentence, so you can say it yourself before the next one plays.
  function yourTurn(i, spoke, go) {
    const ms = Math.max(1500, Math.min(10000, spoke * 1.25 + 700)), el = document.querySelector(`#lrtext .lr-s[data-si="${i}"]`);
    if (el) { el.classList.add('turn'); el.style.setProperty('--turn', ms + 'ms'); }
    const b = $('lrturn'); if (b) { b.hidden = false; b.style.setProperty('--turn', ms + 'ms'); b.classList.remove('run'); void b.offsetWidth; b.classList.add('run'); }
    play.wait = setTimeout(() => { endTurn(); if (play.on) go(); }, ms);
  }
  function endTurn() {
    clearTimeout(play.wait); play.wait = null;
    document.querySelectorAll('#lrtext .lr-s.turn').forEach(s => s.classList.remove('turn'));
    const b = $('lrturn'); if (b) { b.hidden = true; b.classList.remove('run'); }
  }
  function stop() {
    if (play.on) { R.log({ s: Math.round((Date.now() - play.t0) / 1000) }); }
    play.on = false; endTurn(); try { if (V) V.stop ? V.stop() : speechSynthesis.cancel(); } catch (e) {}
    setPlaying();
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const w = e.target.closest('#lrtext .w');
    if (w && !view.blind) { e.preventDefault(); openWord(w); return; }
    const s = e.target.closest('#lrtext .lr-s');
    if (s && view.blind) { s.classList.add('seen'); return; }
    const pin = e.target.closest('[data-pin]');
    if (pin && !pin.classList.contains('did') && window.GRLookup) { GRLookup.pin(code, pin.dataset.pin); pin.textContent = 'In flashcards ✓'; pin.classList.add('did'); return; }
    const st = e.target.closest('[data-st]');
    if (st && sheet) { R.setStatus(sheet.dataset.w, +st.dataset.st); recolour(); sheet.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', b === st)); if (+st.dataset.st === 5 || +st.dataset.st === 0) setTimeout(closeSheet, 250); return; }
    const a = e.target.closest('[data-act]'); if (!a) { if (sheet && !e.target.closest('.lr-sheet')) closeSheet(); return; }
    const act = a.dataset.act;
    if (act === 'close') closeSheet();
    else if (act === 'sayw' && sheet) V.say(sheet.dataset.w, code, { rate: rate() });
    else if (act === 'says' && sheet) { const i = +sheet.dataset.si; if (!isNaN(i)) { play.on = false; play.i = i; V.say(sheet.dataset.sent, code, { rate: rate() }); } }
    else if (act === 'trline' && sheet) { const p = sheet.querySelector('.lr-trline'); p.hidden = !p.hidden; }
    else if (act === 'next') turn(1);
    else if (act === 'prev') turn(-1);
    else if (act === 'finish') finish();
    else if (act === 'again') open(view.t.id, 0);
    else if (act === 'check') checkQs();
    else if (act === 'play') { if (play.on) stop(); else { closeSheet(); speak(play.i < view.sents.length ? play.i : 0); } }
    else if (act === 'back') { const i = Math.max(0, play.i - (play.on ? 1 : 0)); stop(); speak(i); }
    else if (act === 'fwd') { const i = Math.min(view.sents.length - 1, play.i + 1); stop(); speak(i); }
    else if (act === 'loop') { play.loop = !play.loop; a.setAttribute('aria-pressed', play.loop); }
    else if (act === 'shadow') { play.shadow = !play.shadow; LS.set('lr-shadow', play.shadow); a.setAttribute('aria-pressed', play.shadow); if (!play.shadow && play.wait) { const i = play.i; endTurn(); if (play.on) speak(play.loop ? i : i + 1); } }
    else if (act === 'rate') { const r = [0.7, 0.85, 1, 1.15][([0.7, 0.85, 1, 1.15].indexOf(rate()) + 1) % 4]; LS.set(P + 'lr-rate', r); a.textContent = r + '×'; }
    else if (act === 'blind') { view.blind = !view.blind; closeSheet(); $('lrtext').classList.toggle('blind', view.blind); a.textContent = view.blind ? 'Show' : 'Hide'; a.setAttribute('aria-pressed', view.blind); document.querySelectorAll('#lrtext .lr-s.seen').forEach(x => x.classList.remove('seen')); }
    else if (act === 'tr') { view.showTr = !view.showTr; LS.set('lr-showtr', view.showTr); a.setAttribute('aria-pressed', view.showTr); document.querySelectorAll('#lrtext .lr-tr').forEach(p => { p.hidden = !view.showTr; }); }
    else if (act === 'font') { const f = [18, 20, 22, 25][([18, 20, 22, 25].indexOf(font()) + 1) % 4]; LS.set('lr-font', f); $('lrtext').style.fontSize = f + 'px'; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
  addEventListener('pagehide', stop);

  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith('t=')) open(decodeURIComponent(h.slice(2)));
    else if (h === 'import') importer();
    else library();
  }
  addEventListener('hashchange', route);
  route();
  seedFromCards();
})();
