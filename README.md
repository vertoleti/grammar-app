# Venn

Grammar, vocabulary, reading, writing and speaking practice for Russian, German, French, Spanish, Italian, Hebrew, Arabic, Turkish, Vietnamese, Ukrainian and Finnish, in the browser and as a home-screen app that also works offline. Named after its icon: two languages overlapping, like a Venn diagram.

Live site: https://vertoleti.github.io/grammar-app/

What changed in each version is in [CHANGELOG.md](CHANGELOG.md). This file explains how the app is put together.

## How a learner sees it

Every language has a home page with five tabs. German, French, Spanish, Italian, Russian, Hebrew and Arabic have a written course; the other languages still use the older layout (Today · Grammar · Words · Reading · Progress) until they get one. Hebrew and Arabic are written right to left: anything marked `lang="he"` or `lang="ar"` runs right to left (`shared/theme.css`). Arabic (Modern Standard) is stored fully vowelled; `GR_AR` in `shared/lang.js` fades the vowel marks by level (all at A1–A2, fewer at B1, none from C1) and adds a Latin transliteration at A1 only.

| Tab | German (course) | Job |
|---|---|---|
| Today | review · your unit's next step · a text | one short list of what to do now; each row is done by a rule you can see (nothing due · a unit step finished today · the text read) |
| Course | 16 units, A1 to C1, with every step inside, then a library | the course: each unit has a can-do goal and ends with a checkpoint badge |
| Read | Read & listen: every text with how much of it you know, and your own | reading and listening input, LingQ-style (`reader/`) |
| Review | everything due now, as one queue, then mistakes to practise any time | spaced repetition for rules, words, mistakes, harder tasks and sentences |
| Me | badges, level, charts, tests, settings | progress and the placement test, check-up and mock exam |

A unit (`de/course/#u3`) lists its steps in order: grammar lessons, words for its theme, a graded text with a culture note, a phrasebook dialogue, pronunciation, a writing task, then the checkpoint. A lesson (`de/course/#g09`) shows the rule (the matching section of the grammar guide), then its drills, table practice and whole sentences.

## Folders

```
index.html            Russian home page (Russian has no folder of its own yet)
<lang>/               one folder per other language: de, he, ar, tr, vi, it, fr, uk, fi, es (en: an English word deck)
  index.html          home page (built)
  curriculum.js       the written course, where there is one (German, French, Spanish, Italian, Hebrew, Arabic; Russian’s is at the root)
  <line>/data.js      a grammar line: topics, rules, sentences (format in shared/lines.js)
  <line>/index.html   its page (built)
  course/ checkpoint/ pronunciation/     course pages (built by tools/build_course.py)
  mix/ placement/ challenge/ sentences/ tables/ vocabulary/ dictionary/ cloze/
  reading/ phrases/ writing/ exam/ review/ analysis/ grammar/
guide/<lang>/*.txt    grammar guide chapters (built into <lang>/grammar/)
shared/               everything the pages share (below)
tools/                build scripts, validators and browser tests
sw.js                 offline cache; its file list is written by tools/build_sw.py
```

The German practice folders use the same names as Russian and Spanish (`sentences`, `tables`); the old addresses (`saetze`, `tabellen`) redirect. Turkish, Vietnamese, Italian and French still use their own names for these folders.

## Shared code

| File | What it does |
|---|---|
| `progress.js` | storage: every key under a known prefix (`gr-`, `de-`, `tr-` …) is merged, backed up and synced; also remembers the last page for Continue |
| `lang.js`, `levels.js`, `config.js`, `account.js` | language settings (`window.GR_L`), CEFR names, sign-in and sync |
| `coach.js` | topic stats and states, the level estimate, the daily goal and streak, and the grammar review schedule (`GRCoach.srs`) |
| `lines.js`, `engine.js`, `engine.css`, `ui.js`, `ui.css` | a grammar drill page: pick the rule, then the form |
| `multi.js` | daily mix, mistakes, check-up, placement test and the unit checkpoint, built from every line's data |
| `curric.js` | the course model (`GRCourse`): lesson and unit states, badges, the next step |
| `course.js`, `course.css` | unit and lesson pages |
| `hub.js`, `hub.css` | the home pages (`H.course` switches on the course layout) |
| `pron.js` | pronunciation sets |
| `lr.js`, `reader.js`, `reader.css` | Read & listen: word statuses (new, learning 1–4, known), the library, and the reader with tap-a-word and sentence-by-sentence audio (`<lang>/reader/`, built by `tools/build_reader.py`) |
| `reading.js`, `phrases.js`, `writing.js`, `exam.js`, `cloze.js`, `flash.js`, `dictionary.js`, `review.js`, `analysis.js` | the other practice pages |
| `speech.js`, `voice.js` | reading aloud and the speaking check (speech recognition, or a recording checked by Whisper on the phone); see Listening and speaking |
| `catalog*.js`, `search*.js`, `guide-map.js` | generated: line lists, the search index, exercise → guide section |
| `theme.css`, `extra.css`, `guide.css` | look |

## Saved progress (localStorage)

Per language prefix `<P>` (`de-` for German, `gr-` for Russian, whose line ids have no prefix): `<line>-stats` (topic answers), `<P>gram-srs` (grammar reviews), `<P>voc-srs` (flashcards), `<P>read-done`, `<P>writing`, `<P>level`, `<P>placed`, `<P>last`, and for the course `<P>badges`, `<P>unit-steps`, `<P>pron`. `gr-log` (answers per day) and `gr-profile` (goal) are shared by all languages. Everything is merged by `progress.js`, so new keys under these prefixes sync automatically.

## Listening and speaking

