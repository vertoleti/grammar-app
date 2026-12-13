# Changelog

Newest first. The README describes how the app is put together; this file keeps the notes on what each version added.

## v96 · Explanations that explain (German verbs with für, um, gegen, in) (December 2026)

- **One rule per preposition.** The für, um, gegen and in sentences all showed one rule, titled “für, um, gegen, in + accusative”, that was mostly a list of für/um verbs and gave *Ich kümmere mich um den Hund* as the example for every sentence. Each sentence now shows the rule for its own preposition, with what the preposition means and an example that uses it. The in rule explains why it takes the accusative here (getting into a new state, as with movement into a place) and that the case stays in *in jemanden verliebt sein*.
- **Notes that say why**, not just which. All 24 sentences have a note that names the trap (English “in love with” → not *mit*; *sorgen für* vs *sich sorgen um*; *interessiert an* + dative), what the wrong case would mean (*in der Stadt verliebt* = in love while in the city), and which part of the form shows the case. For n-nouns like *Nachbar*, it says the -n is on every form, so only the article (*meinen*, not *meinem*) shows the accusative.
- The choices list says what *in + Akkusativ* and *in + Dativ* mean (into / where), not only which verbs take them.

## v95 · The card no longer jumps when you answer (December 2026)

- The dashed box from v94 is gone: the gap is a thin light line with the hint in small italics, and after the answer the same box shows the answer in green or red. Padding, border and height are identical in both states, so the sentence and the choices stay exactly where they were (measured: 0 px movement over 24 answers in three drills; v94 moved the choices 5–170 px every time).
- The gap is now as wide as the hint or the answer, whichever is longer, instead of the longest wrong choice, so it fits beside the words more often. Its width can hint at the answer's length a little.

## v94 · A tidier blank in drill sentences (December 2026)

- The empty gap in a drill sentence is now a soft dashed box with the hint in italics, so it reads as "fill this in" instead of an empty form field with faint text on a thick line. Answered gaps look as before.
- Punctuation right after the gap (. ! ? , …) stays on the same line as the gap, so a full stop no longer floats on its own.

## v93 · Sound check; no more silent taps (December 2026)

- **Sound check** (`soundcheck/`, linked from Voice settings and from the “Can’t hear the voice?” hint): five tests that find out where read-aloud and the microphone stop on a device. Voice and microphone are each tried the plain browser way and the Venn way (`shared/voice.js` and `shared/speech.js` load only for the Venn tests, so the plain ones are really plain), plus a beep through an `<audio>` element. Every step is logged with its time and the audio-session type, the learner says whether they heard each one, and Copy report / Share sends the log.
- **The microphone always answers.** Tapping 🎤 shows “Opening the microphone…” at once; if iOS neither opens nor refuses the microphone within 10 seconds, it says so instead of doing nothing.
- **The voice hint always comes.** Speech that never starts now ends in a hint even when no voice for the language is installed (it then says so and links to how to add one); the hint links to the Sound check.

## v92 · More example sentences (Russian) (December 2026)

- Every Russian flashcard (1,113 words and phrases in the core, level and extra decks) has two more example sentences with translations, under “More examples” on the back, each with ▶. They show the word in other cases, aspects and situations; adverbs, particles and connectives (*впрочем, между тем, тем временем, зато, вряд ли, якобы* …) come with the sentence before them, so the meaning is clear. Ten main examples were rewritten: four connectives that made little sense on their own and six words that had no example at all. The 300 Russian Anki cards (vertoleti/anki-decks) have the same sentences.

## v91 · More example sentences (German) (December 2026)

- Every German flashcard (452 words and phrases) has two more example sentences with translations, under “More examples” on the back, each with ▶. They show the word in other situations and constructions; adverbs and connectives (*deshalb, trotzdem, folglich, demnach, gleichwohl* …) come with the sentence before them, so the meaning is clear, and five context-free main examples of such adverbs were rewritten. The same sentences are in the Anki deck (vertoleti/anki-decks, field `examples_more`).

## v90 · Sentence cards tidied, an accent colour you pick (December 2026)

- **Sentences:** the task comes first (small, at the top), then the sentence to work with, big and in the accent colour. The word tiles are smaller and closer together. “Not every word belongs” and “Tap or drag the words here” only show for your first three rounds.
- **Check always works** once there is a word in the sentence. It used to stay off until you had used exactly as many words as the answer has, while still looking like a button you could press; a sentence with a word missing is now simply marked and corrected.
- **Accent colour:** Me → Appearance (and Flashcards → Settings) has seven colours. It colours the prompt on sentence cards, the prompt on EN → target flashcards and the answer on the back of flashcards.
- Flashcards show **More examples** when a word has them (column `examples_more`, the same as in the Anki decks).

## v89 · Flashcards: streak, purple answers, a card that looks like a card (December 2026)

- **Streak** in the card's top corner: 🔥 and the number of right answers in a row this session (Good or Easy add one, Hard keeps it, Again starts again). It bumps when it grows, turns into “5 in a row!” at 5, 10, 15, 20, 30 … and says “today’s best!” when you beat your best of the day. Undo brings the streak back too.
- **The answer is purple** on the back of the card.
- **Smaller card** with a little room around it, so it reads as a card.
- **No scrolling or bounce:** the study screen measures what is still taller than the screen (iPhone bars, rounding) and takes it off the card, and the rubber-band bounce is off on that screen.

## v88 · Flashcards: one card size, no empty scrolling (December 2026)

- The card now fills the room between the banner and the buttons, and keeps that size when you turn it. It only grows when the back holds more than fits (a long forms table, say).
- The word stays in place when you turn the card: its area on top has the same height on the front and the back.
- The study screen no longer scrolls when the card fits. It used to be one screen tall plus the banner and 150 px of padding, so it always scrolled.
- The Show answer and rating bars, and the hint under the card, now have the same height, so the room for the card is the same on both sides.
- Test: `tools/test_fccard.py` (120 cards on four phone sizes, both directions).

## v87 · The drill card stays still when you answer (December 2026)

- Answering no longer moves the answers, so tapping a right answer twice reliably goes on to the next sentence. Measured on 156 right answers on 360, 390 and 430 px wide phones in eight languages, one and two steps: nothing moves now (it was up to 80 px).
  - The gap in the sentence is as wide before the answer as after: it holds the hint, every choice and the answer in one cell, one visible (so its width gives nothing away). An answered gap no longer turns into running text with a different padding.
  - Room is kept for what only appears after answering: the speaker button, the topic name above the sentence, the translation (hidden behind “Show translation”), the tag in a two-step heading and the coach notes on the first question. Marking the clue word no longer widens the line.
  - A right answer doesn't scroll the page any more (a wrong one still brings the explanation into view).
- Double tap: a right answer tapped again moves on after 0.12 s (it was 0.4 s, so a quick double tap was ignored). After a wrong answer it is still 0.4 s, so the explanation isn't skipped by accident. A tap on the bar at the bottom, where it lies over the lowest answer, counts as tapping the answer.
- Tests: `tools/test_steady.py`; `tools/test_tap_next.py` updated.

## v86 · Listening and speaking everywhere; sound and microphone on iPhone (December 2026)

- **Sound on iPhone.** Read-aloud was often silent on iPhone, above all in the home-screen app. The voice now plays through the silent switch (`navigator.audioSession` set to playback, or a silent `<audio>` moment on older iOS), the synthesizer is woken on the first tap of every page, speech waits a moment after cutting off other speech (Safari dropped it), and speech that never starts is retried once with the default voice, then a hint points to Voice settings.
- **Microphone on iPhone.** The home-screen app has no speech recognition at all (WebKit bug 225298), so the speaking check used to stop at “The microphone is blocked”. iPhone and iPad now always record you: the audio session switches to play-and-record while the microphone is open and back afterwards. Your recording is checked on the phone by Whisper once downloaded (Voice settings → Speaking check, about 40 MB), or you compare it with the voice. Elsewhere, recognition errors such as `service-not-allowed` or a hang (12-second timeout) now switch to recording instead of showing an error. Whisper is pinned to WebAssembly and 8-bit weights.
- **Speak mode** in every grammar drill (Settings → Answer by → Speak): say the whole sentence with the missing form. The form you said is marked right or wrong like a chosen answer and the app says what it heard; two unclear tries bring up the choices; “Can’t speak now? Choose instead” is always there.
- **Listen & speak** (`mix/#speak`), a new Today step in every language: eight sentences from topics you already know, heard and said in turn, about five minutes.
- **Speaking flashcards**: *Say it* next to Show answer on EN → target cards (it checks the word, notices a missing der/die/das and suggests a rating), and after the answer on the other cards. Flashcard settings can turn it off.
- **Shadowing** in Read: the new Shadow button in the player plays a sentence, you say it after the voice, and the words that came across turn green.
- **An adaptive level test** replaces the fixed 16 questions (A1–B2 only, pass or fail per level). It starts where you say you are, picks each question after your last answer (harder after a right one, easier after a wrong one) from A1 to C1, estimates your level after every answer (expected a posteriori ability with a guessing correction) and stops once it is sure (usually 15–20 questions, at most 26). Every third sentence is only heard. A short adaptive word part follows (10 or so “what does it mean?” questions from the flashcard decks, with “I don’t know”). The result gives an overall level with a likely range, grammar, words and listening separately, what each level showed and the topics to look at first; the course starts from the grammar result and new flashcards from the words result. The last ten results are kept (`<lang>-placement-log`). The engine gained `EX.adaptive`, `EX.intro` and `EX.begin` for this.
- Tests: `tools/test_speech.py`, `tools/test_placement.py` (simulated learners at A1, A2, B1 and B2 are placed at their level).

