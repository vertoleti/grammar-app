/* Which language a page practises. German and Turkish pages set window.GR_LANG = 'de' or 'tr' before loading this file.
   Everything language-specific in the shared engine reads from window.GR_L. */
window.GR_L = (function () {
  const code = window.GR_LANG || 'ru';
  const C = {
    ru: {
      name: 'Русский', en: 'Russian', tts: 'ru-RU', root: '../',
      levelKey: 'gr-level', levelsKey: 'gr-levels', placedKey: 'gr-placed', vocPrefix: 'voc-',
      smart: 'Рекомендуем · Recommended', all: 'Все темы · All topics', miss: 'Мои ошибки · My mistakes',
      how: 'How you’re doing · Ваш уровень', listen: 'Listen · Слушать', settings: 'Settings · Настройки',
      mix: 'Ежедневно · Daily mix', place: 'Тест на уровень · Placement test',
      typeHint: 'Type the form in Cyrillic', typeNote: 'You can type е instead of ё.',
      norm: s => String(s).toLowerCase().replace(/ё/g, 'е')
    },
    de: {
      name: 'Deutsch', en: 'German', tts: 'de-DE', root: '../../',
      levelKey: 'de-level', levelsKey: 'de-levels', placedKey: 'de-placed', vocPrefix: 'de-voc-',
      smart: 'Empfohlen · Recommended', all: 'Alle Themen · All topics', miss: 'Meine Fehler · My mistakes',
      how: 'How you’re doing · Dein Stand', listen: 'Listen · Anhören', settings: 'Settings · Einstellungen',
      mix: 'Täglicher Mix · Daily mix', place: 'Einstufungstest · Placement test',
      typeHint: 'Type the answer', typeNote: 'You can type ss for ß, and ae, oe, ue for ä, ö, ü.',
      norm: s => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    },
    tr: {
      name: 'Türkçe', en: 'Turkish', tts: 'tr-TR', root: '../../',
      levelKey: 'tr-level', levelsKey: 'tr-levels', placedKey: 'tr-placed', vocPrefix: 'tr-voc-',
      smart: 'Önerilen · Recommended', all: 'Tüm konular · All topics', miss: 'Hatalarım · My mistakes',
      how: 'How you’re doing · Durumun', listen: 'Listen · Dinle', settings: 'Settings · Ayarlar',
      mix: 'Günlük karışık · Daily mix', place: 'Seviye testi · Placement test',
      typeHint: 'Type the answer', typeNote: 'You can type c, s, g for ç, ş, ğ. For ı, ö, ü hold i, o, u on the iPhone keyboard.',
      // Capital I from an English keyboard (or autocapitalisation) is read as i; ı, ö, ü stay distinct because they are the grammar.
      norm: s => String(s).replace(/[İI]/g, 'i').toLowerCase().replace(/[’‘`´]/g, "'").replace(/ç/g, 'c').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
    }
  };
  // Shared per-language facts: storage prefixes, folders, deck files and the few interface words in the target language.
  const X = {
    ru: { P: 'gr-', vp: 'voc-', dir: '', decks: ['vocabulary/decks/ru-core.tsv', 'vocabulary/decks/ru-levels.tsv'], forms: 'vocabulary/decks/ru-forms.json', cloze: 'vocabulary/decks/ru-cloze.json',
      t: { mine: 'Мои тексты · My texts', lib: 'Тексты · Texts', allTexts: 'Все тексты · All texts', questions: 'Вопросы · Questions', paste: 'Вставьте текст на русском…', hear: 'Напишите, что слышите…', write: 'Пишите…', writeLong: 'Пишите здесь…', writing: 'Письмо', allTasks: 'Все задания · All tasks', me: 'Вы', situations: 'Ситуации · Situations', allSit: 'Все ситуации · All situations', translateTo: 'Напишите по-русски…', word: 'Слово, e.g. мост', word2: 'Слово, e.g. библиотека', ex: 'дом&#9;house', examTitle: 'Пробный экзамен · Mock exam', passed: 'Сдано', failed: 'Пока не сдано' } },
    de: { P: 'de-', vp: 'de-voc-', dir: 'de/', decks: ['de/vocabulary/decks/de-core.tsv'], forms: 'de/vocabulary/decks/de-forms.json', cloze: 'de/vocabulary/decks/de-cloze.json',
      t: { mine: 'Meine Texte · My texts', lib: 'Texte · Texts', allTexts: 'Alle Texte · All texts', questions: 'Fragen · Questions', paste: 'Text auf Deutsch einfügen…', hear: 'Schreib, was du hörst…', write: 'Schreib, was du hörst…', writeLong: 'Schreib hier…', writing: 'Schreiben', allTasks: 'Alle Aufgaben · All tasks', me: 'Sie', situations: 'Situationen · Situations', allSit: 'Alle Situationen · All situations', translateTo: 'Auf Deutsch schreiben…', word: 'Wort, e.g. die Brücke', word2: 'Wort, e.g. die Stadtbibliothek', ex: 'das Haus&#9;house', examTitle: 'Prüfungstraining · Mock exam', passed: 'Bestanden', failed: 'Noch nicht bestanden' } },
    tr: { P: 'tr-', vp: 'tr-voc-', dir: 'tr/', decks: ['tr/vocabulary/decks/tr-core.tsv'], forms: 'tr/vocabulary/decks/tr-forms.json', cloze: 'tr/vocabulary/decks/tr-cloze.json',
      t: { mine: 'Metinlerim · My texts', lib: 'Metinler · Texts', allTexts: 'Tüm metinler · All texts', questions: 'Sorular · Questions', paste: 'Türkçe bir metin yapıştırın…', hear: 'Duyduğunu yaz…', write: 'Duyduğunu yaz…', writeLong: 'Buraya yaz…', writing: 'Yazma', allTasks: 'Tüm görevler · All tasks', me: 'Siz', situations: 'Durumlar · Situations', allSit: 'Tüm durumlar · All situations', translateTo: 'Türkçe yaz…', word: 'Kelime, e.g. köprü', word2: 'Kelime, e.g. kütüphane', ex: 'ev&#9;house', examTitle: 'Deneme sınavı · Mock exam', passed: 'Geçtiniz', failed: 'Henüz geçmediniz' } }
  };
  Object.keys(C).forEach(k => Object.assign(C[k], X[k], { code: k, id: x => k === 'ru' ? x : k + '-' + x, low: k === 'tr' ? (s => String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()) : (s => String(s).toLowerCase()) }));
  window.GR_LANGS = C;
  return Object.assign({ code }, C[code] || C.ru);
})();
