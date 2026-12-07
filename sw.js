// Offline support for Venn. Bump VERSION whenever files change.
const VERSION = 'grammar-v84';
const SHELL = [
  'vocabulary/decks/ru-notion.tsv', 'de/vocabulary/decks/de-notion.tsv', 'fr/vocabulary/decks/fr-notion.tsv', 'uk/vocabulary/decks/uk-notion.tsv', 'en/vocabulary/decks/en-notion.tsv', 'en/vocabulary/', 'en/vocabulary/decks/en-forms.json',
  './', 'index.html', 'manifest.webmanifest',
  'verbs-of-motion/', 'verbs-of-motion/index.html',
  'shared/engine.css', 'shared/engine.js', 'shared/progress.js', 'shared/levels.js', 'shared/ui.css', 'shared/ui.js', 'shared/coach.js', 'shared/catalog.js', 'shared/config.js', 'shared/account.js', 'profile/', 'mix/', 'placement/', 'shared/multi.js', 'shared/lookup.js', 'sentences/', 'sentences/data.js', 'sentences/app.js', 'tables/', 'tables/data.js', 'tables/app.js',
  'vocabulary/', 'vocabulary/decks/ru-core.tsv', 'vocabulary/decks/ru-levels.tsv',
  'basics/', 'basics/data.js', 'curriculum.js', 'course/', 'checkpoint/', 'pronunciation/', 'pronunciation/data.js', 'reading/course.js',
  'cases/', 'cases/data.js', 'aspect/', 'aspect/data.js', 'numbers/', 'numbers/data.js', 'advanced/', 'advanced/data.js', 'prep/', 'prep/data.js', 'compare/', 'compare/data.js', 'gov/', 'gov/data.js', 'pron/', 'pron/data.js', 'time/', 'time/data.js', 'challenge/', 'challenge/data.js', 'analysis/', 'shared/challenge.js', 'shared/challenge.css', 'shared/errors.js', 'shared/analysis.js',
  'shared/lang.js', 'shared/theme.css', 'shared/extra.css', 'shared/review.js', 'shared/speech.js', 'shared/voice.js', 'shared/reading.js', 'shared/phrases.js', 'shared/exam.js', 'shared/hub.js', 'shared/me.js', 'shared/flash.js', 'shared/flash.css', 'shared/search.js', 'shared/search-ru.js', 'shared/search-de.js', 'shared/cloze.js', 'shared/writing.js', 'writing/', 'writing/tasks.js', 'de/writing/', 'de/writing/tasks.js', 'cloze/', 'de/cloze/', 'vocabulary/decks/ru-cloze.json', 'de/vocabulary/decks/de-cloze.json', 'shared/hub.css', 'shared/dictionary.js', 'vocabulary/decks/ru-forms.json', 'de/vocabulary/decks/de-forms.json', 'dictionary/', 'de/dictionary/', 'exam/', 'de/exam/', 'phrases/', 'phrases/data.js', 'de/phrases/', 'de/phrases/data.js', 'reading/', 'reading/texts.js', 'reading/series.js', 'de/reading/', 'de/reading/texts.js', 'de/reading/series.js', 'review/', 'de/review/', 'de/genus/', 'de/genus/data.js', 'de/genus/app.js', 'shared/guide.css', 'shared/guide-map.js', 'grammar/', 'de/grammar/', 'shared/lines.js', 'shared/catalog-de.js',
  'de/curriculum.js', 'de/course/', 'de/checkpoint/', 'de/pronunciation/', 'de/pronunciation/data.js', 'de/basics/', 'de/basics/data.js', 'de/reading/course.js', 'shared/curric.js', 'shared/course.js', 'shared/course.css', 'shared/pron.js',
  'shared/lr.js', 'shared/reader.js', 'shared/reader.css', 'reader/', 'de/reader/', 'tr/reader/', 'vi/reader/', 'it/reader/', 'fr/reader/', 'uk/reader/', 'fi/reader/', 'es/reader/', 'he/reader/', 'ar/reader/',
  'de/', 'de/vocabulary/', 'de/vocabulary/decks/de-core.tsv', 'de/mix/', 'de/placement/', 'de/sentences/', 'de/sentences/data.js', 'de/tables/', 'de/tables/data.js',
  'de/verbs/', 'de/verbs/data.js', 'de/cases/', 'de/cases/data.js', 'de/prep/', 'de/prep/data.js', 'de/adj/', 'de/adj/data.js', 'de/conn/', 'de/conn/data.js', 'de/konj/', 'de/konj/data.js', 'de/adv/', 'de/adv/data.js', 'de/rel/', 'de/rel/data.js', 'de/time/', 'de/time/data.js', 'de/pverb/', 'de/pverb/data.js', 'de/trenn/', 'de/trenn/data.js', 'de/indef/', 'de/indef/data.js', 'de/challenge/', 'de/challenge/data.js', 'de/analysis/', 'tr/analysis/',
  'tr/', 'tr/vocabulary/', 'tr/vocabulary/decks/tr-core.tsv', 'tr/mix/', 'tr/placement/', 'tr/cumleler/', 'tr/cumleler/data.js', 'tr/tablolar/', 'tr/tablolar/data.js',
  'tr/verbs/', 'tr/verbs/data.js', 'tr/cases/', 'tr/cases/data.js', 'tr/poss/', 'tr/poss/data.js', 'tr/be/', 'tr/be/data.js', 'tr/post/', 'tr/post/data.js', 'tr/modal/', 'tr/modal/data.js', 'tr/clause/', 'tr/clause/data.js',
  'vi/', 'vi/vocabulary/', 'vi/vocabulary/decks/vi-core.tsv', 'vi/vocabulary/decks/vi-forms.json', 'vi/vocabulary/decks/vi-cloze.json', 'vi/mix/', 'vi/placement/', 'vi/cau/', 'vi/cau/data.js', 'vi/challenge/', 'vi/challenge/data.js', 'vi/analysis/', 'vi/review/', 'vi/reading/', 'vi/reading/texts.js', 'vi/reading/series.js', 'vi/phrases/', 'vi/phrases/data.js', 'vi/writing/', 'vi/writing/tasks.js', 'vi/exam/', 'vi/dictionary/', 'vi/cloze/', 'vi/grammar/', 'shared/catalog-vi.js', 'shared/search-vi.js', 'shared/catalog-it.js', 'shared/search-it.js', 'vi/thanhdieu/', 'vi/thanhdieu/data.js', 'vi/cauhoi/', 'vi/cauhoi/data.js', 'vi/loaitu/', 'vi/loaitu/data.js', 'vi/xungho/', 'vi/xungho/data.js', 'vi/soluong/', 'vi/soluong/data.js', 'vi/thoigian/', 'vi/thoigian/data.js', 'vi/dongtu/', 'vi/dongtu/data.js', 'vi/sosanh/', 'vi/sosanh/data.js', 'vi/noicau/', 'vi/noicau/data.js', 'it/', 'it/vocabulary/', 'it/vocabulary/decks/it-core.tsv', 'it/vocabulary/decks/it-forms.json', 'it/vocabulary/decks/it-cloze.json', 'it/mix/', 'it/placement/', 'it/frasi/', 'it/frasi/data.js', 'it/challenge/', 'it/challenge/data.js', 'it/analysis/', 'it/review/', 'it/reading/', 'it/reading/texts.js', 'it/reading/series.js', 'it/phrases/', 'it/phrases/data.js', 'it/writing/', 'it/writing/tasks.js', 'it/exam/', 'it/dictionary/', 'it/cloze/', 'it/grammar/', 'it/articoli/', 'it/articoli/data.js', 'it/preposizioni/', 'it/preposizioni/data.js', 'it/aggettivi/', 'it/aggettivi/data.js', 'it/presente/', 'it/presente/data.js', 'it/passato/', 'it/passato/data.js', 'it/imperfetto/', 'it/imperfetto/data.js', 'it/futuro/', 'it/futuro/data.js', 'it/pronomi/', 'it/pronomi/data.js', 'it/congiuntivo/', 'it/congiuntivo/data.js',
  'tr/reading/', 'tr/reading/texts.js', 'tr/reading/series.js', 'tr/phrases/', 'tr/phrases/data.js', 'tr/uyum/', 'tr/uyum/data.js', 'tr/uyum/app.js', 'tr/grammar/', 'shared/catalog-tr.js', 'shared/search-tr.js',
  'fr/curriculum.js', 'fr/course/', 'fr/checkpoint/', 'fr/pronunciation/', 'fr/pronunciation/data.js', 'fr/plus/', 'fr/plus/data.js', 'fr/reading/course.js', 'fr/', 'fr/adj/', 'fr/adj/data.js', 'fr/adv/', 'fr/adv/data.js', 'fr/analysis/', 'fr/articles/', 'fr/articles/data.js', 'fr/challenge/', 'fr/challenge/data.js', 'fr/cloze/', 'fr/conn/', 'fr/conn/data.js', 'fr/dictionary/', 'fr/exam/', 'fr/genre/', 'fr/genre/app.js', 'fr/genre/data.js', 'fr/grammar/', 'fr/mix/', 'fr/phrases/', 'fr/phrases/data.js', 'fr/placement/', 'fr/prep/', 'fr/prep/data.js', 'fr/pron/', 'fr/pron/data.js', 'fr/reading/', 'fr/reading/series.js', 'fr/reading/texts.js', 'fr/review/', 'fr/sentences/', 'fr/sentences/data.js', 'fr/subj/', 'fr/subj/data.js', 'fr/tableaux/', 'fr/tableaux/data.js', 'fr/time/', 'fr/time/data.js', 'fr/verbs/', 'fr/verbs/data.js', 'fr/vocabulary/', 'fr/writing/', 'fr/writing/tasks.js', 'fr/vocabulary/decks/fr-cloze.json', 'fr/vocabulary/decks/fr-core.tsv', 'fr/vocabulary/decks/fr-forms.json', 'shared/catalog-fr.js', 'shared/search-fr.js',
  'uk/', 'uk/adj/', 'uk/adj/data.js', 'uk/adv/', 'uk/adv/data.js', 'uk/analysis/', 'uk/aspect/', 'uk/aspect/data.js', 'uk/cases/', 'uk/cases/data.js', 'uk/challenge/', 'uk/challenge/data.js', 'uk/cloze/', 'uk/dictionary/', 'uk/exam/', 'uk/grammar/', 'uk/mix/', 'uk/motion/', 'uk/motion/data.js', 'uk/numbers/', 'uk/numbers/data.js', 'uk/phrases/', 'uk/phrases/data.js', 'uk/placement/', 'uk/prep/', 'uk/prep/data.js', 'uk/pron/', 'uk/pron/data.js', 'uk/reading/', 'uk/reading/series.js', 'uk/reading/texts.js', 'uk/review/', 'uk/sentences/', 'uk/sentences/data.js', 'uk/tables/', 'uk/tables/data.js', 'uk/time/', 'uk/time/data.js', 'uk/verbs/', 'uk/verbs/data.js', 'uk/vocabulary/', 'uk/vocabulary/decks/uk-cloze.json', 'uk/vocabulary/decks/uk-core.tsv', 'uk/vocabulary/decks/uk-forms.json', 'uk/writing/', 'uk/writing/tasks.js', 'shared/catalog-uk.js', 'de/pro/', 'de/pro/data.js', 'shared/tree.js', 'shared/search-uk.js', 'fi/', 'fi/adj/', 'fi/adj/data.js', 'fi/adv/', 'fi/adv/data.js', 'fi/analysis/', 'fi/cases/', 'fi/cases/data.js', 'fi/challenge/', 'fi/challenge/data.js', 'fi/cloze/', 'fi/dictionary/', 'fi/exam/', 'fi/grad/', 'fi/grad/data.js', 'fi/grammar/', 'fi/local/', 'fi/local/data.js', 'fi/mix/', 'fi/num/', 'fi/num/data.js', 'fi/obj/', 'fi/obj/data.js', 'fi/phrases/', 'fi/phrases/data.js', 'fi/placement/', 'fi/plural/', 'fi/plural/data.js', 'fi/reading/', 'fi/reading/series.js', 'fi/reading/texts.js', 'fi/review/', 'fi/sentences/', 'fi/sentences/data.js', 'fi/syntax/', 'fi/syntax/data.js', 'fi/tables/', 'fi/tables/data.js', 'fi/verbs/', 'fi/verbs/data.js', 'fi/vocabulary/', 'fi/vocabulary/decks/fi-cloze.json', 'fi/vocabulary/decks/fi-core.tsv', 'fi/vocabulary/decks/fi-forms.json', 'fi/writing/', 'fi/writing/tasks.js', 'shared/catalog-fi.js', 'shared/search-fi.js',
  'he/', 'he/analysis/', 'he/basics/', 'he/basics/data.js', 'he/binyan/', 'he/binyan/data.js', 'he/checkpoint/', 'he/course/', 'he/curriculum.js', 'he/dictionary/', 'he/exam/', 'he/fut/', 'he/fut/data.js', 'he/grammar/', 'he/mix/', 'he/past/', 'he/past/data.js', 'he/phrases/', 'he/phrases/data.js', 'he/placement/', 'he/prep/', 'he/prep/data.js', 'he/pres/', 'he/pres/data.js', 'he/pronunciation/', 'he/pronunciation/data.js', 'he/reader/', 'he/reading/', 'he/reading/course.js', 'he/reading/series.js', 'he/reading/texts.js', 'he/review/', 'he/sentences/', 'he/sentences/data.js', 'he/smix/', 'he/smix/data.js', 'he/syntax/', 'he/syntax/data.js', 'he/tables/', 'he/tables/data.js', 'he/vocabulary/', 'he/vocabulary/decks/he-core.tsv', 'he/vocabulary/decks/he-forms.json', 'he/writing/', 'he/writing/tasks.js', 'shared/catalog-he.js', 'shared/search-he.js',
  'ar/', 'ar/analysis/', 'ar/basics/', 'ar/basics/data.js', 'ar/case/', 'ar/case/data.js', 'ar/checkpoint/', 'ar/course/', 'ar/curriculum.js', 'ar/dictionary/', 'ar/exam/', 'ar/forms/', 'ar/forms/data.js', 'ar/grammar/', 'ar/mix/', 'ar/mood/', 'ar/mood/data.js', 'ar/neg/', 'ar/neg/data.js', 'ar/num/', 'ar/num/data.js', 'ar/past/', 'ar/past/data.js', 'ar/phrases/', 'ar/phrases/data.js', 'ar/placement/', 'ar/plur/', 'ar/plur/data.js', 'ar/prep/', 'ar/prep/data.js', 'ar/pres/', 'ar/pres/data.js', 'ar/pron/', 'ar/pron/data.js', 'ar/pronunciation/', 'ar/pronunciation/data.js', 'ar/reader/', 'ar/reading/', 'ar/reading/course.js', 'ar/reading/series.js', 'ar/reading/texts.js', 'ar/review/', 'ar/sentences/', 'ar/sentences/data.js', 'ar/syn/', 'ar/syn/data.js', 'ar/tables/', 'ar/tables/data.js', 'ar/vocabulary/', 'ar/vocabulary/decks/ar-core.tsv', 'ar/vocabulary/decks/ar-forms.json', 'ar/weak/', 'ar/weak/data.js', 'ar/writing/', 'ar/writing/tasks.js', 'shared/catalog-ar.js', 'shared/search-ar.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'es/', 'es/adj/', 'es/adj/data.js', 'es/adv/', 'es/adv/data.js', 'es/analysis/', 'es/articles/', 'es/articles/data.js', 'es/challenge/', 'es/challenge/data.js', 'es/cloze/', 'es/cond/', 'es/cond/data.js', 'es/conn/', 'es/conn/data.js', 'es/dictionary/', 'es/exam/', 'es/genre/', 'es/genre/app.js', 'es/genre/data.js', 'es/grammar/', 'es/mix/', 'es/past/', 'es/past/data.js', 'es/phrases/', 'es/phrases/data.js', 'es/placement/', 'es/prep/', 'es/prep/data.js', 'es/pron/', 'es/pron/data.js', 'es/reading/', 'es/reading/series.js', 'es/reading/texts.js', 'es/review/', 'es/sentences/', 'es/sentences/data.js', 'es/ser/', 'es/ser/data.js', 'es/subj/', 'es/subj/data.js', 'es/tables/', 'es/tables/data.js', 'es/time/', 'es/time/data.js', 'es/verbs/', 'es/verbs/data.js', 'es/vocabulary/', 'es/writing/', 'es/writing/tasks.js', 'es/vocabulary/decks/es-cloze.json', 'es/vocabulary/decks/es-core.tsv', 'es/vocabulary/decks/es-forms.json', 'shared/catalog-es.js', 'shared/search-es.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('grammar-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pages: network first so updates arrive at once, cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./')))
    );
    return;
  }

  // Google Fonts: cached copy first, refreshed in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(VERSION).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
    return;
  }

  // Login settings and account code: network first, so a change reaches the app at once.
  if (url.origin === location.origin && /shared\/(config|account)\.js$/.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
    return;
  }

  // Own files: cache first.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
