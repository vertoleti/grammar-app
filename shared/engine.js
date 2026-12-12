/* Shared engine for the two-step grammar exercises.
   Each exercise page defines window.EXERCISE before loading this file:
   { id, step1, keepOrder1, topics:{key:label}, opts:{kind:{name,use}}, rules:{key:[title, body, example]}, items:[...] }
   Item: { t, ru, en, hint, o1:[{label,kind}], a1, forms:[...], a2, labels:[...]|null, tag, rule, cue, note, fnote } */
{
const EX = window.EXERCISE;
const Q = EX.items;
// Interface text is English: “Akkusativ · Accusative” → “Accusative”. A first part that starts lower-case is a word or ending being taught (können, ile, -ınca) and stays.
const EN = t => { t = String(t || ''); const i = t.indexOf(' · '); return i < 0 ? t : /^[\p{Lu}]/u.test(t) ? t.slice(i + 3) : t; };
if (EX.topics) Object.keys(EX.topics).forEach(k => { EX.topics[k] = String(EX.topics[k]).split(' · ').pop(); });
if (EX.opts) Object.values(EX.opts).forEach(o => { o.name = EN(o.name); });
// Labels name each form. When there is one form per choice they are the choices’ names; otherwise (Russian prepositions: three
// prepositions, six cases) they are the line’s own labels, and must not be renamed after the choices.
Q.forEach(q => { if (q.labels) q.labels = q.labels.map((l, k) => q.labels.length === q.o1.length && q.o1[k] ? EN((EX.opts[q.o1[k].kind] || {}).name || l) : EN(l)); });
Q.forEach(q => { q.lv = q.lv || (EX.levels && EX.levels[q.t]) || 'B1'; });
const LEVELS = (window.CEFR || []).filter(l => Q.some(q => q.lv === l.code));
const $ = id => document.getElementById(id);
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LG = window.GR_L || { code: 'ru', tts: 'ru-RU', root: '../', levelKey: 'gr-level', smart: 'Recommended', all: 'All topics', miss: 'My mistakes', how: 'How you’re doing', listen: 'Listen', typeHint: 'Type the form in Cyrillic', typeNote: 'You can type е instead of ё.', norm: s => String(s).toLowerCase().replace(/ё/g, 'е') };
const norm = s => LG.norm(s).replace(/[.,!?«»"„“]/g, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const SIZES = [5, 10, 20, 30, 0];
const TOP = Object.assign({ smart: EX.smartName || LG.smart, all: LG.all }, EX.topics, { miss: LG.miss });
const COACH = window.GRCoach;
const NAMES = Object.assign({}, EX.topics);
const miss = new Set(LS.get(EX.id + '-miss', []));
const seen = new Set(LS.get(EX.id + '-seen', []));
let st, lastScore = [];
// Subtopics (EX.subs = { topic: [[key, name, 'rule rule'], …] }): '#praes/stem' drills only those rules.
const SUBS = EX.subs || {};
const subOf = (t, k) => (SUBS[t] || []).find(x => x[0] === k) || null;
const subRules = () => { const x = st && st.sub ? subOf(st.topic, st.sub) : null; return x ? new Set(x[2].split(/\s+/)) : null; };

$('count').textContent = Q.length;

const cur = () => Q[st.round[st.i]];
// The answer mode of this question: the page's (Choose, Type, Listen, Speak), or the session's own (Listen & speak alternates).
const M = () => (st && st.qmode) || st.mode;
const ONE = () => { const q = cur(); return !EX.twoStepOnly && !(q && q.two) && (st.steps !== 'two' || M() === 'say'); };
const GP = q => q.gp !== undefined ? q.gp : !!EX.gapPrefix;
const TTS = 'speechSynthesis' in window;
function say(text, slow) {
  if (window.GRVoice) { GRVoice.say(text, LG.code, { slow }); return; }   // the chosen voice, speed and accent (shared/voice.js)
  if (!TTS) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\u0301/g, ''));
  u.lang = LG.tts; u.rate = slow ? 0.7 : 0.95;
  const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(LG.code));
  if (v) u.voice = v;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
if (TTS) speechSynthesis.getVoices();
const spoken = q => q.ru.replace('___', full(q));
const full = q => (GP(q) ? optLabel(q.o1[q.a1]) + ' ' : '') + q.forms[q.a2];
// forms that are also correct in this sentence (data field "also right"), as shown in one-step or two-step mode
const alsoOK = (q, one) => (q.also || []).map(x => (one && GP(q) ? optLabel(q.o1[q.a1]) + ' ' : '') + x);
const isAlso = (q, f, one) => alsoOK(q, one).some(x => norm(x) === norm(f));
const opt = o => EX.opts[o.kind] || { name: o.kind, use: '' };
const optLabel = o => o.label || opt(o).name;
const optHTML = o => { const t = optLabel(o); const i = t.indexOf(' · '); return i < 0 ? t : `<span lang="${LG.code}">${t.slice(0, i)}</span><small class="en2">${t.slice(i + 3)}</small>`; };

function reveal(el) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  if (r.top > innerHeight * 0.7) window.scrollBy({ top: r.top - 110, behavior: RM.matches ? 'auto' : 'smooth' });
}
function poolFor(t, lv) {
  lv = lv || st.level;
  const R = t === st.topic ? subRules() : null;
  return Q.map((q, k) => k).filter(k => (lv === 'all' || Q[k].lv === lv) && (t === 'all' || t === 'smart' || (t === 'miss' ? miss.has(Q[k].ru) : Q[k].t === t && (!R || R.has(Q[k].rule)))));
}
function enterQ() {
  st.showEn = false; st.open = false;
  const q = cur(); if (!q) return;
  st.wasMiss = miss.has(q.ru); st.t0 = Date.now(); st.srsR = null;
  st.qmode = EX.modeFor ? EX.modeFor(st.i, q) : null; st.sayTries = 0; st.sayPick = false; st.heard = null; st.selfRec = null; st.sayMsg = '';
  st.step = ONE() ? 2 : 1; st.p1 = null; st.pickF = null;
  const idx = q.o1.map((_, k) => k);
  st.o1 = (q.ko !== undefined ? q.ko : EX.keepOrder1) ? idx : shuf(idx);
  const ans = q.forms[q.a2];
  if (ONE() && GP(q)) {
    // one step with prepositions: mix wrong prepositions with wrong case forms
    const p = optLabel(q.o1[q.a1]), right = p + ' ' + ans;
    const wrongP = q.o1.filter((_, k) => k !== q.a1).map(o => optLabel(o) + ' ' + ans);
    const wrongF = shuf([...new Set(q.forms)].filter(f => f !== ans)).slice(0, 3).map(f => p + ' ' + f);
    st.fo = shuf([right, ...[...new Set([...wrongP, ...wrongF])].filter(x => x !== right).slice(0, 5)]);
  } else {
    const alt = ONE() && q.alt ? q.alt.filter(f => f !== ans) : [];
    const others = [...alt, ...shuf([...new Set(q.forms)].filter(f => f !== ans && !alt.includes(f)))].slice(0, 5);
    st.fo = shuf([ans, ...others]);
  }
}
function newRound() {
  let pick;
  st.partSaved = false; st.partRes = null;
  st.frontier = null; st.note = '';
  if (st.topic === 'smart' && EX.pick) {
    const r = EX.pick(st.size || 15, seen, st.level); pick = r.picks || r; st.frontier = r.frontier || null; st.note = r.note || '';
  } else if (st.topic === 'smart' && COACH) {
    const want = st.size || 20;
    const r = COACH.smartPick(EX.id, Q, want, seen, st.level);
    pick = r.picks; st.frontier = r.frontier;
  } else {
    const pool = poolFor(st.topic);
    const want = st.size ? Math.min(st.size, pool.length) : pool.length;
    let fresh = pool.filter(k => !seen.has(Q[k].ru));
    if (fresh.length < want) { pool.forEach(k => seen.delete(Q[k].ru)); fresh = pool.slice(); }
    pick = shuf(fresh).slice(0, want);
  }
  st.round = EX.keepOrder && st.topic === 'smart' ? pick : shuf(pick); st.i = 0; st.res = [];
  // an adaptive test (EX.adaptive) chooses each question after the last answer: the round starts with one
  if (EX.adaptive) { const k = EX.adaptive.first(); st.round = k == null ? [] : [k]; }
  st.reviewN = st.round.filter(k => miss.has(Q[k].ru)).length;
  if (COACH) { st.before = {}; st.round.forEach(k => { const q = Q[k], id = q.ex || EX.id, t = q.ot || q.t; st.before[id + ':' + t] = COACH.state(id, t).pct; }); }
  enterQ(); st.fx = 'card'; render();
}

