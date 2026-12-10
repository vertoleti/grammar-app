/* Flashcards: an Anki-style app for one language.
   Views (hash): #decks (home), #study[=LEVEL|mine], #browse, #card=ID, #stats, #settings.
   Scheduling follows Anki's defaults: learning steps 1 and 10 minutes, graduating interval 1 day, easy 4 days,
   starting ease 250 %, lapses relearn in 10 minutes. Progress keys are the same as before (prefix + srs, settings, day, custom).
   A retired word (too easy, or simply known) keeps its schedule in `was` and is never shown again until brought back.
   Every change stamps the card with m, and resets are recorded in prefix + srs-del, so progress.js can merge two devices card by card.
   Config: window.VOC_CFG { decks, prefix, lang, tts, name, themes, forms }. */
(function () {
  const VC = window.VOC_CFG, L = VC.lang, DE = L === 'de', K = n => VC.prefix + n;
  const LGX = (window.GR_LANGS || {})[L] || window.GR_L, LNAME = LGX.en, LOW = LGX.low || (s => s.toLowerCase());
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s || '').replace(/<[^>]+>/g, '');
  const bare = s => L === 'vi' || L === 'it' || L === 'fr' || L === 'es' ? String(s || '').normalize('NFC') : String(s || '').normalize('NFD').replace(/́/g, '').normalize('NFC');   // in Vietnamese the acute is a tone, not a stress mark
  const fold = s => bare(strip(s)).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ё/g, 'е').replace(/ß/g, 'ss');
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const MIN = 60000, DAY = 86400000;
  // Recognising a word (DE/RU → EN) is easier than producing it (EN → DE/RU), so the two directions are
  // scheduled differently, as two Anki presets would be: production gets an extra learning step, a lower
  // starting ease, a shorter "easy" interval and slightly shorter review intervals. And a word's production
  // card only appears once you can recognise it (its recognition card is due in 3 days or later).
  const DIR = {
    r: { learn: [1, 10], relearn: [10], ease: 2.5, easy: 4, mult: 1 },
    p: { learn: [1, 10, 60], relearn: [10, 60], ease: 2.3, easy: 3, mult: 0.9 }
  };
  const UNLOCK = 3;   // days
  const LEVELS = window.CEFR || [], LV = LEVELS.map(l => l.code);
  const THEMES = VC.themes || {};
  const TL = L.toUpperCase();
  const dk = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const C = window.GRCoach;

  let cards = [], byId = {}, forms = null;
  let srs = LS.get(K('srs'), {});
  let cfg = Object.assign({ levels: LV.slice(), theme: 'all', dir: 'both', perDay: 20, auto: false, type: false, follow: true, speak: true }, LS.get(K('settings'), {}));
  // accent colour (shared by every page, shared/progress.js): the prompt on the front, the answer on the back
  const ACCENTS = window.GR_ACCENTS || { purple: ['#6a3fc8', '#b9a2ff'] };
  cfg.accent = window.GRAccent ? GRAccent() : 'purple';
  function applyAccent() { if (window.GRSetAccent) GRSetAccent(cfg.accent); }
  const saveCfg = () => LS.set(K('settings'), cfg);
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const endOfDay = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
  function dayInfo() { const d = LS.get(K('day'), {}); return d.d === today() ? d : { d: today(), n: 0, extra: 0 }; }

  // ---------- decks ----------
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function parseTSV(text, fallbackLevel, src) {
    let cols = null; const out = [];
    text.replace(/\r/g, '').split('\n').forEach(l => {
      if (!l.trim()) return;
      if (l.startsWith('#')) { if (l.startsWith('#columns:')) cols = l.slice(9).split('\t').map(s => s.trim()); return; }
      const f = l.split('\t'); let c;
      if (cols) { c = {}; cols.forEach((n, i) => { c[n] = (f[i] || '').trim(); }); }
      else { if (f.length < 2) return; c = { term: f[0].trim(), meaning_en: f[1].trim(), tags: (f[2] || '').trim() }; }
      if (!c.term || !c.meaning_en) return;
      const tags = (c.tags || '').split(/\s+/).filter(Boolean);
      const tagLevel = tags.map(t => t.toUpperCase()).find(t => LV.includes(t));
      const level = LV.includes((c.cefr || '').toUpperCase()) ? c.cefr.toUpperCase() : tagLevel || fallbackLevel;
      const theme = src === 'import' ? 'imported' : (tags.find(t => THEMES[t]) || 'general');
      out.push({ id: c.id || 'imp-' + hash(c.term + '|' + c.meaning_en), term: c.term, kind: c.kind || 'word', cat: c.category || '', gender: c.gender || '', forms: c.forms || '', grammar: c.grammar || '',
        meaning: strip(c.meaning_en), ex: c.example_target || '', exEn: c.example_en || '', more: c.examples_more || '', mistake: c.common_mistake || '', notes: c.notes || '', ipa: c.ipa || '', level, theme, src, raw: cols ? c : null });
      // Arabic: example sentences lose vowel marks as the level rises (the word itself keeps them); A1 words show a transliteration
      if (L === 'ar' && window.GR_AR) { const o = out[out.length - 1]; o.ex = GR_AR.fade(o.ex, level); if (level === 'A1' && !o.ipa) o.ipa = GR_AR.tr(o.term); }
    });
    return out;
  }
  function setCards(list) { cards = []; byId = {}; list.forEach(c => { if (!byId[c.id]) { byId[c.id] = c; cards.push(c); } }); }
  const custom = () => LS.get(K('custom'), []);
  const isMine = c => c.src === 'import' || /^(de-)?my-/.test(c.id);

  // ---------- saving, resetting, retiring, due dates ----------
  const saveSrs = () => LS.set(K('srs'), srs);
  function forget(keys) {   // back to new, on every device (the reset is recorded for the sync)
    const del = LS.get(K('srs-del'), {}), now = Date.now();
    keys.forEach(k => { if (srs[k]) { delete srs[k]; del[k] = now; } });
    LS.set(K('srs-del'), del); saveSrs();
  }
  const FAR = 36500;   // days: a retired card is "due" in a hundred years, so nothing else in the app counts it as due
  const isRet = c => ['r', 'p'].some(d => { const x = srs[c.id + '|' + d]; return !!(x && x.ret); });
  function retire(ids) {
    const now = Date.now(); let n = 0;
    ids.forEach(id => { if (!byId[id] || isRet(byId[id])) return; n++; ['r', 'p'].forEach(d => {
      const k = id + '|' + d, prev = srs[k] || null;
      srs[k] = { q: 'review', s: 0, ease: DIR[d].ease, ivl: FAR, lap: 0, reps: prev ? prev.reps || 0 : 0, due: now + FAR * DAY, m: now, ret: now, was: prev };
    }); });
    saveSrs(); return n;
  }
  function unretire(ids) {
    const now = Date.now(), gone = []; let n = 0;
    ids.forEach(id => { let hit = false; ['r', 'p'].forEach(d => { const k = id + '|' + d, x = srs[k]; if (!x || !x.ret) return; hit = true;
      if (x.was) srs[k] = Object.assign({}, x.was, { m: now }); else gone.push(k); }); if (hit) n++; });
    saveSrs(); if (gone.length) forget(gone); return n;
  }
  // Set the due date, as Anki does: the card becomes a review card due in `days` days (0 = now).
  function setDue(ids, days) {
    const now = Date.now();
    ids.forEach(id => {
      if (byId[id] && isRet(byId[id])) unretire([id]);
      let ds = ['r', 'p'].filter(d => srs[id + '|' + d]); if (!ds.length) ds = ['r'];
      ds.forEach(d => {
        const k = id + '|' + d, x = Object.assign({ s: 0, ease: DIR[d].ease, ivl: 0, lap: 0, reps: 0 }, srs[k] || {});
        delete x.ret; delete x.was; delete x.pin;
        x.q = 'review'; x.s = 0; x.ivl = Math.max(1, days || x.ivl || 1); x.due = days ? now + days * DAY : now; x.m = now;
        srs[k] = x;
      });
    });
    saveSrs();
  }
  const boostOf = c => (c && C && C.levelBoost && c.src !== 'import' ? C.levelBoost(c.level) : 1);
  const dueDate = t => { const d = new Date(t); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined }); };

  // ---------- scheduling ----------
  // boost: longer review intervals for words well below your level (GRCoach.levelBoost: 1, 1.5, 2.5 or 4)
  function next(state, rating, now, dir = 'r', boost = 1) {
    const P = DIR[dir] || DIR.r;
    const s = state ? Object.assign({}, state) : { q: 'learn', s: 0, ease: P.ease, ivl: 0, lap: 0, reps: 0 };
    if (s.q === 'learn' || s.q === 'relearn') {
      const steps = s.q === 'learn' ? P.learn : P.relearn;
      s.s = Math.min(s.s || 0, steps.length - 1);
      if (rating === 1) { s.s = 0; s.due = now + steps[0] * MIN; }
      else if (rating === 2) { s.due = now + (s.s === 0 && steps[1] ? (steps[0] + steps[1]) / 2 : steps[s.s] * 1.5) * MIN; }
      else if (rating === 3 && s.s + 1 < steps.length) { s.s++; s.due = now + steps[s.s] * MIN; }
      else { const wasLearn = s.q === 'learn'; s.ivl = rating === 4 ? (wasLearn ? P.easy : Math.max(1, s.ivl) + 1) : (wasLearn ? 1 : Math.max(1, s.ivl)); if (wasLearn && boost > 1) s.ivl = Math.round(s.ivl * boost); s.q = 'review'; s.s = 0; s.due = now + s.ivl * DAY; }
    } else {
      if (rating === 1) { s.lap++; s.ease = Math.max(1.3, s.ease - 0.2); s.ivl = 1; s.q = 'relearn'; s.s = 0; s.due = now + P.relearn[0] * MIN; }
      else {
        if (rating === 2) { s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * 1.2)); s.ease = Math.max(1.3, s.ease - 0.15); }
        if (rating === 3) s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * s.ease * P.mult));
        if (rating === 4) { s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * s.ease * 1.3 * P.mult)); s.ease += 0.15; }
        if (rating >= 3 && boost > 1) s.ivl = Math.round(s.ivl * boost);
        s.due = now + s.ivl * DAY;
      }
    }
    s.reps = (s.reps || 0) + 1; s.m = now; delete s.pin;
    return s;
  }
  // how hard a card is for you, from its ease and lapses (shown in Browse and on the card page)
  function difficulty(st, dir = 'r') {
    if (!st || !st.reps) return '';
    const e0 = (DIR[dir] || DIR.r).ease;
    if (st.lap >= 2 || st.ease < e0 - 0.45) return 'hard';
    if (st.lap === 1 || st.ease < e0 - 0.1) return 'medium';
    return 'easy';
  }
  // the production card waits until the word can be recognised
  const unlocked = (c, d) => d !== 'p' || cfg.dir === 'p' || (() => { const r = srs[c.id + '|r']; return !!(r && r.q === 'review' && r.ivl >= UNLOCK); })() || !!srs[c.id + '|p'];
  function fmt(ms) {
    const m = Math.round(ms / MIN); if (m < 60) return `${Math.max(1, m)} min`;
    const h = m / 60; if (h < 24) return `${Math.round(h)} h`;
    const d = ms / DAY; if (d < 30) return `${Math.round(d)} d`;
    if (d < 365) return `${(d / 30).toFixed(d < 60 ? 1 : 0)} mo`;
    return `${(d / 365).toFixed(1)} y`;
  }

  // ---------- queue ----------
  const dirs = () => cfg.dir === 'both' ? ['r', 'p'] : [cfg.dir];
  const pinned = c => ['r', 'p'].some(d => srs[c.id + '|' + d] && srs[c.id + '|' + d].pin);
  // “My mistakes”: every card you have forgotten at least once (pressed Again after learning it), in either direction
  const missedKey = k => { const s = srs[k]; return !!s && (s.q === 'relearn' || (s.lap || 0) > 0); };
  const isMissed = c => ['r', 'p'].some(d => missedKey(c.id + '|' + d));
  // ---------- following your level ----------
  // New cards come from your level: the level you chose on the home page, or else the lowest level whose words are
  // less than 80% learned, kept at most one level above your measured grammar level. Lower levels with words left over
  // come first; once 60% of your level is learned, about one new card in five comes from the next level.
  // Cards you have already started are always reviewed, whatever their level.
  const following = () => cfg.follow !== false;
  const started = c => ['r', 'p'].some(d => srs[c.id + '|' + d]);
  let MEAS = null;
  function measure() {
    const P = LGX.P || 'gr-', chosen = LS.get(P + 'level', 'all');
    const share = l => { const ls = cards.filter(c => c.level === l && !isMine(c)); return ls.length ? ls.filter(c => ['young', 'mature', 'retired'].includes(status(c))).length / ls.length : null; };
    const shares = {}; LV.forEach(l => { shares[l] = share(l); });
    const vocab = LV.find(l => shares[l] !== null && shares[l] < 0.8) || LV[LV.length - 1];
    const hist = LS.get(P + 'levels', {}), days = Object.keys(hist).sort(), reached = days.length ? hist[days[days.length - 1]] : '';
    const gram = reached ? LV[Math.min(LV.indexOf(reached) + 1, LV.length - 1)] : null;
    let target, why;
    if (chosen !== 'all' && LV.includes(chosen)) { target = chosen; why = `your level on the home page is ${chosen}`; }
    else {
      target = vocab; why = `${Math.round((shares[vocab] || 0) * 100)}% of ${vocab} words are learned`;
      if (gram && LV.indexOf(target) > LV.indexOf(gram) + 1) { target = LV[LV.indexOf(gram) + 1]; why = `your grammar is at ${gram}`; }
      else if (gram) why += `, grammar ${gram}`;
    }
    const ti = LV.indexOf(target), next = (shares[target] || 0) >= 0.6 && ti + 1 < LV.length ? LV[ti + 1] : null;
    return { target, next, why, shares, levels: LV.slice(0, ti + 1).concat(next ? [next] : []) };
  }
  const lvOk = c => following() ? ((MEAS || (MEAS = measure())).levels.includes(c.level) || started(c)) : cfg.levels.includes(c.level);
  const inScope = (c, scope) => !scope ? ((lvOk(c) && (cfg.theme === 'all' || c.theme === cfg.theme)) || pinned(c) || isMissed(c) || isMine(c)) : scope === 'mine' ? isMine(c) : scope === 'miss' ? isMissed(c) : scope.startsWith('theme:') ? c.theme === scope.slice(6) : c.level === scope;
  function queue(scope, now = Date.now()) {
    if (scope === 'miss') {
      // Practise forgotten cards now, whether or not they are due. Cards not yet due keep their schedule unless you press Again.
      const done = (S && S.missDone) || new Set(), keys = [];
      cards.forEach(c => ['r', 'p'].forEach(d => { const k = c.id + '|' + d; if (missedKey(k) && !done.has(k)) keys.push(k); }));
      const learn = keys.filter(k => srs[k].q === 'relearn' && srs[k].due <= now).sort((a, b) => srs[a].due - srs[b].due);
      const review = keys.filter(k => !learn.includes(k) && !(srs[k].q === 'relearn' && srs[k].due > now)).sort((a, b) => (srs[b].lap || 0) - (srs[a].lap || 0));
      const ahead = keys.filter(k => srs[k].q === 'relearn' && srs[k].due > now).sort((a, b) => srs[a].due - srs[b].due);
      return { learn, review, newCards: [], ahead, locked: 0, counts: { n: 0, l: learn.length + ahead.length, r: review.length }, nextDue: Infinity };
    }
    const end = endOfDay(), day = dayInfo();
    // new words (recognition); a unit's theme deck has no daily limit, so its Words step can always be finished
    const newLeft = scope && scope.startsWith('theme:') ? Infinity : Math.max(0, cfg.perDay + (day.extra || 0) - day.n);
    const prodLeft = Math.max(0, cfg.perDay + (day.extra || 0) - (day.np || 0));              // newly unlocked production cards
    const learn = [], review = [], fresh = [], freshP = [], ahead = []; let learnToday = 0, locked = 0;
    const touchedToday = id => ['r', 'p'].some(d => { const s = srs[id + '|' + d]; return s && s.m && new Date(s.m).toDateString() === new Date(now).toDateString(); });
    cards.forEach(c => { if (!inScope(c, scope) || isRet(c)) return; dirs().forEach(d => {
      const k = c.id + '|' + d, s = srs[k];
      if (!s) {
        if (!unlocked(c, d)) { locked++; return; }
        if (!touchedToday(c.id)) (d === 'p' && cfg.dir !== 'p' ? freshP : fresh).push(k);
        return;
      }
      if (s.q === 'learn' || s.q === 'relearn') { if (s.due <= end) learnToday++; if (s.due <= now) learn.push(k); else if (s.due <= now + 20 * MIN) ahead.push(k); }
      else if (s.due <= end) review.push(k);
    }); });
    const by = (a, b) => srs[a].due - srs[b].due; learn.sort(by); review.sort(by); ahead.sort(by);
    const seen = new Set(); let freshOne = []; fresh.forEach(k => { const id = k.split('|')[0]; if (!seen.has(id)) { seen.add(id); freshOne.push(k); } });
    if (following() && !scope) {
      // leftovers from lower levels first, then your level, with every fifth card from the next level
      const M = MEAS || (MEAS = measure()), lvOf = k => (byId[k.split('|')[0]] || {}).level;
      const cur = freshOne.filter(k => lvOf(k) !== M.next).sort((a, b) => LV.indexOf(lvOf(a)) - LV.indexOf(lvOf(b))), up = freshOne.filter(k => lvOf(k) === M.next);
      freshOne = []; while (cur.length || up.length) { for (let i = 0; i < 4 && cur.length; i++) freshOne.push(cur.shift()); if (up.length) freshOne.push(up.shift()); }
      // reviews: the cards that are hard for you first, so a long queue starts with what matters most
      const hardK = k => { const x = srs[k]; return x && ((x.lap || 0) > 0 || x.ease < 2.3) ? 1 : 0; };
      review.sort((a, b) => hardK(b) - hardK(a) || srs[a].due - srs[b].due);
    }
    // new cards: recognition of new words, mixed with production cards of words you already recognise
    const nr = freshOne.slice(0, newLeft), np = freshP.slice(0, prodLeft), newCards = [];
    // about one recall card after every two new words: the queue is rebuilt after each answer, so decide from today's counts
    const pFirst = np.length && (!nr.length || day.n >= 2 * ((day.np || 0) + 1));
    if (pFirst) newCards.push(np.shift());
    while (nr.length || np.length) { if (nr.length) newCards.push(nr.shift()); if (nr.length) newCards.push(nr.shift()); if (np.length) newCards.push(np.shift()); }
    return { learn, review, newCards, ahead, locked, counts: { n: newCards.length, l: learnToday, r: review.length }, nextDue: Object.values(srs).filter(s => s.due > now).reduce((m, s) => Math.min(m, s.due), Infinity) };
  }
  function status(c) {
    if (isRet(c)) return 'retired';
    const ss = ['r', 'p'].map(d => srs[c.id + '|' + d]).filter(Boolean);
    if (!ss.length) return 'new';
    if (ss.some(s => s.q !== 'review')) return 'learning';
    return ss.every(s => s.ivl >= 21) ? 'mature' : 'young';
  }
  const hardCard = c => ['r', 'p'].some(d => { const s = srs[c.id + '|' + d]; return s && (s.lap > 0 || s.ease < 2.3); });

  // ---------- logging (for stats) ----------
  function logReview(r, wasNew) {
    const log = LS.get(K('log'), {}), k = dk(), d = log[k] || { r: 0, a: 0, n: 0 };
    d.r++; if (r === 1) d.a++; if (wasNew) d.n++;
    const dir = S.cur ? S.cur.split('|')[1] : 'r'; d['r' + dir] = (d['r' + dir] || 0) + 1; if (r === 1) d['a' + dir] = (d['a' + dir] || 0) + 1;
    log[k] = d; const ks = Object.keys(log).sort(); while (ks.length > 400) delete log[ks.shift()];
    LS.set(K('log'), log);
  }

  // ---------- audio ----------
  function say(text) {
    if (window.GRVoice && text) { GRVoice.say(bare(strip(text)), L); return; }   // the voice, speed and accent chosen in the voice settings
    if (!('speechSynthesis' in window) || !text) return;
    const u = new SpeechSynthesisUtterance(bare(strip(text))); u.lang = VC.tts;
    const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(L)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  const TTS = 'speechSynthesis' in window;

  // ---------- shell ----------
  const NAV = [['decks', 'Decks', '<rect x="4" y="6" width="13" height="14" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>'], ['browse', 'Browse', '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'], ['stats', 'Stats', '<path d="M5 20v-6M12 20V9M19 20V4"/>'], ['settings', 'Settings', '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2 1.2M17.8 15.3l2 1.2M4.2 16.5l2-1.2M17.8 8.7l2-1.2"/>']];
  const inSession = () => { try { return sessionStorage.getItem('gr-session') === '1'; } catch (e) { return false; } };
  const homeHref = () => VC.home + (inSession() ? '#today' : COURSE ? '#review' : '#words');
  // the app's own tab bar, with Words current: the flashcards are the Words part of the app.
  // Languages with a written course (GR_L.course) have Today · Course · Read · Review · Me, and flashcards live under Review.
  const COURSE = !!(window.GR_L && GR_L.course);
  const APP = [['today', 'Today', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'], ['grammar', 'Grammar', '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6M9 10.5h4"/>'], ['words', 'Words', '<rect x="7" y="3" width="13" height="15" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/><path d="M11 12.5l2.2-6 2.3 6M11.8 10.7h2.9"/>'], ['reading', 'Reading', '<path d="M2.5 5.5C6 4.5 9 5 12 7c3-2 6-2.5 9.5-1.5v13c-3.5-1-6.5-.5-9.5 1.5-3-2-6-2.5-9.5-1.5z"/><path d="M12 7v13"/>'], ['progress', 'Progress', '<path d="M5 20v-6M12 20V9M19 20V4"/>']];
  const APPC = [APP[0], ['course', 'Course', '<path d="M4 19h4v-4h4v-4h4V7h4"/><path d="M15 4h5v5"/>'], ['read', 'Read', '<path d="M3 6.5C5.5 5.6 8.3 5.8 11 7.3v12c-2.7-1.5-5.5-1.7-8-.8z"/><path d="M11 7.3c1.5-.8 3-1.2 4.5-1.3"/><path d="M15.2 12.5a3 3 0 0 1 6 0v4.2"/>'],
    ['review', 'Review', '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v4h-4"/>'], ['me', 'Me', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>']];
  
  // the line under the title: what is waiting today
  function headSub() {
    if (!cards.length) return esc(LNAME);
    const q = queue(), n = q.counts.n, l = q.counts.l, r = q.counts.r;
    if (!(n + l + r)) return `${esc(LNAME)} · all done for today${isFinite(q.nextDue) ? ` · next in ${fmt(q.nextDue - Date.now())}` : ''}`;
    return `${esc(LNAME)} · ${[n && `<b class="n">${n}</b> new`, l && `<b class="l">${l}</b> learning`, r && `<b class="r">${r}</b> to review`].filter(Boolean).join(' · ')}`;
  }
  function frame(view, title, body, opts = {}) {
    document.body.dataset.view = view; document.documentElement.classList.toggle('fc-studying', view === 'study');
    $('app').innerHTML = `${opts.bare ? '' : `<header class="fc-head"><div class="fc-w fc-hrow"><a class="fc-back" href="${homeHref()}" aria-label="${inSession() ? 'Back to today’s session' : COURSE ? 'Back to Review' : 'Back to Words'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><div class="fc-brand"><span class="fc-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="7" width="12.5" height="13" rx="2.2"/><path d="M8 4h10.3A2.2 2.2 0 0 1 20.5 6.2V16"/></svg></span><div><h1>${VC.name}</h1><p class="fc-hsub">${headSub()}</p></div></div>${opts.right || ''}</div>
<nav class="fc-w fc-tabs" aria-label="Flashcards">${NAV.map(([k, n]) => `<a href="#${k}" ${view === k ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav></header>`}
${opts.head || ''}<main class="fc-w fc-main">${body}</main>
${opts.bare ? '' : `<nav class="fc-app" aria-label="Sections">${(COURSE ? APPC : APP).map(([k, n, ic]) => `<a href="${VC.home}#${k}" ${k === (COURSE ? 'review' : 'words') ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${n}</a>`).join('')}</nav>`}`;
    window.scrollTo(0, 0);
  }
  const num = (n, cls, label) => `<div class="fc-num ${cls}"><b>${n}</b><span>${label}</span></div>`;

  // ---------- decks (home) ----------
  function viewDecks() {
    const q = queue(), due = q.counts.n + q.counts.l + q.counts.r;
    const log = LS.get(K('log'), {}), td = log[dk()] || { r: 0 };
    const deckRow = (scope, name, sub) => {
      const list = cards.filter(c => inScope(c, scope)); if (!list.length) return '';
      const qq = queue(scope), learned = list.filter(c => ['young', 'mature'].includes(status(c))).length, pct = Math.round(learned / list.length * 100);
      return `<li><a class="fc-deck" href="#study=${scope}"><span class="fc-dl">${esc(scope === 'mine' ? '★' : scope === 'miss' ? '↻' : scope)}</span><span class="fc-dt"><b>${esc(name)}</b><small>${sub ? esc(sub) + ' · ' : ''}${learned} of ${list.length} learned</small><i class="fc-bar"><i style="width:${pct}%"></i></i></span>
<span class="fc-dc"><em class="n">${qq.counts.n}</em><em class="l">${qq.counts.l}</em><em class="r">${qq.counts.r}</em></span></a></li>`;
    };
    const mine = cards.filter(isMine).length;
    const hero = due ? `<div class="fc-hero"><div class="fc-nums">${num(q.counts.n, 'n', 'new')}${num(q.counts.l, 'l', 'learning')}${num(q.counts.r, 'r', 'to review')}</div>
<a class="fc-go" href="#study">Study now <small>${due} card${due > 1 ? 's' : ''}</small></a></div>`
      : `<div class="fc-hero done"><p class="fc-big">All caught up</p><p class="fc-sub">${td.r ? `${td.r} review${td.r > 1 ? 's' : ''} today. ` : ''}${isFinite(q.nextDue) ? `Next card in ${fmt(q.nextDue - Date.now())}.` : ''}</p>
<div class="fc-row"><button class="fc-btn" data-act="more">Learn 10 more new cards</button>${q.ahead.length ? '<a class="fc-btn" href="#study">Study ahead</a>' : ''}</div></div>`;
    frame('decks', VC.name, `${hero}
${cfg.dir === 'both' && q.locked ? `<p class="fc-note">${q.locked} EN → ${TL} card${q.locked > 1 ? 's' : ''} will unlock once you recognise the words.</p>` : ''}
<h2 class="fc-sh">Decks <small>new · learning · review</small></h2>
${cards.some(isMissed) ? `<ul class="fc-decks fc-miss">${deckRow('miss', 'My mistakes', 'cards you forgot at least once')}</ul>` : ''}
<ul class="fc-decks">${LEVELS.map(l => deckRow(l.code, `${l.code} · ${l.en}`, '')).join('')}${mine ? deckRow('mine', 'My cards', 'added by you') : ''}</ul>
${following() ? (() => { const M = MEAS = measure(); return `<p class="fc-note"><b>Following your level: ${M.target}</b> (${esc(M.why)}). New cards come from ${M.target}${M.levels.length > (M.next ? 2 : 1) ? ' and words left over at lower levels' : ''}${M.next ? `, with some ${M.next} words mixed in` : ''}. Cards you have started are reviewed whatever their level; hard ones come first. <a href="#settings">Change</a></p>`; })() : ''}<p class="fc-note">“Study now” mixes every deck in your settings (levels: ${following() ? 'following your level' : cfg.levels.length === LV.length ? 'all' : cfg.levels.join(', ')}${cfg.theme !== 'all' ? ', theme: ' + esc(String(THEMES[cfg.theme] || cfg.theme).split(' · ').pop()) : ''}). Tap a deck to study only that one.</p>`,
      { right: `<a class="fc-icon" href="#settings" aria-label="Settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2 1.2M17.8 15.3l2 1.2M4.2 16.5l2-1.2M17.8 8.7l2-1.2"/></svg></a>` });
  }

  // ---------- study ----------
  let S = { scope: '', cur: null, shown: false, undo: [], done: 0 };
  // Old and new cards jumbled together: every card that is ready now (learning steps due, reviews due, today's new
  // words) is drawn at random, never the card you just answered twice in a row. Cards still waiting on a short
  // learning step come only when nothing else is left.
  function pickNext() {
    const q = queue(S.scope), ready = q.learn.concat(q.review, q.newCards), other = ready.filter(k => k !== S.cur), pool = other.length ? other : ready;
    S.cur = pool.length ? pool[Math.floor(Math.random() * pool.length)] : (q.ahead[0] || null); S.shown = false; S.q = q; S.typed = null; S.typedOk = null; S.spoken = null; if (S.spokenAudio) { S.spokenAudio.pause(); S.spokenAudio = null; }
  }
  function info(c) {
    const g = { m: DE ? 'masculine' : 'masculine', f: 'feminine', n: 'neuter', pl: 'plural' }[c.gender] || '';
    return [c.ipa && L === 'ar' ? c.ipa : '', c.cat, g].filter(Boolean).join(', ');
  }
  function formTable(c) {
    const f = forms && forms[c.id]; if (!f || !f.r || !f.r.length) return c.forms ? `<div class="fc-sec"><h4>Forms</h4><p lang="${L}">${esc(c.forms)}</p></div>` : '';
    const lab = f.r.some(r => r[0]);
    return `<details class="fc-sec fc-forms"><summary><h4>All forms</h4><span lang="${L}">${esc(c.forms || f.r[0].slice(1).join(' · '))}</span></summary><div class="fc-tw"><table lang="${L}">${f.h.some(Boolean) ? `<thead><tr>${lab ? '<th></th>' : ''}${f.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${f.r.map(r => `<tr>${lab ? `<th>${esc(r[0])}</th>` : ''}${r.slice(1).map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${(f.x || []).map(x => `<p class="fc-x">${esc(x)}</p>`).join('')}</details>`;
  }
  // the study screen's banner: close, the words tile and title, what is left (the current kind underlined), Retire and undo
  function studyHead(q, state, actions) {
    const em = (k, n, label) => `<span><em class="${k}${state === k ? ' on' : ''}">${n}</em> ${label}</span>`;
    return `<header class="fc-head fc-shead"><div class="fc-w fc-hrow"><a class="fc-back" href="#decks" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></a>
<div class="fc-brand"><span class="fc-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="7" width="12.5" height="13" rx="2.2"/><path d="M8 4h10.3A2.2 2.2 0 0 1 20.5 6.2V16"/></svg></span><div><h1>${VC.name}</h1><p class="fc-hsub fc-left">${em('n', q.counts.n, 'new')}${em('l', q.counts.l, 'learning')}${em('r', q.counts.r, 'due')}</p></div></div>
${actions ? `<span class="fc-tr"><button class="fc-ret" data-act="retire" title="I know this word: don’t show it again">Retire</button><button class="fc-back" data-act="undo" aria-label="Undo" ${S.undo.length ? '' : 'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button></span>` : ''}</div></header>`;
  }
  function viewStudy() {
    if (!S.cur) {
      const q = queue(S.scope);
      if (!S.scope && C) LS.set(LGX.P + 'done-cards', C.dkey());
      const sc = S.scope || '', isTheme = sc.startsWith('theme:'), dname = isTheme ? String(THEMES[sc.slice(6)] || sc.slice(6)).split(' · ').pop() : sc === 'mine' ? 'My cards' : sc === 'miss' ? 'Forgotten cards' : sc ? sc : '';
      const list = sc ? cards.filter(c => inScope(c, sc) && !isRet(c)) : [], learned = list.filter(c => ['young', 'mature'].includes(status(c))).length;
      // a theme deck: once every word in it has been seen and nothing is ready now, the theme is done (<P>theme-done), which
      // completes the Words step of any unit with this theme, however you got here
      const PX = LGX.P || 'gr-', seenAll = isTheme && list.length && list.every(c => status(c) !== 'new');
      if (seenAll) {
        const td = LS.get(PX + 'theme-done', {}), th = sc.slice(6);
        if (!td[th]) { td[th] = Date.now(); LS.set(PX + 'theme-done', td); if (C) LS.set(PX + 'course-day', C.dkey()); }
      }
      let upn = '';
      if (isTheme && window.GRCourseBar) {
        const cx = GRCourseBar.get(), w = GRCourseBar.where();
        if (cx && w && cx.steps[w.i] && cx.steps[w.i].kind === 'words' && seenAll) {
          const us = LS.get(PX + 'unit-steps', {}); (us[cx.unit.id] = us[cx.unit.id] || {}).words = Date.now(); LS.set(PX + 'unit-steps', us);
          if (!cx.steps[w.i].done) { cx.steps[w.i].done = true; GRCourseBar.put(cx); }
          upn = GRCourseBar.upNext({ again: '' });
        }
      }
      // what happens next with the cards: learning cards come back later today, the rest on later days
      const later = q.counts.l, nextIn = isFinite(q.nextDue) ? fmt(q.nextDue - Date.now()) : '';
      const why = later ? `${later} card${later > 1 ? 's are' : ' is'} still being learned and come${later > 1 ? '' : 's'} back later today${nextIn ? ` (the first in ${nextIn})` : ''}. They’ll show up under Review on Today.`
        : nextIn ? `The next card is due in ${nextIn}.` : '';
      frame('study', '', `<div class="fc-empty"><p class="fc-big">${S.done ? 'Done for now' : 'Nothing to study right now'}</p>
<p class="fc-sub">${S.done ? `You went through ${S.done} card${S.done > 1 ? 's' : ''}${dname ? ` in ${esc(dname)}` : ''}. ` : ''}${why}</p>
${list.length ? `<div class="fc-learnbar"><div><b>${learned} of ${list.length}</b> learned</div><i class="fc-bar"><i style="width:${Math.round(learned / list.length * 100)}%"></i></i><p>A word counts as learned once you’ve remembered it again a day or more later. The ones you saw today come back in the next days.</p></div>` : ''}
${upn}<div class="fc-row fc-quiet"><a class="fc-btn" href="#decks">All decks</a>${isTheme && seenAll ? '' : `<button class="fc-btn" data-act="more">Learn 10 more${dname ? ` in ${esc(dname)}` : ''}</button>`}</div></div>`, { bare: true, head: studyHead(q, '', false) });
      if (window.GRSession) GRSession.offer(document.querySelector('.fc-empty'), document.querySelector('.fc-empty .fc-quiet'));
      return;
    }
    const [id, d] = S.cur.split('|'), c = byId[id], s = srs[S.cur], now = Date.now(), q = S.q;
    const state = !s ? 'new' : s.q === 'review' ? 'review' : 'learning';
    const front = d === 'r'
      ? `<p class="fc-term" lang="${L}">${esc(c.term)}</p><p class="fc-info">${esc(info(c))}</p>${TTS ? `<button class="fc-say" data-act="say" aria-label="Listen">▶</button>` : ''}`
      : `<p class="fc-mean">${esc(c.meaning)}</p><p class="fc-info">${esc(c.cat || '')}${c.cat ? ' · ' : ''}say it in ${LNAME}${DE && c.cat === 'noun' ? ', with der, die or das' : ''}</p>${cfg.type && !S.shown ? `<form class="fc-type" id="ftype"><input id="fans" lang="${L}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type it in ${DE ? 'German' : 'Russian'}"><button class="fc-btn">Check</button></form>` : ''}${S.typed ? typedView(c) : ''}`;
    const micB = (cls, label) => SPEAKABLE() ? `<button type="button" class="${cls}" data-act="mic" aria-label="Say it aloud">${MICSVG}<span class="ml">${label}</span></button>` : '';
    const back = !S.shown ? '' : `<div class="fc-back-side">
${d === 'r' ? `<p class="fc-mean">${esc(c.meaning)}</p>${cfg.speak ? `<div class="fc-sayback">${micB('fc-mic sm', 'Say it')}</div>` : ''}${spokenView()}` : `<p class="fc-term" lang="${L}">${esc(c.term)}</p><div class="fc-sayback">${TTS ? `<button class="fc-say" data-act="say" aria-label="Listen">▶</button>` : ''}${cfg.speak && !S.spoken ? micB('fc-mic sm', 'Say it') : ''}</div>${spokenView()}`}
${formTable(c)}
${c.ex ? `<div class="fc-sec fc-ex"><h4>Example${TTS ? ` <button class="fc-say sm" data-act="sayex" aria-label="Listen to the example">▶</button>` : ''}</h4><p lang="${L}">${esc(strip(c.ex))}</p>${c.exEn ? `<p class="fc-en">${esc(strip(c.exEn))}</p>` : ''}</div>` : ''}${moreEx(c)}
${c.grammar || c.mistake || c.notes ? `<details class="fc-more"${LS.get(K('more-open'), false) ? ' open' : ''}><summary>${[c.grammar && 'Grammar', c.mistake && 'Watch out', c.notes && (/culture/i.test(c.notes) ? 'Culture note' : 'Note')].filter(Boolean).join(' · ')}</summary>
${c.grammar ? `<div class="fc-sec"><h4>Grammar</h4><p>${esc(c.grammar)}</p></div>` : ''}
${c.mistake ? `<div class="fc-sec"><h4>Watch out</h4><p>${esc(strip(c.mistake))}</p></div>` : ''}
${c.notes ? `<div class="fc-sec fc-notes"><p>${String(c.notes).split(/<br\s*\/?>/i).map(x => esc(strip(x))).join('</p><p>')}</p></div>` : ''}</details>` : ''}</div>`;
    const sug = S.shown && d === 'p' && S.spoken && S.spoken.ok ? S.spoken.ok : S.typed !== undefined && S.typed !== null && S.shown ? S.typedOk : 0;
    const btn = (r, cls, label) => `<button class="fc-rate ${cls}${sug === r ? ' sug' : ''}" data-act="rate" data-r="${r}"><b>${label}</b><small>${fmt(next(s, r, now, d, boostOf(c)).due - now)}</small></button>`;
    const hint = (+localStorage.getItem('gr-vtaps') || 0) < 6;
    frame('study', '', `<article class="fc-card${S.shown ? ' shown' : ''}" id="fcard"><div class="fc-meta"><span>${c.level}${c.theme && THEMES[c.theme] ? ' · ' + esc(String(THEMES[c.theme]).split(' · ').pop()) : ''}</span><span class="fc-mr">${streakChip()}<span>${d === 'r' ? `${TL} → EN` : `EN → ${TL}`}</span></span></div>
<div class="fc-front">${front}</div>${back}<span class="fc-flash" aria-hidden="true"></span></article>
${hint ? `<p class="fc-hint">${S.shown ? 'Double-tap the card for Good · swipe right Good, left Again' : 'Tap the card to see the answer · double-tap if you knew it'}</p>` : ''}
<div class="fc-bottom">${S.shown ? `<div class="fc-rates">${btn(1, 'again', 'Again')}${btn(2, 'hard', 'Hard')}${btn(3, 'good', 'Good')}${btn(4, 'easy', 'Easy')}</div>` : d === 'p' && cfg.speak && SPEAKABLE() ? `<div class="fc-sayrow">${micB('fc-mic', 'Say it')}<button class="fc-show" data-act="show">Show answer</button></div><p class="fc-saymsg" id="fsaymsg" aria-live="polite"></p>` : '<button class="fc-show" data-act="show">Show answer</button>'}</div>`, { bare: true, head: studyHead(q, state === 'new' ? 'n' : state === 'review' ? 'r' : 'l', true) });
    if (cfg.auto && !S.shown && d === 'r' && (!window.GRVoice || !GRVoice.ready || GRVoice.ready())) say(c.term);   // iPhone: not before the first tap on the page
    if (cfg.speak && !window.GRSpeech) needSpeech().then(() => { if (document.body.dataset.view === 'study' && S.cur && !document.querySelector('[data-act="mic"]') && SPEAKABLE()) viewStudy(); });
    if ($('fans')) setTimeout(() => $('fans').focus(), 50);
    bindSwipe(); fitStudy(); S.streakUp = false;
  }
  // The card fills the room between the banner and the buttons at the bottom, the same on the front and the back, so
  // nothing scrolls and the card doesn't shrink when you turn it. It only grows when the back holds more than fits.
  // The room is the largest seen (front and back bars differ a little), so it never changes between the two sides.
  const FIT = { bar: 0, after: 0, w: 0, h: 0, fix: 0 };
  function fitStudy() {
    const card = $('fcard'); if (!card) return;
    if (FIT.w !== innerWidth || Math.abs(FIT.h - innerHeight) > 120) { FIT.bar = 0; FIT.after = 0; FIT.fix = 0; FIT.w = innerWidth; FIT.h = innerHeight; }   // rotated, or a new window size
    const bar = document.querySelector('.fc-bottom'), R = document.documentElement.style;
    let after = 0; for (let e = card.nextElementSibling; e; e = e.nextElementSibling) { const cs = getComputedStyle(e); if (cs.position !== 'fixed' && cs.display !== 'none') after += e.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); }
    FIT.bar = Math.max(FIT.bar, bar ? bar.offsetHeight : 0, 84); FIT.after = Math.max(FIT.after, after);
    R.setProperty('--fcTop', Math.round(card.getBoundingClientRect().top + scrollY) + 'px');
    R.setProperty('--fcBar', FIT.bar + 'px'); R.setProperty('--fcAfter', Math.ceil(FIT.after) + 'px'); R.setProperty('--fcFix', FIT.fix + 'px');
    // whatever still makes the page taller than the screen (iPhone bars, rounding) is taken off the card, while the card is at its
    // minimum size; a card whose back holds more than fits may still scroll
    requestAnimationFrame(() => {
      const c2 = $('fcard'); if (!c2) return;
      const over = Math.ceil(document.documentElement.scrollHeight - innerHeight);
      if (over > 0 && c2.offsetHeight <= parseFloat(getComputedStyle(c2).minHeight) + 1 && FIT.fix < 400) { FIT.fix += over; R.setProperty('--fcFix', FIT.fix + 'px'); }
    });
  }
  addEventListener('resize', () => { if (document.body.dataset.view === 'study') fitStudy(); });
  // more example sentences (column examples_more, the same HTML as in the Anki decks: <p>sentence<br><i>translation</i></p>…)
  function moreEx(c) {
    const xs = [...String(c.more || '').matchAll(/<p>([\s\S]*?)<br>\s*<i>([\s\S]*?)<\/i><\/p>/g)].map(m => [strip(m[1]), strip(m[2])]);
    if (!xs.length) return '';
    return `<div class="fc-sec fc-ex fc-more-ex"><h4>More examples</h4>${xs.map(([t, e]) => `<p lang="${L}">${esc(t)}${TTS ? ` <button class="fc-say sm" data-act="saytext" data-t="${esc(t)}" aria-label="Listen">▶</button>` : ''}</p><p class="fc-en">${esc(e)}</p>`).join('')}</div>`;
  }
  // ---------- speaking: say the word aloud (EN → target cards before the answer, the other cards after it) ----------
  // Recognition (Chrome, Edge) or Whisper on the phone checks it and suggests a rating; with a recording only you compare by ear.
  let speechP = null;
  const MICSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>';
  function needSpeech() {
    if (window.GRSpeech) return Promise.resolve(window.GRSpeech);
    if (!speechP) speechP = new Promise(res => {
      const v = document.querySelector('script[src*="shared/voice.js"]'), sc = document.createElement('script');
      sc.src = v ? v.getAttribute('src').replace('voice.js', 'speech.js') : '../../shared/speech.js';
      sc.onload = () => res(window.GRSpeech || null); sc.onerror = () => { speechP = null; res(null); }; document.head.appendChild(sc);
    });
    return speechP;
  }
  const SPEAKABLE = () => !!(window.GRSpeech && window.GRSpeech.mode() !== 'none');
  function spokenView() {
    const p = S.spoken; if (!p) return '';
    const me = p.url ? ` <button type="button" class="fc-me" data-act="me">▶ You</button>` : '';
    if (p.self) return `<p class="fc-typed">Your recording:${me} · compare it with the voice${TTS ? ' (▶)' : ''}.${window.GRSpeech && GRSpeech.canCheck() ? ` <button type="button" class="fc-link" data-act="asr">Let the app check it · one-time download, about 40 MB</button>` : ''}</p>`;
    const msg = p.ok === 3 ? '✓ You said it' : p.art ? 'Almost: say the article too' : p.ok === 2 ? 'Nearly' : 'Not quite';
    return `<p class="fc-typed ${p.ok === 3 ? 'ok' : 'no'}">${msg}${p.heard ? ` · heard “<span lang="${L}">${esc(p.heard)}</span>”` : ''}${me}</p>`;
  }
  function judge(c, alts, url) {
    const G = window.GRSpeech, want = String(c.term).replace(/\s*[(\[].*?[)\]]\s*/g, ' ').split(/[;,/]/)[0].trim();
    const full = G.score(want, alts), bare = DE ? want.replace(/^(der|die|das) /i, '') : want, b = bare !== want ? G.score(bare, alts) : null;
    const art = !!(b && b.pct === 100 && full.pct < 100);
    return { ok: full.pct >= 80 ? 3 : art || full.pct >= 50 ? 2 : 1, art, heard: (full.pct >= (b ? b.pct : 0) ? full : b).heard, url };
  }
  async function mic(b) {
    const G = await needSpeech(); if (!G || !S.cur) return;
    const key = S.cur, c = byId[key.split('|')[0]];
    const msg = t => { const m = $('fsaymsg'); if (m) m.textContent = t; };
    const lab = t => { const l = b.querySelector('.ml'); if (l) l.textContent = t; };
    let r;
    try {
      r = await G.capture(b, L, { keep: true, quiet: true, onBusy: msg, onState: x => {
        if (x === 'listening') { lab('Listening…'); msg(`Say it in ${LNAME}.`); }
        else if (x === 'recording') { lab('Stop'); msg(`Recording… say it in ${LNAME}, then tap Stop.`); }
        else lab('Say it');
      } });
    } catch (e) { lab('Say it'); msg(e.message); if (S.shown) { const p = document.createElement('p'); p.className = 'fc-typed no'; p.textContent = e.message; b.after(p); } return; }
    if (!r || S.cur !== key) return;
    S.spoken = r.alts ? judge(c, r.alts, r.url) : { self: true, url: r.url, blob: r.blob };
    const wasShown = S.shown; S.shown = true; viewStudy();
    if (!wasShown || key.endsWith('|r')) say(c.term);   // then hear it said right
  }
  async function checkRec() {
    const p = S.spoken, key = S.cur; if (!p || !p.blob || !window.GRASR) return;
    const c = byId[key.split('|')[0]], el = document.querySelector('.fc-typed');
    const msg = t => { if (el) el.textContent = t; };
    try { const heard = await GRASR.transcribe(p.blob, L, pct => msg(`Downloading the speech model… ${pct}%`)); if (S.cur !== key) return; S.spoken = judge(c, [heard], p.url); viewStudy(); }
    catch (e) { msg('The speech model couldn’t be downloaded right now. Compare it yourself.'); }
  }
  // typed answers (production cards): compare, ignoring stress marks, ё/е, ß/ss and letter case
  const tnorm = t => fold(t).replace(/[.!?,;:]/g, '').replace(/\s+/g, ' ').trim();
  function typedView(c) {
    const t = S.typed, want = tnorm(c.term), got = tnorm(t), noArt = want.replace(/^(der|die|das) /, '');
    const ok = got === want, nearly = !ok && got === noArt;
    S.typedOk = ok ? 3 : nearly ? 2 : 1;
    return `<p class="fc-typed ${ok ? 'ok' : 'no'}">${ok ? '✓ Correct' : nearly ? `Almost: the article is missing` : `You wrote: <b lang="${L}">${esc(t || '—')}</b>`}</p>`;
  }
  function check() { const i = $('fans'); S.typed = i ? i.value.trim() : ''; S.shown = true; viewStudy(); }
  function show() { if (!S.cur || S.shown) return; if (cfg.type && S.cur.endsWith('|p') && $('fans')) { check(); return; } S.shown = true; viewStudy(); const c = byId[S.cur.split('|')[0]]; if (cfg.auto && S.cur.endsWith('|p')) say(c.term); }
  // ---------- streak: right answers in a row this session (Good or Easy +1, Hard keeps it, Again starts again) ----------
  const MILE = [5, 10, 15, 20, 30, 40, 50, 75, 100];
  function streakChip() {
    const n = S.streak || 0; if (n < 2) return '';
    const best = LS.get(K('streak-best'), {}), rec = best.d === dk() && n > 5 && n === best.n && S.streakUp;
    const msg = S.streakUp && MILE.includes(n) ? `${n} in a row!` : rec ? `${n} · today’s best!` : n;
    return `<span class="fc-streak${S.streakUp ? ' up' : ''}${S.streakUp && (MILE.includes(n) || rec) ? ' big' : ''}" title="Right answers in a row" aria-label="${n} right in a row"><span aria-hidden="true">🔥</span>${msg}</span>`;
  }
  function streakAfter(r) {
    const was = S.streak || 0;
    S.streak = r >= 3 ? was + 1 : r === 1 ? 0 : was; S.streakUp = S.streak > was;
    const best = LS.get(K('streak-best'), {}); if (best.d !== dk() || S.streak > (best.n || 0)) LS.set(K('streak-best'), { d: dk(), n: Math.max(S.streak, best.d === dk() ? best.n || 0 : 0) });
  }
  function rate(r) {
    if (!S.cur) return;
    const streak0 = S.streak || 0;
    const now = Date.now(), wasNew = !srs[S.cur];
    if (S.scope === 'miss' && r !== 1) {
      S.missDone = S.missDone || new Set(); S.missDone.add(S.cur);
      if (srs[S.cur] && srs[S.cur].due > now && srs[S.cur].q === 'review') { logReview(r, false); if (C) C.logCard(); S.done++; streakAfter(r); pickNext(); viewStudy(); return; }   // early extra practice: schedule unchanged
    }
    S.undo.push({ k: S.cur, prev: srs[S.cur] ? Object.assign({}, srs[S.cur]) : null, wasNew, dir: S.cur.split('|')[1], streak: streak0 });
    const dir = S.cur.split('|')[1];
    srs[S.cur] = next(srs[S.cur], r, now, dir, boostOf(byId[S.cur.split('|')[0]])); LS.set(K('srs'), srs);
    if (wasNew) { const d = dayInfo(); if (dir === 'p' && cfg.dir !== 'p') d.np = (d.np || 0) + 1; else d.n++; LS.set(K('day'), d); }
    logReview(r, wasNew); if (C) C.logCard();
    S.done++; streakAfter(r); pickNext(); viewStudy();
  }
  function undo() {
    const u = S.undo.pop(); if (!u) return;
    const now = Date.now();
    if (u.ret) {   // a word retired during study comes back with its old schedule
      ['r', 'p'].forEach(d => { const k = u.ret + '|' + d; if (u.prev[d]) srs[k] = Object.assign({}, u.prev[d], { m: now }); });
      const gone = ['r', 'p'].filter(d => !u.prev[d]).map(d => u.ret + '|' + d); saveSrs(); if (gone.length) forget(gone);
      S.cur = u.k; S.shown = false; viewStudy(); return;
    }
    if (u.prev) { srs[u.k] = Object.assign({}, u.prev, { m: now }); saveSrs(); } else forget([u.k]);
    if (u.wasNew) { const d = dayInfo(); if (u.dir === 'p' && cfg.dir !== 'p') d.np = Math.max(0, (d.np || 0) - 1); else d.n = Math.max(0, d.n - 1); LS.set(K('day'), d); }
    const log = LS.get(K('log'), {}), x = log[dk()]; if (x) { x.r = Math.max(0, x.r - 1); LS.set(K('log'), log); }
    if (u.streak !== undefined) { S.streak = u.streak; S.streakUp = false; }
    S.done = Math.max(0, S.done - 1); S.cur = u.k; S.shown = true; viewStudy();
  }
  // Retire the word on screen: both directions, until you bring it back (Browse, Retired)
  function retireCur() {
    if (!S.cur) return;
    const id = S.cur.split('|')[0], prev = {};
    ['r', 'p'].forEach(d => { const x = srs[id + '|' + d]; prev[d] = x ? Object.assign({}, x) : null; });
    S.undo.push({ ret: id, prev, k: S.cur });
    retire([id]);
    const f = document.querySelector('.fc-flash'); if (f) { f.textContent = 'Retired'; f.className = 'fc-flash on retired'; }
    setTimeout(() => { pickNext(); viewStudy(); }, 320);
  }
  function quick(r, label) {
    const f = document.querySelector('.fc-flash'); if (f) { f.textContent = label; f.className = 'fc-flash on ' + (r === 1 ? 'again' : 'good'); }
    try { localStorage.setItem('gr-vtaps', (+localStorage.getItem('gr-vtaps') || 0) + 1); } catch (e) {}
    setTimeout(() => rate(r), 320);
  }
  // tap = turn; double-tap = Good; swipe right = Good, left = Again
  let tapT = null, lastTap = 0, swiped = false;
  function bindSwipe() {
    const el = $('fcard'); if (!el) return;
    let x0 = null, y0 = null, dx = 0;
    el.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; swiped = false; }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (x0 === null) return; const t = e.touches[0]; dx = t.clientX - x0; const dy = t.clientY - y0;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) { el.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; el.style.transition = 'none'; el.dataset.sw = dx > 0 ? 'good' : 'again'; el.style.setProperty('--sw', Math.min(1, Math.abs(dx) / 120)); }
    }, { passive: true });
    el.addEventListener('touchend', () => {
      el.style.transition = '';
      if (Math.abs(dx) > 90) { swiped = true; el.style.transform = `translateX(${dx > 0 ? 120 : -120}%)`; setTimeout(() => rate(dx > 0 ? 3 : 1), 160); }
      else { el.style.transform = ''; delete el.dataset.sw; }
      x0 = null;
    });
  }

  // ---------- browse and card detail ----------
  let B = { q: '', f: 'all', lv: 'all', shown: 60, arm: '', msg: '', undo: null };
  const lvMatch = c => B.lv === 'all' || c.level === B.lv;
  function viewBrowse() {
    const cnt = { all: 0, new: 0, learning: 0, young: 0, mature: 0, hard: 0, mine: 0, retired: 0 };
    cards.forEach(c => { if (!lvMatch(c)) return; cnt.all++; const s = status(c); cnt[s]++; if (hardCard(c) && s !== 'retired') cnt.hard++; if (isMine(c)) cnt.mine++; });
    const F = [['all', 'All'], ['new', 'New'], ['learning', 'Learning'], ['young', 'Young'], ['mature', 'Mature'], ['hard', 'Hard'], ['retired', 'Retired'], ['mine', 'Mine']].filter(([k]) => k === 'all' || cnt[k] || B.f === k);
    const lvs = LV.filter(l => cards.some(c => c.level === l));
    frame('browse', 'Browse', `<div class="fc-search"><input id="bq" type="search" placeholder="Search ${LNAME} or English" value="${esc(B.q)}" autocomplete="off" lang="${L}"></div>
<div class="fc-chips" id="blv">${[['all', 'All levels']].concat(lvs.map(l => [l, l])).map(([k, n]) => `<button data-lv="${k}" aria-pressed="${B.lv === k}">${n}</button>`).join('')}</div>
<div class="fc-chips" id="bf">${F.map(([k, n]) => `<button data-f="${k}" aria-pressed="${B.f === k}">${n} <small>${cnt[k]}</small></button>`).join('')}</div>
<div class="fc-bulk" id="bb"></div>
<ul class="fc-list" id="bl"></ul><button class="fc-btn wide" id="bm" hidden>Show more</button>`);
    list();
    $('bq').addEventListener('input', () => { B.q = $('bq').value; B.shown = 60; B.arm = ''; list(); });
    $('bf').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; B.f = b.dataset.f; B.shown = 60; B.arm = ''; B.msg = ''; $('bf').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); list(); });
    $('blv').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; B.lv = b.dataset.lv; B.shown = 60; B.arm = ''; B.msg = ''; viewBrowse(); });
    $('bm').addEventListener('click', () => { B.shown += 60; list(); });
    $('bb').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const act = b.dataset.bulk, items = shown();
      if (act === 'undo' && B.undo) {
        const now = Date.now(), gone = [];
        Object.entries(B.undo).forEach(([k, x]) => { if (x) srs[k] = Object.assign({}, x, { m: now }); else if (srs[k]) gone.push(k); });
        saveSrs(); if (gone.length) forget(gone); B.undo = null; B.msg = 'Undone.'; MEAS = null; viewBrowse(); return;
      }
      if (B.arm !== act) { B.arm = act; list(); return; }   // first tap asks, the second one does it
      const ids = items.map(c => c.id), snap = {};
      ids.forEach(id => ['r', 'p'].forEach(d => { const k = id + '|' + d; snap[k] = srs[k] ? Object.assign({}, srs[k]) : null; }));
      let n = 0;
      if (act === 'retire') n = retire(ids.filter(id => !isRet(byId[id])));
      else if (act === 'back') n = unretire(ids);
      else if (act === 'today') { setDue(ids, 0); n = ids.length; }
      B.undo = snap; B.arm = ''; MEAS = null;
      B.msg = act === 'retire' ? `Retired ${n} word${n === 1 ? '' : 's'}. They won’t come up again.` : act === 'back' ? `Brought back ${n} word${n === 1 ? '' : 's'}.` : `${n} word${n === 1 ? ' is' : 's are'} due now.`;
      viewBrowse();
    });
  }
  const shown = () => { const q = fold(B.q.trim()); return cards.filter(c => lvMatch(c) && (B.f === 'all' || (B.f === 'hard' ? hardCard(c) && !isRet(c) : B.f === 'mine' ? isMine(c) : status(c) === B.f)) && (!q || fold(c.term + ' ' + c.meaning).includes(q))); };
  function list() {
    const now = Date.now(), items = shown();
    $('bl').innerHTML = items.slice(0, B.shown).map(c => {
      const st = status(c), due = st === 'retired' ? Infinity : Math.min(...['r', 'p'].map(d => (srs[c.id + '|' + d] || {}).due || Infinity));
      const dfs = st === 'retired' ? [] : ['r', 'p'].map(d => difficulty(srs[c.id + '|' + d], d)).filter(Boolean), df = dfs.includes('hard') ? 'hard' : dfs.includes('medium') ? 'medium' : dfs[0] || '';
      return `<li><a href="#card=${encodeURIComponent(c.id)}"><span class="fc-lt"><b lang="${L}">${esc(c.term)}</b><small>${esc(c.meaning)}</small></span><span class="fc-lr"><i class="fc-st ${st}">${st}</i>${df && df !== 'easy' ? ` <i class="fc-df ${df}">${df}</i>` : ''}<small>${c.level}${isFinite(due) ? ' · ' + (due <= now ? 'due' : 'due ' + fmt(due - now)) : ''}</small></span></a></li>`;
    }).join('') || '<li class="fc-none">No cards match.</li>';
    $('bm').hidden = items.length <= B.shown;
    // actions for everything listed (with the level, filter and search above)
    const live = items.filter(c => !isRet(c)).length, ret = items.length - live;
    const btn = (act, label, ask) => `<button class="fc-btn${B.arm === act ? ' armed' : ''}" data-bulk="${act}">${B.arm === act ? ask : label}</button>`;
    $('bb').innerHTML = (items.length ? `<div class="fc-row">${live ? btn('retire', `Retire ${live === items.length ? 'all ' : ''}${live}`, `Tap again to retire ${live} word${live === 1 ? '' : 's'}`) : ''}${ret ? btn('back', `Bring back ${ret}`, `Tap again to bring back ${ret}`) : ''}${live && B.f !== 'new' ? btn('today', `Make ${live} due now`, `Tap again: ${live} due now`) : ''}</div>` : '')
      + (B.msg ? `<p class="fc-msg">${esc(B.msg)}${B.undo ? ' <button class="fc-link" data-bulk="undo">Undo</button>' : ''}</p>` : '')
      + (items.length && B.f === 'all' && !B.q && !B.msg ? `<p class="fc-note">Too easy? Pick a level and <b>New</b>, then retire them all: they stop coming up in Study, and count as known.</p>` : '');
  }
  function viewCard(id) {
    const c = byId[id]; if (!c) { location.hash = '#browse'; return; }
    const ret = isRet(c), now = Date.now();
    const rows = ['r', 'p'].map(d => { const s2 = srs[id + '|' + d], df = ret ? '' : difficulty(s2, d);
      const when = ret ? 'retired' : !s2 ? (unlocked(c, d) ? 'new' : 'unlocks later') : s2.q === 'review' ? `every ${fmt(s2.ivl * DAY)}` : 'learning';
      const due = ret || !s2 ? '' : s2.due <= now ? '<b>due now</b>' : `due ${dueDate(s2.due)}`;
      return `<tr><th>${d === 'r' ? `${TL} → EN · recognise` : `EN → ${TL} · recall`}</th><td>${when}${due ? `<br><small>${due}</small>` : ''}</td><td>${df ? `<i class="fc-df ${df}">${df}</i>` : ''}</td><td>${s2 && !ret ? `${s2.reps || 0} reviews${s2.lap ? ` · ${s2.lap} lapse${s2.lap > 1 ? 's' : ''}` : ''}` : ''}</td></tr>`; }).join('');
    const D = (n, l) => `<button class="fc-btn" data-act="due" data-d="${n}" data-id="${esc(id)}">${l}</button>`;
    frame('browse', '', `<p class="fc-crumb"><a href="#browse">‹ Browse</a></p><article class="fc-card static"><div class="fc-meta"><span>${c.level} · ${esc(String(THEMES[c.theme] || c.theme).split(' · ').pop())}</span><span>${status(c)}</span></div>
<div class="fc-front"><p class="fc-term" lang="${L}">${esc(c.term)}</p><p class="fc-info">${esc(info(c))}</p>${TTS ? '<button class="fc-say" data-act="saycard" aria-label="Listen">▶</button>' : ''}<p class="fc-mean sm">${esc(c.meaning)}</p></div>
<div class="fc-back-side">${formTable(c)}${c.grammar ? `<div class="fc-sec"><h4>Grammar</h4><p>${esc(c.grammar)}</p></div>` : ''}${c.ex ? `<div class="fc-sec fc-ex"><h4>Example</h4><p lang="${L}">${esc(strip(c.ex))}</p><p class="fc-en">${esc(strip(c.exEn))}</p></div>` : ''}
<div class="fc-sec"><h4>Your progress</h4><div class="fc-tw"><table class="plain">${rows}</table></div></div></div></article>
${ret ? `<p class="fc-note">Retired ${dueDate(Math.max(...['r', 'p'].map(d => (srs[id + '|' + d] || {}).ret || 0)))}: this word doesn’t come up in Study. Bring it back to continue where you left off.</p>` : ''}
<div class="fc-row">${ret ? `<button class="fc-btn" data-act="unretire1" data-id="${esc(id)}">Bring back</button>` : `<button class="fc-btn" data-act="learnnow" data-id="${esc(id)}">${pinned(c) ? 'In today’s queue ✓' : 'Study it today'}</button><button class="fc-btn" data-act="retire1" data-id="${esc(id)}">Retire (too easy)</button>`}<button class="fc-btn" data-act="reset" data-id="${esc(id)}">Reset progress</button>${isMine(c) ? `<button class="fc-btn danger" data-act="del" data-id="${esc(id)}">Delete card</button>` : ''}</div>
<section class="fc-panel fc-due"><h3>Set due date</h3><div class="fc-row">${D(0, 'Now')}${D(1, 'Tomorrow')}${D(7, 'In a week')}${D(30, 'In a month')}</div>
<div class="fc-row"><input id="duen" class="fc-num-in" type="number" inputmode="numeric" min="0" max="3650" placeholder="days" aria-label="Due in this many days"><button class="fc-btn" data-act="due" data-d="x" data-id="${esc(id)}">Set</button></div>
<p class="fc-note">The card becomes a review card due on that day; its interval becomes that many days. Reset progress makes it new again.</p></section>`, { right: '' });
    if (!forms) loadForms().then(() => { if (location.hash === '#card=' + encodeURIComponent(id)) viewCard(id); });
  }

  // ---------- stats ----------
  function bars(vals, labels, cls) {
    const mx = Math.max(1, ...vals);
    return `<div class="fc-bars ${cls || ''}">${vals.map((v, i) => `<div><i style="height:${Math.round(v / mx * 100)}%"></i><b>${v || ''}</b><span>${labels[i]}</span></div>`).join('')}</div>`;
  }
  function viewStats() {
    const log = LS.get(K('log'), {}), now = Date.now();
    const st = { new: 0, learning: 0, young: 0, mature: 0, retired: 0 }; cards.forEach(c => st[status(c)]++);
    const tot = cards.length || 1;
    const days14 = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; });
    const rev = days14.map(d => (log[dk(d)] || {}).r || 0);
    let r30 = 0, a30 = 0; const dr = { r: [0, 0], p: [0, 0] };
    for (let i = 0; i < 30; i++) { const d = new Date(); d.setDate(d.getDate() - i); const x = log[dk(d)]; if (x) { r30 += x.r; a30 += x.a; ['r', 'p'].forEach(k => { dr[k][0] += x['r' + k] || 0; dr[k][1] += x['a' + k] || 0; }); } }
    const byDir = ['r', 'p'].map(k => { const vals = Object.entries(srs).filter(([kk, v]) => kk.endsWith('|' + k) && !v.ret).map(([, v]) => v), learned = vals.filter(v => v.q === 'review').length; const lv = { easy: 0, medium: 0, hard: 0 }; vals.forEach(v => { const df = difficulty(v, k); if (df) lv[df]++; }); return { k, n: vals.length, learned, lv, ret: dr[k][0] ? Math.round((1 - dr[k][1] / dr[k][0]) * 100) : null }; });
    const fc = [...Array(7)].map((_, i) => { const s0 = new Date(); s0.setHours(0, 0, 0, 0); const a = s0.getTime() + i * DAY, b = a + DAY; return Object.values(srs).filter(s => s.q === 'review' && (i === 0 ? s.due < b : s.due >= a && s.due < b)).length; });
    const wd = d => d.toLocaleDateString('en', { weekday: 'narrow' });
    let streak = 0; { const d = new Date(); if (!(log[dk(d)] || {}).r) d.setDate(d.getDate() - 1); while ((log[dk(d)] || {}).r) { streak++; d.setDate(d.getDate() - 1); } }
    const td = log[dk()] || { r: 0, a: 0, n: 0 };
    frame('stats', 'Statistics', `<div class="fc-grid4">${num(td.r, '', 'reviews today')}${num(td.n, '', 'new today')}${num(streak, '', 'day streak')}${num(r30 ? Math.round((1 - a30 / r30) * 100) + '%' : '–', '', 'right, 30 days')}</div>
<section class="fc-panel"><h3>Your cards</h3><div class="fc-stack">${['retired', 'mature', 'young', 'learning', 'new'].map(k => `<i class="${k}" style="flex:${st[k]}"></i>`).join('')}</div>
<ul class="fc-legend">${[['retired', 'Retired', 'too easy, not shown'], ['mature', 'Mature', 'interval 3 weeks or more'], ['young', 'Young', 'learned, shorter interval'], ['learning', 'Learning', 'in the learning steps'], ['new', 'New', 'not seen yet']].map(([k, n, s]) => `<li><i class="${k}"></i><b>${st[k]}</b> ${n} <small>${s}</small></li>`).join('')}</ul></section>
<section class="fc-panel"><h3>By direction</h3><table class="fc-dir"><thead><tr><th></th><th>started</th><th>learned</th><th>right (30 d)</th><th>easy · medium · hard</th></tr></thead><tbody>${byDir.map(x => `<tr><th>${x.k === 'r' ? `${TL} → EN<small>recognise</small>` : `EN → ${TL}<small>recall</small>`}</th><td>${x.n}</td><td>${x.learned}</td><td>${x.ret === null ? '–' : x.ret + '%'}</td><td><i class="fc-df easy">${x.lv.easy}</i> <i class="fc-df medium">${x.lv.medium}</i> <i class="fc-df hard">${x.lv.hard}</i></td></tr>`).join('')}</tbody></table><p class="fc-note">Recall is usually harder: expect fewer right answers there, and more cards marked hard.</p></section>
<section class="fc-panel"><h3>Reviews, last 14 days</h3>${bars(rev, days14.map(wd))}</section>
<section class="fc-panel"><h3>Due in the next 7 days</h3>${bars(fc, fc.map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return i ? wd(d) : 'today'; }), 'fc')}</section>
<section class="fc-panel"><h3>Learned by level</h3><ul class="fc-lvl">${LEVELS.map(l => { const ls = cards.filter(c => c.level === l.code); if (!ls.length) return ''; const n = ls.filter(c => ['young', 'mature', 'retired'].includes(status(c))).length; return `<li><b>${l.code}</b><i class="fc-bar"><i style="width:${Math.round(n / ls.length * 100)}%"></i></i><span>${n}/${ls.length}</span></li>`; }).join('')}</ul></section>`);
  }

  // ---------- settings ----------
  function viewSettings() {
    const themeCounts = {}; cards.forEach(c => { if (cfg.levels.includes(c.level)) themeCounts[c.theme] = (themeCounts[c.theme] || 0) + 1; });
    const seg = (id, opts, cur) => `<div class="fc-seg" id="${id}">${opts.map(([v, n]) => `<button data-v="${v}" aria-pressed="${String(cur) === String(v)}">${n}</button>`).join('')}</div>`;
    frame('settings', 'Settings', `<section class="fc-panel"><h3>Daily study</h3>
<label class="fc-lab">Card direction</label>${seg('sdir', [['both', 'Both ways'], ['r', `${TL} → EN`], ['p', `EN → ${TL}`]], cfg.dir)}
<label class="fc-lab">New cards per day</label>${seg('snew', [[5, '5'], [10, '10'], [20, '20'], [30, '30'], [50, '50']], cfg.perDay)}
<label class="fc-lab">Levels in “Study now”</label>${seg('sfol', [['1', 'Follow my level'], ['0', 'Choose levels']], following() ? '1' : '0')}${following() ? `<p class="fc-note">Now: ${(MEAS = measure()).target}${MEAS.next ? ` with some ${MEAS.next}` : ''} (${esc(MEAS.why)}).</p>` : ''}<div class="fc-seg multi" id="slv" ${following() ? 'hidden' : ''}>${LV.map(l => `<button data-v="${l}" aria-pressed="${cfg.levels.includes(l)}">${l}</button>`).join('')}</div>
<label class="fc-lab">Theme</label><select id="sth" class="fc-select"><option value="all">All themes</option>${Object.keys(THEMES).filter(t => themeCounts[t]).map(t => `<option value="${t}" ${cfg.theme === t ? 'selected' : ''}>${esc(String(THEMES[t]).split(' · ').pop())} (${themeCounts[t]})</option>`).join('')}</select>
<label class="fc-check"><input type="checkbox" id="stype" ${cfg.type ? 'checked' : ''}> Type the answer on EN → ${TL} cards</label>
<label class="fc-check"><input type="checkbox" id="sauto" ${cfg.auto ? 'checked' : ''}> Read ${LNAME} words aloud automatically</label>
<div class="fc-acc"><span>Accent colour</span><div class="fc-sw" role="radiogroup" aria-label="Accent colour">${Object.keys(ACCENTS).map(k => `<button type="button" role="radio" aria-checked="${cfg.accent === k}" aria-label="${k}" data-acc="${k}" style="--c:light-dark(${ACCENTS[k][0]}, ${ACCENTS[k][1]})"></button>`).join('')}</div></div>
<label class="fc-check"><input type="checkbox" id="sspeak" ${cfg.speak ? 'checked' : ''}> Say the words aloud: a 🎤 button on EN → ${TL} cards before the answer, and on the other cards after it</label>
<p class="fc-note"><b>${TL} → EN (recognise)</b> is the easier direction: steps 1 and 10 minutes, then 1 day, “Easy” 4 days. <b>EN → ${TL} (recall)</b> is harder, so it has an extra 1-hour step, starts with a lower ease, “Easy” gives 3 days and intervals grow a little more slowly. A word’s EN → ${TL} card only appears once you recognise it reliably (its ${TL} → EN card is due in ${UNLOCK} days or more).</p></section>
<section class="fc-panel"><h3>Words that are too easy</h3><p class="fc-note">Retire every word of a level you haven’t started yet: they stop coming up in Study and count as known. Retire single words from a card (Retire) or from Browse; the Retired filter in Browse brings them back.</p>
<div class="fc-row" id="sret">${LV.map(l => { const n = cards.filter(c => c.level === l && status(c) === 'new' && !isMine(c)).length; return n ? `<button class="fc-btn" data-lv="${l}">${l} · ${n} new</button>` : ''; }).join('')}</div><p class="fc-msg" id="sretm">${(() => { const n = cards.filter(isRet).length; return n ? `${n} word${n === 1 ? '' : 's'} retired.` : ''; })()}</p></section>
<section class="fc-panel"><h3>Add cards</h3><form id="addf" class="fc-form"><input id="at" required placeholder="${LGX.t.word}" lang="${L}"><input id="am" required placeholder="Meaning in English"><div class="lk-sugs" id="asug"></div><input id="ae" placeholder="Example sentence (optional)" lang="${L}"><button class="fc-go">Add card</button></form><p class="fc-msg" id="amsg"></p></section>
<section class="fc-panel"><h3>Import from Anki</h3><p class="fc-note">Paste or open an Anki text export (.txt or .tsv). With a <code>#columns:</code> header all fields are kept; otherwise column 1 is ${LNAME} and column 2 English.</p>
<input type="file" id="ifile" accept=".txt,.tsv,.csv,text/plain"><textarea id="itext" rows="4" placeholder="${LGX.t.ex}"></textarea>
<div class="fc-row"><select id="ilevel" class="fc-select">${LEVELS.map(l => `<option ${l.code === 'B1' ? 'selected' : ''}>${l.code}</option>`).join('')}</select><button class="fc-btn" id="ido">Import</button></div><p class="fc-msg" id="imsg"></p></section>
<section class="fc-panel"><h3>Export to Anki</h3><p class="fc-note">Download the words you’ve practised as an Anki file (note type Vocab). Cards keep their id, so importing again updates them in Anki instead of making copies.</p>
<div class="fc-row"><button class="fc-btn" data-x="all">All practised</button><button class="fc-btn" data-x="hard">Only hard</button><button class="fc-btn" data-x="mine">Only mine</button></div><p class="fc-msg" id="xmsg"></p>
<p class="fc-note">The built-in decks: ${VC.decks.map(d => `<a href="${d}" download>${d.split('/').pop()}</a>`).join(', ')}.</p></section>`);
    const segBind = (id, fn) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fn(b.dataset.v, b); saveCfg(); });
    segBind('sdir', v => { cfg.dir = v; $('sdir').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v)); });
    segBind('snew', v => { cfg.perDay = +v; $('snew').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v)); });
    segBind('sfol', v => { cfg.follow = v === '1'; MEAS = null; saveCfg(); route(); });
    segBind('slv', (v, b) => { const on = cfg.levels.includes(v); if (on && cfg.levels.length === 1) return; cfg.levels = on ? cfg.levels.filter(x => x !== v) : LV.filter(x => x === v || cfg.levels.includes(x)); b.setAttribute('aria-pressed', !on); });
    $('sth').addEventListener('change', () => { cfg.theme = $('sth').value; saveCfg(); });
    $('sret').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const l = b.dataset.lv;
      const ids = cards.filter(c => c.level === l && status(c) === 'new' && !isMine(c)).map(c => c.id);
      if (!b.classList.contains('armed')) { $('sret').querySelectorAll('.armed').forEach(x => { x.classList.remove('armed'); x.textContent = x.dataset.t; }); b.dataset.t = b.textContent; b.classList.add('armed'); b.textContent = `Tap again to retire ${ids.length} ${l} words`; return; }
      const n = retire(ids); MEAS = null; b.remove();
      $('sretm').textContent = `Retired ${n} ${l} word${n === 1 ? '' : 's'}. Browse › Retired brings them back.`;
    });
    $('sauto').addEventListener('change', () => { cfg.auto = $('sauto').checked; saveCfg(); });
    $('sspeak').addEventListener('change', () => { cfg.speak = $('sspeak').checked; saveCfg(); });
    document.querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => { cfg.accent = b.dataset.acc; saveCfg(); applyAccent(); document.querySelectorAll('[data-acc]').forEach(x => x.setAttribute('aria-checked', x === b)); }));
    $('stype').addEventListener('change', () => { cfg.type = $('stype').checked; saveCfg(); });
    let st2 = null;
    $('at').addEventListener('input', () => { clearTimeout(st2); const w = $('at').value.trim(); if (w.length < 2 || !window.GRMeanings) { $('asug').innerHTML = ''; return; } st2 = setTimeout(() => { if (!$('asug')) return; $('asug').innerHTML = '<span class="lk-wait">Finding meanings…</span>'; GRMeanings.suggest(L, w, []).then(r => { if ($('at') && $('asug') && $('at').value.trim() === w) GRMeanings.chips($('asug'), r, m => { $('am').value = m; }, lemma => { $('at').value = lemma; $('at').dispatchEvent(new Event('input')); }); }); }, 600); });
    $('addf').addEventListener('submit', e => {
      e.preventDefault(); const t = $('at').value.trim(), m = $('am').value.trim(); if (!t || !m) return;
      const id = (L === 'ru' ? 'my-' : L + '-my-') + hash(t + '|' + m), list = custom();
      if (!list.some(c => c.id === id)) list.push({ id, term: t, kind: /\s/.test(t) ? 'phrase' : 'word', cat: '', gender: '', forms: '', grammar: '', meaning: m, ex: $('ae').value.trim(), exEn: '', mistake: '', notes: 'Added in the flashcards', ipa: '', level: cfg.levels[0] || 'B1', theme: 'imported', src: 'import' });
      LS.set(K('custom'), list); setCards(cards.concat(list));
      $('at').value = ''; $('am').value = ''; $('ae').value = ''; $('amsg').textContent = `Added “${t}”. It’s in the deck “My cards”.`;
    });
    $('ifile').addEventListener('change', async () => { const f = $('ifile').files[0]; if (f) $('itext').value = await f.text(); });
    $('ido').addEventListener('click', () => {
      const got = parseTSV($('itext').value, $('ilevel').value, 'import');
      if (!got.length) { $('imsg').textContent = `No cards found. Each line needs the ${LNAME} word, a tab, then English.`; return; }
      const list = custom(), ids = new Set(list.map(c => c.id)); let added = 0;
      got.forEach(c => { if (!ids.has(c.id) && !byId[c.id]) { list.push(c); added++; } });
      LS.set(K('custom'), list); setCards(cards.concat(list));
      $('imsg').textContent = `Imported ${added} card${added === 1 ? '' : 's'}${got.length - added ? ` (${got.length - added} were already here)` : ''}.`; $('itext').value = '';
    });
    document.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => exportAnki(b.dataset.x)));
  }
  const XCOLS = ['term', 'language', 'kind', 'category', 'article', 'gender', 'forms', 'grammar', 'meaning_en', 'example_target', 'example_en', 'common_mistake', 'register', 'cefr', 'frequency', 'notes', 'ipa', 'image', 'audio', 'audio_sentence', 'voice', 'headword', 'partner_word', 'id', 'examples_more', 'tags'];
  function exportAnki(which) {
    const rows = [];
    cards.forEach(c => {
      const ss = ['r', 'p'].map(d => srs[c.id + '|' + d]).filter(Boolean);
      if (which === 'mine' ? !isMine(c) : !ss.length) return;
      const hard = hardCard(c), learned = ss.length && ss.every(s => s.q === 'review');
      if (which === 'hard' && !hard) return;
      const r = Object.assign({ term: c.term, language: L, kind: c.kind, category: c.cat, gender: c.gender, forms: c.forms, grammar: c.grammar, meaning_en: c.meaning, example_target: c.ex, example_en: c.exEn, examples_more: c.more || '', common_mistake: c.mistake, register: '', cefr: c.level, notes: c.notes, ipa: c.ipa, voice: DE ? 'de_DE' : 'ru_RU', id: c.id }, c.raw || {});
      r.tags = [...new Set(String(r.tags || '').split(/\s+/).filter(Boolean).concat(['grammar-app', learned ? 'learned' : ss.length ? 'learning' : 'new'], hard ? ['hard'] : []))].join(' ');
      rows.push(XCOLS.map(k => String(r[k] == null ? '' : r[k]).replace(/[\t\n\r]+/g, ' ')).join('\t'));
    });
    if (!rows.length) { $('xmsg').textContent = which === 'hard' ? 'No hard words yet.' : which === 'mine' ? 'You haven’t added any cards yet.' : 'Study some cards first: only cards you’ve seen are exported.'; return; }
    const head = ['#separator:tab', '#html:true', '#notetype:Vocab', '#deck:Languages::' + LNAME, '#guid column:24', '#tags column:26', '#columns:' + XCOLS.join('\t')];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([head.concat(rows).join('\n') + '\n'], { type: 'text/tab-separated-values' }));
    a.download = `${LNAME.toLowerCase()}-${which}-${dk()}.tsv`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    $('xmsg').textContent = `Exported ${rows.length} card${rows.length > 1 ? 's' : ''}.`;
  }

  // ---------- routing and events ----------
  let formsP = null;
  const loadForms = () => formsP || (formsP = fetch(VC.forms).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => (forms = j)));
  function route() {
    MEAS = null;
    srs = LS.get(K('srs'), {});
    const h = location.hash.slice(1);
    if (h.startsWith('study')) { S = { scope: h.split('=')[1] || '', undo: [], done: 0, missDone: new Set() }; pickNext(); viewStudy(); if (!forms) loadForms(); }
    else if (h === 'browse') viewBrowse();
    else if (h.startsWith('card=')) viewCard(decodeURIComponent(h.slice(5)));
    else if (h === 'stats') viewStats();
    else if (h === 'settings') viewSettings();
    else viewDecks();
  }
  addEventListener('hashchange', route);
  document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('fc-more')) LS.set(K('more-open'), e.target.open); }, true);
  document.addEventListener('click', e => {
    if (document.body.dataset.view === 'study' && S.cur) {
      if (e.target.closest('#fcard') && !e.target.closest('button, a, summary, details, input, form')) {
        if (swiped) { swiped = false; return; }
        const now = Date.now();
        if (now - lastTap < 320) { clearTimeout(tapT); lastTap = 0; quick(3, 'Good ✓'); return; }
        lastTap = now; clearTimeout(tapT);
        tapT = setTimeout(() => show(), 280);
        return;
      }
    }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, c = S.cur && byId[S.cur.split('|')[0]];
    if (a === 'show') show();
    else if (a === 'rate') rate(+b.dataset.r);
    else if (a === 'undo') undo();
    else if (a === 'retire') retireCur();
    else if (a === 'say' && c) say(c.term);
    else if (a === 'mic') mic(b);
    else if (a === 'saytext') say(b.dataset.t);
    else if (a === 'asr') checkRec();
    else if (a === 'me' && S.spoken && S.spoken.url) { if (window.GRVoice) GRVoice.stop(); const au = S.spokenAudio || (S.spokenAudio = new Audio(S.spoken.url)); au.setAttribute('playsinline', ''); au.currentTime = 0; au.play().catch(() => {}); }
    else if (a === 'sayex' && c) say(c.ex);
    else if (a === 'saycard') { const m = location.hash.match(/card=(.+)/); if (m) say(byId[decodeURIComponent(m[1])].term); }
    else if (a === 'more') { const d = dayInfo(); d.extra = (d.extra || 0) + 10; LS.set(K('day'), d); const sc = S && S.scope ? S.scope : ''; location.hash = sc ? '#study=' + sc : '#study'; route(); }
    else if (a === 'learnnow') { const k = b.dataset.id + '|r'; if (!srs[k]) srs[k] = { q: 'learn', s: 0, ease: 2.5, ivl: 0, lap: 0, reps: 0, due: Date.now(), m: Date.now(), pin: true }; else { srs[k].due = Date.now(); srs[k].pin = true; srs[k].m = Date.now(); } LS.set(K('srs'), srs); b.textContent = 'In today’s queue ✓'; }
    else if (a === 'reset' && confirm('Reset the progress of this card? It becomes new again.')) { forget(['r', 'p'].map(d => b.dataset.id + '|' + d)); route(); }
    else if (a === 'retire1') { retire([b.dataset.id]); route(); }
    else if (a === 'unretire1') { unretire([b.dataset.id]); route(); }
    else if (a === 'due') { const n = b.dataset.d === 'x' ? Math.round(+(($('duen') || {}).value || NaN)) : +b.dataset.d; if (n >= 0 && n <= 3650) { setDue([b.dataset.id], n); route(); } }
    else if (a === 'del' && confirm('Delete this card?')) { LS.set(K('custom'), custom().filter(x => x.id !== b.dataset.id)); forget(['r', 'p'].map(d => b.dataset.id + '|' + d)); setCards(cards.filter(x => x.id !== b.dataset.id)); location.hash = '#browse'; }
  });
  document.addEventListener('submit', e => { if (e.target.id === 'ftype') { e.preventDefault(); check(); } });
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.body.dataset.view !== 'study' || !S.cur) return;
    if (!S.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); show(); }
    else if (S.shown && /^[1-4]$/.test(e.key)) rate(+e.key);
    else if (S.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); rate(3); }
    else if (e.key === 'z' || e.key === 'u') undo();
  });

  // ---------- start ----------
  $('app').innerHTML = '<p class="fc-loading">Loading cards…</p>';
  Promise.all(VC.decks.map(u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.text(); })))
    .then(texts => { setCards(texts.flatMap((t, i) => parseTSV(t, 'B1', 'deck' + i)).concat(custom())); route(); })
    .catch(() => { $('app').innerHTML = '<p class="fc-loading">The cards couldn’t be loaded. Check your connection and reload.</p>'; });
  if (TTS) speechSynthesis.getVoices();
  window.__fc = { cards: () => cards, state: () => S, srs: () => srs };   // used by the automated tests
})();
