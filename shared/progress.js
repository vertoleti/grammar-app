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
// Text size: every font size on the site is in rem, so the whole site's type follows this one root size. The default (15px)
// is a step smaller than the browser's 16px, to give sentences and cards more room; people choose 13 to 20 px.
window.GRFont = (function () {
  const STEPS = [13, 14, 15, 16, 17.5, 20], DEF = 15, root = document.documentElement;
  const get = () => { try { const v = +JSON.parse(localStorage.getItem('gr-font') || 'null'); return STEPS.includes(v) ? v : DEF; } catch (e) { return DEF; } };
  const apply = () => { root.style.fontSize = get() / 16 * 100 + '%'; root.style.setProperty('--fs', get() / 16); };   // a share of the browser's own size, so its setting still counts
  function set(v) { try { if (v === DEF) localStorage.removeItem('gr-font'); else localStorage.setItem('gr-font', JSON.stringify(v)); } catch (e) {} apply(); document.querySelectorAll('.fontpick').forEach(mark); dispatchEvent(new CustomEvent('gr-font', { detail: v })); }
  const step = d => set(STEPS[Math.max(0, Math.min(STEPS.length - 1, STEPS.indexOf(get()) + d))]);
  const label = v => v === DEF ? 'Default' : Math.round(v / 16 * 100) + '%';
  function mark(box) {
    const v = get(), i = STEPS.indexOf(v), o = box.querySelector('output');
    if (o) o.textContent = label(v);
    const a = box.querySelector('[data-fs="-1"]'), b = box.querySelector('[data-fs="1"]'), r = box.querySelector('[data-fs="0"]');
    if (a) a.disabled = i <= 0; if (b) b.disabled = i >= STEPS.length - 1; if (r) r.hidden = v === DEF;
  }
  // a control anywhere on a page: <div class="fontpick"></div>, filled in here
  const html = () => '<button type="button" data-fs="-1" aria-label="Smaller text"><span style="font-size:.8em">A</span>−</button><output aria-live="polite"></output><button type="button" data-fs="1" aria-label="Larger text">A+</button><button type="button" class="fsreset" data-fs="0">Reset</button>';
  function fill(box) { if (!box.firstChild) box.innerHTML = html(); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Text size'); mark(box); }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.fontpick [data-fs]'); if (!b) return;
    e.preventDefault(); const d = +b.dataset.fs; if (d) step(d); else set(DEF);
  });
  addEventListener('storage', e => { if (e.key === 'gr-font') { apply(); document.querySelectorAll('.fontpick').forEach(mark); } });
  apply();
  // exercise pages: an "Aa" button in the header opens the control
  let pop = null;
  function mount() {
    const nav = document.querySelector('.top .topnav'); if (!nav || nav.querySelector('.fbtn')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'fbtn'; b.textContent = 'Aa';
    b.setAttribute('aria-label', 'Text size'); b.title = 'Text size'; b.setAttribute('aria-expanded', 'false');
    nav.insertBefore(b, nav.querySelector('.guide')); root.classList.add('has-fbtn');
    const close = () => { if (pop) pop.hidden = true; b.setAttribute('aria-expanded', 'false'); };
    b.addEventListener('click', e => {
      e.stopPropagation();
      if (pop && !pop.hidden) return close();
      if (!pop) { pop = document.createElement('div'); pop.className = 'fpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Text size'); pop.innerHTML = '<p>Text size</p><div class="fontpick"></div>'; document.body.appendChild(pop); fill(pop.querySelector('.fontpick')); }
      const r = b.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + 'px'; pop.style.right = Math.max(8, innerWidth - r.right) + 'px';
      pop.hidden = false; b.setAttribute('aria-expanded', 'true'); mark(pop.querySelector('.fontpick'));
    });
    document.addEventListener('click', e => { if (pop && !pop.hidden && !pop.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop && !pop.hidden) { close(); b.focus(); } });
  }
  const init = () => { document.querySelectorAll('.fontpick').forEach(fill); mount(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { get, set, step, fill, STEPS, DEF };
})();
(function () {
  const PREFIXES = ['vom-', 'cases-', 'aspect-', 'numbers-', 'advanced-', 'prep-', 'compare-', 'voc-', 'gr-', 'mix-', 'placement-', 'sent-', 'tables-', 'gov-', 'pron-', 'chal-', 'de-', 'tr-', 'vi-', 'it-', 'fr-', 'uk-', 'fi-', 'en-', 'es-', 'he-', 'time-', 'basics-', 'ar-'];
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
    d.style.cssText = 'position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;display:flex;gap:12px;align-items:center;max-width:calc(100% - 32px);padding:10px 10px 10px 18px;border-radius:999px;background:#141414;color:#fff;font:1rem/1.3 "PT Sans",system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.25)';
    d.innerHTML = '<span>Progress from your other device has arrived.</span><button style="font:700 .9375rem \'PT Sans\',sans-serif;min-height:40px;padding:4px 16px;border:0;border-radius:999px;background:#fff;color:#141414;cursor:pointer">Refresh</button>';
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
    const m = location.pathname.match(/\/((?:ru|de|tr|vi|it|fr|uk|fi|es|he|ar)\/)?([a-z-]+)\/(?:index\.html)?$/);
    if (!m || ['ru', 'de', 'tr', 'vi', 'it', 'fr', 'uk', 'fi', 'es', 'he', 'ar', 'grammar-app', 'profile', 'grammar', 'review', 'exam', 'placement'].includes(m[2])) return;
    const key = m[1] && m[1] !== 'ru/' ? m[1].slice(0, 2) + '-last' : 'gr-last';   // Russian keeps its old key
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

/* Today, step to step: the home page stores the plan (the rows of Today that are left, review split into its parts);
   a page that finishes a step calls GRSession.offer(element) to show one "Next" button right there. Only active when you came from Today.
   Inside a unit the unit's own "Up next" card is the one next step, so no second box is added. The box never counts steps or
   says the day is complete: only Today knows that, and says it there. */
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
  function offer(el, before) {
    if (!el || !active()) return;
    if (document.querySelector('.upnext:not(.quiet)')) return;   // a unit's Up next is already on the page
    const n = next(); if (!n) return;
    const old = el.querySelector('.sessnext'); if (old) old.remove();
    const d = document.createElement('div'); d.className = 'sessnext';
    const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    d.innerHTML = n.step
      ? `<p><b>Done ✓</b> Next on Today:</p><a class="sessgo" href="${esc(n.step.h)}">${esc(n.step.t)} →</a><a class="sesshome" href="${esc(n.home)}">Back to Today</a>`
      : `<p><b>Done ✓</b></p><a class="sessgo" href="${esc(n.home)}">Back to Today</a>`;
    el.insertBefore(d, before || el.firstChild);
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
  const herePath = () => location.pathname.replace(/index\.html$/, '');
  const isCourse = () => /\/course\/$/.test(herePath());
  // which step of the saved unit this page is (the saved current step first, then an exact address, then the same page)
  function locate(c) {
    const here = herePath(), hh = location.hash;
    const same = (s) => path(s.h) === here;
    // a step counts only on its own address: the flashcards page opened for your daily review is not the unit's Words step
    const match = s => same(s) && (!hash(s.h) || hash(s.h) === hh);
    if (c.steps[c.cur] && match(c.steps[c.cur])) return c.cur;
    let i = c.steps.findIndex(match); if (i >= 0) return i;
    if (c.lesson && c.lesson.items.some(s => path(s.h) === here && (!hash(s.h) || hash(s.h) === hh))) return c.steps.findIndex(s => s.kind === 'lesson' && path(s.h) === path(c.lesson.href) && hash(s.h) === hash(c.lesson.href));
    return -1;
  }
  // where this page sits: step i of the unit and, inside a lesson, part li of the lesson
  function where(c) {
    if (!c || !c.steps || !c.unit) return null;
    const i = typeof c.at === 'number' ? c.at : locate(c); if (i < 0) return null;
    const inLesson = !isCourse() && c.lesson && c.steps[i] && c.steps[i].kind === 'lesson' && path(c.steps[i].h) === path(c.lesson.href) && hash(c.steps[i].h) === hash(c.lesson.href) && c.lesson.items.some(x => path(x.h) === herePath());
    let li = -1;
    if (inLesson) li = c.lesson.items.findIndex(x => path(x.h) === herePath() && (!hash(x.h) || hash(x.h) === location.hash));
    if (inLesson && li < 0) return null;   // the same exercise page, but another topic: not part of this lesson
    return { i, li, inLesson, onLessonPage: isCourse() && c.steps[i] && c.steps[i].kind === 'lesson' };
  }
  const KINDTAG = { words: 'Words for this unit', read: 'Reading', dialog: 'Dialogue', pron: 'Pronunciation', write: 'Writing', check: 'Unit checkpoint' };
  // what comes next, and after that: { now, next, then }, each { tag, t, sub, h, kind, same }
  function plan(c, w, skipParts) {
    const st = c.steps, cur = st[w.i], n = c.lesson && c.lesson.items.length;
    const lessonArea = cur && cur.kind === 'lesson' ? (cur.a || (c.lesson && c.lesson.area) || '') : '';
    const stepItem = (x, k) => {
      if (!x) return null;
      if (x.kind === 'lesson') {
        const same = lessonArea && x.a === lessonArea;
        return { tag: `Next lesson · ${same ? 'same topic: ' + x.a : x.a ? 'new topic: ' + x.a : 'grammar'}`, t: x.t, sub: x.x || '', h: x.h, kind: 'lesson', same: !!same, k };
      }
      return { tag: `Unit ${c.unit.n} · ${KINDTAG[x.kind] || x.s || ''}`, t: x.kind === 'check' ? 'Checkpoint' : x.t, sub: '', h: x.h, kind: x.kind, k };
    };
    const after = from => { for (let k = from; k < st.length; k++) if (!st[k].done) return stepItem(st[k], k); return null; };
    const out = [];
    if (w.inLesson && w.li >= 0) for (let k = w.li + 1; k < n; k++) { const x = c.lesson.items[k]; out.push({ tag: `Same lesson · part ${k + 1} of ${n}`, t: x.t, sub: x.d || '', h: x.h, kind: 'part', same: true, lk: k }); }
    else if (w.onLessonPage && n && !skipParts) out.push({ tag: `This lesson · part 1 of ${n}`, t: c.lesson.items[0].t, sub: c.lesson.items[0].d || '', h: c.lesson.items[0].h, kind: 'part', same: true, lk: 0 });
    const a = after(w.i + 1); if (a) out.push(a);
    if (a) { const b = after(a.k + 1); if (b) out.push(b); }
    if (!a) out.push({ tag: `Unit ${c.unit.n}`, t: 'Back to the unit', sub: 'See what’s left and the checkpoint', h: c.unit.href, kind: 'unit' });
    const now = cur ? { t: cur.kind === 'lesson' && c.lesson ? `Lesson ${c.lesson.n} · ${c.lesson.title}` : cur.t, part: w.inLesson && w.li >= 0 && n > 1 ? `part ${w.li + 1} of ${n}` : '', area: lessonArea } : null;
    return { now, next: out[0], then: out[1] || null };
  }
  // a round of one lesson part has ended: keep the best score per part (<P>lesson-parts = { g06: { 0: { best, at } } }).
  // With 70% or more the part counts as done; when every part is done, the lesson is done and its unit step is ticked.
  function partDone(pct) {
    const c = get(), w = where(c); if (!w || !w.inLesson || w.li < 0 || !c.lesson.id || !c.lesson.key) return null;
    let all = {}; try { all = JSON.parse(localStorage.getItem(c.lesson.key) || '{}'); } catch (e) {}
    const L = all[c.lesson.id] = all[c.lesson.id] || {}, p = L[w.li] = L[w.li] || { best: 0 };
    p.best = Math.max(p.best || 0, pct); p.at = Date.now();
    try { localStorage.setItem(c.lesson.key, JSON.stringify(all)); } catch (e) {}
    if (pct >= 70) try { const d = new Date(); localStorage.setItem(c.lesson.key.replace(/lesson-parts$/, 'course-day'), JSON.stringify(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)); } catch (e) {}   // Today: you moved on in the course
    const n = c.lesson.items.length, ok = c.lesson.items.filter((x, k) => L[k] && L[k].best >= 70).length;
    const lessonDone = ok >= n;
    if (lessonDone && c.steps[w.i] && !c.steps[w.i].done) { c.steps[w.i].done = true; put(c); }
    return { pct, passed: pct >= 70, ok, n, lessonDone, last: w.li === n - 1 };
  }
  // the "Up next" card for the end of a round (engine) or the bottom of a lesson page.
  // o = { again: '<button…>' (a button for another round), weak: true when the topic still needs work, pct }
  function upNext(o) {
    o = o || {}; const c = get(), w = where(c); if (!w) return '';
    const p = plan(c, w, o.afterLesson); if (!p.next) return '';
    const link = (x, main) => `<a class="upn-item${main ? ' main' : ''}" href="${esc(x.h)}" data-upn="${x.kind === 'part' ? 'l' : 's'}"${x.lk != null ? ` data-lk="${x.lk}"` : ''}><span class="upn-tag${x.same ? '' : ' new'}">${esc(x.tag)}</span><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</a>`;
    const res = o.result, ld = res && res.lessonDone && (res.last || res.ok >= res.n);
    const nowLine = ld ? `<p class="upn-done"><span aria-hidden="true">✓</span> <b>${esc(p.now ? p.now.t : 'Lesson')}</b> done</p>`
      : p.now ? `<p class="upn-now"><span>You’re in</span> <b>${esc(p.now.t)}</b>${p.now.part ? ` · ${esc(p.now.part)}` : ''}${p.now.area ? ` <span class="upn-area">${esc(p.now.area)}</span>` : ''}</p>` : '';
    const advice = o.weak ? `<p class="upn-advice">${o.pct != null ? `${o.pct}% this round. ` : ''}You need 70% to finish this part, so one more round is a good idea. You can also go on and come back later.</p>` : '';
    const btns = o.weak && o.again ? `${o.again}<a class="btn" href="${esc(p.next.h)}" data-upn="${p.next.kind === 'part' ? 'l' : 's'}"${p.next.lk != null ? ` data-lk="${p.next.lk}"` : ''}>Go on anyway</a>`
      : `<a class="btn go" href="${esc(p.next.h)}" data-upn="${p.next.kind === 'part' ? 'l' : 's'}"${p.next.lk != null ? ` data-lk="${p.next.lk}"` : ''}>Continue →</a>${o.again || ''}`;
    if (o.afterLesson) return `<section class="upnext quiet" aria-label="After this lesson"><p class="upn-h">After this lesson</p>${link(p.next, true)}${p.then ? `<p class="upn-h small">Then</p>${link(p.then, false)}` : ''}</section>`;
    return `<section class="upnext" aria-label="Up next">${nowLine}<p class="upn-h">Up next</p>${link(p.next, true)}${p.then ? `<p class="upn-h small">After that</p>${link(p.then, false)}` : ''}${advice}<div class="upn-btns">${btns}</div></section>`;
  }
  function html(c, w) {
    const i = w.i, n = c.steps.length, p = plan(c, w), nx = p.next;
    const label = !nx ? 'Back to the unit' : nx.kind === 'part' ? `Next: part ${nx.lk + 1} · ${(c.lesson.items[nx.lk].s || nx.t)}` : nx.kind === 'unit' ? 'Back to the unit' : `Next: ${(c.steps[nx.k] && c.steps[nx.k].s) || nx.t}`;
    const nowTxt = w.inLesson ? (w.li >= 0 && c.lesson.items[w.li] ? esc(c.lesson.items[w.li].s || c.lesson.items[w.li].t) : '') : `<b>Now:</b> ${esc(c.steps[i].s || c.steps[i].t)}`;
    return `<div class="cbar-w">
<div class="cbar-top"><a class="cbar-unit" href="${esc(c.unit.href)}"><span class="cbar-lv">Unit ${c.unit.n} · ${esc(c.unit.lv)}</span><b>${esc(c.unit.title)}</b></a><span class="cbar-count">Step ${i + 1} of ${n}</span></div>
<ol class="cbar-seg" aria-label="Steps in this unit">${c.steps.map((x, k) => `<li class="${k === i ? 'cur' : x.done ? 'did' : ''}" title="${esc(x.t)}"></li>`).join('')}</ol>
<div class="cbar-now"><span>${nowTxt}</span>${nx ? `<a class="cbar-next" href="${esc(nx.h)}" data-upn="${nx.kind === 'part' ? 'l' : 's'}"${nx.lk != null ? ` data-lk="${nx.lk}"` : ''}>${esc(label)} →</a>` : ''}</div></div>`;
  }
  // following a "next" link moves the saved position along, so the next page knows where it is
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-upn]'); if (!a) return;
    const cc = get(); if (!cc) return;
    if (a.dataset.upn === 'l') { if (cc.lesson) cc.lesson.cur = +a.dataset.lk || 0; const k = cc.steps.findIndex(x => x.kind === 'lesson' && cc.lesson && x.h === cc.lesson.href); if (k >= 0) cc.cur = k; }
    else { const href = new URL(a.getAttribute('href'), location.href).href, k = cc.steps.findIndex(x => x.h === href); if (k >= 0) cc.cur = k; }
    put(cc);
  });
  // a drill opened from a lesson is titled by the lesson, and its back arrow leads to the lesson, not the list of exercises
  let orig = null;
  function restore() {
    if (!orig) return; const [m, h, sb, back] = orig.els;
    if (m) { m.textContent = orig.m; m.setAttribute('href', orig.mh); } if (h) h.textContent = orig.h; if (sb) sb.innerHTML = orig.sb; if (back) back.setAttribute('href', orig.bh);
    document.body.classList.remove('in-lesson');
  }
  function retitle(c, w) {
    if (!w.inLesson) { restore(); return; }
    if (!orig) { const els = ['.head .brand .m', '.head h1', '.head .sub', '.topnav .back'].map(q => document.querySelector(q)); orig = { els, m: els[0] && els[0].textContent, mh: els[0] && els[0].getAttribute('href'), h: els[1] && els[1].textContent, sb: els[2] && els[2].innerHTML, bh: els[3] && els[3].getAttribute('href') }; }
    const m = document.querySelector('.head .brand .m'), h = document.querySelector('.head h1'), sb = document.querySelector('.head .sub'), back = document.querySelector('.topnav .back');
    const part = w.li >= 0 ? c.lesson.items[w.li] : null, n = c.lesson.items.length;
    if (m) { m.textContent = c.lesson.n; m.setAttribute('href', c.lesson.href); m.setAttribute('aria-label', 'Back to the lesson'); m.title = 'Back to the lesson'; }
    if (h) h.textContent = c.lesson.title;
    if (sb) { const cnt = sb.querySelector('#count'); sb.textContent = `Lesson ${c.lesson.n}${part && n > 1 ? ` · part ${w.li + 1} of ${n}` : ''}`; if (cnt) sb.appendChild(cnt); }
    if (back) { back.setAttribute('href', c.lesson.href); back.setAttribute('aria-label', 'Back to the lesson'); back.title = 'Back to the lesson'; }
    document.body.classList.add('in-lesson');
  }
  function draw(c, host) {
    const w = where(c); if (!w) return false;
    if (w.i !== c.cur && c.at === undefined) { c.cur = w.i; put(c); }
    const old = document.querySelector('.cbar'); if (old) old.remove();
    const el = document.createElement('nav'); el.className = 'cbar'; el.setAttribute('aria-label', 'Your place in this unit');
    el.innerHTML = html(c, w);
    const top = document.querySelector('header.top');
    if (host) host.prepend(el); else if (top) top.after(el); else document.body.prepend(el);
    retitle(c, w);
    document.body.classList.add('has-cbar');
    return true;
  }
  function init() { if (isCourse()) return; const c = get(); if (c) draw(c); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  addEventListener('hashchange', () => { const c = get(); if (c && !isCourse()) { if (!draw(c)) { const o = document.querySelector('.cbar'); if (o) o.remove(); restore(); } } });
  return { get, put, draw, upNext, partDone, where: () => where(get()), KEY };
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