function renderControls() {
  $('lvls').innerHTML = `<button id="l-all" data-l="all" aria-pressed="${st.level === 'all'}">All<small>${poolFor('all', 'all').length}</small></button>` +
    LEVELS.map(l => `<button id="l-${l.code}" data-l="${l.code}" aria-pressed="${st.level === l.code}" title="${l.en} (${l.test})">${l.code}<small>${poolFor('all', l.code).length}</small></button>`).join('');
  const cs = COACH ? COACH.stats(EX.id) : {};
  $('topics').innerHTML = Object.entries(TOP).map(([k, v]) => {
    const real = EX.topics[k], m = real && COACH && !EX.multi ? COACH.state(EX.id, k, cs) : null;
    const extra = m && m.pct !== null ? ` · ${m.pct}%` : '';
    const subs = (SUBS[k] || []).map(([sk, sn, sr]) => { const rs = sr.split(/\s+/), n = Q.filter(q => q.t === k && rs.includes(q.rule) && (st.level === 'all' || q.lv === st.level)).length;
      return `<button class="subt" id="t-${k}-${sk}" data-t="${k}/${sk}" aria-pressed="${k === st.topic && st.sub === sk}">${esc(sn)}<small>${n}</small></button>`; }).join('');
    return `<button id="t-${k}" data-t="${k}" aria-pressed="${k === st.topic && !st.sub}"${m ? ` data-st="${m.st}" title="${COACH.LABEL[m.st]}"` : ''}>${v}<small>${topicCount(k)}${extra}</small></button>` + subs;
  }).join('');
  document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
  const stp = $('steps');
  if (stp) { stp.closest('.grp').hidden = !!EX.twoStepOnly; stp.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === (st.steps === 'two' ? 'two' : 'one'))); }
  document.querySelectorAll('#ens button').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === st.en));
  $('sizes').innerHTML = SIZES.map(n => `<button id="n-${n || 'all'}" data-n="${n}" aria-pressed="${n === st.size}">${n || 'All'}</button>`).join('');
}
const topicCount = k => { const sv = st.sub; st.sub = null; const n = poolFor(k).length; st.sub = sv; return n; };
function subBar() {
  let b = $('subbar'); const x = st.sub ? subOf(st.topic, st.sub) : null;
  if (!x) { if (b) b.hidden = true; return; }
  if (!b) { b = document.createElement('div'); b.id = 'subbar'; b.className = 'subbar'; $('card').before(b);
    b.addEventListener('click', e => { if (e.target.closest('button')) setTopic(st.topic); }); }
  b.hidden = false;
  const tn = esc(String(NAMES[st.topic]).split(' · ')[0]);
  b.innerHTML = `<span>Only</span><b>${esc(x[1])}</b><button type="button" aria-label="Back to all of ${tn}" title="All of ${tn}">✕</button>`;
}
function render() {
  try { const x = st.sub ? subOf(st.topic, st.sub) : null; document.body.dataset.where = x ? x[1] : NAMES[st.topic] ? String(NAMES[st.topic]).split(" · ")[0] : ""; } catch (e) {}
  subBar();
  renderControls();
  const n = st.round.length, done = st.res.filter(Boolean);
  const okA = done.filter(r => r.a).length, fd = done.filter(r => r.f !== undefined), okF = fd.filter(r => r.f).length;
  let streak = 0; for (let k = st.res.length - 1; k >= 0; k--) { const r = st.res[k]; if (!r || r.f === undefined) continue; if (r.a && r.f) streak++; else break; }
  const sc = ONE() ? [[`${okF}/${fd.length}`, 'Right'], [`${streak}`, 'Streak']] : [[`${okA}/${done.length}`, EX.scoreLabel || 'Choices right'], [`${okF}/${fd.length}`, 'Forms right'], [`${streak}`, 'Streak']];
  $('score').innerHTML = sc.map((s, k) => `<div><b class="${lastScore[k] !== undefined && lastScore[k] !== s[0] ? 'bump' : ''}">${s[0]}</b><span>${s[1]}</span></div>`).join('');
  lastScore = sc.map(s => s[0]);
  const pct = n > 1 ? Math.min(st.i, n - 1) / (n - 1) * 100 : 0;
  const tr = $('track');
  if (EX.adaptive && EX.adaptive.progress) {
    const pr = EX.adaptive.progress(); tr.className = 'track long';
    tr.innerHTML = `<div class="rail"><i style="width:${Math.round(pr.pct * 100)}%"></i></div><span class="cnt">${pr.label}</span>`;
  } else if (n <= 15) {
    tr.className = 'track';
    tr.innerHTML = `<div class="rail"><i style="width:${pct}%"></i></div><div class="stops">${st.round.map((_, k) => { const r = st.res[k]; const c = k === st.i && st.i < n ? 'now' : r && r.f !== undefined ? (r.a && r.f ? 'ok' : 'bad') : ''; return `<span class="st ${c}"></span>`; }).join('')}</div>`;
  } else {
    tr.className = 'track long';
    tr.innerHTML = `<div class="rail"><i style="width:${pct}%"></i></div><span class="cnt">${Math.min(st.i + 1, n)} of ${n}</span>`;
  }
  const card = $('card');
  card.innerHTML = EX.intro && !st.begun ? EX.intro() : !n ? emptyHTML() : st.i >= n ? endHTML() : qHTML();
  if (st.fx === 'card') { card.classList.remove('enter', 'leave'); void card.offsetWidth; card.classList.add('enter'); if ((!EX.intro || st.begun) && M() === 'listen' && st.i < n && cur() && (!window.GRVoice || !GRVoice.ready || GRVoice.ready())) setTimeout(() => say(spoken(cur())), 350); }
  else card.classList.remove('leave');
  st.fx = null;
}

