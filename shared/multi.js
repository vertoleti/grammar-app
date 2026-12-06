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

  window.buildMix = function () {
    window.EXERCISE = {
      id: PFX + 'mix', multi: true, step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Rules right', smartName: MISTAKES ? 'My mistakes from every line' : CHECKUP ? 'Check-up: topics the app knows least about' : LG.mix, lockTopic: MISTAKES || CHECKUP, doneId: MISTAKES ? PFX + 'mistakes' : CHECKUP ? PFX + 'checkup' : undefined,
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
      topics, levels: {}, opts, rules, items, label, pick: placePick, keepOrder: true, lockTopic: true, end: placeEnd
    };
  };
})();
