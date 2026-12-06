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
  const ST = { new: 'Not started', started: 'Started', weak: 'Needs work', good: 'Good', mastered: 'Mastered' };
  const ico = { lesson: '§', words: 'Aa', read: '¶', dialog: '“”', pron: '◉', write: '✎', check: '★' };
  const topicName = (ln, t, sub) => { const x = (ln.topics || []).find(y => y.k === t) || {}; const s = sub && (x.subs || []).find(y => y.k === sub); return s ? s.name : String(x.name || t).split(' · ')[0]; };

  function unitView(u) {
    const S = K.unitState(u), b = K.badges()[u.id], i = K.UNITS.indexOf(u), prev = K.UNITS[i - 1], next = K.UNITS[i + 1];
    document.title = `Unit ${i + 1}: ${u.title}`; document.body.dataset.where = `Unit ${i + 1}: ${u.title}`;
    const href = s => s.kind === 'lesson' ? `#${s.id}` : '../' + K.stepHref(u, s);
    const sub = s => {
      if (s.kind === 'lesson') return `<span lang="${L}">${esc(s.sub)}</span> · ${ST[s.state.st]}${s.state.pct != null ? ` ${s.state.pct}%` : ''}${s.state.review ? ' · <b class="rv">review due</b>' : ''}`;
      if (s.kind === 'read') { const t = TEXTS.find(x => x.id === s.id); return t ? `<span lang="${L}">${esc(t.title)}</span> · ${t.lv}${t.culture ? ' · culture note: ' + esc(t.culture.t) : ''}` : ''; }
      if (s.kind === 'dialog') { const d = PH.find(x => x.id === s.id); return d ? `<span lang="${L}">${esc(d.title)}</span> · ${esc(d.en)}` : esc(s.sub); }
      if (s.kind === 'write') { const w = WR.find(x => x.id === s.id); return w ? `<span lang="${L}">${esc(w.title)}</span> · ${esc(w.en)}` : ''; }
      if (s.kind === 'pron') { const p = PR.find(x => x.id === s.id); return p ? esc(p.title) : ''; }
      return esc(s.sub);
    };
    const extra = (u.extra || []).map(id => TEXTS.find(t => t.id === id)).filter(Boolean);
    $('main').innerHTML = `<section class="uhero" style="--u:var(--lv-${u.lv})">
<p class="eyebrow">Unit ${i + 1} · ${u.lv}</p><h2>${esc(u.title)}</h2><p class="can"><b>You will be able to:</b> ${esc(u.can)}</p>
<div class="ubar" aria-hidden="true"><i style="width:${Math.round(S.done / S.total * 100)}%"></i></div><p class="note">${S.done} of ${S.total} steps done${b ? ` · checkpoint passed with ${b.pct}%` : ''}</p>
${S.next ? `<a class="cta" href="${href(S.next)}" data-step="${S.next.key}">${S.done ? 'Continue' : 'Start'}: ${esc(S.next.title)}</a>` : `<p class="note"><b>Unit complete.</b>${next ? ` <a href="#${next.id}">Next unit: ${esc(next.title)} →</a>` : ''}</p>`}
</section>
<ol class="usteps">${S.steps.map((s, k) => `<li class="${s.done ? 'done' : s === S.next ? 'now' : ''}"><a href="${href(s)}" data-step="${s.key}"><span class="sic" aria-hidden="true">${s.done ? '✓' : ico[s.kind]}</span><span class="stx"><b>${s.kind === 'lesson' ? `Lesson ${K.NUM[s.id]}: ` : ''}${esc(s.title)}</b><small>${sub(s)}</small></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ol>
${extra.length ? `<h3 class="sh">More reading</h3><ul class="ulinks">${extra.map(t => `<li><a href="../reading/#t=${encodeURIComponent(t.id)}"><b lang="${L}">${esc(t.title)}</b><small>${t.lv} · ${esc(t.en)}${t.series ? ` · ${esc(t.series)}, episode ${t.ep}` : ''}</small></a></li>`).join('')}</ul>` : ''}
<div class="badgebox${b ? ' got' : ''}"><span class="bi" aria-hidden="true">${u.badge.icon}</span><span><b>${esc(u.badge.name)}</b><small>${b ? `Earned ${new Date(b.at).toLocaleDateString()}` : 'Badge for passing this unit’s checkpoint'}</small></span></div>
<nav class="unav">${prev ? `<a href="#${prev.id}">← Unit ${i}</a>` : '<span></span>'}<a href="../#units">All units</a>${next ? `<a href="#${next.id}">Unit ${i + 2} →</a>` : '<span></span>'}</nav>`;
  }

  // ---------- lesson ----------
  let guideDoc = null;
  async function guide() {
    if (guideDoc) return guideDoc;
    const html = await fetch('../grammar/').then(r => r.text());
    guideDoc = new DOMParser().parseFromString(html, 'text/html'); return guideDoc;
  }
  function lessonView(id) {
    const G = K.LESSONS[id], s = K.lessonState(id), u = K.unitOf[id], ui = K.UNITS.indexOf(u);
    const ids = K.UNITS.flatMap(x => x.lessons), j = ids.indexOf(id), prev = ids[j - 1], next = ids[j + 1];
    document.title = `Lesson ${K.NUM[id]}: ${G.t}`; document.body.dataset.where = `Lesson ${K.NUM[id]}: ${G.t}`;
    const drills = G.d.map(d => { const x = K.split(d), ln = line(x.line), t = s.topics.find(y => y.d === d) || {};
      return `<li><a href="../${ln.href || ''}#${x.topic}${x.sub ? '/' + x.sub : ''}"><span class="sic" aria-hidden="true">${t.st === 'mastered' ? '✓' : '▶'}</span><span class="stx"><b>Drill: ${esc(topicName(ln, x.topic, x.sub))}</b><small>${esc(ln.en || '')} · ${ST[t.st] || ST.new}${t.pct != null ? ` · ${t.pct}% right lately` : ''}</small></span><span class="chev" aria-hidden="true"></span></a></li>`; }).join('');
    const tab = G.tab ? (line('de-tables').modes || []).find(m => m.k === G.tab) : null;
    const more = [
      tab ? `<li><a href="../tables/#${G.tab}"><span class="sic" aria-hidden="true">▦</span><span class="stx"><b>Table: ${esc(tab.name)}</b><small>Fill in the forms</small></span><span class="chev" aria-hidden="true"></span></a></li>` : '',
      G.genus ? `<li><a href="../genus/"><span class="sic" aria-hidden="true">Ⓐ</span><span class="stx"><b>der · die · das</b><small>A fast drill for the gender of common nouns</small></span><span class="chev" aria-hidden="true"></span></a></li>` : '',
      `<li><a href="../sentences/"><span class="sic" aria-hidden="true">≡</span><span class="stx"><b>Whole sentences</b><small>Translate and order sentences at ${G.lv}</small></span><span class="chev" aria-hidden="true"></span></a></li>`
    ].join('');
    $('main').innerHTML = `<p class="crumb"><a href="#${u.id}">← Unit ${ui + 1}: ${esc(u.title)}</a></p>
<section class="uhero lesson" style="--u:var(--lv-${G.lv})"><p class="eyebrow">Lesson ${K.NUM[id]} · ${G.lv}</p><h2>${esc(G.t)}</h2><p class="ex" lang="${L}">${esc(G.ex)}</p>
<p class="note">${ST[s.st]}${s.pct != null ? ` · ${s.pct}% right lately` : ''}${s.due ? ` · ${s.due} rule${s.due > 1 ? 's' : ''} due for review` : ''}</p>
${s.review ? `<a class="cta" href="../mix/">Review now</a>` : ''}</section>
<section class="xcard rule"><p class="eyebrow">The rule</p><div id="rule" lang="en"><p class="note">Loading the rule…</p></div><p class="more"><a href="../grammar/#${G.g}">Open in the grammar guide →</a></p></section>
<h3 class="sh">Practise</h3><ol class="usteps">${drills}${more}</ol>
<nav class="unav">${prev ? `<a href="#${prev}">← Lesson ${K.NUM[prev]}</a>` : '<span></span>'}<a href="../#grammar">Grammar path</a>${next ? `<a href="#${next}">Lesson ${K.NUM[next]} →</a>` : '<span></span>'}</nav>`;
    guide().then(doc => {
      const sec = doc.getElementById(G.g), box = $('rule'); if (!box) return;
      if (!sec) { box.innerHTML = '<p class="note">Open the grammar guide for this rule.</p>'; return; }
      const c = sec.cloneNode(true); c.querySelectorAll('section, .exlinks, .practice, button').forEach(x => x.remove()); c.removeAttribute('id');
      box.innerHTML = c.innerHTML;
    }).catch(() => { const box = $('rule'); if (box) box.innerHTML = `<p class="note">The rule couldn’t be loaded. <a href="../grammar/#${G.g}">Open the grammar guide</a>.</p>`; });
  }

  function listView() {
    document.title = 'Units';
    $('main').innerHTML = `<ol class="usteps">${K.UNITS.map((u, i) => { const S = K.unitState(u); return `<li class="${S.passed ? 'done' : ''}"><a href="#${u.id}"><span class="sic" aria-hidden="true">${S.passed ? u.badge.icon : i + 1}</span><span class="stx"><b>${esc(u.title)}</b><small>${u.lv} · ${esc(u.can)} · ${S.done}/${S.total}</small></span><span class="chev" aria-hidden="true"></span></a></li>`; }).join('')}</ol>`;
  }
  function render() {
    const h = decodeURIComponent(location.hash.slice(1));
    const u = K.UNITS.find(x => x.id === h);
    if (u) unitView(u); else if (K.LESSONS[h]) lessonView(h); else listView();
    window.scrollTo(0, 0);
  }
  // steps that are done by opening them (words, dialogue) are ticked when tapped
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-step]');
    if (!a) return;
    const u = K.UNITS.find(x => x.id === location.hash.slice(1)); if (!u) return;
    if (a.dataset.step === 'words' || a.dataset.step === 'dialog') K.markStep(u.id, a.dataset.step);
  });
  addEventListener('hashchange', render);
  addEventListener('pageshow', e => { if (e.persisted) render(); });
  render();
})();
