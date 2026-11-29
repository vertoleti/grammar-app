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
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  // every grammar mistake not yet put right, from every line page and from earlier mixes
  const lsArr = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  function openMistakes() {
    const own = new Set(lsArr(PFX + 'mix-miss')), out = [];
    items.forEach((q, k) => { if (own.has(q.ru) || lsArr(q.ex + '-miss').includes(q.ru)) out.push(k); });
    return out;
  }
  window.GRMistakes = { count: () => openMistakes().length };
  const MISTAKES = location.hash === '#mistakes', CHECKUP = location.hash === '#checkup';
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
    if (MISTAKES) {
      const ids = ALL.map(E => E.id), due = new Set(ids.flatMap(id => COACH.dueReviews(id))), all = openMistakes();
      return { picks: shuf(all).sort((a, b) => (due.has(items[b].ru) ? 1 : 0) - (due.has(items[a].ru) ? 1 : 0)).slice(0, Math.max(want, 20)) };
    }
    const out = [], ids = ALL.map(E => E.id);
    // 1. grammar mistakes that are due come first (up to a third of the round)
    const due = [];
    ids.forEach(id => { const d = new Set(COACH.dueReviews(id)); items.forEach((q, k) => { if (q.ex === id && d.has(q.ru)) due.push(k); }); });
    out.push(...shuf(due).slice(0, Math.ceil(want / 3)));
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
    return { picks: shuf(out) };
  }
  function flashcardsDue() {
    let n = 0; try { const s = JSON.parse(localStorage.getItem(LG.vocPrefix + 'srs') || '{}'), end = new Date(); end.setHours(23, 59, 59, 999); Object.values(s).forEach(v => { if (v.due <= end.getTime()) n++; }); } catch (e) {}
    return n;
  }

  window.buildMix = function () {
    window.EXERCISE = {
      id: PFX + 'mix', multi: true, step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Rules right', smartName: MISTAKES ? 'My mistakes from every line' : CHECKUP ? 'Check-up: topics the app knows least about' : LG.mix, lockTopic: MISTAKES || CHECKUP,
      topics, levels: {}, opts, rules, items, label, pick: mixPick,
      after() { const n = flashcardsDue(); return n ? `<p class="coachline">You also have ${n} flashcard${n > 1 ? 's' : ''} due today. <a href="../vocabulary/">Review them →</a></p>` : ''; }
    };
  };

  // ---------- placement test ----------
  const PER = 4, LEVELS = ['A1', 'A2', 'B1', 'B2'];
  function placePick() {
    const out = [];
    LEVELS.forEach(l => {
      const pool = shuf(items.map((q, k) => k).filter(k => items[k].lv === l && !items[k].two));
      const seenT = new Set(), got = [];
      pool.forEach(k => { const key = items[k].ex + items[k].ot; if (got.length < PER && !seenT.has(key)) { seenT.add(key); got.push(k); } });
      pool.forEach(k => { if (got.length < PER && !got.includes(k)) got.push(k); });
      out.push(...got);
    });
    return { picks: out };
  }
  function placeEnd(qs, res) {
    const per = {};
    qs.forEach((q, i) => { (per[q.lv] = per[q.lv] || { n: 0, ok: 0 }); per[q.lv].n++; if (res[i] && res[i].a && res[i].f) per[q.lv].ok++; });
    let placed = null;
    for (const l of LEVELS) { const p = per[l]; if (p && p.ok / p.n >= 0.75) placed = l; else break; }
    const next = placed ? ORDER[Math.min(ORDER.indexOf(placed) + 1, ORDER.length - 1)] : 'A1';
    window.__placed = { placed, next };
    const rows = LEVELS.map(l => { const p = per[l] || { n: 0, ok: 0 }; const pass = p.n && p.ok / p.n >= 0.75; return `<li><span>${l}</span><span class="mstate" data-st="${pass ? 'mastered' : p.ok ? 'weak' : 'new'}"><b>${p.ok} of ${p.n}</b> · ${pass ? 'solid' : 'not yet'}</span></li>`; }).join('');
    return `<p class="meta"><span>${LG.place}</span></p>
<p class="big">${placed || 'A1'}</p>
<p>${placed ? `Your grammar is solid up to <b>${placed}</b>. The app will start you on <b>${next}</b> and treat the topics up to ${placed} as known, so you don’t repeat what you already know.` : 'Start at A1: the basics need a little work first. The coach will move you up as soon as they are solid.'}</p>
<ul class="mlist">${rows}</ul>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px"><button class="btn go" id="accept" onclick="window.acceptPlacement()">Start at ${next}</button><a class="btn" href="../">Back home without changes</a></div>`;
  }
  window.acceptPlacement = function () {
    const p = window.__placed || { placed: null, next: 'A1' };
    try {
      localStorage.setItem(LG.levelKey, JSON.stringify(p.next));
      const v = JSON.parse(localStorage.getItem(LG.vocPrefix + 'settings') || '{}'); v.levels = [p.next]; localStorage.setItem(LG.vocPrefix + 'settings', JSON.stringify(v));
      if (p.placed) {
        const upTo = ORDER.indexOf(p.placed);
        CAT.filter(L => L.topics).forEach(L => {
          const key = L.id + '-stats', s = JSON.parse(localStorage.getItem(key) || '{}'); let ch = false;
          L.topics.forEach(t => { if (ORDER.indexOf(t.lv) <= upTo && !(s[t.k] && s[t.k].n)) { s[t.k] = { n: 7, ok: 6, r: '1111110', t: Date.now(), placed: true }; ch = true; } });
          if (ch) localStorage.setItem(key, JSON.stringify(s));
        });
      }
      localStorage.setItem(LG.placedKey, JSON.stringify({ at: Date.now(), level: p.placed || '' }));
    } catch (e) {}
    location.href = '../';
  };
  window.buildPlacement = function () {
    window.EXERCISE = {
      id: PFX + 'placement', multi: true, step1: 'Which rule?', step1Short: 'Rule', smartName: LG.place,
      topics, levels: {}, opts, rules, items, label, pick: placePick, keepOrder: true, lockTopic: true, end: placeEnd
    };
  };
})();
