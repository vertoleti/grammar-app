/* Which language a page practises. German and Turkish pages set window.GR_LANG = 'de' or 'tr' before loading this file.
   Everything language-specific in the shared engine reads from window.GR_L. */
window.GR_L = (function () {
  const code = window.GR_LANG || 'ru';
  const C = {
    ru: {
      name: 'Русский', en: 'Russian', tts: 'ru-RU', root: '../',
      levelKey: 'gr-level', levelsKey: 'gr-levels', placedKey: 'gr-placed', vocPrefix: 'voc-',
      smart: 'Recommended', all: 'All topics', miss: 'My mistakes',
      how: 'How you’re doing', listen: 'Listen', settings: 'Settings',
      mix: 'Daily mix', place: 'Placement test',
      typeHint: 'Type the form in Cyrillic', typeNote: 'You can type е instead of ё.',
      norm: s => String(s).toLowerCase().replace(/ё/g, 'е')
    },
    de: {
      name: 'Deutsch', en: 'German', tts: 'de-DE', root: '../../',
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
    }
  };
  // Shared per-language facts: storage prefixes, folders, deck files and the few interface words in the target language.
  const X = {
    ru: { P: 'gr-', vp: 'voc-', dir: '', decks: ['vocabulary/decks/ru-core.tsv', 'vocabulary/decks/ru-levels.tsv'], forms: 'vocabulary/decks/ru-forms.json', cloze: 'vocabulary/decks/ru-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Russian text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Вы', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Russian…', word: 'Word, e.g. мост', word2: 'Word, e.g. библиотека', ex: 'дом&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    de: { P: 'de-', vp: 'de-voc-', dir: 'de/', decks: ['de/vocabulary/decks/de-core.tsv'], forms: 'de/vocabulary/decks/de-forms.json', cloze: 'de/vocabulary/decks/de-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a German text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Sie', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in German…', word: 'Word, e.g. die Brücke', word2: 'Word, e.g. die Stadtbibliothek', ex: 'das Haus&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } },
    tr: { P: 'tr-', vp: 'tr-voc-', dir: 'tr/', decks: ['tr/vocabulary/decks/tr-core.tsv'], forms: 'tr/vocabulary/decks/tr-forms.json', cloze: 'tr/vocabulary/decks/tr-cloze.json',
      t: { mine: 'My texts', lib: 'Texts', allTexts: 'All texts', questions: 'Questions', paste: 'Paste a Turkish text…', hear: 'Write what you hear…', write: 'Write what you hear…', writeLong: 'Write here…', writing: 'Writing', allTasks: 'All tasks', me: 'Siz', situations: 'Situations', allSit: 'All situations', translateTo: 'Write it in Turkish…', word: 'Word, e.g. köprü', word2: 'Word, e.g. kütüphane', ex: 'ev&#9;house', examTitle: 'Mock exam', passed: 'Passed', failed: 'Not passed yet' } }
  };
  Object.keys(C).forEach(k => Object.assign(C[k], X[k], { code: k, id: x => k === 'ru' ? x : k + '-' + x, low: k === 'tr' ? (s => String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()) : (s => String(s).toLowerCase()) }));
  window.GR_LANGS = C;
  return Object.assign({ code }, C[code] || C.ru);
})();
