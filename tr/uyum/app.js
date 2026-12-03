/* Ek uyumu: a fast vowel-harmony drill. A word and an ending type; pick the right shape of the ending.
   Every word + ending has a box (0–5); low boxes come back more often. Data in data.js (window.UYUM). */
(function () {
  const U = window.UYUM, C = window.GRCoach, ID = 'tr-uyum';
  const $ = id => document.getElementById(id);
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const N = U.items.map(x => Object.assign({ key: x.w + '|' + x.k }, x));
  const ORDER = ['A1', 'A2'];
  const KINDS = U.kinds;   // k -> [name, what it means, rule]

  const box = LS.get('tr-uyum-box', {});
  let st = { level: LS.get('tr-uyum-level', 'all'), kind: LS.get('tr-uyum-kind', 'all'), set: [], i: 0, res: [], picked: null };
  const REP = () => location.hash === '#repeat';
  const pool = () => REP() ? N.filter(x => box[x.key] === 0) : N.filter(x => (st.level === 'all' || x.lv === st.level) && (st.kind === 'all' || x.k === st.kind));
  function newRound() {
    let p = pool(); if (REP() && !p.length) { history.replaceState(null, '', location.pathname); p = pool(); }
    const w = p.map(x => ({ x, w: [8, 5, 3, 2, 1, 0.5][Math.min(5, box[x.key] || 0)] * (box[x.key] === undefined ? 1.2 : 1) }));
    const out = []; while (out.length < 20 && w.length) { const tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, i = 0; while (i < w.length - 1 && (r -= w[i].w) > 0) i++; out.push(w[i].x); w.splice(i, 1); }
    st.set = out; st.i = 0; st.res = []; st.picked = null; st.boxAt = out.map(x => box[x.key]); render();
  }
  function answer(j) {
    const x = st.set[st.i]; if (!x || st.picked !== null) return;
    const ok = j === x.a; st.picked = j; st.at = Date.now(); st.res[st.i] = ok;
    box[x.key] = ok ? Math.min(5, (box[x.key] || 0) + 1) : 0; LS.set('tr-uyum-box', box);
    if (C) C.record(ID, x.k, ok, x.key);
    render();
    if (ok) setTimeout(() => { if (st.picked !== null && st.set[st.i] === x) next(); }, 750);
  }
  function roundLine() {
    const b = st.boxAt, rep = b.filter(v => v === 0).length, nw = b.filter(v => v === undefined).length;
    return `<p class="coachline rep">This round: ${rep ? `<b>${rep} you got wrong before</b> · ` : ''}${nw} new · ${b.length - rep - nw} to practise. Endings you get wrong come back about 8 times as often as ones you know, until you get them right 3 times in a row.</p>`;
  }
  function next() { st.i++; st.picked = null; render(); }

  function render() {
    const n = st.set.length, done = st.res.filter(r => r !== undefined), ok = done.filter(Boolean).length;
    $('score').innerHTML = `<div><b>${ok}/${done.length}</b><span>Right</span></div><div><b>${N.filter(x => (box[x.key] || 0) >= 3).length}</b><span>Known</span></div>`;
    $('track').innerHTML = `<div class="rail"><i style="width:${n ? Math.min(st.i, n) / n * 100 : 0}%"></i></div>`;
    $('lvls').innerHTML = ['all', ...ORDER].map(l => `<button data-l="${l}" aria-pressed="${st.level === l}">${l === 'all' ? 'All' : l}<small>${N.filter(x => (l === 'all' || x.lv === l) && (st.kind === 'all' || x.k === st.kind)).length}</small></button>`).join('');
    $('kinds').innerHTML = ['all', ...Object.keys(KINDS)].map(k => `<button data-k="${k}" aria-pressed="${st.kind === k}">${k === 'all' ? 'All endings' : esc(KINDS[k][0])}</button>`).join('');
    const card = $('card');
    if (st.i >= n) {
      if (C) LS.set(ID.replace('-', '-done-'), C.dkey());   // round finished: nothing to continue on the home page
      const miss = st.set.filter((x, i) => !st.res[i]);
      card.innerHTML = `<p class="meta"><span>Round complete</span></p><p class="big">${ok}/${n}</p><p class="note">${N.filter(x => box[x.key] === 0).length} to repeat · ${N.filter(x => (box[x.key] || 0) >= 3).length} known · ${N.filter(x => box[x.key] === undefined).length} not seen yet, of ${N.length}</p>${miss.length ? `<h3 class="rh">To remember</h3><ul class="glist">${miss.map(x => `<li><b lang="tr">${esc(x.full)}</b> <span>${esc(x.en)}</span></li>`).join('')}</ul>` : '<p>Every ending right.</p>'}<div class="row" style="margin-top:16px"><button class="btn go" data-act="new">New round</button>${N.filter(x => box[x.key] === 0).length ? `<a class="btn" href="#repeat">Repeat my mistakes (${N.filter(x => box[x.key] === 0).length})</a>` : ''}<a class="btn" href="../">All exercises</a></div>`;
      return;
    }
    const x = st.set[st.i], r = st.res[st.i], K = KINDS[x.k], b0 = st.boxAt[st.i];
    const tag = b0 === undefined ? '<span class="gtag new">New</span>' : b0 === 0 ? '<span class="gtag rep">↻ Wrong last time</span>' : b0 >= 3 ? `<span class="gtag ok">Known · ${b0} right in a row</span>` : `<span class="gtag">Practising · ${b0} right in a row</span>`;
    const btn = (o, j) => { let c = ''; if (st.picked !== null) { if (j === x.a) c = 'ok'; else if (j === st.picked) c = 'bad'; } return `<button class="art ${c}" data-j="${j}" lang="tr" ${st.picked !== null ? 'aria-disabled="true"' : ''}>${esc(o)}</button>`; };
    card.innerHTML = `${st.i === 0 && st.picked === null ? roundLine() : ''}<div class="meta"><span>${tag} ${esc(K[0])}</span><span>${st.i + 1} / ${n}</span></div>
<p class="gnoun" lang="tr">${esc(x.w)} <span class="plus">+ ${esc(K[1])}</span></p><p class="en">${esc(x.en)} → ${esc(x.mean)}</p>
<div class="arts arts${x.o.length}">${x.o.map(btn).join('')}</div>
${st.picked !== null ? `<div class="fb"><p class="verdict ${r ? 'ok' : 'bad'}">${r ? '✓' : '✗'} <b lang="tr">${esc(x.full)}</b></p>${!r ? `<p class="why">${esc(x.why)}</p>` : ''}${r ? '' : '<div class="row"><button class="btn go" data-act="next" id="next">Next</button></div>'}</div>` : ''}`;
    if (!r && st.picked !== null && matchMedia('(hover:hover)').matches) { const b = $('next'); if (b) b.focus(); }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.art'); if (a && $('card').contains(a)) return st.picked !== null ? (Date.now() - st.at > 400 && next()) : answer(+a.dataset.j);
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'next') next(); else if (b.dataset.act === 'new') newRound();
  });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    const x = st.set[st.i], j = +e.key - 1;
    if (x && st.picked === null && j >= 0 && j < x.o.length) answer(j); else if (e.key === 'Enter' && st.picked !== null) next();
  });
  $('lvls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.l; LS.set('tr-uyum-level', st.level); newRound(); });
  $('kinds').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.kind = b.dataset.k; LS.set('tr-uyum-kind', st.kind); newRound(); });
  addEventListener('hashchange', () => newRound());
  window.__gr = { item: () => st.set[st.i] };   // used by the automated tests
  newRound();
})();