## v85.1 · A tidier answer card (December 2026)

- **Long answers stay in the sentence.** A filled gap now wraps with the text, so “Sie besteht auf einem schriftlichen Vertrag.” reads as one sentence instead of a centred block with the full stop on a line of its own.
- **Long choices go one per row** (`.opts.long`, any choice over 14 characters) instead of three-line tiles.
- **One row after an answer:** review date, Too easy, Explain and a flag for Report. The guide link moved into Explain. A long right answer isn’t repeated in the verdict, since it’s in the sentence already.
- **The pinned Next button** sits on a fade of the card, so buttons scrolling under it no longer show through.
- **Phones:** the settings bar is just a small Settings button; the chips only repeated the page title and settings. The question counter can no longer break over two lines.
- The German topic “Andere Präposition, andere Bedeutung” is labelled “same verb, different preposition” (it said “denken an or nachdenken über” on every sentence, including bestehen auf).

## v85 · Spanish and Italian courses; works fully offline (December 2026)

- **Spanish now has a written course**, like German: 16 units from A1 to C1 (`es/curriculum.js`), 62 lessons built from every grammar line, and the Today · Course · Read · Review · Me home page. Every unit has a can-do goal, a words theme, a text with a culture note and a checkpoint badge; most also have a dialogue, a writing task and a pronunciation set.
- **Italian now has a written course**: 14 units from A1 to C1 (`it/curriculum.js`), 42 lessons, the same home page and checkpoints.
- **New Italian line, more grammar** (`it/altro/`, 74 sentences) for what the course needed: question words, negatives, stare + gerund and stare per, the imperative, relative pronouns, the impersonal si, the passive with essere and andare, reported speech and the passato remoto (C1), with nine new guide sections.
- **New content**: Spanish: 6 texts (meeting people, Lavapiés, the Boquería, a summer trip north, sleeping badly, the Camino de Santiago), culture notes for every course text, 5 phrasebook situations (meeting people, asking the way, the hotel, giving your opinion, a debate), 4 writing tasks and 10 pronunciation sets. Italian: 6 texts (meeting people, a day in Milan, Porta Palazzo market, back pain, one-euro houses, Italo Calvino), culture notes, 5 phrasebook situations, 4 writing tasks and 10 pronunciation sets.
- **Offline, properly.** The offline file list in `sw.js` is now written by the build (`tools/build_sw.py`) instead of by hand, so nothing is left out (six Turkish pages were missing before, among them writing, the weekly review and the mock exam). An update copies unchanged files from the old version and downloads only what changed. A page that takes more than 4 seconds on a weak signal opens from the device instead. Me → Offline shows whether everything is saved, the download progress, and a button to check for an update.
- **Fixes:** Hebrew and Arabic calendar reminders were titled “Russian practice”; the Wiktionary link in Arabic word lookups pointed to no section; the downloaded reminder file is now called venn-….ics; the app description on the home screen listed only four languages.
- Tests: `tools/test_es_it_course.py`.

## v84 · Arabic (December 2026)

- **Arabic (Modern Standard) is a new language**, with a written course as full as German’s: 16 units from A1 to C1 (`ar/curriculum.js`), 64 lessons, the Today · Course · Read · Review · Me home page, checkpoints and badges. It is written right to left, like Hebrew.
- **Vowel marks fade as you progress**: everything is stored fully vowelled, and `GR_AR` in `shared/lang.js` shows all marks at A1–A2, drops fatha and sukun at B1, keeps only shadda at B2 and none from C1, as in real texts. A1 texts, phrases, sentences and flashcards also show a Latin transliteration, generated from the vowelled text. Typed answers ignore vowel marks and hamza seats.
- **13 grammar lines, 972 sentences**: the basics, pronouns, past, present, negation and the future, prepositions and the iḍāfa, numbers, plurals, moods, case endings, the verb forms, weak verbs and complex sentences, plus a daily mix, a placement test, 22 verb tables (`ar/tables/`) and 50 whole sentences with 22 matching sets (`ar/sentences/`).
- **A grammar guide** (`guide/ar/`, 13 chapters, 66 sections) from the alphabet and letter shapes to the ḥāl and exceptions, with every drill topic linked.
- **454 words** in 17 themes (`tools/ar_deck.txt`, built by `tools/build_ar_deck.py`) with plurals, feminine forms, and past, present and verbal noun for every verb.
- **19 texts** with culture notes (greetings, the kunya, coffee, the souq, Petra, Ramadan, fuṣḥā and the dialects, al-Qarawiyyin, calligraphy, maqluba, Dubai, the aflaj, the House of Wisdom, poetry), 10 phrasebook situations, 16 writing tasks and 10 pronunciation sets (long vowels, ح and ه, ع and the hamza, ق and خ, the emphatics, sun and moon letters, shadda, ث and ذ, ة and tanwin, stress).
- Arabic is in the language picker, search, the dictionary, progress backup and sync (`ar-`), the mock exam and the Arabic voice settings.

## v83 · A Russian course (December 2026)

- **Russian now has a written course**, like German: 14 units from A1 to C1 (`curriculum.js` at the root of the site), 62 grammar lessons taken from every line, and the Today · Course · Read · Review · Me home page. Every unit has a can-do goal, a words theme, a text with a culture note, and a checkpoint badge; most also have a dialogue, a writing task and a pronunciation set. Course pages are at `course/`, `checkpoint/` and `pronunciation/` (`tools/build_course.py` now handles a language at the root).
- **New line, the basics** (`basics/`, 76 sentences) for what the course needed at A1: gender with мой / моя / моё / мои, adjectives that agree, the plural, both present-tense conjugations, хотеть and мочь, the past tense, and у меня есть / нет. Guide sections linked, including a new one on у меня есть.
- **New content**: 5 texts (meeting people, a neighbourhood in St Petersburg, a birthday, seeing a doctor, the night train), culture notes for every course text, 3 phrasebook situations (meeting people, asking the way, giving your opinion), 4 writing tasks (two at A1), 10 pronunciation sets (stress and о, ы and и, hard and soft, final devoicing, ж ш щ ч ц, р and л, moving stress, intonation, soft vowels, silent letters) and 21 A1 words.
- A round on the motion-verb page now counts as a lesson part, so motion lessons can be finished.
- Progress backup and sync now include Hebrew (`he-`), Russian time expressions (`time-`) and the basics (`basics-`); Hebrew progress was left out before.

## v82 · A French course (December 2026)

- **French now has a written course**: 14 units from A1 to C1 (`fr/curriculum.js`), 51 grammar lessons, Course · Read · Review · Me tabs and checkpoints.
- **New line, more grammar** (`fr/plus/`, 73 sentences): avoir or être, venir de / être en train de / aller, c’est or il est, the imperative, tout / chaque / aucun / plusieurs, the past conditional, c’est … qui / que, and formal connectors (C1), with new guide sections.
- **New content**: 4 texts (with a C1 text on the Académie française), culture notes for every course text, 4 phrasebook situations (meeting people, asking the way, paperwork, debating), 5 writing tasks, 10 pronunciation sets and 90 words.
- Course lessons link to each language’s own tables and sentences folders (French tables are `tableaux/`), and reading pages load the course texts wherever a language has them.
- Pronunciation quiz questions can ask their own question (“How does the voice end?”).

## v81 · Explanations that fit the mistake (December 2026)

- **After a wrong answer**, the explanation now says what you chose and what it is for, then what the sentence needs and what that is for (“You chose Nominative: the subject … This sentence needs Accusative: the direct object …”). The sentence’s own note is shown in full instead of being cut at its first full stop, and the “Look at …” clue is only named when that word is in the sentence. The rule section is left out when a line has no rule, and the separate “Why / Why not the others” lists became one list of the choices, with the right one and yours marked.
- **Forms tables were mislabelled** where a line has fewer choices than forms (Russian prepositions: three prepositions, six cases). The first rows were renamed after the prepositions, so the table read “на | магазина” and a wrong form could be called “the на form”. Rows now keep their case names, and a form that is two cases at once (стол: nominative and accusative) says so.
- **Russian prepositions in one step**: a wrong answer now says which part is wrong: the preposition, or the case after it (“Right preposition (в), but маленькому городу is the dative; here в takes the prepositional”).
- Vietnamese tones had no rule text at all (the items pointed at rules that didn’t exist), so the panel showed an empty rule. Hebrew sentence-clues written in English were removed, and question words got their descriptions.

