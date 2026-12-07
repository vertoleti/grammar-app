/* Course pages: one unit (#u3) or one grammar lesson (#g09), with no hash the list of units.
   A unit lists its steps in order: grammar lessons, words, a text with a culture note, a dialogue, pronunciation, writing,
   then the checkpoint that earns its badge. A lesson shows the rule (the matching section of the grammar guide), then its
   drills, table practice, whole sentences and words. Data: CURRICULUM, CATALOG, TEXTS, PHRASES, WRITING, PRON; model: GRCourse. */
(function () {
  const K = window.GRCourse; if (!K) return;
  const $ = id => document.getElementById(id), C = window.GRCoach, CAT = window.CATALOG || [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = K.CU.lang, TEXTS = window.TEXTS || [], PH = window.PHRASES || [], WR = window.WRITING || [], PR = window.PRON || [];
  const line = id => CAT.find(x => x.id === id) || {};
  const pline = k => CAT.find(x => x.practice === k) || {}, phref = k => '../' + (pline(k).href || k + '/');
  const ST = { new: 'Not started', started: 'Started', weak: 'Needs work', good: 'Good', mastered: 'Mastered' };
  const ico = { lesson: '§', words: 'Aa', read: '¶', dialog: '“”', pron: '◉', write: '✎', check: '★' };
  const topicName = (ln, t, sub) => { const x = (ln.topics || []).find(y => y.k === t) || {}; const s = sub && (x.subs || []).find(y => y.k === sub); return s ? s.name : String(x.name || t).split(' · ')[0]; };

  const abs = h => new URL(h, location.href).href;
  const KIND = { lesson: 'Grammar', words: 'Words', read: 'Reading', dialog: 'Dialogue', pron: 'Pronunciation', write: 'Writing', check: 'Checkpoint' };
  // the page header shows where you are (the course page is shared by every unit and lesson)
  function setHead(mark, title, sub) {
    const h = document.querySelector('.head h1'), sb = document.querySelector('.head .sub'), m = document.querySelector('.head .brand .m');
    if (h) h.textContent = title; if (sb) sb.textContent = sub; if (m) m.textContent = mark;
  }
  // segmented progress: one segment per step, done ones filled, the current one outlined
  const segs = (steps, cur) => `<ol class="useg" aria-hidden="true">${steps.map((x, k) => `<li class="${x.done ? 'did' : ''}${k === cur ? ' cur' : ''}"></li>`).join('')}</ol>`;
  // what the course bar on other pages needs to know about this unit
  const unitCtx = u => K.unitCtx(u, new URL('../', location.href).href);
  function unitView(u) {
    const S = K.unitState(u), b = K.badges()[u.id], i = K.UNITS.indexOf(u), prev = K.UNITS[i - 1], next = K.UNITS[i + 1];
    document.title = `Unit ${i + 1}: ${u.title}`; document.body.dataset.where = `Unit ${i + 1}: ${u.title}`;
    setHead(String(i + 1), `Unit ${i + 1}`, `${u.lv} · ${u.title}`);
    const href = s => s.kind === 'lesson' ? `#${s.id}` : '../' + K.stepHref(u, s);
    const sub = s => {
      if (s.kind === 'lesson') return `<span lang="${L}">${esc(s.sub)}</span>`;
      if (s.kind === 'read') { const t = TEXTS.find(x => x.id === s.id); return t ? `${esc(t.en)} · ${t.lv}${t.culture ? ` · culture note: ${esc(t.culture.t)}` : ''}` : ''; }
      if (s.kind === 'dialog') { const d = PH.find(x => x.id === s.id); return d ? `${esc(d.en)} · phrases and a role-play` : esc(s.sub); }
      if (s.kind === 'write') { const w = WR.find(x => x.id === s.id); return w ? `${esc(w.en)} · ${w.words[0]}–${w.words[1]} words` : ''; }
      if (s.kind === 'pron') return 'Listen, compare and speak';
      if (s.kind === 'check') return `Questions from all ${u.lessons.length} lessons · 75% to pass`;
      return esc(s.sub);
    };
    const state = s => s.kind === 'lesson' ? `<span class="spill st-${s.state.review ? 'rev' : s.state.st}">${s.state.review ? 'Review due' : ST[s.state.st]}${s.state.pct != null && !s.state.review ? ` · ${s.state.pct}%` : ''}</span>` : s.done ? '<span class="spill st-good">Done</span>' : '';
    const named = s => { const t = s.kind === 'read' ? TEXTS.find(x => x.id === s.id) : s.kind === 'write' ? WR.find(x => x.id === s.id) : s.kind === 'dialog' ? PH.find(x => x.id === s.id) : s.kind === 'pron' ? PR.find(x => x.id === s.id) : null; return t && t.title; };
    const title = s => s.kind === 'lesson' ? esc(K.LESSONS[s.id].t) : s.kind === 'words' ? esc(u.words.label) : s.kind === 'check' ? `Earn the “${esc(u.badge.name)}” badge` : named(s) ? `<span ${s.kind === 'pron' ? '' : `lang="${L}"`}>${esc(named(s))}</span>` : esc(s.title);
    const cur = S.steps.indexOf(S.next);
    const extra = (u.extra || []).map(id => TEXTS.find(t => t.id === id)).filter(Boolean);
    $('main').innerHTML = `<section class="uhero" style="--u:var(--lv-${u.lv})">
<p class="eyebrow">Unit ${i + 1} of ${K.UNITS.length} · ${u.lv}</p><h2>${esc(u.title)}</h2><p class="can"><b>You will be able to:</b> ${esc(u.can)}</p>
<div class="uprog">${segs(S.steps, cur)}<p class="note"><b>${S.done} of ${S.total}</b> steps done${b ? ` · checkpoint passed with ${b.pct}%` : ''}</p></div>
${S.next ? `<a class="cta" href="${href(S.next)}" data-k="${cur}">${S.done ? 'Continue with' : 'Start with'} step ${cur + 1}: ${esc(S.next.kind === 'lesson' ? K.LESSONS[S.next.id].t : S.next.title)}</a>` : `<p class="note"><b>Unit complete.</b>${next ? ` <a href="#${next.id}">Next unit: ${esc(next.title)} →</a>` : ''}</p>`}
</section>
<ol class="usteps">${S.steps.map((s, k) => `<li class="${s.done ? 'is-done' : ''}${s === S.next ? ' is-now' : ''}"><a href="${href(s)}" data-k="${k}" data-step="${s.key}"><span class="sic" aria-hidden="true">${s.done ? '✓' : k + 1}</span><span class="stx"><span class="skind">${s.kind === 'lesson' ? `Lesson ${K.NUM[s.id]} · grammar` : KIND[s.kind]}</span><b>${title(s)}</b><small>${sub(s)}</small>${state(s)}</span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ol>
${extra.length ? `<h3 class="sh">More reading</h3><ul class="ulinks">${extra.map(t => `<li><a href="../reading/#t=${encodeURIComponent(t.id)}"><b lang="${L}">${esc(t.title)}</b><small>${t.lv} · ${esc(t.en)}${t.series ? ` · ${esc(t.series)}, episode ${t.ep}` : ''}</small></a></li>`).join('')}</ul>` : ''}
<div class="badgebox${b ? ' got' : ''}"><span class="bi" aria-hidden="true">${u.badge.icon}</span><span><b>${esc(u.badge.name)}</b><small>${b ? `Earned ${new Date(b.at).toLocaleDateString()}` : 'Badge for passing this unit’s checkpoint'}</small></span></div>
<nav class="unav">${prev ? `<a href="#${prev.id}">← Unit ${i}</a>` : '<span></span>'}<a href="../#course">All units</a>${next ? `<a href="#${next.id}">Unit ${i + 2} →</a>` : '<span></span>'}</nav>`;
    window.GRCourseBar && GRCourseBar.put(unitCtx(u));
  }

  // ---------- lesson ----------
  let guideDoc = null;
  async function guide() {
    if (guideDoc) return guideDoc;
    const html = await fetch('../grammar/').then(r => r.text());
    guideDoc = new DOMParser().parseFromString(html, 'text/html'); return guideDoc;
  }
  function lessonView(id) {
    const G = K.LESSONS[id], s = K.lessonState(id), u = K.unitOf[id], ui = K.UNITS.indexOf(u), S = K.unitState(u);
    const ids = K.UNITS.flatMap(x => x.lessons), j = ids.indexOf(id), prev = ids[j - 1], next = ids[j + 1];
    const at = S.steps.findIndex(x => x.kind === 'lesson' && x.id === id);
    document.title = `Lesson ${K.NUM[id]}: ${G.t}`; document.body.dataset.where = `Lesson ${K.NUM[id]}: ${G.t}`;
    setHead(String(K.NUM[id]), `Lesson ${K.NUM[id]}`, `Unit ${ui + 1} · ${G.t}`);
    const items = [];
    G.d.forEach(d => { const x = K.split(d), ln = line(x.line), t = s.topics.find(y => y.d === d) || {};
      items.push({ h: `../${ln.href || ''}#${x.topic}${x.sub ? '/' + x.sub : ''}`, t: `Drill: ${topicName(ln, x.topic, x.sub)}`, sub: `${ln.en || ''}`, st: t.st || 'new', pct: t.pct }); });
    const tab = G.tab ? (pline('tables').modes || []).find(m => m.k === G.tab) : null;
    if (tab) items.push({ h: `${phref('tables')}#${G.tab}`, t: `Table: ${tab.name}`, sub: 'Fill in the forms' });
    if (G.genus) items.push({ h: phref('genus'), t: pline('genus').modeName || pline('genus').ru || 'Noun genders', sub: 'A fast drill for the gender of common nouns' });
    items.push({ h: phref('sentences'), t: 'Whole sentences', sub: 'Translate, order and write whole sentences' });
    const parts = s.parts || {}, pdone = k => parts[k] && parts[k].best >= 70, firstOpen = items.findIndex((x, k) => !pdone(k));
    const nOk = items.filter((x, k) => pdone(k)).length;
    // one button that always knows the next thing to do: start, continue with the next part, or (when done) go on in the unit
    const nxStep = S.steps.find((x, k) => k > at && !x.done) || null;
    const go = s.done && firstOpen < 0
      ? (nxStep ? { h: '../' + K.stepHref(u, nxStep), t: `Next: ${nxStep.kind === 'lesson' ? `Lesson ${K.NUM[nxStep.id]}` : nxStep.title}`, upn: 's' } : { h: '#' + u.id, t: `Back to Unit ${ui + 1}`, upn: '' })
      : { h: items[Math.max(0, firstOpen)].h, t: nOk ? `Continue: part ${firstOpen + 1} of ${items.length}` : 'Start practising', lk: Math.max(0, firstOpen), upn: 'l' };
    const goA = cls => `<a class="${cls}" href="${go.h}"${go.upn ? ` data-upn="${go.upn}"` : ''}${go.lk != null ? ` data-lk="${go.lk}"` : ''}>${esc(go.t)}${cls === 'cta' ? '' : ' →'}</a>`;
    $('main').innerHTML = `<section class="uhero lesson" style="--u:var(--lv-${G.lv})"><p class="eyebrow">Lesson ${K.NUM[id]} · ${G.lv}${K.areaOf(id) ? ` · ${esc(K.areaOf(id).name)}` : ''}</p><h2>${esc(G.t)}</h2><p class="lex" lang="${L}">${esc(G.ex)}</p>
<div class="lstat">${s.done ? '<span class="spill st-good">Done</span>' : nOk ? '<span class="spill st-started">In progress</span>' : ''}<span>${nOk} of ${items.length} parts done</span>${s.pct != null ? `<span>${s.pct}% right lately</span>` : ''}${s.due ? `<span>${s.due} rule${s.due > 1 ? 's' : ''} due</span>` : ''}</div>
<ol class="lparts" aria-label="Parts of this lesson"><li class="is-rule">Read the rule</li>${items.map((x, k) => `<li class="${pdone(k) ? 'did' : k === firstOpen ? 'now' : ''}">${esc(/^Drill/.test(x.t) ? 'Drill' : /^Table/.test(x.t) ? 'Table' : /^Whole/.test(x.t) ? 'Sentences' : x.t)}</li>`).join('')}</ol>
${goA('cta')}${s.review ? ` <a class="cta2" href="../mix/">Review the rules due</a>` : ''}</section>
<section class="xcard rule"><p class="eyebrow">1 · The rule</p><div id="rule" lang="en"><p class="note">Loading the rule…</p></div><p class="more"><a href="../grammar/#${G.g}">Open in the grammar guide →</a></p></section>
<h3 class="sh">2 · Practise <small>one round of each part, 70% or more</small></h3><ol class="usteps">${items.map((x, k) => `<li class="${pdone(k) ? 'is-done' : ''}${k === firstOpen ? ' is-now' : ''}"><a href="${x.h}" data-li="${k}" data-upn="l" data-lk="${k}"><span class="sic" aria-hidden="true">${pdone(k) ? '✓' : k + 1}</span><span class="stx"><b>${esc(x.t)}</b><small>${esc(x.sub)}</small>${parts[k] ? `<span class="spill st-${pdone(k) ? 'good' : 'weak'}">${pdone(k) ? 'Done' : 'Try again'} · best ${parts[k].best}%</span>` : '<span class="spill">Not started</span>'}</span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ol>
<div class="lgo">${goA('btn go')}</div>
<nav class="unav">${prev ? `<a href="#${prev}">← Lesson ${K.NUM[prev]}</a>` : '<span></span>'}<a href="#${u.id}">Unit ${ui + 1}</a>${next ? `<a href="#${next}">Lesson ${K.NUM[next]} →</a>` : '<span></span>'}</nav>`;
    const ctx = unitCtx(u); ctx.cur = at;
    let nd = 0; ctx.lesson = { id, key: K.P + 'lesson-parts', n: K.NUM[id], title: G.t, href: abs('#' + id), area: K.areaOf(id) ? K.areaOf(id).short : '', items: items.map(x => ({ t: x.t, d: x.sub || '', s: /^Drill/.test(x.t) ? (G.d.length > 1 ? `Drill ${++nd}` : 'Drill') : /^Table/.test(x.t) ? 'Table' : /^Whole/.test(x.t) ? 'Sentences' : x.t, h: abs(x.h) })), cur: 0 };
    if (window.GRCourseBar) {
      GRCourseBar.put(ctx); GRCourseBar.draw(Object.assign({}, ctx, { at }), $('main')); const nb = document.querySelector('.cbar .cbar-now span'); if (nb) nb.innerHTML = `<b>Now:</b> Lesson ${K.NUM[id]}`;
      const c2 = Object.assign({}, ctx, { at }); GRCourseBar.put(c2); const card = GRCourseBar.upNext({ afterLesson: true }); GRCourseBar.put(ctx);
      const nav = document.querySelector('#main .unav'); if (card && nav) nav.insertAdjacentHTML('beforebegin', card);
    }
    guide().then(doc => {
      const sec = doc.getElementById(G.g), box = $('rule'); if (!box) return;
      if (!sec) { box.innerHTML = '<p class="note">Open the grammar guide for this rule.</p>'; return; }
      const c = sec.cloneNode(true); c.querySelectorAll('section, .exlinks, .practice, button').forEach(x => x.remove()); c.removeAttribute('id');
      box.innerHTML = c.innerHTML;
    }).catch(() => { const box = $('rule'); if (box) box.innerHTML = `<p class="note">The rule couldn’t be loaded. <a href="../grammar/#${G.g}">Open the grammar guide</a>.</p>`; });
  }

  function listView() {
    document.title = 'Units';
    $('main').innerHTML = `<ol class="usteps">${K.UNITS.map((u, i) => { const S = K.unitState(u); return `<li class="${S.passed ? 'is-done' : ''}"><a href="#${u.id}"><span class="sic" aria-hidden="true">${S.passed ? u.badge.icon : i + 1}</span><span class="stx"><b>${esc(u.title)}</b><small>${u.lv} · ${esc(u.can)} · ${S.done}/${S.total}</small></span><span class="chev" aria-hidden="true"></span></a></li>`; }).join('')}</ol>`;
  }
  function render() {
    const h = decodeURIComponent(location.hash.slice(1));
    const u = K.UNITS.find(x => x.id === h);
    if (u) unitView(u); else if (K.LESSONS[h]) lessonView(h); else listView();
    window.scrollTo(0, 0);
  }
  // steps that are done by opening them (words, dialogue) are ticked when tapped
  document.addEventListener('click', e => {
    const k = e.target.closest('a[data-k]'), li = e.target.closest('a[data-li]');
    if ((k || li) && window.GRCourseBar) { const c = GRCourseBar.get(); if (c) { if (k) c.cur = +k.dataset.k; if (li && c.lesson) c.lesson.cur = +li.dataset.li; GRCourseBar.put(c); } }
    const a = e.target.closest('a[data-step]');
    if (!a) return;
    const u = K.UNITS.find(x => x.id === location.hash.slice(1)); if (!u) return;
    if (a.dataset.step === 'dialog') K.markStep(u.id, a.dataset.step);
  });
  addEventListener('hashchange', render);
  addEventListener('pageshow', e => { if (e.persisted) render(); });
  render();
})();
