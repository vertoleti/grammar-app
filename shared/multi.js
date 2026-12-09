/* Builds one combined exercise from every line's data (window.ALL, filled by the page),
   for the Daily mix and the placement test. Verbs of motion is not included: its forms are
   generated on its own page. */
(function () {
  const LG = window.GR_L || { code: 'ru', levelKey: 'gr-level', placedKey: 'gr-placed', vocPrefix: 'voc-', mix: 'Daily mix', place: 'Placement test' };
  const PFX = LG.code === 'ru' ? '' : LG.code + '-';
  const ALL = window.ALL || [], CAT = window.CATALOG || [], COACH = window.GRCoach;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const items = [], opts = {}, rules = {}, topics = {};
  ALL.forEach(E => {
    const line = CAT.find(c => c.id === E.id) || { ru: E.id, en: '' };
    topics[E.id] = `${line.ru} · ${line.en}`;
    Object.entries(E.opts).forEach(([k, v]) => { opts[E.id + ':' + k] = v; });
    Object.entries(E.rules).forEach(([k, v]) => { rules[E.id + ':' + k] = v; });
    E.items.forEach(q => items.push(Object.assign({}, q, {
      ex: E.id, ot: q.t, t: E.id, lv: q.lv || E.levels[q.t], tname: E.topics[q.t], line: line.ru, lineEn: line.en || line.ru,
      rule: E.id + ':' + q.rule, o1: q.o1.map(o => ({ label: o.label, kind: E.id + ':' + o.kind })),
      gp: !!E.gapPrefix, two: !!E.twoStepOnly, s1: E.step1, s1s: E.step1Short, ko: !!E.keepOrder1
    })));
  });
  const label = q => `${q.lineEn}: ${String(q.tname).split(' · ').pop()}`;
  // grammar reviews: every rule card -> the sentences that practise it; start the schedule from your history once
  const SRS = COACH && COACH.srs, byCard = {};
  if (SRS) {
    ALL.forEach(E => SRS.seed(E.id, E.items));
    items.forEach((q, k) => { const key = SRS.keys.line(q.ex, q.ot, q.rule.slice(q.ex.length + 1)); (byCard[key] = byCard[key] || []).push(k); });
  }
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  // every grammar mistake not yet put right, from every line page and from earlier mixes
  const lsArr = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  function openMistakes() {
    const own = new Set(lsArr(PFX + 'mix-miss')), out = [];
    items.forEach((q, k) => { if (own.has(q.ru) || lsArr(q.ex + '-miss').includes(q.ru)) out.push(k); });
    return out;
  }
  window.GRMistakes = { count: () => openMistakes().length };
  const MISTAKES = location.hash === '#mistakes', CHECKUP = location.hash === '#checkup', SPEAK = location.hash === '#speak';
  // Listen & speak: 8 short sentences around your level, from topics you already know (it practises hearing and saying,
  // not new grammar): hear one and pick the form, then say the next one aloud, and so on.
  function speakPick(want, seen, level) {
    const est = COACH ? COACH.estimate(CAT) : {}, base = level && level !== 'all' ? level : (est.working || est.reached || 'A2');
    const top = Math.max(0, ORDER.indexOf(base));
    const ok = q => !q.two && ORDER.indexOf(q.lv) <= top && String(q.ru).length <= 95 && (q.ru.match(/___/g) || []).length === 1;
    const solid = q => { if (!COACH) return true; const st = COACH.state(q.ex, q.ot).st; return st !== 'weak' && st !== 'new'; };
    let pool = items.map((q, k) => k).filter(k => ok(items[k]));
    const known = pool.filter(k => solid(items[k]));
    if (known.length >= 16) pool = known;
    const byLine = {}; shuf(pool).forEach(k => (byLine[items[k].ex] = byLine[items[k].ex] || []).push(k));
    const lines = shuf(Object.keys(byLine)), out = [];
    for (let r = 0; out.length < 8 && r < 8; r++) lines.forEach(id => { const k = byLine[id][r]; if (k !== undefined && out.length < 8) out.push(k); });
    return { picks: out, note: 'Odd sentences: listen and pick the form you hear. Even ones: say the whole sentence aloud. Topics you already know, so it’s about hearing and speaking.' };
  }
  // Check-up: two questions from every topic around your level that has little or no evidence yet, then one from each weak topic
  function checkupPick(level) {
    const est = COACH.estimate(CAT), base = level && level !== 'all' ? level : (est.working || est.reached || 'A1');
    const top = Math.min(ORDER.indexOf(base) + 1, ORDER.length - 1);
    const groups = {};
    items.forEach((q, k) => { if (ORDER.indexOf(q.lv) <= top && !q.two) (groups[q.ex + ':' + q.ot] = groups[q.ex + ':' + q.ot] || []).push(k); });
    const info = Object.keys(groups).map(key => { const [id, t] = [key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)]; const r = (COACH.stats(id)[t] || {}); const ev = r.placed ? 0 : (r.r || '').length; const st = COACH.state(id, t); return { key, ev, pct: st.pct === null ? 0 : st.pct, st: st.st }; });
    const out = [];
    info.filter(x => x.ev < 4).sort((a, b) => a.ev - b.ev).forEach(x => out.push(...shuf(groups[x.key]).slice(0, 2)));
    info.filter(x => x.ev >= 4 && x.st === 'weak').sort((a, b) => a.pct - b.pct).forEach(x => out.push(shuf(groups[x.key])[0]));
    if (out.length < 12) info.filter(x => x.ev >= 4 && x.st !== 'weak').sort((a, b) => a.pct - b.pct).forEach(x => { if (out.length < 12) out.push(shuf(groups[x.key])[0]); });
    return { picks: shuf(out.slice(0, 24)) };
  }
  function mixPick(want, seen, level) {
    if (CHECKUP) return checkupPick(level);
    if (SPEAK) return speakPick(want, seen, level);
    if (MISTAKES) {
      const ids = ALL.map(E => E.id), due = new Set(ids.flatMap(id => COACH.dueReviews(id))), all = openMistakes();
      return { picks: shuf(all).sort((a, b) => (due.has(items[b].ru) ? 1 : 0) - (due.has(items[a].ru) ? 1 : 0)).slice(0, Math.max(want, 20)) };
    }
    const out = [], ids = ALL.map(E => E.id);
    // 1. every grammar review due today, one fresh sentence per rule (no daily cap)
    let nDue = 0;
    if (SRS) SRS.due('L:').forEach(key => {
      const ks = (byCard[key] || []).filter(k => !out.includes(k)); if (!ks.length) return;
      const fresh = ks.filter(k => !seen || !seen.has(items[k].ru));
      out.push(shuf(fresh.length ? fresh : ks)[0]); nDue++;
    });
    // 2. then one recommended question per line in turn, lines with most to learn first
    const open = id => { const s = COACH.stats(id); return [...new Set(items.filter(q => q.ex === id).map(q => q.ot))].filter(t => !COACH.solid(COACH.state(id, t, s).st)).length; };
    const order = ids.slice().sort((a, b) => open(b) - open(a));
    let i = 0, guard = 0;
    while (out.length < want && guard++ < want * 6) {
      const id = order[i++ % order.length];
      const sub = items.map((q, k) => k).filter(k => items[k].ex === id && !out.includes(k));
      const r = COACH.smartPick(id, sub.map(k => Object.assign({}, items[k], { t: items[k].ot })), 1, seen, level);
      if (r.picks.length) out.push(sub[r.picks[0]]);
    }
    const extra = out.length - nDue;
    return { picks: shuf(out), note: nDue ? `↻ ${nDue} grammar review${nDue > 1 ? 's are' : ' is'} due today, one sentence per rule${extra > 0 ? `, plus ${extra} new or weak question${extra > 1 ? 's' : ''}` : ''}. Rules you answer quickly and correctly come back later and later.` : '' };
  }
  function flashcardsDue() {
    let n = 0; try { const s = JSON.parse(localStorage.getItem(LG.vocPrefix + 'srs') || '{}'), end = new Date(); end.setHours(23, 59, 59, 999); Object.values(s).forEach(v => { if (v.due <= end.getTime()) n++; }); } catch (e) {}
    return n;
  }

  if (SPEAK) {
    const fix = () => { document.title = 'Listen & speak'; const h = document.querySelector('.brand h1'); if (h) h.textContent = 'Listen & speak'; const sb = document.querySelector('.brand .sub'); if (sb) sb.firstChild && (sb.firstChild.textContent = 'hear 4 sentences, say 4 · about 5 minutes'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
  }
  window.buildMix = function () {
    window.EXERCISE = {
      id: PFX + 'mix', multi: true, step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Rules right', smartName: SPEAK ? 'Listen & speak' : MISTAKES ? 'My mistakes from every line' : CHECKUP ? 'Check-up: topics the app knows least about' : LG.mix, lockTopic: MISTAKES || CHECKUP || SPEAK, doneId: SPEAK ? PFX + 'speak' : MISTAKES ? PFX + 'mistakes' : CHECKUP ? PFX + 'checkup' : undefined,
      modeFor: SPEAK ? (i => i % 2 ? 'say' : ('speechSynthesis' in window ? 'listen' : 'pick')) : undefined, keepOrder: SPEAK || undefined,
      topics, levels: {}, opts, rules, items, label, pick: mixPick,
      after() {
        const n = flashcardsDue(), out = [];
        if (n) out.push(`<p class="coachline">You also have ${n} flashcard${n > 1 ? 's' : ''} due today. <a href="../vocabulary/">Review them →</a></p>`);
        if (SRS) {
          const left = SRS.due('L:').length; if (left) out.push(`<p class="coachline">${left} more grammar review${left > 1 ? 's' : ''} due today. <a href="#" onclick="location.reload();return false">Next round →</a></p>`);
          CAT.filter(x => /(^|-)chal$/.test(x.id) || x.practice === 'sentences').forEach(x => { const ch = /(^|-)chal$/.test(x.id), d = SRS.due((ch ? 'C:' : 'S:') + x.id + ':').length; if (d) out.push(`<p class="coachline">${d} ${ch ? 'harder task' : 'sentence'}${d > 1 ? 's' : ''} to review today. <a href="../${x.href}#due">Review them →</a></p>`); });
        }
        return out.join('');
      }
    };
  };

  // ---------- placement test: adaptive ----------
  // Each question is chosen after the last answer (computerised adaptive testing). Ability θ is estimated after every answer
  // (expected a posteriori over a grid, with a prior from how you describe yourself); the next question is the unused topic
  // whose level is closest to θ, so it gets harder after right answers and easier after wrong ones. Every third question is
  // heard instead of read (listening). The test stops once the estimate is precise (SE < 0.42, at least 12 questions) or
  // after 26. A short adaptive word part follows (meanings from the flashcard decks), then the result: an overall level with
  // a likely range, grammar, words and listening separately, what each level showed, and the topics to look at first.
  const B = { A1: -2, A2: -1, B1: 0, B2: 1, C1: 2, C2: 3 };
  const GRID = []; for (let t = -4; t <= 4.001; t += 0.05) GRID.push(+t.toFixed(2));
  const sig = x => 1 / (1 + Math.exp(-x));
  const pOK = (th, b, c) => c + (1 - c) * sig(1.7 * (th - b));
  function eap(mu, sd, obs) {   // obs: [{ b, c, ok }]
    let w = GRID.map(t => Math.exp(-0.5 * ((t - mu) / sd) ** 2));
    obs.forEach(o => { w = w.map((x, i) => { const p = pOK(GRID[i], o.b, o.c); return x * (o.ok ? p : 1 - p); }); });
    const z = w.reduce((a, x) => a + x, 0) || 1, m = w.reduce((a, x, i) => a + x * GRID[i], 0) / z;
    return { th: m, se: Math.sqrt(w.reduce((a, x, i) => a + x * (GRID[i] - m) ** 2, 0) / z) };
  }
  const lvAt = th => ORDER[Math.max(0, Math.min(5, Math.floor(th + 0.3 + 2)))];        // the level whose questions you get about 7 in 10 right
  const solidAt = th => { let r = null; ORDER.forEach(l => { if (B[l] <= th - 0.65) r = l; }); return r; };   // 8 in 10 or better
  const PT = { mu: -0.5, sd: 1.6, obs: [], used: new Set(), lines: {}, est: null, self: null, words: null };
  const SELF = [['new', 'I’m just starting', -2.2, 1.0], ['some', 'I know the basics', -1.1, 1.1], ['mid', 'I can get by in everyday situations', 0, 1.1], ['adv', 'I’m fairly fluent', 1.3, 1.2], ['?', 'Not sure', null, 1.6]];
  const MIN = 12, MAX = 26, MAX_SE = 0.42;
  const pool = () => items.map((q, k) => k).filter(k => !items[k].two && (items[k].ru.match(/___/g) || []).length === 1 && B[items[k].lv] !== undefined);
  function pickNear(th) {
    const P = pool(), seenT = PT.used;
    const fresh = P.filter(k => !seenT.has(items[k].ex + ':' + items[k].ot));
    const cand = (fresh.length ? fresh : P).map(k => ({ k, d: Math.abs(B[items[k].lv] - th) + (PT.lines[items[k].ex] || 0) * 0.35 + Math.random() * 0.25 }));
    cand.sort((x, y) => x.d - y.d);
    return cand.length ? cand[0].k : null;
  }
  const adaptive = {
    first() { PT.obs = []; PT.used = new Set(); PT.lines = {}; PT.est = { th: PT.mu, se: PT.sd }; const k = pickNear(PT.mu); if (k != null) mark(k); return k; },
    next(hist) {
      const h = hist[hist.length - 1], q = h.q, ok = !!(h.r && h.r.a && h.r.f), n = Math.max(2, h.n || 4);
      PT.obs.push({ b: B[q.lv], c: 1 / n, ok, lv: q.lv, listen: h.mode === 'listen', ex: q.ex, ot: q.ot, line: q.lineEn, topic: String(q.tname || '').split(' · ').pop() });
      PT.est = eap(PT.mu, PT.sd, PT.obs);
      const N = PT.obs.length;
      if (N >= MAX || (N >= MIN && PT.est.se < MAX_SE)) return null;
      if (N >= 10 && PT.est.se < 0.6 && (PT.est.th < -2.4 || PT.est.th > 2.8)) return null;   // clearly below A1 questions or above C1: nothing more to learn here
      // the next question goes a little beyond the estimate after a right answer, a little below after a wrong one, so the test moves
      const k = pickNear(PT.est.th + (ok ? 0.15 : -0.15)); if (k != null) mark(k); return k;
    },
    progress() {
      const N = PT.obs.length, se = PT.est ? PT.est.se : PT.sd;
      const pct = Math.max(N / MAX, Math.min(1, (PT.sd - se) / (PT.sd - MAX_SE)) * Math.min(1, N / MIN));
      return { pct: Math.min(0.97, pct), label: `Question ${N + 1} · grammar and listening` };
    }
  };
  window.__pt = () => ({ n: PT.obs.length, th: PT.est && PT.est.th, se: PT.est && PT.est.se, levels: PT.obs.map(o => o.lv), listen: PT.obs.filter(o => o.listen).length });   // for the tests
  function mark(k) { const q = items[k]; PT.used.add(q.ex + ':' + q.ot); PT.lines[q.ex] = (PT.lines[q.ex] || 0) + 1; }
  function placeIntro() {
    return `<p class="meta"><span>${LG.place}</span></p><h2 class="pt-h">Find your level</h2>
<p class="pt-p">The test adapts to you: a right answer brings a harder question, a wrong one an easier one, so it finds your level in about 15–25 questions (3–5 minutes). Some sentences are only heard. A short part on words comes at the end.</p>
<p class="pt-p"><b>How would you describe your ${(window.GR_L && GR_L.en) || ''} now?</b> It only decides where the test starts.</p>
<div class="pt-self">${SELF.map(([k, t]) => `<button type="button" class="btn${k === 'mid' ? '' : ''}" data-act="begin" data-k="${k}">${t}</button>`).join('')}</div>
<p class="note">Don’t guess: an answer you don’t know is better left wrong, so the result stays honest.</p>`;
  }
  function placeBegin(k) {
    const x = SELF.find(s => s[0] === k) || SELF[4]; PT.self = k;
    let mu = x[2];
    if (mu === null) { const est = COACH ? COACH.estimate(CAT) : {}; const l = est.working || est.reached; mu = l && est.answers >= 40 ? B[l] : -0.5; }
    PT.mu = mu; PT.sd = x[3];
  }
  // ---------- words: 10 adaptive questions (what does this word mean?) ----------
  function wordsPart(card) {
    const box = card.querySelector('#ptwords'); if (!box) return;
    if (!window.GRLookup) { finishPlacement(card); return; }
    box.innerHTML = '<p class="note">Loading words…</p>';
    GRLookup.load(LG.code).then(cards => {
      const C2 = cards.filter(c => !c.mine && c.meaning && B[c.level] !== undefined && String(c.term).length < 40);
      if (C2.length < 40) { finishPlacement(card); return; }
      const W = { mu: PT.est.th, sd: 1.1, obs: [], used: new Set(), est: { th: PT.est.th, se: 1.1 } };
      PT.words = W;
      const meanOf = c => String(c.meaning).split(/[;,(]/)[0].trim();
      const ask = () => {
        const N = W.obs.length;
        if (N >= 12 || (N >= 8 && W.est.se < 0.5)) { finishPlacement(card); return; }
        const target = W.est.th + (N && W.obs[N - 1].ok ? 0.15 : -0.15);
        const cand = C2.filter(c => !W.used.has(c.id)).map(c => ({ c, d: Math.abs(B[c.level] - target) + Math.random() * 0.4 })).sort((x, y) => x.d - y.d);
        const c = cand[0].c; W.used.add(c.id);
        const right = meanOf(c), others = shuf(C2.filter(x => x.level === c.level && x.id !== c.id && meanOf(x).toLowerCase() !== right.toLowerCase())).map(meanOf).filter((m, i, a) => a.indexOf(m) === i).slice(0, 3);
        const opts = shuf([right, ...others]); window.__ptw = { right: opts.indexOf(right), level: c.level };   // read by the automated tests
        box.innerHTML = `<div class="pt-wq"><p class="meta"><span>Words · ${N + 1}</span><span>${c.level}</span></p><p class="ru pt-term" lang="${LG.code}">${String(c.term).replace(/[<>&]/g, "")}</p><p class="en">What does it mean?</p>
<div class="opts long">${opts.map((o, i) => `<button class="opt" type="button" data-pw="${i}"><kbd>${i + 1}</kbd>${o.replace(/[<>&]/g, '')}</button>`).join('')}<button class="opt pt-idk" type="button" data-pw="-1">I don’t know</button></div></div>`;
        box.onclick = e => {
          const bt = e.target.closest('[data-pw]'); if (!bt) return; box.onclick = null;
          const i = +bt.dataset.pw, ok = i >= 0 && opts[i] === right;
          bt.classList.add(ok ? 'ok' : 'bad'); if (!ok) { const r = [...box.querySelectorAll('[data-pw]')].find(x => opts[+x.dataset.pw] === right); if (r) r.classList.add('ok'); }
          W.obs.push({ b: B[c.level], c: 1 / opts.length, ok, lv: c.level }); W.est = eap(W.mu, W.sd, W.obs);
          setTimeout(ask, ok ? 450 : 1100);
        };
      };
      ask();
    }).catch(() => finishPlacement(card));
  }
  function placeEnd() {
    setTimeout(() => wordsPart(document.getElementById('card')), 0);
    return `<p class="meta"><span>${LG.place} · part 2</span></p><h2 class="pt-h">Words</h2><p class="pt-p">Grammar and listening are done. Now about 10 words: pick what each one means, or tap “I don’t know”.</p><div id="ptwords"></div>`;
  }
  function band(th, se) { const a = lvAt(th - se), b = lvAt(th + se); return a === b ? a : `${a}–${b}`; }
  function finishPlacement(card) {
    const G = PT.est || { th: -2, se: 1 }, W = PT.words && PT.words.obs.length ? PT.words.est : null;
    const L = PT.obs.filter(o => o.listen);
    // overall: grammar and words together, weighted by how precise each is
    const wg = 1 / (G.se * G.se), ww = W ? 1 / (W.se * W.se) : 0, th = (G.th * wg + (W ? W.th * ww : 0)) / (wg + ww), se = 1 / Math.sqrt(wg + ww);
    const lvl = lvAt(th), placed = solidAt(G.th), start = placed ? ORDER[Math.min(ORDER.indexOf(placed) + 1, 5)] : 'A1';
    const vStart = W ? (solidAt(W.th) ? ORDER[Math.min(ORDER.indexOf(solidAt(W.th)) + 1, 5)] : 'A1') : start;
    // listening: right answers on heard sentences compared with what your grammar estimate predicts for them
    let lis = '';
    if (L.length >= 2) {
      const exp = L.reduce((a, o) => a + pOK(G.th, o.b, o.c), 0), got = L.filter(o => o.ok).length, d = (got - exp) / L.length;
      lis = d < -0.2 ? 'behind your reading: you understood fewer heard sentences than your grammar level predicts' : d > 0.15 ? 'a strength: you understood heard sentences better than predicted' : 'in line with your grammar';
      lis = `<li><span>Listening</span><span><b>${got} of ${L.length}</b> heard sentences right · ${lis}</span></li>`;
    }
    const per = {}; PT.obs.forEach(o => { const p = per[o.lv] = per[o.lv] || { n: 0, ok: 0 }; p.n++; if (o.ok) p.ok++; });
    const rows = ORDER.filter(l => per[l]).map(l => { const p = per[l], pass = p.ok / p.n >= 0.75; return `<li><span>${l}</span><span class="mstate" data-st="${pass ? 'mastered' : p.ok ? 'weak' : 'new'}"><b>${p.ok} of ${p.n}</b> · ${pass ? 'solid' : p.ok ? 'partly' : 'not yet'}</span></li>`; }).join('');
    const weak = PT.obs.filter(o => !o.ok && ORDER.indexOf(o.lv) <= ORDER.indexOf(start)).map(o => `${o.line}: ${o.topic}`).filter((x, i, a) => a.indexOf(x) === i).slice(0, 5);
    window.__placed = { placed, next: start, vocab: vStart, theta: +th.toFixed(2), se: +se.toFixed(2), grammar: lvAt(G.th), words: W ? lvAt(W.th) : null, at: Date.now() };
    const sure = se < 0.4 ? 'fairly sure' : se < 0.6 ? 'a good first estimate' : 'a rough estimate: retake it in a few weeks';
    card.innerHTML = `<p class="meta"><span>${LG.place} · result</span></p>
<p class="big">${lvl}</p><p class="pt-p">Most likely <b>${band(th, se)}</b> (${sure}).</p>
<ul class="mlist pt-skills"><li><span>Grammar</span><span><b>${lvAt(G.th)}</b> · ${PT.obs.length} questions</span></li>${W ? `<li><span>Words</span><span><b>${lvAt(W.th)}</b> · ${PT.words.obs.filter(o => o.ok).length} of ${PT.words.obs.length} known</span></li>` : ''}${lis}</ul>
<h3 class="rh">What each level showed</h3><ul class="mlist">${rows}</ul>
${weak.length ? `<h3 class="rh">Worth a look first</h3><ul class="pt-weak">${weak.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}
<p class="pt-p">${placed ? `Grammar up to <b>${placed}</b> is solid, so the course starts at <b>${start}</b> and treats the topics up to ${placed} as known.` : 'The course starts at A1, so the basics are firm before you move on.'}${W && vStart !== start ? ` New flashcards will come from <b>${vStart}</b>, where your words are.` : ''}</p>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px"><button class="btn go" id="accept" onclick="window.acceptPlacement()">Start at ${start}</button><a class="btn" href="../">Back home without changes</a></div>`;
    try { const h = JSON.parse(localStorage.getItem(PFX + 'placement-log') || '[]'); h.push(window.__placed); localStorage.setItem(PFX + 'placement-log', JSON.stringify(h.slice(-10))); } catch (e) {}
    window.scrollTo({ top: 0 });
  }
  window.acceptPlacement = function () {
    const p = window.__placed || { placed: null, next: 'A1' };
    try {
      localStorage.setItem(LG.levelKey, JSON.stringify(p.next));
      const v = JSON.parse(localStorage.getItem(LG.vocPrefix + 'settings') || '{}'); v.levels = [p.vocab || p.next]; localStorage.setItem(LG.vocPrefix + 'settings', JSON.stringify(v));
      if (p.placed) {
        const upTo = ORDER.indexOf(p.placed);
        CAT.filter(L => L.topics).forEach(L => {
          const key = L.id + '-stats', s = JSON.parse(localStorage.getItem(key) || '{}'); let ch = false;
          L.topics.forEach(t => { if (ORDER.indexOf(t.lv) <= upTo && !(s[t.k] && s[t.k].n)) { s[t.k] = { n: 7, ok: 6, r: '1111110', t: Date.now(), placed: true }; ch = true; } });
          if (ch) localStorage.setItem(key, JSON.stringify(s));
        });
      }
      localStorage.setItem(LG.placedKey, JSON.stringify({ at: Date.now(), level: p.placed || '', start: p.next, theta: p.theta, se: p.se }));
    } catch (e) {}
    location.href = '../';
  };
  // ---------- unit checkpoint (course languages): questions from every drill topic of the unit; 75 % earns the badge ----------
  function cpUnit() { const K = window.GRCourse, id = location.hash.slice(1); return K && K.UNITS.find(u => u.id === id); }
  function cpPick() {
    const u = cpUnit(); if (!u) return { picks: [] };
    const tps = window.GRCourse.checkTopics(u), per = Math.max(2, Math.min(4, Math.ceil(12 / tps.length))), out = [];
    tps.forEach(t => { out.push(...shuf(items.map((q, k) => k).filter(k => items[k].ex === t.line && items[k].ot === t.topic)).slice(0, per)); });
    return { picks: shuf(out).slice(0, 16) };
  }
  function cpEnd(qs, res) {
    const K = window.GRCourse, u = cpUnit(); if (!u) return '';
    const ok = qs.filter((q, i) => res[i] && res[i].a && res[i].f).length, pct = Math.round(ok / Math.max(1, qs.length) * 100), pass = pct >= 75;
    const first = pass && K.award(u.id, pct);
    const per = {}; qs.forEach((q, i) => { const k = q.ex + ':' + q.ot; (per[k] = per[k] || { name: String(q.tname).split(' · ').pop(), n: 0, ok: 0 }); per[k].n++; if (res[i] && res[i].a && res[i].f) per[k].ok++; });
    const lessonOf = k => u.lessons.find(id => K.LESSONS[id].d.some(d => d.split('/')[0] === k));
    const rows = Object.entries(per).map(([k, p]) => `<li><span>${p.name}${p.ok < p.n && lessonOf(k) ? `<a class="cplink" href="../course/#${lessonOf(k)}">Practise this lesson →</a>` : ''}</span><span class="mstate" data-st="${p.ok === p.n ? 'mastered' : p.ok ? 'weak' : 'new'}"><b>${p.ok} of ${p.n}</b></span></li>`).join('');
    const i = K.UNITS.indexOf(u), next = K.UNITS[i + 1];
    try { dispatchEvent(new Event('gr-task-done')); } catch (e) {}
    return `<div class="cpres ${pass ? 'pass' : 'fail'}"><span class="cpi" aria-hidden="true">${pass ? u.badge.icon : '★'}</span><div><p class="cpe">${pass ? 'Passed' : 'Not passed yet'}</p><b>${pass ? `${first ? 'New badge: ' : ''}${u.badge.name}` : `${pct}%: you need 75%`}</b><small>${pass ? `${pct}% · ${ok} of ${qs.length} right${first ? '' : ' · passed again'}` : `${ok} of ${qs.length} right. Practise the topics marked below, then try again.`}</small></div></div>
<h3 class="rh">By topic</h3><ul class="mlist">${rows}</ul>
<div class="cpbtns">${pass && next ? `<a class="btn go" href="../course/#${next.id}">Next: Unit ${i + 2} · ${next.title} →</a>` : pass ? '' : `<a class="btn go" href="#${u.id}" onclick="location.reload()">Try again</a>`}<a class="btn" href="../course/#${u.id}">Back to Unit ${i + 1}</a></div>`;
  }
  window.buildCheckpoint = function () {
    const u = cpUnit();
    if (u) {   // the header names the unit and its badge
      const i = window.GRCourse.UNITS.indexOf(u);
      const head = () => { const h = document.querySelector('.head h1'), sb = document.querySelector('.head .sub'), m = document.querySelector('.head .brand .m');
        if (h) h.textContent = `Unit ${i + 1} checkpoint`; if (sb) sb.textContent = u.title; document.body.classList.add('in-lesson'); if (m) m.textContent = u.badge.icon; document.title = `Checkpoint: ${u.title}`; };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', head); else head();
    }
    window.EXERCISE = {
      id: PFX + 'checkpoint', multi: true, step1: 'Which rule?', step1Short: 'Rule', smartName: u ? `Checkpoint: ${u.title}` : 'Checkpoint',
      topics, levels: {}, opts, rules, items, label, pick: cpPick, keepOrder: true, lockTopic: true, end: cpEnd, doneId: u ? PFX + 'cp-' + u.id : undefined
    };
  };
  window.buildPlacement = function () {
    window.EXERCISE = {
      id: PFX + 'placement', multi: true, step1: 'Which rule?', step1Short: 'Rule', smartName: LG.place,
      topics, levels: {}, opts, rules, items, label, pick: () => ({ picks: [] }), keepOrder: true, lockTopic: true, end: placeEnd,
      adaptive, intro: placeIntro, begin: placeBegin, modeFor: i => i % 3 === 2 && 'speechSynthesis' in window ? 'listen' : 'pick'
    };
  };
})();