## v80 · A Hebrew course (December 2026)

- **Hebrew (`he/`), built like the German course**: 10 units from A1 to B1 (`he/curriculum.js`), 34 grammar lessons, each unit with a can-do goal, a words theme, a text with a culture note, a phrasebook dialogue, a writing task, pronunciation and a checkpoint badge. Home page with Today · Course · Read · Review · Me.
- **Grammar**: 8 lines and 251 drill sentences written by hand (`he/<line>/data.js`): the basics (זה/זאת, gender, ה, adjectives with ה, את, יש/אין), the present, past and future in every pattern, the infinitive, prepositions with endings, numbers and the construct state, sentences (question words, ש/כי/אם/כש, לא/אין/אל, comparison) and the verb patterns with the passive. Items never offer two forms that are spelled the same (קונה he/she, כתבת you m./f., תכתוב you/she). Pages: `tools/build_he.py`.
- **Also**: whole sentences (48 to translate, 16 mistakes to find), verb and preposition tables, a four-chapter grammar guide (`guide/he/`), 12 graded texts with questions, 7 phrasebook situations, 10 writing tasks with model answers, 6 pronunciation sets, and 226 flashcards with present, past and future tables (`tools/he_deck.txt`, `tools/build_he_deck.py`). Mock exam, dictionary, weekly review, mistakes analysis and Read & listen work as in the other languages.
- **Right to left**: `[lang="he"]` text runs right to left inside the English pages (`shared/theme.css`, `GR_L.rtl`), and Hebrew phrases inside English sentences of the guide are isolated so they keep their order. Typing ignores vowel points and accepts a normal letter for a final one (ם → מ).
- Flashcards in a course language (German, Hebrew) show the course tab bar, with flashcards under Review.
- Tests: `tools/test_he.py`.

## v79 · Today that adds up; Read & listen (December 2026)

- **Today agrees with the pages it opens.** Review counts only what is due now, each kind counted the way its page counts it: grammar rules due, open grammar mistakes from the lines in the daily mix (sentences that were since rewritten are dropped once a day, and harder-task mistakes stay with the harder tasks), flashcards due now (forgotten cards are among them), harder tasks and sentences due. Words you forgot before and nouns to repeat moved to “Mistakes to practise any time” on Review. Before, Today could say “8 due” while the mistakes page said “No open mistakes” and the flashcards “Nothing due”.
- **Your unit on Today** is done for the day once you finish any unit step or lesson part (`GRCourse.movedToday`, `<P>course-snap`, `<P>course-day`); it keeps showing the unit’s next step, so you can carry on. The text to read is fixed for the day and never your unit’s own text, so one text can’t tick two rows.
- **One “Next” at a time.** Inside a unit, the unit’s Up next card is the only next step (no second session box). Coming from Today, the box says “Done ✓ · Next on Today: …” and never counts steps or claims the day is complete; only Today says that.
- **Unit words can always be finished.** A unit’s theme deck has no daily limit on new cards, and the Words step is done once every word in the theme has been seen (`<P>theme-done`), whichever way you got there. The finished screen explains cards still being learned (“11 cards come back later today, the first in 58 min”).
- **Read & listen** (new Read tab; `shared/lr.js`, `shared/reader.js`, `shared/reader.css`, `<lang>/reader/` built by `tools/build_reader.py` for every language with texts): every word is coloured by how well you know it, LingQ-style (blue new, yellow learning 1–4, known, ignored); tap a word for meanings from your decks and the web, set its status, or add it to your flashcards with the sentence as the example. Finishing a page makes its remaining blue words known. ▶ reads the text sentence by sentence with the sentence lit up, with ⏮ ⏭, repeat, speed and a listen-first mode that hides the text. Questions at the end, then the text counts as read (Today, the unit’s Read step). Words you already know from your flashcards start as known. The Read tab shows known words, words read and minutes listened this week, Continue, every text with how much of it you know, and import. The older Reading tab of the other languages links to it.
- Fixed: the home page loaded `lines.js` from the wrong folder, so seeding grammar reviews from your history never ran on the German home page.
- Tests: `tools/test_reader.py`.

## v78 · One Course tab; lessons as one flow; clearer flashcards (December 2026)

- **Four tabs:** Today · Course · Review · Me. Course shows the units by level, the current one open, with every step inside (lessons with their topic area, words, reading, dialogue, pronunciation, writing, checkpoint), then the Library (grammar guide, texts, free drills). Old #units and #grammar links open Course.
- **A lesson is one flow:** the lesson page shows the full rule, the parts as a small track, and one button (also stuck to the bottom of the screen): Start practising → Continue: part 2 of 2 → Next: Lesson 7. At the end of each part, Continue goes straight to the next part; after the last part it says “Lesson 6 · Plural nouns done” and goes on to the next unit step.
- **Done = one round of each part at 70% or more** (`<P>lesson-parts`, `GRCourseBar.partDone`). Below 70% the round ends with “One more round” first. Lessons with solid drills still count as done.
- **Flashcards:** smaller type; grammar, mistakes and notes fold under one line (“+ Culture note”), remembered open or closed. The finished screen says “Done for today”, shows how many words of the deck are learned and why that differs, and, inside a unit, what comes next. “Learn 10 more” stays in the same deck (it used to switch to all decks). A unit’s Words step is ticked when its cards are finished, not when it is opened. The course bar only claims a page that matches the step’s exact address.
- Shared `GRCourse.unitCtx` builds the course bar’s context for the course pages and the Course tab.

## v77 · Drag the words; decoys; a calmer checkpoint result (December 2026)

- **Word order: drag and drop.** Words can be dragged into the sentence at any place, moved around inside it, or dragged back. Tapping works as before. Pointer events, so it works with a finger and a mouse.
- **Word order: decoys.** Two or three wrong words sit among the tiles (German: near misses from the same family, such as den/dem, ist/sind, mich/mir or weil/denn; otherwise words from other sentences at the same level). Check unlocks once the sentence has the right number of words.
- **Checkpoint result** redesigned: one card with the badge (or the score you still need), the topics with a “Practise this lesson” link under any that went wrong, then Next unit and Back to the unit. The badge box no longer inherits the giant score font, and the settings chips are hidden on the checkpoint.

## v76 · Always know what comes next (December 2026)

- **Up next** at the end of every round inside a unit (drills and whole sentences): where you are (lesson, part, topic area), what comes next and what comes after that, each labelled “Same lesson · part 2 of 2”, “Next lesson · same topic: Nouns and cases”, “Next lesson · new topic: Verbs” or “Unit 2 · Words for this unit”. If the topic still needs work, “One more round” comes first and “Go on anyway” second. Lesson pages end with “After this lesson”.
- **Topic areas** (`areas` in `de/curriculum.js`, `GRCourse.areaOf`): every lesson belongs to one of eight areas (Verbs, Nouns and cases, Adjectives, Prepositions, Time, Sentences, Konjunktiv and passive, Style), shown on the Grammar tab, the lesson page and in Up next.
- **Grammar tab** regrouped: level, then unit, then its lessons as a plain list with area and status, then the unit’s checkpoint. The zigzag path is gone.
- **Drills inside a lesson** are titled by the lesson (“Plural nouns · Lesson 6 · part 1 of 2”), the back arrow goes to the lesson, the level/topic chips are hidden and the course bar sits under the header. A drill page opened for another topic no longer borrows the lesson’s title.
- **Cleanup:** three answer options stack in one column; “End of the line” and “Station 3 of 10” are now “Round complete” and “3 of 10”; This week on Me is a 2×2 grid with no “same” when there’s nothing to compare; a young streak tree is drawn close up instead of in a big empty box; lesson and unit navigation are pills instead of underlined links.

## v75 · Checked sentences, reports, weekly summary, 370 more items (December 2026)

- **Sentence review:** every German drill item was read through. About 20 were rewritten because a second option was also correct (passive with an agent, ab/bis/bei/gegen with times, word order with abfahren …), and items where German allows both now accept both (manche alte/alten, laut + genitive/dative, ab nächsten/nächstem Montag, ich solle/sollte, als sei/wäre). Whole-sentence practice accepts more correct translations; four irgend- items no longer mark ein as wrong.
- **Report a question:** a Report button on every drill item saves what looked wrong (another answer is right, the marked answer is wrong, a typo, the explanation, the level). Me lists your reports and sends them all as one GitHub issue.
- **Weekly summary** on Me (days practised, answers, words learned, lessons solid, compared with last week) and a last-week card on Today on Mondays. **Daily reminder** moved up front on Me.
- **About 370 new German items** (1,381 → 1,752): every A1–B1 topic now has at least 24 and every B2–C2 topic at least 16. `tools/validate_de.js` checks them all.

