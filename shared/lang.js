/* Which language a page practises. Hebrew and Arabic (he, ar: written right to left, GR_L.rtl), German, Turkish, Vietnamese, Italian, French, Spanish, Ukrainian and Finnish pages set window.GR_LANG = 'de', 'tr', 'vi', 'it', 'fr', 'es', 'fi' or 'uk' before loading this file.
   Everything language-specific in the shared engine reads from window.GR_L. */
/* Arabic text helpers (GR_AR), used by every page:
   bare(s)      the text without vowel marks or tatweel
   fade(s, lv)  the vowel marks a learner at that level sees: all at A1–A2; shadda, tanwin, damma and kasra at B1
                (fatha and sukun are the easiest to guess); only shadda at B2; none from C1 on, as in real texts
   tr(s)        a Latin transliteration of fully vowelled text, for A1 (al-kitāb, ash-shams, madrasa) */
window.GR_AR = (function () {
  const MARKS = /[ً-ٰٟـ]/g;
  const bare = s => String(s == null ? '' : s).normalize('NFC').replace(MARKS, '').replace(/ٱ/g, 'ا');
  const fade = (s, lv) => {
    s = String(s == null ? '' : s);
    const n = { A1: 0, A2: 0, B1: 1, B2: 2 }[lv];
    if (n === 0 || n == null && !lv) return s;
    if (n === 1) return s.replace(/[َْ]/g, '');
    if (n === 2) return s.replace(/[ً-ِْ-ٰٟـ]/g, '').replace(/ٱ/g, 'ا');
    return bare(s);
  };
  const C = { 'ء': 'ʾ', 'أ': 'ʾ', 'إ': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh',
    'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ة': 't' };
  const SUN = 'تثدذرزسشصضطظلن';
  const V = { 'َ': 'a', 'ُ': 'u', 'ِ': 'i' }, TAN = { 'ً': 'an', 'ٌ': 'un', 'ٍ': 'in' };
  function word(w, last) {
    // split into [letter, marks] units
    const u = [];
    for (const ch of w.normalize('NFC')) { if (/[ً-ٰٟ]/.test(ch) && u.length) u[u.length - 1][1] += ch; else if (ch !== 'ـ') u.push([ch, '']); }
    let out = '', i = 0;
    const vow = m => { for (const k in V) if (m.includes(k)) return V[k]; return ''; };
    // the article, alone or after a one-letter prefix (وَ، فَ، بِ، كَ، لِ)
    let pre = '';
    if (u.length > 3 && 'وفبكل'.includes(u[0][0]) && vow(u[0][1]) && (u[1][0] === 'ا' || u[1][0] === 'ٱ') && u[2][0] === 'ل') { pre = C[u[0][0]] + vow(u[0][1]) + '-'; u.splice(0, 1); }
    if (u.length > 2 && (u[0][0] === 'ا' || u[0][0] === 'ٱ') && u[1][0] === 'ل' && !vow(u[1][1])) {
      const nx = u[2][0];
      if (SUN.includes(nx) && u[2][1].includes('ّ')) { out = (pre ? pre : 'a') + C[nx] + '-'; u[2][1] = u[2][1].replace('ّ', ''); }
      else out = (pre ? pre : 'a') + 'l-';
      i = 2;
    } else if (pre) { out = pre.slice(0, -1); i = 0; u.unshift(['ا', '']); i = 1; out = pre.replace(/-$/, ''); }
    else if (u.length > 2 && u[0][0] === 'و' && vow(u[0][1]) === 'a' && 'أإ'.includes(u[1][0])) { out = 'wa-' + (vow(u[1][1]) || 'a'); i = 2; }
    else if (u.length && (u[0][0] === 'ا' || u[0][0] === 'ٱ')) { out = vow(u[0][1]) || 'i'; i = 1; }
    else if (u.length && 'أإ'.includes(u[0][0])) { out = vow(u[0][1]) || (u[0][0] === 'إ' ? 'i' : 'a'); i = 1; if (u[1] && u[1][0] === 'ا' && out === 'a') { out = 'ā'; i = 2; } }
    else if (u.length && u[0][0] === 'آ') { out = 'ā'; i = 1; }
    for (; i < u.length; i++) {
      const [ch, m] = u[i], nx = u[i + 1] || ['', ''], end = i === u.length - 1;
      if (ch === 'ا') { if (!/ā$/.test(out)) out += out.endsWith('an') && end ? '' : 'ā'; continue; }
      if (ch === 'ى') { out = out.replace(/a$/, '') + 'ā'; continue; }
      if (ch === 'آ') { out += 'ʾā'; continue; }
      if (ch === 'و' && !vow(m) && !m.includes('ّ') && /u$/.test(out)) { out = out.replace(/u$/, 'ū'); continue; }
      if (ch === 'ي' && !vow(m) && !m.includes('ّ') && /i$/.test(out)) { out = out.replace(/i$/, 'ī'); continue; }
      if (ch === 'و' && end && /ū$/.test(out)) continue;
      let c = C[ch];
      if (c == null) { out += ch; continue; }
      if (ch === 'ة') { const v = vow(m), t = Object.keys(TAN).find(k => m.includes(k)); out += (last || (!v && !t)) ? (/a$/.test(out) ? '' : 'a') : 't' + (t ? TAN[t] : v); continue; }
      if (m.includes('ّ')) c = c + c;
      out += c;
      const t = Object.keys(TAN).find(k => m.includes(k));
      if (t) { if (!last || t === '\u064B') out += TAN[t]; continue; }
      if (m.includes('ٰ')) { out += 'ā'; continue; }
      const v = vow(m);
      if (v && !(end && last)) out += v;
    }
    return out.replace(/^ʾ/, '').replace(/aā/g, 'ā').replace(/iī/g, 'ī').replace(/uū/g, 'ū');
  }
  const tr = s => String(s == null ? '' : s).normalize('NFC').split(/(\s+|[.,!?،؛؟:«»"()…\-–—]+)/).map((w, k, a) => {
    if (!/[ء-ي]/.test(w)) return w.replace(/،/g, ',').replace(/؟/g, '?').replace(/؛/g, ';');
    let j = k + 1; while (j < a.length && /^\s*$/.test(a[j])) j++;
    const last = j >= a.length || /[.,!?،؛؟:…]/.test(a[j]);
    return word(w, last);
  }).join('').replace(/([aiuāīū]) a(l-|[a-zʿʾḥṣḍṭẓ]{1,2}-)/g, '$1 $2');
  // texts, phrasebook situations and writing tasks are written fully vowelled; these prepare them for the reader's level once
  const texts = list => (list || []).forEach(t => {
    if (t._ar) return; t._ar = 1;
    (t.p || []).forEach(p => { if (!Array.isArray(p)) return; const full = p[0]; p[0] = fade(full, t.lv); if (t.lv === 'A1') p[1] = tr(full) + '  —  ' + p[1]; });
    t.title = fade(t.title, t.lv);
    (t.q || []).forEach(q => { q.q = fade(q.q, t.lv); q.o = (q.o || []).map(o => fade(o, t.lv)); });
  });
  const phrases = list => (list || []).forEach(s => {
    if (s._ar) return; s._ar = 1;
    const one = (x, i, j) => { const full = x[i]; x[i] = fade(full, s.lv); if (s.lv === 'A1' && x[j]) x[j] = x[j] + ' · ' + tr(full); };
    (s.phrases || []).forEach(x => one(x, 0, 1)); (s.dialog || []).forEach(x => one(x, 1, 2));
    (s.drill || []).forEach(x => { if (Array.isArray(x)) x[0] = fade(x[0], s.lv); });
  });
  const tasks = list => (list || []).forEach(w => {
    if (w._ar) return; w._ar = 1;
    w.model = fade(w.model, w.lv); (w.phrases || []).forEach(x => { x[0] = fade(x[0], w.lv); });
  });
  return { bare, fade, tr, texts, phrases, tasks };
})();
window.GR_L = (function () {
  const code = window.GR_LANG || 'ru';
  const C = {
    ru: {
      name: 'Русский', en: 'Russian', tts: 'ru-RU', root: '../../', course: true,
      levelKey: 'gr-level', levelsKey: 'gr-levels', placedKey: 'gr-placed', vocPrefix: 'voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the form in Cyrillic', typeNote: 'You can type е instead of ё.',
      norm: s => String(s).toLowerCase().replace(/ё/g, 'е')
    },
    de: {
      name: 'Deutsch', en: 'German', tts: 'de-DE', root: '../../', course: true,
      levelKey: 'de-level', levelsKey: 'de-levels', placedKey: 'de-placed', vocPrefix: 'de-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'You can type ss for ß, and ae, oe, ue for ä, ö, ü.',
      norm: s => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    },
    tr: {
      name: 'Türkçe', en: 'Turkish', tts: 'tr-TR', root: '../../',
      levelKey: 'tr-level', levelsKey: 'tr-levels', placedKey: 'tr-placed', vocPrefix: 'tr-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'You can type c, s, g for ç, ş, ğ. For ı, ö, ü hold i, o, u on the iPhone keyboard.',
      // Capital I from an English keyboard (or autocapitalisation) is read as i; ı, ö, ü stay distinct because they are the grammar.
      norm: s => String(s).replace(/[İI]/g, 'i').toLowerCase().replace(/[’‘`´]/g, "'").replace(/ç/g, 'c').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
    },
    vi: {
      name: 'Tiếng Việt', en: 'Vietnamese', tts: 'vi-VN', root: '../../',
      levelKey: 'vi-level', levelsKey: 'vi-levels', placedKey: 'vi-placed', vocPrefix: 'vi-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Use the Vietnamese keyboard (Telex): aa → â, dd → đ, ow → ơ, and s, f, r, x, j after a vowel for the tones.',
      // NFC, so accents typed as separate marks still match; tones and đ are kept because they are the word
      norm: s => String(s).normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
    },
    it: {
      name: 'Italiano', en: 'Italian', tts: 'it-IT', root: '../../', course: true,
      levelKey: 'it-level', levelsKey: 'it-levels', placedKey: 'it-placed', vocPrefix: 'it-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Accents count: è, à, ù, ò, ì. Hold the vowel on a phone keyboard. An apostrophe can be typed as \' or ’.',
      norm: s => String(s).normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim()
    },
    es: {
      name: 'Español', en: 'Spanish', tts: 'es-ES', root: '../../', course: true,
      levelKey: 'es-level', levelsKey: 'es-levels', placedKey: 'es-placed', vocPrefix: 'es-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Accents count (á, é, í, ó, ú, ñ): hold the letter on a phone keyboard. ¿ and ¡ can be left out.',
      // NFC, so accents typed as separate marks still match; ¿ and ¡ don’t count; any apostrophe counts
      norm: s => String(s).normalize('NFC').toLowerCase().replace(/[¿¡]/g, '').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim()
    },
    fr: {
      name: 'Français', en: 'French', tts: 'fr-FR', root: '../../', course: true,
      levelKey: 'fr-level', levelsKey: 'fr-levels', placedKey: 'fr-placed', vocPrefix: 'fr-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Accents count: é, è, à, ç, ê, ô. Hold the letter on a phone keyboard. An apostrophe can be typed as \' or ’.',
      // NFC, so accents typed as separate marks still match; any apostrophe counts; œ can be typed as oe
      norm: s => String(s).normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/\s+/g, ' ').trim()
    },
    fi: {
      name: 'Suomi', en: 'Finnish', tts: 'fi-FI', root: '../../',
      levelKey: 'fi-level', levelsKey: 'fi-levels', placedKey: 'fi-placed', vocPrefix: 'fi-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Type ä and ö (hold a or o on a phone keyboard): they count, since vowel harmony is part of the answer.',
      norm: s => String(s).normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim()
    },
    he: {
      name: 'עברית', en: 'Hebrew', tts: 'he-IL', root: '../../', rtl: true, course: true,
      levelKey: 'he-level', levelsKey: 'he-levels', placedKey: 'he-placed', vocPrefix: 'he-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer in Hebrew letters', typeNote: 'No vowel points needed. Use the Hebrew keyboard; a final letter (ך ם ן ף ץ) typed as a normal one counts as right.',
      // vowel points and cantillation are dropped; final letters count as their normal forms
      norm: s => String(s).normalize('NFC').replace(/[\u0591-\u05C7]/g, '').replace(/ך/g, 'כ').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ף/g, 'פ').replace(/ץ/g, 'צ').replace(/[׳’`´]/g, "'").replace(/״/g, '"').replace(/\s+/g, ' ').trim()
    },
    ar: {
      name: 'العربية', en: 'Arabic', tts: 'ar-SA', root: '../../', rtl: true, course: true,
      levelKey: 'ar-level', levelsKey: 'ar-levels', placedKey: 'ar-placed', vocPrefix: 'ar-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer in Arabic letters', typeNote: 'No vowel marks needed. أ, إ and آ count as ا, ى as ي, and a final ه as ة.',
      // vowel marks and tatweel are dropped; hamza seats, alif maqsura and ta marbuta are forgiven
      norm: s => GR_AR.bare(s).replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/،/g, ',').replace(/؟/g, '?').replace(/\s+/g, ' ').trim()
    },
    uk: {
      name: 'Українська', en: 'Ukrainian', tts: 'uk-UA', root: '../../',
      levelKey: 'uk-level', levelsKey: 'uk-levels', placedKey: 'uk-placed', vocPrefix: 'uk-voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the answer', typeNote: 'Use the Ukrainian keyboard: і, ї, є, ґ have their own keys. The apostrophe (м’ясо, п’ять) can be typed as \' or ’.',
      // stress marks are dropped; every apostrophe counts as one
      norm: s => String(s).normalize('NFD').replace(/\u0301/g, '').normalize('NFC').toLowerCase().replace(/[’‘`´ʼ]/g, "'").replace(/\s+/g, ' ').trim()
    }
  };
  // Shared per-language facts: storage prefixes, folders, deck files and the few interface words in the target language.
  const X = {
    ru: { P: 'gr-', vp: 'voc-', dir: 'ru/', decks: ['ru/vocabulary/decks/ru-core.tsv', 'ru/vocabulary/decks/ru-levels.tsv', 'ru/vocabulary/decks/ru-notion.tsv'], forms: 'ru/vocabulary/decks/ru-forms.json', cloze: 'ru/vocabulary/decks/ru-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Russian text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Вы', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Russian…', word: 'Word, e.g. мост', word2: 'Word, e.g. библиотека', ex: 'дом&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    de: { P: 'de-', vp: 'de-voc-', dir: 'de/', decks: ['de/vocabulary/decks/de-core.tsv', 'de/vocabulary/decks/de-notion.tsv'], forms: 'de/vocabulary/decks/de-forms.json', cloze: 'de/vocabulary/decks/de-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a German text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Sie', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in German…', word: 'Word, e.g. die Brücke', word2: 'Word, e.g. die Stadtbibliothek', ex: 'das Haus&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    tr: { P: 'tr-', vp: 'tr-voc-', dir: 'tr/', decks: ['tr/vocabulary/decks/tr-core.tsv'], forms: 'tr/vocabulary/decks/tr-forms.json', cloze: 'tr/vocabulary/decks/tr-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Turkish text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Siz', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Turkish…', word: 'Word, e.g. köprü', word2: 'Word, e.g. kütüphane', ex: 'ev&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    vi: { P: 'vi-', vp: 'vi-voc-', dir: 'vi/', decks: ['vi/vocabulary/decks/vi-core.tsv'], forms: 'vi/vocabulary/decks/vi-forms.json', cloze: 'vi/vocabulary/decks/vi-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Vietnamese text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Bạn', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Vietnamese…', word: 'Word, e.g. cây cầu', word2: 'Word, e.g. thư viện', ex: 'nhà&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    it: { P: 'it-', vp: 'it-voc-', dir: 'it/', decks: ['it/vocabulary/decks/it-core.tsv'], forms: 'it/vocabulary/decks/it-forms.json', cloze: 'it/vocabulary/decks/it-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste an Italian text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Tu', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Italian…', word: 'Word, e.g. il ponte', word2: 'Word, e.g. la biblioteca', ex: 'casa&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    es: { P: 'es-', vp: 'es-voc-', dir: 'es/', decks: ['es/vocabulary/decks/es-core.tsv'], forms: 'es/vocabulary/decks/es-forms.json', cloze: 'es/vocabulary/decks/es-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Spanish text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Tú', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Spanish…', word: 'Word, e.g. el puente', word2: 'Word, e.g. la biblioteca', ex: 'casa&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    fr: { P: 'fr-', vp: 'fr-voc-', dir: 'fr/', decks: ['fr/vocabulary/decks/fr-core.tsv', 'fr/vocabulary/decks/fr-notion.tsv'], forms: 'fr/vocabulary/decks/fr-forms.json', cloze: 'fr/vocabulary/decks/fr-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a French text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Vous', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in French…', word: 'Word, e.g. le pont', word2: 'Word, e.g. la bibliothèque', ex: 'maison&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    fi: { P: 'fi-', vp: 'fi-voc-', dir: 'fi/', decks: ['fi/vocabulary/decks/fi-core.tsv'], forms: 'fi/vocabulary/decks/fi-forms.json', cloze: 'fi/vocabulary/decks/fi-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Finnish text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Sinä', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Finnish…', word: 'Word, e.g. talo', word2: 'Word, e.g. kirjasto', ex: 'talo&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    he: { P: 'he-', vp: 'he-voc-', dir: 'he/', decks: ['he/vocabulary/decks/he-core.tsv'], forms: 'he/vocabulary/decks/he-forms.json', cloze: '',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Hebrew text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'את/ה', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Hebrew…', word: 'Word, e.g. בית', word2: 'Word, e.g. ספרייה', ex: 'בית&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    ar: { P: 'ar-', vp: 'ar-voc-', dir: 'ar/', decks: ['ar/vocabulary/decks/ar-core.tsv'], forms: 'ar/vocabulary/decks/ar-forms.json', cloze: '',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste an Arabic text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'أنت', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Arabic…', word: 'Word, e.g. بيت', word2: 'Word, e.g. مكتبة', ex: 'بيت&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    uk: { P: 'uk-', vp: 'uk-voc-', dir: 'uk/', decks: ['uk/vocabulary/decks/uk-core.tsv', 'uk/vocabulary/decks/uk-notion.tsv'], forms: 'uk/vocabulary/decks/uk-forms.json', cloze: 'uk/vocabulary/decks/uk-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Ukrainian text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Ви', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Ukrainian…', word: 'Word, e.g. міст', word2: 'Word, e.g. бібліотека', ex: 'дім&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } }
  };
  C.en = Object.assign({}, C.de, { name: 'English', en: 'English', tts: 'en-GB', root: '../../', levelKey: 'en-level', levelsKey: 'en-levels', placedKey: 'en-placed', vocPrefix: 'en-voc-', typeNote: 'Use standard English spelling.', norm: s => String(s).normalize('NFC').toLowerCase().trim() });
  X.en = Object.assign({}, X.de, { P: 'en-', vp: 'en-voc-', dir: 'en/', decks: ['en/vocabulary/decks/en-notion.tsv'], forms: 'en/vocabulary/decks/en-forms.json', cloze: '', t: Object.assign({}, X.de.t, { word: 'Word, e.g. aplomb', word2: 'Word, e.g. indemnity', ex: 'aplomb&#9;composure', translateTo: 'Write the English term…' }) });
  Object.keys(C).forEach(k => Object.assign(C[k], X[k], { code: k, id: x => k === 'ru' ? x : k + '-' + x, low: k === 'tr' ? (s => String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()) : k === 'ar' ? (s => GR_AR.bare(s).replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')) : (s => String(s).toLowerCase()) }));
  window.GR_LANGS = C;
  return Object.assign({ code }, C[code] || C.ru);
})();
