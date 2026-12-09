// Builds shared/catalog.js: every line, its topics, their CEFR levels and sentence counts.
// The home page and the coach read it. Run from the repo root after changing any data:  node tools/build_catalog.js
const fs = require('fs');
// Interface names are English: “Dativ · Dative” → “Dative” (but “der · die · das” stays).
const EN = t => { const p = String(t).split(' · '), last = p[p.length - 1]; return p.length > 1 && /^[A-Z0-9]/.test(last) ? last : String(t); };
// Subtopics (EX.subs): [key, name, 'rule rule'] → { k, name, count }
function topicEntry(E, k, cnt) {
  const t = { k, name: E.topics[k], lv: E.levels[k], count: cnt[k] || 0 };
  if (E.subs && E.subs[k]) t.subs = E.subs[k].map(([sk, name, rules]) => { const rs = rules.split(/\s+/); return { k: sk, name, r: rules, count: E.items.filter(q => q.t === k && rs.includes(q.rule)).length }; });
  return t;
}
// One colour per kind of exercise: the home page tiles and each exercise's banner use it (tools/topnav.py reads it from the catalogs).
const TYPE_C = { verbs: '#2f5fc4', nouns: '#1f8a3b', adj: '#c2185b', syntax: '#c25e00', adv: '#7a2a8c', basics: '#00838f', tests: '#37474f', skills: '#8d5b2d', words: '#8a6d00' };
const typeOf = l => l.vocab || l.practice === 'cloze' ? 'words'
  : l.practice === 'genus' ? 'nouns' : l.practice === 'harmony' ? 'basics'
  : ['reading', 'phrases', 'writing'].includes(l.practice) ? 'skills'
  : l.practice || l.group === 'mixed' ? 'tests'
  : TYPE_C[l.group] ? l.group : 'tests';
