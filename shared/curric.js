/* The course model: progress through window.CURRICULUM (a language's units and grammar lessons).
   Used by the home page (Units and Grammar tabs, Today) and by the course pages (unit, lesson, checkpoint).
   A lesson's state comes from its drill topics (GRCoach stats); a unit is finished when its checkpoint is passed,
   which also awards the unit's badge. Grammar reviews (the GRCoach.srs schedule) are counted per lesson.
   Storage: <P>badges = { unitId: { at, pct } }, <P>unit-steps = { unitId: { stepKey: time } }, <P>pron = { setId: { listen, quiz, say, at } }. */
(function () {
  const CU = window.CURRICULUM; if (!CU) return;
  const C = window.GRCoach, P = (window.GR_L && window.GR_L.P) || (CU.lang === 'ru' ? 'gr-' : CU.lang + '-');
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], DAY = 86400000;
  const LESSONS = CU.lessons, UNITS = CU.units;
  // lesson number in teaching order (the order lessons appear across the units)
  const NUM = {}; let n = 0; UNITS.forEach(u => u.lessons.forEach(id => { if (!NUM[id]) NUM[id] = ++n; }));
  const unitOf = {}; UNITS.forEach(u => u.lessons.forEach(id => { unitOf[id] = u; }));
  // topic area of a lesson (CURRICULUM.areas), e.g. { k: 'verbs', name: 'Verbs and tenses', short: 'Verbs', i: 3, n: 14 } (the 3rd of 14 verb lessons)
  const AREA = {}; Object.entries(CU.areas || {}).forEach(([k, a]) => { const ids = a.lessons.split(' ').sort((x, y) => (NUM[x] || 0) - (NUM[y] || 0)); ids.forEach((id, i) => { AREA[id] = { k, name: a.name, short: a.short || a.name, i: i + 1, n: ids.length }; }); });
  const areaOf = id => AREA[id] || null;
  const split = d => { const [line, rest] = d.split(':'); const [topic, sub] = rest.split('/'); return { line, topic, sub }; };

  // ---------- lessons ----------
  const RANK = { new: 0, started: 1, weak: 1, good: 2, mastered: 3 };
  function lessonState(id) {
    const L = LESSONS[id]; if (!L) return null;
    const ts = L.d.map(d => { const x = split(d); return Object.assign({ d }, x, C.state(x.line, x.topic)); });
    const n = ts.reduce((a, t) => a + t.n, 0);
    const worst = ts.reduce((m, t) => Math.min(m, RANK[t.st] ?? 0), 3);
    const pct = ts.filter(t => t.pct != null).length ? Math.round(ts.filter(t => t.pct != null).reduce((a, t) => a + t.pct, 0) / ts.filter(t => t.pct != null).length) : null;
    let st = !n ? 'new' : worst === 3 ? 'mastered' : worst === 2 ? 'good' : ts.some(t => t.st === 'weak') ? 'weak' : 'started';
    const due = reviewsDue(id), last = Math.max(0, ...ts.map(t => t.last || 0));
    // spaced repetition made visible: a solid lesson with rules due, or one not practised for a month, asks for a review
    const review = (st === 'good' || st === 'mastered') && (due > 0 || (last && Date.now() - last > 30 * DAY));
    // a lesson is done when every part (drills, table, der·die·das, whole sentences) has had one round with 70% or more, or its drills are solid
    const pr = (LS.get(P + 'lesson-parts', {})[id]) || {}, nParts = partsOf(id), partsOk = Object.values(pr).filter(x => x && x.best >= 70).length;
    const done = solid(st) || partsOk >= nParts;
    return { id, n, pct, st, due, review, last, topics: ts, num: NUM[id], parts: pr, nParts, partsOk, done };
  }
  // the parts of a lesson, in the order the lesson page lists them
  const partsOf = id => { const L = LESSONS[id]; return L.d.length + (L.tab ? 1 : 0) + (L.genus ? 1 : 0) + 1; };
  function reviewsDue(id) {
    const L = LESSONS[id]; if (!L || !C.srs) return 0;
    const due = C.srs.due('L:');
    // a drill on one subtopic counts only that subtopic's rules (catalog subs carry their rule keys in r)
    const rulesOf = x => { if (!x.sub) return null; const ln = (window.CATALOG || []).find(c => c.id === x.line), t = ln && (ln.topics || []).find(t => t.k === x.topic), sb = t && (t.subs || []).find(u => u.k === x.sub); return sb && sb.r ? sb.r.split(' ') : null; };
    return due.filter(k => L.d.some(d => { const x = split(d), pre = `L:${x.line}:${x.topic}:`, rs = rulesOf(x); return k.startsWith(pre) && (!rs || rs.includes(k.slice(pre.length))); })).length;
  }
  const solid = st => st === 'good' || st === 'mastered';

  // ---------- units ----------
  const badges = () => LS.get(P + 'badges', {});
  function award(unitId, pct) { const b = badges(); const prev = b[unitId]; if (!prev || pct > prev.pct) { b[unitId] = { at: prev ? prev.at : Date.now(), pct }; LS.set(P + 'badges', b); } return !prev; }
  const stepsDone = () => LS.get(P + 'unit-steps', {});
  function markStep(unitId, key) { const s = stepsDone(); (s[unitId] = s[unitId] || {})[key] = Date.now(); LS.set(P + 'unit-steps', s); }
  // the steps of a unit, in order, each with done = true/false
  function unitSteps(u) {
    const sd = stepsDone()[u.id] || {}, readDone = LS.get(P + 'read-done', {}), wr = LS.get(P + 'writing', {}), pr = LS.get(P + 'pron', {});
    const steps = [];
    u.lessons.forEach(id => { const s = lessonState(id); steps.push({ key: 'g:' + id, kind: 'lesson', id, title: LESSONS[id].t, sub: LESSONS[id].ex, done: s.done, state: s }); });
    if (u.words) steps.push({ key: 'words', kind: 'words', title: `Words: ${u.words.label}`, sub: 'Flashcards for this unit’s theme', done: !!sd.words || !!LS.get(P + 'theme-done', {})[u.words.theme] });
    if (u.read) steps.push({ key: 'read', kind: 'read', id: u.read, title: 'Read', sub: '', done: readDone[u.read] !== undefined });
    if (u.dialog) steps.push({ key: 'dialog', kind: 'dialog', id: u.dialog, title: 'Dialogue', sub: 'Phrases and a role-play', done: !!sd.dialog });
    if (u.pron) steps.push({ key: 'pron', kind: 'pron', id: u.pron, title: 'Pronunciation', sub: '', done: !!(pr[u.pron] && pr[u.pron].done) });
    if (u.write) steps.push({ key: 'write', kind: 'write', id: u.write, title: 'Writing', sub: '', done: !!(wr[u.write] && (wr[u.write].done || (wr[u.write].text || '').length > 20)) });
    steps.push({ key: 'check', kind: 'check', title: 'Checkpoint', sub: `Pass it to earn the “${u.badge.name}” badge`, done: !!badges()[u.id] });
    return steps;
  }
  function unitState(u) {
    const steps = unitSteps(u), done = steps.filter(s => s.done).length;
    return { steps, done, total: steps.length, passed: !!badges()[u.id], started: done > 0 || steps.some(s => s.state && s.state.n), next: steps.find(s => !s.done) };
  }
  // the unit to work on: the first one whose checkpoint is not passed, from the learner's level up
  function currentUnit(level) {
    const from = level && level !== 'all' ? ORDER.indexOf(level) : 0;
    return UNITS.find(u => ORDER.indexOf(u.lv) >= from && !badges()[u.id]) || UNITS.find(u => !badges()[u.id]) || null;
  }
  // the next lesson in teaching order that isn't solid yet, from the learner's level up
  function nextLesson(level) {
    const from = level && level !== 'all' ? ORDER.indexOf(level) : 0;
    const ids = UNITS.flatMap(u => u.lessons);
    return ids.map(lessonState).find(s => ORDER.indexOf(LESSONS[s.id].lv) >= from && !s.done) || ids.map(lessonState).find(s => !s.done) || null;
  }
  // where a unit step leads (paths from the language folder, e.g. de/)
  function stepHref(u, s) {
    return s.kind === 'lesson' ? `course/#${s.id}` : s.kind === 'words' ? `vocabulary/#study=theme:${u.words.theme}` : s.kind === 'read' ? `reader/#t=${encodeURIComponent(s.id)}`
      : s.kind === 'dialog' ? `phrases/#s=${s.id}` : s.kind === 'pron' ? `pronunciation/#${s.id}` : s.kind === 'write' ? `writing/#w=${s.id}` : `checkpoint/#${u.id}`;
  }
  // what the course bar on other pages needs to know about a unit; root = the language folder (e.g. https://…/de/)
  const KIND = { lesson: 'Grammar', words: 'Words', read: 'Reading', dialog: 'Dialogue', pron: 'Pronunciation', write: 'Writing', check: 'Checkpoint' };
  function unitCtx(u, root) {
    const S = unitState(u), i = UNITS.indexOf(u), abs = h => new URL(h, root).href;
    return { unit: { id: u.id, n: i + 1, title: u.title, lv: u.lv, href: abs('course/#' + u.id) }, steps: S.steps.map(s => ({ t: s.kind === 'lesson' ? `Lesson ${NUM[s.id]}: ${s.title}` : s.kind === 'read' && (window.TEXTS || []).find(x => x.id === s.id) ? `Read: ${(window.TEXTS || []).find(x => x.id === s.id).title}` : s.title, s: s.kind === 'lesson' ? `Lesson ${NUM[s.id]}` : KIND[s.kind], h: abs(stepHref(u, s)), done: !!s.done, kind: s.kind, id: s.id || '', a: s.kind === 'lesson' && areaOf(s.id) ? areaOf(s.id).short : '', x: s.kind === 'lesson' ? s.sub || '' : '' })), cur: Math.max(0, S.steps.indexOf(S.next)) };
  }
  // ---------- moving on today: Today's unit row is done once you've finished something in the course today ----------
  // Progress = unit steps done + lesson parts passed (70%+). The first count of the day is kept (<P>course-snap); any count above it
  // means you moved on, which is remembered for the day (<P>course-day, also written by the lesson parts and the unit flashcards).
  const dkey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  function progressN() {
    const steps = UNITS.reduce((a, u) => a + unitSteps(u).filter(s => s.done).length, 0);
    const parts = Object.values(LS.get(P + 'lesson-parts', {})).reduce((a, L) => a + Object.values(L || {}).filter(x => x && x.best >= 70).length, 0);
    return steps + parts;
  }
  function movedToday() {
    const t = dkey(); if (LS.get(P + 'course-day', '') === t) return true;
    const snap = LS.get(P + 'course-snap', null), n = progressN();
    if (!snap || snap.day !== t) { LS.set(P + 'course-snap', { day: t, n }); return false; }
    if (n > snap.n) { LS.set(P + 'course-day', t); return true; }
    if (n < snap.n) LS.set(P + 'course-snap', { day: t, n });
    return false;
  }
  try { movedToday(); } catch (e) {}

  // checkpoint: the drill topics of a unit
  const checkTopics = u => [...new Set(u.lessons.flatMap(id => LESSONS[id].d.map(d => d.split('/')[0])))].map(split);

  window.GRCourse = { areaOf, unitCtx, partsOf, KIND, CU, LESSONS, UNITS, NUM, unitOf, split, lessonState, reviewsDue, unitSteps, unitState, currentUnit, nextLesson, stepHref, badges, award, markStep, checkTopics, solid, P, movedToday };
})();
