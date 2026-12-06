/* Progress storage for Venn.
   Everything the app remembers lives in localStorage under these prefixes. This file:
   - stamps every write with a time, so two copies can be merged (newest wins);
   - asks the browser to keep the data (persistent storage);
   - exports and imports a backup file;
   - optionally syncs through a private GitHub Gist, so phone and computer share progress.
   Load it before any other script on the page. */
/* Appearance: gr-theme = 'light' | 'dark' | absent (follow the phone). Applied before the page draws. */
try { const t = JSON.parse(localStorage.getItem('gr-theme') || 'null'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {}
window.GRSetTheme = function (t) { try { if (t === 'light' || t === 'dark') { localStorage.setItem('gr-theme', JSON.stringify(t)); document.documentElement.dataset.theme = t; } else { localStorage.removeItem('gr-theme'); delete document.documentElement.dataset.theme; } } catch (e) {} };
(function () {
  const PREFIXES = ['vom-', 'cases-', 'aspect-', 'numbers-', 'advanced-', 'prep-', 'compare-', 'voc-', 'gr-', 'mix-', 'placement-', 'sent-', 'tables-', 'gov-', 'pron-', 'chal-', 'de-', 'tr-', 'vi-', 'it-', 'fr-', 'uk-', 'fi-', 'en-', 'es-'];
  const META = 'gr-meta', SYNC = 'gr-sync', FILE = 'grammar-app-progress.json';
  const SKIP = new Set([META, SYNC, 'gr-auth']);
  const isSrs = k => /(^|-)(voc|gram)-srs$/.test(k), isDel = k => /(^|-)voc-srs-del$/.test(k);   // flashcard and grammar-review schedules, and flashcard resets
  const tracked = k => typeof k === 'string' && !SKIP.has(k) && PREFIXES.some(p => k.startsWith(p));
  let ls; try { ls = window.localStorage; ls.getItem('x'); } catch (e) { ls = null; }
  const listeners = new Set();
  const emit = () => listeners.forEach(f => { try { f(api.status()); } catch (e) {} });
  if (!ls) { window.GRProgress = { available: false, on() {}, status: () => ({ available: false }) }; return; }

  const rawSet = Storage.prototype.setItem;
  const rawRemove = Storage.prototype.removeItem;
  const readJSON = (k, d) => { try { const v = ls.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  let meta = readJSON(META, {});
  let syncCfg = readJSON(SYNC, {});
  let timer = null, busy = false, lastError = '';

  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === ls && tracked(k)) {
      meta[k] = Date.now(); rawSet.call(ls, META, JSON.stringify(meta)); schedule();
      // a page marking a task done today (…done-mix, …done-cards) finishes it; any other write is activity
      if (!/-last$/.test(k)) try { dispatchEvent(new Event(/(^|-)done-/.test(k) ? 'gr-task-done' : 'gr-activity')); } catch (e) {}
    }
  };
  Storage.prototype.removeItem = function (k) {
    rawRemove.call(this, k);
    if (this === ls && tracked(k)) { meta[k] = Date.now(); rawSet.call(ls, META, JSON.stringify(meta)); schedule(); }
  };

  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}

  function keys() { const out = []; for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (tracked(k)) out.push(k); } return out; }
  function snapshot() {
    const data = {};
    keys().forEach(k => { data[k] = { v: ls.getItem(k), t: meta[k] || 0 }; });
    Object.keys(meta).forEach(k => { if (tracked(k) && !(k in data)) data[k] = { v: null, t: meta[k] }; });
    return { app: 'grammar-app', version: 1, saved: Date.now(), data };
  }
  // Merge one snapshot into this device. Returns true if anything changed here.
  function merge(snap) {
    if (!snap || snap.app !== 'grammar-app' || !snap.data) throw new Error('This is not a Venn progress file.');
    let changed = false;
    Object.entries(snap.data).forEach(([k, rec]) => {
      if (!tracked(k) || !rec) return;
      const localT = meta[k] || 0;
      if ((isSrs(k) || isDel(k)) && rec.v && ls.getItem(k)) {
        // Flashcard and grammar-review schedules, card by card: keep the most recently changed version of each card.
        // The -del key records when cards were reset, so a reset on one device also resets them on the other.
        let a, b; try { a = JSON.parse(ls.getItem(k)) || {}; b = JSON.parse(rec.v) || {}; } catch (e) { return; }
        let ch = false;
        Object.entries(b).forEach(([id, c]) => {
          if (isDel(k)) { if ((+c || 0) > (+a[id] || 0)) { a[id] = c; ch = true; } }
          else if (!a[id] || (c.m || 0) > (a[id].m || 0)) { a[id] = c; ch = true; }
        });
        if (ch) { rawSet.call(ls, k, JSON.stringify(a)); meta[k] = Math.max(localT, rec.t || 0); changed = true; }
        return;
      }
      if ((rec.t || 0) > localT) {
        if (rec.v === null) rawRemove.call(ls, k); else rawSet.call(ls, k, rec.v);
        meta[k] = rec.t; changed = true;
      }
    });
    // drop cards that were reset after their last change
    keys().filter(isSrs).forEach(k => {
      const del = readJSON(k + '-del', null); if (!del) return;
      const a = readJSON(k, {}); let ch = false;
      Object.keys(a).forEach(id => { if (del[id] && del[id] >= (a[id].m || 0)) { delete a[id]; ch = true; } });
      if (ch) { rawSet.call(ls, k, JSON.stringify(a)); changed = true; }
    });
    rawSet.call(ls, META, JSON.stringify(meta));
    return changed;
  }

  // ---------- backup file ----------
  function exportFile() {
    const blob = new Blob([JSON.stringify(snapshot())], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `grammar-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function importFile(file) {
    const snap = JSON.parse(await file.text());
    const changed = merge(snap);
    schedule();
    return changed;
  }

  // ---------- GitHub Gist sync ----------
  const GH = 'https://api.github.com';
  async function gh(path, opts = {}) {
    const res = await fetch(GH + path, Object.assign({}, opts, {
      headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + syncCfg.token, 'X-GitHub-Api-Version': '2022-11-28' }, opts.body ? { 'Content-Type': 'application/json' } : {})
    }));
    if (res.status === 401) throw new Error('GitHub did not accept the token. Check that it is correct and has Gist access.');
    if (res.status === 403 || res.status === 404) throw new Error('The token can’t reach your Gists. Give it the “Gists: read and write” permission.');
    if (!res.ok) throw new Error('GitHub answered ' + res.status + '.');
    return res.status === 204 ? null : res.json();
  }
  async function findGist() {
    if (syncCfg.gist) return syncCfg.gist;
    for (let page = 1; page <= 5; page++) {
      const list = await gh(`/gists?per_page=100&page=${page}`);
      const hit = list.find(g => g.files && g.files[FILE]);
      if (hit) return hit.id;
      if (list.length < 100) break;
    }
    return null;
  }
  async function readRemote(id) {
    const g = await gh('/gists/' + id);
    const f = g.files && g.files[FILE];
    if (!f) return null;
    let text = f.content;
    if (f.truncated && f.raw_url) text = await (await fetch(f.raw_url)).text();
    return JSON.parse(text);
  }
  // an account (shared/account.js) can register itself as the place to sync to
  let remote = null;
  async function syncRemote() {
    busy = true; lastError = ''; emit();
    try {
      const snap = await remote.read();
      const changedHere = snap ? merge(snap) : false;
      await remote.write(snapshot());
      syncCfg.last = Date.now(); rawSet.call(ls, SYNC, JSON.stringify(syncCfg));
      if (changedHere) { window.dispatchEvent(new CustomEvent('gr-progress-merged')); toast(); }
    } catch (e) { lastError = e.message || String(e); }
    busy = false; emit();
  }
  let again = false;
  async function sync() {
    if (busy) { again = true; return; }
    if (remote) return syncRemote();
    if (!syncCfg.token) return;
    busy = true; lastError = ''; emit();
    try {
      let id = await findGist(), remote = null;
      if (id) remote = await readRemote(id);
      const changedHere = remote ? merge(remote) : false;
      const body = JSON.stringify({ files: { [FILE]: { content: JSON.stringify(snapshot()) } } });
      if (id) await gh('/gists/' + id, { method: 'PATCH', body });
      else { const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Venn: grammar app progress', public: false, files: { [FILE]: { content: JSON.stringify(snapshot()) } } }) }); id = g.id; }
      syncCfg.gist = id; syncCfg.last = Date.now();
      rawSet.call(ls, SYNC, JSON.stringify(syncCfg));
      if (changedHere) { window.dispatchEvent(new CustomEvent('gr-progress-merged')); toast(); }
    } catch (e) { lastError = e.message || String(e); }
    busy = false; emit();
  }
  function toast() {
    if (window.GR_NO_TOAST || document.getElementById('gr-toast')) return;
    const d = document.createElement('div');
    d.id = 'gr-toast';
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;display:flex;gap:12px;align-items:center;max-width:calc(100% - 32px);padding:10px 10px 10px 18px;border-radius:999px;background:#141414;color:#fff;font:16px/1.3 "PT Sans",system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.25)';
    d.innerHTML = '<span>Progress from your other device has arrived.</span><button style="font:700 15px \'PT Sans\',sans-serif;min-height:40px;padding:4px 16px;border:0;border-radius:999px;background:#fff;color:#141414;cursor:pointer">Refresh</button>';
    d.querySelector('button').onclick = () => location.reload();
    document.body.appendChild(d);
  }
  function schedule() { if (!syncCfg.token && !remote) { emit(); return; } clearTimeout(timer); timer = setTimeout(() => { timer = null; sync(); }, 3000); emit(); }
  async function connect(token) {
    syncCfg = { token: token.trim() }; rawSet.call(ls, SYNC, JSON.stringify(syncCfg));
    await sync();
    if (lastError) { const err = lastError; syncCfg = {}; rawRemove.call(ls, SYNC); emit(); throw new Error(err); }
  }
  function disconnect() { syncCfg = {}; rawRemove.call(ls, SYNC); lastError = ''; emit(); }

  const api = {
    available: true,
    exportFile, importFile, connect, disconnect, sync, snapshot, merge,
    setRemote(r) { remote = r; if (r) setTimeout(sync, 200); emit(); },
    on(f) { listeners.add(f); f(api.status()); },
    status() {
      return { available: true, keys: keys().length, synced: !!syncCfg.token || !!remote, account: remote ? remote.name : '', last: syncCfg.last || 0, busy, error: lastError };
    }
  };
  window.GRProgress = api;
  // Keep devices in step (account or GitHub): pull when a page opens and whenever the app comes back to the
  // front (the iPhone home-screen app stays open in the background for days); push straight away when it
  // goes to the background, so the other device sees the latest answers; and every two minutes while open.
  const on = () => !!(syncCfg.token || remote);
  window.addEventListener('load', () => { if (syncCfg.token) setTimeout(sync, 300); });
  const pull = () => { if (on() && document.visibilityState === 'visible' && Date.now() - (syncCfg.last || 0) > 10000) sync(); };
  document.addEventListener('visibilitychange', () => {
    if (!on()) return;
    if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; sync(); } }
    else pull();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) pull(); });
  window.addEventListener('focus', pull);
  window.addEventListener('online', pull);
  setInterval(pull, 120000);
})();

/* Where you left off: the last exercise page you opened, for "Continue" on the home page.
   Saved as gr-last (Russian), de-last (German) or tr-last (Turkish): { p: folder, h: hash, d: detail, at: time, fin }.
   Pages can set document.body.dataset.where (e.g. the text you're reading) for a better label.
   fin: the task on this page was finished (it wrote a done- marker) and nothing was answered after that,
   so the home page has nothing to continue. Starting again (any answer a few seconds later) clears it. */
(function () {
  try {
    const m = location.pathname.match(/\/((?:de|tr|vi|it|fr|uk|fi|es)\/)?([a-z-]+)\/(?:index\.html)?$/);
    if (!m || ['de', 'tr', 'vi', 'it', 'fr', 'uk', 'fi', 'es', 'grammar-app', 'profile', 'grammar', 'review', 'exam', 'placement'].includes(m[2])) return;
    const key = m[1] ? m[1].slice(0, 2) + '-last' : 'gr-last';
    let fin = 0;
    const save = () => { try { localStorage.setItem(key, JSON.stringify({ p: m[2], h: location.hash.replace(/^#/, ''), d: (document.body && document.body.dataset.where) || '', at: Date.now(), fin: fin || undefined })); } catch (e) {} };
    addEventListener('gr-task-done', () => { fin = Date.now(); save(); });
    addEventListener('gr-activity', () => { if (fin && Date.now() - fin > 2500) { fin = 0; save(); } });
    addEventListener('DOMContentLoaded', () => setTimeout(save, 300));
    addEventListener('hashchange', () => setTimeout(save, 300));
    addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  } catch (e) {}
})();

/* Today's session: pages opened from the session list (?s=1) point their "All exercises" link back to it. */
(function () {
  try {
    if (/[?&]s=1\b/.test(location.search)) sessionStorage.setItem('gr-session', '1');
    if (sessionStorage.getItem('gr-session') !== '1') return;
    addEventListener('DOMContentLoaded', () => {
      const b = document.querySelector('.topnav .back');
      if (b) { b.setAttribute('aria-label', 'Today’s session'); b.title = 'Today’s session'; b.href = b.getAttribute('href').split('#')[0] + '#today'; return; }
      const a = document.querySelector('.home a'); if (!a) return;
      a.textContent = '← Today’s session'; a.href = a.getAttribute('href').split('#')[0] + '#today';
    });
  } catch (e) {}
})();

/* Today's session, step to step: the home page stores the plan; a page that finishes a step calls
   GRSession.offer(element) to show "Next: …" right there. Only active when you came from the session. */
window.GRSession = (function () {
  const get = (k, d) => { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const lget = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const active = () => { try { return sessionStorage.getItem('gr-session') === '1'; } catch (e) { return false; } };
  const isDone = s => (s.k || []).some(k => lget(k) === today());
  // the daily mix and "Review your mistakes" share a page: tell them apart by #mistakes
  const here = h => { try { const u = new URL(h, location.href), mk = x => x === '#mistakes'; return u.pathname === location.pathname && mk(u.hash) === mk(location.hash); } catch (e) { return false; } };
  function next() {
    const p = get('gr-session-plan', null); if (!p) return null;
    const i = p.steps.findIndex(s => here(s.h)), order = p.steps.slice(i + 1).concat(p.steps.slice(0, Math.max(0, i)));   // go forward, then wrap round
    const left = order.filter(s => !isDone(s) && !here(s.h));
    return { step: left[0] || null, home: p.home, left: left.length, total: p.steps.length };
  }
  function offer(el) {
    if (!el || !active()) return;
    const n = next(); if (!n) return;
    const old = el.querySelector('.sessnext'); if (old) old.remove();
    const d = document.createElement('div'); d.className = 'sessnext';
    const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    d.innerHTML = n.step
      ? `<p><b>Step done ✓</b> ${n.total - n.left} of ${n.total} in today’s session</p><a class="sessgo" href="${esc(n.step.h)}">Next: ${esc(n.step.t)} →</a><a class="sesshome" href="${esc(n.home)}">Back to Today</a>`
      : `<p><b>Today’s session is complete ✓</b> Well done!</p><a class="sessgo" href="${esc(n.home)}">Back to Today</a>`;
    el.insertBefore(d, el.firstChild);
  }
  return { active, offer, next };
})();

// ---------- course bar: where you are in a unit (and a lesson) while you work through its steps ----------
// The unit and lesson pages (shared/course.js) save the unit's steps when you open one of them (sessionStorage gr-course-ctx):
// { unit: { id, n, title, lv, href }, steps: [{ t, h, done, kind }], cur, lesson: { n, title, href, items: [{ t, h }], cur } }.
// Every page whose address matches one of those steps shows a slim bar on top: the unit, step x of y with a segment per step,
// a way back to the unit and the next step.
window.GRCourseBar = (function () {
  const KEY = 'gr-course-ctx';
  const get = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const put = c => { try { sessionStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };
  const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const path = h => { try { const u = new URL(h, location.href); return u.pathname.replace(/index\.html$/, ''); } catch (e) { return ''; } };
  const hash = h => { try { return new URL(h, location.href).hash; } catch (e) { return ''; } };
  // which step of the saved unit this page is (the saved current step first, then an exact address, then the same page)
  function locate(c) {
    const here = location.pathname.replace(/index\.html$/, ''), hh = location.hash;
    const same = (s) => path(s.h) === here;
    if (c.steps[c.cur] && same(c.steps[c.cur]) && (!hash(c.steps[c.cur].h) || hash(c.steps[c.cur].h) === hh || c.steps[c.cur].kind !== 'lesson')) return c.cur;
    let i = c.steps.findIndex(s => same(s) && hash(s.h) === hh); if (i >= 0) return i;
    if (c.lesson && c.lesson.items.some(s => path(s.h) === here)) return c.steps.findIndex(s => s.kind === 'lesson' && path(s.h) === path(c.lesson.href) && hash(s.h) === hash(c.lesson.href));
    return c.steps.findIndex(same);
  }
  function html(c, i) {
    const s = c.steps[i], n = c.steps.length, nx = c.steps.slice(i + 1).find(x => !x.done) || c.steps[i + 1];
    const inLesson = c.lesson && c.lesson.items.some(x => path(x.h) === location.pathname.replace(/index\.html$/, ''));
    const li = inLesson ? c.lesson.items.findIndex(x => path(x.h) === location.pathname.replace(/index\.html$/, '') && (!hash(x.h) || hash(x.h) === location.hash)) : -1;
    const lnext = inLesson && li >= 0 ? c.lesson.items[li + 1] : null;
    const go = lnext ? { t: lnext.s || lnext.t, h: lnext.h, lesson: true } : nx ? { t: nx.s || nx.t, h: nx.h } : { t: 'Back to the unit', h: c.unit.href };
    return `<div class="cbar-w">
<div class="cbar-top"><a class="cbar-unit" href="${esc(c.unit.href)}"><span class="cbar-lv">Unit ${c.unit.n} · ${esc(c.unit.lv)}</span><b>${esc(c.unit.title)}</b></a><span class="cbar-count">Step ${i + 1} of ${n}</span></div>
<ol class="cbar-seg" aria-label="Steps in this unit">${c.steps.map((x, k) => `<li class="${k === i ? 'cur' : x.done ? 'did' : ''}" title="${esc(x.t)}"></li>`).join('')}</ol>
<div class="cbar-now"><span>${inLesson ? `<b>Lesson ${c.lesson.n}</b>${li >= 0 && c.lesson.items.length > 1 ? ` · part ${li + 1} of ${c.lesson.items.length}` : ''}` : `<b>Now:</b> ${esc(s.s || s.t)}`}</span><a class="cbar-next" href="${esc(go.h)}" data-cbar="${go.lesson ? 'l' : 's'}">${go.h === c.unit.href ? 'Back to the unit' : `Next: ${esc(go.t)}`} →</a></div></div>`;
  }
  function draw(c, host) {
    if (!c || !c.steps || !c.unit) return false;
    const i = typeof c.at === 'number' ? c.at : locate(c); if (i < 0) return false;
    if (i !== c.cur && c.at === undefined) { c.cur = i; put(c); }
    const old = document.querySelector('.cbar'); if (old) old.remove();
    const el = document.createElement('nav'); el.className = 'cbar'; el.setAttribute('aria-label', 'Your place in this unit');
    el.innerHTML = html(c, i);
    el.addEventListener('click', e => {
      const a = e.target.closest('a.cbar-next'); if (!a) return;
      const cc = get() || c; if (a.dataset.cbar === 'l') { if (cc.lesson) cc.lesson.cur = (cc.lesson.cur || 0) + 1; }
      else { const k = cc.steps.findIndex(x => x.h === a.getAttribute('href')); if (k >= 0) cc.cur = k; }
      put(cc);
    });
    if (host) host.prepend(el); else document.body.prepend(el);
    document.body.classList.add('has-cbar');
    return true;
  }
  function init() { if (/\/course\/$/.test(location.pathname.replace(/index\.html$/, ''))) return; const c = get(); if (c) draw(c); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  addEventListener('hashchange', () => { const c = get(); if (c && !/\/course\/$/.test(location.pathname)) { if (!draw(c)) { const o = document.querySelector('.cbar'); if (o) o.remove(); } } });
  return { get, put, draw, KEY };
})();

// ---------- report a question: one tap after any answer; reports are kept and sent from Me as a GitHub issue ----------
// Stored in <P>reports (synced like all progress): [{ at, lang, page, line, topic, sentence, en, answer, forms, picked, reason, note }].
window.GRReport = (function () {
  const REPO = 'vertoleti/grammar-app';
  const L = () => window.GR_L || { code: 'ru', P: 'gr-' };
  const key = () => (L().P || 'gr-') + 'reports';
  const get = () => { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch (e) { return []; } };
  const set = a => { try { localStorage.setItem(key(), JSON.stringify(a)); } catch (e) {} };
  const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const REASONS = [['also', 'Another option is also right'], ['wrong', 'The marked answer is wrong'], ['sentence', 'The sentence or translation has a mistake'], ['explain', 'The explanation is wrong or unclear'], ['level', 'The level is wrong'], ['other', 'Something else']];
  function toast(msg) { const t = document.createElement('div'); t.className = 'reptoast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); }
  function open(item) {
    const old = document.getElementById('repdlg'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'repdlg'; d.className = 'repwrap';
    d.innerHTML = `<form class="repsheet" role="dialog" aria-modal="true" aria-labelledby="reph"><h3 id="reph">Report this question</h3>
<p class="repq" lang="${esc(L().code)}">${esc(item.sentence)}</p>${item.answer ? `<p class="repa">Marked right: <b lang="${esc(L().code)}">${esc(item.answer)}</b>${item.picked && item.picked !== item.answer ? ` · you chose <b lang="${esc(L().code)}">${esc(item.picked)}</b>` : ''}</p>` : ''}
<fieldset><legend>What’s wrong?</legend>${REASONS.map(([k, t], i) => `<label><input type="radio" name="why" value="${k}"${(item.guess || 'also') === k ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset>
<label class="repnote">Details (optional)<textarea name="note" rows="2" placeholder="e.g. “der Nachbar mir” is also correct"></textarea></label>
<div class="repbtns"><button type="button" class="btn" data-x>Cancel</button><button type="submit" class="btn go">Save report</button></div></form>`;
    document.body.appendChild(d);
    const f = d.querySelector('form'), close = () => d.remove();
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) close(); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const a = get(); a.push(Object.assign({}, item, { guess: undefined, at: Date.now(), lang: L().code, page: location.pathname.replace(/.*grammar-app/, ''), reason: f.why.value, note: f.note.value.trim() })); set(a);
      close(); toast('Saved. Send your reports from Me → Reported questions.');
    });
    setTimeout(() => { const r = f.querySelector('input:checked'); if (r) r.focus(); }, 30);
  }
  // the reports as a GitHub issue (the app's owner reads and fixes them)
  function issueUrl(list) {
    const lab = Object.fromEntries(REASONS);
    const body = list.map((r, i) => `### ${i + 1}. ${lab[r.reason] || r.reason}\n- Sentence: ${r.sentence}${r.en ? `\n- English: ${r.en}` : ''}\n- Marked right: ${r.answer || '–'}${r.picked ? `\n- Chosen: ${r.picked}` : ''}${r.forms ? `\n- Options: ${r.forms.join(' / ')}` : ''}\n- Where: ${r.line || ''}${r.topic ? ':' + r.topic : ''} (${r.page})${r.note ? `\n- Note: ${r.note}` : ''}`).join('\n\n');
    const title = `Reported questions (${(list[0] && list[0].lang) || L().code}, ${list.length})`;
    return `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(title)}&labels=report&body=${encodeURIComponent(body + '\n\n_Sent from the app._')}`;
  }
  return { open, get, set, issueUrl, REASONS, toast };
})();
