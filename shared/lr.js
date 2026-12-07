/* Read & listen, the shared part: words in a text, how well you know each one (like LingQ), and what you read and heard.
   Used by the reader (shared/reader.js) and the Read tab on the home page (shared/hub.js).
   Storage, per language prefix P (de-, he-, gr- …):
     <P>lr-words = { word: 1–4 learning | 5 known | 0 ignored }   a word that isn't there is new (blue in the reader)
     <P>lr-pos   = { textId: { pg, at, done } }                  where you are in each text
     <P>lr-log   = { 'YYYY-MM-DD': { w: words read, s: seconds listened, k: words marked known } }
   Words are keyed in lower case, without stress marks (Russian) or vowel points (Hebrew, Arabic), so every spelling of a word shares one status. */
window.GRLR = (function () {
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const L = () => window.GR_L || { code: 'ru', P: 'gr-' };
  const P = () => L().P || 'gr-';
  const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // a word: letters and marks, with an apostrophe, hyphen or Hebrew geresh inside (l’eau, don’t, צ׳יפס, Hals-Nasen)
  const WORD = /[\p{L}\p{M}](?:[\p{L}\p{M}]|['’ʼ׳״\-](?=[\p{L}\p{M}]))*/gu;
  function key(w) {
    let s = String(w || '').normalize('NFC');
    if (L().code === 'tr') s = s.replace(/İ/g, 'i').replace(/I/g, 'ı');
    s = s.toLowerCase().replace(/[’ʼ]/g, "'");
    if (L().code === 'ru' || L().code === 'uk') s = s.normalize('NFD').replace(/́/g, '').normalize('NFC').replace(/ё/g, 'е');
    if (L().code === 'he') s = s.replace(/[֑-ׇ]/g, '').replace(/״/g, '"');
    if (L().code === 'ar') s = GR_AR.bare(s).replace(/[أإآ]/g, 'ا');
    return s;
  }
  const tokens = text => { const out = [], re = new RegExp(WORD.source, 'gu'); let m; while ((m = re.exec(text))) out.push({ w: m[0], a: m.index, b: m.index + m[0].length }); return out; };
  // a text's paragraphs as plain strings, and each paragraph's translation where the text has one
  const paras = t => (t.p || []).map(x => Array.isArray(x) ? x[0] : x);
  const trans = t => (t.p || []).map(x => Array.isArray(x) ? x[1] || '' : '');
  const statuses = () => LS.get(P() + 'lr-words', {});
  function setStatus(w, s) { const m = statuses(), k = key(w); if (s === null) delete m[k]; else m[k] = s; LS.set(P() + 'lr-words', m); return m; }
  function setMany(keys, s) { const m = statuses(); let n = 0; keys.forEach(k => { if (m[k] === undefined) { m[k] = s; n++; } }); LS.set(P() + 'lr-words', m); if (s === 5 && n) log({ k: n }); return n; }
  const isKnown = s => s === 5 || s === 0;
  // what a text holds for you: unique words, how many you know, how many are new
  function measure(t, m) {
    m = m || statuses();
    const seen = new Set(); paras(t).forEach(p => tokens(p).forEach(x => { if (!/\d/.test(x.w)) seen.add(key(x.w)); }));
    let known = 0, learning = 0, fresh = 0; seen.forEach(k => { const s = m[k]; if (isKnown(s)) known++; else if (s >= 1) learning++; else fresh++; });
    const n = seen.size, words = paras(t).reduce((a, p) => a + tokens(p).length, 0);
    return { n, words, known, learning, fresh, pct: n ? Math.round(known / n * 100) : 0 };
  }
  function log(add) {
    const all = LS.get(P() + 'lr-log', {}), k = dkey(), d = all[k] || { w: 0, s: 0, k: 0 };
    Object.keys(add).forEach(x => { d[x] = (d[x] || 0) + add[x]; });
    all[k] = d; const ks = Object.keys(all).sort(); while (ks.length > 400) delete all[ks.shift()];
    LS.set(P() + 'lr-log', all);
  }
  // totals over the last n days (n = 7: this week)
  function recent(n) {
    const all = LS.get(P() + 'lr-log', {}), out = { w: 0, s: 0, k: 0, days: 0 }, d = new Date();
    for (let i = 0; i < n; i++) { const x = all[dkey(d)]; if (x) { out.w += x.w || 0; out.s += x.s || 0; out.k += x.k || 0; if (x.w || x.s) out.days++; } d.setDate(d.getDate() - 1); }
    return out;
  }
  function counts() { const m = statuses(); let known = 0, learning = 0; Object.values(m).forEach(s => { if (s === 5) known++; else if (s >= 1 && s <= 4) learning++; }); return { known, learning }; }
  const pos = () => LS.get(P() + 'lr-pos', {});
  function setPos(id, x) { const all = pos(); all[id] = Object.assign(all[id] || {}, x, { at: Date.now() }); LS.set(P() + 'lr-pos', all); }
  const mine = () => LS.get(P() + 'texts', []);
  // Words you already have as flashcards count as known (learned cards) or learning (cards in progress), unless you set them yourself.
  // cards: [{ id, term }] from GRLookup.load; srs: the flashcard schedule (<vp>srs).
  function seed(cards, srs) {
    const m = statuses(); let n = 0;
    cards.forEach(c => {
      const ss = ['r', 'p'].map(d => srs[c.id + '|' + d]).filter(Boolean); if (!ss.length) return;
      const st = ss.some(s => s.q === 'review' && (s.ivl || 0) >= 1) ? 5 : 2;
      String(c.term).replace(/^(der|die|das|sich|el|la|los|las|le|les|il|lo|gli|l')\s+/i, '').split(/[,;/]\s*/).forEach(t => {
        const k = key(t.trim()); if (!k || /\s/.test(k) || m[k] !== undefined) return; m[k] = st; n++;
      });
    });
    if (n) LS.set(P() + 'lr-words', m);
    return n;
  }

  // ---------- the library: used by the Read tab (base 'reader/') and the reader's own start page (base '') ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function libraryHTML(o) {
    const T = (window.TEXTS || []).concat(mine()), m = statuses(), ps = pos(), code = L().code, rtl = L().rtl ? ' dir="rtl"' : '';
    const done = LS.get(P() + 'read-done', {}), base = o.base || '', lvl = o.level && o.level !== 'all' ? o.level : '';
    const meas = new Map(T.map(t => [t.id, measure(t, m)]));
    const c = counts(), wk = recent(7);
    const stat = (n, label) => `<div><b>${n}</b><span>${label}</span></div>`;
    const stats = `<div class="lr-stats">${stat(c.known, 'known words')}${stat(c.learning, 'learning')}${stat(wk.w, 'words read this week')}${stat(Math.round(wk.s / 60), 'min listened this week')}</div>`;
    const last = Object.entries(ps).filter(([id, x]) => !x.done && T.some(t => t.id === id)).sort((a, b) => b[1].at - a[1].at)[0];
    const lt = last && T.find(t => t.id === last[0]);
    const cont = lt ? `<a class="lr-cont" href="${base}#t=${encodeURIComponent(lt.id)}"><span class="lr-eye">Continue reading</span><b lang="${code}"${rtl}>${esc(lt.title)}</b><small>${lt.lv ? lt.lv + ' · ' : ''}${meas.get(lt.id).pct}% known${last[1].pg ? ` · page ${last[1].pg + 1}` : ''}</small><span class="lr-go" aria-hidden="true">▶</span></a>` : '';
    const item = t => { const x = meas.get(t.id), d = done[t.id] !== undefined || (ps[t.id] && ps[t.id].done);
      return `<li data-lv="${t.lv || ''}"${lvl && t.lv !== lvl ? ' hidden' : ''}><a class="lr-item${d ? ' done' : ''}" href="${base}#t=${encodeURIComponent(t.id)}"><span class="lr-ttl"><b lang="${code}"${rtl}>${esc(t.title)}</b><small>${t.lv ? t.lv + ' · ' : ''}${x.words} words${t.en ? ' · ' + esc(t.en) : ''}${d ? ' · read ✓' : ''}</small></span><span class="lr-pct"><b>${x.pct}%</b><small>${x.fresh ? `${x.fresh} new` : 'known'}</small></span><i class="lr-bar" aria-hidden="true"><i class="k" style="width:${x.n ? x.known / x.n * 100 : 0}%"></i><i class="l" style="width:${x.n ? x.learning / x.n * 100 : 0}%"></i></i></a></li>`; };
    const graded = (window.TEXTS || []).slice().sort((a, b) => ORDER.indexOf(a.lv) - ORDER.indexOf(b.lv) || meas.get(b.id).pct - meas.get(a.id).pct);
    const lvs = ORDER.filter(l => graded.some(t => t.lv === l));
    const chips = `<div class="lr-chips" role="group" aria-label="Level">${['all', ...lvs].map(l => `<button type="button" data-lrlv="${l}" aria-pressed="${(lvl || 'all') === l}">${l === 'all' ? 'All' : l}</button>`).join('')}</div>`;
    const my = mine();
    return `${stats}${cont}
<p class="lr-how">Tap any word for its meaning. <span class="lr-key n">Blue</span> words are new, <span class="lr-key l">yellow</span> ones you’re learning; finishing a page makes the blue ones known. Press ▶ to hear the text sentence by sentence.</p>
<h3 class="sh">Texts</h3>${chips}<ul class="lr-list" id="lrlist">${graded.map(item).join('')}</ul>
<h3 class="sh">Your texts</h3>${my.length ? `<ul class="lr-list">${my.map(item).join('')}</ul>` : '<p class="lr-how">Paste an article, a story or song lyrics and read it the same way.</p>'}
<a class="lr-imp" href="${base}#import">+ Import a text</a>`;
  }
  // the level chips filter the list in place
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lrlv]'); if (!b) return;
    const l = b.dataset.lrlv; LS.set(P() + 'lr-level', l);
    b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const list = document.getElementById('lrlist'); if (list) list.querySelectorAll('li').forEach(li => { li.hidden = l !== 'all' && li.dataset.lv !== l; });
  });
  const level = () => LS.get(P() + 'lr-level', 'all');

  return { key, tokens, paras, trans, statuses, setStatus, setMany, isKnown, measure, log, recent, counts, pos, setPos, mine, dkey, WORD, seed, libraryHTML, level, esc };
})();