- **Voice** (`voice.js`, `GRVoice`): the browser's own voices. On iPhone and iPad it asks for the media sound (`navigator.audioSession.type = 'playback'`, or a moment of silence through an `<audio>` element on older iOS) so speech is heard with the silent switch on, speaks a silent space on the first tap of every page (WebKit only speaks after it has spoken once inside a tap), waits 0.12 s after cutting speech off (Safari drops speech queued right after `cancel()`), and retries speech that hasn't started after 2.5 s once with the default voice, then shows a hint.
- **Hearing you** (`speech.js`, `GRSpeech.capture`): Chrome and Edge use the browser's recognition. iPhone and iPad always record: WebKit gives home-screen apps no recognition (bug 225298) and in Safari it goes deaf once the page has played sound. A recording is checked by Whisper on the device once it has been downloaded (about 40 MB; Voice settings, or the link after a recording), otherwise you compare it with the voice yourself. Recognition errors that mean "not here" (`not-allowed`, `service-not-allowed`, `network`, a 12-second timeout …) switch to recording.
- **Where you speak**: *Speak* is a fourth answer mode on every drill page (say the whole sentence; the missing form you said is marked right or wrong; two unclear tries and the choices appear). *Listen & speak* (`mix/#speak`, a Today step) is eight sentences from topics you know, alternately heard (Listen mode) and said (Speak mode), set by `EX.modeFor`. Flashcards have a *Say it* button on EN → target cards (it suggests a rating) and after the answer on the others; Settings turns it off. The reader has *Shadow*: hear a sentence, say it after the voice, see which words came across. Reading, phrasebook and pronunciation pages keep their 🎤 per sentence.
- Test: `tools/test_speech.py` (speech, recognition and microphone stubbed, including an iPhone run).

## Placement test

`placement/` (every language) is adaptive (`multi.js`, `EX.adaptive`): you say roughly where you are (the prior), then each question is the unused topic whose level is closest to the current estimate of θ (levels sit at A1 −2 … C2 +3; P(right) = c + (1−c)·σ(1.7(θ−b)), c = 1/choices). θ is the posterior mean over a grid; the test stops at SE < 0.42 after 12 questions, or after 26. Every third question is in Listen mode. Then about 10 word meanings from the decks (`GRLookup`), with their own θ starting from the grammar one. Grammar decides where the course starts (the level after the highest one you'd get 8 in 10 right), words decide new flashcards. Test: `tools/test_placement.py`.

## Building

Pages are plain static files; the build scripts write them from templates and data. After changing data or templates:

```
python3 tools/build.py          # every step, in order (python3 tools/build.py --list shows them)
```

It runs the deck builders, words in context, the guides, harder tasks, flashcard pages, catalogs, every language's exercise pages, the reading/phrasebook/writing/exam pages, the search index, the home pages, the course pages and finally `tools/topnav.py` (headers and voice), which must always run last. Two steps are left out because they need extra packages or change data: `tools/build_forms.py` (word tables, needs `pymorphy3`) and `tools/build_ru_more.py` (adds the sentences in `tools/more/` to the Russian data).

The last step, `tools/build_sw.py`, writes every served file with a content hash into `sw.js`. Installed copies then update by themselves, downloading only the files whose hash changed, and keep everything on the device for offline use (Me → Offline shows the state). `APP` at the top of `sw.js` is only the version label shown there; raise it with each release.

## Checking

- Data: `node tools/validate.js` (Russian), `node tools/validate_de.js` (German), `node tools/check_vom.js` (verbs of motion).
- Browser tests (Playwright) need a local server: `python3 -m http.server 8765`, then `python3 tools/test_<name>.py`. German: `test_de.py` and `test_course.py`. Course checks for French, Spanish, Italian and Russian: `test_fr_course.py`, `test_es_it_course.py`, `test_ru_course.py`. Others: `test_es.py`, `test_fr.py`, `test_reviews.py`, `test_reading.py`, `test_writing.py` and more in `tools/`.

## Adding things

- **Sentences to a line:** add lines to the `data` block of `<lang>/<line>/data.js` (fields at the top of `shared/lines.js`), run `tools/build.py` and the validator.
- **A grammar line:** a new folder with `data.js`, an entry in the language's list in `tools/build_catalog.js`, a page entry and the `LINES` list in the language's build script (e.g. `tools/build_de.py`), and `@for <line>:<topic>` tags in the guide so wrong answers link to the rule.
- **A course lesson or unit:** edit `<lang>/curriculum.js`. A lesson names its guide section (`g`) and drills (`d: ['line:topic']`); a unit lists its lessons and the ids of its text, dialogue, writing task and pronunciation set. `tools/test_course.py` checks that every reference exists.
- **A text with a culture note:** course texts and culture notes are in `<lang>/reading/course.js` (Russian: `reading/course.js`); graded texts in `<lang>/reading/texts.js`.
- **A pronunciation set:** `de/pronunciation/data.js` (rules, minimal pairs, a sound or stress quiz, sentences to say).
- **A new course for another language:** add `<lang>/curriculum.js`, set `course=True` for the language in `tools/build_hub.py` and `course: true` in `shared/lang.js`, add it to `COURSES` in `tools/build_course.py`, and write its texts, culture notes and pronunciation sets.

## Account and sync

`shared/account.js` signs in with a 6-digit email code (Supabase Auth) and saves progress to the account. To switch it on: create a Supabase project, run `tools/supabase.sql`, make the Magic Link email show `{{ .Token }}`, and put the project URL and anon key in `shared/config.js`. Without an account, Me → Settings → Backup downloads and restores a file, and an older option syncs through a private GitHub Gist.
