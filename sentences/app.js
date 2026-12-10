/* Sentences line: translate, word order, dictation, find the mistake. Data in data.js (window.SENTENCES). */
{
const LG = window.GR_L || { code: 'ru', tts: 'ru-RU', levelKey: 'gr-level', listen: '${LG.listen}', how: '${LG.how}', norm: s => String(s).toLowerCase().replace(/ё/g, 'е') };
const DE = LG.code === 'de';
const D = window.SENTENCES, COACH = window.GRCoach, ID = LG.id ? LG.id('sent') : 'sent';
const $ = id => document.getElementById(id);
const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => LG.norm(s).replace(/[.,!?;:«»"“”„()]/g, ' ').replace(/\s[—–-]\s/g, ' ').replace(/\s+/g, ' ').trim();
const words = s => norm(s).split(' ').filter(Boolean);
const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const MODES = { tr: 'Translate', order: 'Word order', dict: 'Dictation', err: 'Find the mistake' };
const TOP = Object.assign({ smart: LG.smart || 'Recommended', due: 'Due reviews' }, MODES);
// grammar reviews: every sentence (in each exercise) is a card once you have answered it
const SRS = COACH && COACH.srs, cardOf = q => SRS.keys.sent(ID, q.key);
const dueSet = () => new Set(SRS ? SRS.due('S:' + ID + ':') : []);
const TTS = 'speechSynthesis' in window;
const SIZES = [5, 10, 20];

// every question: {m: mode, lv, key, ...}
const Q = [];
D.S.forEach(([lv, en, ru, ...alt]) => {
  const vars = [ru, ...alt];
  Q.push({ m: 'tr', lv, en, ru, vars, key: 'tr:' + ru });
  if (words(ru).length >= 3 && words(ru).length <= 12) Q.push({ m: 'order', lv, en, ru, vars, key: 'order:' + ru });
  Q.push({ m: 'dict', lv, en, ru, vars: [ru], key: 'dict:' + ru });
});
D.M.forEach(([lv, s, why]) => {
  const toks = s.match(/\{[^}]*\}[.,!?]*|[^\s{]+/g);
  let bad = -1, wrong = '', right = '';
  const shown = toks.map((t, i) => { const m = t.match(/^\{([^|]*)\|([^}]*)\}(.*)$/); if (!m) return t; bad = i; wrong = m[1]; right = m[2]; return m[1] + m[3]; });
  const fixed = toks.map((t, i) => i === bad ? t.replace(/^\{[^|]*\|([^}]*)\}/, '$1') : t).join(' ');
  Q.push({ m: 'err', lv, toks: shown, bad, wrong, right, ru: fixed, why, key: 'err:' + fixed });
});
const MSTATS = Object.keys(MODES);
// German nouns are capitalised anywhere, so only words that are never nouns lose their capital as the first tile.
const DE_LOWER = new Set('ich du er sie es wir ihr man der die das den dem des ein eine einen einem einer mein meine dein deine sein seine unser unsere euer eure ihre dieser diese dieses jeder jede jedes kein keine wo wann warum wie was wer wen wem welche welcher welches woher wohin heute gestern morgen jetzt hier dort da dann deshalb darum trotzdem obwohl weil wenn als ob dass damit nachdem bevor während seit falls je kannst kann können könnten könnte hast hat haben habe bist ist sind war waren hatte hatten wird werden würde würden darf muss musst soll sollte möchte möchten will gibt gab im am in an auf aus bei mit nach von zu zum zur für ohne gegen um durch letztes letzte nächste nächsten nächstes leider vielleicht natürlich bitte sag gib komm geh nimm mach schreib ruf hör entschuldigung so sehr immer nie oft manchmal zuerst erst noch schon nicht auch nur alle viele einige ohne trotz wegen statt'.split(' '));

// ---------- word order: decoy tiles ----------
// A few wrong words go into the bank with the right ones, so the learner has to decide what belongs, not only where.
// German: near misses from the same family (den/dem, ist/sind, mich/mir, weil/denn …); other languages and leftovers: words from other sentences.
const DE_SETS = [
  'der die das den dem des', 'ein eine einen einem einer eines', 'kein keine keinen keinem keiner', 'dieser diese dieses diesen diesem',
  'mein meine meinen meinem meiner', 'dein deine deinen deinem deiner', 'sein seine seinen seinem seiner', 'ihr ihre ihren ihrem ihrer', 'unser unsere unseren unserem',
  'ich mich mir', 'du dich dir', 'er ihn ihm', 'sie ihnen', 'wir uns', 'euch ihr',
  'bin bist ist sind seid', 'habe hast hat haben habt', 'war warst waren', 'hatte hattest hatten', 'werde wirst wird werden', 'wurde wurden', 'würde würden',
  'kann kannst können konnte', 'muss musst müssen musste', 'will willst wollen wollte', 'darf darfst dürfen', 'soll sollst sollen', 'möchte möchtest möchten',
  'weil denn deshalb', 'dass ob wenn als', 'in im ins', 'an am ans', 'zu zum zur', 'von vom', 'bei beim', 'nicht kein', 'wo wohin woher'
].map(x => x.split(' '));
const POOL = {};
function decoys(t, q) {
  const have = new Set(t.map(w => w.toLowerCase())), want = t.length <= 5 ? 2 : 3, out = [];
  const add = w => { if (w && !have.has(w.toLowerCase()) && !out.some(x => x.toLowerCase() === w.toLowerCase())) out.push(w); };
  if (DE) shuf(t).forEach(w => { if (out.length >= want) return; const set = DE_SETS.find(s => s.includes(w.toLowerCase())); if (set) add(shuf(set.filter(x => x !== w.toLowerCase()))[0]); });
  if (out.length < want) {
    const lv = q.lv, pool = POOL[lv] || (POOL[lv] = [...new Set(D.S.filter(x => x[0] === lv).flatMap(x => x[2].replace(/[.,!?¿¡„“"»«]/g, '').split(/\s+/)).filter(w => w.length > 1 && !/^[—–-]$/.test(w)))]);
    for (const w of shuf(pool)) { if (out.length >= want) break; add(w); }
  }
  return out.slice(0, want);
}

// ---------- matching ----------
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const typo = (a, b) => a !== b && Math.min(a.length, b.length) >= 5 && lev(a, b) === 1;
// align user words u to target words t (LCS, typos count as a match)
function align(u, t) {
  const n = u.length, m = t.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  const eq = (a, b) => a === b || typo(a, b);
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(u[i], t[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (eq(u[i], t[j])) { out.push({ k: u[i] === t[j] ? 'ok' : 'typo', u: u[i], t: t[j] }); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) out.push({ k: 'extra', u: u[i++] });
    else out.push({ k: 'miss', t: t[j++] });
  }
  while (i < n) out.push({ k: 'extra', u: u[i++] });
  while (j < m) out.push({ k: 'miss', t: t[j++] });
  return { out, score: L[0][0] };
}
const bag = a => a.slice().sort().join(' ');
function check(answer, vars, freeOrder) {
  const u = words(answer);
  let best = null;
  for (const v of vars) {
    const t = words(v);
    if (u.join(' ') === t.join(' ')) return { ok: true, how: 'exact', v };
    if (freeOrder && bag(u) === bag(t)) return { ok: true, how: 'order', v };
    const a = align(u, t), typos = a.out.filter(x => x.k === 'typo').length, wrong = a.out.filter(x => x.k === 'extra' || x.k === 'miss').length;
    if (!wrong && typos) return { ok: true, how: 'typo', v, a };
    const sc = a.score - wrong * 0.01;
    if (!best || sc > best.sc) best = { ok: false, v, a, sc };
  }
  return best;
}
const diffHTML = a => a.out.map(x => x.k === 'ok' ? `<span>${esc(x.u)}</span>` : x.k === 'typo' ? `<span class="w-typo" title="spelling">${esc(x.u)}<small>${esc(x.t)}</small></span>` : x.k === 'extra' ? `<del>${esc(x.u)}</del>` : `<ins>${esc(x.t)}</ins>`).join(' ');

// ---------- speech ----------
let voice = null;
const pickVoice = () => { if (!TTS) return; const v = speechSynthesis.getVoices().filter(x => x.lang && x.lang.toLowerCase().startsWith(LG.code)); voice = v.find(x => /google|milena|yuri|katya|anna|helena|markus/i.test(x.name)) || v[0] || null; };
if (TTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, slow) { if (window.GRVoice) { GRVoice.say(text, LG.code, { slow }); return; } if (!TTS) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = LG.tts; if (voice) u.voice = voice; u.rate = slow ? 0.6 : 0.9; speechSynthesis.speak(u); }

// ---------- rounds ----------
const lvPref = LS.get(LG.levelKey, 'all'), prefs = LS.get(ID + '-prefs', {});
const hashT = decodeURIComponent(location.hash.slice(1));
let st = { level: lvPref === 'all' || ORDER.includes(lvPref) ? lvPref : 'all', topic: TOP[hashT] ? hashT : TOP[prefs.topic] ? prefs.topic : 'smart', size: SIZES.includes(LS.get('gr-size', 10)) ? LS.get('gr-size', 10) : 10, round: [], i: 0, res: [], done: false };
if (!TTS && st.topic === 'dict') st.topic = 'tr';
const seen = new Set(LS.get(ID + '-seen', []));
const inLevel = q => st.level === 'all' || q.lv === st.level;
function poolFor(t) { if (t === 'due') { const d = dueSet(); return Q.map((q, k) => k).filter(k => d.has(cardOf(Q[k])) && (TTS || Q[k].m !== 'dict')); }
  return Q.map((q, k) => k).filter(k => (t === 'smart' || Q[k].m === t) && (TTS || Q[k].m !== 'dict') && inLevel(Q[k])); }
function newRound() {
  st.partSaved = false; st.partRes = null;
  if (st.topic === 'due') { st.round = shuf(poolFor('due')); st.i = 0; st.res = []; st.done = false; st.before = {}; if (COACH) { const s = COACH.stats(ID); MSTATS.forEach(m => { st.before[m] = COACH.state(ID, m, s).pct; }); } fresh(); render(true); return; }
  let pool = poolFor(st.topic);
  if (!pool.length) pool = Q.map((q, k) => k).filter(k => st.topic === 'smart' || Q[k].m === st.topic);
  const due = new Set(COACH ? COACH.dueReviews(ID) : []), s = COACH ? COACH.stats(ID) : {};
  const W = { weak: 3, started: 2, new: 2, good: 1, mastered: 0.5 };
  const w = pool.map(k => { const q = Q[k]; let x = due.has(q.key) ? 10 : 1; if (COACH && st.topic === 'smart') x *= W[COACH.state(ID, q.m, s).st] || 1; if (seen.has(q.key)) x *= 0.3; return { k, w: x }; });
  const out = [];
  while (out.length < st.size && w.length) { const tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, i = 0; while (i < w.length - 1 && (r -= w[i].w) > 0) i++; out.push(w[i].k); w.splice(i, 1); }
  st.round = out; st.i = 0; st.res = []; st.done = false; st.before = {};
  if (COACH) MSTATS.forEach(m => { st.before[m] = COACH.state(ID, m, s).pct; });
  fresh(); render(true);
}
function fresh() { st.t0 = Date.now(); st.ans = []; st.bank = null; st.need = 0; st.typed = ''; st.result = null; st.pick = null; }
const cur = () => Q[st.round[st.i]];

// ---------- answering ----------
function submit(text) {
  const q = cur(); if (!q || st.result) return;
  if (q.m === 'order') { const r = check(text, q.vars.filter(v => bag(words(v)) === bag(words(text))), false); st.result = r && r.ok ? r : { ok: false, v: q.ru, a: align(words(text), words(q.ru)) }; }
  else st.result = check(text, q.vars, q.m === 'tr' && !DE && LG.code !== 'vi' && LG.code !== 'it' && LG.code !== 'fr' && LG.code !== 'es');   // German, Vietnamese, Italian, French and Spanish word order is grammar: only listed versions count
  st.typed = text; st.res[st.i] = { ok: st.result.ok, ms: Date.now() - st.t0 }; render();
  if (window.GRVoice && q.m !== 'dict') GRVoice.auto(st.result.v || q.ru, LG.code);
}
function pickWord(i) {
  const q = cur(); if (!q || st.result) return;
  st.pick = i; st.result = { ok: i === q.bad }; st.res[st.i] = { ok: st.result.ok, ms: Date.now() - st.t0 }; render();
  if (window.GRVoice) GRVoice.auto(q.ru, LG.code);
}
function commit() {   // the answer is recorded when you move on, so “count it as right” can still change it
  const q = cur(), r = st.res[st.i];
  if (!q || !r || r.saved) return;
  r.saved = true;
  if (COACH) COACH.record(ID, q.m, r.ok, q.key);
  if (SRS) { SRS.answer(cardOf(q), r.ok, SRS.speed(r.ms, q.m === 'err' ? 8000 : 15000, q.m === 'err' ? 30000 : 60000)); if (r.ok && r.tooEasy) SRS.tooEasy(cardOf(q)); }
  seen.add(q.key); LS.set(ID + '-seen', [...seen]);
}
function next() { commit(); st.i++; fresh(); if (st.i >= st.round.length) { st.done = true; if (COACH) LS.set((LG.P || 'gr-') + 'done-' + ID, COACH.dkey()); } render(true); }
// "↻ Comes back in 5 days · Too easy" (the answer is saved on Next, so Too easy is just a switch until then)
function srsLine(q) {
  if (!SRS) return '';
  const r = st.res[st.i] || {};
  if (!r.ok) return `<p class="srsline bad">↻ This sentence comes back tomorrow in your reviews.</p>`;
  const c = SRS.card(cardOf(q)), w = c && c.due > Date.now() + 86400000 && !(st.topic === 'due') ? ` Next review: ${SRS.when(c)}.` : '';
  return `<p class="srsline">↻ Right answers push this sentence further away.${w} <button type="button" class="srsbtn" data-act="easy" aria-pressed="${!!r.tooEasy}" title="See it again in two months or more">${r.tooEasy ? '✓ Too easy' : 'Too easy'}</button></p>`;
}
function override() { const r = st.res[st.i]; if (!r || r.saved) return; r.ok = true; st.result.ok = true; st.result.how = 'self'; render(); }

// ---------- rendering ----------
function renderControls() {
  $('lvls').innerHTML = `<button data-l="all" aria-pressed="${st.level === 'all'}">All<small>${Q.filter(q => st.topic === 'smart' || q.m === st.topic).length}</small></button>` +
    ORDER.filter(l => Q.some(q => q.lv === l)).map(l => `<button data-l="${l}" aria-pressed="${st.level === l}">${l}<small>${Q.filter(q => q.lv === l && (st.topic === 'smart' || q.m === st.topic)).length}</small></button>`).join('');
  const s = COACH ? COACH.stats(ID) : {};
  $('topics').innerHTML = Object.entries(TOP).filter(([k]) => k !== 'due' || st.topic === 'due' || dueSet().size).map(([k, v]) => { const m = MODES[k] && COACH ? COACH.state(ID, k, s) : null; const off = k === 'dict' && !TTS; return `<button data-t="${k}" aria-pressed="${k === st.topic}"${m ? ` data-st="${m.st}"` : ''}${off ? ' disabled title="Your browser has no Russian voice"' : ''}>${v}<small>${poolFor(k).length}${m && m.pct !== null ? ' · ' + m.pct + '%' : ''}</small></button>`; }).join('');
  $('sizes').innerHTML = SIZES.map(n => `<button data-n="${n}" aria-pressed="${n === st.size}">${n}</button>`).join('');
}
function render(anim) {
  renderControls();
  const n = st.round.length, done = st.res.filter(Boolean), ok = done.filter(r => r.ok).length;
  let streak = 0; for (let k = st.res.length - 1; k >= 0; k--) { if (!st.res[k]) continue; if (st.res[k].ok) streak++; else break; }
  $('score').innerHTML = `<div><b>${ok}/${done.length}</b><span>Right</span></div><div><b>${streak}</b><span>Streak</span></div>`;
  const pct = n > 1 ? Math.min(st.i, n - 1) / (n - 1) * 100 : 0;
  $('track').className = 'track';
  $('track').innerHTML = `<div class="rail"><i style="width:${pct}%"></i></div><div class="stops">${st.round.map((_, k) => `<span class="st ${k === st.i && !st.done ? 'now' : st.res[k] ? (st.res[k].ok ? 'ok' : 'bad') : ''}"></span>`).join('')}</div>`;
  const card = $('card');
  card.innerHTML = !n && st.topic === 'due' ? `<p class="ru" style="font-size:22px">No sentences due for review.</p><p class="note">Sentences you answer join the reviews: easy ones come back later and later, hard ones sooner.</p><button class="btn go" data-act="smart">Recommended round</button>`
    : !n ? '<p>No sentences for this level and exercise. Choose another level.</p>' : st.done ? endHTML() : qHTML();
  if (anim) { card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter'); }
  const q = cur();
  if (!st.done && q && !st.result) {
    const inp = $('ans'); if (inp && matchMedia('(hover:hover)').matches) inp.focus();
    if (anim && q.m === 'dict') setTimeout(() => say(q.ru), 350);
  } else if (st.result) { const b = $('next'); if (b && matchMedia('(hover:hover)').matches) b.focus(); }
}
function qHTML() {
  const q = cur(), r = st.result;
  const meta = `<div class="meta"><span>${q.lv}${r && String(MODES[q.m]).split(' · ')[1] ? ' · ' + String(MODES[q.m]).split(' · ')[1] : ''}</span><span>${st.i + 1} / ${st.round.length}</span></div>`;
  let body = '', fb = '';
  if (q.m === 'tr') {
    body = `<h2 class="ask">Translate into ${LG.en || 'Russian'}</h2><p class="en big-en">${esc(q.en)}</p>` + (r ? '' : `<form class="type" id="f"><input id="ans" lang="${LG.code}" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${LG.t ? LG.t.translateTo : 'Напишите по-русски…'}" value="${esc(st.typed)}"><button class="btn go">Check</button></form>`);
  } else if (q.m === 'dict') {
    body = `<h2 class="ask">Write what you hear</h2><div class="listen"><button class="btn go" data-act="say">${LG.listen}</button><button class="btn" data-act="slow">Slower</button></div>` + (r ? '' : `<form class="type" id="f"><input id="ans" lang="${LG.code}" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${LG.t ? LG.t.write : 'Пишите…'}"><button class="btn go">Check</button></form>`);
  } else if (q.m === 'order') {
    if (!st.bank) { const t = q.ru.replace(/[.,!?¿¡]/g, '').split(/\s+/).filter(w => w && !/^[—–-]$/.test(w)); if (LG.code === 'tr' ? !/^(Ali|Ayşe|Anna|Ahmet|Mehmet|Elif|İstanbul|Ankara|İzmir|Türk|Bodrum|Antalya)/.test(t[0]) : LG.code === 'fi' ? !/^(Matti|Liisa|Pekka|Anna|Mikko|Laura|Juha|Sanna|Ville|Helsinki|Helsingissä|Helsinkiin|Tampere|Tampereella|Turku|Turussa|Suomi|Suomessa|Suomeen|Lappi|Lapissa|Oulu|Oulussa)$/.test(t[0]) : LG.code === 'uk' ? !/^(Олена|Андрій|Тарас|Оксана|Марія|Іван|Наталія|Петро|Софія|Дмитро|Київ|Києві|Львів|Львові|Одеса|Одесі|Харків|Україна|Україні|Дніпро|Карпати|Карпатах)$/.test(t[0]) : LG.code === 'es' ? !/^(Ana|Anna|Pedro|Lucía|Juan|Luis|Pablo|Marta|Sara|Carmen|Javier|Elena|Laura|Daniel|Madrid|Barcelona|Sevilla|Valencia|Granada|Málaga|Toledo|Bilbao|España|México|Colombia|Argentina|Chile|Perú|Lima)$/.test(t[0]) : LG.code === 'fr' ? !/^(Paul|Marie|Julie|Pierre|Sophie|Thomas|Claire|Lucas|Léa|Camille|Antoine|Nicolas|Paris|Lyon|Marseille|Nice|Bordeaux|Lille|Toulouse|France|Montréal|Bruxelles|Genève)$/.test(t[0]) : LG.code === 'it' ? !/^(Marco|Giulia|Luca|Anna|Paolo|Sara|Roma|Milano|Napoli|Firenze|Venezia|Torino|Bologna|Italia|Francesca|Giorgio|Elena)$/.test(t[0]) : LG.code === 'vi' ? !/^(Hà|Sài|Huế|Việt|Đà|Hội|Nha|Mai|Lan|Nam|Minh|Hoa|Tết|Anh|Pháp|Mỹ|Nhật|Hùng|Linh)$/.test(t[0]) : DE ? DE_LOWER.has(t[0].toLowerCase()) : !/^(Анна|Москв|Санкт|Петербург|Россия)/.test(t[0])) t[0] = LG.low ? LG.low(t[0]) : t[0].toLowerCase(); let b; do { b = shuf(t.map((w, i) => ({ w, i }))); } while (t.length > 2 && b.every((x, k) => x.i === k)); st.need = t.length; st.bank = shuf([...b, ...decoys(t, q).map(w => ({ w, i: -1, x: true }))]); }
    const used = new Set(st.ans);
    const hintN = +(localStorage.getItem('gr-ordhint') || 0);
    body = `<h2 class="ask">Put the words in order</h2><p class="en big-en">${esc(q.en)}</p>${r || hintN >= 3 ? '' : '<p class="note ordhint">Not every word belongs in the sentence.</p>'}
<div class="build${r ? '' : ' live'}" id="build" aria-label="Your sentence">${st.ans.length ? st.ans.map(i => `<button class="tile" data-act="out" data-i="${i}" ${r ? 'disabled' : ''}>${esc(st.bank[i].w)}</button>`).join('') : (hintN >= 3 ? '<span class="ph"></span>' : '<span class="ph">Tap or drag the words here</span>')}</div>
${r ? '' : `<div class="bank">${st.bank.map((x, i) => `<button class="tile" data-act="in" data-i="${i}" ${used.has(i) ? 'disabled aria-hidden="true"' : ''}>${esc(x.w)}</button>`).join('')}</div>
<div class="row"><button class="btn" data-act="clear">Clear</button><button class="btn go" data-act="check" ${st.ans.length ? '' : 'disabled'}>Check</button></div>`}`;
  } else {
    body = `<h2 class="ask">Tap the word with the mistake</h2><p class="ru errline" lang="${LG.code}">${q.toks.map((t, i) => `<button class="wtok ${r ? (i === q.bad ? 'bad' : i === st.pick ? 'miss' : '') : ''}" data-act="w" data-i="${i}" ${r ? 'disabled' : ''}>${esc(t)}</button>`).join(' ')}</p>${r ? '' : `<p class="note">Exactly one word is wrong. ${q.lv === 'A1' || q.lv === 'A2' ? 'Look at agreement and case endings.' : ''}</p>`}`;
  }
  if (r) {
    if (q.m === 'err') fb = `<p class="verdict ${r.ok ? 'ok' : 'bad'}">${r.ok ? '✓ Found it:' : '✗ The mistake was'} <s>${esc(q.wrong)}</s> → <b>${esc(q.right)}</b></p><p class="ru" lang="${LG.code}">${esc(q.ru)}${window.GRVoice ? GRVoice.btn(q.ru, LG.code) : ''}</p><p class="rt">${esc(q.why)}</p>`;
    else {
      const how = { exact: 'Right', order: 'Right (another word order, also fine)', typo: 'Right, with a small spelling slip', self: 'Counted as right' }[r.how] || '';
      const yours = q.m === 'order' ? st.ans.map(i => st.bank[i].w).join(' ') : st.typed;
      fb = r.ok ? `<p class="verdict ok">✓ ${how}</p>${r.how === 'typo' ? `<p class="diff" lang="${LG.code}">${diffHTML(r.a)}</p>` : ''}<p class="ru" lang="${LG.code}">${esc(r.v)}${window.GRVoice ? GRVoice.btn(r.v, LG.code) : ''}</p>${q.vars.length > 1 && q.m === 'tr' ? `<p class="note">Also right: ${q.vars.filter(v => v !== r.v).map(esc).join(' · ')}</p>` : ''}`
        : `<p class="verdict bad">✗ Not quite</p><p class="diff" lang="${LG.code}">${diffHTML(r.a)}</p><p class="note">Crossed out: not needed · green: missing or correct form</p><p class="ru" lang="${LG.code}">${esc(r.v)}${window.GRVoice ? GRVoice.btn(r.v, LG.code) : ''}</p>${q.m === 'tr' && q.vars.length > 1 ? `<p class="note">Also right: ${q.vars.filter(v => v !== r.v).map(esc).join(' · ')}</p>` : ''}${q.m === 'tr' ? `<p><button class="btn" data-act="self">My answer was right too</button></p>` : ''}`;
      if (q.m === 'dict') fb += `<p class="en">${esc(q.en)}</p>`;
    }
    fb += `${TTS && q.m !== 'dict' ? `<p><button class="btn" data-act="say">Listen</button></p>` : TTS ? `<p><button class="btn" data-act="say">Listen again</button></p>` : ''}
${srsLine(q)}<div class="dock"><span>${r.ok ? 'Right ✓' : (st.i + 1) + ' / ' + st.round.length}</span><button class="btn go" id="next" data-act="next">${st.i + 1 < st.round.length ? 'Next station →' : 'See results'}</button></div>`;
  }
  return meta + body + `<div class="sum in">${fb}</div>`;
}
function endHTML() {
  const n = st.round.length, ok = st.res.filter(r => r && r.ok).length, s = COACH ? COACH.stats(ID) : {};
  const used = [...new Set(st.round.map(k => Q[k].m))];
  const rows = COACH ? used.map(m => { const a = COACH.state(ID, m, s), b = st.before[m]; const d = b === null || b === undefined || a.pct === null ? '' : a.pct > b ? ` <span class="up">▲ ${a.pct - b}</span>` : a.pct < b ? ` <span class="down">▼ ${b - a.pct}</span>` : ''; return `<li><span>${MODES[m]}</span><span class="mstate" data-st="${a.st}"><b>${a.pct === null ? '—' : a.pct + '%'}</b>${d} · ${COACH.LABEL[a.st]}</span></li>`; }).join('') : '';
  const miss = st.round.map((k, j) => ({ q: Q[k], r: st.res[j] })).filter(o => !o.r || !o.r.ok);
  let upn = '';
  if (window.GRCourseBar && GRCourseBar.where()) {
    const pct = Math.round(ok / Math.max(1, n) * 100);
    if (!st.partSaved) { st.partRes = GRCourseBar.partDone(pct); st.partSaved = true; }
    upn = GRCourseBar.upNext({ again: `<button class="btn${pct < 70 ? ' go' : ''}" data-act="new">${pct < 70 ? 'One more round' : 'Another round'}</button>`, weak: pct < 70, pct, result: st.partRes });
  }
  return `<p class="meta"><span>Round complete</span></p><p class="big">${ok}/${n}</p><p>${ok === n ? 'A clean run.' : `${n - ok} to look at again. Mistakes come back in later rounds.`}</p>
${rows ? `<h3 class="rh">${LG.how}</h3><ul class="mlist">${rows}</ul>` : ''}
${miss.length ? `<h3 class="rh">Worth another look</h3><ul class="misses">${miss.map(o => `<li><span lang="${LG.code}">${esc(o.q.ru)}</span>${o.q.en ? `<br><span class="note">${esc(o.q.en)}</span>` : `<br><span class="note">${esc(o.q.why)}</span>`}</li>`).join('')}</ul>` : ''}
${upn || `<div class="row" style="margin-top:16px"><button class="btn go" data-act="new">New round</button><a class="btn" href="../">All exercises</a></div>`}`;
}

// ---------- events ----------
document.addEventListener('submit', e => { if (e.target.id === 'f') { e.preventDefault(); const v = $('ans').value.trim(); if (v) submit(v); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || !$('card').contains(b)) return;
  const a = b.dataset.act, q = cur();
  if (a === 'in') { if (st.need && st.ans.length >= st.need) { const bd = $('build'); if (bd) { bd.classList.remove('full'); void bd.offsetWidth; bd.classList.add('full'); } return; } st.ans.push(+b.dataset.i); render(); }
  else if (a === 'out') { st.ans = st.ans.filter(i => i !== +b.dataset.i); render(); }
  else if (a === 'clear') { st.ans = []; render(); }
  else if (a === 'check') { if (!st.ans.length) return; try { localStorage.setItem('gr-ordhint', (+(localStorage.getItem('gr-ordhint') || 0)) + 1); } catch (er) {} submit(st.ans.map(i => st.bank[i].w).join(' ')); }
  else if (a === 'w') pickWord(+b.dataset.i);
  else if (a === 'say') say(q.ru);
  else if (a === 'slow') say(q.ru, true);
  else if (a === 'self') override();
  else if (a === 'easy') { const r = st.res[st.i]; if (r && r.ok && !r.saved) { r.tooEasy = !r.tooEasy; render(); } }
  else if (a === 'smart') { st.topic = 'smart'; LS.set(ID + '-prefs', { topic: 'smart' }); history.replaceState(null, '', '#smart'); newRound(); }
  else if (a === 'next') next();
  else if (a === 'new') newRound();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && st.result && !st.done && e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); }
  else if (e.key === 'Enter' && cur() && cur().m === 'order' && !st.result && st.bank && st.ans.length) submit(st.ans.map(i => st.bank[i].w).join(' '));
});
$('topics').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; st.topic = b.dataset.t; LS.set(ID + '-prefs', { topic: st.topic === 'due' ? 'smart' : st.topic }); history.replaceState(null, '', '#' + st.topic); newRound(); });
$('lvls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.l; LS.set(LG.levelKey, st.level); newRound(); });
$('sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.size = +b.dataset.n; LS.set('gr-size', st.size); newRound(); });
// ---------- word order: drag and drop (pointer events, so it works with a finger and a mouse; a tap still works as before) ----------
// Drag a word from the bank into the sentence at any place, move words around inside the sentence, or drag one back to the bank.
(function () {
  let d = null, suppress = false;
  const card = $('card');
  const live = () => { const q = cur(); return q && q.m === 'order' && !st.result && st.bank; };
  function slotAt(build, x, y, skip) {
    const tiles = [...build.querySelectorAll('.tile')].filter(t => t !== skip);
    for (let k = 0; k < tiles.length; k++) { const r = tiles[k].getBoundingClientRect(); if (y < r.top - 4) return k; if (y <= r.bottom + 4 && x < r.left + r.width / 2) return k; }
    return tiles.length;
  }
  function mark(build, k, skip) {
    let m = build.querySelector('.dropmark'); if (!m) { m = document.createElement('span'); m.className = 'dropmark'; }
    const tiles = [...build.querySelectorAll('.tile')].filter(t => t !== skip), ph = build.querySelector('.ph'); if (ph) ph.hidden = true;
    if (k < tiles.length) build.insertBefore(m, tiles[k]); else build.appendChild(m);
  }
  function unmark() { document.querySelectorAll('.dropmark').forEach(x => x.remove()); const ph = document.querySelector('#build .ph'); if (ph) ph.hidden = false; }
  card.addEventListener('pointerdown', e => {
    const t = e.target.closest('.tile'); if (!t || t.disabled || !live() || e.button > 0) return;
    d = { t, from: t.dataset.act, i: +t.dataset.i, x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!d || e.pointerId !== d.id) return;
    if (!d.on) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      d.on = true; const r = d.t.getBoundingClientRect();
      d.g = d.t.cloneNode(true); d.g.className = 'tile ghost'; d.g.style.width = r.width + 'px'; d.ox = d.x - r.left; d.oy = d.y - r.top;
      document.body.appendChild(d.g); d.t.classList.add('lifted'); document.body.classList.add('dragging-tile');
      try { d.t.releasePointerCapture && d.t.releasePointerCapture(e.pointerId); } catch (er) {}
    }
    e.preventDefault();
    d.g.style.transform = `translate(${e.clientX - d.ox}px,${e.clientY - d.oy}px)`;
    const build = $('build'), bank = card.querySelector('.bank'); if (!build) return;
    const rb = build.getBoundingClientRect(), over = e.clientY > rb.top - 24 && e.clientY < rb.bottom + 18;
    build.classList.toggle('over', over); if (bank) bank.classList.toggle('over', !over && d.from === 'out');
    if (over) { d.k = slotAt(build, e.clientX, e.clientY, d.from === 'out' ? d.t : null); mark(build, d.k, d.from === 'out' ? d.t : null); } else { d.k = null; unmark(); }
  }, { passive: false });
  function end(e) {
    if (!d || (e && e.pointerId !== d.id)) return;
    const was = d; d = null;
    if (!was.on) return;   // a plain tap: the click handler does the rest
    suppress = true; setTimeout(() => { suppress = false; }, 50);
    was.g.remove(); document.body.classList.remove('dragging-tile');
    if (e && e.type === 'pointercancel') { render(); return; }
    if (was.k != null) {
      if (was.from === 'in' && st.need && st.ans.length >= st.need) { render(); return; }
      const rest = st.ans.filter(x => x !== was.i); rest.splice(Math.min(was.k, rest.length), 0, was.i); st.ans = rest;
    } else if (was.from === 'out') st.ans = st.ans.filter(x => x !== was.i);
    render();
  }
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  // the click that follows a drag must not also move the word
  card.addEventListener('click', e => { if (suppress && e.target.closest('.tile')) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
window.addEventListener('gr-progress-merged', () => render());
$('count').textContent = D.S.length + D.M.length;
window.__gr = { answer: () => { const q = cur(); return q.m === 'err' ? q.bad : q.ru; }, mode: () => cur() && cur().m };   // used by the automated tests
newRound();
}