## v73 · Know where you are in a unit (December 2026)

- **Course bar** (`GRCourseBar` in `shared/progress.js`, saved in sessionStorage `gr-course-ctx`): every page you open from a unit or lesson shows the unit, “Step 6 of 9”, one segment per step (done, current, to do), a way back to the unit and the next step. Inside a lesson it shows which part you’re on (“Lesson 6 · part 1 of 2”) and the next exercise.
- **Unit page:** segmented progress, numbered steps with what kind each is (grammar, words, reading …), the real title of each text, dialogue, writing task and pronunciation set, and a status tag (Mastered · 90%, Needs work, Review due, Done). The page header names the unit.
- **Lesson page:** the header names the lesson; status tags; the rule and the practice are numbered 1 and 2; the example no longer looks like an input box.
- **Checkpoint page** names the unit and its badge.
- **Cleanup:** chips under Settings fade out instead of being cut off; the mock-exam plan had two numbers per part; the Me tab showed a bare dash before there was a level estimate; some A1 basics showed the next word as the gap hint (“Ich bin [Lehrer] Lehrer”), now caught by `tools/validate_de.js`; the writing page said A2 to C1.

## v72 · Reviews follow your level (December 2026)

- Grammar rules and flashcards well below your level come back less often: review gaps are 1.5 times longer one level below, 2.5 times two levels below and 4 times three or more (a B2 learner sees an A2 word about 2.5 times less often). Your level is the highest of the level you chose, your placement result and the level estimated from your answers (`GRCoach.myLevel`, `GRCoach.levelBoost`). The feedback line says when a rule comes back later for this reason. Words you added yourself keep the normal schedule.
- Me tab: badges moved below today’s goal, level and numbers.
- The “Step done · Next” box after a session step has proper padding.

## v71 · More than one right answer (December 2026)

- Grammar items can list forms that are also correct (13th field in `data.js`, see `shared/lines.js`). They count as right, and the feedback names the other correct form. Used where German really allows both: *mir der Nachbar* or *der Nachbar mir*, Konjunktiv I or II after *als ob*, *sowohl … als auch* or *wie auch*, the order of two definite objects.
- Sentences where a second option was also correct were rewritten so that only one fits (Zustandspassiv items now use *seit*, *noch*, *den ganzen Tag*; *Es wäre so schön, wenn du jetzt hier wärst*; *Er spricht kein Wort Deutsch*; *fliegt über die Stadt hinweg*).
- Fixed sentences that showed a word twice (*An diesem Abend Abend*, *in den Ferien Ferien*, French *tu vas tomber tomber*). `tools/validate_de.js` now catches this.

## v70 · German course (December 2026)

German is the first language with a written course; the other languages keep the old home page until they get one.

