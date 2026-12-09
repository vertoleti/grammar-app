"""Builds the whole app in the right order. Run from the repo root:

    python3 tools/build.py            # everything
    python3 tools/build.py --list     # show the steps without running them

Steps that need extra packages are not included: tools/build_forms.py (Russian and German word tables,
needs pymorphy3) and tools/build_ru_more.py (appends sentences from tools/more/ to the Russian data; run it
only when you add to tools/more/). Run those first when you need them, then this script."""
import os, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEPS = [
    ('Word decks and word tables', ['build_tr_deck.py', 'build_vi_deck.py', 'build_it_deck.py', 'build_fr_deck.py', 'build_uk_deck.py', 'build_fi_deck.py', 'build_he_deck.py', 'build_ar_deck.py', 'build_es_deck.py']),
    ('Words in context (needs the decks)', ['build_cloze.py']),
    ('Grammar guides, harder tasks, flashcard pages', ['build_guide.py', 'build_challenge.py', 'build_flash.py']),
    ('Catalogs (first pass: the line pages read them)', ['build_catalog.js']),
    ('Exercise pages', ['build_pages.py', 'build_vom.py', 'build_de.py', 'build_tr.py', 'build_vi.py', 'build_it.py', 'build_fr.py', 'build_uk.py', 'build_fi.py', 'build_he.py', 'build_ar.py', 'build_es.py']),
    ('Reading, phrasebook, writing, exam, dictionary, reviews', ['build_extra.py']),
    ('Catalogs (second pass), search index', ['build_catalog.js', 'build_search.py']),
    ('Home pages, course pages and the reader', ['build_hub.py', 'build_course.py', 'build_reader.py']),
    ('The root page and the old Russian addresses', ['build_redirects.py']),
    ('Page headers and voice', ['topnav.py']),
    ('Offline file list in sw.js (always last)', ['build_sw.py']),
]


def run(script):
    path = os.path.join('tools', script)
    cmd = ['node', path] if script.endswith('.js') else [sys.executable, path]
    env = dict(os.environ, PYTHONPATH='tools' + os.pathsep + os.environ.get('PYTHONPATH', ''))
    t = time.time()
    r = subprocess.run(cmd, cwd=ROOT, env=env, capture_output=True, text=True)
    if r.returncode:
        sys.stderr.write(r.stdout[-2000:] + r.stderr[-4000:])
        sys.exit(f'\n{script} failed (exit {r.returncode}); nothing after it was run.')
    print(f'  {script:24} {time.time() - t:5.1f}s')


if __name__ == '__main__':
    if '--list' in sys.argv:
        for name, scripts in STEPS:
            print(f'{name}: {", ".join(scripts)}')
        sys.exit(0)
    t0 = time.time()
    for name, scripts in STEPS:
        print(name)
        for s in scripts:
            run(s)
    print(f'Done in {time.time() - t0:.0f}s. Then run the tests for what you changed (tools/test_*.py, with python3 -m http.server 8765).')
