/* "Where you need help": reads every answer the app has stored and writes a diagnosis.
   Sources: each line's topic stats (<line>-stats), the mistake log (gr-errlog / de-errlog: what was needed and
   what you chose), the harder tasks (…chal-areas), weekly snapshots and the flashcard history. */
(function () {
  const C = window.GRCoach, CAT = window.CATALOG || [], LG = window.GR_L || { code: 'ru', P: 'gr-', levelKey: 'gr-level', vocPrefix: 'voc-' };
  const P = LG.P || 'gr-', ERR = ((window.GR_ERRORS || {})[LG.code]) || {}, ORDER = C.ORDER;
  const $ = id => document.getElementById(id);
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const en = n => String(n).split(' · ').pop();
  const pct = (a, b) => b ? Math.round(a / b * 100) : null;
  const GRAM = CAT.filter(L => L.topics);
  const href = (L, k) => '../' + L.href + (k ? '#' + encodeURIComponent(k) : '');
  const guide = (id, t) => { const map = ((window.GUIDE_MAP || {})[LG.code]) || {}; const a = map[id + ':' + t] || map[id] || ''; return '../grammar/' + (a ? '#' + a : ''); };
  const DAY = 864e5, now = Date.now();
  const GROUP = { verbs: 'Verbs', nouns: 'Nouns, cases and prepositions', adj: 'Adjectives', syntax: LG.code === 'de' ? 'Sentence structure' : 'Pronouns and clauses', adv: 'Advanced', mixed: 'Mixed tasks', basics: 'The basics' };

  // ---------- 1. every topic with its evidence ----------
  const topics = [];
  GRAM.forEach(L => {
    const s = C.stats(L.id);
    L.topics.forEach(tp => {
      const raw = s[tp.k] || {}, st = C.state(L.id, tp.k, s), r = raw.placed ? '' : (raw.r || '');
      const recent = r.length ? pct([...r].filter(c => c === '1').length, r.length) : null;
      // trend inside the last answers: second half against first half
      let trend = 0; if (r.length >= 8) { const h = Math.floor(r.length / 2), a = [...r.slice(0, h)].filter(c => c === '1').length / h, b = [...r.slice(h)].filter(c => c === '1').length / (r.length - h); trend = Math.round((b - a) * 100); }
      topics.push({ L, k: tp.k, name: en(tp.name), lv: tp.lv, n: raw.placed ? 0 : (raw.n || 0), ok: raw.ok || 0, ev: r.length, recent, st: raw.placed ? 'placed' : st.st, last: raw.t || 0, trend });
    });
  });
  const est = C.estimate(CAT);
  const chosen = LS.get(LG.levelKey, 'all');
  const base = chosen !== 'all' ? chosen : (est.working || est.reached || 'A1');
  const top = Math.min(ORDER.indexOf(base) + 1, ORDER.length - 1);
  const inWindow = t => ORDER.indexOf(t.lv) <= top;
  const answered = topics.reduce((a, t) => a + t.n, 0);
  const tried = topics.filter(t => t.ev >= 4);

  // ---------- 2. mistakes: what was needed, what was chosen ----------
  const log = C.errors ? C.errors() : [];
  const recentLog = log.filter(e => now - e.d < 90 * DAY);
  const lineOf = id => CAT.find(L => L.id === id);
  const topicOf = (id, k) => topics.find(t => t.L.id === id && t.k === k);
  // confusions in the normal exercises (wrong rule chosen)
  const conf = {};
  recentLog.filter(e => e.s === 'rule' && e.w && e.g && e.w !== e.g).forEach(e => { const key = e.l + '|' + e.w + '|' + e.g; (conf[key] = conf[key] || { l: e.l, w: e.w, g: e.g, n: 0, ex: [] }).n++; if (conf[key].ex.length < 2 && !conf[key].ex.includes(e.ru)) conf[key].ex.push(e.ru); });
  const confs = Object.values(conf).sort((a, b) => b.n - a.n);
  // rule mistakes against form mistakes, per topic
  const kind = {};
  recentLog.filter(e => !String(e.l).endsWith('chal')).forEach(e => { const key = e.l + ':' + e.t; const k = kind[key] = kind[key] || { rule: 0, form: 0, prep: 0 }; if (e.s === 'rule') k.rule++; else if (e.s === 'prep') k.prep++; else k.form++; });
  // the harder tasks: kinds of mistake
  const codes = {};
  recentLog.filter(e => String(e.l).endsWith('chal')).forEach(e => { const c = codes[e.s] = codes[e.s] || { code: e.s, n: 0, areas: {}, ex: [] }; c.n++; if (e.a) c.areas[e.a] = (c.areas[e.a] || 0) + 1; if (c.ex.length < 2 && !c.ex.includes(e.ru)) c.ex.push(e.ru); });
  const codeList = Object.values(codes).sort((a, b) => b.n - a.n);
  const chalAreas = LS.get(P + 'chal-areas', {});

  // well-known confusions, explained in one line
  const PAIRS = LG.code === 'de' ? {
    'Accusative|Dative': 'Two-way prepositions: wohin? (movement) takes the accusative, wo? (location) the dative. Also helfen, danken, gefallen, gehören take the dative.',
    'Nominative|Accusative': 'Only the masculine changes (der → den, ein → einen). Find the subject with wer? and the object with wen?.',
    'Dative|Genitive': 'wegen, trotz, während, statt take the genitive in writing; whose = genitive.',
    'Accusative|Genitive': 'wegen, trotz, während, statt take the genitive; für, durch, ohne, gegen, um the accusative.',
    'haben|sein': 'sein for movement from A to B and change of state, plus sein, bleiben, passieren; haben for everything else.'
  } : {
    'Accusative|Prepositional': 'в / на: где? (location) takes the prepositional, куда? (direction) the accusative.',
    'Accusative|Genitive': 'нет / не было take the genitive; animate masculine objects look like the genitive (вижу брата); a plain object is accusative.',
    'Accusative|Dative': 'звонить, помогать, советовать, мешать take the dative, although English uses a direct object.',
    'Instrumental|Nominative': 'After работать, стать and быть (past and future), a role or job goes in the instrumental.',
    'Genitive|Nominative': 'After нет and quantities (много, мало, 5 and above) the noun is genitive.',
    'Dative|Genitive': 'к + dative (towards someone); у, от, из, с + genitive.',
    'Instrumental|Prepositional': 'с (“with”), над, под, перед, за take the instrumental; о and в / на for location the prepositional.'
  };
  const pairHint = (a, b) => PAIRS[a + '|' + b] || PAIRS[b + '|' + a] || '';

  // ---------- 3. ranking: what needs help most ----------
  // weak recent accuracy, enough evidence, at or below your level counts more, and recent topics count more
  const need = tried.map(t => {
    const fresh = Math.max(0.4, 1 - (now - t.last) / (60 * DAY));
    const lvW = ORDER.indexOf(t.lv) <= ORDER.indexOf(base) ? 1.25 : 1;
    const conf = Math.min(1, t.ev / 10);
    return Object.assign({ score: (100 - t.recent) * conf * lvW * fresh }, t);
  }).filter(t => t.recent < 80).sort((a, b) => b.score - a.score);
  const strong = tried.filter(t => t.recent >= 85).sort((a, b) => b.recent - a.recent || b.ev - a.ev);
  const untested = topics.filter(t => inWindow(t) && t.ev < 4 && t.st !== 'placed').sort((a, b) => ORDER.indexOf(a.lv) - ORDER.indexOf(b.lv));

  // areas: grammar groups
  const areas = {};
  topics.forEach(t => { const g = t.L.group || 'other', A = areas[g] = areas[g] || { g, n: 0, ok: 0, tried: 0, total: 0, wTot: 0 }; if (inWindow(t)) A.total++; if (t.ev >= 4) { A.tried += inWindow(t) ? 1 : 0; A.ok += t.recent * t.ev; A.n += t.ev; } });
  const areaList = Object.values(areas).filter(a => a.total || a.n).map(a => Object.assign(a, { acc: a.n ? Math.round(a.ok / a.n) : null })).sort((a, b) => (a.acc ?? 101) - (b.acc ?? 101));

  // ---------- 4. writing ----------
  const days = new Set(Object.keys(LS.get('gr-log', {}))).size;
  const lvName = c => { const l = (window.CEFR || []).find(x => x.code === c); return l ? l.en : c; };
  const nameList = arr => arr.length <= 1 ? (arr[0] || '') : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
  const tlink = t => `<a href="${href(t.L, t.k)}">${esc(t.name)}</a> <span class="tl2">(${esc(t.L.en)})</span>`;
  const times = n => n === 1 ? 'once' : n + ' times';
  let summary;
  if (answered < 25) {
    summary = `<p class="lead">There isn’t enough to go on yet: ${answered ? `${answered} grammar answers so far` : 'no grammar answers yet'}. A diagnosis needs a few answers in every topic around your level.</p>
<p>The quickest way to get one is a <b>check-up round</b>: two questions from each topic the app knows least about. After two or three of those, this page can say where the difficulties are.</p>`;
  } else {
    const wp = est.working && est.per[est.working];
    const lvl = est.reached ? `Your grammar is solid up to <b>${est.reached}</b>${wp ? `, and you are working on ${est.working} (${wp.solid} of ${wp.total} topics solid)` : ''}.` : `You are working on <b>${est.working || 'A1'}</b>${wp ? ` (${wp.solid} of ${wp.total} topics solid)` : ''}.`;
    const bestA = areaList.filter(a => a.acc !== null && a.n >= 12).slice().sort((a, b) => b.acc - a.acc)[0];
    const worstA = areaList.filter(a => a.acc !== null && a.n >= 12)[0];
    const top3 = need.slice(0, 3);
    const c0 = confs[0], k0 = codeList[0];
    summary = `<p class="lead">${lvl} This is based on ${answered} answers${days > 1 ? ` over ${days} days` : ''}.</p>
<p>${bestA && worstA && bestA !== worstA ? `Your strongest area is <b>${esc(GROUP[bestA.g] || bestA.g)}</b> (${bestA.acc}% right lately); the weakest is <b>${esc(GROUP[worstA.g] || worstA.g)}</b> (${worstA.acc}%). ` : ''}${top3.length ? `You need the most help with ${nameList(top3.map(tlink))}.` : 'No topic is clearly weak right now.'}</p>
${c0 && c0.n >= 2 ? `<p>Your most frequent mix-up: choosing <b>${esc(c0.g)}</b> where <b>${esc(c0.w)}</b> was needed (${times(c0.n)}${lineOf(c0.l) ? `, in ${esc(lineOf(c0.l).en)}` : ''}).${pairHint(c0.w, c0.g) ? ' ' + esc(pairHint(c0.w, c0.g)) : ''}</p>` : ''}
${k0 && k0.n >= 2 ? `<p>In the harder tasks, the most common mistake type is <b>${esc((ERR[k0.code] || {}).name || k0.code)}</b> (${times(k0.n)}).</p>` : ''}
${untested.length ? `<p>${untested.length} topic${untested.length > 1 ? 's' : ''} at or near your level ${untested.length > 1 ? 'have' : 'has'} too few answers to judge. A check-up round fills the gaps.</p>` : ''}`;
  }
  $('summary').innerHTML = summary + `<div class="abtns"><a class="btn go" href="../mix/#checkup">Run a check-up round</a>${CAT.find(L => String(L.id).endsWith('chal')) ? `<a class="btn" href="../${CAT.find(L => String(L.id).endsWith('chal')).href}">Harder tasks</a>` : ''}</div>`;

  // focus cards
  const focus = need.slice(0, 4).map(t => {
    const key = t.L.id + ':' + t.k, k = kind[key] || { rule: 0, form: 0, prep: 0 }, tot = k.rule + k.form + k.prep;
    const tc = confs.filter(c => c.l === t.L.id).slice(0, 2);
    let what = '';
    if (tot >= 3) {
      if (k.rule >= k.form * 1.5) what = `Mostly the <b>rule</b> (${k.rule} of ${tot} mistakes): you pick the wrong ${t.L.id.includes('aspect') ? 'aspect' : 'case or form type'}, not just a wrong ending.`;
      else if (k.form >= k.rule * 1.5) what = `Mostly the <b>endings</b> (${k.form} of ${tot} mistakes): you usually know the rule but the form comes out wrong. The tables help here.`;
      else if (k.prep >= 2) what = `Often the <b>preposition</b> itself (${k.prep} of ${tot} mistakes).`;
      else what = `A mix of wrong rules (${k.rule}) and wrong endings (${k.form}).`;
    }
    const mix = tc.map(c => `<li>${esc(c.g)} instead of ${esc(c.w)} <b>${c.n}×</b>${pairHint(c.w, c.g) ? `<small>${esc(pairHint(c.w, c.g))}</small>` : ''}</li>`).join('');
    const tr = t.trend >= 15 ? '<span class="up">getting better</span>' : t.trend <= -15 ? '<span class="down">getting worse</span>' : '';
    return `<article class="focus"><div class="fh"><b>${esc(t.name)}</b><span class="lvb">${t.lv}</span></div><p class="fl">${esc(t.L.en)}</p>
<div class="meter"><i style="width:${t.recent}%"></i></div><p class="fnum"><b>${t.recent}%</b> right in your last ${t.ev} answers ${tr}</p>
${what ? `<p>${what}</p>` : ''}${mix ? `<ul class="mixups">${mix}</ul>` : ''}
<p class="factions"><a class="btn go" href="${href(t.L, t.k)}">Practise</a><a class="btn" href="${guide(t.L.id, t.k)}">Read the rule</a></p></article>`;
  }).join('');
  $('focus').innerHTML = focus || `<p class="note">${answered < 25 ? 'Nothing to show yet.' : 'No weak topics right now: every topic you have practised is above 80%. Try the next level or the harder tasks.'}</p>`;

  // mix-ups across the app
  const confRows = confs.filter(c => c.n >= 2).slice(0, 8).map(c => `<li><div><b>${esc(c.g)}</b> instead of <b>${esc(c.w)}</b> <span class="cnt">${c.n}×</span><small>${esc(lineOf(c.l) ? lineOf(c.l).en : c.l)}${pairHint(c.w, c.g) ? ' · ' + esc(pairHint(c.w, c.g)) : ''}</small>${c.ex[0] ? `<small class="ex" lang="${LG.code}">${esc(c.ex[0])}</small>` : ''}</div></li>`).join('');
  const codeRows = codeList.slice(0, 8).map(c => { const e = ERR[c.code] || { name: c.code, tip: '' }; const ar = Object.entries(c.areas).sort((a, b) => b[1] - a[1]).map(([a]) => (lineOf(a) || {}).en || a).slice(0, 2).join(', '); return `<li><div><b>${esc(e.name)}</b> <span class="cnt">${c.n}×</span>${ar ? `<small>${esc(ar)}</small>` : ''}<small>${esc(e.tip)}</small>${c.ex[0] ? `<small class="ex" lang="${LG.code}">${esc(c.ex[0])}</small>` : ''}</div></li>`; }).join('');
  $('patterns').innerHTML = (confRows ? `<h3>Mix-ups in the exercises</h3><ul class="plist">${confRows}</ul>` : '') + (codeRows ? `<h3>Mistake types in the harder tasks</h3><ul class="plist">${codeRows}</ul>` : '') ||
    '<p class="note">Patterns appear after a few mistakes. Each wrong answer records what was needed and what you chose; the harder tasks also name the type of mistake.</p>';

  // area map
  $('areas').innerHTML = `<ul class="alist">${areaList.map(a => `<li><span class="an">${esc(GROUP[a.g] || a.g)}</span><span class="ab"><i class="${a.acc === null ? '' : a.acc >= 85 ? 'ok' : a.acc >= 65 ? 'mid' : 'low'}" style="width:${a.acc ?? 0}%"></i></span><span class="av">${a.acc === null ? '—' : a.acc + '%'}</span><small>${a.tried} of ${a.total} topics at your level tested${a.n ? ` · ${a.n} answers` : ''}</small></li>`).join('')}</ul>
${Object.keys(chalAreas).length ? `<h3>Harder tasks by grammar line</h3><ul class="alist">${Object.entries(chalAreas).map(([id, a]) => { const r = a.r || '', acc = r.length ? pct([...r].filter(c => c === '1').length, r.length) : null; return `<li><span class="an">${esc((lineOf(id) || {}).en || id)}</span><span class="ab"><i class="${acc === null ? '' : acc >= 85 ? 'ok' : acc >= 65 ? 'mid' : 'low'}" style="width:${acc ?? 0}%"></i></span><span class="av">${acc === null ? '—' : acc + '%'}</span><small>${a.n} gaps</small></li>`; }).join('')}</ul><p class="note">The same rule is harder inside a long sentence. A big gap between a line’s own score and its score here means the rule isn’t automatic yet.</p>` : ''}`;

  // strengths and gaps
  $('strong').innerHTML = strong.length ? `<ul class="chips2">${strong.slice(0, 10).map(t => `<li><a href="${href(t.L, t.k)}">${esc(t.name)}</a> <span>${t.recent}%</span></li>`).join('')}</ul>` : '<p class="note">Topics at 85% or better will show here.</p>';
  $('gaps').innerHTML = untested.length ? `<p>Too few answers (under 4) to judge, at your level (${base}) or one above:</p><ul class="chips2 gap">${untested.slice(0, 16).map(t => `<li><a href="${href(t.L, t.k)}">${esc(t.name)}</a> <span>${t.lv}</span></li>`).join('')}</ul><p><a class="btn go" href="../mix/#checkup">Check-up round</a></p>` : '<p class="note">Every topic at your level has enough answers.</p>';

  // trend from the weekly snapshots
  const snaps = C.snapshot(GRAM), wks = Object.keys(snaps).sort();
  if (wks.length >= 2) {
    const first = snaps[wks[0]], last = snaps[wks[wks.length - 1]], ups = [], downs = [];
    Object.entries(last).forEach(([k, v]) => { const o = first[k]; if (!o || o.p === null || v.p === null) return; const d = v.p - o.p; const [id, t] = [k.slice(0, k.lastIndexOf(':')), k.slice(k.lastIndexOf(':') + 1)]; const T = topicOf(id, t); if (!T) return; if (d >= 10) ups.push([T, d]); if (d <= -10) downs.push([T, d]); });
    $('trend').innerHTML = `<p class="note">Since ${wks[0]} (${wks.length} weeks).</p>${ups.length ? `<h3>Improved</h3><ul class="chips2">${ups.sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t, d]) => `<li>${tlink(t)} <span class="up">+${d}</span></li>`).join('')}</ul>` : ''}${downs.length ? `<h3>Slipped</h3><ul class="chips2">${downs.sort((a, b) => a[1] - b[1]).slice(0, 6).map(([t, d]) => `<li>${tlink(t)} <span class="down">${d}</span></li>`).join('')}</ul>` : ''}${!ups.length && !downs.length ? '<p class="note">No topic has moved by 10 points or more.</p>' : ''}`;
  } else $('trend').innerHTML = '<p class="note">Trends start next week: this week’s scores are saved now.</p>';

  // flashcards
  const srs = LS.get(LG.vocPrefix + 'srs', {}), vlog = LS.get(LG.vocPrefix + 'log', {});
  const cards = {}; Object.entries(srs).forEach(([k, s]) => { const id = k.split('|')[0]; (cards[id] = cards[id] || []).push(s); });
  const ids = Object.keys(cards), hard = ids.filter(id => cards[id].some(s => (s.lap || 0) > 0 || (s.ease && s.ease < 2.3))).length;
  const learned = ids.filter(id => cards[id].every(s => s.q === 'review')).length;
  const lastDays = Object.keys(vlog).filter(k => now - new Date(k) < 30 * DAY), rv = lastDays.reduce((a, k) => a + (vlog[k].r || 0), 0), ag = lastDays.reduce((a, k) => a + (vlog[k].a || 0), 0);
  const rp = lastDays.reduce((a, k) => a + (vlog[k].rp || 0), 0), ap = lastDays.reduce((a, k) => a + (vlog[k].ap || 0), 0), rr = lastDays.reduce((a, k) => a + (vlog[k].rr || 0), 0), ar = lastDays.reduce((a, k) => a + (vlog[k].ar || 0), 0);
  const ret = rv ? 100 - pct(ag, rv) : null, retP = rp ? 100 - pct(ap, rp) : null, retR = rr ? 100 - pct(ar, rr) : null;
  const VOC = CAT.find(L => L.vocab);
  $('words').innerHTML = ids.length ? `<div class="nums4"><div><b>${learned}</b><span>cards learned</span></div><div><b>${hard}</b><span>hard cards (forgotten at least once)</span></div><div><b>${ret === null ? '—' : ret + '%'}</b><span>remembered, last 30 days</span></div><div><b>${retR === null || retP === null ? '—' : retR + '% / ' + retP + '%'}</b><span>recognise / recall</span></div></div>
${retR !== null && retP !== null && retR - retP >= 12 ? `<p>You recognise words much better than you can produce them (${retR}% against ${retP}%). Turn on <b>Type the answer</b> for recall cards to make them stick.</p>` : ''}
${hard >= 10 ? `<p>${hard} cards keep coming back. <a href="../${VOC ? VOC.href : 'vocabulary/'}#study=miss">Review the ones you forgot</a>.</p>` : ''}
<p class="note">New flashcards follow your measured level; see the flashcard settings.</p>` : '<p class="note">No flashcard reviews yet.</p>';

  // plan
  const plan = [];
  need.slice(0, 2).forEach(t => plan.push(`Two rounds of <a href="${href(t.L, t.k)}">${esc(t.name)}</a> (${esc(t.L.en)}), after reading <a href="${guide(t.L.id, t.k)}">the rule</a>.`));
  if (confs[0] && confs[0].n >= 3) plan.push(`Watch for ${esc(confs[0].g)} vs ${esc(confs[0].w)}: before answering, name the trigger (the verb, the preposition, the question).`);
  if (codeList[0] && codeList[0].n >= 2) plan.push(`In the harder tasks, check every gap for <b>${esc((ERR[codeList[0].code] || {}).name || codeList[0].code)}</b> before you move on.`);
  if (untested.length) plan.push(`One <a href="../mix/#checkup">check-up round</a> to test ${Math.min(untested.length, 12)} untested topics.`);
  const chal = CAT.find(L => String(L.id).endsWith('chal'));
  if (chal && tried.length >= 6) plan.push(`One round of <a href="../${chal.href}">harder tasks</a> a day: they combine rules the way real sentences do.`);
  if (!plan.length) plan.push('Do the daily mix every day; this page updates as you go.');
  $('plan').innerHTML = `<ol class="aplan">${plan.map(p => `<li>${p}</li>`).join('')}</ol>`;

  // text version, to paste into a message to a teacher or to Claude
  const text = () => {
    const lines = [`${LG.en} grammar: where I need help (${new Date().toISOString().slice(0, 10)})`, `Level: ${est.reached ? 'solid up to ' + est.reached + '; working on ' + (est.working || '—') : 'working on ' + (est.working || 'A1') + ' (no level fully solid yet)'}. ${answered} grammar answers.`];
    if (need.length) { lines.push('', 'Weakest topics:'); need.slice(0, 6).forEach(t => lines.push(`- ${t.name} (${t.L.en}, ${t.lv}): ${t.recent}% in the last ${t.ev} answers`)); }
    if (confs.length) { lines.push('', 'Frequent mix-ups:'); confs.slice(0, 6).forEach(c => lines.push(`- ${c.g} instead of ${c.w}, ${times(c.n)} (${(lineOf(c.l) || {}).en || c.l})${c.ex[0] ? ': ' + c.ex[0] : ''}`)); }
    if (codeList.length) { lines.push('', 'Mistake types in harder tasks:'); codeList.slice(0, 6).forEach(c => lines.push(`- ${(ERR[c.code] || {}).name || c.code}: ${c.n}${c.ex[0] ? ' (e.g. ' + c.ex[0] + ')' : ''}`)); }
    if (strong.length) lines.push('', 'Strong: ' + strong.slice(0, 8).map(t => `${t.name} ${t.recent}%`).join(', '));
    if (untested.length) lines.push('', 'Not tested enough: ' + untested.slice(0, 10).map(t => t.name).join(', '));
    if (ids.length) lines.push('', `Flashcards: ${learned} learned, ${hard} hard${ret !== null ? ', ' + ret + '% remembered' : ''}.`);
    return lines.join('\n');
  };
  $('copy').addEventListener('click', async () => {
    const t = text(), b = $('copy');
    try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; }
    catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch (e2) { b.textContent = 'Select and copy below'; } a.remove(); $('copytext').hidden = false; $('copytext').value = t; }
    setTimeout(() => { b.textContent = 'Copy as text'; }, 2500);
  });
  window.__analysis = { need, confs, codeList, untested, text };
})();