- **Course** (`de/curriculum.js`, model `shared/curric.js`): 16 units from A1 to C1, each with a can-do goal, grammar lessons in teaching order, a words theme, a graded text with a culture note, a phrasebook dialogue, a pronunciation set, a writing task and a checkpoint. 65 grammar lessons cover every German drill topic.
- **Home page with five tabs** (`shared/hub.js`, `tools/build_hub.py` with `course=True`): Today (one list: review, next course step, a text), Units (the course and a library), Grammar (the lesson path, with a checkpoint after each unit), Review (everything due as one queue) and Me (badges, progress, tests, words, settings). Old links (`#progress`, `#words`, `#reading`) open the matching new tab.
- **Course pages** (`tools/build_course.py`): `de/course/#u3` (a unit), `de/course/#g09` (a lesson: the rule from the grammar guide, then drills, tables, sentences), `de/checkpoint/#u3` (a quiz from the unit's topics; 75 % earns the badge, saved in `de-badges`), `de/pronunciation/#p3` (10 sets: minimal pairs, sound and stress quizzes, speaking with the speech check; saved in `de-pron`).
- **Grammar spaced repetition, visible:** lessons whose rules are due (`de-gram-srs`) or that weren't practised for a month show ↻ on the path and are listed under Review.
- **The basics** (`de/basics/`): a new A1 line with articles and gender, possessives, nicht or kein, verb-second word order and questions, plurals, separable verbs and the imperative (86 sentences).
- **Reading:** 7 new texts written for the units and a culture note on every course text (`de/reading/course.js`; `shared/reading.js` shows it under the questions). 10 new writing tasks (A1 to C1); the writing list is sorted by level.
- **Flashcards** can study one theme: `vocabulary/#study=theme:food`.
- **Folders:** `de/saetze` → `de/sentences`, `de/tabellen` → `de/tables` (the old addresses redirect).
- **Tools:** `tools/build.py` runs every build step in order; `tools/test_course.py` tests the course.

## Earlier notes (v30 to v69)

These were the README until v69.

Grammar and vocabulary practice for Russian, German, Turkish, Vietnamese, Italian, French, Ukrainian, Finnish and Spanish in the browser (named after its icon: two languages overlapping, like a Venn diagram). Russian grammar and vocabulary practice in the browser, sorted by CEFR level (A1–C2). Each grammar question has two steps: pick the rule (which verb, which case, which form type), then the right form. Every answer gets a short verdict and a box with the full explanation: the rule, the signal words in the sentence, why the other options don't fit, and the full table of forms.

Live site: https://vertoleti.github.io/grammar-app/

## Exercises (metro lines)

| Line | Folder | Sentences | Topics |
|---|---|---|---|
| 1 Глаголы движения | `verbs-of-motion/` | 194 | идти/ходить, ехать/ездить, бежать/лететь/плыть, нести/везти/вести, prefixes, prefixed aspect |
| 2 Падежи | `cases/` | 133 | prepositional, accusative, genitive, dative, instrumental, pronouns, adjective + noun, plural |
| 3 Вид глагола | `aspect/` | 79 | aspect in the past and future, imperative, irregular verbs |
| 4 Числа | `numbers/` | 78 | counting, age, time, money, много/мало/сколько |
| 5 Продвинутый уровень | `advanced/` | 75 | participles, verbal adverbs, -ся verbs, бы and чтобы |
| 6 Словарь | `vocabulary/` | 448 words | Anki-style flashcards, A1–C2, by theme |
| 7 Предлоги | `prep/` | 43 | where, where to, where from, у/к/от, time, other prepositions |
| 8 Сравнение и краткие формы | `compare/` | 35 | comparatives, superlatives, short adjectives, adjective or adverb |

### CEFR levels

Every task and every word has a level. Grammar topics are levelled in each `data.js` (`LEVELS`), verbs of motion in its page (`TLV`). The home page has a level picker; exercises and flashcards open at the chosen level. Level names follow the Russian test system: A1 Элементарный (ТЭУ), A2 Базовый (ТБУ), B1 Первый (ТРКИ-1), B2 Второй (ТРКИ-2), C1 Третий (ТРКИ-3), C2 Четвёртый (ТРКИ-4).

| Level | Grammar tasks | Words |
|---|---|---|
| A1 | see the home page | 88 |

### One step or two

By default every question is answered in one step: you pick or type the finished form, and the options mix the typical mistakes (wrong case, wrong preposition, wrong verb, missing -ся). The Steps setting switches to two steps (first the rule, then the form). Verb aspect always uses two steps, because choosing the aspect is the point of that exercise.

### The coach

`shared/coach.js` keeps the last 12 answers for every topic (`<exercise>-stats` in localStorage). A topic is *mastered* at 85 % or better over at least 8 answers, *good* at 65 %, otherwise *needs work*.

- **Recommended rounds** (the default topic on every exercise page) skip mastered topics, weight weak and new ones, and add the next CEFR level once the current one is solid.
- After every round a report shows each topic's change and the next step.
- The home page estimates your grammar level (a level counts as reached when 70 % of its topics are good or mastered), suggests up to three next steps, and shows a skill map of every topic.
- The topic name and tense stay hidden until you have answered.

`shared/catalog.js` lists every line and topic for the home page. It is generated: run `node tools/build_catalog.js` after changing any `data.js`.

### Page headers, colours and subtopics

- Every exercise page has a compact header band in the colour of its exercise type (verbs, nouns, adjectives, syntax, advanced, basics, tests, skills, words). The colours are set in `tools/build_catalog.js` (`TYPE_C`) and written into each catalog entry as `c`.
- After running any `tools/build_*.py` or `node tools/build_catalog.js`, run `python3 tools/topnav.py`: it adds the back button and guide button to the header and sets each page's colour from the catalogs.
- German grammar drills define subtopics in their `data.js` (`subs: { topic: [[key, name, 'rule keys']] }`). Open one with `#topic/key`, e.g. `de/verbs/#praes/stem`. The Grammar tab lists every topic and subtopic under each card.

### Vocabulary (Словарь)

The flashcards read Anki text files directly, in the same 25-column `Vocab` format as the anki-decks repo:

- `vocabulary/decks/ru-core.tsv`: the 300 cards from anki-decks `decks/ru.tsv`, re-levelled from B1-for-everything to A1–B2 and tagged by theme. IDs are unchanged.
- `vocabulary/decks/ru-levels.tsv`: 148 new cards for A1, A2, B2, C1 and C2 (IDs `ru-wrd-1001`+, `ru-phr-1001`+).

Both files import straight into Anki. Scheduling follows Anki's defaults: learning steps 1 and 10 minutes, graduating interval 1 day, easy 4 days, starting ease 250 %, Again/Hard/Good/Easy. Cards can be studied RU → EN, EN → RU or both, and you can import your own Anki exports on the page.

### Government (C1–C2)

`gov/` (line 11) practises the cases governed by verbs (бояться + genitive, завидовать + dative, руководить + instrumental, зависеть от, участвовать в…) and by formal and bookish prepositions (благодаря, согласно, в течение, в связи с, во избежание, по истечении, в ущерб…), B2 to C2. Same two-step format as Cases.

### Word lookup

`shared/lookup.js` runs on every exercise page: tap a Russian word to see it in the flashcard decks and add it to your flashcards with one tap. Inflected forms are matched to the closest dictionary form, so those results are suggestions. A word that isn't in the decks can be added as your own card with an English meaning; the sentence becomes its example. Added cards show up in the flashcards whatever the level filter.

### Sentences and Tables

`sentences/` practises whole sentences in four ways: translate from English (checked word by word; another word order counts as right; a one-letter slip in a long word is accepted and shown; “My answer was right too” overrides the check), put the words in order, dictation (needs a Russian voice in the browser), and find the mistake (exactly one wrong word per sentence). Data: `sentences/data.js`.

`tables/` asks you to fill in conjugation tables (present or future, past), noun declension tables (singular and plural) and the personal pronoun table, with a few gaps, half or the whole table. Data: `tables/data.js`.

Both lines record progress per exercise type with the coach, and wrong answers come back after 1, 3, 7 and 21 days. They are not part of the grammar level estimate.

### Daily mix and placement test

`mix/` is one short daily session across every grammar line: mistakes that are due again come first, then one recommended question per line, lines with the most left to learn first. `placement/` asks four questions at each level from A1 to B2; passing a level takes 3 of 4. Accepting the result sets your level one above the highest level passed and marks the topics up to it as known. Both are built from all the lines' `data.js` files by `shared/multi.js`, and `tools/build_pages.py` generates their pages.

## Voice: sentences read aloud (v69)

`shared/voice.js` (`window.GRVoice`) is loaded on every page that loads `progress.js`; `tools/topnav.py` adds the script tag, so run it last as usual.

- **Read aloud after answering**: grammar drills, the daily mix, harder tasks, sentences and words in context read the whole sentence once you have answered (on by default). A speaker button next to every answered sentence, every grammar-guide example and every phrase plays it again; a second tap within four seconds plays it slowly.
- **Settings**: the speaker button in the header of every exercise (and on the home page) opens voice, accent (for example Spain or Mexico for Spanish, when the device has both), speed and the on/off switch. Home → Progress → Settings → Voice opens the same panel. `gr-voice` = `{ auto, rate }` is synced with the rest of the progress; the chosen voice and accent (`vn-voice`) stay on the device, because voices differ between devices.
- **Voices**: the browser’s own (speechSynthesis). The best installed voice is picked automatically (Premium, Enhanced, Natural, Google and Microsoft online voices first; novelty voices never). If a language has no voice, the panel says how to install one on iPhone, Android and Windows.
- `GRSpeech.say` (reading, phrasebook, exam listening, dictionary), the drill engine, sentences and flashcards all go through `GRVoice.say`, so every page uses the same voice and speed. Long texts are read sentence by sentence (Chrome stops long utterances).
- The on-device Whisper check now asks for the right language for every course (it used to fall back to Russian for French, Italian and the others).
- Test: `tools/test_es.py` covers the Spanish pages; check the voice with a stubbed `speechSynthesis` in Playwright (headless browsers have no voices).

## Spanish (v69)

Modelled on the French section, in `es/`. Spain is the default (vosotros, the pretérito perfecto for today); notes mention Latin American usage, and the voice settings offer Latin American accents.

- **Grammar lines** (hand-written `es/<line>/data.js`, pages by `tools/build_es.py`): Verbos y tiempos, Ser / estar / hay, El pasado, Artículos y sustantivos, Preposiciones (por o para, the personal a), Expresiones de tiempo, Adjetivos, Pronombres, Negación / preguntas / conectores, Subjuntivo, Condicional y si, Avanzado (B2–C1): 769 sentences in 63 topics with subtopics, A1 to C1.
- **Practice**: harder tasks (`es/challenge/data.js`, 37), sentences (`es/sentences`: 62 translations, 43 find-the-mistake), tables (`es/tables`: present, indefinido and imperfecto, perfecto, future and conditional, present and imperfect subjunctive, imperative, articles, possessives, pronouns), el · la drill (`es/genre`, 384 nouns), daily mix, placement test, mock exam in the style of the DELE, mistakes page, weekly review.
- **Words**: 437-word deck from `tools/es_deck.txt`; `tools/build_es_deck.py` builds the deck and the word tables (noun plurals, adjective forms, verbs in the presente, indefinido, imperfecto and futuro with the participle; stem changes from `stem=`, irregular forms from the source). Flashcards, dictionary, words in context (`build_cloze.py`, 657 sentences), 10 graded texts (A1–C1), 8 phrasebook situations, 7 writing tasks.
- **Guide**: `guide/es/*.txt` (8 chapters, about 4,900 words); every grammar topic links to its section. Answers keep accents and ñ (habló is not hablo); ¿ and ¡ can be left out.
- Build order: `build_es_deck.py`, `build_cloze.py`, `build_guide.py`, `build_challenge.py`, `build_flash.py`, `node build_catalog.js`, `build_es.py`, `build_extra.py`, `node build_catalog.js`, `build_search.py`, `build_hub.py`, then `topnav.py`. Test: `python3 tools/test_es.py` (needs `python3 -m http.server 8765`).

## Grammar reviews (v63)

Every grammar exercise now feeds an Anki-like schedule, in `shared/coach.js` (`GRCoach.srs`), stored per language in `<prefix>gram-srs` and synced card by card like the flashcards.

- **Cards**: one per grammar rule (`L:<line>:<topic>:<rule>`; a review shows a fresh sentence for that rule), one per kind of harder task and level (`C:<id>:<type>:<level>`), and one per sentence-practice sentence (`S:<id>:<key>`). A card is made the first time you answer it.
- **Grading** is automatic: a wrong answer brings the card back tomorrow; a right one pushes it out by its ease (2.5 to start), further when the answer was fast, less when it was slow. Right answers before a card is due don't move it; wrong ones always do. **Too easy** (under each right answer) sends the card at least two months away, with Undo.
- **Where**: the Daily mix starts with every rule that is due (no daily cap), one sentence per rule, then fills up with new and weak questions. Today's session shows the number of grammar reviews due and adds steps for harder tasks and sentences that are due (`challenge/#due`, `sentences/#due`).
- **History**: the first time a line is opened (or, in the background, from the home page), every rule with a sentence you have seen gets a card: open mistakes and weak topics are due today, good and mastered topics are spread over the next days.
- Test: `python3 tools/test_reviews.py`.

## Finnish (v62)

Modelled on the Ukrainian section, in `fi/`.

- **Grammar lines** (hand-written `fi/<line>/data.js`, pages by `tools/build_fi.py`): Verbit (the six verb types, the negative, past, perfect, imperative), Sijamuodot (genitive, partitive, essive, translative, pronouns), Paikallissijat (place cases, minulla on, verbs with place cases), Objekti, Astevaihtelu (including inverse gradation), Monikko, Numerot (numbers, the time, dates), Adjektiivit, Lauseoppi (-ko / -kö, conjunctions, joka, possessive suffixes, minun täytyy), Vaativammat muodot (conditional, passive, MA-infinitive, participles): about 400 sentences in 40 topics, A1 to B2. Hints show the base form, never the rule.
- **Practice**: harder tasks (`fi/challenge/data.js`, 20), sentences (`fi/sentences`), tables (`fi/tables`: present, past and negative, perfect and conditional, imperative and passive, nouns in 11 cases, pronouns, comparison), daily mix, placement test, mock exam in the style of YKI, mistakes page, weekly review.
- **Words**: 211-word deck from `tools/fi_deck.txt`; `tools/build_fi_deck.py` builds the deck and the word tables (nouns and adjectives: the main cases in the singular and plural, with the weak grade in the plural; adjective comparison; verbs: present, past and perfect from the minä- and hän-forms in the source, with the verb type and the negative). Flashcards, dictionary, words in context, 10 graded texts, 8 phrasebook situations, 4 writing tasks.
- **Guide**: `guide/fi/*.txt`; every grammar topic links to its section. Answers keep ä and ö distinct from a and o.
- Build order: `build_fi_deck.py`, `build_cloze.py`, `build_guide.py`, `build_challenge.py`, `build_flash.py`, `node build_catalog.js`, `build_fi.py`, `build_extra.py`, `node build_catalog.js`, `build_search.py`, `build_hub.py`, then `topnav.py`. Test: `python3 tools/test_fi.py`.

## Ukrainian (v57)

Modelled on the Russian lines and the French practice pages, in `uk/`.

- **Grammar lines** (hand-written `uk/<line>/data.js`, pages by `tools/build_uk.py`): Дієслова, Вид дієслова, Дієслова руху, Відмінки (all seven, with the vocative), Прийменники (with в / у and з / із / зі), Числівники, Вирази часу, Прикметники, Займенники, Складніша граматика: 689 sentences in 48 topics and 85 subtopics (`#topic/sub`), A1 to B2. Hints show the base form, never the rule.
- **Practice**: harder tasks (`uk/challenge/data.js`, 28), sentences (`uk/sentences`, free word order like Russian), tables (`uk/tables`: conjugation, nouns, adjectives, pronouns), daily mix, placement test, mock exam by CEFR level, mistakes page, weekly review.
- **Words**: 368-word deck from `tools/uk_deck.txt`; `tools/build_uk_deck.py` builds the deck and the word tables (nouns: nominative and genitive, singular and plural; adjective forms; verbs: present or perfective future, past, future, from the я- and ти-forms in the source). Flashcards, dictionary, words in context, 12 graded texts, 8 phrasebook situations, 6 writing tasks.
- **Guide**: `guide/uk/*.txt`; every grammar topic links to its section. Answers accept ' or ’ for the apostrophe and ignore stress marks.
- Build order: `build_uk_deck.py`, `build_cloze.py`, `build_guide.py`, `build_challenge.py`, `build_flash.py`, `node build_catalog.js`, `build_uk.py`, `build_extra.py`, `node build_catalog.js`, `build_search.py`, `build_hub.py`, then `topnav.py`. Test: `python3 tools/test_uk.py`.

## French (v56)

Modelled on the German section: the same lines, practice pages and home page, in `fr/`.

- **Grammar lines** (hand-written `fr/<line>/data.js`, pages by `tools/build_fr.py`): Verbes et temps, Articles et déterminants, Prépositions, Expressions de temps, Adjectifs, Négation / questions / connecteurs, Pronoms et relatives, Subjonctif / conditionnel / passif, Avancé (B2–C1): 674 sentences in 45 topics and 98 subtopics (`#topic/sub`), A1 to C1. Hints show the base form (infinitive, noun with gender), never the rule.
- **Practice**: harder tasks (`fr/challenge/data.js`, `build_challenge.py`), sentences (`fr/sentences`), conjugation tables (`fr/tableaux`), le / la noun drill (`fr/genre`, 461 nouns), daily mix, placement test, mock exam in the style of the DELF and DALF, mistakes page, weekly review.
- **Words**: 423-word deck from `tools/fr_deck.txt`; `tools/build_fr_deck.py` builds the deck and the word tables (noun plurals, adjective forms, verbs in the présent, passé composé, imparfait and futur; irregular forms come from the source). Flashcards, dictionary, words in context (`build_cloze.py`), 12 graded texts, 10 phrasebook situations, 7 writing tasks.
- **Guide**: `guide/fr/*.txt`, built by `build_guide.py`; every grammar topic links to its section.
- Build order: `build_fr_deck.py`, `build_cloze.py`, `build_guide.py`, `build_challenge.py`, `build_flash.py`, `build_fr.py`, `build_extra.py`, `node build_catalog.js`, `build_search.py`, `build_hub.py`, then `topnav.py`. Test: `python3 tools/test_fr.py`.

## Italian (v50)

`it/` mirrors the Vietnamese side.

- **Grammar lines** (hand-written `it/<line>/data.js`, pages by `tools/build_it.py`): Articoli e nomi, Preposizioni, Aggettivi e possessivi, Presente, Passato prossimo, Imperfetto o passato prossimo, Futuro e condizionale, Pronomi, Congiuntivo: 422 sentences in 34 topics, A1 to B2.
- **Harder tasks** (`it/challenge/`, 26), sentences (`it/frasi/`: translate, word order, dictation, find the mistake), daily mix, placement test, mock exam (CELI style), analysis, weekly review, guide (`guide/it/`, 4 chapters linked from every topic).
- **Words**: 353-word deck from `tools/it_deck.txt`; `tools/build_it_deck.py` builds the deck and the word tables (noun plurals with articles, adjective forms, verbs in the present, passato prossimo, imperfetto and future). Flashcards, dictionary, words in context (`build_cloze.py`), 8 graded texts, 6 phrasebook situations, 5 writing tasks.
- Italian keeps its accents (è, perché) in lookup and flashcards; answers accept ’ or ' for the apostrophe.

## Vietnamese (v43)

`vi/` mirrors the Turkish side. Northern (Hà Nội) standard, with southern words noted.

- **Grammar lines** (hand-written `vi/<line>/data.js`, pages by `tools/build_vi.py`): Thanh điệu (tones: pick the spelling with the right tone mark, 210 sentences generated from the deck examples by `tools/build_vi_deck.py`), Câu hỏi & phủ định, Loại từ (classifiers), Xưng hô (anh / chị / em …), Số lượng & chỉ định, Thời & thể (đã, đang, sẽ …), Động từ (modals, direction, result), So sánh & mức độ, Nối câu (connectors, bị / được, particles).
- **Harder tasks** (`vi/challenge/`), sentences (`vi/cau/`: translate, word order, dictation, find the mistake), daily mix, placement test, mock exam, analysis, weekly review.
- **Words**: 355-word deck from `tools/vi_deck.txt` (with classifiers), flashcards, dictionary, words in context (`build_cloze.py`), 8 graded texts, 6 phrasebook situations, 5 writing tasks, and a 4-chapter grammar guide in `guide/vi/` (sounds and tones, nouns and address, verbs and time, sentences).
- Vietnamese keeps its tone marks everywhere: the shared lookup, flashcards and search no longer strip the combining acute for this language (for Russian it is a stress mark, for Vietnamese the sắc tone). Tapping one syllable of a word like _bệnh viện_ finds the whole word.

## Harder tasks, analysis and level-following flashcards (v42)

- **Harder tasks** (`challenge/`, `de/challenge/`, engine `shared/challenge.js`, data in each `data.js`): sentences with two or three gaps that each test a different rule, rewriting (participles, passive, reported speech, unreal conditions) and find-the-mistake (tap the wrong word, then correct it). Every wrong option carries an error code (`shared/errors.js`: wrong case, animate accusative, aspect, verb position, adjective ending …) and the grammar line it belongs to. Russian: 43 tasks, German: 41. Build: `python3 tools/build_challenge.py`.
- **New lines**: `pron/` (Russian: свой or его, себя, который, -то / -нибудь / кое-, ни- or не-, ли / если / что / чтобы, 98 sentences) and `de/rel/` (German: relative pronouns, mich or mir, darauf or auf ihn, zu + infinitive, indirect questions, 79 sentences). About 125 new Russian and 100 new German sentences in the existing topics (`tools/more/*-2.txt`, `*-3.txt`).
- **Mistake log**: every wrong answer now records what was needed and what was chosen (`gr-errlog`, `de-errlog`, via `GRCoach.logErr`): the wrong rule (Dative instead of Instrumental, perfective instead of imperfective), a wrong preposition, or the right rule with a wrong ending.
- **Where you need help** (`analysis/`, `de/analysis/`, `tr/analysis/`, `shared/analysis.js`): a written diagnosis (level, strongest and weakest areas, most frequent mix-up), the four topics that need most help with what goes wrong in each (rule or endings) and buttons to practise and read the rule, mix-ups across the app with a one-line explanation, mistake types in the harder tasks, accuracy by area, topics that have too few answers, trends, flashcard retention, a plan, and a text version to copy for a teacher or for Claude.
- **Check-up round** (`mix/#checkup`): two questions from every topic at or one above your level that has fewer than four answers, then one from each weak topic.
- **Flashcards follow your level** (Settings → Follow my level, on by default): new cards come from the level chosen on the home page, or else the lowest level whose words are under 80% learned (at most one level above the measured grammar level). Leftover words from lower levels come first; once 60% of the level is learned, every fifth new card is from the next level. Started cards are always reviewed, hard ones first.

## Home page

`index.html` (Russian) and `de/index.html` (German) are built by `python3 tools/build_hub.py` from one template; behaviour in `shared/hub.js`, styles in `shared/hub.css`. Five tabs (a bottom bar on phones, a top bar on wider screens):

- **Today**: *Continue where you left off* first (the last exercise, text or situation you opened, saved as `gr-last` / `de-last` by `shared/progress.js`), then today's goal and streak, then up to three next steps.
- **Grammar**: level picker, the grammar guide, the grammar lines by area, whole sentences and tables.
- **Words**: flashcards, the dictionary, der · die · das.
- **Reading**: the next text at your level, all texts, the phrasebook.
- **Progress**: level, streak and totals, weekly review, charts, mock exam, placement test, skill map, settings.

**Dictionary** (`dictionary/`, `de/dictionary/`, `shared/dictionary.js`): every word in the decks plus your own, searchable in either language (accents, ё and umlauts ignored), filtered by status (learning, known, not started, mine) and level. Tap a word for forms, an example and audio; *Learn this word* adds it to the flashcards. You can add your own words here too.

## Flashcards (Карточки / Karteikarten)

`vocabulary/` and `de/vocabulary/` are a small Anki-style app, built by `python3 tools/build_flash.py` (behaviour in `shared/flash.js`, styles in `shared/flash.css`). Tabs: **Decks** (today's new / learning / review counts, Study now, one deck per level plus My cards), **Browse** (search, filter by state, card detail with full word table and your history, reset or delete), **Stats** (today, streak, retention over 30 days, cards by state, reviews per day, forecast, progress by level) and **Settings** (direction, new cards per day, levels, theme, read aloud, add a card, import from and export to Anki). Studying: tap the card to turn it, double-tap or swipe right for Good, swipe left for Again, ↶ to undo; keys Space, 1–4 and U. Two directions with their own settings: **recognise** (DE/RU → EN: steps 1 and 10 min, starting ease 250 %, Easy 4 days) and **recall** (EN → DE/RU: steps 1, 10 and 60 min, starting ease 230 %, Easy 3 days, intervals × 0.9). A word's recall card unlocks once its recognition card is due in 3 days or more, and about one recall card is mixed in after every two new words. Optional: type the answer on recall cards (Settings). Browse, the card page and Stats show how hard each card is for you (easy, medium, hard, from ease and lapses) by direction. Progress keys are unchanged (`voc-srs`, `de-voc-srs`, …), plus a review log (`voc-log`, `de-voc-log`) for the statistics.

## Words, phrases and speaking (v34)

- **Tap a word** in any text or exercise: deck matches, then **suggested meanings** (your decks, Wiktionary definitions, a translation service; tap one to use it). For an inflected form Wiktionary offers the base form (“dative plural of Haus · Add “Haus” instead”). The same suggestions appear when you add a word in the dictionary or the flashcards. Results are cached in `gr-meaning-cache`.
- **Phrases**: select several words (long-press and drag), or tap a word and use *Next word ›* / *‹ Word before* / *Make a phrase* (then tap the last word). *Add phrase to my flashcards* makes a full card (kind phrase, the sentence as example, the page as source) in *My cards*, exportable to Anki.
- **Speech recognition everywhere**: where the browser has none (the iPhone home-screen app), speaking practice records you; tap *Let the app check my words* once to download a Whisper model (about 40 MB, `onnx-community/whisper-tiny`, run on the phone with transformers.js loaded from jsDelivr). After that every recording is checked word by word, offline too. Without it you can still compare yourself with the model voice.
- **Mark a text as read** at the end of any text; it counts for Today's session and leads on to the next text or episode.

## Learning tools added in v30

- **Word tables**: `python3 tools/build_forms.py` (needs `pip install pymorphy3 pymorphy3-dicts-ru`) writes full tables for the dictionary: Russian cases, adjective forms, conjugation, past and imperative from the OpenCorpora dictionary; German noun cases (with n-declension), Präsens/Präteritum/Perfekt (separable and reflexive verbs) and comparison, generated from the deck's principal parts.
- **Words in context** (`cloze/`, `de/cloze/`): `PYTHONPATH=tools python3 tools/build_cloze.py` finds each word (in any form) in the deck examples and reading texts and makes gap sentences; words you are learning come first.
- **Dictation**: in any text, ✎ Dictation plays each sentence and marks the words you typed.
- **Writing** (`writing/`, `de/writing/`): six tasks per language, A2–C1, with points to cover, phrases, word count, autosaved drafts and a model answer.
- **Today's session**: four steps on the Today tab (flashcards, daily mix, words in context, a text), ticked off from what you did today; pages opened from it link back.
- **Story series**: `reading/series.js`, `de/reading/series.js`, eight connected episodes A1–B2.
- **Search**: the search button on the home page; guide index built by `python3 tools/build_search.py`.
- **Daily reminder**: Progress → Settings → Daily reminder downloads a repeating calendar event (.ics); where supported, the app icon shows how many session steps are left.

## Reading, phrasebooks, exam, review (both languages)

- **Reading** (`reading/`, `de/reading/`): 10 graded texts per language (A1–C1, `texts.js`) with translations and questions. **Import a text** (paste or a .txt file) to read your own; saved in the browser and synced. Tap any word to look it up and add it to that language's flashcards (with der/die/das for German nouns). ▶ Listen reads sentence by sentence; 🎤 Speaking practice checks each sentence with speech recognition (iPhone: Safari with Siri & Dictation on).
- **Phrasebooks** (`phrases/`, `de/phrases/`): 8 situations (doctor, renting, phone, work emails, restaurant, shopping and returns, public office, transport). Each has 10 phrases (listen, say, save as a flashcard), a dialogue with role-play (your lines hidden, the dialogue pauses for you), and an 8-question drill.
- **Mock exam** (`exam/`, `de/exam/`): ТРКИ / Goethe-Zertifikat style, A1–C1, timed. Grammar (15 gap items from the lines), vocabulary (10 from the decks), reading (2 texts), listening (8 recordings, two plays each). Marked when handed in; passing needs 66 % (ТРКИ) or 60 % (Goethe) in every part. History in `gr-exams` / `de-exams`.
- **der · die · das** (`de/genus/`): 275 nouns with ending-rule hints and a Leitner box.
- **Weekly review** (`review/`, `de/review/`): this week against last, what improved, what is due, a plan.
- **Dark mode**: Settings → Appearance (Auto, Light, Dark), on the home page and the profile.

Pages built by `python3 tools/build_extra.py`. Tests: `tools/test_reading.py`, `tools/test_phrases.py`, `tools/test_exam.py`, `tools/test_extra.py`.

## Grammar guides

`grammar/` (Russian) and `de/grammar/` (German) are full reference guides: about 11,600 and 9,400 words, 14 chapters each, with endings tables, examples and a search box. They are written as plain-text chapters in `guide/ru/*.txt` and `guide/de/*.txt` and built by `python3 tools/build_guide.py`, which also writes `shared/guide-map.js`. Each section can claim exercise topics with a line like `@for cases:gen`; after a wrong answer, **Rule** opens that section.

## Look and task screens

`shared/theme.css` (loaded last on every page) gives the app its calm style: one typeface (Inter), white cards, the line colour only as a small accent, a thin progress bar. Task screens show only the sentence and the choices; the translation appears after answering (or on tap, or always: Settings → Translation). A wrong answer shows the right answer and one specific reason, with links to the guide section and to the full details.

Build everything: `python3 tools/build_guide.py && python3 tools/build_pages.py && python3 tools/build_vom.py && python3 tools/build_de.py && python3 tools/build_tr.py && python3 tools/build_tr_deck.py && python3 tools/build_extra.py && python3 tools/build_hub.py && python3 tools/build_flash.py && node tools/build_catalog.js`.

## Deutsch · German

`de/` is a second, complete language side with the same system: CEFR levels, the coach, Daily mix, placement test, sentences, tables and flashcards. The home page has a Русский / Deutsch switch; the app remembers the choice and opens on that side.

Grammar lines (`de/*/data.js`, compact text tables read by `shared/lines.js`):

| Line | Levels | Topics |
|---|---|---|
| Verben & Zeiten | A1–B1 | present tense, modal verbs, Perfekt with haben or sein, participles, Präteritum |
| Fälle & Artikel | A1–B1 | nominative or accusative, dative, pronouns, genitive |
| Präpositionen | A2–B2 | accusative, dative and genitive prepositions, two-way prepositions |
| Adjektivendungen | A2–C1 | weak, mixed and strong endings, after quantifiers, adjectives as nouns |
| Satzbau & Konnektoren | A2–C1 | where the verb goes after weil, denn, deshalb, obwohl, als, wenn, damit, um … zu |
| Konjunktiv II & Passiv | B1–C1 | würde, hätte, wäre, könnte; still possible or too late (Gegenwart or Vergangenheit, hätte or wäre, mixed times); Oberfeldumstellung (…, dass er hätte kommen können); passive tenses, Zustandspassiv, modal passive |
| Fortgeschritten | B2–C2 | verbs with prepositions, n-declension, formal prepositions, Konjunktiv I, participle attributes |
| Verben mit Präpositionen (`de/pverb/`) | A2–C1 | an + Akk or Dat, auf, über, für/um/gegen, dative prepositions, same verb with another preposition (denken an, nachdenken über, halten von/für, bestehen aus/auf/in), da- and wo-words (107 sentences) |
| Trennbar oder untrennbar (`de/trenn/`) | A2–C2 | fixed prefixes (angerufen, verstanden), where the prefix goes (rufe … an, dass ich anrufe, anzurufen, zu verstehen), two-way prefixes durch-, über-, um-, unter-, wieder- (durchgeschaut or durchschaut) (66 sentences) |
| einige, welche, einer (`de/indef/`) | A1–B2 | welche or einige or sie, einer/eins/keiner, ein paar, mehrere, manche, irgendein, etwas, jemand (49 sentences) |

Plus Sätze (translate, word order, dictation, find the mistake; German word order must be correct), Tabellen (present, past, articles, adjective endings, pronouns), and Wortschatz (452 cards A1–C2 in `de/vocabulary/decks/de-core.tsv`, same Anki columns; nouns used as adjectives, such as der Neureiche, get `adjectival noun` in the grammar column and a table with ein-forms). Typing accepts ss for ß and ae, oe, ue for umlauts.

Progress for German uses keys starting with `de-` and is saved and synced with everything else. The daily goal and streak count both languages.

Build: `python3 tools/build_pages.py && python3 tools/build_de.py && node tools/build_catalog.js`. Check: `node tools/validate_de.js`, `python3 tools/test_de.py`.

## Türkçe · Turkish

`tr/` is a third language side with everything German has, aimed at beginners first (most content A1–B1, some B2). The language menu on every home page now offers Русский, Deutsch and Türkçe.

Every Turkish ending in the exercises, tables, flashcards and dictionary is generated by `tools/tr_morph.py` (vowel harmony, buffer letters, d/t, softening of p, ç, t, k, dropped vowels, the aorist exceptions, -iyor/-di/-ecek/-miş, -abil, -malı, -sa, converbs, participles); run it to self-test (`python3 tools/tr_morph.py`). The sentences themselves are written by hand in `tools/tr_grammar.py`.

| Line | Levels | Topics |
|---|---|---|
| Fiiller & Zamanlar | A1–B1 | present -iyor, past -di, future -ecek, aorist (habits, offers), negatives, -miş |
| Hâller | A1–B1 | in / to / from, the definite object, all six cases, which case a verb needs |
| İyelik | A1–A2 | possessive endings, noun compounds (Ali’nin arabası, Türk kahvesi), possessive + case |
| Ek-fiil | A1–A2 | “to be” endings, the question particle mi, değil / yok / -ma, was and were |
| Edatlar | A2–B1 | ile, için, gibi, göre; which case before a postposition; altında, yanında … |
| Kipler | A2–B1 | can and can’t, must, let me / let’s, wishes and suggestions with -sa |
| Yan cümleler | B1–B2 | -ince, -ken, -dikten sonra, -madan, -ip; -en, -diği, -eceği; -mak, -ması, -dığı; causative and passive |

Plus Cümleler (translate, word order, dictation, find the mistake), Tablolar (tenses, cases, possessives, pronouns), Ek uyumu (a fast vowel-harmony drill: pick the right shape of an ending), Kelime kartları (418 cards A1–B1 from `tools/tr_deck.txt`), reading (10 texts plus an 8-episode story), phrasebook, writing, words in context, mock exam, dictionary and a grammar guide (`guide/tr/`). Typing accepts c, s, g for ç, ş, ğ, and a capital I from an English keyboard counts as i. Tapping a word in a Turkish text peels off its endings to find the dictionary form (evimizde → ev, gidiyorum → gitmek).

Progress uses keys starting with `tr-` and is synced with everything else.

Build: `python3 tools/build_pages.py && python3 tools/build_tr.py && python3 tools/build_tr_deck.py && python3 tools/build_extra.py && python3 tools/build_hub.py && python3 tools/build_flash.py && PYTHONPATH=tools python3 tools/build_cloze.py && python3 tools/build_search.py && node tools/build_catalog.js`. Check: `python3 tools/tr_morph.py`, `python3 tools/test_tr.py`.

### Account and login

`shared/account.js` adds sign-in with a 6-digit email code (Supabase Auth) and saves all progress to the signed-in account automatically. A code is used instead of a magic link because links open in Safari, not in the home-screen app on iPhone. To switch it on:

1. Create a free project at supabase.com.
2. In the SQL editor, run `tools/supabase.sql` (creates the `progress` table with row-level security).
3. Authentication → Email Templates → Magic Link: make the email show the code, for example `Your code: {{ .Token }}`.
4. Project Settings → API: copy the Project URL and the anon public key into `shared/config.js`.

The profile page (`profile/`) has the login, your name, target level, daily goal, streak, a practice calendar and charts of answers, accuracy and level over time.

### Export to Anki

Словарь → Export to Anki downloads the words you have practised (all, only hard ones, or only the ones you added) as a TSV in the same `Vocab` note type and columns as the anki-decks repo, tagged `grammar-app` plus `learned`, `learning` or `hard`. The id column is the Anki GUID, so re-importing updates cards instead of duplicating them. Example sentences on the flashcards have their own Listen button.

### Progress

Everything is stored in the browser (localStorage), and `shared/progress.js` adds:

- a backup file you can download and restore on any device (newest data wins when merging);
- optional sync through a private GitHub Gist, using a fine-grained token with only the Gists permission; it is stored only in the browser that uses it;
- a request for persistent storage so the browser doesn't clear the data.

Every exercise has: topic filters, a "My mistakes" review list, choose or type the form, and 5 / 10 / 20 / 30 / all questions per round. Progress is saved in the browser.

## How it is built

Plain static files, no build step. `shared/ui.css` and `shared/ui.js` turn each page's settings into a bottom sheet on phones and a sidebar on computers. `shared/levels.js` holds the CEFR names and `shared/progress.js` the progress storage; every page loads both. Lines 2–5 share `shared/engine.js` and `shared/engine.css`; each has an `index.html` (header and cheat sheet) and a `data.js` with its sentences, rules and explanations. Line 1 is a self-contained page that generates every verb form from rules. `manifest.webmanifest` makes the site installable and `sw.js` keeps it working offline.

### Tools

- `node tools/validate.js` checks every exercise's data; `node tools/check_vom.js` checks verbs of motion.
- `python3 tools/build_pages.py` regenerates the exercise pages; `python3 tools/build_vom.py` builds `verbs-of-motion/index.html` from `tools/verbs-of-motion.src.html`.
- `node tools/build_catalog.js` regenerates the home page catalog.
- `tools/test_rounds.py` and `tools/test_coach.py` are browser tests (Playwright) against a local server on port 8765.

### Adding sentences

Each `data.js` has a `DATA` block with one sentence per line; the comment at the top of the file explains the fields. Add a line, run `node tools/build_catalog.js`, then bump `VERSION` in `sw.js` so installed copies update.

### Adding an exercise

Copy one of the exercise folders, rewrite its `data.js` and cheat sheet, add it to the `EX` list in the home page `index.html`, add its files to `SHELL` in `sw.js`, and bump `VERSION`.

### Home page behaviour (December 2026)

- **Grammar path:** the Grammar tab shows every topic as one path of units, A1 first, like Duolingo. Within a unit the topics follow the line groups, and the harder mixed tasks close each unit as checkpoints. The next topic to do is marked *Start*. The exercise pages by type are folded under the path ("All exercises by type").
- **Info boxes:** explanations (what My level does, what the word counts mean, how the level is worked out) sit behind small (i) buttons: `ib(id)` and `ibox(id, html)` in `shared/hub.js`.
- **Mistakes last:** Today's session ends with "Review your mistakes" (`mix/#mistakes`), which has its own done marker (`…done-…mistakes`, via `EXERCISE.doneId`), so it no longer ticks off the daily mix. Forgotten flashcards and nouns to repeat are linked under that step.
- **Continue:** any `…done-…` marker written on a page marks the last place as finished (`fin` in `gr-last` / `de-last` …), and the home page then shows no Continue card. Answering again a few seconds later clears it.
- **Flashcards:** cards that are ready (learning steps due, reviews due, today's new words) are drawn at random, so old and new cards come jumbled together.
