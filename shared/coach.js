/* The coach: remembers how you do on every topic, decides when a topic is mastered,
   builds "Recommended" rounds that skip what you already know and bring in the next level,
   and tells you what to do next. Stats live in localStorage as "<exercise>-stats". */
(function () {
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const KEEP = 12;            // remember the last 12 answers per topic
  const MASTER = 0.85, GOOD = 0.65, MIN_MASTER = 8;
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  function stats(id) { return get(id + '-stats', {}); }
  const DAY = 86400000, REV = [1, 3, 7, 21];
  const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // daily activity log: answers, correct answers, flashcards
  function logDay(field, n, ok) {
    const L = get('gr-log', {}), k = dkey(), d = L[k] || { a: 0, ok: 0, c: 0 };
    d[field] = (d[field] || 0) + n; if (ok) d.ok = (d.ok || 0) + 1;
    L[k] = d;
    const keys = Object.keys(L).sort(); while (keys.length > 500) delete L[keys.shift()];
    set('gr-log', L);
  }
  function logCard() { logDay('c', 1, false); }
  function profile() { return Object.assign({ name: '', target: '', by: '', goal: 20 }, get('gr-profile', {})); }
  function dayDone(d) { return d ? (d.a || 0) + (d.c || 0) : 0; }
  function today() { const g = profile().goal || 20, d = get('gr-log', {})[dkey()]; return { done: dayDone(d), goal: g, met: dayDone(d) >= g }; }
  // streak: consecutive days that met the goal, counting today only once it is met
  function streak() {
    const L = get('gr-log', {}), g = profile().goal || 20;
    let n = 0, best = 0, run = 0;
    const d = new Date(); if (dayDone(L[dkey(d)]) < g) d.setDate(d.getDate() - 1);
    for (;;) { if (dayDone(L[dkey(d)]) >= g) { n++; d.setDate(d.getDate() - 1); } else break; }
    Object.keys(L).sort().forEach((k, i, arr) => {
      if (dayDone(L[k]) >= g) { const prev = i ? new Date(arr[i - 1]) : null; run = prev && (new Date(k) - prev) <= DAY * 1.5 && dayDone(L[arr[i - 1]]) >= g ? run + 1 : 1; best = Math.max(best, run); }
    });
    return { now: n, best: Math.max(best, n) };
  }
  // grammar mistakes come back after 1, 3, 7 and 21 days
  function review(id, ru, ok) {
    if (!ru) return;
    const R = get(id + '-rev', {}), now = Date.now(), r = R[ru];
    if (!ok) R[ru] = { due: now + DAY, s: 0 };
    else if (r && r.due <= now + DAY / 2) { r.s++; if (r.s >= REV.length) delete R[ru]; else r.due = now + REV[r.s] * DAY; }
    set(id + '-rev', R);
  }
  function dueReviews(id) { const R = get(id + '-rev', {}), now = Date.now(); return Object.keys(R).filter(k => R[k].due <= now); }
  // Every wrong answer, with what was needed and what was chosen, for the "Where you need help" analysis.
  // e: { l: line id, t: topic, s: 'rule' | 'form' | 'prep' | code, w: what was needed, g: what you chose, ru: the sentence }
  function logErr(e) {
    const key = ((window.GR_L && window.GR_L.P) || 'gr-') + 'errlog', L = get(key, []);
    L.push(Object.assign({ d: Date.now() }, e, { ru: String(e.ru || '').slice(0, 90) }));
    while (L.length > 1500) L.shift();
    set(key, L);
  }
  function errors() { return get(((window.GR_L && window.GR_L.P) || 'gr-') + 'errlog', []); }
  function record(id, topic, ok, ru) {
    logDay('a', 1, ok); review(id, ru, ok);
    const s = stats(id), t = s[topic] || { n: 0, ok: 0, r: '' };
    t.n++; if (ok) t.ok++;
    t.r = (t.r + (ok ? '1' : '0')).slice(-KEEP);
    t.t = Date.now();
    s[topic] = t; set(id + '-stats', s);
  }
  // state of one topic: new, started (too few answers), weak, good, mastered
  function state(id, topic, s) {
    const t = (s || stats(id))[topic];
    if (!t || !t.n) return { n: 0, pct: null, st: 'new' };
    const r = t.r || '', acc = r.length ? [...r].filter(c => c === '1').length / r.length : 0;
    const pct = Math.round(acc * 100);
    let st = r.length < 4 ? 'started' : acc >= MASTER && r.length >= MIN_MASTER ? 'mastered' : acc >= GOOD ? 'good' : 'weak';
    return { n: t.n, pct, st, last: t.t };
  }
  const solid = st => st === 'good' || st === 'mastered';
  const LABEL = { new: 'not started', started: 'just started', weak: 'needs work', good: 'good', mastered: 'mastered' };

  // topics present in a list of items, with their level (the most common level of their items)
  function topicsOf(items) {
    const m = {};
    items.forEach(q => { (m[q.t] = m[q.t] || {}); m[q.t][q.lv] = (m[q.t][q.lv] || 0) + 1; });
    return Object.entries(m).map(([t, lv]) => ({ t, lv: Object.entries(lv).sort((a, b) => b[1] - a[1])[0][0] }));
  }
  // which levels a recommended round may use: the chosen level, plus the next one once it is solid
  function frontier(id, items, level) {
    const s = stats(id), tops = topicsOf(items);
    const lvls = ORDER.filter(l => tops.some(x => x.lv === l));
    const solidAt = l => tops.filter(x => x.lv === l).every(x => solid(state(id, x.t, s).st));
    let base = level !== 'all' && lvls.includes(level) ? level : (lvls.find(l => !solidAt(l)) || lvls[lvls.length - 1]);
    const allowed = level === 'all' ? lvls.filter(l => ORDER.indexOf(l) <= ORDER.indexOf(base)) : [base];
    let up = null;
    if (solidAt(base)) { up = lvls.find(l => ORDER.indexOf(l) > ORDER.indexOf(base)) || null; if (up) allowed.push(up); }
    return { base, allowed, up };
  }
  // pick `want` item indices for a recommended round
  function smartPick(id, items, want, seen, level) {
    const s = stats(id), fr = frontier(id, items, level), due = new Set(dueReviews(id));
    const W = { weak: 4, started: 3, new: 2.5, good: 1.2, mastered: 0.15 };
    const pool = [];
    items.forEach((q, k) => {
      if (due.has(q.ru)) { pool.push({ k, w: 8 }); return; }   // a mistake that is due comes back first
      if (!fr.allowed.includes(q.lv)) return;
      const st = state(id, q.t, s).st;
      let w = W[st];
      if (fr.up && q.lv === fr.up) w *= 1.6;         // push towards the next level
      if (seen && seen.has(q.ru)) w *= 0.35;           // prefer sentences not seen yet
      pool.push({ k, w });
    });
    const out = [];
    while (out.length < want && pool.length) {
      const total = pool.reduce((a, b) => a + b.w, 0);
      let r = Math.random() * total, i = 0;
      while (i < pool.length - 1 && (r -= pool[i].w) > 0) i++;
      out.push(pool[i].k); pool.splice(i, 1);
    }
    return { picks: out, frontier: fr };
  }
  // what to do next inside one exercise
  function nextStep(id, items, names, level) {
    const s = stats(id), tops = topicsOf(items).map(x => Object.assign(x, state(id, x.t, s)));
    const weak = tops.filter(x => x.st === 'weak').sort((a, b) => a.pct - b.pct)[0];
    const fr = frontier(id, items, level);
    const fresh = tops.filter(x => x.st === 'new' && fr.allowed.includes(x.lv)).sort((a, b) => ORDER.indexOf(a.lv) - ORDER.indexOf(b.lv))[0];
    if (weak) return { kind: 'weak', topic: weak.t, text: `${names[weak.t]} needs work (${weak.pct}% right lately).` };
    if (fr.up && fresh && fresh.lv === fr.up) return { kind: 'up', topic: fresh.t, level: fr.up, text: `${fr.base} is solid here. Move on to ${fr.up}: ${names[fresh.t]}.` };
    if (fresh) return { kind: 'new', topic: fresh.t, text: `Next new topic: ${names[fresh.t]} (${fresh.lv}).` };
    if (fr.up) return { kind: 'up', level: fr.up, text: `${fr.base} is solid here. Move on to ${fr.up}.` };
    const notMastered = tops.filter(x => x.st !== 'mastered').sort((a, b) => (a.pct ?? 0) - (b.pct ?? 0))[0];
    if (notMastered) return { kind: 'polish', topic: notMastered.t, text: `Polish ${names[notMastered.t]} to master it.` };
    return { kind: 'done', text: 'Everything in this exercise is mastered. Try a harder line on the home page.' };
  }
  // estimate a CEFR level from a catalog of lines -> topics with levels
  function estimate(catalog) {
    const per = {};
    let answers = 0;
    catalog.filter(x => x.topics).forEach(line => {
      const s = stats(line.id);
      line.topics.forEach(tp => {
        const st = state(line.id, tp.k, s);
        answers += st.n;
        (per[tp.lv] = per[tp.lv] || { total: 0, solid: 0, mastered: 0, started: 0 });
        per[tp.lv].total++;
        if (solid(st.st)) per[tp.lv].solid++;
        if (st.st === 'mastered') per[tp.lv].mastered++;
        if (st.n) per[tp.lv].started++;
      });
    });
    let reached = null;
    for (const l of ORDER) { const p = per[l]; if (!p) continue; if (p.solid / p.total >= 0.7) reached = l; else break; }
    const working = ORDER.find(l => per[l] && (!reached || ORDER.indexOf(l) > ORDER.indexOf(reached))) || null;
    return { reached, working, per, answers };
  }
  // remember the estimated level once per day, for the progress chart
  function logLevel(est) { const H = get((window.GR_L && window.GR_L.levelsKey) || 'gr-levels', {}), k = dkey(); if (est.reached !== undefined && H[k] !== (est.reached || '')) { H[k] = est.reached || ''; set((window.GR_L && window.GR_L.levelsKey) || 'gr-levels', H); } }
  // ISO week key, e.g. 2026-W48 (weeks start on Monday)
  function weekKey(d) {
    d = d ? new Date(d) : new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
    const y = t.getUTCFullYear(), w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
    return `${y}-W${String(w).padStart(2, '0')}`;
  }
  // Keeps one snapshot of every practised topic's score per week (the latest of that week), for the weekly review.
  function snapshot(lines) {
    const key = ((window.GR_L && window.GR_L.P) || 'gr-') + 'weekly', all = get(key, {}), wk = weekKey(), cur = {};
    (lines || []).forEach(L => { const s = stats(L.id); (L.topics || L.modes || []).forEach(t => { const m = state(L.id, t.k, s); if (m.n) cur[L.id + ':' + t.k] = { p: m.pct, st: m.st }; }); });
    all[wk] = cur; const ks = Object.keys(all).sort(); while (ks.length > 12) delete all[ks.shift()];
    set(key, all); return all;
  }
  // ---------- grammar reviews: an Anki-like schedule ----------
  // Cards, kept in "<lang>gram-srs" (synced card by card, like the flashcards):
  //   L:<line>:<topic>:<rule>   one grammar rule; a review shows a fresh sentence for it
  //   C:<id>:<task type>:<level> one kind of harder task at one level; a review shows a fresh task of that kind
  //   S:<id>:<sentence key>      one sentence in sentence practice
  // A card is made the first time you answer it. Right answers push it further away (faster = further),
  // a wrong answer brings it back tomorrow, and "Too easy" sends it at least two months away.
  // Right answers before a card is due don't change its date; wrong ones always do.
  const SRSK = () => ((window.GR_L && window.GR_L.P) || 'gr-') + 'gram-srs';
  const dayStart = (t, add) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (add || 0)); return d.getTime(); };
  const endToday = () => dayStart(Date.now(), 1) - 1;
  const fuzz = d => d < 3 ? d : d * (0.92 + Math.random() * 0.16);
  const srsAll = () => get(SRSK(), {});
  const srsKeys = {
    line: (l, t, r) => `L:${l}:${t}:${r || t}`,
    chal: (id, t, lv) => `C:${id}:${t}:${lv}`,
    sent: (id, k) => `S:${id}:${k}`
  };
  // ---------- your level: material well below it comes back less often ----------
  // The highest of: the level you chose, the placement test result, and the level estimated from your answers.
  function myLevel() {
    const L = window.GR_L || {}, out = [];
    const pref = get(L.levelKey || 'gr-level', 'all'); if (ORDER.includes(pref)) out.push(pref);
    const pl = get(L.placedKey || 'gr-placed', null); if (pl && ORDER.includes(pl.level)) out.push(pl.level);
    const H = get(L.levelsKey || 'gr-levels', {}), ks = Object.keys(H).sort(); for (let i = ks.length - 1; i >= 0; i--) if (H[ks[i]]) { out.push(H[ks[i]]); break; }
    return out.length ? out.reduce((a, b) => ORDER.indexOf(b) > ORDER.indexOf(a) ? b : a) : null;
  }
  // how much longer the review intervals are for an item at level lv: 1 at or above your level, 1.5 one level below,
  // 2.5 two levels below, 4 three or more (a B2 learner sees an A2 word about 2.5 times less often)
  function levelBoost(lv, me) {
    me = me || myLevel(); if (!me || !lv || !ORDER.includes(lv)) return 1;
    const gap = ORDER.indexOf(me) - ORDER.indexOf(lv);
    return gap <= 0 ? 1 : gap === 1 ? 1.5 : gap === 2 ? 2.5 : 4;
  }
  function srsAnswer(key, ok, speed, lv) {
    const S = srsAll(), now = Date.now(), had = S[key];
    const c = had ? Object.assign({}, had) : { ease: 2.5, reps: 0, lap: 0, ivl: 0, due: 0 };
    if (had && ok && c.due > endToday()) return { card: c, key, ahead: true };   // practised ahead of time
    if (had && !ok && c.ok === 0 && c.t >= dayStart(now)) return { card: c, key, again: true };   // already missed today: no second lapse
    delete c.lvb;
    if (!ok) { c.lap++; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 1; c.due = dayStart(now, 1); }
    else {
      let d;
      if (!c.reps || !c.ivl) d = speed === 'easy' ? 4 : 1;
      else {
        const base = c.ivl + Math.max(0, (now - c.due) / DAY) / 2;   // a late review that is still right counts for a bit more
        d = speed === 'easy' ? base * c.ease * 1.3 : speed === 'hard' ? Math.max(c.ivl + 1, base * 1.2) : Math.max(c.ivl + 1, base * c.ease);
      }
      const boost = levelBoost(lv); if (boost > 1 && speed !== 'hard') { d *= boost; c.lvb = boost; }   // well below your level: longer gaps
      if (speed === 'easy') c.ease = Math.min(3, c.ease + 0.1);
      if (speed === 'hard') c.ease = Math.max(1.3, c.ease - 0.1);
      c.ivl = Math.min(3650, Math.max(1, Math.round(fuzz(d))));
      c.due = dayStart(now, c.ivl);
    }
    c.reps++; c.ok = ok ? 1 : 0; c.t = now; c.m = now;
    S[key] = c; set(SRSK(), S);
    return { card: c, key, prev: had || null };
  }
  function srsTooEasy(key) {
    const S = srsAll(), c = S[key]; if (!c) return null;
    const prev = Object.assign({}, c), now = Date.now();
    c.ivl = Math.min(3650, Math.round(fuzz(Math.max(60, (c.ivl || 1) * 3))));
    c.due = dayStart(now, c.ivl); c.ease = Math.min(3, (c.ease || 2.5) + 0.15); c.easy = (c.easy || 0) + 1; c.m = now;
    S[key] = c; set(SRSK(), S);
    return { card: c, key, prev };
  }
  function srsRestore(key, prev) { if (!prev) return; const S = srsAll(); S[key] = Object.assign({}, prev, { m: Date.now() }); set(SRSK(), S); }
  // keys due by the end of today, most overdue first; prefix 'L:', 'C:<id>:', 'S:<id>:' …
  function srsDue(prefix) {
    const S = srsAll(), end = endToday();
    return Object.keys(S).filter(k => k[0] !== '_' && (!prefix || k.startsWith(prefix)) && S[k].due <= end).sort((a, b) => S[a].due - S[b].due);
  }
  function srsCard(key) { return srsAll()[key] || null; }
  // "tomorrow", "in 5 days", "in 3 weeks", "in 2 months"
  function srsWhen(c) {
    if (!c) return '';
    const d = Math.round((c.due - dayStart(Date.now())) / DAY);
    if (d <= 0) return 'today'; if (d === 1) return 'tomorrow';
    if (d < 14) return `in ${d} days`; if (d < 60) return `in ${Math.round(d / 7)} weeks`;
    if (d < 365) return `in ${Math.round(d / 30)} months`; const y = Math.round(d / 36.5) / 10; return `in ${y} year${y === 1 ? '' : 's'}`;
  }
  // Start the schedule from what you did before this existed: every rule with a sentence you have seen gets a card.
  // Rules with an open mistake are due today; the others are spread out by how well the topic is going.
  function srsSeed(lineId, items) {
    if (!lineId || !items || !items.length) return false;
    const S = srsAll(); if (S['_seed:' + lineId]) return false;
    const code = (window.GR_L && window.GR_L.code) || 'ru', mx = code === 'ru' ? '' : code + '-';
    const seen = new Set([...get(lineId + '-seen', []), ...get(mx + 'mix-seen', [])]);
    const miss = new Set([...get(lineId + '-miss', []), ...get(mx + 'mix-miss', [])]);
    const rev = get(lineId + '-rev', {}), s = stats(lineId), now = Date.now(), groups = {};
    items.forEach(q => { const k = srsKeys.line(lineId, q.t, q.rule); (groups[k] = groups[k] || { t: q.t, seen: false, miss: false }); if (seen.has(q.ru)) groups[k].seen = true; if (miss.has(q.ru) || rev[q.ru]) groups[k].miss = true; });
    let n = 0;
    Object.entries(groups).forEach(([k, g]) => {
      if (S[k] || !(g.seen || g.miss)) return;
      const st = state(lineId, g.t, s).st, r = Math.random();
      let ivl = 1, due = dayStart(now, 1), ease = 2.5;
      if (g.miss || st === 'weak') { due = dayStart(now); ease = 2.2; }
      else if (st === 'good') { ivl = 4; due = dayStart(now, 1 + Math.floor(r * 4)); }
      else if (st === 'mastered') { ivl = 12; due = dayStart(now, 2 + Math.floor(r * 11)); ease = 2.7; }
      S[k] = { ease, reps: 1, lap: 0, ivl, due, ok: g.miss ? 0 : 1, t: now - DAY, m: now, seed: 1 }; n++;
    });
    S['_seed:' + lineId] = { m: now, n };
    set(SRSK(), S);
    return true;
  }
  const srsSeeded = lineId => !!srsAll()['_seed:' + lineId];
  // how fast was it: 'easy' under `fast` ms, 'hard' over `slow` ms
  const srsSpeed = (ms, fast, slow) => !ms || ms < 0 ? 'good' : ms < fast ? 'easy' : ms > slow ? 'hard' : 'good';
  const srs = { levelBoost, myLevel, keys: srsKeys, answer: srsAnswer, tooEasy: srsTooEasy, restore: srsRestore, due: srsDue, card: srsCard, when: srsWhen, seed: srsSeed, seeded: srsSeeded, speed: srsSpeed, all: srsAll };

  window.GRCoach = { myLevel, levelBoost, ORDER, LABEL, stats, record, logErr, errors, state, solid, topicsOf, frontier, smartPick, nextStep, estimate, logCard, profile, today, streak, dueReviews, logLevel, dkey, weekKey, snapshot, srs };
})();