function emptyHTML() {
  if (st.topic === 'smart' && EX.lockTopic && location.hash === '#mistakes') return `<p class="meta"><span>${TOP.smart}</span></p><p class="ru" style="font-size:24px">No open mistakes.</p><p class="en">Every sentence you got wrong has since been answered right. New mistakes will collect here.</p><a class="btn go" href="./">Do the daily mix</a>`;
  if (st.topic === 'smart') return `<p class="meta"><span>${TOP.smart}</span></p><p class="ru" style="font-size:24px">Nothing to recommend at this level.</p><p class="en">Pick another level, or practise all topics.</p><button class="btn go" data-act="level" data-k="all">Show all levels</button>`;
  if (st.topic !== 'miss') return `<p class="meta"><span>${TOP[st.topic]}</span></p><p class="ru" style="font-size:24px">No sentences at this level here.</p><p class="en">This topic has no ${st.level} sentences. Pick another level or topic.</p><button class="btn go" data-act="level" data-k="all">Show all levels</button>`;
  return `<p class="meta"><span>My mistakes</span></p><p class="ru" style="font-size:24px">Nothing to review yet.</p><p class="en">Every sentence you get wrong is saved here, and it leaves the list once you answer it fully right.</p><button class="btn go" data-act="topic" data-k="all">Practise all sentences</button>`;
}

