/* Home page for one language: five tabs (Today, Grammar, Words, Reading, Progress), or, for languages with a written
   course (window.CURRICULUM, H.course), Today · Units · Grammar · Review · Me (see the course section below).
   Today opens with "Continue where you left off" (only while a task is unfinished), then today's session, which
   ends with your mistakes, then today's goal and up to two more suggestions.
   Grammar is one path of units, A1 first, like Duolingo; the exercise pages by type are folded under it.
   Explanations sit behind small (i) buttons: ib(id) is the button, ibox(id, html) the box it opens.
   Config: window.HUB (keys and names for this language). Data: CATALOG, GRCoach, TEXTS. */
(function () {
  const H = window.HUB, $ = id => document.getElementById(id);
  const SHARED = new URL('./', (document.currentScript && document.currentScript.src) || location.href).href;   // this folder (shared/), for loading lines.js
  const put = (id, html) => { const e = $(id); if (e) e.innerHTML = html; return e; };
  const K = H.course && window.GRCourse;
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  (window.CATALOG || []).forEach(L => { L.native = L.ru; L.ru = L.en; });   // interface names in English
  const C = window.GRCoach, CAT = window.CATALOG, ORDER = C.ORDER, TEXTS = window.TEXTS || [];
  const GRAM = CAT.filter(x => x.topics), VOC = CAT.find(x => x.vocab), PRAC = CAT.filter(x => x.practice);
  const by = p => CAT.find(x => x.practice === p);
  const READ = by('reading'), PB = by('phrases'), EXAM = by('exam'), GENUS = by('genus') || by('harmony'), CLOZE = by('cloze'), WRITE = by('writing');
  const SKILLS = PRAC.filter(x => x.practice === 'sentences' || x.practice === 'tables');
  const short = n => String(n).split(' · ')[0];
  const ago = t => { const s = Math.round((Date.now() - t) / 1000); return s < 90 ? 'just now' : s < 3600 ? Math.round(s / 60) + ' min ago' : s < 86400 ? Math.round(s / 3600) + ' h ago' : s < 172800 ? 'yesterday' : Math.round(s / 86400) + ' days ago'; };
  const lvName = c => { const l = (window.CEFR || []).find(x => x.code === c); return l ? l.en : ''; };
  const level = () => LS.get(H.levelKey, 'all');
  // ---------- (i) information boxes: closed by default, stay open across redraws until tapped again ----------
  const IOPEN = new Set();
  const ib = (id, label) => `<button type="button" class="ibtn" data-info="${id}" aria-controls="${id}" aria-expanded="${IOPEN.has(id)}" aria-label="${esc(label || 'More information')}" title="${esc(label || 'More information')}">i</button>`;
  const ibox = (id, html) => `<div class="ibox" id="${id}"${IOPEN.has(id) ? '' : ' hidden'}>${html}</div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('.ibtn'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.info, box = $(id), open = !IOPEN.has(id);
    open ? IOPEN.add(id) : IOPEN.delete(id);
    if (box) box.hidden = !open;
    document.querySelectorAll(`.ibtn[data-info="${id}"]`).forEach(x => x.setAttribute('aria-expanded', open));
  });
  // ---------- grammar reviews (Anki-like schedule for rules, harder tasks and sentences) ----------
  const SRS = C.srs, CHAL = CAT.find(x => /(^|-)chal$/.test(x.id)), SENT = CAT.find(x => x.practice === 'sentences');
  const reviews = () => ({ L: SRS ? SRS.due('L:').length : 0, C: SRS && CHAL ? SRS.due('C:' + CHAL.id + ':').length : 0, S: SRS && SENT ? SRS.due('S:' + SENT.id + ':').length : 0 });
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const mixWhy = (r, dueN) => r.L ? `${plural(r.L, 'grammar review')} due, then weak topics` : dueN ? `${plural(dueN, 'mistake')} to review, then weak topics` : 'Your weakest grammar, about 10 minutes';
  // Start the review schedule from your history: load each practised line's sentences once, in the background.
  function seedReviews() {
    if (!SRS) return;
    const todo = GRAM.filter(L => !SRS.seeded(L.id) && Object.values(C.stats(L.id)).some(t => t && t.n && !t.placed));
    if (!todo.length) return;
    const load = src => new Promise(ok => { const sc = document.createElement('script'); sc.src = src; sc.onload = () => ok(true); sc.onerror = () => ok(false); document.head.appendChild(sc); });
    (async () => {
      if (!window.buildLine) await load(SHARED + 'lines.js');
      let n = 0;
      for (const L of todo) {
        window.EXERCISE = null;
        try { if (await load(L.href + 'data.js')) { const E = window.EXERCISE; if (E && E.items && E.items.length && E.items[0].ru !== undefined && SRS.seed(L.id, E.items)) n++; } } catch (e) {}
      }
      window.EXERCISE = null;
      if (n) draw();
    })();
  }

  function checkMistakes() {
    const stamp = H.code + ':' + C.dkey();
    if (!rawMisses().size || LS.get('hub-miss-checked', {})[H.code] === stamp) return;
    const load = src => new Promise(ok => { const sc = document.createElement('script'); sc.src = src; sc.onload = () => ok(true); sc.onerror = () => ok(false); document.head.appendChild(sc); });
    (async () => {
      if (!window.buildLine) await load(SHARED + 'lines.js');
      const all = new Set(); let ok = true;
      for (const L of MIXL) {
        window.EXERCISE = null;
        const got = await load(L.href + 'data.js'), E = window.EXERCISE;
        if (!got || !E || !E.items) { ok = false; continue; }
        const have = new Set(E.items.map(q => q.ru)); have.forEach(x => all.add(x));
        const m = LS.get(L.id + '-miss', []), keep = m.filter(x => have.has(x)); if (keep.length !== m.length) LS.set(L.id + '-miss', keep);
      }
      window.EXERCISE = null;
      if (!ok) return;
      const mm = LS.get(MIXKEY, []), keep = mm.filter(x => all.has(x)); if (keep.length !== mm.length) LS.set(MIXKEY, keep);
      const st = LS.get('hub-miss-checked', {}); st[H.code] = stamp; LS.set('hub-miss-checked', st);
      draw();
    })();
  }

  // ---------- data ----------
  function vocab() {
    const s = LS.get(H.vp + 'srs', {}), now = Date.now(), end = new Date(); end.setHours(23, 59, 59, 999);
    let due = 0; const learned = new Set(), started = new Set();
    Object.entries(s).forEach(([k, v]) => { const id = k.split('|')[0]; started.add(id); if (v.q === 'review') learned.add(id); if ((v.q === 'review' && v.due <= end.getTime()) || (v.q !== 'review' && v.due <= now + 20 * 60000)) due++; });
    return { due, learned: learned.size, started: started.size };
  }
  const readDone = () => LS.get(H.read + 'read-done', {});
  function nextText(skip) {
    const lv = level(), d = readDone(), want = lv === 'all' ? null : lv;
    const ser = TEXTS.filter(t => t.series).sort((a, b) => a.ep - b.ep), nextEp = ser.find(t => d[t.id] === undefined);
    if (nextEp && nextEp.id !== skip && ser.some(t => d[t.id] !== undefined)) return nextEp;
    const pool = TEXTS.filter(t => d[t.id] === undefined && t.id !== skip && (!t.series || t.ep === 1));
    return pool.find(t => t.lv === want) || pool.find(t => !want || ORDER.indexOf(t.lv) >= ORDER.indexOf(want)) || pool[0] || null;
  }
  function lineState(L) {
    const s = C.stats(L.id), st = L.topics.map(t => C.state(L.id, t.k, s));
    return { st, mastered: st.filter(x => x.st === 'mastered').length, started: st.filter(x => x.n).length };
  }
  function weekAnswers() {
    const log = LS.get('gr-log', {}); let n = 0; const d = new Date();
    for (let i = 0; i < 7; i++) { const k = C.dkey(d), x = log[k]; if (x) n += (x.a || 0) + (x.c || 0); d.setDate(d.getDate() - 1); }
    return n;
  }

  // ---------- "continue" and suggestions ----------
  // colours by exercise type, as in the catalog (tests: mixed practice; words: vocabulary)
  const TYPEC = {}; CAT.forEach(x => { if (x.type) TYPEC[x.type] = x.c; });
  const EXTRA = { reader: { ru: 'Read & listen', en: 'Tap any word, hear the text', c: TYPEC.reading || '#8d5b2d', n: '¶' }, mix: { ru: 'Daily mix', en: 'Grammar from every line', c: TYPEC.tests || '#37474f', n: '★' }, dictionary: { ru: 'Dictionary', en: 'Every word in the app', c: TYPEC.words || '#8a6d00', n: 'Aa' } };
  function lastPlace() {
    const l = LS.get(H.last, null); if (!l || l.fin || Date.now() - l.at > 60 * 86400000) return null;   // finished: nothing to continue
    if (K && ['course', 'checkpoint', 'pronunciation'].includes(l.p)) {
      const u = K.UNITS.find(y => y.id === l.h), g = K.LESSONS[l.h];
      const title = l.p === 'pronunciation' ? 'Pronunciation' : u ? `Unit ${K.UNITS.indexOf(u) + 1}${l.p === 'checkpoint' ? ' checkpoint' : ''}: ${u.title}` : g ? `Lesson ${K.NUM[l.h]}: ${g.t}` : 'Units';
      return { c: '#1b1b1f', n: l.p === 'pronunciation' ? '◉' : u ? K.UNITS.indexOf(u) + 1 : g ? K.NUM[l.h] : '§', title, en: '', detail: l.p === 'pronunciation' ? l.d : '', href: l.p + '/' + (l.h ? '#' + l.h : ''), at: l.at, note: g ? g.ex : u ? u.can : '' };
    }
    const alias = { saetze: 'sentences', tabellen: 'tables' }; if (alias[l.p]) l.p = alias[l.p];
    const e = CAT.find(x => x.href === l.p + '/'), x = e || EXTRA[l.p]; if (!x) return null;
    let note = '';
    if (e && e.topics) { const s = lineState(e); note = `${s.mastered} of ${e.topics.length} topics mastered`; }
    else if (e && e.vocab) { const v = vocab(); note = v.due ? `${v.due} card${v.due > 1 ? 's' : ''} due` : `${v.learned} words learned`; }
    else if (e && e.practice === 'reading') { note = `${Object.keys(readDone()).length} of ${TEXTS.length} texts done`; }
    return { c: x.c, n: x.n, title: x.ru, en: x.d || x.en, detail: l.d, href: l.p + '/' + (l.h ? '#' + l.h : ''), at: l.at, note };
  }
  function suggestions(est) {
    const out = [], lvl = level(), target = lvl !== 'all' ? lvl : (est.working || 'A1'), v = vocab();
    if (!LS.get(H.placedKey, null) && est.answers < 40) out.push({ c: '#1b1b1f', n: '?', title: 'Find your level', why: 'An adaptive test (3–5 minutes): grammar, listening and words', href: 'placement/' });
    const dueN = GRAM.reduce((a, L) => a + C.dueReviews(L.id).length, 0);
    const rv = reviews();
    out.push({ c: '#1b1b1f', n: '★', title: 'Daily mix', why: rv.L ? mixWhy(rv, dueN) : (dueN ? `${dueN} mistake${dueN > 1 ? 's' : ''} to review, then` : 'About 10 minutes:') + ' your weakest grammar', href: 'mix/' });
    if (v.due) out.push({ c: VOC.c, n: VOC.n, title: `${v.due} flashcard${v.due > 1 ? 's' : ''} due`, why: 'Review them today, while they’re fresh', href: VOC.href });
    const all = []; GRAM.forEach(L => { const s = C.stats(L.id); L.topics.forEach(t => all.push(Object.assign({ L, t }, C.state(L.id, t.k, s)))); });
    const weak = all.filter(x => x.st === 'weak').sort((a, b) => a.pct - b.pct)[0];
    if (weak) out.push({ c: weak.L.c, n: weak.L.n, title: `Strengthen ${short(weak.t.name)}`, why: `${weak.pct}% right lately · ${weak.L.en}`, href: `${weak.L.href}#${weak.t.k}`, level: weak.t.lv });
    const atT = all.filter(x => x.t.lv === target && x.t.count);
    const fresh = atT.find(x => x.st === 'new');
    const nextLv = ORDER[ORDER.indexOf(target) + 1];
    if (atT.length && atT.every(x => C.solid(x.st)) && nextLv && all.some(x => x.t.lv === nextLv)) out.push({ c: '#1b1b1f', n: nextLv, title: `Move up to ${nextLv}`, why: `All ${target} grammar is solid`, href: '#', setLevel: nextLv });
    else if (fresh) out.push({ c: fresh.L.c, n: fresh.L.n, title: `New: ${short(fresh.t.name)}`, why: `${target} · ${fresh.L.en}`, href: `${fresh.L.href}#${fresh.t.k}`, level: target });
    const nt = nextText(); if (nt && READ) out.push({ c: READ.c, n: READ.n, title: `Read: ${nt.title}`, why: `${nt.lv} · ${nt.en}`, href: `${READ.href}#t=${nt.id}`, lang: H.code });
    if (!v.started) out.push({ c: VOC.c, n: VOC.n, title: 'Start the flashcards', why: `${VOC.total} words, spaced repetition`, href: VOC.href });
    return out;
  }
  // ---------- mistakes: grammar sentences, forgotten flashcards, nouns / endings got wrong ----------
  const MKEY = H.read + 'done-' + (H.code === 'ru' ? '' : H.code + '-') + 'mistakes';
  // The mistakes page (mix/#mistakes) shows the sentences of the lines in the daily mix that you got wrong, so only those count here.
  // Lists can hold sentences that were since rewritten: checkMistakes() loads the lines once a day and drops them.
  const MIXL = GRAM.filter(L => L.group !== 'mixed'), MIXKEY = (H.code === 'ru' ? '' : H.code + '-') + 'mix-miss';
  function rawMisses() { const gm = new Set(LS.get(MIXKEY, [])); MIXL.forEach(L => LS.get(L.id + '-miss', []).forEach(x => gm.add(x))); return gm; }
  function mistakes() {
    const gm = rawMisses();
    const gdue = GRAM.reduce((a, L) => a + C.dueReviews(L.id).length, 0);
    const srs = LS.get(H.vp + 'srs', {}), fm = new Set(Object.entries(srs).filter(([k, s]) => (s.lap || 0) > 0).map(([k]) => k.split('|')[0]));
    const bx = GENUS ? LS.get(H.read + (GENUS.practice === 'harmony' ? 'uyum' : 'genus') + '-box', {}) : {}, gr = Object.values(bx).filter(b => b === 0).length;
    return { g: gm.size, gdue, f: fm.size, n: gr };
  }
  // ---------- Listen & speak: the daily mix's spoken session (mix/#speak) ----------
  const SPK = H.code === 'ru' ? 'speak' : H.code + '-speak';
  const speakStep = done => ({ title: 'Listen & speak', why: 'Hear 4 sentences and say 4 aloud · about 5 minutes', href: 'mix/#speak', done: done(SPK), keys: [H.read + 'done-' + SPK] });
  // ---------- today's session: a short fixed plan, ticked off from what you did today ----------
  const withS = h => h.includes('#') ? h.replace('#', '?s=1#') : h + '?s=1';
  function session(v) {
    const today = C.dkey(), log = LS.get('gr-log', {})[today] || {};
    const done = k => LS.get(H.read + 'done-' + k, '') === today;
    const dueN = GRAM.reduce((a, L) => a + C.dueReviews(L.id).length, 0);
    const steps = [];
    if (v.started) steps.push({ title: v.due ? `Review ${v.due} flashcard${v.due > 1 ? 's' : ''}` : 'Flashcards', why: v.due ? 'Due today' : 'Nothing due right now', href: VOC.href + '#study', done: v.due === 0 || done('cards'), keys: [H.read + 'done-cards'] });
    else steps.push({ title: 'Learn your first words', why: 'A few new flashcards', href: VOC.href + '#study', done: (log.c || 0) > 0 || done('cards'), keys: [H.read + 'done-cards'] });
    const rv = reviews();
    steps.push({ title: rv.L ? 'Grammar reviews and daily mix' : 'Daily mix', why: mixWhy(rv, dueN), href: 'mix/', done: done(H.code === 'ru' ? 'mix' : H.code + '-mix'), keys: [H.read + 'done-' + (H.code === 'ru' ? 'mix' : H.code + '-mix')] });
    const rvDone = k => done(k) && !rv[k === (CHAL && CHAL.id) ? 'C' : 'S'];
    if (CHAL && (rv.C || rvDone(CHAL.id))) steps.push({ title: rv.C ? `Review ${plural(rv.C, 'harder task')}` : 'Harder tasks reviewed', why: 'Kinds of task due again today', href: CHAL.href + '#due', done: !rv.C, keys: [H.read + 'done-' + CHAL.id] });
    if (SENT && (rv.S || rvDone(SENT.id))) steps.push({ title: rv.S ? `Review ${plural(rv.S, 'sentence')}` : 'Sentences reviewed', why: 'Sentences due again today', href: SENT.href + '#due', done: !rv.S, keys: [H.read + 'done-' + SENT.id] });
    if (CLOZE) steps.push({ title: 'Words in context', why: '10 sentences with your words', href: CLOZE.href, done: done(CLOZE.id), keys: [H.read + 'done-' + CLOZE.id] });
    steps.push(speakStep(done));
    const nt = nextText();
    if (READ) steps.push({ title: nt ? `Read: ${nt.title}` : 'Read a text', why: nt ? `${nt.lv} · tap any word, listen sentence by sentence` : 'Any text you like', href: nt ? `reader/#t=${encodeURIComponent(nt.id)}` : 'reader/', done: done('read') || done('dict'), keys: [H.read + 'done-read', H.read + 'done-dict'], lang: nt ? H.code : '' });
    // last: go over the mistakes, including the ones from the steps above
    const m = mistakes();
    steps.push({ title: m.g ? 'Review your mistakes' : 'Mistakes', why: m.g ? `${plural(m.g, 'grammar sentence')} you got wrong${m.gdue ? ` · ${m.gdue} due today` : ''}` : 'No open grammar mistakes', href: 'mix/#mistakes', done: !m.g || LS.get(MKEY, '') === today, keys: [MKEY], m });
    return steps;
  }
  // under the mistakes step: the other kinds of mistake, and the notebook
  function mExtra(m) {
    const a = [];
    if (m.f) a.push(`<a href="${VOC.href}#study=miss">${plural(m.f, 'flashcard')} you forgot</a>`);
    if (m.n && GENUS) a.push(`<a href="${GENUS.href}#repeat">${GENUS.practice === 'harmony' ? plural(m.n, 'ending') : `${m.n} noun${m.n === 1 ? '' : 's'} (der · die · das)`} to repeat</a>`);
    a.push('<a href="analysis/">Mistake notebook</a>');
    return `<p class="mextra">${a.join('<span aria-hidden="true"> · </span>')}</p>`;
  }
  const sugItem = x => `<li><a class="nx" href="${x.href}" style="--c:${x.c}" ${x.level ? `data-level="${x.level}"` : ''} ${x.setLevel ? `data-set="${x.setLevel}"` : ''}><span class="nd">${esc(x.n)}</span><span class="nt"><b ${x.lang && !(window.GR_L && GR_L.rtl) ? `lang="${x.lang}"` : ''}>${esc(x.title)}</b><small>${esc(x.why)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`;

  // ---------- cards ----------
  const OPEN = new Set(LS.get('hub-open-lines', []));
  function lineCard(L) {
    const s = lineState(L), lvs = ORDER.filter(c => L.topics.some(t => t.lv === c)), n = L.topics.length;
    const rows = L.topics.map((t, i) => { const x = s.st[i] || {};
      return `<li><a class="tp" href="${L.href}#${t.k}"><i class="${x.st || ''}" aria-hidden="true"></i><span><b>${esc(t.name)}</b><small>${t.lv}${x.pct != null && x.n ? ' · ' + x.pct + '% right' : ''}${(t.subs || []).length ? ' · ' + t.subs.length + ' subtopics' : ''}</small></span></a>${(t.subs || []).length ? `<span class="sbs">${t.subs.map(u => `<a href="${L.href}#${t.k}/${u.k}">${esc(u.name)}<small>${u.count}</small></a>`).join('')}</span>` : ''}</li>`; }).join('');
    return `<div class="lc gl" style="--c:${L.c}"><a class="lch" href="${L.href}"><span class="nd">${L.n}</span><span class="lt"><b>${esc(L.ru)}</b><small>${lvs[0]}${lvs.length > 1 ? '–' + lvs[lvs.length - 1] : ''}${L.d ? ' · ' + esc(L.d) : ''}</small></span><span class="chev" aria-hidden="true"></span></a>
<details class="tps" data-line="${L.id}"${OPEN.has(L.id) ? ' open' : ''}><summary><span class="bar" aria-hidden="true">${s.st.map(x => `<i class="${x.st === 'new' ? '' : x.st}"></i>`).join('')}</span><span class="lf">${s.started ? `${s.mastered}/${n} mastered` : `${n} topics`}</span></summary><ul class="tpl">${rows}</ul></details></div>`;
  }
  document.addEventListener('toggle', e => { const d = e.target; if (!d.matches || !d.matches('details.tps')) return; d.open ? OPEN.add(d.dataset.line) : OPEN.delete(d.dataset.line); LS.set('hub-open-lines', [...OPEN]); }, true);
  function pracCard(L, sub) {
    const s = C.stats(L.id), ms = (L.modes || []).map(m => C.state(L.id, m.k, s)), n = ms.reduce((a, x) => a + x.n, 0);
    return `<a class="lc" href="${L.href}" style="--c:${L.c}"><span class="lch"><span class="nd">${L.n}</span><span class="lt"><b>${esc(L.ru)}</b><small>${L.total ? `${L.total} ${L.unit}` : esc(L.d || '')}</small></span><span class="chev" aria-hidden="true"></span></span><span class="lf">${sub || (n ? `${n} answers so far` : esc(L.d || ''))}</span></a>`;
  }
  function simpleCard(href, c, n, title, en, sub) {
    return `<a class="lc" href="${href}" style="--c:${c}"><span class="lch"><span class="nd">${n}</span><span class="lt"><b>${esc(title)}</b><small>${esc(en)}</small></span><span class="chev" aria-hidden="true"></span></span><span class="lf">${sub}</span></a>`;
  }

  // ---------- grammar path: units by level, easiest first; the harder mixed tasks close each unit ----------
  const UNITC = { A1: '#2e9d5b', A2: '#1f86c4', B1: '#7356c9', B2: '#d0662a', C1: '#c23a5a', C2: '#3d4a57' };
  const ZIG = [0, 1, 2, 1, 0, -1, -2, -1];
  function path(est, lvl) {
    const gi = g => g === 'mixed' ? 99 : (H.groups.findIndex(x => x[0] === g) + 1 || 50);
    const lines = GRAM.slice().sort((a, b) => gi(a.group) - gi(b.group));
    const units = ORDER.map(c => ({ c, nodes: lines.flatMap(L => { const s = C.stats(L.id); return L.topics.filter(t => t.lv === c).map(t => Object.assign({ L, t, chk: L.group === 'mixed' }, C.state(L.id, t.k, s))); }) })).filter(u => u.nodes.length);
    const target = lvl !== 'all' ? lvl : (est.working || est.reached || 'A1');
    const all = units.flatMap(u => u.nodes), ti = ORDER.indexOf(target);
    const cur = all.find(x => ORDER.indexOf(x.t.lv) >= ti && !C.solid(x.st)) || all.find(x => !C.solid(x.st));
    let z = 0;
    return `<div class="path">${units.map((u, ui) => {
      const m = u.nodes.filter(x => x.st === 'mastered').length, solid = u.nodes.filter(x => C.solid(x.st)).length, mine = u.c === target;
      return `<section class="unit" style="--u:${UNITC[u.c] || '#3d4a57'}" aria-label="Unit ${ui + 1}: ${u.c}">
<header class="uhead"><div><span class="ueb">Unit ${ui + 1}${mine ? ' · your level' : ''}</span><b>${u.c} · ${esc(lvName(u.c))}</b><small>${m} of ${u.nodes.length} mastered${solid > m ? ` · ${solid - m} good` : ''}</small></div><a class="uguide" href="grammar/" aria-label="Grammar guide">Guide</a></header>
<ol class="nodes">${u.nodes.map(x => {
        const off = ZIG[z++ % ZIG.length], now = x === cur, cls = now ? 'now' : x.st === 'new' ? '' : x.st;
        const ico = x.st === 'mastered' ? '✓' : x.chk ? '★' : esc(x.L.n);
        return `<li class="node ${cls}${x.chk ? ' chk' : ''}" style="--x:${off};--c:${x.L.c}"><a href="${x.L.href}#${x.t.k}">${now ? '<span class="start">Start</span>' : ''}<span class="nb" aria-hidden="true">${ico}</span><span class="nl"><b>${esc(short(x.t.name))}</b><small>${x.chk ? 'Checkpoint · ' : ''}${esc(short(x.L.en || x.L.ru))}${x.n && x.pct != null ? ` · ${x.pct}%` : ''}</small></span></a></li>`;
      }).join('')}</ol></section>`;
    }).join('')}</div>`;
  }
  document.addEventListener('toggle', e => { const d = e.target; if (!d.id || !d.id.startsWith('cu-')) return; d.open ? OPEN.add(d.id) : OPEN.delete(d.id); LS.set('hub-open-lines', [...OPEN]); }, true);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-cu]'); if (!a || !K || !window.GRCourseBar) return;
    const u = K.UNITS.find(x => x.id === a.dataset.cu); if (!u) return;
    const c = K.unitCtx(u, new URL('./', location.href).href); c.cur = +a.dataset.ck; GRCourseBar.put(c);
    const st = K.unitSteps(u)[+a.dataset.ck]; if (st && st.kind === 'dialog') K.markStep(u.id, st.kind);
  });
  document.addEventListener('toggle', e => { const d = e.target; if (d.id !== 'allx') return; d.open ? OPEN.add('allx') : OPEN.delete('allx'); LS.set('hub-open-lines', [...OPEN]); }, true);

  // ---------- course languages: Today · Units · Grammar · Review · Me ----------
  const LVC = { A1: '#2e9d5b', A2: '#1f86c4', B1: '#7356c9', B2: '#d0662a', C1: '#c23a5a', C2: '#3d4a57' };
  const unitNo = u => K.UNITS.indexOf(u) + 1;
  // everything due for review, as one queue (the Review tab, and the Review step on Today)
  // Everything that is due now, as one queue (the Review tab, and the Review row on Today). Each kind is counted the way the page it
  // opens counts it, so a number here is always what you find there. Forgotten flashcards are already among the cards due
  // (they come back as relearning cards); old mistakes you can practise any time are listed separately (reviewExtras).
  function reviewQueue(v) {
    const rv = reviews(), m = mistakes(), today = C.dkey(), out = [];
    const mixDone = H.read + 'done-' + (H.code === 'ru' ? 'mix' : H.code + '-mix');
    if (rv.L) out.push({ k: 'gram', n: rv.L, short: plural(rv.L, 'grammar rule'), title: `${plural(rv.L, 'grammar rule')} due`, why: 'Spaced repetition: one fresh sentence per rule', href: 'mix/', keys: [mixDone] });
    if (m.g && LS.get(MKEY, '') !== today) out.push({ k: 'mis', n: m.g, short: plural(m.g, 'mistake'), title: `${plural(m.g, 'grammar mistake')} to put right`, why: 'Sentences you got wrong, until you get them right', href: 'mix/#mistakes', keys: [MKEY] });
    if (v.due) out.push({ k: 'cards', n: v.due, short: plural(v.due, 'flashcard'), title: `${plural(v.due, 'flashcard')} due`, why: 'Words that are due now, including any you forgot', href: VOC.href + '#study', keys: [H.read + 'done-cards'] });
    if (CHAL && rv.C) out.push({ k: 'chal', n: rv.C, short: plural(rv.C, 'harder task'), title: `${plural(rv.C, 'harder task')} due`, why: 'Kinds of task that come back today', href: CHAL.href + '#due', keys: [H.read + 'done-' + CHAL.id] });
    if (SENT && rv.S) out.push({ k: 'sent', n: rv.S, short: plural(rv.S, 'sentence'), title: `${plural(rv.S, 'sentence')} due`, why: 'Whole sentences that come back today', href: SENT.href + '#due', keys: [H.read + 'done-' + SENT.id] });
    return out;
  }
  // mistakes you can go over whenever you like: not due, so not counted on Today
  function reviewExtras() {
    const m = mistakes(), out = [];
    if (m.g && LS.get(MKEY, '') === C.dkey()) out.push({ n: m.g, title: `${plural(m.g, 'grammar mistake')} still open`, why: 'You went over them today; they stay until you get them right', href: 'mix/#mistakes' });
    if (m.f) out.push({ n: m.f, title: `${plural(m.f, 'word')} you forgot before`, why: 'Extra practice; their schedule doesn’t change', href: VOC.href + '#study=miss' });
    if (m.n && GENUS) out.push({ n: m.n, title: GENUS.practice === 'harmony' ? `${plural(m.n, 'ending')} to repeat` : `${m.n} noun${m.n === 1 ? '' : 's'} to repeat`, why: GENUS.practice === 'harmony' ? 'Endings you got wrong' : 'der · die · das you got wrong', href: GENUS.href + '#repeat' });
    return out;
  }
  const lessonsToReview = () => K.UNITS.flatMap(u => u.lessons).map(K.lessonState).filter(x => x.review);
  function savePlan(steps, home) {
    try { sessionStorage.setItem('gr-session-plan', JSON.stringify({ home: new URL(home, location.href).href, steps: steps.map(x => ({ t: x.title, h: new URL(withS(x.href), location.href).href, k: x.keys || [] })) })); } catch (e) {}
  }
  // Today for course languages: three rows, each done by a rule you can see.
  //   Review: done when nothing is due now (the counts are those of the pages it opens).
  //   Your unit: done for today once you've finished any unit step or lesson part today (GRCourse.movedToday); it always shows the unit's next step.
  //   Read: done when today's text is read.
  // The saved plan (savePlan) lists the same things in the same order, review split into its parts, so the "Next" box
  // at the end of a step (GRSession.offer) leads through exactly what Today shows.
  function courseToday(est, v) {
    const lvl = level(), placed = LS.get(H.placedKey, null), anyBadge = Object.keys(K.badges()).length;
    const fresh = !placed && est.answers < 40 && !anyBadge;
    const u = K.currentUnit(lvl), S = u && K.unitState(u), nx = S && S.next;
    const q = reviewQueue(v);
    const today = C.dkey(), done = k => LS.get(k, '') === today;
    const rows = [], plan = [];
    if (q.length) { rows.push({ title: 'Review', why: q.map(x => x.short).join(' · '), href: q[0].href, done: false }); q.forEach(x => plan.push({ title: x.title, href: x.href, keys: x.keys })); }
    else rows.push({ title: 'Review', why: 'Nothing due right now', href: '#review', done: true });
    if (fresh) { rows.push({ title: 'Find your level', why: 'A short placement test, so the course starts at the right unit', href: 'placement/', done: false }); plan.push({ title: 'Find your level', href: 'placement/', keys: [] }); }
    if (u && nx) {
      const moved = K.movedToday(), nxT = `${nx.kind === 'lesson' ? `Lesson ${K.NUM[nx.id]}: ` : ''}${nx.kind === 'words' ? `Words: ${u.words.label}` : nx.kind === 'read' && TEXTS.find(x => x.id === nx.id) ? `Read: ${TEXTS.find(x => x.id === nx.id).title}` : nx.title}`;
      rows.push({ title: `Unit ${unitNo(u)} · ${nxT}`, why: moved ? `You moved on today ✓ · ${S.done} of ${S.total} steps · carry on if you like` : `${u.title} · ${S.done} of ${S.total} steps`, href: K.stepHref(u, nx), done: moved, keep: true, unit: u, k: S.steps.indexOf(nx), lang: nx.kind === 'lesson' || nx.kind === 'read' ? H.code : '' });
      if (!moved) plan.push({ title: `Unit ${unitNo(u)} · ${nxT}`, href: K.stepHref(u, nx), keys: [K.P + 'course-day'] });
    }
    // Listen & speak: 8 sentences from the mix, every day (hear four, say four)
    { const sp = speakStep(k => done(H.read + 'done-' + k)); rows.push(sp); if (!sp.done) plan.push({ title: sp.title, href: sp.href, keys: sp.keys }); }
    // today's text: read today (it stays ticked), or the next one that isn't your unit's own text (that one is a unit step)
    const readToday = LS.get(H.read + 'read-today', null), tt = readToday && readToday.day === today && TEXTS.find(x => x.id === readToday.id) || nextText(u && u.read);
    if (READ && tt) {
      const rd = readDone()[tt.id] !== undefined;
      if (!rd) LS.set(H.read + 'read-today', { day: today, id: tt.id });
      rows.push({ title: `Read: ${tt.title}`, why: `${tt.lv} · ${tt.en}${tt.culture ? ' · with a culture note' : ''}`, href: `reader/#t=${encodeURIComponent(tt.id)}`, done: rd, lang: H.code });
      if (!rd) plan.push({ title: `Read: ${tt.title}`, href: `reader/#t=${encodeURIComponent(tt.id)}`, keys: [H.read + 'done-read'] });
    }
    const nDone = rows.filter(x => x.done).length, first = rows.find(x => !x.done);
    savePlan(plan, '#today');
    if (window.GR_BADGE) window.GR_BADGE(rows.length - nDone);
    $('sess').innerHTML = `<div class="shead"><b>Today</b><span>${nDone === rows.length ? 'All done ✓' : `${nDone} of ${rows.length} done`}</span></div>
<ol class="steps">${rows.map((x, i) => `<li><a class="step${x.done ? ' done' : ''}${x.keep ? ' keep' : ''}${x === first ? ' now' : ''}" href="${x.href.startsWith('#') ? x.href : withS(x.href)}"${x.unit ? ` data-cu="${x.unit.id}" data-ck="${x.k}"` : ''}><span class="ck">${x.done ? '✓' : i + 1}</span><span class="nt"><b ${x.lang && !(window.GR_L && GR_L.rtl) ? `lang="${x.lang}"` : ''}>${esc(x.title)}</b><small>${esc(x.why)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ol>
${first ? `<a class="hbtn" href="${withS(first.href)}"${first.unit ? ` data-cu="${first.unit.id}" data-ck="${first.k}"` : ''}>${nDone ? 'Next step' : 'Start'}</a>` : `<p class="sdone">That’s today done. ${u && nx ? `<a href="${withS(K.stepHref(u, nx))}" data-cu="${u.id}" data-ck="${S.steps.indexOf(nx)}">Keep going with Unit ${unitNo(u)}</a>` : 'Well done!'}</p>`}
${u ? `<a class="unow" href="course/#${u.id}" style="--u:${LVC[u.lv]}"><span class="ueb">Your unit · ${u.lv}</span><b>Unit ${unitNo(u)}: ${esc(u.title)}</b><span class="ubar" aria-hidden="true"><i style="width:${Math.round(S.done / S.total * 100)}%"></i></span><small>${S.done} of ${S.total} steps · ${esc(u.can)}</small></a>` : ''}`;
  }
  // the Course tab: levels → units (the current one open) → every step of the unit in order, lessons with their topic area
  const STEPICO = { words: 'Aa', read: '¶', dialog: '“”', pron: '◉', write: '✎' };
  const STEPKIND = { words: 'Words', read: 'Reading', dialog: 'Dialogue', pron: 'Pronunciation', write: 'Writing' };
  function unitsTab(lvl) {
    const cur = K.currentUnit(lvl), b = K.badges();
    const groups = []; K.UNITS.forEach(u => { const g = u.lv === 'C2' ? 'C1' : u.lv; let G = groups.find(x => x.lv === g); if (!G) groups.push(G = { lv: g, units: [] }); G.units.push(u); });
    const stepRow = (u, S, x, k) => {
      const now = u === cur && x === S.next, href = K.stepHref(u, x), data = `data-cu="${u.id}" data-ck="${k}"`;
      if (x.kind === 'lesson') {
        const st = x.state, a = K.areaOf(x.id);
        const pill = now ? '<span class="gst now">Next</span>' : st.review ? '<span class="gst rev">Review</span>' : x.done ? '<span class="gst st-good">Done</span>' : st.partsOk ? `<span class="gst">${st.partsOk} of ${st.nParts}</span>` : '';
        return `<li><a class="grow s-${x.done ? 'good' : 'new'}${now ? ' now' : ''}" href="${href}" ${data}><span class="gn" aria-hidden="true">${x.done ? '✓' : K.NUM[x.id]}</span><span class="gt"><b>${esc(x.title)}</b><small>Lesson ${K.NUM[x.id]}${a ? ` · ${esc(a.short)}` : ''}</small></span>${pill}</a></li>`;
      }
      if (x.kind === 'check') return `<li><a class="grow chk${b[u.id] ? ' s-mastered' : ''}${now ? ' now' : ''}" href="${href}" ${data}><span class="gn" aria-hidden="true">${b[u.id] ? u.badge.icon : '★'}</span><span class="gt"><b>Checkpoint</b><small>${b[u.id] ? `Passed · ${b[u.id].pct}% · ${esc(u.badge.name)}` : `Earn the “${esc(u.badge.name)}” badge`}</small></span>${now ? '<span class="gst now">Next</span>' : ''}</a></li>`;
      const t = x.kind === 'read' ? TEXTS.find(y => y.id === x.id) : null;
      return `<li><a class="grow side s-${x.done ? 'good' : 'new'}${now ? ' now' : ''}" href="${href}" ${data}><span class="gn" aria-hidden="true">${x.done ? '✓' : STEPICO[x.kind] || '•'}</span><span class="gt"><b ${t ? `lang="${H.code}"` : ''}>${esc(t ? t.title : x.kind === 'words' ? u.words.label : x.title)}</b><small>${STEPKIND[x.kind] || ''}${t && t.culture ? ' · with a culture note' : ''}</small></span>${now ? '<span class="gst now">Next</span>' : x.done ? '<span class="gst st-good">Done</span>' : ''}</a></li>`;
    };
    put('units', `<div class="gpath">${groups.map(G => {
      const passed = G.units.filter(u => b[u.id]).length;
      return `<section class="glv" style="--u:${LVC[G.lv]}" aria-label="${G.lv}">
<header class="glvh"><span class="glvb">${G.lv === 'C1' ? 'C1+' : G.lv}</span><span><b>${esc(lvName(G.lv))}</b><small>Units ${unitNo(G.units[0])}–${unitNo(G.units[G.units.length - 1])} · ${passed} of ${G.units.length} passed</small></span></header>
${G.units.map(u => {
        const S = K.unitState(u), now = u === cur, open = now || OPEN.has('cu-' + u.id);
        return `<details class="gunit cu${now ? ' is-cur' : ''}${b[u.id] ? ' is-passed' : ''}" id="cu-${u.id}"${open ? ' open' : ''}><summary class="cuh"><span class="cun" aria-hidden="true">${b[u.id] ? u.badge.icon : unitNo(u)}</span><span class="cut"><span class="ueb">Unit ${unitNo(u)}${now ? ' · continue here' : b[u.id] ? ' · passed' : ''}</span><b>${esc(u.title)}</b><small>${esc(u.can)}</small><span class="ubar" aria-hidden="true"><i style="width:${Math.round(S.done / S.total * 100)}%"></i></span></span><span class="cuc">${S.done}/${S.total}</span></summary>
<ol class="glist">${S.steps.map((x, k) => stepRow(u, S, x, k)).join('')}</ol>
<a class="cuopen" href="course/#${u.id}">Unit page →</a></details>`;
      }).join('')}</section>`;
    }).join('')}</div>`);
    const lib = [
      ['reader/', 'Read & listen', `${TEXTS.length} graded texts and your own: tap any word, hear every sentence`],
      [PB && PB.href, 'Phrasebook', 'Everyday situations: phrases and dialogues'],
      [WRITE && WRITE.href, 'Writing tasks', 'Messages, emails and essays with model answers'],
      ['pronunciation/', 'Pronunciation', 'Sounds, stress and speaking'],
      [VOC.href, 'Flashcards', `${VOC.total} words with spaced repetition`],
      ['dictionary/', 'Dictionary', 'Every word, searchable'],
      [CLOZE && CLOZE.href, 'Words in context', 'Choose the word that fits'],
      [GENUS && GENUS.href, 'der · die · das', 'Noun genders'],
      ['grammar/', 'Grammar guide', 'Every rule explained']
    ].filter(x => x[0]);
    put('library', lib.map(([h, t, w]) => `<li><a class="nx" href="${h}"><span class="nt"><b>${esc(t)}</b><small>${esc(w)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join(''));
  }
  function reviewTab(v) {
    const q = reviewQueue(v), dueN = q.reduce((a, x) => a + x.n, 0), lr = lessonsToReview();
    const row = x => `<li><a class="nx" href="${x.href}"><span class="nd">${x.n}</span><span class="nt"><b>${esc(x.title)}</b><small>${esc(x.why)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`;
    put('rev', `<div class="panel revtop"><p class="lvbig">${dueN}</p><p>${dueN ? `${dueN === 1 ? 'thing' : 'things'} to review now: ${esc(q.map(x => x.short).join(', '))}. Spaced repetition brings each rule, word and mistake back just before you forget it.` : 'Nothing due right now. New reviews appear as rules and words come due.'}</p>${dueN ? '<button class="hbtn" id="revgo" type="button">Start the review</button>' : ''}</div>
${q.length ? `<ul class="nxl">${q.map(row).join('')}</ul>` : ''}
${(() => { const ex = reviewExtras(); return ex.length ? `<h3 class="sh">Mistakes to practise any time</h3><ul class="nxl">${ex.map(row).join('')}</ul>` : ''; })()}
${lr.length ? `<h3 class="sh">Lessons to refresh</h3><ul class="nxl">${lr.slice(0, 6).map(x => `<li><a class="nx" href="course/#${x.id}"><span class="nd">↻</span><span class="nt"><b>Lesson ${x.num}: ${esc(K.LESSONS[x.id].t)}</b><small>${x.due ? `${plural(x.due, 'rule')} due` : 'Not practised for a month'}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ul>` : ''}
<h3 class="sh">Practise any time</h3><ul class="nxl">${[['mix/', 'Daily mix', 'Your weakest grammar, about 10 minutes'], CLOZE && [CLOZE.href, 'Words in context', 'Your words in sentences'], [VOC.href, 'Flashcards', 'All decks'], ['analysis/', 'Mistake notebook', 'What goes wrong, and why']].filter(Boolean).map(([h, t, w]) => `<li><a class="nx" href="${h}"><span class="nt"><b>${t}</b><small>${w}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ul>`);
    const go = $('revgo'); if (go) go.onclick = () => { savePlan(q, '#review'); location.href = withS(q[0].href); };
  }
  // the Read tab: the Read & listen library (shared/lr.js), then the other things to do with texts
  function readTab() {
    if (!window.GRLR || !$('lrlib')) return;
    put('lrlib', GRLR.libraryHTML({ base: 'reader/', level: GRLR.level() }));
    put('lrmore', [[READ && READ.href, 'Dictation and speaking', 'Write what you hear, or read a text aloud and get it checked'], [PB && PB.href, 'Phrasebook', 'Everyday situations: phrases and dialogues'], [WRITE && WRITE.href, 'Writing tasks', 'Messages, emails and essays with model answers'], ['pronunciation/', 'Pronunciation', 'Sounds, stress and speaking']]
      .filter(x => x[0]).map(([h, t, w]) => `<li><a class="nx" href="${h}"><span class="nt"><b>${esc(t)}</b><small>${esc(w)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join(''));
  }
  function badgesPanel() {
    const b = K.badges(), n = Object.keys(b).length;
    put('badges', `<h4>${n ? `${n} of ${K.UNITS.length} earned` : 'Pass a unit’s checkpoint to earn its badge'}</h4><div class="bgrid">${K.UNITS.map(u => `<a class="bdg${b[u.id] ? ' got' : ''}" href="${b[u.id] ? 'course/#' + u.id : 'checkpoint/#' + u.id}" title="${esc(u.badge.name)}"><span aria-hidden="true">${u.badge.icon}</span><small>${esc(u.badge.name)}</small></a>`).join('')}</div>`);
  }

  // ---------- this week: days, answers, words and lessons, against last week ----------
  // Words and lessons have no learned-on date, so the totals are snapshotted at the first visit of each week (<P>week);
  // when a new week starts, the old week's final numbers are kept as "last week".
  function monday(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function weekStats(v) {
    const now = new Date(), mon = monday(now), wk = C.dkey(mon), log = LS.get('gr-log', {});
    const solidN = K ? K.UNITS.flatMap(u => u.lessons).filter(id => K.solid(K.lessonState(id).st)).length : 0;
    const totals = { words: v.learned, lessons: solidN, badges: K ? Object.keys(K.badges()).length : 0 };
    const sumLog = (from, days) => { let a = 0, d = 0; const x = new Date(from); for (let i = 0; i < days; i++) { const e = log[C.dkey(x)]; const n = e ? (e.a || 0) + (e.c || 0) : 0; a += n; if (n) d++; x.setDate(x.getDate() + 1); } return { a, d }; };
    let W = LS.get(H.read + 'week', null);
    if (!W || W.wk !== wk) {   // a new week: close the old one and start counting
      const last = W ? { wk: W.wk, words: Math.max(0, totals.words - W.start.words), lessons: Math.max(0, totals.lessons - W.start.lessons), badges: Math.max(0, totals.badges - W.start.badges) } : null;
      W = { wk, start: totals, last }; LS.set(H.read + 'week', W);
    }
    const days = Math.floor((now - mon) / 86400000) + 1, cur = sumLog(mon, days), prevMon = new Date(mon); prevMon.setDate(prevMon.getDate() - 7);
    const prev = sumLog(prevMon, 7);
    return { wk, days, answers: cur.a, practised: cur.d, words: Math.max(0, totals.words - W.start.words), lessons: Math.max(0, totals.lessons - W.start.lessons), badges: Math.max(0, totals.badges - W.start.badges),
      last: Object.assign({ answers: prev.a, practised: prev.d }, W.last || {}), first: !W.last && W.start === totals };
  }
  function weekPanel(v) {
    const box = $('week'); if (!box) return;
    const w = weekStats(v), mon = monday(new Date()), sun = new Date(mon); sun.setDate(sun.getDate() + 6);
    const fmt = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const diff = (a, b) => b == null ? '' : a > b ? `<i class="up">▲ ${a - b}</i>` : a < b ? `<i class="dn">▼ ${b - a}</i>` : a ? '<i>same as last week</i>' : '';
    const cell = (n, label, cmp) => `<div><b>${n}</b><span>${label}</span>${cmp || ''}</div>`;
    box.innerHTML = `<div class="wkhead"><h4>This week</h4><small>${fmt(mon)} – ${fmt(sun)}</small></div>
<div class="wkgrid">${cell(`${w.practised}<small>/7</small>`, 'days practised', diff(w.practised, w.last.practised))}${cell(w.answers, 'answers', diff(w.answers, w.last.answers))}${cell(w.words, 'words learned', w.last.words != null ? diff(w.words, w.last.words) : '')}${K ? cell(w.lessons, 'lessons solid', w.last.lessons != null ? diff(w.lessons, w.last.lessons) : '') : ''}</div>
<p class="note">${w.badges ? `${plural(w.badges, 'badge')} earned this week. ` : ''}${w.last.answers || w.last.practised ? `Last week: ${w.last.practised} days, ${w.last.answers} answers${w.last.words != null ? `, ${w.last.words} words` : ''}${K && w.last.lessons != null ? `, ${plural(w.last.lessons, 'lesson')}` : ''}. ` : 'Nothing logged last week. '}<a href="review/">Weekly review →</a></p>`;
    return w;
  }
  // once at the start of a week, Today shows how last week went
  function lastWeekCard(w) {
    if (!w || !w.last || w.last.answers == null || LS.get(H.read + 'week-seen', '') === w.wk || (!w.last.answers && !w.last.words)) return '';
    return `<div class="lastwk" id="lastwk"><div><b>Last week</b><small>${w.last.practised} day${w.last.practised === 1 ? '' : 's'} · ${w.last.answers} answers${w.last.words ? ` · ${w.last.words} words learned` : ''}${K && w.last.lessons ? ` · ${plural(w.last.lessons, 'lesson')} solid` : ''}</small></div><button type="button" class="lwx" aria-label="Dismiss" data-wk="${w.wk}">✕</button></div>`;
  }
  function remCard() {
    if (LS.get('gr-reminder', null) || LS.get(H.read + 'rem-no', false)) return '';
    const days = Object.keys(LS.get('gr-log', {})).length; if (days < 2) return '';
    return `<div class="lastwk remc"><div><b>Practise at the same time every day?</b><small>Add a daily reminder to your phone’s calendar</small></div><a class="hbtn sm" href="#reminder">Set it</a><button type="button" class="lwx" aria-label="Not now" data-remno="1">✕</button></div>`;
  }

  // ---------- reported questions (GRReport in progress.js): list them and send them as one GitHub issue ----------
  function reportsPanel() {
    if (!window.GRReport) return;
    let box = $('reports');
    if (!box) {   // placed just above Settings on the Me / Progress tab
      const tab = $('t-me') || $('t-progress'); if (!tab) return;
      const anchor = [...tab.querySelectorAll('h3.sh')].find(h => /^Settings/.test(h.textContent)); if (!anchor) return;
      box = document.createElement('section'); box.id = 'reports'; box.className = 'reports'; anchor.before(box);
    }
    const list = GRReport.get(), lab = Object.fromEntries(GRReport.REASONS);
    box.hidden = !list.length; if (!list.length) { box.innerHTML = ''; return; }
    box.innerHTML = `<h3 class="sh">Reported questions</h3><div class="panel"><p>${plural(list.length, 'question')} you flagged while practising. Send them and they get checked and fixed.</p>
<ul class="replist">${list.slice(-5).reverse().map(r => `<li><b lang="${H.code}">${esc(r.sentence)}</b><small>${esc(lab[r.reason] || r.reason)}${r.note ? ' · ' + esc(r.note) : ''}</small></li>`).join('')}</ul>${list.length > 5 ? `<p class="note">and ${list.length - 5} more</p>` : ''}
<div class="repbtns"><button type="button" class="btn" id="repclear">Clear</button><a class="btn go" id="repsend" href="${GRReport.issueUrl(list)}" target="_blank" rel="noopener">Send ${list.length > 1 ? 'all ' + list.length : 'it'}</a></div>
<p class="note">Opens a new issue on GitHub with the questions filled in. Clear them here once it’s sent.</p></div>`;
    $('repclear').onclick = () => { if (confirm('Clear the reported questions on this device?')) { GRReport.set([]); reportsPanel(); } };
  }

  document.addEventListener('click', e => {
    const x = e.target.closest('.lwx'); if (!x) return;
    if (x.dataset.wk) LS.set(H.read + 'week-seen', x.dataset.wk); if (x.dataset.remno) LS.set(H.read + 'rem-no', true);
    const c = x.closest('.lastwk'); if (c) c.remove();
  });

  // ---------- tabs ----------
  const TABS = K ? ['today', 'course', 'read', 'review', 'me'] : ['today', 'grammar', 'words', 'reading', 'progress'];
  const ALIAS = K ? { progress: 'me', words: 'review', reading: 'read', units: 'course', grammar: 'course' } : { read: 'reading' };
  function show(t, scroll) {
    const sub = { account: 'fold-acct', goal: 'fold-goal', settings: 'fold-data', 'progress-settings': 'fold-data', reminder: 'fold-rem' }[t];
    if (ALIAS[t]) t = ALIAS[t];
    if (sub) { t = K ? 'me' : 'progress'; const f = $(sub); if (f) { f.open = true; setTimeout(() => f.scrollIntoView({ block: 'start' }), 50); } }
    if (!TABS.includes(t)) t = 'today';
    TABS.forEach(k => { $('t-' + k).hidden = k !== t; const b = document.querySelector(`.tabs [data-tab="${k}"]`); if (b) b.setAttribute('aria-current', k === t ? 'page' : 'false'); });
    if (scroll) window.scrollTo(0, 0);
  }
  addEventListener('hashchange', () => show(location.hash.slice(1), true));

  // ---------- draw ----------
  function draw() {
    const est = C.estimate(GRAM); C.logLevel(est); C.snapshot(GRAM.concat(PRAC));
    const pf = C.profile(), td = C.today(), sk = C.streak(), v = vocab(), fr = Math.min(1, td.done / td.goal), R = 15, LN = 2 * Math.PI * R;
    $('me').innerHTML = `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${R}" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="18" cy="18" r="${R}" fill="none" stroke="var(--ok)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${LN}" stroke-dashoffset="${LN * (1 - fr)}" transform="rotate(-90 18 18)"/><text x="18" y="22.5" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">${esc((pf.name || H.me).slice(0, 1).toUpperCase())}</text></svg>`;
    $('me').title = `Progress · today ${td.done} of ${td.goal}`;

    // Today
    const last = lastPlace(), sg = suggestions(est);
    let hero;
    if (last) hero = `<a class="hero" href="${last.href}" style="--c:${last.c}"><span class="nd">${esc(last.n)}</span><span class="ht"><span class="eyebrow">Continue · ${ago(last.at)}</span><b lang="${H.code}">${esc(last.title)}</b><small>${last.detail ? `<span lang="${H.code}">${esc(last.detail)}</span>` : esc(last.note || last.en)}</small></span><span class="hbtn" aria-hidden="true"><span>Continue</span></span></a>`;
    else hero = '';   // nothing to continue yet: today's session comes first
    { const he = put('hero', hero); if (he) he.hidden = !hero; }
    const lastHref = last && last.href.split('#')[0];
    const rest = sg.filter(x => !lastHref || x.href.split('#')[0] !== lastHref).slice(0, 3);
    const ss = session(v), nDone = ss.filter(x => x.done).length, nxt = ss.find(x => !x.done);
    if (!K) {
      try { sessionStorage.setItem('gr-session-plan', JSON.stringify({ home: new URL('#today', location.href).href, steps: ss.map(x => ({ t: x.title, h: new URL(withS(x.href), location.href).href, k: x.keys })) })); } catch (e) {}
      if (!nxt) try { sessionStorage.removeItem('gr-session'); } catch (e) {}
      if (window.GR_BADGE) window.GR_BADGE(ss.length - nDone);
    }
    if (K) courseToday(est, v); else $('sess').innerHTML = `<div class="shead"><b>Today’s session</b><span>${nDone} of ${ss.length} done</span></div>
<ol class="steps">${ss.map((x, i) => `<li><a class="step${x.done ? ' done' : ''}${x === nxt ? ' now' : ''}" href="${withS(x.href)}"><span class="ck">${x.done ? '✓' : i + 1}</span><span class="nt"><b ${x.lang && !(window.GR_L && GR_L.rtl) ? `lang="${x.lang}"` : ''}>${esc(x.title)}</b><small>${esc(x.why)}</small></span><span class="chev" aria-hidden="true"></span></a>${x.m ? mExtra(x.m) : ''}</li>`).join('')}</ol>
${nxt ? `<a class="hbtn" href="${withS(nxt.href)}">${nDone ? 'Next step' : 'Start the session'}</a>` : '<p class="sdone">All done for today. Well done!</p>'}`;
    $('goal').innerHTML = `<div class="gtxt"><b>${td.met ? 'Daily goal reached' : `${td.done} of ${td.goal}`}</b><span>${td.met ? `${td.done} answers today` : 'answers today'}</span></div><div class="gbar"><i style="width:${Math.round(fr * 100)}%"></i></div><div class="gstreak"><b>${sk.now}</b><span>day streak</span></div>`;
    const inSession = h => ['mix/', VOC.href, READ && READ.href, CLOZE && CLOZE.href].includes(h.split('#')[0]);
    const extra = rest.filter(x => !inSession(x.href)).slice(0, 2);
    if ($('sugs')) { $('sugs').innerHTML = extra.map(sugItem).join(''); $('sugh').hidden = !extra.length; }

    // Grammar
    const lvl = level();
    $('lvnote').innerHTML = lvl === 'all'
      ? 'Set to <b>All</b>: exercises show every level, and Recommended rounds start from the level the app estimates from your answers. Pick a level to focus on it. The path below always shows every level; your level’s unit is marked.'
      : `Set to <b>${lvl}</b>. This is used by: grammar exercises (only ${lvl} questions, plus the next level in Recommended rounds once ${lvl} is solid), the daily mix and Today’s session, new flashcards (only ${lvl} words), and the next text to read.`;
    $('lvrow').innerHTML = `<button data-l="all" aria-pressed="${lvl === 'all'}">All</button>` + (window.CEFR || []).map(l => `<button data-l="${l.code}" aria-pressed="${lvl === l.code}">${l.code}</button>`).join('');
    const order = H.groups.map(g => g[0]);
    const byType = H.groups.map(([k, name]) => { const ls = GRAM.filter(L => L.group === k); return ls.length ? `<h3 class="sh">${esc(name)}</h3><div class="cards">${ls.map(lineCard).join('')}</div>` : ''; }).join('') +
      (GRAM.some(L => !order.includes(L.group)) ? `<div class="cards">${GRAM.filter(L => !order.includes(L.group)).map(lineCard).join('')}</div>` : '');
    put('gram', (K ? '' : path(est, lvl)) + `<details class="fold allx" id="allx"${OPEN.has('allx') ? ' open' : ''}><summary>All exercises by type <small>every topic and subtopic</small></summary><div class="foldin">${byType}</div></details>`);
    put('skills', SKILLS.map(L => pracCard(L)).join(''));

    // Words: what is done and what is left
    {
      const allIds = [], srs = LS.get(H.vp + 'srs', {}), byId = {};
      Object.entries(srs).forEach(([k, s]) => { const id = k.split('|')[0]; (byId[id] = byId[id] || []).push(s); });
      const cls = Object.values(byId).map(a => a.some(s => s.q === 'relearn') ? 'r' : a.some(s => s.q === 'review') ? 'k' : 'p');
      const fcLearned = cls.filter(c => c === 'k').length, fcLapsed = cls.filter(c => c === 'r').length, fcStarted = cls.length;
      const row = (name, href, segs, foot) => { const tot = segs.reduce((a, s) => a + s[1], 0) || 1; return `<a class="ws" href="${href}"><span class="wsh"><b>${name}</b><span class="wsn">${segs.map(s => `<span class="${s[2]}"><b>${s[1]}</b> ${s[0]}</span>`).join('')}</span></span><span class="wsbar">${segs.map(s => `<i class="${s[2]}" style="flex:${s[1]}"></i>`).join('')}</span>${foot ? `<span class="wsf">${foot}</span>` : ''}</a>`; };
      let html = row('Flashcards', VOC.href, [['learned', fcLearned, 'k'], ['learning', Math.max(0, fcStarted - fcLearned - fcLapsed), 'p'], ['to relearn', fcLapsed, 'r'], ['not started', Math.max(0, VOC.total - fcStarted), 'n']],
        v.due ? `<b>${v.due} due today</b>` : '');
      if (GENUS) {
        const bx = LS.get(H.read + (GENUS.practice === 'harmony' ? 'uyum' : 'genus') + '-box', {}), vals = Object.values(bx);
        const known = vals.filter(b => b >= 3).length, rep = vals.filter(b => b === 0).length, prac = vals.length - known - rep;
        html += row(GENUS.ru, GENUS.href, [['known', known, 'k'], ['practising', prac, 'p'], ['to repeat', rep, 'r'], ['not seen', Math.max(0, GENUS.total - vals.length), 'n']], '');
      }
      const wi = `<p><b>Flashcards:</b> learned = passed the learning steps. A card you forget goes back to relearning.</p>${GENUS ? `<p><b>${esc(GENUS.ru)}:</b> known = right 3 times in a row. ${GENUS.practice === 'harmony' ? 'Endings' : 'Nouns'} you get wrong come back about 8 times as often.</p>` : ''}`;
      put('wstats', `${K ? '' : `<h3 class="sh ihead">Your words ${ib('winfo', 'What the numbers mean')}</h3>`}${ibox('winfo', wi)}${html}`);
    }
    const dictN = LS.get(H.vp + 'custom', []).length;
    if ($('words')) $('words').innerHTML = `<a class="lc" href="${VOC.href}" style="--c:${VOC.c}"><span class="lch"><span class="nd">${VOC.n}</span><span class="lt"><b>Flashcards</b><small>Spaced repetition, like Anki</small></span><span class="chev" aria-hidden="true"></span></span>
<span class="bar" aria-hidden="true"><i class="mastered" style="flex:${v.learned}"></i><i class="started" style="flex:${Math.max(0, v.started - v.learned)}"></i><i style="flex:${Math.max(1, VOC.total - v.started)}"></i></span><span class="lf">${v.due ? `<b class="due">${v.due} due today</b> · ` : ''}${v.learned} learned · ${v.started} started · ${VOC.total} in the decks</span></a>` +
      simpleCard((H.code === 'ru' ? '' : '../') + 'en/vocabulary/', '#7b5ea7', 'Aa', 'English vocabulary', 'Imported vocabulary · definitions and spaced repetition', '22 words') +
      simpleCard('dictionary/', '#7b5ea7', 'Aa', 'Dictionary', 'Every word, searchable', `${VOC.total + dictN} words${dictN ? ` · ${dictN} of your own` : ''}`) +
      (CLOZE ? pracCard(CLOZE, `${CLOZE.total} sentences · learning words first`) : '') +
      (GENUS ? pracCard(GENUS, GENUS.practice === 'harmony' ? `${GENUS.total} words · endings by vowel harmony` : `${GENUS.total} nouns · ending rules`) : '');

    // Reading
    const nt = nextText(), d = readDone(), my = LS.get(H.read + 'texts', []).length;
    if ($('rnext')) $('rnext').innerHTML = nt ? `<a class="hero slim" href="${READ.href}#t=${nt.id}" style="--c:${READ.c}"><span class="ht"><span class="eyebrow">Next text for you · ${nt.lv}</span><b lang="${H.code}">${esc(nt.title)}</b><small>${esc(nt.en)}</small></span><span class="hbtn" aria-hidden="true"><span>Read</span></span></a>` : '';
    if ($('reading')) $('reading').innerHTML = (window.GRLR ? simpleCard('reader/', READ.c, '¶', 'Read & listen', 'Tap any word for its meaning, hear every sentence', (() => { const c = GRLR.counts(); return c.known ? `${c.known} words known · ${c.learning} learning` : 'Like LingQ: words you know, words you’re learning'; })()) : '') + pracCard(READ, `${Object.keys(d).filter(k => TEXTS.some(t => t.id === k)).length} of ${TEXTS.length} texts done${my ? ` · ${my} of your own` : ''} · import your own`) + (WRITE ? pracCard(WRITE, `${Object.values(LS.get(H.read + 'writing', {})).filter(x => x.done).length} of ${WRITE.total} tasks done · model answers`) : '') + (PB ? pracCard(PB, `${PB.total} situations · phrases, dialogues, speaking`) : '');

    // Progress
    if (window.GRTree) GRTree.render($('tree'), sk.now, sk.best, td);
    const rI = est.reached ? ORDER.indexOf(est.reached) : -1, wI = est.working ? ORDER.indexOf(est.working) : -1, wp = est.working && est.per[est.working];
    $('lvl').innerHTML = `<div class="lvtop"><div><span class="eyebrow ihead">Grammar level ${ib('lvinfo', 'How the level is worked out')}</span><p class="lvbig${est.reached ? '' : ' lvnone'}">${est.reached || 'Not yet'}</p><small>${est.reached ? lvName(est.reached) : 'Answer a few rounds to get an estimate'}</small></div>
<div class="ladder2">${ORDER.map((c, i) => `<span class="${i <= rI ? 'done' : i === wI ? 'now' : ''}">${c}</span>`).join('')}</div></div>
${ibox('lvinfo', '<p>A level counts as reached when 70% of its grammar topics are good or mastered. A topic is mastered at 85% right over at least 8 answers, and good at 65%.</p>')}
${wp ? `<p class="note">Working on <b>${est.working}</b>: ${wp.solid} of ${wp.total} topics solid.</p>` : ''}`;
    const log = LS.get('gr-log', {}); let ans = 0, ok = 0; Object.values(log).forEach(x => { ans += x.a || 0; ok += x.ok || 0; });
    let topN = 0, mastN = 0; GRAM.forEach(L => { const ls = lineState(L); topN += L.topics.length; mastN += ls.mastered; });
    const dueAll = GRAM.concat(PRAC).reduce((a, L) => a + C.dueReviews(L.id).length, 0);
    $('nums').innerHTML = [[weekAnswers(), 'answers', 'last 7 days'], [ans ? Math.round(ok / ans * 100) + '%' : '—', 'right', `${ans} answers in all`], [v.learned, 'words learned', `${v.started} started`], [`${mastN}/${topN}`, 'topics mastered', 'grammar'], [dueAll, 'mistakes due', dueAll ? 'on Today' : 'all clear'], [Object.keys(d).length, 'texts read', `${READ ? TEXTS.length : 0} available`]]
      .map(([n, a, b]) => `<div><b>${n}</b><span>${a}</span><small>${b}</small></div>`).join('');
    const exams = LS.get(H.exams, []);
    $('plinks').innerHTML = [
      ['analysis/', 'Where you need help', est.answers >= 25 ? 'Your weak topics, typical mix-ups and a plan' : 'A diagnosis from all your answers'],
      ['review/', 'Weekly review', 'This week against last, and a plan'],
      [EXAM ? EXAM.href : 'exam/', `Mock exam · ${H.examName}`, exams[0] ? `Last: ${exams[0].level} · ${exams[0].pct}% ${exams[0].pass ? 'passed' : ''}` : 'Timed, A1 to C1'],
      ['placement/', 'Placement test', LS.get(H.placedKey, null) ? 'Retake it to update your level' : 'Find your level: an adaptive test, 3–5 minutes'],
      ...(K ? [['mix/#checkup', 'Check-up', 'Two questions from every topic the app knows least about']] : [])
    ].map(([h, t, s]) => `<li><a class="nx" href="${h}"><span class="nt"><b>${t}</b><small>${s}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join('');
    $('map').innerHTML = ORDER.filter(c => GRAM.some(L => L.topics.some(t => t.lv === c))).map(c => `<div class="mrow"><b>${c}</b><div class="chips">${GRAM.flatMap(L => { const s = C.stats(L.id); return L.topics.filter(t => t.lv === c).map(t => { const m = C.state(L.id, t.k, s); return `<a class="chip ${m.st === 'new' ? '' : m.st}" href="${L.href}#${t.k}" data-level="${c}">${esc(short(t.name))}</a>`; }); }).join('')}</div></div>`).join('');
    if (window.GRMe) window.GRMe.draw();
    if (K) { unitsTab(lvl); reviewTab(v); badgesPanel(); readTab(); }
    reportsPanel();
    const wkS = weekPanel(v);
    if (K && $('sess')) { const extra = lastWeekCard(wkS || weekStats(v)) + remCard(); if (extra) $('sess').insertAdjacentHTML('afterbegin', extra); }
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-level],a[data-set]'); if (!a) return;
    if (a.dataset.set) { LS.set(H.levelKey, a.dataset.set); if (a.getAttribute('href') === '#') { e.preventDefault(); draw(); } }
    else LS.set(H.levelKey, a.dataset.level);
  });
  $('lvrow').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; LS.set(H.levelKey, b.dataset.l); const v = LS.get(H.vp + 'settings', {}); v.levels = b.dataset.l === 'all' ? (window.CEFR || []).map(l => l.code) : [b.dataset.l]; LS.set(H.vp + 'settings', v); draw(); });
  const ls = $('langsel'); if (ls) ls.addEventListener('change', () => { LS.set('gr-lang', ls.value); location.href = ls.dataset[ls.value]; });
  window.GR_NO_TOAST = true;
  addEventListener('gr-progress-merged', draw);
  addEventListener('pageshow', e => { if (e.persisted) draw(); });

  // settings: appearance, backup, sync, install
  const box = document.querySelector('.themepick');
  if (box) { const cur = () => document.documentElement.dataset.theme || 'auto'; const mark = () => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.th === cur())); mark(); box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; window.GRSetTheme(b.dataset.th); mark(); }); }
  // accent colour, next to the theme: prompts, answers and highlights on every page
  if (box && window.GR_ACCENTS && !document.querySelector('.accpick')) {
    const A = window.GR_ACCENTS;
    box.insertAdjacentHTML('afterend', `<div class="accpick" role="radiogroup" aria-label="Accent colour"><span>Accent colour</span>${Object.keys(A).map(k => `<button type="button" role="radio" data-acc="${k}" aria-label="${k}" aria-checked="${GRAccent() === k}" style="--c:light-dark(${A[k][0]}, ${A[k][1]})"></button>`).join('')}</div>`);
    document.querySelector('.accpick').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (!b) return; GRSetAccent(b.dataset.acc); document.querySelectorAll('.accpick [data-acc]').forEach(x => x.setAttribute('aria-checked', x === b)); });
  }
  // sync status: a dot on the profile button, and a line on Today when something needs doing
  function syncUI() {
    const P2 = window.GRProgress, A = window.GRAccount, s = P2 && P2.status ? P2.status() : {}, a = A ? A.status() : { enabled: false };
    const st = !a.enabled ? '' : !a.signedIn ? 'off' : s.error ? 'err' : s.busy ? 'busy' : 'ok';
    $('me').dataset.sync = st;
    const bar = $('syncbar'), ago = s.last ? Math.round((Date.now() - s.last) / 60000) : null;
    if (st === 'err') { bar.hidden = false; bar.className = 'syncbar err'; bar.innerHTML = `<b>Progress isn’t syncing.</b> ${esc(s.error)} <a href="#account">Fix it</a>`; }
    else if (st === 'off') { bar.hidden = false; bar.className = 'syncbar'; bar.innerHTML = `Signed out on this ${matchMedia('(display-mode: standalone)').matches ? 'app' : 'browser'}: progress stays here only. <a href="#account">Sign in to sync</a>`; }
    else bar.hidden = true;
    $('me').title = st === 'ok' ? `Synced${ago !== null ? ago < 1 ? ' just now' : ` ${ago} min ago` : ''}` : st === 'off' ? 'Not signed in' : st === 'err' ? 'Sync problem' : 'Profile';
  }
  if (window.GRAccount) window.GRAccount.on(syncUI);
  const P = window.GRProgress;
  if (P && P.on) P.on(syncUI);
  if (P && P.available) {
    P.on(s => { $('sstate').textContent = s.error ? `sync problem: ${s.error}` : s.busy ? 'syncing…' : s.synced ? 'saved and synced' : 'saved on this device'; $('sync-off').hidden = s.synced; $('sync-on').hidden = !s.synced; });
    $('bexp').onclick = () => { P.exportFile(); $('bmsg').textContent = 'Backup downloaded.'; };
    $('bimp').onchange = async () => { const f = $('bimp').files[0]; if (!f) return; try { const ch = await P.importFile(f); $('bmsg').textContent = ch ? 'Progress restored.' : 'This device already had everything in that file.'; draw(); } catch (e) { $('bmsg').textContent = e.message || 'That file couldn’t be read.'; } $('bimp').value = ''; };
    $('bcon').onclick = async () => { const t = $('tok').value.trim(); if (!t) return; $('smsg').textContent = 'Connecting…'; try { await P.connect(t); $('tok').value = ''; $('smsg').textContent = 'Connected.'; draw(); } catch (e) { $('smsg').textContent = e.message; } };
    $('bsync').onclick = async () => { await P.sync(); draw(); };
    $('bdis').onclick = () => { P.disconnect(); $('smsg').textContent = 'This device no longer syncs through GitHub.'; };
  } else $('sstate').textContent = 'this browser is blocking saved data';
  let deferred = null; const instB = $('install');
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; instB.hidden = false; });
  instB.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; instB.hidden = true; });
  try { if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register(H.sw, H.code !== 'ru' ? { scope: '../' } : undefined).catch(() => {})); } catch (e) {}

  // ---------- offline: is everything on this device? ----------
  (function offline() {
    const st = $('offst'), msg = $('offmsg'), bar = $('offbar'), fill = $('offfill'), chk = $('offchk');
    if (!st) return;
    let checking = false, fetched;
    const mb = b => (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + ' MB';
    if (!('serviceWorker' in navigator) || location.protocol !== 'https:') { st.textContent = 'not in this browser'; msg.textContent = 'Offline use needs the app opened from its web address (https).'; chk.hidden = true; return; }
    function show(m) {
      if (!m || m.venn !== 'offline') return;
      if (m.state === 'ready' && m.total) {
        if (m.fetched !== undefined) fetched = m.fetched;
        bar.hidden = true; st.textContent = 'ready ✓';
        msg.textContent = (checking ? 'You have the latest version. ' : '') + `Everything is saved on this device${m.app ? ` (Venn ${m.app}` : ''}${m.bytes ? `, ${mb(m.bytes)}` : ''}${m.app ? ')' : ''}.` + (fetched !== undefined && fetched < m.total ? ` The last update downloaded ${fetched} changed file${fetched === 1 ? '' : 's'}.` : '');
      } else if (m.state === 'downloading' || m.state === 'partial') {
        bar.hidden = false; fill.style.width = Math.round(100 * m.done / m.total) + '%';
        st.textContent = `saving ${Math.round(100 * m.done / m.total)}%`;
        msg.textContent = navigator.onLine ? `Saving files for offline use: ${m.done} of ${m.total}. Keep the app open for a moment.` : `${m.done} of ${m.total} files are saved. The rest will download next time you’re online.`;
      } else if (m.state === 'failed') {
        bar.hidden = true; st.textContent = 'update paused';
        msg.textContent = `${m.missing} file${m.missing === 1 ? '' : 's'} couldn’t be downloaded, so the previous version stays on this device. It will try again next time you open the app online.`;
      }
    }
    navigator.serviceWorker.addEventListener('message', e => show(e.data));
    function ask() {
      navigator.serviceWorker.getRegistration().then(r => {
        const w = r && (r.active || r.waiting);
        if (r && r.installing) { st.textContent = 'saving…'; msg.textContent = 'Saving files for offline use…'; }
        if (w) w.postMessage({ venn: 'status' });
        else if (!r || !r.installing) { st.textContent = 'not yet'; msg.textContent = 'Open the app once with internet to save it for offline use.'; }
      }).catch(() => {});
    }
    navigator.serviceWorker.ready.then(ask); ask();
    navigator.serviceWorker.addEventListener('controllerchange', ask);
    chk.addEventListener('click', () => {
      if (!navigator.onLine) { msg.textContent = 'You’re offline. Venn will check for updates when you’re back online.'; return; }
      msg.textContent = 'Checking…';
      navigator.serviceWorker.getRegistration().then(r => r ? r.update().then(() => setTimeout(() => { if (r.installing) { checking = false; st.textContent = 'saving…'; msg.textContent = 'An update was found and is downloading.'; } else { checking = true; ask(); } }, 400)) : ask()).catch(() => { msg.textContent = 'Couldn’t reach the server. Try again later.'; });
    });
  })();

  // ---------- daily reminder (calendar file) and app badge ----------
  const REM = 'gr-reminder';
  function remState() { const r = LS.get(REM, null); $('remst').textContent = r ? `every day at ${r.t}` : 'not set'; if (r) { $('remt').value = r.t; $('remd').value = String(r.d); } }
  function ics(t, d) {
    const [hh, mm] = t.split(':').map(Number), now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm);
    if (start < now) start.setDate(start.getDate() + 1);
    const end = new Date(start.getTime() + d * 60000), f = x => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}T${String(x.getHours()).padStart(2, '0')}${String(x.getMinutes()).padStart(2, '0')}00`;
    const url = location.href.split('#')[0].split('?')[0] + '#today', st = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const name = ({ de: 'German practice', tr: 'Turkish practice', vi: 'Vietnamese practice', it: 'Italian practice', fr: 'French practice', uk: 'Ukrainian practice', fi: 'Finnish practice', es: 'Spanish practice', he: 'Hebrew practice', ar: 'Arabic practice' })[H.code] || 'Russian practice';
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Venn//Reminder//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:grammatika-${H.code}-daily@vertoleti.github.io`, `DTSTAMP:${st}`,
      `DTSTART:${f(start)}`, `DTEND:${f(end)}`, 'RRULE:FREQ=DAILY', `SUMMARY:${name}`, `DESCRIPTION:Today’s session (${d} min): ${url}`, `URL:${url}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${name}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }
  $('remadd').addEventListener('click', () => {
    const t = $('remt').value || '19:00', d = +$('remd').value || 15;
    const blob = new Blob([ics(t, d)], { type: 'text/calendar' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `venn-${H.code}-reminder.ics`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    LS.set(REM, { t, d }); remState();
    $('remmsg').textContent = 'Open the downloaded file and tap “Add” (iPhone: “Add All”). To change the time later, delete the old event and add a new one.';
  });
  remState();
  function badge(n) { try { if (!('setAppBadge' in navigator)) return; if (n) navigator.setAppBadge(n).catch(() => {}); else navigator.clearAppBadge().catch(() => {}); } catch (e) {} }
  if ('setAppBadge' in navigator) {
    $('badgebox').hidden = false;
    const on = () => window.Notification && Notification.permission === 'granted';
    const mark = () => { $('badgeon').textContent = on() ? 'Badge is on ✓' : 'Turn on the badge'; $('badgeon').disabled = on(); };
    mark(); $('badgeon').addEventListener('click', async () => { try { if (window.Notification) await Notification.requestPermission(); } catch (e) {} mark(); draw(); });
  }
  window.GR_BADGE = badge;

  if (window.GRMe) window.GRMe.init(draw);
  draw();
  seedReviews();
  checkMistakes();
  show(location.hash.slice(1));
})();
