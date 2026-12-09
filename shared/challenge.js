/* Harder, mixed tasks: several gaps in one sentence, rewriting a sentence, and finding a mistake.
   Every wrong option carries an error code (wrong case, animate accusative, aspect …), so the analysis page
   can say what kind of mistake you make, not only where.
   The page defines window.CHALLENGE = { id, topics:{k:name}, levels:{k:lv}, data } before loading this file.

   Data: blocks separated by blank lines.
     = topic | level | kind (gaps, transform or fix) | instruction (optional)
     < the original sentence (transform only)
     > the sentence, with {1} {2} … for the gaps
     ~ English translation
     1 | answer / other accepted answer | area:what is needed | why | wrong option = code:what it is ; …
   area is the grammar line the gap belongs to (cases, aspect, de-adj …). In a fix task the first wrong
   option is the mistake shown in the sentence. */
(function () {
  const CH = window.CHALLENGE, LG = window.GR_L || { code: 'ru', P: 'gr-', root: '../', levelKey: 'gr-level', norm: s => String(s).toLowerCase().replace(/ё/g, 'е') };
  const P = LG.P || 'gr-', PFX = LG.code === 'ru' ? '' : LG.code + '-';
  const COACH = window.GRCoach, ERR = ((window.GR_ERRORS || {})[LG.code]) || {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => LG.norm(String(s)).replace(/[.,!?«»"„“–—]/g, '').replace(/\s+/g, ' ').trim();
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const CIRC = ['①', '②', '③', '④', '⑤', '⑥'];

  // ---------- parse ----------
  const items = [];
  CH.data.split(/\n\s*\n/).forEach(block => {
    const it = { gaps: [] };
    block.split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#').forEach(l => {
      const c = l[0], rest = l.slice(1).trim();
      if (c === '=') { const [t, lv, kind, ins] = rest.split('|').map(x => x.trim()); Object.assign(it, { t, lv, kind: kind || 'gaps', ins: ins || '' }); }
      else if (c === '<') it.src = rest;
      else if (c === '>') it.text = rest;
      else if (c === '~') it.en = rest;
      else if (/^\d/.test(l)) {
        const [, ans, aw, why, wrong] = l.split('|').map(x => (x || '').trim());
        const [area, want] = aw.split(':').map(x => x.trim());
        const alts = ans.split('/').map(x => x.trim()).filter(Boolean);
        const d = (wrong || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const i = x.lastIndexOf('='); const [code, got] = x.slice(i + 1).split(':').map(y => y.trim()); return { f: x.slice(0, i).trim(), code, got: got || '' }; });
        it.gaps.push({ a: alts[0], alts, area: area.startsWith(PFX) || !PFX ? area : PFX + area, want: want || '', why, d });
      }
    });
    if (it.t && it.text && it.gaps.length) { it.ru = it.text; items.push(it); }
  });
  const TOP = Object.assign({ smart: 'Recommended', due: 'Due reviews', all: 'All topics' }, CH.topics, { miss: 'My mistakes' });
  // grammar reviews: one card per kind of task and level; a review shows a fresh task of that kind
  const SRS = COACH && COACH.srs, cardOf = q => SRS.keys.chal(CH.id, q.t, q.lv);
  const dueKeys = () => SRS ? SRS.due('C:' + CH.id + ':') : [];
  const NAMES = Object.assign({}, CH.topics);
  const LEVELS = (window.CEFR || []).filter(l => items.some(q => q.lv === l.code));
  const miss = new Set(LS.get(CH.id + '-miss', [])), seen = new Set(LS.get(CH.id + '-seen', []));
  const SIZES = [5, 8, 12, 0];
  const lineName = id => { const L = (window.CATALOG || []).find(c => c.id === id); return L ? L.en : id; };
  const errName = (code, g) => (ERR[code] && ERR[code].name) || (code === 'case' ? 'Wrong case' : code === 'form' ? 'Wrong form' : code);

  // ---------- state ----------
  const prefs = LS.get(CH.id + '-prefs', {});
  const lvPref = LS.get(LG.levelKey, 'all');
  const hashT = decodeURIComponent((location.hash || '').slice(1));
  const st = { level: lvPref === 'all' || LEVELS.some(l => l.code === lvPref) ? lvPref : 'all', topic: TOP[hashT] ? hashT : TOP[prefs.topic] ? prefs.topic : 'smart', mode: prefs.mode === 'type' ? 'type' : 'pick', size: SIZES.includes(prefs.size) ? prefs.size : 8, round: [], i: 0, res: [] };
  const save = () => LS.set(CH.id + '-prefs', { topic: st.topic === 'due' ? 'smart' : st.topic, mode: st.mode, size: st.size });
  function duePick() {
    const out = [];
    dueKeys().forEach(key => {
      const ks = items.map((q, k) => k).filter(k => cardOf(items[k]) === key && !out.includes(k)); if (!ks.length) return;
      const fresh = ks.filter(k => !seen.has(items[k].ru)); out.push(shuf(fresh.length ? fresh : ks)[0]);
    });
    return out;
  }

  function pool(t, lv) {
    lv = lv || st.level;
    if (t === 'due') { const d = new Set(dueKeys()); return items.map((q, k) => k).filter(k => d.has(cardOf(items[k]))); }
    return items.map((q, k) => k).filter(k => (lv === 'all' || items[k].lv === lv) && (t === 'all' || t === 'smart' || (t === 'miss' ? miss.has(items[k].ru) : items[k].t === t)));
  }
  function newRound() {
    const want = st.size || 0;
    let pick;
    if (st.topic === 'due') pick = duePick();
    else if (st.topic === 'smart' && COACH) pick = COACH.smartPick(CH.id, items, want || 8, seen, st.level).picks;
    else {
      const p = pool(st.topic); let fresh = p.filter(k => !seen.has(items[k].ru));
      const n = want ? Math.min(want, p.length) : p.length;
      if (fresh.length < n) fresh = p.slice();
      pick = shuf(fresh).slice(0, n);
    }
    st.round = shuf(pick); st.i = 0; st.res = [];
    if (COACH) { st.before = {}; st.round.forEach(k => { st.before[items[k].t] = COACH.state(CH.id, items[k].t).pct; }); }
    enter(); render();
  }
  const cur = () => items[st.round[st.i]];
  function enter() {
    const q = cur(); if (!q) return;
    st.gi = 0; st.picks = []; st.t0 = Date.now(); st.srsR = null; st.srsEasy = null; st.phase = q.kind === 'fix' ? 'spot' : 'gaps'; st.spot = null;
    st.opts = q.gaps.map(g => shuf([g.a, ...g.d.map(x => x.f)].filter((f, i, a) => a.indexOf(f) === i)));
    if (q.kind === 'fix') st.opts[0] = st.opts[0].filter(f => f !== q.gaps[0].d[0].f);   // the shown mistake is not offered as its own correction
  }

  // ---------- judging ----------
  function judge(g, f) {
    const ok = g.alts.some(a => norm(a) === norm(f));
    if (ok) return { ok: true };
    const d = g.d.find(x => norm(x.f) === norm(f));
    return d ? { ok: false, code: d.code, got: d.got } : { ok: false, code: 'form', got: f };
  }
  function finish() {
    const q = cur(), gs = q.gaps.map((g, k) => Object.assign({ f: st.picks[k] }, judge(g, st.picks[k])));
    const spotOk = q.kind !== 'fix' || st.spot === 'ok';
    const ok = gs.every(x => x.ok) && spotOk;
    if (window.GRVoice && GRVoice.sfx) GRVoice.sfx(ok ? 'ok' : 'bad');
    st.res[st.i] = { ok, gs, spotOk };
    st.phase = 'done';
    if (SRS) { const g = q.gaps.length + (q.kind === 'fix' ? 1 : 0); st.srsR = SRS.answer(cardOf(q), ok, SRS.speed(Date.now() - st.t0, 9000 * g, 35000 * g)); }
    if (COACH) {
      COACH.record(CH.id, q.t, ok, q.ru);
      const plain = q.text.replace(/\{(\d)\}/g, (m, n) => q.gaps[n - 1] ? q.gaps[n - 1].a : '…');
      gs.forEach((x, k) => { if (!x.ok) COACH.logErr({ l: CH.id, t: q.t, a: q.gaps[k].area, s: x.code, w: q.gaps[k].want || q.gaps[k].a, g: x.got || x.f, lv: q.lv, ru: plain }); });
      if (!spotOk) COACH.logErr({ l: CH.id, t: q.t, a: q.gaps[0].area, s: 'spot', w: q.gaps[0].d[0].f, g: st.spotWord || '', lv: q.lv, ru: plain });
      const A = LS.get(P + 'chal-areas', {});
      q.gaps.forEach((g, k) => { const a = A[g.area] || { n: 0, ok: 0, r: '' }; a.n++; if (gs[k].ok) a.ok++; a.r = (a.r + (gs[k].ok ? '1' : '0')).slice(-20); A[g.area] = a; });
      LS.set(P + 'chal-areas', A);
    }
    seen.add(q.ru); LS.set(CH.id + '-seen', [...seen]);
    if (ok) miss.delete(q.ru); else miss.add(q.ru);
    LS.set(CH.id + '-miss', [...miss]);
  }
  function pick(f) {
    const q = cur(); if (st.phase !== 'gaps') return;
    st.picks[st.gi] = f;
    if (st.gi + 1 < q.gaps.length) { st.gi++; render(true); }
    else { finish(); render(true); if (window.GRVoice) GRVoice.auto(plainOf(q), LG.code); }
  }
  const plainOf = q => q.text.replace(/\{(\d)\}/g, (m, n) => q.gaps[n - 1] ? q.gaps[n - 1].a : '…');
  function spot(word) {
    const q = cur(); if (st.phase !== 'spot') return;
    st.spotWord = word; st.spot = norm(word) === norm(q.gaps[0].d[0].f) ? 'ok' : 'bad';
    st.phase = 'gaps'; render(true);
  }

  // ---------- rendering ----------
  function sentenceHTML(q, r) {
    let out = esc(q.text);
    if (st.phase === 'spot') {
      // every word can be tapped; the mistake sits where gap 1 is
      const parts = q.text.split(/(\{\d\})/);
      return parts.map(p => {
        const m = p.match(/^\{(\d)\}$/);
        if (m) return `<button class="cw" data-act="spot" data-k="${esc(q.gaps[0].d[0].f)}">${esc(q.gaps[0].d[0].f)}</button>`;
        return p.split(/(\s+)/).map(w => /\S/.test(w) ? `<button class="cw" data-act="spot" data-k="${esc(w)}">${esc(w)}</button>` : w).join('');
      }).join('');
    }
    return out.replace(/\{(\d)\}/g, (m, n) => {
      const k = n - 1, g = q.gaps[k]; if (!g) return m;
      if (st.phase === 'done') { const x = r.gs[k]; return `<span class="cg ${x.ok ? 'ok' : 'bad'}"><small>${CIRC[k]}</small>${esc(x.ok ? st.picks[k] : g.a)}</span>`; }
      if (k < st.gi) return `<span class="cg filled"><small>${CIRC[k]}</small>${esc(st.picks[k])}</span>`;
      if (q.kind === 'fix' && k === 0 && st.gi === 0) return `<span class="cg now strike"><small>${CIRC[k]}</small><s>${esc(g.d[0].f)}</s></span>`;
      return `<span class="cg ${k === st.gi ? 'now' : ''}"><small>${CIRC[k]}</small>${k === st.gi ? '?' : '…'}</span>`;
    });
  }
  function optsHTML(q) {
    if (st.phase !== 'gaps') return '';
    const g = q.gaps[st.gi];
    const lead = q.gaps.length > 1 ? `<h2 class="cstep"><b>${CIRC[st.gi]}</b> Gap ${st.gi + 1} of ${q.gaps.length}</h2>` : '';
    const spotLine = q.kind === 'fix' ? `<p class="quick ${st.spot === 'ok' ? 'ok' : 'bad'}">${st.spot === 'ok' ? '✓ Yes, that is the mistake. Now correct it.' : `✗ The mistake is “${esc(g.d[0].f)}”${st.spotWord ? `, not “${esc(st.spotWord)}”` : ''}. Now correct it.`}</p>` : '';
    if (st.mode === 'type') return `${spotLine}<div class="step one">${lead}<form class="type" id="cf"><input id="cans" lang="${LG.code}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(LG.typeHint || 'Type the answer')}" aria-label="Your answer"><button class="btn go" type="submit">${st.gi + 1 < q.gaps.length ? 'Next gap' : 'Check'}</button></form></div>`;
    return `${spotLine}<div class="step one">${lead}<div class="opts">${st.opts[st.gi].map((f, k) => `<button class="opt" data-act="pick" data-k="${esc(f)}"><kbd>${k + 1}</kbd><span lang="${LG.code}">${esc(f)}</span></button>`).join('')}</div></div>`;
  }
  function guideHref(area) {
    const map = ((window.GUIDE_MAP || {})[LG.code]) || {}, a = map[area] || '';
    return LG.root + (LG.code === 'ru' ? '' : LG.code + '/') + 'grammar/' + (a ? '#' + a : '');
  }
  function resultHTML(q, r) {
    const rows = q.gaps.map((g, k) => {
      const x = r.gs[k];
      return `<li class="${x.ok ? 'ok' : 'bad'}"><b class="gn">${CIRC[k]}</b><div>${x.ok ? `<p><b lang="${LG.code}">${esc(st.picks[k])}</b> ✓</p>` :
        `<p><span class="yours" lang="${LG.code}">${esc(st.picks[k] || '—')}</span> → <b lang="${LG.code}">${esc(g.a)}</b></p><p class="etag">${esc(errName(x.code))}${x.got ? ` · you used ${esc(x.got)}` : ''}${g.want ? `, needed ${esc(g.want)}` : ''}</p>`}
<p class="note">${esc(g.why)} <a href="${guideHref(g.area)}" target="_blank" rel="noopener">${esc(lineName(g.area))} in the guide →</a></p></div></li>`;
    }).join('');
    const spotRow = q.kind === 'fix' ? `<p class="quick ${r.spotOk ? 'ok' : 'bad'}">${r.spotOk ? '✓ You found the mistake.' : '✗ You didn’t spot the mistake at first.'}</p>` : '';
    return `<div class="fb in" id="exp"><p class="verdict ${r.ok ? 'ok' : 'bad'}">${r.ok ? '✓ All correct' : `✗ ${r.gs.filter(x => !x.ok).length + (r.spotOk ? 0 : 1)} to look at`}</p>${spotRow}<ul class="cres">${rows}</ul>${srsLine()}</div>
<div class="dock"><span>${st.i + 1} / ${st.round.length}</span><button class="btn go" id="next" data-act="next">${st.i + 1 < st.round.length ? 'Next' : 'See results'}</button></div>`;
  }
  // "↻ This kind of task comes back in 6 days · Too easy"
  function srsLine() {
    const R = st.srsR; if (!R) return '';
    const when = SRS.when(R.card), what = 'This kind of task';
    if (st.srsEasy) return `<p class="srsline">↻ Too easy: ${what.toLowerCase()} comes back ${when}. <button type="button" class="srsbtn" data-act="easyundo">Undo</button></p>`;
    if (!R.card.ok) return `<p class="srsline bad">↻ ${what} comes back ${when === 'today' ? 'later today' : when} in your reviews.</p>`;
    return `<p class="srsline">↻ ${what} comes back ${when}. <button type="button" class="srsbtn" data-act="easy" title="Push it at least two months away">Too easy</button></p>`;
  }
  function qHTML() {
    const q = cur(), r = st.res[st.i];
    const ins = q.ins || (q.kind === 'fix' ? 'One word is wrong. Tap it, then correct it.' : q.kind === 'transform' ? 'Rewrite the sentence.' : q.gaps.length > 1 ? `Fill all ${q.gaps.length} gaps.` : 'Fill the gap.');
    const done = st.phase === 'done';
    return `<div class="meta"><span>${miss.has(q.ru) && !done ? '<b class="repbadge">↻ Missed before</b> ' : ''}${done ? esc(NAMES[q.t]) + ' · ' + q.lv : esc(q.kind === 'fix' ? 'Find the mistake' : q.kind === 'transform' ? 'Rewrite' : 'Several gaps')}</span><span>${st.i + 1} / ${st.round.length}</span></div>
<p class="cins">${esc(st.phase === 'spot' ? 'One word is wrong. Tap it.' : ins)}</p>
${q.src ? `<p class="csrc" lang="${LG.code}">${esc(q.src)}</p><p class="carrow" aria-hidden="true">↓</p>` : ''}
<p class="ru cru" lang="${LG.code}">${sentenceHTML(q, r)}${done && window.GRVoice ? GRVoice.btn(plainOf(q), LG.code) : ''}</p>
${done || st.showEn ? `<p class="en">${esc(q.en || '')}</p>` : `<button class="entog" type="button" data-act="en">Show translation</button>`}
${optsHTML(q)}${done ? resultHTML(q, r) : ''}`;
  }
  function endHTML() {
    const n = st.round.length, right = st.res.filter(r => r && r.ok).length;
    const errs = {}; st.round.forEach((k, j) => { const r = st.res[j]; if (!r) return; r.gs.forEach((x, gi) => { if (!x.ok) { const key = errName(x.code); errs[key] = (errs[key] || 0) + 1; } }); if (!r.spotOk) errs['Didn’t spot the mistake'] = (errs['Didn’t spot the mistake'] || 0) + 1; });
    const er = Object.entries(errs).sort((a, b) => b[1] - a[1]);
    const tops = [...new Set(st.round.map(k => items[k].t))];
    const rows = COACH ? tops.map(t => { const a = COACH.state(CH.id, t), b = st.before ? st.before[t] : null; return `<li><span>${esc(NAMES[t])}</span><span class="mstate" data-st="${a.st}">${b === null || b === undefined ? '' : b + '% → '}<b>${a.pct}%</b> · ${COACH.LABEL[a.st]}</span></li>`; }).join('') : '';
    return `<p class="meta"><span>Round complete</span></p><p class="big">${right}/${n}</p><p>${right === n ? 'Every task fully right.' : `${right} of ${n} tasks fully right.`}</p>
${er.length ? `<h3 class="rh">Your mistakes in this round</h3><ul class="mlist">${er.map(([k, v]) => `<li><span>${esc(k)}</span><span class="mstate" data-st="weak"><b>${v}×</b></span></li>`).join('')}</ul>` : ''}
${rows ? `<h3 class="rh">${esc(LG.how || 'How you’re doing')}</h3><ul class="mlist">${rows}</ul>` : ''}
<div class="btns" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px"><button class="btn go" data-act="new" id="again">${st.topic === 'smart' ? 'Next recommended round' : 'New round'}</button><a class="btn" href="${LG.root}${LG.code === 'ru' ? '' : LG.code + '/'}analysis/">Where you need help →</a></div>`;
  }
  function render(soft) {
    $('lvls').innerHTML = `<button data-l="all" aria-pressed="${st.level === 'all'}">All<small>${pool('all', 'all').length}</small></button>` + LEVELS.map(l => `<button data-l="${l.code}" aria-pressed="${st.level === l.code}">${l.code}<small>${pool('all', l.code).length}</small></button>`).join('');
    const cs = COACH ? COACH.stats(CH.id) : {};
    $('topics').innerHTML = Object.entries(TOP).filter(([k]) => k !== 'due' || st.topic === 'due' || dueKeys().length).map(([k, v]) => { const m = CH.topics[k] && COACH ? COACH.state(CH.id, k, cs) : null; return `<button data-t="${k}" aria-pressed="${k === st.topic}"${m ? ` data-st="${m.st}"` : ''}>${esc(String(v).split(' · ').pop())}<small>${pool(k).length}${m && m.pct !== null ? ' · ' + m.pct + '%' : ''}</small></button>`; }).join('');
    document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
    $('sizes').innerHTML = SIZES.map(n => `<button data-n="${n}" aria-pressed="${n === st.size}">${n || 'All'}</button>`).join('');
    const n = st.round.length, done = st.res.filter(Boolean), okN = done.filter(r => r.ok).length;
    $('score').innerHTML = `<div><b>${okN}/${done.length}</b><span>Fully right</span></div>`;
    const pct = n > 1 ? Math.min(st.i, n - 1) / (n - 1) * 100 : 0;
    $('track').innerHTML = `<div class="rail"><i style="width:${pct}%"></i></div><div class="stops">${st.round.map((_, k) => { const r = st.res[k]; return `<span class="st ${k === st.i && st.i < n ? 'now' : r ? (r.ok ? 'ok' : 'bad') : ''}"></span>`; }).join('')}</div>`;
    const card = $('card');
    const nextDue = () => { const S = SRS ? SRS.all() : {}, ks = Object.keys(S).filter(k => k.startsWith('C:' + CH.id + ':')).sort((a, b) => S[a].due - S[b].due); return ks.length ? SRS.when(S[ks[0]]) : ''; };
    card.innerHTML = !n && st.topic === 'due' ? `<p class="ru" style="font-size:22px">No harder tasks due for review.</p><p class="note">${nextDue() ? `The next one is due ${nextDue()}.` : 'Tasks you answer join the reviews: easy kinds come back later and later, hard ones sooner.'}</p><button class="btn go" data-act="topic" data-k="smart">Recommended round</button>`
      : !n ? `<p class="ru" style="font-size:22px">Nothing here at this level.</p><button class="btn go" data-act="level" data-k="all">Show all levels</button>` : st.i >= n ? endHTML() : qHTML();
    if (!soft) { card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter'); }
    const inp = $('cans'); if (inp && soft) inp.focus({ preventScroll: true });
    const nx = $('next'); if (nx && soft) nx.focus({ preventScroll: true });
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, k = b.dataset.k;
    if (a === 'pick') pick(k);
    else if (a === 'spot') spot(k);
    else if (a === 'en') { st.showEn = true; render(true); }
    else if (a === 'next') { st.i++; st.showEn = false; enter(); render(); window.scrollTo({ top: 0 }); if (st.i >= st.round.length && COACH) LS.set(P + 'done-' + CH.id, COACH.dkey()); }
    else if (a === 'new') newRound();
    else if (a === 'topic') { st.topic = k; save(); newRound(); }
    else if (a === 'easy' && st.srsR) { const r = SRS.tooEasy(st.srsR.key); if (r) { st.srsEasy = r.prev; st.srsR = r; } render(true); }
    else if (a === 'easyundo' && st.srsR) { SRS.restore(st.srsR.key, st.srsEasy); st.srsR = { card: SRS.card(st.srsR.key), key: st.srsR.key }; st.srsEasy = null; render(true); }
    else if (a === 'level') { st.level = k; LS.set(LG.levelKey, k); newRound(); }
  });
  document.addEventListener('submit', e => { if (e.target.id !== 'cf') return; e.preventDefault(); const v = $('cans').value.trim(); if (v) pick(v); });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (/^[1-6]$/.test(e.key)) { const bs = document.querySelectorAll('#card .opts .opt'); const b = bs[+e.key - 1]; if (b) b.click(); }
    else if (e.key === 'Enter') { const nx = $('next'); if (nx) { e.preventDefault(); nx.click(); } }
  });
  $('lvls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.l; LS.set(LG.levelKey, st.level); newRound(); });
  $('topics').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.topic = b.dataset.t; save(); newRound(); });
  $('modes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.m; save(); render(true); });
  $('sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.size = +b.dataset.n; save(); newRound(); });
  $('count').textContent = items.length;
  newRound();
  try { if ('serviceWorker' in navigator && window.top === window && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register(LG.root + 'sw.js', { scope: LG.root }).catch(() => {})); } catch (e) {}
  window.__ch = { items, answer: () => { const q = cur(); return q ? q.gaps.map(g => g.a) : []; }, state: st };
})();