function guideHref(q) {
  const map = ((window.GUIDE_MAP || {})[LG.code]) || {}, id = q.ex || EX.id, t = q.ot || q.t;
  const a = map[id + '#' + q.rule] || map[id + ':' + t] || map[id] || '';
  return LG.root + (LG.code === 'ru' ? '' : LG.code + '/') + 'grammar/' + (a ? '#' + a : '');
}
function guideTitle(q) {
  const map = ((window.GUIDE_MAP || {})[LG.code]) || {}, T = ((window.GUIDE_TITLES || {})[LG.code]) || {}, id = q.ex || EX.id;
  const a = map[id + '#' + q.rule] || map[id + ':' + (q.ot || q.t)] || map[id] || '';
  return T[a] || 'Grammar guide';
}
// What kind of answer a form is, when the line lists one form per choice (cases, persons …)
const kindOfForm = (q, f) => {
  if (!q.labels) return '';
  const name = k => q.labels.length === q.o1.length && q.o1[k] ? shortName(q.o1[k]) : q.labels[k] ? String(q.labels[k]).split(' · ').pop() : '';
  const ks = [...new Set(q.forms.map((x, k) => norm(x) === norm(f) ? name(k) : '').filter(Boolean))];
  return ks.length > 2 ? ks.slice(0, -1).join(', ') + ' or ' + ks[ks.length - 1] : ks.join(' or ');
};
const firstSent = t => {
  const s = String(t || ''), abbr = /(\b(e\.g|i\.e|etc|vs|cf|sb|sth|z\. ?B|d\. ?h|u\. ?a|usw|bzw|ca|Nr|т\. ?е|т\. ?д|т\. ?п|и др|напр|см|p\. ?ex|c\.-à-d|ecc|ad es|vb|örn|yani|ok)|\b\p{L})$/iu;
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ('([«“'.includes(c)) depth++; else if (')]»”'.includes(c)) depth = Math.max(0, depth - 1);
    else if ('.!?'.includes(c) && !depth && (i + 1 === s.length || /\s/.test(s[i + 1])) && !abbr.test(s.slice(0, i))) return s.slice(0, i + 1).trim();
  }
  return s.trim();
};
const shortName = o => ((o.label && opt(o).name !== o.label) ? o.label : opt(o).name).split(' · ').pop();
function qHTML() {
  const q = cur(), r = st.res[st.i] || {}, fx = st.fx;
  const mark = s => st.step === 3 && q.cue && s.includes(q.cue) ? s.replace(q.cue, `<mark>${q.cue}</mark>`) : s;
  const [a, b] = q.ru.split('___');
  const one = ONE(), ans = one ? full(q) : q.forms[q.a2], right1 = q.o1[q.a1];
  let gap = q.hint ? `<span class="hint">${q.hint}</span>` : '?', gc = '';
  const alsoPicked = st.step === 3 && r.f && st.pickF && isAlso(q, st.pickF, one);
  if (st.step === 3) { gap = alsoPicked ? (one ? st.pickF : (GP(q) ? optLabel(right1) + ' ' : '') + st.pickF) : full(q); gc = (r.f ? 'ok' : 'bad') + (fx === 'f' ? ' pop' : ''); }
  // The gap holds every text it can show (the hint, the answer, any other accepted answer) in one grid cell, only one
  // of them visible: it is as wide before the answer as after, so the sentence doesn't re-wrap and the card doesn't move.
  // (Not every choice: that made the gap as wide as the longest wrong form and pushed it onto a line of its own.)
  const shown = gap, ghosts = [q.hint ? `<span class="hint">${q.hint}</span>` : '?', full(q), ...alsoOK(q, one), ...(q.also || []).map(x => (GP(q) ? optLabel(right1) + ' ' : '') + x)].filter((x, i, A) => x && A.indexOf(x) === i && x !== shown);
  gap = `<span class="gv">${shown}</span>${ghosts.map(x => `<span class="gg" aria-hidden="true">${x}</span>`).join('')}`;
  const fxc = ok => ok ? ' pop' : ' shake';
  const b1 = st.o1.map((k, n) => {
    const o = q.o1[k]; let c = '';
    if (st.step > 1) { if (k === q.a1) c = 'ok'; else if (k === st.p1) c = 'bad'; }
    if (fx === 'a' && k === st.p1) c += fxc(r.a);
    return `<button class="opt ${c}" data-act="a" data-k="${k}" ${st.step > 1 ? 'aria-disabled="true"' : ''}><kbd>${n + 1}</kbd>${optHTML(o)}</button>`;
  }).join('');
  const quick = st.step > 1 ? `<p class="quick ${r.a ? 'ok' : 'bad'} ${fx === 'a' ? 'in' : ''}">${r.a ? '✓ Right: ' + optLabel(right1) + '.' : `✗ You chose ${q.o1[st.p1] ? optLabel(q.o1[st.p1]) : '—'}. Correct: ${optLabel(right1)}.`}</p>` : '';
  let s2 = '', exp = '';
  if (st.step >= 2) {
    let body;
    if (M() === 'say' && st.step === 2 && !st.sayPick) body = sayHTML(q, one, ans);
    else if (M() !== 'type') {
      body = `<div class="opts${st.fo.some(f => String(f).length > 14) ? ' long' : ''}">${st.fo.map((f, k) => { let c = ''; if (st.step === 3) { if (f === ans || isAlso(q, f, one)) c = 'ok'; else if (f === st.pickF) c = 'bad'; } if (fx === 'f' && f === st.pickF) c += fxc(r.f); return `<button class="opt ${c}" data-act="f" data-k="${esc(f)}" ${st.step === 3 ? 'aria-disabled="true"' : ''}><kbd>${k + 1}</kbd>${f}</button>`; }).join('')}</div>`;
    } else if (st.step === 2) {
      body = `<form class="type" id="tf"><input id="ans" lang="${LG.code}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${LG.typeHint}" aria-label="Your answer"><button class="btn go" type="submit">Check</button></form><p class="note">${LG.typeNote}</p>`;
    } else body = `<p class="quick ${r.f ? 'ok' : 'bad'}">${r.f ? 'Right: ' : `You wrote “${esc(st.pickF)}”. Correct: `}${ans}.</p>`;
    s2 = one ? `<div class="step one" id="s2">${body}</div>` : `<div class="step ${fx === 'a' ? 'in' : ''}" id="s2"><h2><b>2</b> Choose the form${q.hint ? ` of <em>${q.hint}</em>` : ''}${q.tag ? `<span class="tag${st.step === 3 ? '' : ' veil'}"${st.step === 3 ? '' : ' aria-hidden="true"'}>${q.tag}</span>` : ''}</h2>${body}</div>`;
  }
  if (st.step === 3) {
    const R = EX.rules[q.rule] || ['', '', ''], open = st.open;
    const table = q.labels ? `<table class="par casetbl" aria-label="All forms">${q.labels.map((l, k) => q.forms[k] === undefined ? '' : `<tr class="${k === q.a2 ? 'hit' : q.forms[k] === st.pickF && q.forms[k] !== ans ? 'miss' : ''}"><td>${l}</td><td>${q.forms[k]}</td></tr>`).join('')}</table>` : '';
    const ok = one ? r.f : (r.a && r.f);
    // Objective feedback: what you answered, what is right, what exactly differs
    const rk = shortName(right1), typed = M() === 'type';
    const useOf = o => o ? String(opt(o).use || '').trim() : '';
    const yourForm = one ? st.pickF : (st.pickF || '');
    const yourKind = one ? kindOfForm(q, st.pickF) : (st.p1 !== null && q.o1[st.p1] ? shortName(q.o1[st.p1]) : '');
    const rightKind = one && GP(q) && q.labels && q.labels[q.a2] ? String(q.labels[q.a2]).split(' · ').pop() : q.labels || !one ? rk : '';
    let mistake = '';
    if (!ok) {
      const pickedUse = !one && q.o1[st.p1] ? useOf(q.o1[st.p1]) : '';
      const contrast = `You chose <b>${yourKind}</b>${pickedUse ? `: ${pickedUse}` : ''}.<br>This sentence needs <b>${rk}</b>${useOf(right1) ? `: ${useOf(right1)}` : ''}.`;
      if (!one && !r.a && r.f) mistake = contrast + ' Your form was right.';
      else if (!one && !r.a) mistake = contrast;
      else if (!one) mistake = `Right choice (${rk}), wrong form: you picked “${esc(yourForm)}”${kindOfForm(q, st.pickF) ? `, which is the ${kindOfForm(q, st.pickF)} form` : ''}.`;
      else if (GP(q) && yourForm.includes(' ')) {
        const p = optLabel(right1), pp = yourForm.split(' ')[0], rest = yourForm.slice(pp.length + 1), kRest = kindOfForm(q, rest), kAns = q.labels && q.labels[q.a2] ? String(q.labels[q.a2]).split(' · ').pop() : '';
        mistake = norm(pp) !== norm(p) ? `The preposition: this sentence needs <b>${p}</b>, not ${esc(pp)}.${kRest && kAns && kRest !== kAns ? ` And after ${p} here the noun takes the <b>${kAns}</b>, not the ${kRest}.` : ''}`
          : `Right preposition (${p}), but “${esc(rest)}” is the ${kRest || 'wrong form'}; here ${p} takes the <b>${kAns || 'form'}</b>: ${esc(q.forms[q.a2])}.`;
      }
      else if (yourKind) mistake = `“${esc(yourForm)}” is the <b>${yourKind}</b> form; this sentence needs the <b>${rk}</b>.`;
      else if (typed) mistake = `You wrote “${esc(yourForm)}”; the correct form is “${ans}”.`;
      else mistake = `“${esc(yourForm)}” doesn’t fit here; the correct form is “${ans}”.`;
    }
    // In this sentence: the item's own note, in full. Without one, what the right choice is for, unless the mistake line
    // above already says it. The clue word is named only when it is in the sentence (it is highlighted there too).
    const cueIn = q.cue && q.ru.toLowerCase().includes(String(q.cue).toLowerCase());
    const reason = q.note ? (cueIn ? `Look at <mark>${q.cue}</mark>. ` : '') + q.note
      : ok || one ? `<b>${rk || ans}</b>${useOf(right1) ? ': ' + useOf(right1) : ''}.` : '';
    const yourShown = one ? esc(yourForm || '') : `${yourKind}${yourForm ? ' → ' + esc(yourForm) : ''}`;
    const rightShown = alsoPicked ? (one ? st.pickF : `${rk} → ${st.pickF}`) : one ? ans : `${rk} → ${q.forms[q.a2]}`;
    const others = [ans, ...alsoOK(q, one)].filter(x => !alsoPicked || norm(x) !== norm(st.pickF));
    const alsoLine = (q.also || []).length ? `<p class="also">${ok ? 'Also right here' : 'Also correct'}: <b lang="${LG.code}">${others.filter(x => ok || norm(x) !== norm(ans)).join('</b>, <b lang="' + LG.code + '">')}</b>.${q.alsoNote ? ' ' + q.alsoNote : ''}</p>` : '';
    exp = `<div class="fb ${fx === 'f' ? 'in' : ''}" id="exp">
${ok ? `<p class="verdict ok">✓ Correct${one && String(rightShown).length > 14 ? '' : `: <b lang="${LG.code}">${rightShown}</b>`}${one && rightKind ? ` <span class="kind">${rightKind}</span>` : ''}</p>`
  : `<p class="verdict bad">✗ Not correct</p>
<dl class="cmp"><dt>You answered</dt><dd class="yours" lang="${LG.code}">${yourShown || '—'}${one && yourKind ? ` <span class="kind">${yourKind}</span>` : ''}</dd><dt>Correct</dt><dd class="right" lang="${LG.code}">${rightShown}${one && rightKind ? ` <span class="kind">${rightKind}</span>` : ''}</dd></dl>
<p class="why"><b>The mistake:</b> ${mistake}</p>`}
${st.heard ? `<p class="heardl"><span aria-hidden="true">🎤</span> I heard: <i lang="${LG.code}">“${esc(st.heard)}”</i></p>` : ''}${alsoLine}<div class="links">${srsLine()}<button id="more" type="button" data-act="more" aria-expanded="${open}" aria-controls="panel"><span>${open ? 'Hide' : (ok ? 'Explain' : 'Why?')}</span></button>${window.GRReport ? '<button type="button" class="repbtn" data-act="report" aria-label="Report a problem with this sentence" title="Report a problem"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg></button>' : ''}</div></div>
<div class="panel ${open ? 'open' : ''}" id="panel" ${open ? '' : 'inert'}><div><div class="exp">
<section><h3>In this sentence</h3>${reason ? `<p>${reason}</p>` : ''}<p class="idn">${q.en}</p>${q.tr ? `<p class="idn tr">${q.tr}</p>` : ''}</section>
${R[0] ? `<section><h3>The rule: ${R[0]}</h3><p>${R[1]}</p>${R[2] ? `<p class="idn">Example: <span lang="${LG.code}">${R[2]}</span></p>` : ''}</section>` : ''}
${q.o1.length > 1 ? `<section><h3>The choices</h3><ul class="nots">${q.o1.map((o, k) => `<li>${k === q.a1 ? '✓ ' : k === st.p1 ? '✗ ' : ''}<b>${optLabel(o)}</b>${o.label && opt(o).name !== o.label ? ` (${opt(o).name})` : ''}${useOf(o) ? ': ' + useOf(o) : ''}</li>`).join('')}</ul></section>` : ''}
<section class="formgrid"><div><h3>The form</h3><p>${q.fnote || ''}</p></div>${table}</section><p class="guidelink"><a href="${guideHref(q)}" target="_blank" rel="noopener">Guide: ${esc(guideTitle(q))} →</a></p></div></div></div>
<div class="dock">${(+localStorage.getItem('gr-taphint')||0) <= 5 ? '<span class="taphint">Or tap your answer again</span>' : `<span>${st.i + 1} / ${st.round.length}</span>`}<button class="btn go" id="next" data-act="next">${st.i + 1 < st.round.length ? 'Next' : 'See results'}</button></div>`;
  }
  const L = (window.CEFR || []).find(l => l.code === q.lv);
  const first = st.i === 0 && (st.step === (one ? 2 : 1) || st.step === 3);   // kept after answering, so nothing jumps up
  const up = (first && st.note ? `<p class="coachline rep">${st.note}</p>` : '') + (first && st.topic === 'smart' && st.frontier && st.frontier.up ? `<p class="coachline">${st.frontier.base} is solid here, so this round adds ${st.frontier.up} sentences.</p>` : '') +
    (first && st.reviewN ? `<p class="coachline rep">↻ ${st.reviewN} of these ${st.round.length} are sentences you got wrong before. Mistakes keep coming back in your grammar reviews until you get them right.</p>` : '');
  const trL = q.tr ? `<p class="en tr${st.step === 3 ? '' : ' veil'}"${st.step === 3 ? '' : ' aria-hidden="true"'}>${q.tr}</p>` : '';
  const enLine = st.step === 3 || st.en === 'always' || st.showEn ? `<p class="en">${q.en}</p>${trL}` : `<div class="enwrap"><p class="en veil" aria-hidden="true">${q.en}</p>${trL}<button class="entog" type="button" data-act="en">Show translation</button></div>`;
  return `${up}<div class="meta"><span>${st.wasMiss ? '<b class="repbadge">↻ Missed before</b> ' : ''}<span class="${st.step === 3 ? '' : 'veil'}"${st.step === 3 ? '' : ' aria-hidden="true"'}>${(EX.label ? EX.label(q) : (NAMES[q.t] || TOP[q.t])) + ' · ' + q.lv}</span></span><span>${st.i + 1} / ${st.round.length}</span></div>
${M() === 'listen' && st.step < 3 && TTS ? `<div class="listen"><button class="btn go" data-act="say">${LG.listen}</button><button class="btn" data-act="slow">Slower</button><span class="note">Pick the form you hear. The sentence appears after you answer.</span></div>` : `<p class="ru" lang="${LG.code}">${mark(a)}<span class="gapw"><span class="gap ${gc}">${gap}</span>${((b || '').match(/^[.,!?;:…»“”"')\]]+/) || [''])[0]}</span>${mark((b || '').replace(/^[.,!?;:…»“”"')\]]+/, ''))}${window.GRVoice && GRVoice.tts ? (st.step === 3 ? GRVoice.btn(spoken(q), LG.code) : '<span class="vsay vph" aria-hidden="true"></span>') : ''}</p>${enLine}${M() === 'listen' && TTS ? `<p><button class="btn" data-act="say">Listen again</button></p>` : ''}`}
${one ? '' : `<div class="step"><h2><b>1</b> ${q.s1 || EX.step1}</h2><div class="opts">${b1}</div>${quick}</div>`}${s2}${exp}`;
}

// ---------- Speak: say the whole sentence with the missing form ----------
// Recognition (Chrome, Edge) or a recording checked on the phone by Whisper decide which answer was said; with a recording only,
// the answer is shown and you compare your recording with the voice. Two unclear tries, or no microphone, and you choose instead.
const SAID = '(said aloud)';
let speechP = null;
function needSpeech() {
  if (window.GRSpeech) return Promise.resolve(window.GRSpeech);
  if (!speechP) speechP = new Promise(res => { const sc = document.createElement('script'); sc.src = LG.root + 'shared/speech.js'; sc.onload = () => res(window.GRSpeech || null); sc.onerror = () => { speechP = null; res(null); }; document.head.appendChild(sc); });
  return speechP;
}
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>';
function sayHTML(q, one, ans) {
  const S = window.GRSpeech;
  if (!S) { needSpeech().then(() => { if (M() === 'say' && st.step === 2) { st.fx = ''; render(); } }); return '<p class="note">Getting the microphone ready…</p>'; }
  if (S.mode() === 'none') { st.sayPick = true; return `<p class="note">This browser can’t use the microphone, so choose the answer instead.</p>` + optsHTML(q, one, ans); }
  if (st.selfRec) {
    const shown = one ? ans : (GP(q) ? optLabel(q.o1[q.a1]) + ' ' : '') + ans;
    return `<div class="sayself"><p class="saybox" lang="${LG.code}">${esc(q.ru.split('___')[0])}<b>${shown}</b>${esc(q.ru.split('___')[1] || '')}</p>
<div class="sp-rec"><button type="button" data-act="me">▶ You</button>${TTS ? '<button type="button" data-act="model">▶ The voice</button>' : ''}</div>
<p class="sayq">Did you say <b lang="${LG.code}">${ans}</b>?</p>
<div class="saybtns"><button class="btn go" type="button" data-act="selfok">✓ Yes</button><button class="btn" type="button" data-act="selfbad">✗ No, I said something else</button></div>
${S.canCheck() ? `<p class="note"><button type="button" class="linkbtn" data-act="asr">Let the app check what you say · one-time download, about 40 MB</button></p>` : ''}${st.sayMsg ? `<p class="saymsg">${esc(st.sayMsg)}</p>` : ''}</div>`;
  }
  const how = S.mode() === 'check' ? 'Tap, then say the whole sentence. It stops by itself.' : 'Tap, say the whole sentence, then tap again to stop.';
  return `<div class="sayit"><button type="button" class="micbig" data-act="mic">${MIC}<span class="ml">Say the sentence</span></button>
<p class="saymsg" id="saymsg" aria-live="polite">${esc(st.sayMsg || how)}</p>
<p class="note"><button type="button" class="linkbtn" data-act="saypick">Can’t speak now? Choose instead</button></p></div>`;
}
function optsHTML(q, one, ans) {
  return `<div class="opts${st.fo.some(f => String(f).length > 14) ? ' long' : ''}">${st.fo.map((f, k) => `<button class="opt" data-act="f" data-k="${esc(f)}"><kbd>${k + 1}</kbd>${f}</button>`).join('')}</div>`;
}
function sayTargets(q) {
  const one = ONE(), right = one ? [full(q), ...alsoOK(q, true)] : [q.forms[q.a2], ...alsoOK(q, false)];
  const wrong = (one ? st.fo : [...new Set(q.forms)]).filter(f => !right.some(r => norm(r) === norm(f)));
  return { right, wrong };
}
function heardIt(alts) {
  const q = cur(), S = window.GRSpeech, T = sayTargets(q), f = S.said(alts, T.right, T.wrong);
  st.heard = (f && f.heard) || (alts || []).find(Boolean) || '';
  if (f) { pickF(f.said); return; }
  st.sayTries++;
  if (st.sayTries >= 2) { st.sayPick = true; st.sayMsg = ''; st.fx = ''; render(); const m = $('s2'); if (m) m.insertAdjacentHTML('afterbegin', `<p class="saymsg">I heard “${esc(st.heard)}”, but not the missing part, so choose it this time.</p>`); return; }
  st.sayMsg = st.heard ? `I heard “${st.heard}”, but not the missing part. Try once more, a little slower.` : 'I didn’t catch anything. Try once more, a little closer to the phone.';
  st.fx = ''; render();
}
async function mic(b) {
  const S = window.GRSpeech; if (!S || st.step !== 2) return;
  const msg = t => { st.sayMsg = t; const m = $('saymsg'); if (m) m.textContent = t; };
  const lab = t => { const l = b.querySelector('.ml'); if (l) l.textContent = t; };
  const i0 = st.i;
  let r;
  try {
    r = await S.capture(b, LG.code, { keep: true, quiet: true, onBusy: msg, onState: x => {
      if (x === 'listening') { lab('Listening…'); msg('Say the whole sentence now.'); }
      else if (x === 'recording') { lab('Stop'); msg('Recording… say the whole sentence, then tap Stop.'); }
      else if (x === 'checking' || x === 'done') { lab('Say the sentence'); }
    } });
  } catch (e) { lab('Say the sentence'); msg(e.message); return; }
  if (!r || st.i !== i0 || st.step !== 2) return;   // this tap only ended the recording, or you moved on
  if (r.alts) heardIt(r.alts);
  else { st.selfRec = r; st.selfAudio = null; st.selfRight = sayTargets(cur()).right[0]; st.sayMsg = r.offline ? 'The app couldn’t check it right now (offline?), so compare it yourself.' : ''; st.fx = ''; render(); }
}
async function checkRec() {
  const S = window.GRSpeech, R = st.selfRec, i0 = st.i; if (!S || !R) return;
  const msg = t => { st.sayMsg = t; const m = document.querySelector('.sayself .saymsg') || (() => { const p = document.createElement('p'); p.className = 'saymsg'; const box = document.querySelector('.sayself'); if (box) box.appendChild(p); return p; })(); m.textContent = t; };
  msg('Downloading the speech model…');
  try {
    const heard = await window.GRASR.transcribe(R.blob, LG.code, pct => msg(`Downloading the speech model… ${pct}%`));
    if (st.i !== i0 || st.step !== 2) return;
    st.selfRec = null; heardIt([heard]);
  } catch (e) { msg('The speech model couldn’t be downloaded right now. Compare it yourself.'); }
}

function endHTML() {
  if (EX.end) return EX.end(st.round.map(k => Q[k]), st.res);
  const n = st.round.length;
  const one = ONE(), right = st.res.filter(r => r.a && r.f).length;
  const tot = one ? right : st.res.reduce((s, r) => s + (r.a ? 1 : 0) + (r.f ? 1 : 0), 0), max = one ? n : n * 2;
  const ms = st.round.map((k, j) => ({ q: Q[k], r: st.res[j] })).filter(o => !(o.r.a && o.r.f));
  const inCourse = !!(window.GRCourseBar && GRCourseBar.where() && !EX.multi);
  return `<p class="meta"><span>Round complete</span></p><p class="big">${tot}/${max}</p>
<p>${tot === max ? 'Perfect: every answer right.' : one ? `You got ${right} of ${n} right.` : `You got ${st.res.filter(r => r.a).length} of ${n} choices and ${st.res.filter(r => r.f).length} of ${n} forms right.`}</p>
${ms.length ? `<h3 style="font:700 17px 'PT Sans',sans-serif;margin:20px 0 0">Worth another look (saved to My mistakes)</h3><ul class="misses">${ms.map(o => `<li><span lang="${LG.code}">${o.q.ru.replace('___', '<b>' + full(o.q) + '</b>')}</span><br><span class="note">${o.q.en} Rule: ${EX.rules[o.q.rule][0]}.</span></li>`).join('')}</ul>` : ''}
${report(inCourse)}
${inCourse ? courseNext() : `<div class="btns" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px"><button class="btn go" data-act="new" id="again">${st.topic === 'smart' ? 'Next recommended round' : 'New round'}</button>${nextButtons()}</div>`}`;
}
function report(inCourse) {
  if (!COACH) return '';
  const keys = [...new Set(st.round.map(k => { const q = Q[k]; return (q.ex || EX.id) + ':' + (q.ot || q.t); }))];
  const nameOf = key => { const q = Q[st.round.find(k => ((Q[k].ex || EX.id) + ':' + (Q[k].ot || Q[k].t)) === key)]; return EX.label ? EX.label(q) : NAMES[q.t]; };
  const rows = keys.map(key => {
    const [id, t] = key.split(':'), a = COACH.state(id, t), b = st.before ? st.before[key] : null;
    const ch = b === null || b === undefined ? '' : a.pct > b ? ' up' : a.pct < b ? ' down' : '';
    return `<li><span>${nameOf(key)}</span><span class="mstate" data-st="${a.st}">${b === null || b === undefined ? '' : b + '% → '}<b class="${ch}">${a.pct}%</b> · ${COACH.LABEL[a.st]}</span></li>`;
  }).join('');
  const nx = EX.multi ? null : COACH.nextStep(EX.id, Q, NAMES, st.level);
  st.next = nx;
  st.weak = keys.map(key => COACH.state(...key.split(':'))).find(a => a.st === 'weak') || null;
  return `<h3 class="rh">${LG.how}</h3><ul class="mlist">${rows}</ul>${nx && !inCourse ? `<p class="coachline">${nx.text}</p>` : ''}${EX.after ? EX.after() : ''}`;
}
// inside a unit or lesson: say plainly what comes next (the next part of the lesson, the next lesson and its topic area, or the next unit step)
function courseNext() {
  const n = st.round.length, one = ONE(), tot = one ? st.res.filter(r => r.a && r.f).length : st.res.reduce((x, r) => x + (r.a ? 1 : 0) + (r.f ? 1 : 0), 0);
  st.roundPct = Math.round(tot / Math.max(1, one ? n : n * 2) * 100);
  if (!st.partSaved) { st.partRes = GRCourseBar.partDone(st.roundPct); st.partSaved = true; }
  st.weak = st.roundPct < 70 ? { pct: st.roundPct } : null;
  const again = `<button class="btn${st.weak ? ' go' : ''}" data-act="new" id="again">${st.weak ? 'One more round' : 'Another round'}</button>`;
  const card = GRCourseBar.upNext({ again, weak: !!st.weak, pct: st.roundPct, result: st.partRes });
  return card || `<div class="btns" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">${again.replace('class="btn"', 'class="btn go"')}</div>`;
}
function nextButtons() {
  const nx = st.next; if (!nx) return '';
  if (nx.kind === 'up') return `<button class="btn" data-act="up" data-k="${nx.level}">Move up to ${nx.level}</button>`;
  if (nx.topic && nx.topic !== st.topic) return `<button class="btn" data-act="topic" data-k="${nx.topic}">Practise ${NAMES[nx.topic].split(' · ')[0]}</button>`;
  return '';
}

// What went wrong, for the analysis page: the wrong rule (case, aspect, preposition…) or the right rule with a wrong form
function diagnose(q) {
  const r = st.res[st.i] || {}; if (r.a && r.f) return null;
  // the rule's own name (Accusative, Perfective …), not the word on the button (a verb, a preposition)
  const kname = o => o ? String(opt(o).name).split(' · ').pop() : '';
  const want = kname(q.o1[q.a1]), f = st.pickF || '';
  if (!ONE()) {
    if (!r.a) return { s: 'rule', w: want, g: kname(q.o1[st.p1]) };
    return { s: 'form', w: (q.labels && q.labels[q.a2]) || q.forms[q.a2], g: kindOfForm(q, f) || f };
  }
  if (GP(q)) {
    const p = optLabel(q.o1[q.a1]);
    if (norm(f).startsWith(norm(p) + ' ') || M() === 'type') { const rest = norm(f).startsWith(norm(p) + ' ') ? f.slice(p.length + 1) : f; const k = kindOfForm(q, q.forms.find(x => norm(x) === norm(rest)) || ''); return { s: 'form', w: (q.labels && q.labels[q.a2]) || want, g: k || rest }; }
    return { s: 'prep', w: p, g: f.split(' ')[0] };
  }
  const k = kindOfForm(q, q.forms.find(x => norm(x) === norm(f)) || '');
  if (k && k !== shortName(q.o1[q.a1])) { const j = q.forms.findIndex(x => norm(x) === norm(f)); return { s: 'rule', w: want, g: q.o1[j] ? kname(q.o1[j]) : k }; }
  return { s: 'form', w: q.forms[q.a2], g: f };
}
// the grammar-review card of an item: its line, topic and rule (the mix prefixes rules with the line id)
function srsKey(q) {
  const line = q.ex || EX.id, rule = q.ex && String(q.rule || '').startsWith(q.ex + ':') ? q.rule.slice(q.ex.length + 1) : q.rule;
  return COACH.srs.keys.line(line, q.ot || q.t, rule);
}
function track(q, ok) {
  if (COACH) COACH.record(q.ex || EX.id, q.ot || q.t, ok, q.ru);
  if (COACH && COACH.srs) { const typed = M() === 'type' || M() === 'say', k = ONE() ? 1 : 1.5; st.srsR = COACH.srs.answer(srsKey(q), ok, COACH.srs.speed(Date.now() - (st.t0 || 0), (typed ? 12000 : 8000) * k, (typed ? 40000 : 25000) * k), q.lv || (EX.levels || {})[q.ot || q.t]); }
  if (COACH && COACH.logErr && !ok) { const d = diagnose(q); if (d) COACH.logErr(Object.assign({ l: q.ex || EX.id, t: q.ot || q.t, lv: q.lv, ru: q.ru, r: q.rule || '' }, d)); }
  seen.add(q.ru); LS.set(EX.id + '-seen', [...seen]);
  if (ok) miss.delete(q.ru); else miss.add(q.ru);
  LS.set(EX.id + '-miss', [...miss]);
  if (q.ex && q.ex !== EX.id) { const m2 = new Set(LS.get(q.ex + '-miss', [])); if (ok) m2.delete(q.ru); else m2.add(q.ru); LS.set(q.ex + '-miss', [...m2]); }   // mixes keep each line’s mistake list up to date
}
function pickA(k) {
  const q = cur(); st.p1 = k; st.res[st.i] = { a: k === q.a1 }; st.step = 2; st.fx = 'a'; render();
  if (M() === 'type') { const i = $('ans'); if (i) i.focus({ preventScroll: true }); }
  reveal($('s2'));
}
function pickF(f) {
  const q = cur();
  if (ONE()) {
    const ok = norm(f) === norm(full(q)) || (GP(q) && M() === 'type' && norm(f) === norm(q.forms[q.a2])) || isAlso(q, f, true) || (M() === 'type' && isAlso(q, f, false));
    st.p1 = q.a1; st.res[st.i] = { a: ok, f: ok };
  } else st.res[st.i].f = norm(f) === norm(q.forms[q.a2]) || isAlso(q, f, false);
  st.pickF = f; st.step = 3; st.fx = 'f'; st.doneAt = Date.now(); try { localStorage.setItem('gr-taphint', (+localStorage.getItem('gr-taphint') || 0) + 1); } catch (e) {}
  track(q, st.res[st.i].a && st.res[st.i].f);
  render();
  if (window.GRVoice && M() !== 'listen') { if (M() === 'say') GRVoice.say(spoken(q), LG.code); else GRVoice.auto(spoken(q), LG.code); }   // hear the whole sentence; after speaking it, always   // hear the whole sentence once it is answered
  const nx = $('next'); if (nx) nx.focus({ preventScroll: true });
  // A right answer doesn't scroll, so the second tap on it lands where the first did (the bar at the bottom says ✓ Correct).
  // After a wrong one the explanation is brought into view.
  if (!(st.res[st.i].a && st.res[st.i].f)) reveal($('exp'));
}
// "↻ Next review of this rule: in 4 days · Too easy"
function srsLine() {
  const R = st.srsR; if (!R || !COACH || !COACH.srs) return '';
  const when = COACH.srs.when(R.card), ok = R.card.ok;
  if (st.srsEasy) return `<span class="srsline" title="Too easy: this rule comes back ${when}">↻ Review ${when}</span><button type="button" class="srsbtn" data-act="easyundo">Undo</button>`;
  if (!ok) return `<span class="srsline bad" title="This rule comes back in your reviews">↻ Review ${when === 'today' ? 'later today' : when}</span>`;
  const below = R.card.lvb > 1 && !R.ahead ? ` (later than usual: it’s below your level, ${COACH.myLevel ? COACH.myLevel() : ''})` : '';
  return `<span class="srsline" title="Next review of this rule: ${when}${below}">↻ Review ${when}</span><button type="button" class="srsbtn" data-act="easy" title="Push this rule at least two months away">Too easy</button>`;
}
function next() {
  if (st.busy) return; st.busy = true;
  if (EX.adaptive && st.i + 1 >= st.round.length) {
    const k = EX.adaptive.next(st.round.map((k, j) => ({ k, q: Q[k], r: st.res[j], mode: j === st.i ? M() : undefined, n: j === st.i ? (st.fo || []).length : undefined })));
    if (k != null) st.round.push(k);
  }
  const card = $('card');
  const go = () => {
    st.busy = false; st.i++; st.srsEasy = null; enterQ(); st.fx = 'card'; render();
    const top = card.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.5) window.scrollBy({ top: top - 16, behavior: RM.matches ? 'auto' : 'smooth' });
    if (st.i >= st.round.length) { const a = $('again'); if (a) a.focus({ preventScroll: true }); if (COACH) LS.set((LG.P || 'gr-') + 'done-' + (EX.doneId || EX.id), COACH.dkey()); if (window.GRSession) GRSession.offer($('card')); }
  };
  if (RM.matches) go(); else { card.classList.remove('enter'); card.classList.add('leave'); setTimeout(go, 170); }
}
function toggleMore() {
  st.open = !st.open;
  const p = $('panel'), b = $('more'); if (!p || !b) return;
  p.classList.toggle('open', st.open); p.toggleAttribute('inert', !st.open);
  b.setAttribute('aria-expanded', st.open); b.querySelector('span').textContent = st.open ? 'Hide' : 'Why?';
  if (st.open) setTimeout(() => reveal(p), RM.matches ? 0 : 120);
}
const savePrefs = () => LS.set(EX.id + '-prefs', { topic: st.topic, mode: st.mode });
function setLevel(l) { st.level = l; LS.set(LG.levelKey, l); newRound(); }
function setTopic(t) {
  const [tk, sk] = String(t).split('/');
  st.topic = tk; st.sub = sk && subOf(tk, sk) ? sk : null; savePrefs(); newRound();
  const b = $('t-' + (st.sub ? tk + '-' + st.sub : tk)); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

$('card').addEventListener('click', e => {
  // the bar at the bottom can lie over the lower answers on a short screen: a tap on it counts as tapping the answer again
  if (st.step === 3 && e.target.closest('.dock') && !e.target.closest('button')) { const r = st.res[st.i] || {}; if (Date.now() - (st.doneAt || 0) > (r.a && r.f ? 120 : 400)) next(); return; }
  const b = e.target.closest('button[data-act]'); if (!b || b.disabled) return;
  // tapping an answer again once it is marked moves on (instead of the Next button)
  if (b.getAttribute('aria-disabled') === 'true') {
    // a double tap on a right answer moves on (0.12 s is enough to ignore one tap counted twice); after a wrong answer, wait 0.4 s
    const r = st.res[st.i] || {}, wait = r.a && r.f ? 120 : 400;
    if (st.step === 3 && Date.now() - (st.doneAt || 0) > wait) next();
    return;
  }
  const a = b.dataset.act;
  if (a === 'a' && st.step === 1) pickA(+b.dataset.k);
  else if (a === 'f' && st.step === 2) pickF(b.dataset.k);
  else if (a === 'next') next();
  else if (a === 'new') newRound();
  else if (a === 'topic') setTopic(b.dataset.k);
  else if (a === 'more') toggleMore();
  else if (a === 'report' && window.GRReport) {
    const q = cur(), r = st.res[st.i] || {};
    GRReport.open({ line: q.ex || EX.id, topic: q.ot || q.t, sentence: q.ru, en: q.en, answer: full(q), forms: [...new Set(q.forms)], picked: st.pickF || '', guess: r.f === false ? 'also' : 'sentence' });
  }
  else if (a === 'easy' && st.srsR) { const r = COACH.srs.tooEasy(st.srsR.key); if (r) { st.srsEasy = r.prev; st.srsR = r; } st.fx = ''; render(); }
  else if (a === 'easyundo' && st.srsR) { COACH.srs.restore(st.srsR.key, st.srsEasy); st.srsR = { card: COACH.srs.card(st.srsR.key), key: st.srsR.key }; st.srsEasy = null; st.fx = ''; render(); }
  else if (a === 'en') { st.showEn = true; render(); }
  else if (a === 'say' || a === 'slow') { const q = cur(); if (q) say(spoken(q), a === 'slow'); }
  else if (a === 'mic') mic(b);
  else if (a === 'begin' && EX.intro) { if (EX.begin) EX.begin(b.dataset.k); st.begun = true; newRound(); }
  else if (a === 'saypick') { st.sayPick = true; st.fx = ''; render(); }
  else if (a === 'selfok') pickF(st.selfRight);
  else if (a === 'selfbad') pickF(SAID);
  else if (a === 'me' && st.selfRec) { if (window.GRVoice) GRVoice.stop(); const au = st.selfAudio || (st.selfAudio = new Audio(st.selfRec.url)); au.setAttribute('playsinline', ''); au.currentTime = 0; au.play().catch(() => {}); }
  else if (a === 'model') { const q = cur(); if (st.selfAudio) st.selfAudio.pause(); if (q) say(spoken(q)); }
  else if (a === 'asr' && st.selfRec) checkRec();
  else if (a === 'level') setLevel(b.dataset.k);
  else if (a === 'up') { st.topic = 'smart'; savePrefs(); setLevel(b.dataset.k); }
});
$('card').addEventListener('submit', e => { e.preventDefault(); const v = $('ans').value; if (!v.trim()) return; pickF(v); });
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey || e.altKey || !st.round.length) return;
  const d = parseInt(e.key, 10);
  if (d >= 1 && d <= 9 && st.i < st.round.length) {
    if (st.step === 1 && st.o1[d - 1] !== undefined) pickA(st.o1[d - 1]);
    else if (st.step === 2 && M() !== 'type' && !(M() === 'say' && !st.sayPick) && st.fo[d - 1]) pickF(st.fo[d - 1]);
  }
});
$('topics').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTopic(b.dataset.t); });
$('lvls').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLevel(b.dataset.l); });
if ($('steps')) $('steps').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.steps = b.dataset.s; LS.set('gr-steps', st.steps); newRound(); });
$('modes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.m; savePrefs(); if (st.step === 2) { st.sayPick = false; st.selfRec = null; st.sayMsg = ''; } render(); });
if ($('ens')) $('ens').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.en = b.dataset.e; LS.set('gr-en2', st.en); render(); });
$('sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.size = +b.dataset.n; LS.set('gr-size', st.size); newRound(); });

const prefs = LS.get(EX.id + '-prefs', {});
const size = LS.get('gr-size', 10);
const lvPref = LS.get(LG.levelKey, 'all');
const hashFull = decodeURIComponent((location.hash || '').slice(1)), hashT = hashFull.split('/')[0], hashSub = hashFull.split('/')[1] || '';
st = { level: lvPref === 'all' || LEVELS.some(l => l.code === lvPref) ? lvPref : 'all', topic: EX.lockTopic ? 'smart' : TOP[hashT] ? hashT : TOP[prefs.topic] ? prefs.topic : 'smart', mode: ['type', 'listen', 'say'].includes(prefs.mode) ? prefs.mode : 'pick', size: SIZES.includes(size) ? size : 10, round: [], i: 0, res: [], step: 1, o1: [], fo: [], p1: null, pickF: null, open: false, en: LS.get('gr-en2', 'always') === 'after' ? 'after' : 'always', showEn: false, steps: LS.get('gr-steps', 'one') === 'two' ? 'two' : 'one' };
st.sub = !EX.lockTopic && st.topic === hashT && subOf(hashT, hashSub) ? hashSub : null;
// a topic opened from a link: if your level filter leaves nothing in it, show every level
if (TOP[hashT] && EX.topics[hashT] && !poolFor(st.topic).length) st.level = 'all';
if (COACH && COACH.srs && !EX.multi) COACH.srs.seed(EX.id, Q);
(function () {   // the Speak button (pages built before it existed), and Listen & speak sets the mode itself
  const g = $('modes'); if (!g) return;
  if (!g.querySelector('[data-m="say"]')) g.insertAdjacentHTML('beforeend', '<button id="m-say" data-m="say">Speak</button>');
  if (EX.modeFor) { const sec = g.closest('.grp'); if (sec) sec.hidden = true; }
})();
if (st.mode === 'say' || EX.modeFor) needSpeech();
newRound();
try { if ('serviceWorker' in navigator && window.top === window && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register(LG.root + 'sw.js', { scope: LG.root }).catch(() => {})); } catch (e) {}
window.__gr = { level: () => cur() && cur().lv, answer: () => full(cur()), sentence: () => spoken(cur()), mode: () => M(), forms: () => st.fo.slice() };   // used by the automated tests
}