const typed = list => { english0(list); list.forEach(l => { l.type = typeOf(l); l.c = TYPE_C[l.type]; }); };
const english0 = list => list.forEach(l => { (l.topics || []).forEach(t => { t.name = EN(t.name); }); (l.modes || []).forEach(m => { m.name = EN(m.name); }); });
const LINES = [
  { id: 'vom', href: 'verbs-of-motion/', n: 1, c: '#d4202c', ru: 'Глаголы движения', en: 'Verbs of motion', d: 'Pick the verb, then the form', group: 'verbs' },
  { id: 'basics', href: 'basics/', n: 20, c: '#2e7d5b', ru: 'Основы', en: 'The basics', d: 'мой or моя, the plural, читаю and говорю, хочу and могу, был or была, у меня есть', group: 'basics', src: 'ru/basics' },
  { id: 'aspect', href: 'aspect/', n: 3, c: '#0a68b0', ru: 'Вид глагола', en: 'Verb aspect', d: 'Imperfective or perfective, then the form', group: 'verbs', src: 'ru/aspect' },
  { id: 'cases', href: 'cases/', n: 2, c: '#1f8a3b', ru: 'Падежи', en: 'Cases', d: 'Pick the case, then the form', group: 'nouns', src: 'ru/cases' },
  { id: 'prep', href: 'prep/', n: 7, c: '#8d5b2d', ru: 'Предлоги', en: 'Prepositions', d: 'Pick the preposition, then the case form', group: 'nouns', src: 'ru/prep' },
  { id: 'numbers', href: 'numbers/', n: 4, c: '#c25e00', ru: 'Числа', en: 'Numbers', d: '1, 2–4, 5+: age, time, money, quantity', group: 'nouns', src: 'ru/numbers' },
  { id: 'compare', href: 'compare/', n: 8, c: '#c2185b', ru: 'Сравнение и краткие формы', en: 'Comparison and short forms', d: 'Comparatives, superlatives, short adjectives, adverbs', group: 'adj', src: 'ru/compare' },
  { id: 'advanced', href: 'advanced/', n: 5, c: '#7a2a8c', ru: 'Продвинутый уровень', en: 'Advanced grammar', d: 'Participles, verbal adverbs, -ся verbs, бы and чтобы', group: 'adv', src: 'ru/advanced' },
  { id: 'read', href: 'reading/', n: 12, c: '#00796b', ru: 'Чтение', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'ru/reading' },
  { id: 'phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Разговорник', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'ru/phrases' },
  { id: 'exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Экзамен', en: 'Mock exam', d: 'Timed practice exam in the style of ТРКИ, A1 to C1', group: 'practice', practice: 'exam', dir: 'ru/exam' },
  { id: 'cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Слова в контексте', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'ru/vocabulary/decks/ru-cloze.json' },
  { id: 'writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Письмо', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'ru/writing' },
  { id: 'pron', href: 'pron/', n: 17, c: '#00838f', ru: 'Местоимения и связки', en: 'Pronouns and clauses', d: 'свой or его, себя, который, -то / -нибудь, ни- / не-, ли / чтобы', group: 'syntax', src: 'ru/pron' },
  { id: 'time', href: 'time/', n: 19, c: '#3f6fb5', ru: 'Время', en: 'Time expressions', d: 'в понедельник, в мае, на неделе, утром, пятого мая, через, за, на: which case', group: 'nouns', src: 'ru/time' },
  { id: 'chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Сложные задания', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'ru/challenge/data.js' },
  { id: 'gov', href: 'gov/', n: 11, c: '#9a7b00', ru: 'Управление', en: 'Government', d: 'Cases after verbs and formal prepositions (B2–C2)', group: 'adv', src: 'ru/gov' },
  { id: 'sent', href: 'sentences/', n: 9, c: '#3949ab', ru: 'Предложения', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences' },
  { id: 'tables', href: 'tables/', n: 10, c: '#5d7a00', ru: 'Таблицы', en: 'Tables', d: 'Fill in conjugation and declension tables', group: 'practice', practice: 'tables' },
  { id: 'voc', href: 'vocabulary/', n: 6, c: '#00897b', ru: 'Карточки', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true }
];
// The harder tasks: topics from window.CHALLENGE, counted from the "= topic | level" lines
function challengeLine(line, file) {
  const W = {}; new Function('window', fs.readFileSync(file, 'utf8'))(W);
  const C = W.CHALLENGE, cnt = {};
  C.data.split('\n').filter(l => l.startsWith('= ')).forEach(l => { const t = l.slice(2).split('|')[0].trim(); cnt[t] = (cnt[t] || 0) + 1; });
  line.topics = Object.keys(C.topics).map(k => ({ k, name: C.topics[k], lv: C.levels[k], count: cnt[k] || 0 }));
  line.total = Object.values(cnt).reduce((a, b) => a + b, 0); line.unit = 'tasks';
}
const out = [];
for (const L of LINES) {
  const line = Object.assign({}, L);
  delete line.src; delete line.challenge;
  if (L.challenge) challengeLine(line, L.challenge);
  else if (L.src) {
    const window = {}; new Function('window', fs.readFileSync('shared/lines.js', 'utf8'))(window);
    new Function('window', 'buildLine', fs.readFileSync(`${L.src}/data.js`, 'utf8'))(window, window.buildLine);
    const E = window.EXERCISE, cnt = {};
    E.items.forEach(q => { cnt[q.t] = (cnt[q.t] || 0) + 1; });
    line.topics = Object.keys(E.topics).map(k => topicEntry(E, k, cnt));
    line.total = E.items.length;
  } else if (L.id === 'vom') {
    const h = fs.readFileSync('ru/verbs-of-motion/index.html', 'utf8');
    const top = eval('(' + h.match(/const TOP=(\{[^\n]*?\});/)[1] + ')');
    const tlv = eval('(' + h.match(/const TLV=(\{[^\n]*?\});/)[1] + ')');
    const rows = h.match(/const DATA=`([\s\S]*?)`;/)[1].split('\n').filter(Boolean), cnt = {};
    rows.forEach(r => { const t = r.split('|')[0]; cnt[t] = (cnt[t] || 0) + 1; });
    line.topics = Object.keys(tlv).map(k => ({ k, name: top[k], lv: tlv[k], count: cnt[k] || 0 }));
    line.total = rows.length;
  } else if (L.practice === 'cloze') {
    const J = JSON.parse(fs.readFileSync(L.dir, 'utf8'));
    line.modes = [{ k: 'cloze', name: 'Words in context' }]; line.total = J.length; line.unit = 'sentences'; line.levels = {};
    J.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.practice === 'writing') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/tasks.js`, 'utf8'))(W);
    line.modes = [{ k: 'writing', name: 'Writing' }]; line.total = W.WRITING.length; line.unit = 'tasks'; line.levels = {};
    W.WRITING.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'exam') {
    line.modes = [{ k: 'exam', name: 'Mock exam' }]; line.levels = { A1: 1, A2: 1, B1: 1, B2: 1, C1: 1 }; line.total = 5; line.unit = 'levels';
  } else if (L.practice === 'phrases') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = [{ k: 'phrases', name: 'Phrases' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.PHRASES.length; line.unit = 'situations';
    line.levels = {}; W.PHRASES.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'reading') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/texts.js`, 'utf8'))(W); if (fs.existsSync(`${L.dir}/series.js`)) new Function('window', fs.readFileSync(`${L.dir}/series.js`, 'utf8'))(W);
    line.modes = [{ k: 'reading', name: 'Reading' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.TEXTS.length; line.unit = 'texts';
    line.levels = {}; W.TEXTS.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'sentences') {
    const window = {}; new Function('window', fs.readFileSync('ru/sentences/data.js', 'utf8'))(window);
    const D = window.SENTENCES;
    line.modes = [{ k: 'tr', name: 'Перевод · Translate' }, { k: 'order', name: 'Порядок слов · Word order' }, { k: 'dict', name: 'Диктант · Dictation' }, { k: 'err', name: 'Найди ошибку · Find the mistake' }];
    line.total = D.S.length + D.M.length; line.unit = 'sentences';
    line.levels = {}; [...D.S, ...D.M].forEach(x => { line.levels[x[0]] = (line.levels[x[0]] || 0) + 1; });
  } else if (L.practice === 'tables') {
    const window = {}; new Function('window', fs.readFileSync('ru/tables/data.js', 'utf8'))(window);
    const D = window.TABLES;
    line.modes = [{ k: 'pres', name: 'Спряжение · Present and future' }, { k: 'past', name: 'Прошедшее время · Past tense' }, { k: 'noun', name: 'Склонение · Nouns' }, { k: 'pron', name: 'Местоимения · Pronouns' }];
    line.total = D.V.length + D.N.length + 1; line.unit = 'verbs, nouns and pronouns';
    line.levels = {}; [...D.V, ...D.N].forEach(x => { line.levels[x[0]] = (line.levels[x[0]] || 0) + 1; });
  } else if (L.vocab) {
    const lv = {};
    ['ru/vocabulary/decks/ru-core.tsv', 'ru/vocabulary/decks/ru-levels.tsv', 'ru/vocabulary/decks/ru-notion.tsv'].forEach(f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l && !l.startsWith('#')).forEach(l => { const c = l.split('\t')[13]; lv[c] = (lv[c] || 0) + 1; }));
    line.levels = lv;
    line.total = Object.values(lv).reduce((a, b) => a + b, 0);
  }
  out.push(line);
}
typed(out); fs.writeFileSync('shared/catalog.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(out, null, 1) + ';\n');
const g = out.filter(x => x.topics);
console.log('lines', out.length, 'grammar topics', g.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', g.reduce((a, x) => a + x.total, 0));

// ---------- German: shared/catalog-de.js ----------
const DE = [
  { id: 'de-basics', href: 'basics/', n: 24, c: '#2e7d5b', ru: 'Grundlagen', en: 'The basics', d: 'Articles, possessives, nicht or kein, word order, plurals, separable verbs, imperative', group: 'basics', src: 'de/basics' },
  { id: 'de-verbs', href: 'verbs/', n: 1, c: '#0a68b0', ru: 'Verben & Zeiten', en: 'Verbs and tenses', d: 'Present, modals, Perfekt, participles, Präteritum', group: 'verbs', src: 'de/verbs' },
  { id: 'de-cases', href: 'cases/', n: 2, c: '#1f8a3b', ru: 'Fälle & Artikel', en: 'Cases and articles', d: 'Nominative, accusative, dative, genitive', group: 'nouns', src: 'de/cases' },
  { id: 'de-prep', href: 'prep/', n: 3, c: '#8d5b2d', ru: 'Präpositionen', en: 'Prepositions', d: 'Which case after which preposition', group: 'nouns', src: 'de/prep' },
  { id: 'de-adj', href: 'adj/', n: 4, c: '#c2185b', ru: 'Adjektivendungen', en: 'Adjective endings', d: 'Weak, mixed and strong declension', group: 'adj', src: 'de/adj' },
  { id: 'de-conn', href: 'conn/', n: 5, c: '#c25e00', ru: 'Satzbau & Konnektoren', en: 'Word order and connectors', d: 'weil, denn, deshalb: where the verb goes', group: 'syntax', src: 'de/conn' },
  { id: 'de-konj', href: 'konj/', n: 6, c: '#7a2a8c', ru: 'Konjunktiv II & Passiv', en: 'Subjunctive and passive', d: 'würde, hätte, wäre; wird gebaut, wurde gebaut', group: 'adv', src: 'de/konj' },
  { id: 'de-adv', href: 'adv/', n: 7, c: '#9a7b00', ru: 'Fortgeschritten', en: 'Advanced grammar', d: 'Konjunktiv I, verbs with prepositions, participles (B2–C2)', group: 'adv', src: 'de/adv' },
  { id: 'de-rel', href: 'rel/', n: 17, c: '#00838f', ru: 'Relativsätze & Pronomen', en: 'Clauses and pronouns', d: 'der/dem/dessen, mich or mir, darauf, zu + infinitive, ob', group: 'syntax', src: 'de/rel' },
  { id: 'de-time', href: 'time/', n: 19, c: '#3f6fb5', ru: 'Zeitangaben', en: 'Time expressions', d: 'am Montag, letzte Woche, eines Tages, seit, vor, während: which case', group: 'nouns', src: 'de/time' },
  { id: 'de-pverb', href: 'pverb/', n: 21, c: '#2e7d32', ru: 'Verben mit Präpositionen', en: 'Verbs with prepositions', d: 'denken an, nachdenken über, stoßen auf: which preposition, which case, which meaning', group: 'verbs', src: 'de/pverb' },
  { id: 'de-trenn', href: 'trenn/', n: 22, c: '#00695c', ru: 'Trennbar oder untrennbar', en: 'Separable or inseparable', d: 'angerufen or verstanden; durchschauen: ich schaue es durch or ich durchschaue dich', group: 'verbs', src: 'de/trenn' },
  { id: 'de-indef', href: 'indef/', n: 23, c: '#6a4c93', ru: 'einige, welche, einer', en: 'Some, any and one', d: 'welche or einige, einer and eins, ein paar, mehrere, irgendein, etwas', group: 'nouns', src: 'de/indef' },
  { id: 'de-pro', href: 'pro/', n: 20, c: '#5e35b1', ru: 'Feinheiten', en: 'Fine points', d: 'C1–C2: Funktionsverbgefüge, Ersatzinfinitiv, Modalpartikeln, Nominalstil and more', group: 'adv', src: 'de/pro' },
  { id: 'de-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Schwierigere Aufgaben', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'de/challenge/data.js' },
  { id: 'de-sent', href: 'sentences/', n: 8, c: '#3949ab', ru: 'Sätze', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'de/sentences' },
  { id: 'de-tables', href: 'tables/', n: 9, c: '#5d7a00', ru: 'Tabellen', en: 'Tables', d: 'Fill in conjugation and declension tables', group: 'practice', practice: 'tables', dir: 'de/tables' },
  { id: 'de-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Lesen', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'de/reading' },
  { id: 'de-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Redemittel', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'de/phrases' },
  { id: 'de-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Prüfung', en: 'Mock exam', d: 'Timed practice exam in the style of the Goethe-Zertifikat, A1 to C1', group: 'practice', practice: 'exam', dir: 'de/exam' },
  { id: 'de-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Wörter im Kontext', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'de/vocabulary/decks/de-cloze.json' },
  { id: 'de-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Schreiben', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'de/writing' },
  { id: 'de-genus', href: 'genus/', n: 11, c: '#1f8a3b', ru: 'der · die · das', en: 'Noun genders', d: 'A fast drill for the article of 575 common nouns', group: 'practice', practice: 'genus', dir: 'de/genus' },
  { id: 'de-voc', href: 'vocabulary/', n: 10, c: '#00897b', ru: 'Karteikarten', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['de/vocabulary/decks/de-core.tsv', 'de/vocabulary/decks/de-notion.tsv'] }
];
const LINESJS = fs.readFileSync('shared/lines.js', 'utf8');
const de = [];
for (const L of DE) {
  const line = Object.assign({}, L); delete line.src; delete line.dir; delete line.decks; delete line.challenge;
  if (L.challenge) challengeLine(line, L.challenge);
  else if (L.src) {
    const W = {}; new Function('window', LINESJS)(W);
    new Function('window', 'buildLine', fs.readFileSync(`${L.src}/data.js`, 'utf8'))(W, W.buildLine);
    const E = W.EXERCISE, cnt = {};
    E.items.forEach(q => { cnt[q.t] = (cnt[q.t] || 0) + 1; });
    line.topics = Object.keys(E.topics).map(k => topicEntry(E, k, cnt));
    line.total = E.items.length;
  } else if (L.practice === 'genus') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = [{ k: 'genus', name: 'der · die · das' }]; line.levels = {}; line.total = 0; line.unit = 'nouns';
    Object.values(W.GENUS).forEach(g => Object.entries(g).forEach(([l, t]) => { const n = t.trim().split('\n').length; line.levels[l] = (line.levels[l] || 0) + n; line.total += n; }));
  } else if (L.practice === 'cloze') {
    const J = JSON.parse(fs.readFileSync(L.dir, 'utf8'));
    line.modes = [{ k: 'cloze', name: 'Words in context' }]; line.total = J.length; line.unit = 'sentences'; line.levels = {};
    J.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.practice === 'writing') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/tasks.js`, 'utf8'))(W);
    line.modes = [{ k: 'writing', name: 'Writing' }]; line.total = W.WRITING.length; line.unit = 'tasks'; line.levels = {};
    W.WRITING.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'exam') {
    line.modes = [{ k: 'exam', name: 'Mock exam' }]; line.levels = { A1: 1, A2: 1, B1: 1, B2: 1, C1: 1 }; line.total = 5; line.unit = 'levels';
  } else if (L.practice === 'phrases') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = [{ k: 'phrases', name: 'Phrases' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.PHRASES.length; line.unit = 'situations';
    line.levels = {}; W.PHRASES.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'reading') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/texts.js`, 'utf8'))(W); if (fs.existsSync(`${L.dir}/series.js`)) new Function('window', fs.readFileSync(`${L.dir}/series.js`, 'utf8'))(W);
    line.modes = [{ k: 'reading', name: 'Reading' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.TEXTS.length; line.unit = 'texts';
    line.levels = {}; W.TEXTS.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'sentences') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    const D = W.SENTENCES;
    line.modes = [{ k: 'tr', name: 'Übersetzen · Translate' }, { k: 'order', name: 'Satzbau · Word order' }, { k: 'dict', name: 'Diktat · Dictation' }, { k: 'err', name: 'Fehler finden · Find the mistake' }];
    line.total = D.S.length + D.M.length; line.unit = 'sentences';
    line.levels = {}; [...D.S, ...D.M].forEach(x => { line.levels[x[0]] = (line.levels[x[0]] || 0) + 1; });
  } else if (L.practice === 'tables') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    const D = W.TABLES;
    line.modes = Object.keys(D.TOP).filter(k => k !== 'smart').map(k => ({ k, name: D.TOP[k] }));
    line.total = D.T.length; line.unit = 'tables';
    line.levels = {}; D.T.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.vocab) {
    const lv = {};
    L.decks.forEach(f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l && !l.startsWith('#')).forEach(l => { const c = l.split('\t')[13]; lv[c] = (lv[c] || 0) + 1; }));
    line.levels = lv; line.total = Object.values(lv).reduce((a, b) => a + b, 0);
  }
  de.push(line);
}
typed(de); fs.writeFileSync('shared/catalog-de.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(de, null, 1) + ';\n');
const dg = de.filter(x => x.topics);
console.log('German lines', de.length, 'grammar topics', dg.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', dg.reduce((a, x) => a + x.total, 0));

// ---------- Turkish: shared/catalog-tr.js ----------
const TR = [
  { id: 'tr-verbs', href: 'verbs/', n: 1, c: '#0a68b0', ru: 'Fiiller & Zamanlar', en: 'Verbs and tenses', d: 'Present -iyor, past -di, future -ecek, aorist, -miş', group: 'verbs', src: 'tr/verbs' },
  { id: 'tr-cases', href: 'cases/', n: 2, c: '#1f8a3b', ru: 'Hâller', en: 'Cases', d: 'In, to, from; the definite object; whose', group: 'nouns', src: 'tr/cases' },
  { id: 'tr-poss', href: 'poss/', n: 3, c: '#c2185b', ru: 'İyelik', en: 'Possession', d: 'My, your, his; Ali’nin arabası, Türk kahvesi', group: 'nouns', src: 'tr/poss' },
  { id: 'tr-be', href: 'be/', n: 4, c: '#00897b', ru: 'Ek-fiil', en: 'To be, questions and not', d: 'öğretmenim, hasta mısın?, değil, yok', group: 'basics', src: 'tr/be' },
  { id: 'tr-post', href: 'post/', n: 5, c: '#8d5b2d', ru: 'Edatlar', en: 'Postpositions', d: 'ile, için, gibi, sonra, altında, yanında', group: 'nouns', src: 'tr/post' },
  { id: 'tr-modal', href: 'modal/', n: 6, c: '#c25e00', ru: 'Kipler', en: 'Can, must, let’s, if only', d: '-abil, -ama, -malı, -alım, -sa', group: 'verbs', src: 'tr/modal' },
  { id: 'tr-clause', href: 'clause/', n: 7, c: '#7a2a8c', ru: 'Yan cümleler', en: 'Linking clauses', d: 'When, while, the man who, that he came (B1–B2)', group: 'adv', src: 'tr/clause' },
  { id: 'tr-sent', href: 'cumleler/', n: 8, c: '#3949ab', ru: 'Cümleler', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'tr/cumleler' },
  { id: 'tr-tables', href: 'tablolar/', n: 9, c: '#5d7a00', ru: 'Tablolar', en: 'Tables', d: 'Fill in verb tenses, case endings and possessives', group: 'practice', practice: 'tables', dir: 'tr/tablolar' },
  { id: 'tr-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Okuma', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'tr/reading' },
  { id: 'tr-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Konuşma kalıpları', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'tr/phrases' },
  { id: 'tr-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Deneme sınavı', en: 'Mock exam', d: 'Timed practice exam in the style of the TYS, A1 to C1', group: 'practice', practice: 'exam', dir: 'tr/exam' },
  { id: 'tr-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Bağlamda kelimeler', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'tr/vocabulary/decks/tr-cloze.json' },
  { id: 'tr-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Yazma', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'tr/writing' },
  { id: 'tr-uyum', href: 'uyum/', n: 11, c: '#1f8a3b', ru: 'Ek uyumu', en: 'Vowel harmony', d: 'A fast drill: pick the ending that fits the word', group: 'practice', practice: 'harmony', dir: 'tr/uyum' },
  { id: 'tr-voc', href: 'vocabulary/', n: 10, c: '#00897b', ru: 'Kelime kartları', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['tr/vocabulary/decks/tr-core.tsv'] }
];
function catalogFor(LIST) {
const trc = [];
for (const L of LIST) {
  const line = Object.assign({}, L); delete line.src; delete line.dir; delete line.decks; delete line.challenge; delete line.modeNames;
  if (L.challenge) challengeLine(line, L.challenge);
  else if (L.src) {
    const W = {}; new Function('window', LINESJS)(W);
    new Function('window', 'buildLine', fs.readFileSync(`${L.src}/data.js`, 'utf8'))(W, W.buildLine);
    const E = W.EXERCISE, cnt = {};
    E.items.forEach(q => { cnt[q.t] = (cnt[q.t] || 0) + 1; });
    line.topics = Object.keys(E.topics).map(k => topicEntry(E, k, cnt));
    line.total = E.items.length;
  } else if (L.practice === 'genus') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = [{ k: 'genus', name: L.modeName || 'Gender' }]; line.levels = {}; line.total = 0; line.unit = 'nouns'; delete line.modeName;
    Object.values(W.GENUS).forEach(g => Object.entries(g).forEach(([l, t]) => { const n = t.trim().split('\n').length; line.levels[l] = (line.levels[l] || 0) + n; line.total += n; }));
  } else if (L.practice === 'harmony') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = Object.entries(W.UYUM.kinds).map(([k, v]) => ({ k, name: v[0] })); line.levels = {}; line.total = W.UYUM.items.length; line.unit = 'drills';
    W.UYUM.items.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.practice === 'cloze') {
    const J = JSON.parse(fs.readFileSync(L.dir, 'utf8'));
    line.modes = [{ k: 'cloze', name: 'Words in context' }]; line.total = J.length; line.unit = 'sentences'; line.levels = {};
    J.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.practice === 'writing') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/tasks.js`, 'utf8'))(W);
    line.modes = [{ k: 'writing', name: 'Writing' }]; line.total = W.WRITING.length; line.unit = 'tasks'; line.levels = {};
    W.WRITING.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'exam') {
    line.modes = [{ k: 'exam', name: 'Mock exam' }]; line.levels = { A1: 1, A2: 1, B1: 1, B2: 1, C1: 1 }; line.total = 5; line.unit = 'levels';
  } else if (L.practice === 'phrases') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    line.modes = [{ k: 'phrases', name: 'Phrases' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.PHRASES.length; line.unit = 'situations';
    line.levels = {}; W.PHRASES.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'reading') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/texts.js`, 'utf8'))(W); if (fs.existsSync(`${L.dir}/series.js`)) new Function('window', fs.readFileSync(`${L.dir}/series.js`, 'utf8'))(W);
    line.modes = [{ k: 'reading', name: 'Reading' }, { k: 'speaking', name: 'Speaking' }]; line.total = W.TEXTS.length; line.unit = 'texts';
    line.levels = {}; W.TEXTS.forEach(t => { line.levels[t.lv] = (line.levels[t.lv] || 0) + 1; });
  } else if (L.practice === 'sentences') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    const D = W.SENTENCES;
    const MN = L.modeNames || ['Çeviri · Translate', 'Kelime sırası · Word order', 'Dikte · Dictation', 'Hatayı bul · Find the mistake'];
    line.modes = ['tr', 'order', 'dict', 'err'].map((k, i) => ({ k, name: MN[i] }));
    line.total = D.S.length + D.M.length; line.unit = 'sentences';
    line.levels = {}; [...D.S, ...D.M].forEach(x => { line.levels[x[0]] = (line.levels[x[0]] || 0) + 1; });
  } else if (L.practice === 'tables') {
    const W = {}; new Function('window', fs.readFileSync(`${L.dir}/data.js`, 'utf8'))(W);
    const D = W.TABLES;
    line.modes = Object.keys(D.TOP).filter(k => k !== 'smart').map(k => ({ k, name: D.TOP[k] }));
    line.total = D.T.length; line.unit = 'tables';
    line.levels = {}; D.T.forEach(x => { line.levels[x.lv] = (line.levels[x.lv] || 0) + 1; });
  } else if (L.vocab) {
    const lv = {};
    L.decks.forEach(f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l && !l.startsWith('#')).forEach(l => { const c = l.split('\t')[13]; lv[c] = (lv[c] || 0) + 1; }));
    line.levels = lv; line.total = Object.values(lv).reduce((a, b) => a + b, 0);
  }
  trc.push(line);
}
return trc;
}
const trc = catalogFor(TR);
typed(trc); fs.writeFileSync('shared/catalog-tr.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(trc, null, 1) + ';\n');
const tg = trc.filter(x => x.topics);
console.log('Turkish lines', trc.length, 'grammar topics', tg.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', tg.reduce((a, x) => a + x.total, 0));

// ---------- Vietnamese: shared/catalog-vi.js ----------
const VI = [
  { id: 'vi-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Bài khó hơn', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'vi/challenge/data.js' },
  { id: 'vi-thanh', href: 'thanhdieu/', n: 1, c: '#6a1b9a', ru: 'Thanh điệu', en: 'Tones', d: 'Pick the spelling with the right tone, in a real sentence', group: 'basics', src: 'vi/thanhdieu' },
  { id: 'vi-hoi', href: 'cauhoi/', n: 2, c: '#00897b', ru: 'Câu hỏi & phủ định', en: 'Questions and negation', d: 'có … không, chưa, không phải, gì, ai, đâu, mấy', group: 'basics', src: 'vi/cauhoi' },
  { id: 'vi-loai', href: 'loaitu/', n: 3, c: '#1f8a3b', ru: 'Loại từ', en: 'Classifiers', d: 'cái, con, chiếc, quyển, quả, tờ, người', group: 'nouns', src: 'vi/loaitu' },
  { id: 'vi-xung', href: 'xungho/', n: 4, c: '#c2185b', ru: 'Xưng hô', en: 'Pronouns and address', d: 'anh, chị, em, cô, chú, bác, ông, bà, chúng tôi or chúng ta', group: 'nouns', src: 'vi/xungho' },
  { id: 'vi-luong', href: 'soluong/', n: 5, c: '#8d5b2d', ru: 'Số lượng & chỉ định', en: 'Plural, quantity, this and that', d: 'những, các, mỗi, mọi, này, kia, đó, mấy, bao nhiêu', group: 'nouns', src: 'vi/soluong' },
  { id: 'vi-thoi', href: 'thoigian/', n: 6, c: '#0a68b0', ru: 'Thời & thể', en: 'Time markers', d: 'đã, đang, sẽ, vừa, sắp, rồi, chưa, từng', group: 'verbs', src: 'vi/thoigian' },
  { id: 'vi-dong', href: 'dongtu/', n: 7, c: '#c25e00', ru: 'Động từ', en: 'Can, must, direction, result', d: 'phải, nên, có thể, được; ra, vào, lên, về; xong, thấy, hết', group: 'verbs', src: 'vi/dongtu' },
  { id: 'vi-sosanh', href: 'sosanh/', n: 8, c: '#5d7a00', ru: 'So sánh & mức độ', en: 'Comparison and degree', d: 'hơn, bằng, nhất, như; rất, lắm, quá, hơi, khá', group: 'basics', src: 'vi/sosanh' },
  { id: 'vi-noi', href: 'noicau/', n: 9, c: '#7a2a8c', ru: 'Nối câu', en: 'Connectors, bị or được, particles', d: 'vì … nên, nếu … thì, tuy … nhưng, để; bị / được; nhé, nhỉ, ạ', group: 'syntax', src: 'vi/noicau' },
  { id: 'vi-sent', href: 'cau/', n: 10, c: '#3949ab', ru: 'Câu', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'vi/cau', modeNames: ['Dịch · Translate', 'Trật tự từ · Word order', 'Chính tả · Dictation', 'Tìm lỗi · Find the mistake'] },
  { id: 'vi-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Đọc', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'vi/reading' },
  { id: 'vi-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Mẫu câu giao tiếp', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'vi/phrases' },
  { id: 'vi-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Thi thử', en: 'Mock exam', d: 'Timed practice exam in the style of the Vietnamese proficiency test (Bậc 1–5)', group: 'practice', practice: 'exam', dir: 'vi/exam' },
  { id: 'vi-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Từ trong ngữ cảnh', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'vi/vocabulary/decks/vi-cloze.json' },
  { id: 'vi-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Viết', en: 'Writing', d: 'Messages, emails and short essays with a model answer', group: 'practice', practice: 'writing', dir: 'vi/writing' },
  { id: 'vi-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'Thẻ từ vựng', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['vi/vocabulary/decks/vi-core.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const vic = catalogFor(VI);
typed(vic); fs.writeFileSync('shared/catalog-vi.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(vic, null, 1) + ';\n');
const vg = vic.filter(x => x.topics);
console.log('Vietnamese lines', vic.length, 'grammar topics', vg.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', vg.reduce((a, x) => a + x.total, 0));

// ---------- Italian: shared/catalog-it.js ----------
const IT = [
  { id: 'it-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Esercizi più difficili', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'it/challenge/data.js' },
  { id: 'it-art', href: 'articoli/', n: 1, c: '#1f8a3b', ru: 'Articoli e nomi', en: 'Articles and nouns', d: 'il, lo, l’, la, i, gli, le; un, uno, una; gender and plural', group: 'nouns', src: 'it/articoli' },
  { id: 'it-prep', href: 'preposizioni/', n: 2, c: '#8d5b2d', ru: 'Preposizioni', en: 'Prepositions', d: 'a, in, da, di, su; del, al, nel, sul, dal', group: 'nouns', src: 'it/preposizioni' },
  { id: 'it-agg', href: 'aggettivi/', n: 3, c: '#c2185b', ru: 'Aggettivi e possessivi', en: 'Adjectives and possessives', d: 'Agreement, bello and buono, mio padre or il mio libro, più … di / che', group: 'nouns', src: 'it/aggettivi' },
  { id: 'it-pres', href: 'presente/', n: 4, c: '#0a68b0', ru: 'Presente', en: 'Present tense', d: '-are, -ere, -ire, -isc-, irregular and reflexive verbs', group: 'verbs', src: 'it/presente' },
  { id: 'it-pass', href: 'passato/', n: 5, c: '#c25e00', ru: 'Passato prossimo', en: 'Perfect tense', d: 'avere or essere, irregular participles, agreement', group: 'verbs', src: 'it/passato' },
  { id: 'it-imp', href: 'imperfetto/', n: 6, c: '#5d7a00', ru: 'Imperfetto o passato prossimo', en: 'Imperfect or perfect', d: 'Habits and backgrounds or single events; trapassato', group: 'verbs', src: 'it/imperfetto' },
  { id: 'it-fut', href: 'futuro/', n: 7, c: '#00838f', ru: 'Futuro e condizionale', en: 'Future and conditional', d: 'andrò, sarò; vorrei, dovresti; avrei voluto', group: 'verbs', src: 'it/futuro' },
  { id: 'it-pron', href: 'pronomi/', n: 8, c: '#7a2a8c', ru: 'Pronomi', en: 'Pronouns', d: 'lo or gli, ci and ne, glielo, dimmelo', group: 'syntax', src: 'it/pronomi' },
  { id: 'it-cong', href: 'congiuntivo/', n: 9, c: '#9a7b00', ru: 'Congiuntivo', en: 'Subjunctive', d: 'penso che sia, benché, se avessi, pensavo che fosse', group: 'adv', src: 'it/congiuntivo' },
  { id: 'it-altro', href: 'altro/', n: 19, c: '#00695c', ru: 'Altra grammatica', en: 'More grammar', d: 'Question words, negatives, stare + gerund, the imperative, relatives, si, the passive, reported speech, passato remoto', group: 'syntax', src: 'it/altro' },
  { id: 'it-sent', href: 'frasi/', n: 10, c: '#3949ab', ru: 'Frasi', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'it/frasi', modeNames: ['Traduzione · Translate', 'Ordine delle parole · Word order', 'Dettato · Dictation', 'Trova l’errore · Find the mistake'] },
  { id: 'it-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Lettura', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'it/reading' },
  { id: 'it-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Frasario', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'it/phrases' },
  { id: 'it-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Esame', en: 'Mock exam', d: 'Timed practice exam in the style of the CELI exams, A1 to C1', group: 'practice', practice: 'exam', dir: 'it/exam' },
  { id: 'it-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Parole nel contesto', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'it/vocabulary/decks/it-cloze.json' },
  { id: 'it-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Scrittura', en: 'Writing', d: 'Messages, emails and short essays with a model answer', group: 'practice', practice: 'writing', dir: 'it/writing' },
  { id: 'it-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'Schede', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['it/vocabulary/decks/it-core.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const itc = catalogFor(IT);
typed(itc); fs.writeFileSync('shared/catalog-it.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(itc, null, 1) + ';\n');
const ig = itc.filter(x => x.topics);
console.log('Italian lines', itc.length, 'grammar topics', ig.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', ig.reduce((a, x) => a + x.total, 0));

// ---------- French: shared/catalog-fr.js ----------
const FR = [
  { id: 'fr-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Exercices plus difficiles', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'fr/challenge/data.js' },
  { id: 'fr-verbs', href: 'verbs/', n: 1, c: '#2f5fc4', ru: 'Verbes et temps', en: 'Verbs and tenses', d: 'Present, modals, passé composé, participles, imparfait, future', group: 'verbs', src: 'fr/verbs' },
  { id: 'fr-art', href: 'articles/', n: 2, c: '#1f8a3b', ru: 'Articles et déterminants', en: 'Articles and determiners', d: 'le or un, du pain, pas de, au, du, ce / cet / cette', group: 'nouns', src: 'fr/articles' },
  { id: 'fr-prep', href: 'prep/', n: 3, c: '#1f8a3b', ru: 'Prépositions', en: 'Prepositions', d: 'à Paris, en France, au Japon; chez, dans; penser à, parler de', group: 'nouns', src: 'fr/prep' },
  { id: 'fr-time', href: 'time/', n: 19, c: '#1f8a3b', ru: 'Expressions de temps', en: 'Time expressions', d: 'depuis, il y a, pendant, en, dans; le lundi, en mai; an or année', group: 'nouns', src: 'fr/time' },
  { id: 'fr-adj', href: 'adj/', n: 4, c: '#c2185b', ru: 'Adjectifs', en: 'Adjectives', d: 'Agreement, beau / bel / belle, position, meilleur or mieux, possessives', group: 'adj', src: 'fr/adj' },
  { id: 'fr-conn', href: 'conn/', n: 5, c: '#c25e00', ru: 'Négation, questions et connecteurs', en: 'Negation, questions and connectors', d: 'ne … jamais, est-ce que, parce que, pourtant, bien que', group: 'syntax', src: 'fr/conn' },
  { id: 'fr-pron', href: 'pron/', n: 8, c: '#c25e00', ru: 'Pronoms et relatives', en: 'Pronouns and relative clauses', d: 'le or lui, y and en, je le lui donne, qui / que / dont / où', group: 'syntax', src: 'fr/pron' },
  { id: 'fr-subj', href: 'subj/', n: 6, c: '#7a2a8c', ru: 'Subjonctif, conditionnel et passif', en: 'Subjunctive, conditional and passive', d: 'il faut que tu viennes; si j’avais, je ferais; a été construit', group: 'adv', src: 'fr/subj' },
  { id: 'fr-adv', href: 'adv/', n: 7, c: '#7a2a8c', ru: 'Avancé', en: 'Advanced grammar', d: 'Gérondif, reported speech, futur antérieur, passé simple (B2–C1)', group: 'adv', src: 'fr/adv' },
  { id: 'fr-plus', href: 'plus/', n: 20, c: '#2f5fc4', ru: 'Plus de grammaire', en: 'More grammar', d: 'avoir or être, je viens de, c’est or il est, the imperative, tout, the past conditional, c’est … qui', group: 'verbs', src: 'fr/plus' },
  { id: 'fr-sent', href: 'sentences/', n: 9, c: '#37474f', ru: 'Phrases', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'fr/sentences', modeNames: ['Traduction · Translate', 'Ordre des mots · Word order', 'Dictée · Dictation', 'Trouver l’erreur · Find the mistake'] },
  { id: 'fr-tables', href: 'tableaux/', n: 10, c: '#37474f', ru: 'Tableaux', en: 'Tables', d: 'Fill in conjugation tables, articles and pronouns', group: 'practice', practice: 'tables', dir: 'fr/tableaux' },
  { id: 'fr-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Lecture', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'fr/reading' },
  { id: 'fr-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Situations', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'fr/phrases' },
  { id: 'fr-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Examen', en: 'Mock exam', d: 'Timed practice exam in the style of the DELF and DALF, A1 to C1', group: 'practice', practice: 'exam', dir: 'fr/exam' },
  { id: 'fr-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Mots en contexte', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'fr/vocabulary/decks/fr-cloze.json' },
  { id: 'fr-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Écriture', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'fr/writing' },
  { id: 'fr-genus', href: 'genre/', n: 17, c: '#1f8a3b', ru: 'le · la', en: 'Noun genders', d: 'A fast drill for the gender of common nouns', group: 'practice', practice: 'genus', dir: 'fr/genre', modeName: 'le · la' },
  { id: 'fr-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'Cartes', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['fr/vocabulary/decks/fr-core.tsv', 'fr/vocabulary/decks/fr-notion.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const frc = catalogFor(FR);
typed(frc); fs.writeFileSync('shared/catalog-fr.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(frc, null, 1) + ';\n');
const fg = frc.filter(x => x.topics);
console.log('French lines', frc.length, 'grammar topics', fg.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', fg.reduce((a, x) => a + x.total, 0));

// ---------- Spanish: shared/catalog-es.js ----------
const ES = [
  { id: 'es-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Ejercicios más difíciles', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'es/challenge/data.js' },
  { id: 'es-verbs', href: 'verbs/', n: 1, c: '#2f5fc4', ru: 'Verbos y tiempos', en: 'Verbs and tenses', d: 'Present, stem changes, irregular verbs, perfecto, future, imperative', group: 'verbs', src: 'es/verbs' },
  { id: 'es-ser', href: 'ser/', n: 2, c: '#2f5fc4', ru: 'Ser, estar y hay', en: 'Ser, estar and hay', d: 'es médico, está cansado, hay un banco; estar + gerund', group: 'verbs', src: 'es/ser' },
  { id: 'es-past', href: 'past/', n: 3, c: '#2f5fc4', ru: 'El pasado', en: 'Past tenses', d: 'Indefinido, imperfecto, perfecto, pluscuamperfecto', group: 'verbs', src: 'es/past' },
  { id: 'es-art', href: 'articles/', n: 4, c: '#1f8a3b', ru: 'Artículos y sustantivos', en: 'Articles and nouns', d: 'el or un, el problema, el agua, al and del, plurals, este / ese / aquel, lo', group: 'nouns', src: 'es/articles' },
  { id: 'es-prep', href: 'prep/', n: 5, c: '#1f8a3b', ru: 'Preposiciones', en: 'Prepositions', d: 'en, a, de; the personal a; por or para; pensar en, soñar con; conmigo', group: 'nouns', src: 'es/prep' },
  { id: 'es-time', href: 'time/', n: 6, c: '#1f8a3b', ru: 'Expresiones de tiempo', en: 'Time expressions', d: 'hace, desde, desde hace, llevar + gerund; el lunes, en mayo; dentro de', group: 'nouns', src: 'es/time' },
  { id: 'es-adj', href: 'adj/', n: 7, c: '#c2185b', ru: 'Adjetivos', en: 'Adjectives', d: 'Agreement, buen / gran / primer, comparison, -ísimo, mi / mío / el mío', group: 'adj', src: 'es/adj' },
  { id: 'es-pron', href: 'pron/', n: 8, c: '#c25e00', ru: 'Pronombres', en: 'Pronouns', d: 'lo or le, me gusta, se lo, dímelo, que / quien / donde / cuyo', group: 'syntax', src: 'es/pron' },
  { id: 'es-conn', href: 'conn/', n: 9, c: '#c25e00', ru: 'Negación, preguntas y conectores', en: 'Negation, questions and connectors', d: 'no … nada, tampoco, qué or cuál, pero or sino, porque or como, aunque', group: 'syntax', src: 'es/conn' },
  { id: 'es-subj', href: 'subj/', n: 10, c: '#7a2a8c', ru: 'Subjuntivo', en: 'Subjunctive', d: 'quiero que vengas, ojalá, no creo que sea, cuando llegues, busco un piso que tenga', group: 'adv', src: 'es/subj' },
  { id: 'es-cond', href: 'cond/', n: 11, c: '#7a2a8c', ru: 'Condicional y si', en: 'Conditional and si-clauses', d: 'me gustaría, si tuviera …, si hubiera sabido …, quería que vinieras', group: 'adv', src: 'es/cond' },
  { id: 'es-adv', href: 'adv/', n: 12, c: '#7a2a8c', ru: 'Avanzado', en: 'Advanced grammar', d: 'se pasiva, reported speech, acabar de, estará en casa, ponerse / volverse (B2–C1)', group: 'adv', src: 'es/adv' },
  { id: 'es-sent', href: 'sentences/', n: 13, c: '#37474f', ru: 'Frases', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'es/sentences', modeNames: ['Traducción · Translate', 'Orden de las palabras · Word order', 'Dictado · Dictation', 'Encuentra el error · Find the mistake'] },
  { id: 'es-tables', href: 'tables/', n: 20, c: '#37474f', ru: 'Tablas', en: 'Tables', d: 'Fill in conjugation tables, articles and pronouns', group: 'practice', practice: 'tables', dir: 'es/tables' },
  { id: 'es-read', href: 'reading/', n: 21, c: '#00796b', ru: 'Lectura', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'es/reading' },
  { id: 'es-phrases', href: 'phrases/', n: 22, c: '#5c6bc0', ru: 'Situaciones', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'es/phrases' },
  { id: 'es-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Examen', en: 'Mock exam', d: 'Timed practice exam in the style of the DELE, A1 to C1', group: 'practice', practice: 'exam', dir: 'es/exam' },
  { id: 'es-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Palabras en contexto', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'es/vocabulary/decks/es-cloze.json' },
  { id: 'es-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Escritura', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'es/writing' },
  { id: 'es-genus', href: 'genre/', n: 17, c: '#1f8a3b', ru: 'el · la', en: 'Noun genders', d: 'A fast drill for the gender of common nouns', group: 'practice', practice: 'genus', dir: 'es/genre', modeName: 'el · la' },
  { id: 'es-voc', href: 'vocabulary/', n: 19, c: '#00897b', ru: 'Tarjetas', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['es/vocabulary/decks/es-core.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const esc = catalogFor(ES);
typed(esc); fs.writeFileSync('shared/catalog-es.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(esc, null, 1) + ';\n');
const sg = esc.filter(x => x.topics);
console.log('Spanish lines', esc.length, 'grammar topics', sg.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', sg.reduce((a, x) => a + x.total, 0));

// ---------- Ukrainian: shared/catalog-uk.js ----------
const FI = [
  { id: 'fi-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Vaativampia tehtäviä', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'fi/challenge/data.js' },
  { id: 'fi-verbs', href: 'verbs/', n: 1, c: '#2f5fc4', ru: 'Verbit', en: 'Verbs and tenses', d: 'The six verb types, the negative, past, perfect, imperative', group: 'verbs', src: 'fi/verbs' },
  { id: 'fi-grad', href: 'grad/', n: 5, c: '#c25e00', ru: 'Astevaihtelu', en: 'Consonant gradation', d: 'kauppa → kaupassa, ottaa → otan, tavata → tapaan', group: 'verbs', src: 'fi/grad' },
  { id: 'fi-cases', href: 'cases/', n: 2, c: '#1f8a3b', ru: 'Sijamuodot', en: 'Cases', d: 'Genitive, partitive, essive, translative, pronouns', group: 'nouns', src: 'fi/cases' },
  { id: 'fi-local', href: 'local/', n: 3, c: '#00796b', ru: 'Paikallissijat', en: 'Place cases', d: 'talossa, talosta, taloon; pöydällä; minulla on; pidän kahvista', group: 'nouns', src: 'fi/local' },
  { id: 'fi-obj', href: 'obj/', n: 4, c: '#8d5b2d', ru: 'Objekti', en: 'The object', d: 'ostin auton or luen kirjaa, en ostanut autoa, osta leipä', group: 'nouns', src: 'fi/obj' },
  { id: 'fi-plural', href: 'plural/', n: 6, c: '#5d7a00', ru: 'Monikko', en: 'Plural', d: 'talot, taloissa, taloja, talojen', group: 'nouns', src: 'fi/plural' },
  { id: 'fi-num', href: 'num/', n: 7, c: '#5e35b1', ru: 'Numerot', en: 'Numbers and time', d: 'kaksi kahvia, kahdessa päivässä, puoli kolme, viides toukokuuta', group: 'nouns', src: 'fi/num' },
  { id: 'fi-adj', href: 'adj/', n: 8, c: '#c2185b', ru: 'Adjektiivit', en: 'Adjectives', d: 'isossa talossa, kahvi on kuumaa, isompi, isoin, paras', group: 'adj', src: 'fi/adj' },
  { id: 'fi-syntax', href: 'syntax/', n: 9, c: '#7a2a8c', ru: 'Lauseoppi', en: 'Sentences', d: 'Puhutko?, että, kun, jos; joka, jonka, jossa; kirjani; minun täytyy', group: 'syntax', src: 'fi/syntax' },
  { id: 'fi-adv', href: 'adv/', n: 17, c: '#9a7b00', ru: 'Vaativammat muodot', en: 'Advanced verb forms', d: 'Conditional, passive, MA-infinitive, participles, -matta', group: 'adv', src: 'fi/adv' },
  { id: 'fi-sent', href: 'sentences/', n: 10, c: '#37474f', ru: 'Lauseet', en: 'Sentence practice', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'fi/sentences', modeNames: ['Käännös · Translate', 'Sanajärjestys · Word order', 'Sanelu · Dictation', 'Etsi virhe · Find the mistake'] },
  { id: 'fi-tables', href: 'tables/', n: 20, c: '#37474f', ru: 'Taulukot', en: 'Tables', d: 'Fill in conjugation and declension tables', group: 'practice', practice: 'tables', dir: 'fi/tables' },
  { id: 'fi-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Lukeminen', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'fi/reading' },
  { id: 'fi-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Fraasit', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'fi/phrases' },
  { id: 'fi-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Koe', en: 'Mock exam', d: 'Timed practice exam in the style of YKI, by CEFR level', group: 'practice', practice: 'exam', dir: 'fi/exam' },
  { id: 'fi-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Sanat yhteydessä', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'fi/vocabulary/decks/fi-cloze.json' },
  { id: 'fi-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Kirjoittaminen', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'fi/writing' },
  { id: 'fi-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'Kortit', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['fi/vocabulary/decks/fi-core.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const fic = catalogFor(FI);
typed(fic); fs.writeFileSync('shared/catalog-fi.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(fic, null, 1) + ';\n');

// Hebrew: lines written by hand in he/<line>/data.js (pages: tools/build_he.py), course in he/curriculum.js
const AR = [
  { id: 'ar-basics', href: 'basics/', n: 1, c: '#1f8a3b', ru: 'الأساسيات', en: 'The basics', d: 'هٰذَا and هٰذِهِ, the article and the adjective, agreement, nationalities, question words', group: 'nouns', src: 'ar/basics' },
  { id: 'ar-pron', href: 'pron/', n: 2, c: '#00838f', ru: 'الضمائر', en: 'Pronouns and possession', d: 'أَنَا, كِتَابِي, عِنْدِي, يَعْرِفُنِي, كُلّ and بَعْض', group: 'nouns', src: 'ar/pron' },
  { id: 'ar-past', href: 'past/', n: 3, c: '#c25e00', ru: 'الماضي', en: 'Past tense', d: 'كَتَبْتُ, كَتَبُوا; كَانَ; the verb and its subject; قَدْ', group: 'verbs', src: 'ar/past' },
  { id: 'ar-pres', href: 'pres/', n: 4, c: '#2f5fc4', ru: 'المضارع', en: 'Present tense', d: 'أَكْتُبُ, يَكْتُبُونَ; أُرِيدُ; يَـ or يُـ; the stem vowel', group: 'verbs', src: 'ar/pres' },
  { id: 'ar-neg', href: 'neg/', n: 5, c: '#7a2a8c', ru: 'النفي والمستقبل', en: 'Negation and future', d: 'لَا, لَمْ, لَنْ, لَيْسَ; سَـ and سَوْفَ; غَيْر and عَدَم', group: 'verbs', src: 'ar/neg' },
  { id: 'ar-prep', href: 'prep/', n: 6, c: '#00796b', ru: 'حروف الجر والإضافة', en: 'Prepositions and iḍāfa', d: 'فِي, عَلَى, إِلَى; لِي, عَلَيْهِ; كِتَابُ الطَّالِبِ; verbs with prepositions', group: 'nouns', src: 'ar/prep' },
  { id: 'ar-num', href: 'num/', n: 7, c: '#8d5b2d', ru: 'الأعداد', en: 'Numbers', d: 'the dual, ثَلَاثَةُ كُتُبٍ, عِشْرُونَ طَالِبًا, ordinals, the time', group: 'nouns', src: 'ar/num' },
  { id: 'ar-plur', href: 'plur/', n: 8, c: '#c2185b', ru: 'الجمع والمثنى', en: 'Plural and dual', d: 'ـُونَ and ـَات, broken plurals, the dual, collective nouns', group: 'nouns', src: 'ar/plur' },
  { id: 'ar-mood', href: 'mood/', n: 9, c: '#5e35b1', ru: 'المنصوب والمجزوم', en: 'Moods and the imperative', d: 'أَنْ يَكْتُبَ, لَمْ يَكْتُبْ, لَا تَكْتُبْ, اُكْتُبْ', group: 'verbs', src: 'ar/mood' },
  { id: 'ar-case', href: 'case/', n: 10, c: '#37474f', ru: 'الإعراب', en: 'Case endings', d: 'three cases, كَانَ and إِنَّ, the five nouns, nouns without tanwin', group: 'syntax', src: 'ar/case' },
  { id: 'ar-forms', href: 'forms/', n: 11, c: '#ad1457', ru: 'أوزان الفعل', en: 'Verb forms', d: 'forms II–X, verbal nouns, participles, the passive', group: 'adv', src: 'ar/forms' },
  { id: 'ar-weak', href: 'weak/', n: 12, c: '#6d4c41', ru: 'الأفعال المعتلة', en: 'Weak verbs', d: 'قَالَ, مَشَى, وَصَلَ, رَدَّ, سَأَلَ', group: 'adv', src: 'ar/weak' },
  { id: 'ar-syn', href: 'syn/', n: 13, c: '#455a64', ru: 'تركيب الجملة', en: 'Sentences', d: 'الَّذِي, إِذَا and لَوْ, linking words, أَكْبَرُ, إِلَّا, the ḥāl', group: 'syntax', src: 'ar/syn' },
  { id: 'ar-sent', href: 'sentences/', n: 20, c: '#37474f', ru: 'جمل كاملة', en: 'Sentence practice', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'ar/sentences', modeNames: ['ترجمة · Translate', 'ترتيب الكلمات · Word order', 'إملاء · Dictation', 'أين الخطأ؟ · Find the mistake'] },
  { id: 'ar-tables', href: 'tables/', n: 21, c: '#37474f', ru: 'جداول', en: 'Tables', d: 'Past and present tables, verb forms, pronoun endings', group: 'practice', practice: 'tables', dir: 'ar/tables' },
  { id: 'ar-read', href: 'reading/', n: 22, c: '#00796b', ru: 'القراءة', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'ar/reading' },
  { id: 'ar-phrases', href: 'phrases/', n: 23, c: '#5c6bc0', ru: 'كتاب العبارات', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'ar/phrases' },
  { id: 'ar-exam', href: 'exam/', n: 24, c: '#37474f', ru: 'امتحان', en: 'Mock exam', d: 'Timed practice exam by CEFR level', group: 'practice', practice: 'exam', dir: 'ar/exam' },
  { id: 'ar-writing', href: 'writing/', n: 25, c: '#8d6e63', ru: 'الكتابة', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'ar/writing' },
  { id: 'ar-voc', href: 'vocabulary/', n: 26, c: '#00897b', ru: 'البطاقات', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['ar/vocabulary/decks/ar-core.tsv'] }
];
const arc = catalogFor(AR);
typed(arc); fs.writeFileSync('shared/catalog-ar.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(arc, null, 1) + ';\n');

const HE = [
  { id: 'he-basics', href: 'basics/', n: 1, c: '#1f8a3b', ru: 'היסודות', en: 'The basics', d: 'זה and זאת, gender, the article ה, את, יש and אין', group: 'nouns', src: 'he/basics' },
  { id: 'he-pres', href: 'pres/', n: 2, c: '#2f5fc4', ru: 'הווה', en: 'Present tense', d: 'כותב, כותבת, כותבים, כותבות in every pattern', group: 'verbs', src: 'he/pres' },
  { id: 'he-past', href: 'past/', n: 3, c: '#c25e00', ru: 'עבר', en: 'Past tense', d: 'כתבתי, כתב, כתבה; היה; the other patterns', group: 'verbs', src: 'he/past' },
  { id: 'he-fut', href: 'fut/', n: 4, c: '#5e35b1', ru: 'עתיד ושם הפועל', en: 'Future and infinitive', d: 'אכתוב, יכתוב, נכתוב; ללמוד, לדבר', group: 'verbs', src: 'he/fut' },
  { id: 'he-prep', href: 'prep/', n: 5, c: '#00796b', ru: 'מילות יחס', en: 'Prepositions with endings', d: 'שלי, לי, בי, איתי, אותי, עליי, ממני', group: 'nouns', src: 'he/prep' },
  { id: 'he-smix', href: 'smix/', n: 6, c: '#8d5b2d', ru: 'מספרים וסמיכות', en: 'Numbers and construct', d: 'שלושה ילדים, שלוש ילדות; עוגת שוקולד, בית הספר', group: 'nouns', src: 'he/smix' },
  { id: 'he-syntax', href: 'syntax/', n: 7, c: '#7a2a8c', ru: 'משפטים', en: 'Sentences', d: 'צריך, רוצה, יכול; question words; ש, כי, אם; לא, אין, אל; יותר', group: 'syntax', src: 'he/syntax' },
  { id: 'he-binyan', href: 'binyan/', n: 8, c: '#c2185b', ru: 'בניינים', en: 'Verb patterns', d: 'learn or teach, see or show, dressed, the passive (B1)', group: 'adv', src: 'he/binyan' },
  { id: 'he-sent', href: 'sentences/', n: 10, c: '#37474f', ru: 'משפטים שלמים', en: 'Sentence practice', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'he/sentences', modeNames: ['תרגום · Translate', 'סדר מילים · Word order', 'הכתבה · Dictation', 'מצא את הטעות · Find the mistake'] },
  { id: 'he-tables', href: 'tables/', n: 20, c: '#37474f', ru: 'טבלאות', en: 'Tables', d: 'Present, past and future tables; prepositions with endings', group: 'practice', practice: 'tables', dir: 'he/tables' },
  { id: 'he-read', href: 'reading/', n: 12, c: '#00796b', ru: 'קריאה', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'he/reading' },
  { id: 'he-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'שיחון', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'he/phrases' },
  { id: 'he-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'מבחן', en: 'Mock exam', d: 'Timed practice exam by CEFR level', group: 'practice', practice: 'exam', dir: 'he/exam' },
  { id: 'he-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'כתיבה', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'he/writing' },
  { id: 'he-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'כרטיסיות', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['he/vocabulary/decks/he-core.tsv'] }
];
const hec = catalogFor(HE);
typed(hec); fs.writeFileSync('shared/catalog-he.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(hec, null, 1) + ';\n');
const fig = fic.filter(x => x.topics);
console.log('Finnish lines', fic.length, 'grammar topics', fig.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', fig.reduce((a, x) => a + x.total, 0));
const UK = [
  { id: 'uk-chal', href: 'challenge/', n: 18, c: '#b23a48', ru: 'Складніші завдання', en: 'Harder tasks', d: 'Several rules in one sentence, rewriting, finding the mistake', group: 'mixed', challenge: 'uk/challenge/data.js' },
  { id: 'uk-verbs', href: 'verbs/', n: 1, c: '#2f5fc4', ru: 'Дієслова', en: 'Verbs and tenses', d: 'Present (I and II conjugation), past, future, -ся, imperative', group: 'verbs', src: 'uk/verbs' },
  { id: 'uk-aspect', href: 'aspect/', n: 2, c: '#0a68b0', ru: 'Вид дієслова', en: 'Aspect', d: 'читав or прочитав, буду читати or прочитаю, сідайте or сядьте', group: 'verbs', src: 'uk/aspect' },
  { id: 'uk-motion', href: 'motion/', n: 3, c: '#c25e00', ru: 'Дієслова руху', en: 'Verbs of motion', d: 'іти or ходити, їхати or їздити, прийти, вийти, перейти', group: 'verbs', src: 'uk/motion' },
  { id: 'uk-cases', href: 'cases/', n: 4, c: '#1f8a3b', ru: 'Відмінки', en: 'Cases', d: 'All seven cases, singular and plural, with the vocative', group: 'nouns', src: 'uk/cases' },
  { id: 'uk-prep', href: 'prep/', n: 5, c: '#8d5b2d', ru: 'Прийменники', en: 'Prepositions', d: 'в / на + where or where to, з, від, до, про, через; в or у', group: 'nouns', src: 'uk/prep' },
  { id: 'uk-numbers', href: 'numbers/', n: 6, c: '#5d7a00', ru: 'Числівники', en: 'Numbers', d: 'два брати, п’ять років, дві / двоє, о п’ятій, дати', group: 'nouns', src: 'uk/numbers' },
  { id: 'uk-time', href: 'time/', n: 19, c: '#1f8a3b', ru: 'Вирази часу', en: 'Time expressions', d: 'у понеділок, взимку, тому, через, за, з … до', group: 'nouns', src: 'uk/time' },
  { id: 'uk-adj', href: 'adj/', n: 7, c: '#c2185b', ru: 'Прикметники', en: 'Adjectives', d: 'Agreement, cases, кращий / найкращий, свій, мамин', group: 'adj', src: 'uk/adj' },
  { id: 'uk-pron', href: 'pron/', n: 8, c: '#7a2a8c', ru: 'Займенники', en: 'Pronouns and clauses', d: 'у нього, який, ніхто не, хтось / будь-хто, щоб, чи, якби', group: 'syntax', src: 'uk/pron' },
  { id: 'uk-adv', href: 'adv/', n: 9, c: '#9a7b00', ru: 'Складніша граматика', en: 'Advanced grammar', d: 'Conditional, дієприслівники, -но / -то, verbs and cases, reported speech', group: 'adv', src: 'uk/adv' },
  { id: 'uk-sent', href: 'sentences/', n: 10, c: '#37474f', ru: 'Речення', en: 'Sentences', d: 'Translate, word order, dictation, find the mistake', group: 'practice', practice: 'sentences', dir: 'uk/sentences', modeNames: ['Переклад · Translate', 'Порядок слів · Word order', 'Диктант · Dictation', 'Знайди помилку · Find the mistake'] },
  { id: 'uk-tables', href: 'tables/', n: 20, c: '#37474f', ru: 'Таблиці', en: 'Tables', d: 'Fill in conjugation and declension tables', group: 'practice', practice: 'tables', dir: 'uk/tables' },
  { id: 'uk-read', href: 'reading/', n: 12, c: '#00796b', ru: 'Читання', en: 'Reading', d: 'Graded texts with questions, your own texts, speaking', group: 'practice', practice: 'reading', dir: 'uk/reading' },
  { id: 'uk-phrases', href: 'phrases/', n: 13, c: '#5c6bc0', ru: 'Розмовник', en: 'Phrasebook', d: 'Everyday situations: key phrases, a dialogue to role-play, a drill', group: 'practice', practice: 'phrases', dir: 'uk/phrases' },
  { id: 'uk-exam', href: 'exam/', n: 14, c: '#37474f', ru: 'Іспит', en: 'Mock exam', d: 'Timed practice exam by CEFR level, A1 to C1', group: 'practice', practice: 'exam', dir: 'uk/exam' },
  { id: 'uk-cloze', href: 'cloze/', n: 15, c: '#b04a8a', ru: 'Слова в контексті', en: 'Words in context', d: 'Choose the word that fits the sentence', group: 'practice', practice: 'cloze', dir: 'uk/vocabulary/decks/uk-cloze.json' },
  { id: 'uk-writing', href: 'writing/', n: 16, c: '#8d6e63', ru: 'Письмо', en: 'Writing', d: 'Messages, emails and essays with a model answer', group: 'practice', practice: 'writing', dir: 'uk/writing' },
  { id: 'uk-voc', href: 'vocabulary/', n: 11, c: '#00897b', ru: 'Картки', en: 'Flashcards', d: 'Anki-style flashcards with spaced repetition', group: 'vocab', vocab: true, decks: ['uk/vocabulary/decks/uk-core.tsv', 'uk/vocabulary/decks/uk-notion.tsv'] }
].filter(L => fs.existsSync(L.challenge || (L.src ? L.src + '/data.js' : null) || L.dir || (L.decks || [])[0] || '') || L.practice === 'exam');
const ukc = catalogFor(UK);
typed(ukc); fs.writeFileSync('shared/catalog-uk.js', '/* Generated by tools/build_catalog.js. Do not edit by hand. */\nwindow.CATALOG = ' + JSON.stringify(ukc, null, 1) + ';\n');
const ug = ukc.filter(x => x.topics);
console.log('Ukrainian lines', ukc.length, 'grammar topics', ug.reduce((a, x) => a + x.topics.length, 0), 'grammar sentences', ug.reduce((a, x) => a + x.total, 0));
