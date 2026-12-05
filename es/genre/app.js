/* el / la trainer for Spanish nouns. Every noun has a box (0–5); low boxes come back more often.
   Boxes are keyed by gender and noun, so homonyms (el capital, la capital) are separate cards. */
(function () {
  const G = window.GENUS, C = window.GRCoach, ID = 'es-genus';
  const $ = id => document.getElementById(id);
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const ART = { m: 'el', f: 'la' };
  const withArt = x => `${ART[x.g]} ${x.w}`;
  const full = x => `${withArt(x)} (${x.g === 'm' ? 'un' : 'una'} ${x.w})`;
  const K = x => x.g + ':' + x.w;
  const N = [];
  Object.entries(G).forEach(([g, lv]) => Object.entries(lv).forEach(([l, txt]) => txt.trim().split('\n').forEach(line => { const [w, pl, en] = line.split('|'); N.push({ w, pl, en, g, lv: l }); })));

  // Endings that predict the gender, checked in this order
  const RULES = [
    [/(ción|sión|xión)$/, 'f', 'Nouns in -ción and -sión are feminine.'],
    [/(dad|tad|tud)$/, 'f', w => `Nouns in -${(w.match(/(dad|tad|tud)$/) || [])[1]} are feminine.`],
    [/(umbre|ie|sis|itis)$/, 'f', w => `Nouns in -${(w.match(/(umbre|ie|sis|itis)$/) || [])[1]} are feminine (but el análisis, el énfasis).`],
    [/^(lunes|martes|miércoles|jueves|viernes|sábado|domingo|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)$/, 'm', 'Days and months are masculine.'],
    [/(aje|ambre|án|or|ón)$/, 'm', w => `Nouns in -${(w.match(/(aje|ambre|án|or|ón)$/) || [])[1]} are mostly masculine (but la flor, la labor, and -ión words like la canción).`],
    [/(ema|ama|oma)$/, 'm', 'Nouns in -ma from Greek are masculine (el problema, el tema, el idioma), but not all -ma words: la cama, la forma, la crema.'],
    [/(o)$/, 'm', 'Nouns in -o are masculine (but la mano, and short forms: la foto, la moto, la radio).'],
    [/(a)$/, 'f', 'Nouns in -a are feminine (but el día, el mapa, el sofá, el planeta, and -ma words from Greek).'],
    [/(l|r|n|s|z|j|y|é|í|ú)$/, 'm', 'Nouns ending in a consonant are more often masculine (but la sal, la miel, la piel, la ley, la luz, la nariz, la vez).'],
    [/e$/, 'm', 'Nouns in -e can be either: el coche, el puente, el diente, but la calle, la noche, la gente, la leche. Learn them with the article.']
  ];
  const ruleFor = x => { for (const [re, g, t] of RULES) if (re.test(x.w)) return { g, t: typeof t === 'function' ? t(x.w) : t, hit: g === x.g }; return null; };
  const ORDER = ['A1', 'A2', 'B1', 'B2'];

  const box = LS.get('es-genus-box', {});
  let st = { level: LS.get('es-genus-level', 'all'), set: [], i: 0, res: [], picked: null };
  const REP = () => location.hash === '#repeat';
  const pool = () => REP() ? N.filter(x => box[K(x)] === 0) : N.filter(x => st.level === 'all' || x.lv === st.level);
  function newRound() {
    let p = pool(); if (REP() && !p.length) { history.replaceState(null, '', location.pathname); p = pool(); }
    const w = p.map(x => ({ x, w: [8, 5, 3, 2, 1, 0.5][Math.min(5, box[K(x)] || 0)] * (box[K(x)] === undefined ? 1.2 : 1) }));
    const out = []; while (out.length < 20 && w.length) { const tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, i = 0; while (i < w.length - 1 && (r -= w[i].w) > 0) i++; out.push(w[i].x); w.splice(i, 1); }
    st.set = out; st.i = 0; st.res = []; st.picked = null; st.boxAt = out.map(x => box[K(x)]); render();
  }
  function answer(g) {
    const x = st.set[st.i]; if (!x || st.picked) return;
    const ok = g === x.g; st.picked = g; st.at = Date.now(); st.res[st.i] = ok;
    box[K(x)] = ok ? Math.min(5, (box[K(x)] || 0) + 1) : 0; LS.set('es-genus-box', box);
    if (C) C.record(ID, 'genus', ok, K(x));
    render();
    if (ok) setTimeout(() => { if (st.picked && st.set[st.i] === x) next(); }, 650);
  }
  function roundLine() {
    const b = st.boxAt, rep = b.filter(v => v === 0).length, nw = b.filter(v => v === undefined).length;
    return `<p class="coachline rep">This round: ${rep ? `<b>${rep} you got wrong before</b> · ` : ''}${nw} new · ${b.length - rep - nw} to practise. Nouns you get wrong come back about 8 times as often as nouns you know, until you get them right 3 times in a row.</p>`;
  }
  function next() { st.i++; st.picked = null; render(); }

  function render() {
    const n = st.set.length, done = st.res.filter(r => r !== undefined), ok = done.filter(Boolean).length;
    $('score').innerHTML = `<div><b>${ok}/${done.length}</b><span>Right</span></div><div><b>${N.filter(x => (box[K(x)] || 0) >= 3).length}</b><span>Known</span></div>`;
    $('track').innerHTML = `<div class="rail"><i style="width:${n ? Math.min(st.i, n) / n * 100 : 0}%"></i></div>`;
    $('lvls').innerHTML = ['all', ...ORDER].map(l => `<button data-l="${l}" aria-pressed="${st.level === l}">${l === 'all' ? 'All' : l}<small>${N.filter(x => l === 'all' || x.lv === l).length}</small></button>`).join('');
    const card = $('card');
    if (st.i >= n) {
      if (C) LS.set(ID.replace('-', '-done-'), C.dkey());   // round finished: nothing to continue on the home page
      const miss = st.set.filter((x, i) => !st.res[i]);
      card.innerHTML = `<p class="meta"><span>Round complete</span></p><p class="big">${ok}/${n}</p><p class="note">${N.filter(x => box[K(x)] === 0).length} nouns to repeat · ${N.filter(x => (box[K(x)] || 0) >= 3).length} known · ${N.filter(x => box[K(x)] === undefined).length} not seen yet, of ${N.length}</p>${miss.length ? `<h3 class="rh">To remember</h3><ul class="glist">${miss.map(x => `<li><b>${withArt(x)}</b> <span>${x.g === 'm' ? 'm' : 'f'} · ${x.en}</span></li>`).join('')}</ul>` : '<p>Every article right.</p>'}<div class="row" style="margin-top:16px"><button class="btn go" data-act="new">New round</button>${N.filter(x => box[K(x)] === 0).length ? `<a class="btn" href="#repeat">Repeat my mistakes (${N.filter(x => box[K(x)] === 0).length})</a>` : ''}<a class="btn" href="../">All exercises</a></div>`;
      return;
    }
    const x = st.set[st.i], r = st.res[st.i], rule = ruleFor(x), b0 = st.boxAt[st.i];
    const tag = b0 === undefined ? '<span class="gtag new">New</span>' : b0 === 0 ? '<span class="gtag rep">↻ Wrong last time</span>' : b0 >= 3 ? `<span class="gtag ok">Known · ${b0} right in a row</span>` : `<span class="gtag">Practising · ${b0} right in a row</span>`;
    const btn = g => { let c = ''; if (st.picked) { if (g === x.g) c = 'ok'; else if (g === st.picked) c = 'bad'; } return `<button class="art ${c}" data-g="${g}" ${st.picked ? 'aria-disabled="true"' : ''}>${ART[g]}</button>`; };
    card.innerHTML = `${st.i === 0 && !st.picked ? roundLine() : ''}<div class="meta"><span>${tag}</span><span>${st.i + 1} / ${n}</span></div>
<p class="gnoun" lang="es">${x.w}</p><p class="en">${x.en}</p>
<div class="arts">${btn('m')}${btn('f')}</div>
${st.picked ? `<div class="fb"><p class="verdict ${r ? 'ok' : 'bad'}">${r ? '✓' : '✗'} <b>${full(x)}</b>${x.pl !== '–' ? ` · ${x.g === 'm' ? 'los' : 'las'} ${x.pl}` : ''}</p>${!r ? `<p class="why">${rule && rule.hit ? rule.t : rule ? `No reliable rule: ${rule.t.replace(/\.$/, '')}, yet this one is ${ART[x.g]}. Learn it with its article.` : 'No ending rule for this one: learn it with its article.'}</p>` : ''}${!r ? `<div class="dock"><span>${st.i + 1} / ${n}</span><button class="btn go" id="next" data-act="next">Next</button></div>` : ''}</div>` : ''}`;
    if (!r && st.picked && matchMedia('(hover:hover)').matches) { const b = $('next'); if (b) b.focus(); }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.art'); if (a && $('card').contains(a)) return st.picked ? (Date.now() - st.at > 400 && next()) : answer(a.dataset.g);
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'next') next(); else if (b.dataset.act === 'new') newRound();
  });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    const k = { '1': 'm', '2': 'f', e: 'm', a: 'f' }[e.key.toLowerCase()];
    if (k && !st.picked) answer(k); else if (e.key === 'Enter' && st.picked) next();
  });
  $('lvls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.l; LS.set('es-genus-level', st.level); newRound(); });
  addEventListener('hashchange', () => newRound());
  window.__gr = { noun: () => st.set[st.i] };   // used by the automated tests
  newRound();
})();
