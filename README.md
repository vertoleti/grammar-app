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
index.html            site root: opens the language used last (gr-lang), or lists them all
<lang>/               one folder per language: ru, de, he, ar, tr, vi, it, fr, uk, fi, es (en: an English word deck)
  index.html          home page (built)
  curriculum.js       the written course, where there is one (Russian, German, French, Spanish, Italian, Hebrew, Arabic)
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

Russian moved from the site root into `ru/` in v87. The old addresses (`cases/`, `vocabulary/`, `?ru#course` …) are small pages written by `tools/build_redirects.py` that forward to `ru/`, keeping the query and the `#` part, so bookmarks and installed apps keep working. The Russian templates in `tools/build_pages.py` still describe pages one level deep, because the other languages' builders reuse them; `tools/rupath.py` adds the extra `../` when the Russian pages are written. Other languages' sentence and table pages load their engine from `ru/sentences/app.js` and `ru/tables/app.js`.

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
| `speech.js`, `voice.js` | reading aloud and the speaking check (speech recognition, or Whisper on the phone); `GRVoice.sfx` plays the answer sounds |
| `catalog*.js`, `search*.js`, `guide-map.js` | generated: line lists, the search index, exercise → guide section |
| `theme.css`, `extra.css`, `guide.css` | look; every font size is in `rem` (and the `vw` part of a `clamp()` is multiplied by `--fs`), so the text size setting in `progress.js` scales all type from one root size |

## Saved progress (localStorage)

Per language prefix `<P>` (`de-` for German, `gr-` for Russian, whose line ids have no prefix): `<line>-stats` (topic answers), `<P>gram-srs` (grammar reviews), `<P>voc-srs` (flashcards), `<P>read-done`, `<P>writing`, `<P>level`, `<P>placed`, `<P>last`, and for the course `<P>badges`, `<P>unit-steps`, `<P>pron`. `gr-log` (answers per day) and `gr-profile` (goal) are shared by all languages. `gr-theme` (light/dark) and `gr-font` (text size: 13–20 px; absent means the 15 px default) apply everywhere. Everything is merged by `progress.js`, so new keys under these prefixes sync automatically.

## Building

Pages are plain static files; the build scripts write them from templates and data. After changing data or templates:

```
python3 tools/build.py          # every step, in order (python3 tools/build.py --list shows them)
```

It runs the deck builders, words in context, the guides, harder tasks, flashcard pages, catalogs, every language's exercise pages, the reading/phrasebook/writing/exam pages, the search index, the home pages, the course pages and finally `tools/topnav.py` (headers and voice), which must always run last. Two steps are left out because they need extra packages or change data: `tools/build_forms.py` (word tables, needs `pymorphy3`) and `tools/build_ru_more.py` (adds the sentences in `tools/more/` to the Russian data).

The last step, `tools/build_sw.py`, writes every served file with a content hash into `sw.js`. Installed copies then update by themselves, downloading only the files whose hash changed, and keep everything on the device for offline use (Me → Offline shows the state). `APP` at the top of `sw.js` is only the version label shown there; raise it with each release.

## Checking

```
pip install -r tools/requirements.txt   # Playwright for the browser tests (once)
python3 tools/run_tests.py              # every data check and browser test; starts a local server if needed
python3 tools/run_tests.py --data       # only the data checks (a second, no browser)
python3 tools/run_tests.py course reader   # only tests whose file name contains one of these words
```

- Data: `node tools/validate_all.js` (every language's grammar lines), plus the stricter `node tools/validate.js` (Russian), `node tools/validate_de.js` (German) and `node tools/check_vom.js` (verbs of motion).
- Browser tests are `tools/test_*.py`. A test fails when it exits with an error, prints a line starting with ✗ or prints page errors; new tests use `check()` and `done()` from `tools/testkit.py`. Logs of failed tests go to `tools/test-logs/`. Set `GR_CHROME` to use another Chrome binary.
- On GitHub, `.github/workflows/checks.yml` runs on every push to main and every pull request: it rebuilds the site, fails if that changed any committed file (run `tools/build.py` and commit), then runs `tools/run_tests.py`.

## Adding things

- **Sentences to a line:** add lines to the `data` block of `<lang>/<line>/data.js` (fields at the top of `shared/lines.js`), run `tools/build.py` and the validator.
- **A grammar line:** a new folder with `data.js`, an entry in the language's list in `tools/build_catalog.js`, a page entry and the `LINES` list in the language's build script (e.g. `tools/build_de.py`), and `@for <line>:<topic>` tags in the guide so wrong answers link to the rule.
- **A course lesson or unit:** edit `<lang>/curriculum.js`. A lesson names its guide section (`g`) and drills (`d: ['line:topic']`); a unit lists its lessons and the ids of its text, dialogue, writing task and pronunciation set. `tools/test_course.py` checks that every reference exists.
- **A text with a culture note:** course texts and culture notes are in `<lang>/reading/course.js` (Russian: `reading/course.js`); graded texts in `<lang>/reading/texts.js`.
- **A pronunciation set:** `de/pronunciation/data.js` (rules, minimal pairs, a sound or stress quiz, sentences to say).
- **A new course for another language:** add `<lang>/curriculum.js`, set `course=True` for the language in `tools/build_hub.py` and `course: true` in `shared/lang.js`, add it to `COURSES` in `tools/build_course.py`, and write its texts, culture notes and pronunciation sets.

## Account and sync

`shared/account.js` signs in with a 6-digit email code (Supabase Auth) and saves progress to the account. To switch it on: create a Supabase project, run `tools/supabase.sql`, make the Magic Link email show `{{ .Token }}`, and put the project URL and anon key in `shared/config.js`. Without an account, Me → Settings → Backup downloads and restores a file, and an older option syncs through a private GitHub Gist.
